import "server-only";
import { setServers } from "node:dns";
import { MongoClient } from "mongodb";

// Dev-only escape hatch for networks whose resolver refuses SRV lookups (mongodb+srv).
if (process.env.MONGODB_DNS_SERVERS)
  setServers(
    process.env.MONGODB_DNS_SERVERS.split(",")
      .map((x) => x.trim())
      .filter(Boolean),
  );

const globalMongo = globalThis as typeof globalThis & {
  harriveMongo?: Promise<MongoClient>;
};

export async function database() {
  const uri = process.env.MONGODB_URI;
  const name = process.env.MONGODB_DB;
  if (!uri || !name) throw new Error("MongoDB is not configured");

  if (!globalMongo.harriveMongo) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      maxIdleTimeMS: 60_000,
      serverSelectionTimeoutMS: 5_000,
    });
    globalMongo.harriveMongo = client.connect().catch(async (error: unknown) => {
      globalMongo.harriveMongo = undefined;
      await client.close().catch(() => undefined);
      throw error;
    });
  }

  const client = await globalMongo.harriveMongo;
  return client.db(name);
}
