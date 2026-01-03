import express from 'express';
import { collection } from '../index.js';

export const router = express.Router();

router.get('/', async (req, res) => {
    const data = await collection.find().toArray();
    res.status(200).json(data);
})

router.post('/comments/', async (req, res) => {
    const comment = req.body;
    await collection.insertOne(comment);
    res.status(201);
})