import mongoose from 'mongoose';

// No dotenv here — the uri is passed in by the caller, so this module never reads
// process.env and can't be caught out by import order.

mongoose.connection.on('error', (err) => {
    console.log(`database connection error: ${err}`);
});
mongoose.connection.on('disconnected', () => {
    console.log('database disconnected');
});
mongoose.connection.once('open', () => {
    const { name, host } = mongoose.connection;
    console.log(`database connected to ${name} on ${host}`);
});

// Returns the connection promise so the caller can await it before listening.
export async function connectDB(uri) {
    if (!uri) {
        throw new Error(
            'MONGODB_URI is not set. Copy back/.env.example to back/.env and fill it in.'
        );
    }
    await mongoose.connect(uri);
    return mongoose.connection;
}

export default connectDB;
