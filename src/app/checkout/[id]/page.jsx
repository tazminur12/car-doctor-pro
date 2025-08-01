import React from "react";
import CheckoutPage from "./components/CheckoutPage";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { redirect } from "next/navigation";

export default async function CheckoutPageWrapper({ params }) {
    const p = await params;
    
    // Check if user is authenticated
    const session = await getServerSession(authOptions);
    
    if (!session) {
        // Redirect to login page if not authenticated
        redirect('/login');
    }
    
    let service = null;
    
    try {
        const serviceCollection = dbConnect(collectionNameObj.servicesCollection);
        
        // Fetch the specific service by ID
        if (p.id && p.id !== 'undefined') {
            service = await serviceCollection.findOne({ _id: new ObjectId(p.id) });
        }
        
    } catch (error) {
        console.error("Error fetching service data:", error);
        return <div className="container mx-auto py-20 text-center text-2xl font-bold text-red-600">Error loading service data</div>;
    }
    
    if (!service) {
        return <div className="container mx-auto py-20 text-center text-2xl font-bold">Service Not Found</div>;
    }

    // Convert ObjectId to string for client components
    const serializedService = {
        ...service,
        _id: service._id.toString()
    };

    return <CheckoutPage service={serializedService} user={session.user} />;
}