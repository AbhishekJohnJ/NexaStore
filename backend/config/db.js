import mongoose from 'mongoose';

const sanitizeMongoError = (message = '') =>
  message.replace(/(mongodb(?:\+srv)?:\/\/)([^:@\s]+):([^@\s]+)@/gi, '$1***:***@');

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI?.trim();

  if (!mongoUri) {
    console.error(
      'Database configuration error: MONGODB_URI environment variable is missing. Set MONGODB_URI to your MongoDB Atlas connection string.'
    );
    process.exit(1);
  }

  // Avoid creating duplicate connections if already connected or connecting
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (mongoose.connection.readyState === 2) {
    await mongoose.connection.asPromise();
    return mongoose.connection;
  }

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Atlas Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB connection error: ${sanitizeMongoError(error.message)}`);
    process.exit(1);
  }
};

export default connectDB;
