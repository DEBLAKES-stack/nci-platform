import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    'Please define the MONGODB_URI environment variable inside .env.local'
  );
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections growing exponentially
 * during API Route usage.
 */
declare global {
  var mongoose: { conn: any; promise: any } | undefined;
}

// Initialize cached mongoose connection
let { conn, promise } = global.mongoose ?? { conn: null, promise: null };

// Store back to global for hot reloads
global.mongoose = { conn, promise };

async function connectToDatabase() {
  if (conn) {
    return conn;
  }

  if (!promise) {
    const opts = {
      bufferCommands: false,
    };

    promise = mongoose.connect(MONGODB_URI!, opts).then((mongoose) => {
      return mongoose;
    });
  }
  conn = await promise;
  // Update global for hot reloads
  global.mongoose = { conn, promise };
  return conn;
}

export { connectToDatabase };