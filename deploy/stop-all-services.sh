#!/bin/bash

# ===========================================
# Hotel Booking System - Stop All Services
# ===========================================
# This script stops all services including frontend

DEPLOY_DIR=~/hotel-booking-system/deploy

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}=========================================${NC}"
echo -e "${YELLOW}Stopping All Services${NC}"
echo -e "${YELLOW}=========================================${NC}"
echo ""

# Function to stop a service
stop_service() {
    SERVICE=$1
    if [ -f $DEPLOY_DIR/$SERVICE.pid ]; then
        PID=$(cat $DEPLOY_DIR/$SERVICE.pid)
        echo -e "${YELLOW}Stopping $SERVICE (PID: $PID)...${NC}"
        
        # Try graceful shutdown first
        kill $PID 2>/dev/null
        sleep 2
        
        # Force kill if still running
        if ps -p $PID > /dev/null 2>&1; then
            echo -e "${RED}Force killing $SERVICE...${NC}"
            kill -9 $PID 2>/dev/null
        fi
        
        rm $DEPLOY_DIR/$SERVICE.pid
        echo -e "${GREEN}$SERVICE stopped${NC}"
    else
        echo -e "${RED}$SERVICE not running (no PID file)${NC}"
    fi
}

# Stop services in reverse order
stop_service "frontend"
stop_service "api-gateway"
stop_service "payment-service"
stop_service "booking-service"
stop_service "room-service"
stop_service "user-service"

# Additional cleanup - kill any remaining Java processes for hotel booking system
echo ""
echo -e "${YELLOW}Checking for any remaining processes...${NC}"
REMAINING=$(ps aux | grep -E "hotel-booking-system|user-service|room-service|booking-service|payment-service|api-gateway" | grep -v grep | grep java)
if [ ! -z "$REMAINING" ]; then
    echo -e "${YELLOW}Found remaining processes, cleaning up...${NC}"
    ps aux | grep -E "hotel-booking-system" | grep -v grep | grep java | awk '{print $2}' | xargs kill -9 2>/dev/null
fi

# Stop any serve processes on port 80
SERVE_PID=$(sudo lsof -ti:80 2>/dev/null)
if [ ! -z "$SERVE_PID" ]; then
    echo -e "${YELLOW}Stopping serve on port 80 (PID: $SERVE_PID)...${NC}"
    sudo kill -9 $SERVE_PID 2>/dev/null
    echo -e "${GREEN}Serve stopped${NC}"
fi

echo ""
echo -e "${GREEN}=========================================${NC}"
echo -e "${GREEN}All services stopped!${NC}"
echo -e "${GREEN}=========================================${NC}"
echo ""
