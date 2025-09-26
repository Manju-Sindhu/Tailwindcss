import mongoose from "mongoose";
// import connectDB from "./db/connectDB.js";
import { DB_NAME } from "../constant.js";

export const connectDB = async () => {
  try {
    const InstanceConnection = await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
    console.log(`Connected to db ${InstanceConnection.connection.host}`);
  } catch (error) {
    console.log(error);
  }
};
