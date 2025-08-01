import { NextResponse } from "next/server";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";

export async function GET() {
    try {
        const checkoutCollection = dbConnect(collectionNameObj.checkoutCollection);
        
        // Fetch all requests from MongoDB
        const requests = await checkoutCollection.find({}).toArray();
        
        // Convert ObjectIds to strings for serialization
        const serializedRequests = requests.map(request => ({
            ...request,
            _id: request._id.toString()
        }));

        return NextResponse.json({
            success: true,
            requests: serializedRequests
        });

    } catch (error) {
        console.error("Error fetching requests:", error);
        
        // Fallback data for testing
        const fallbackRequests = [
            {
                _id: "1",
                serviceTitle: "Engine Oil Change",
                servicePrice: 50,
                customerName: "John Doe",
                customerEmail: "john@example.com",
                customerPhone: "+1234567890",
                customerAddress: "123 Main St, City, State",
                appointmentDate: "2024-01-15",
                appointmentTime: "10:00 AM",
                status: "pending",
                createdAt: new Date().toISOString()
            },
            {
                _id: "2",
                serviceTitle: "Brake Service",
                servicePrice: 120,
                customerName: "Jane Smith",
                customerEmail: "jane@example.com",
                customerPhone: "+1234567891",
                customerAddress: "456 Oak Ave, City, State",
                appointmentDate: "2024-01-16",
                appointmentTime: "2:00 PM",
                status: "approved",
                createdAt: new Date().toISOString()
            },
            {
                _id: "3",
                serviceTitle: "Tire Rotation",
                servicePrice: 30,
                customerName: "Mike Johnson",
                customerEmail: "mike@example.com",
                customerPhone: "+1234567892",
                customerAddress: "789 Pine Rd, City, State",
                appointmentDate: "2024-01-14",
                appointmentTime: "11:30 AM",
                status: "completed",
                createdAt: new Date().toISOString()
            }
        ];

        return NextResponse.json({
            success: true,
            requests: fallbackRequests,
            message: "Using fallback data due to database error"
        });
    }
} 