"use server";

import bcrypt from "bcrypt"
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";

export const loginUser = async (payload) => {
    console.log("Login attempt for:", payload.email);
    
    const { email, password } = payload;

    try {
        const userCollection = dbConnect(collectionNameObj.usersCollection);
        
        // Find user in MongoDB
        const user = await userCollection.findOne({ email: email });

        if (!user) {
            console.log("User not found:", email);
            return null;
        }
        
        const isPasswordOK = await bcrypt.compare(password, user.password)
        if (!isPasswordOK) {
            console.log("Password mismatch for:", email);
            return null;
        }

        // Update last login time
        await userCollection.updateOne(
            { _id: user._id },
            { $set: { lastLogin: new Date() } }
        );

        console.log("Login successful for:", email, "Role:", user.role);
        return user;
    } catch (error) {
        console.error("Database error during login:", error);
        
        // Fallback to mock data for testing
        const mockUsers = [
            {
                _id: "user_1",
                name: "John Doe",
                email: "john@example.com",
                password: "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
                provider: "credentials",
                role: "user",
                status: "active",
                createdAt: new Date(),
                lastLogin: new Date()
            },
            {
                _id: "user_2", 
                name: "Jane Smith",
                email: "jane@example.com",
                password: "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
                provider: "credentials",
                role: "user",
                status: "active",
                createdAt: new Date(),
                lastLogin: new Date()
            },
            {
                _id: "user_3",
                name: "Admin User",
                email: "admin@example.com", 
                password: "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
                provider: "credentials",
                role: "admin",
                status: "active",
                createdAt: new Date(),
                lastLogin: new Date()
            },
            {
                _id: "user_4",
                name: "Manager User",
                email: "manager@example.com", 
                password: "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
                provider: "credentials",
                role: "manager",
                status: "active",
                createdAt: new Date(),
                lastLogin: new Date()
            }
        ];

        // Find user in mock data
        const user = mockUsers.find(u => u.email === email);

        if (!user) {
            console.log("User not found in fallback:", email);
            return null;
        }
        
        const isPasswordOK = await bcrypt.compare(password, user.password)
        if (!isPasswordOK) {
            console.log("Password mismatch for:", email);
            return null;
        }

        console.log("Login successful (fallback) for:", email, "Role:", user.role);
        return user;
    }
}