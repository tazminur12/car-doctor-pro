import { NextResponse } from "next/server";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

export async function DELETE(req, { params }) {
    try {
        const { id } = params;
        const checkoutCollection = dbConnect(collectionNameObj.checkoutCollection);
        const result = await checkoutCollection.updateOne(
            { _id: new ObjectId(id) },
            { 
                $set: { 
                    status: "cancelled",
                    updatedAt: new Date()
                } 
            }
        );

        if (result.modifiedCount > 0) {
            return NextResponse.json({
                success: true,
                message: "Booking cancelled successfully"
            });
        } else {
            return NextResponse.json(
                { error: "Booking not found or already cancelled" },
                { status: 404 }
            );
        }

    } catch (error) {
        console.error("Error cancelling booking:", error);
        return NextResponse.json(
            { error: "Failed to cancel booking" },
            { status: 500 }
        );
    }
}

export async function PUT(req, { params }) {
    try {
        const { id } = params;
        const body = await req.json();
        const { preferredDate, additionalNotes, paymentMethod, phone, address } = body;

        if (!preferredDate) {
            return NextResponse.json(
                { error: "Preferred date is required" },
                { status: 400 }
            );
        }

        const checkoutCollection = dbConnect(collectionNameObj.checkoutCollection);
        
        const updateData = {
            updatedAt: new Date()
        };

        // Update booking info
        if (preferredDate || additionalNotes || paymentMethod) {
            updateData.bookingInfo = {};
            if (preferredDate) updateData.bookingInfo.preferredDate = preferredDate;
            if (additionalNotes !== undefined) updateData.bookingInfo.additionalNotes = additionalNotes;
            if (paymentMethod) updateData.bookingInfo.paymentMethod = paymentMethod;
        }

        // Update customer info
        if (phone || address) {
            updateData.customerInfo = {};
            if (phone) updateData.customerInfo.phone = phone;
            if (address) updateData.customerInfo.address = { street: address };
        }

        const result = await checkoutCollection.updateOne(
            { _id: new ObjectId(id) },
            { $set: updateData }
        );

        if (result.modifiedCount > 0) {
            return NextResponse.json({
                success: true,
                message: "Booking updated successfully"
            });
        } else {
            return NextResponse.json(
                { error: "Booking not found or no changes made" },
                { status: 404 }
            );
        }

    } catch (error) {
        console.error("Error updating booking:", error);
        return NextResponse.json(
            { error: "Failed to update booking" },
            { status: 500 }
        );
    }
} 