const IoRedis = require("ioredis");

const connection = new IoRedis({
    port: process.env.REDIS_PORT,
    host: process.env.REDIS_HOST,
    username: "default",
    password: process.env.REDIS_PASSWORD,
    tls: { rejectUnauthorized: false }, // Ensures TLS works with Upstash
    maxRetriesPerRequest: null,
    enableReadyCheck: false,

    // Auto-reconnect strategy
    retryStrategy(times) {
        const delay = Math.min(times * 200, 2000);
        console.warn(`Redis reconnect attempt #${times} in ${delay}ms`);
        return delay;
    },

    // TCP keep-alive
    keepAlive: 30000,
    connectTimeout: 30000,
});

// Connection events
connection.on("connect", () => {
    console.log("Connected to Redis (Upstash)");
});

connection.on("ready", () => {
    console.log("Redis connection is ready");
});

connection.on("error", (err) => {
    console.error("Redis connection error:", err.message);
});

connection.on("end", () => {
    console.warn("Redis connection closed. Attempting to reconnect...");
});

module.exports = { connection };
