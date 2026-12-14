import express from 'express';
import { configDotenv } from 'dotenv';
import connectDB from './config/db.js';
configDotenv();
const app = express();

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Event Management API is running on port 5500 !',
  });
});

const PORT = process.env.PORT || 5600;
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is successfully running on ${PORT}`);
    });
  } catch (error) {
    console.log('Server Startup Failed : ', error.message);
    process.exit(1);
  }
};

startServer();
