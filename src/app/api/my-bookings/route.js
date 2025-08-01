import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        console.log("Starting to fetch bookings...");
        
        // Return empty array - no mock data
        console.log("Returning empty bookings array");
        return NextResponse.json({
            success: true,
            message: "No bookings found",
            bookings: []
        });

    } catch (error) {
        console.error("Error in bookings API:", error);
        
        // Return empty array even if there's an error
        return NextResponse.json({
            success: true,
            message: "No bookings available",
            bookings: []
        });
    }
} 