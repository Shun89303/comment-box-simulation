import express from 'express';
import { MongoClient } from 'mongodb';
import cors from 'cors';
import { router } from './routers/routes.js';

const uri = "mongodb://root:root123@localhost:27017/"

const app = express();
app.use(express.json())
app.use(cors())
app.use('/', router);

const client = new MongoClient(uri);

async function connectDB() {
    await client.connect();
    console.log("DB ok");
}

connectDB();

const db = client.db('commentDB');
export const collection = db.collection('comments');

app.listen(3000, () => {
    console.log("3000 ok");
})