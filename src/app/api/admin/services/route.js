import { NextResponse } from "next/server";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";

export async function GET() {
    try {
        const servicesCollection = dbConnect(collectionNameObj.servicesCollection);
        
        // Fetch all services from MongoDB
        const services = await servicesCollection.find({}).toArray();
        
        // Convert ObjectIds to strings for serialization
        const serializedServices = services.map(service => ({
            ...service,
            _id: service._id.toString()
        }));

        return NextResponse.json({
            success: true,
            services: serializedServices
        });

    } catch (error) {
        console.error("Error fetching services:", error);
        
        // Fallback data for testing
        const fallbackServices = [
            {
                _id: "1",
                title: "Engine Oil Change",
                description: "Complete engine oil change with premium oil",
                price: 50,
                img: "/assets/images/services/1.jpg",
                status: "active"
            },
            {
                _id: "2",
                title: "Brake Service",
                description: "Comprehensive brake system inspection and repair",
                price: 120,
                img: "/assets/images/services/2.jpg",
                status: "active"
            },
            {
                _id: "3",
                title: "Tire Rotation",
                description: "Professional tire rotation and balancing",
                price: 30,
                img: "/assets/images/services/3.jpg",
                status: "active"
            }
        ];

        return NextResponse.json({
            success: true,
            services: fallbackServices,
            message: "Using fallback data due to database error"
        });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const servicesCollection = dbConnect(collectionNameObj.servicesCollection);
        
        // Add new service to MongoDB
        const result = await servicesCollection.insertOne({
            ...body,
            createdAt: new Date(),
            status: body.status || "active"
        });

        return NextResponse.json({
            success: true,
            serviceId: result.insertedId.toString(),
            message: "Service added successfully"
        });

    } catch (error) {
        console.error("Error adding service:", error);
        return NextResponse.json({
            success: false,
            message: "Failed to add service",
            error: error.message
        }, { status: 500 });
    }
} 