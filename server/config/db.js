import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        console.log("Connected to Mongo DB successfully");
    } catch(error) {
        console.error("MongoDB connection error");
        console.error(error.message);

        process.exit(1);
    }
}

export default connectDB;