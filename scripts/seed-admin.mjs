// Creates the admin account. Usage:
//   npm run seed:admin -- "your-password"
// (or set ADMIN_PASSWORD in .env.local)
import dns from "node:dns";
import { MongoClient } from "mongodb";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.argv[2] || process.env.ADMIN_PASSWORD;

if (!email) throw new Error("Set ADMIN_EMAIL in .env.local");
if (!password || password.length < 8)
  throw new Error('Give a password of 8+ characters: npm run seed:admin -- "password"');
if (!process.env.MONGODB_URI) throw new Error("Set MONGODB_URI in .env.local");

if (process.env.MONGODB_DNS_SERVERS)
  dns.setServers(process.env.MONGODB_DNS_SERVERS.split(",").map((s) => s.trim()));

const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
const db = client.db(process.env.MONGODB_DB);

try {
  const existing = await db.collection("user").findOne({ email });
  if (existing) {
    console.log(`Admin ${email} already exists. Nothing to do.`);
  } else {
    const auth = betterAuth({
      database: mongodbAdapter(db),
      emailAndPassword: { enabled: true },
      secret: process.env.BETTER_AUTH_SECRET,
      baseURL: process.env.BETTER_AUTH_URL,
    });
    await auth.api.signUpEmail({ body: { email, password, name: "Admin" } });
    await db.collection("user").updateOne({ email }, { $set: { role: "admin" } });
    console.log(`Created admin ${email}`);
  }
} finally {
  await client.close();
}
