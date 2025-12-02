#!/bin/bash

echo "Checking service status..."
echo "=========================="

check_port() {
    PORT=$1
    SERVICE=$2
    if nc -z localhost $PORT 2>/dev/null; then
        echo "✓ $SERVICE (port $PORT) - RUNNING"
    else
        echo "✗ $SERVICE (port $PORT) - NOT RUNNING"
    fi
}

check_port 8081 "user-service"
check_port 8082 "room-service"
check_port 8083 "booking-service"
check_port 8084 "payment-service"
check_port 8080 "api-gateway"
