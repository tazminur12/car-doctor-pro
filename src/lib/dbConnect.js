import { MongoClient, ServerApiVersion } from "mongodb"

export const collectionNameObj = {
    servicesCollection: "test_services",
    userCollection : "test_user",
    checkoutCollection: "test_checkout",
    usersCollection: "users" // New collection for user authentication
}

export default function dbConnect(collectionName){
    const uri = process.env.MONGODB_URI
    
    if (!uri) {
        console.error('MONGODB_URI is not defined in environment variables');
        throw new Error('MONGODB_URI is not defined in environment variables');
    }
    
    console.log('Connecting to MongoDB with URI:', uri.substring(0, 20) + '...');
    
    // Use basic connection options that work with all MongoDB driver versions
    const clientOptions = {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    };
    
    const client = new MongoClient(uri, clientOptions);
    
    try {
        const dbName = process.env.DB_NAME || 'car-doctor-pro';
        console.log('Using database:', dbName);
        const db = client.db(dbName);
        const collection = db.collection(collectionName);
        console.log('Successfully connected to collection:', collectionName);
        return collection;
    } catch (error) {
        console.error('Database connection error:', error);
        throw error;
    }
}
