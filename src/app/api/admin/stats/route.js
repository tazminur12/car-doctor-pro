import { NextResponse } from "next/server";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";

export async function GET() {
    try {
        const servicesCollection = dbConnect(collectionNameObj.servicesCollection);
        const checkoutCollection = dbConnect(collectionNameObj.checkoutCollection);
        const usersCollection = dbConnect(collectionNameObj.usersCollection);

        // Fetch counts from MongoDB
        const [totalServices, totalRequests, totalUsers] = await Promise.all([
            servicesCollection.countDocuments(),
            checkoutCollection.countDocuments(),
            usersCollection.countDocuments()
        ]);

        // Count pending requests (status: "pending")
        const pendingRequests = await checkoutCollection.countDocuments({ 
            status: "pending" 
        });

        const stats = {
            totalServices,
            totalRequests,
            pendingRequests,
            totalUsers
        };

        return NextResponse.json({
            success: true,
            stats
        });

    } catch (error) {
        console.error("Error fetching admin stats:", error);
        
        // Fallback stats for testing
        const fallbackStats = {
            totalServices: 12,
            totalRequests: 45,
            pendingRequests: 8,
            totalUsers: 156
        };

        return NextResponse.json({
            success: true,
            stats: fallbackStats,
            message: "Using fallback data due to database error"
        });
    }
} 