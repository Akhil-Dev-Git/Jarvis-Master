#!/bin/bash

echo "=========================================="
echo " Starting J.A.R.V.I.S. Core Systems..."
echo "=========================================="

# Compile the project first to ensure everything is up to date
echo "Compiling Maven modules..."
mvn clean install -DskipTests -q
echo "Compilation complete."

# 1. Start the Spring Boot Server in the background
echo "Starting J.A.R.V.I.S. Backend Server..."
mvn spring-boot:run -pl jarvis-server > /dev/null 2>&1 &
SERVER_PID=$!

# 2. Start the Next.js React Web Dashboard in the background
echo "Starting J.A.R.V.I.S. Holographic Web Interface (Next.js)..."
(cd jarvis-frontend && npm run dev > /dev/null 2>&1) &
UI_PID=$!

# Give the background services a moment to initialize
sleep 5

# 3. Start the Java CLI in the foreground (so you can interact with it)
echo "Starting J.A.R.V.I.S. Terminal..."
echo "------------------------------------------"
echo "Open your browser to: http://localhost:3000"
echo "------------------------------------------"
mvn exec:java -Dexec.mainClass="com.starkindustries.cli.JarvisCliApplication" -pl jarvis-cli -q

# Cleanup: When you type 'exit' in the CLI, it will reach here and we kill the background jobs
echo "------------------------------------------"
echo "CLI session ended. Shutting down background services..."
kill $SERVER_PID 2>/dev/null
kill $UI_PID 2>/dev/null
lsof -t -i:3000 | xargs kill -9 2>/dev/null
echo "All systems offline. Goodbye!"
