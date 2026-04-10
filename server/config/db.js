import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config();

const client = new MongoClient(process.env.DB_URL);

let db;

export const connectDB = async () => {
  await client.connect();
  db = client.db("expense");
  console.log("MongoDB Connected");
};

export const getDb = () => db;
