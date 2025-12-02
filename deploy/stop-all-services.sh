#!/bin/bash

DEPLOY_DIR=~/hotel-booking-system/deploy

# Function to stop a service
stop_service() {
    SERVICE=$1
    if [ -f $DEPLOY_DIR/$SERVICE.pid ]; then
        PID=$(cat $DEPLOY_DIR/$SERVICE.pid)
        echo "Stopping $SERVICE (PID: $PID)..."
        kill $PID 2>/dev/null
        rm $DEPLOY_DIR/$SERVICE.pid
    else
        echo "$SERVICE not running"
    fi
}

stop_service "api-gateway"
stop_service "payment-service"
stop_service "booking-service"
stop_service "room-service"
stop_service "user-service"

echo "All services stopped!"
