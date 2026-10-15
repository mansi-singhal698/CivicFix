import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
let mongoMemoryServer = null;
export const connectDB = async () => {
    try {
        let uri = process.env.MONGODB_URI;
        if (!uri) {
            console.log('No MONGODB_URI provided in environment. Initializing MongoMemoryServer...');
            mongoMemoryServer = await MongoMemoryServer.create();
            uri = mongoMemoryServer.getUri();
            console.log(`In-memory MongoDB started at: ${uri}`);
        }
        await mongoose.connect(uri);
        console.log(`MongoDB Connected successfully to database: ${mongoose.connection.name}`);
    }
    catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1);
    }
};
