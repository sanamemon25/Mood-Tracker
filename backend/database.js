// Import MongoClient
import { MongoClient } from "mongodb";

const url = "mongodb://localhost:27017";

const client = new MongoClient(url);

async function connectToDatabase() {
    await client.connect();
    console.log("You are Connected to MongoDB");
    const db = client.db("DailyMoodTracker");

    return db;
}

connectToDatabase()
export default connectToDatabase;


