import { loginUser } from "@/app/actions/auth/loginUser"
import saveOAuthUser from "@/app/actions/auth/saveOAuthUser"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import GithubProvider from "next-auth/providers/github"

export const authOptions = {
    secret: process.env.NEXTAUTH_SECRET || "your-secret-key-here",
    session: {
        strategy: "jwt"
    },
    providers: [
        CredentialsProvider({
          name: 'Credentials',
          credentials: {
            email: { label: "Email", type: "text", placeholder: "Your Email" },
            password: { label: "Password", type: "password" }
          },
          async authorize(credentials, req) {
            console.log("Auth attempt for:", credentials.email)
            const user = await loginUser(credentials)
      
            if (user) {
              console.log("User authenticated successfully:", user.email)
              return {
                id: user._id.toString(),
                name: user.name,
                email: user.email,
                role: user.role || "user",
                status: user.status || "active",
                provider: user.provider,
                image: user.image
              }
            } else {
              console.log("Authentication failed for:", credentials.email)
              return null
            }
          } 
        }),
        GoogleProvider({
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
        GithubProvider({
          clientId: process.env.GITHUB_ID,
          clientSecret: process.env.GITHUB_SECRET,
        })
    ],
    pages: {
        signIn: "/login"
    },
    callbacks: {
        async jwt({ token, user, account }) {
            if (user) {
                token.id = user.id;
                token.name = user.name;
                token.email = user.email;
                token.role = user.role || "user";
                token.status = user.status || "active";
                token.provider = account?.provider;
                token.image = user.image;
            }
            return token;
        },
        async session({ session, token }) {
            if (token) {
                session.user.id = token.id;
                session.user.name = token.name;
                session.user.email = token.email;
                session.user.role = token.role || "user";
                session.user.status = token.status || "active";
                session.user.provider = token.provider;
                session.user.image = token.image;
            }
            return session;
        },
        async signIn({ user, account, profile }) {
            if (account?.provider === "google" || account?.provider === "github") {
                try {
                    console.log("OAuth sign in:", user.email, account.provider);
                    
                    // Prepare user data for MongoDB
                    const userData = {
                        name: user.name,
                        email: user.email,
                        provider: account.provider,
                        image: user.image,
                        emailVerified: user.emailVerified,
                        role: "user", // Default role for OAuth users
                        status: "active",
                        createdAt: new Date(),
                        lastLogin: new Date()
                    };
                    
                    // Save or update user in MongoDB
                    const savedUser = await saveOAuthUser(userData);
                    
                    // Update the user object with MongoDB ID
                    user.id = savedUser.id;
                    user.role = savedUser.role || "user";
                    
                    console.log("OAuth user processed successfully:", user.email);
                    return true;
                } catch (error) {
                    console.error("Error processing OAuth user:", error);
                    return false;
                }
            }
            return true;
        }
    }
} 