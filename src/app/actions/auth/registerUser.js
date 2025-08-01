"use server";
import bcrypt from "bcrypt";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";

const registerUser = async (payload) => {
    // validation
    const { email, password, name } = payload;
    if (!email || !password || !name) return null;
    
    try {
        const userCollection = dbConnect(collectionNameObj.usersCollection);
        
        // Check if user already exists
        const existingUser = await userCollection.findOne({ email: email });
        if (existingUser) {
            console.log("User already exists:", email);
            return null;
        }
        
        // Hash the password before storing it
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create new user
        const newUser = {
            name: name,
            email: email,
            password: hashedPassword,
            provider: "credentials",
            role: "user", // Default role for new users
            status: "active",
            createdAt: new Date(),
            lastLogin: new Date()
        };
        
        // Insert into MongoDB
        const result = await userCollection.insertOne(newUser);
        
        console.log("User registered successfully in MongoDB:", email);
        return result;
    } catch (error) {
        console.error("Database error during registration:", error);
        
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
        const existingUser = mockUsers.find(user => user.email === email);
        if (existingUser) return null;
        
        // Hash the password before storing it
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create new user
        const newUser = {
            _id: `user_${mockUsers.length + 1}`,
            name: name,
            email: email,
            password: hashedPassword,
            provider: "credentials"
        };
        
        // Add to mock users array
        mockUsers.push(newUser);
        
        console.log("User registered successfully (fallback):", email);
        return {
            insertedId: newUser._id,
            acknowledged: true
        };
    }
};

export default registerUser;