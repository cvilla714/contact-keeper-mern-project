import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const db = process.env.MY_MONGO_URI;
const dbName = process.env.MONGO_DB_NAME;

// Reused between requests, so a serverless function connects only once.
let connection = null;

const connectDB = () => {
  if (!connection) {
    connection = mongoose
      .connect(db, {
        useNewUrlParser: true,
        useCreateIndex: true,
        useFindAndModify: false,
        useUnifiedTopology: true,
        serverSelectionTimeoutMS: 10000,
        // Optional: use a database other than the one named in the URI
        ...(dbName && { dbName }),
      })
      .then(() => console.log('MongoDB Connected..'))
      .catch((error) => {
        // Forget the failed attempt so the next request can try again
        connection = null;
        throw error;
      });
  }
  return connection;
};

export default connectDB;
