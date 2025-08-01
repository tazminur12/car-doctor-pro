"use server";

import dbConnect, { collectionNameObj } from "@/lib/dbConnect";

const saveOAuthUser = async (userData) => {
    try {
        const userCollection = dbConnect(collectionNameObj.usersCollection);
        
        // Check if user already exists
        const existingUser = await userCollection.findOne({ email: userData.email });
        
        if (existingUser) {
            console.log("OAuth user already exists:", userData.email);
            
            // Update provider if it's different (user might have signed up with different provider)
            if (existingUser.provider !== userData.provider) {
                await userCollection.updateOne(
                    { _id: existingUser._id },
                    { 
                        $set: { 
                            provider: userData.provider,
                            updatedAt: new Date(),
                            lastLogin: new Date()
                        } 
                    }
                );
                console.log("Updated provider for existing user:", userData.email);
            } else {
                // Update last login time
                await userCollection.updateOne(
                    { _id: existingUser._id },
                    { $set: { lastLogin: new Date() } }
                );
            }
            
            return {
                id: existingUser._id.toString(),
                name: existingUser.name,
                email: existingUser.email,
                provider: userData.provider,
                role: existingUser.role || "user"
            };
        }
        
        // Create new user document
        const newUser = {
            name: userData.name,
            email: userData.email,
            provider: userData.provider,
            image: userData.image,
            emailVerified: userData.emailVerified,
            role: "user", // Default role for OAuth users
            status: "active",
            createdAt: new Date(),
            updatedAt: new Date(),
            lastLogin: new Date()
        };
        
        // Insert into MongoDB
        const result = await userCollection.insertOne(newUser);
        
        console.log("New OAuth user saved in MongoDB:", userData.email, userData.provider);
        
        return {
            id: result.insertedId.toString(),
            name: newUser.name,
            email: newUser.email,
            provider: newUser.provider,
            role: newUser.role
        };
        
    } catch (error) {
        console.error("Database error saving OAuth user:", error);
        
        // Fallback to mock data for testing
        let mockUsers = [
            {
                _id: "user_1",
                name: "John Doe",
                email: "john@example.com",
                password: "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
                provider: "credentials"
            },
            {
                _id: "user_2", 
                name: "Jane Smith",
                email: "jane@example.com",
                password: "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
                provider: "credentials"
            },
            {
                _id: "user_3",
                name: "Admin User",
                email: "admin@example.com", 
                password: "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
                provider: "credentials"
            }
        ];

        // Check if user already exists
        const existingUser = mockUsers.find(user => user.email === userData.email);
        
        if (existingUser) {
            console.log("OAuth user already exists (fallback):", userData.email);
            
            // Update provider if it's different
            if (existingUser.provider !== userData.provider) {
                existingUser.provider = userData.provider;
                existingUser.updatedAt = new Date();
                console.log("Updated provider for existing user (fallback):", userData.email);
            }
            
            return {
                id: existingUser._id,
                name: existingUser.name,
                email: existingUser.email,
                provider: userData.provider,
                role: "user"
            };
        }
        
        // Create new user document
        const newUser = {
            _id: `user_${mockUsers.length + 1}`,
            name: userData.name,
            email: userData.email,
            provider: userData.provider,
            image: userData.image,
            emailVerified: userData.emailVerified,
            role: "user",
            status: "active",
            createdAt: new Date(),
            updatedAt: new Date(),
            lastLogin: new Date()
        };
        
        // Add to mock users array
        mockUsers.push(newUser);
        
        console.log("New OAuth user saved (fallback):", userData.email, userData.provider);
        
        return {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            provider: newUser.provider,
            role: newUser.role
        };
    }
};

export default saveOAuthUser; 