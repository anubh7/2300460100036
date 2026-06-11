import Log from './index.js';

async function test() {
    console.log("🚀 Starting Logging Middleware Test...");

    await Log("backend", "info", "middleware", "Logging middleware package loaded successfully");
    await Log("backend", "warn", "service", "This is a test warning message");
    await Log("backend", "error", "handler", "received string, expected bool");
    await Log("backend", "info", "server", "Vehicle maintenance scheduler test log");
    await Log("backend", "fatal", "db", "Critical database connection failure.");
}

test();