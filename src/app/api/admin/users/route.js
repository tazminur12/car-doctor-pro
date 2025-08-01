import { NextResponse } from "next/server";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";

export async function GET() {
    try {
        const usersCollection = dbConnect(collectionNameObj.usersCollection);
        
        // Fetch all users from MongoDB
        const users = await usersCollection.find({}).toArray();
        
        // Convert ObjectIds to strings for serialization
        const serializedUsers = users.map(user => ({
            ...user,
            _id: user._id.toString()
        }));

        return NextResponse.json({
            success: true,
            users: serializedUsers
        });

    } catch (error) {
        console.error("Error fetching users:", error);
        
        // Fallback data for testing
        const fallbackUsers = [
            {
                _id: "1",
                name: "John Doe",
                email: "john@example.com",
                role: "user",
                status: "active",
                provider: "credentials",
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString()
            },
            {
                _id: "2",
                name: "Jane Smith",
                email: "jane@example.com",
                role: "user",
                status: "active",
                provider: "credentials",
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString()
            },
            {
                _id: "3",
                name: "Admin User",
                email: "admin@example.com",
                role: "admin",
                status: "active",
                provider: "credentials",
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString()
            },
            {
                _id: "4",
                name: "Manager User",
                email: "manager@example.com",
                role: "manager",
                status: "active",
                provider: "credentials",
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString()
            }
        ];

        return NextResponse.json({
            success: true,
            users: fallbackUsers,
            message: "Using fallback data due to database error"
        });
    }
} 