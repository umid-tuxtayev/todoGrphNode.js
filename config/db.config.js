import mongoose from "mongoose";

export const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.DB_URI)
        console.log(`DB connected`)
    } catch (error) {
        console.log("DB Connection Failed:", error.message);
        process.exit(1);
    }
}