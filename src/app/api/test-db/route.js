import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";

export async function GET() {
    try {
        const userCollection = dbConnect(collectionNameObj.usersCollection);
        
        // Test users data
        const testUsers = [
            {
                name: "John Doe",
                email: "john@example.com",
                password: await bcrypt.hash("password", 10),
                provider: "credentials",
                role: "user",
                status: "active",
                createdAt: new Date(),
                lastLogin: new Date()
            },
            {
                name: "Jane Smith",
                email: "jane@example.com",
                password: await bcrypt.hash("password", 10),
                provider: "credentials",
                role: "user",
                status: "active",
                createdAt: new Date(),
                lastLogin: new Date()
            },
            {
                name: "Admin User",
                email: "admin@example.com",
                password: await bcrypt.hash("password", 10),
                provider: "credentials",
                role: "admin",
                status: "active",
                createdAt: new Date(),
                lastLogin: new Date()
            },
            {
                name: "Manager User",
                email: "manager@example.com",
                password: await bcrypt.hash("password", 10),
                provider: "credentials",
                role: "manager",
                status: "active",
                createdAt: new Date(),
                lastLogin: new Date()
            }
        ];

        // Clear existing test users
        await userCollection.deleteMany({
            email: { $in: testUsers.map(user => user.email) }
        });

        // Insert test users
        const result = await userCollection.insertMany(testUsers);

        return NextResponse.json({
            success: true,
            message: "Test users inserted successfully",
            insertedCount: result.insertedCount,
            users: testUsers.map(user => ({
                name: user.name,
                email: user.email,
                role: user.role
            }))
        });

    } catch (error) {
        console.error("Error inserting test users:", error);
        return NextResponse.json({
            success: false,
            message: "Failed to insert test users",
            error: error.message
        }, { status: 500 });
    }
} 