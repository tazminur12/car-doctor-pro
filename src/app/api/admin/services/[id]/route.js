import { NextResponse } from "next/server";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

// GET - Fetch single service
export async function GET(request, { params }) {
  try {
    const { id } = params;
    const { db } = await dbConnect();
    const serviceCollection = db.collection(collectionNameObj.serviceCollection);

    const service = await serviceCollection.findOne({ _id: new ObjectId(id) });

    if (!service) {
      return NextResponse.json(
        { error: 'Service not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ service });
  } catch (error) {
    console.error('Error fetching service:', error);
    return NextResponse.json(
      { error: 'Failed to fetch service' },
      { status: 500 }
    );
  }
}

// PUT - Update service
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { title, description, price, category, img, facility, status } = body;

    const { db } = await dbConnect();
    const serviceCollection = db.collection(collectionNameObj.serviceCollection);

    // Transform facility array to match existing structure
    const transformedFacility = facility ? facility.map(item => ({ name: item })) : undefined;

    const updateData = {
      ...(title && { title }),
      ...(description && { description }),
      ...(price && { price: parseInt(price) }),
      ...(category && { category }),
      ...(img && { img }),
      ...(transformedFacility && { facility: transformedFacility }),
      ...(status && { status }),
      updatedAt: new Date()
    };

    const result = await serviceCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Service not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: 'Service updated successfully'
    });
  } catch (error) {
    console.error('Error updating service:', error);
    return NextResponse.json(
      { error: 'Failed to update service: ' + error.message },
      { status: 500 }
    );
  }
}

// DELETE - Delete service
export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const { db } = await dbConnect();
    const serviceCollection = db.collection(collectionNameObj.serviceCollection);

    const result = await serviceCollection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Service not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: 'Service deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting service:', error);
    return NextResponse.json(
      { error: 'Failed to delete service' },
      { status: 500 }
    );
  }
} 