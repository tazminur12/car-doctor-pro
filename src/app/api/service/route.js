import { NextResponse } from "next/server";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";

export const GET = async (req) => {
  try {
    const serviceCollection = dbConnect(collectionNameObj.servicesCollection);
    const services = await serviceCollection.find({}).toArray();

    return NextResponse.json({
      success: true,
      services: services
    });

  } catch (error) {
    console.error("Error fetching services:", error);
    return NextResponse.json(
      { error: "Failed to fetch services" },
      { status: 500 }
    );
  }
}; 