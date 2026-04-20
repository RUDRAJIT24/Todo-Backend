import mongoose from "mongoose"

const url = 'mongodb+srv://rudrajit:rudrajit@cluster0.eavkms4.mongodb.net/'

export async function dbConnect() {
    try {
        await mongoose.connect(url)
        console.log("Mongo Db Connected"); 
    } catch (error) {
        console.log("Mongo Db not Connected", error);
    }
}