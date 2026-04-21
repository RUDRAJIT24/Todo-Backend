import mongoose from "mongoose"
import dotenv from 'dotenv'
dotenv.config()

const url = process.env.URL

export async function dbConnect() {
    try {
        await mongoose.connect(url)
        console.log("Mongo Db Connected"); 
    } catch (error) {
        console.log("Mongo Db not Connected", error);
    }
}