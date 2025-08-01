import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

export async function GET(req) {
    try {
        console.log("Testing MongoDB connection...");
        
        // Test different connection strings
        const testConnections = [
            {
                name: "Local MongoDB",
                uri: "mongodb://localhost:27017/car-doctor-pro"
            },
            {
                name: "Local MongoDB with auth",
                uri: "mongodb://127.0.0.1:27017/car-doctor-pro"
            }
        ];
        
        const results = [];
        
        for (const connection of testConnections) {
            try {
                console.log(`Testing: ${connection.name}`);
                
                const client = new MongoClient(connection.uri, {
                    serverSelectionTimeoutMS: 5000,
                    socketTimeoutMS: 10000,
                });
                
                await client.connect();
                console.log(`✅ Connected to: ${connection.name}`);
                
                const db = client.db();
                const collections = await db.listCollections().toArray();
                
                await client.close();
                
                results.push({
                    name: connection.name,
                    success: true,
                    collections: collections.map(c => c.name)
                });
                
            } catch (error) {
                console.error(`❌ Failed to connect to: ${connection.name}`, error.message);
                results.push({
                    name: connection.name,
                    success: false,
                    error: error.message
                });
            }
        }
        
        return NextResponse.json({
            success: true,
            message: "MongoDB connection test completed",
            results
        });
        
    } catch (error) {
        console.error("Test error:", error);
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
} 