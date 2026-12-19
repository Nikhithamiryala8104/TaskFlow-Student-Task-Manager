import "dotenv/config";

import app from "./app.js";
import { connectDatabase } from "./config/db.js";

const port = process.env.PORT || 5000;

const startServer = async () => {
  await connectDatabase();

  app.listen(port, () => {
    console.log(`TaskFlow API listening on port ${port}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start TaskFlow API:", error.message);
  process.exit(1);
});
