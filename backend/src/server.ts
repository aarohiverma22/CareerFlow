import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";
import mongoose from "mongoose";

const startServer = async (): Promise<void> => {
  try {
    await connectDB();
  } catch {
    console.error(
      "Server startup failed because the database connection could not be established.",
    );

    process.exitCode = 1;
    return;
  }

  const server = app.listen(env.port, () => {
    console.log(`CareerFlow API running at http://localhost:${env.port}`);
  });

  const shutdown = async (signal: string): Promise<void> => {
    console.log(`Received ${signal}. Shutting down gracefully...`);

    server.close(async () => {
      try {
        await mongoose.connection.close();
        console.log("MongoDB connection closed.");
      } catch (error) {
        console.error("Error while closing MongoDB connection:", error);
      }

      process.exit(0);
    });
  };

  process.on("SIGTERM", () => void shutdown("SIGTERM"));
  process.on("SIGINT", () => void shutdown("SIGINT"));
};

void startServer();
