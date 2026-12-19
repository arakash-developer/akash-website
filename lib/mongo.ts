import { MongoClient } from 'mongodb';

// One shared connection, reused across requests (and across hot-reloads in dev).
const uri = process.env.MONGODB_URI;
declare global { var _akashMongo: Promise<MongoClient> | undefined; }

function client(): Promise<MongoClient> {
  if (!uri) throw new Error('MONGODB_URI is not set');
  if (!global._akashMongo) global._akashMongo = new MongoClient(uri).connect();
  return global._akashMongo;
}

export async function connections() {
  const db = (await client()).db();
  return db.collection('connections');
}
