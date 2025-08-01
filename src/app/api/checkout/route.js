import { NextResponse } from "next/server";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";

export async function POST(req) {
    try {
        const body = await req.json();
        const { 
            firstName, 
            lastName, 
            email, 
            phone, 
            address, 
            city, 
            state, 
            zipCode, 
            preferredDate, 
            additionalNotes, 
            paymentMethod, 
            serviceId, 
            serviceTitle, 
            servicePrice,
            totalAmount 
        } = body;

        // Validate required fields
        if (!firstName || !lastName || !email || !phone || !address || !city || !state || !zipCode || !preferredDate || !serviceId) {
            return NextResponse.json(
                { error: "All required fields must be filled" },
                { status: 400 }
            );
        }

        // Connect to MongoDB
        const checkoutCollection = dbConnect(collectionNameObj.checkoutCollection);

        // Create checkout document
        const checkoutData = {
            customerInfo: {
                firstName,
                lastName,
                email,
                phone,
                address: {
                    street: address,
                    city,
                    state,
                    zipCode
                }
            },
            serviceInfo: {
                serviceId,
                serviceTitle,
                servicePrice,
                totalAmount,
                serviceImg: "/assets/images/services/1.jpg",
                serviceDescription: "Professional car service and maintenance"
            },
            bookingInfo: {
                preferredDate,
                additionalNotes,
                paymentMethod
            },
            status: "pending",
            createdAt: new Date(),
            updatedAt: new Date()
        };

        // Insert into MongoDB
        const result = await checkoutCollection.insertOne(checkoutData);

        if (result.insertedId) {
            return NextResponse.json({
                success: true,
                message: "Booking submitted successfully!",
                bookingId: result.insertedId
            });
        } else {
            return NextResponse.json(
                { error: "Failed to create booking" },
                { status: 500 }
            );
        }

    } catch (error) {
        console.error("Checkout error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
} 