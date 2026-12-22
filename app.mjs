import express from "express";
import { createClient } from "redis";

const app = express();
const redis = createClient({
  url: process.env.REDIS_URL,
});
const VISITS_KEY = "visits";

redis.on("error", console.error);

await redis.connect();

app.get("/", async (req, res) => {
  const visits = await redis.incr(VISITS_KEY);
  const result = `<h1>Hello! The number of times this has been visited is ${visits}</h1>`;

  res.send(result);
});

app.get("/health", async (req, res) => {
  if (!redis.isReady) return res.sendStatus(503);

  try {
    const redisIsHealthy = await redis.ping();

    if (redisIsHealthy === "PONG") res.sendStatus(200);
    else res.sendStatus(503);
  } catch (error) {
    res.sendStatus(503);
  }
});

app.listen(process.env.PORT, process.env.HOST, () => {
  console.log(
    `Server running on http://${process.env.HOST}:${process.env.PORT}`,
  );
});
