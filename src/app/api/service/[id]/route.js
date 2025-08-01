import { NextResponse } from "next/server";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

export async function GET(req, {params}) {
     const { id } = params;
      const serviceCollection = dbConnect(collectionNameObj.servicesCollection);
      const service = await serviceCollection.findOne({ _id: new ObjectId(id) });
      return NextResponse.json(service);
}