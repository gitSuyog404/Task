import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  try {
    const mongoUri =
      process.env.MONGODB_URI ||
      "mongodb+srv://codesuyog:taskdb123@cluster0.8rtauqk.mongodb.net/?appName=Cluster0";
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("Mongodb connection error: ", error);
    process.exit(1);
  }
};
