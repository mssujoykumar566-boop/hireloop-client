import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_DB_URI);

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  database: mongodbAdapter(
    client.db(process.env.AUTH_DB_NAME),
    {
      client,
    }
  ),

  user: {
    additionalFields: {
      role: {
        default: 'seeker'
      }
    }
  }

});