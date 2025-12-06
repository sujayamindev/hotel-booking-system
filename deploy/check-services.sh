#!/bin/bash

# ===========================================
# Hotel Booking System - Service Status Check
# ===========================================
# This script checks the status of all services

DEPLOY_DIR=~/hotel-booking-system/deploy
BASE_DIR=~/hotel-booking-system

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}=========================================${NC}"
echo -e "${BLUE}Service Status Check${NC}"
echo -e "${BLUE}=========================================${NC}"
echo ""

# Function to check if a service is running
check_service() {
    SERVICE=$1
    PORT=$2
    
    if [ -f $DEPLOY_DIR/$SERVICE.pid ]; then
        PID=$(cat $DEPLOY_DIR/$SERVICE.pid)
        if ps -p $PID > /dev/null 2>&1; then
            # Check if port is listening
            if netstat -tuln 2>/dev/null | grep -q ":$PORT " || nc -z localhost $PORT 2>/dev/null; then
                echo -e "${GREEN}✓${NC} $SERVICE is ${GREEN}RUNNING${NC} (PID: $PID, Port: $PORT)"
                return 0
            else
                echo -e "${RED}✗${NC} $SERVICE process exists but ${RED}PORT $PORT NOT LISTENING${NC} (PID: $PID)"
                return 1
            fi
        else
            echo -e "${RED}✗${NC} $SERVICE is ${RED}NOT RUNNING${NC} (stale PID file)"
            return 1
        fi
    else
        echo -e "${RED}✗${NC} $SERVICE is ${RED}NOT RUNNING${NC} (no PID file)"
        return 1
    fi
}

# Check each service
check_service "user-service" "8081"
check_service "room-service" "8082"
check_service "booking-service" "8083"
check_service "payment-service" "8084"
check_service "api-gateway" "8080"
check_service "frontend" "80"

echo ""
echo -e "${BLUE}=========================================${NC}"
echo -e "${BLUE}Port Status${NC}"
echo -e "${BLUE}=========================================${NC}"
echo ""

# Check all ports
for port in 8080 8081 8082 8083 8084 80; do
    if nc -z localhost $port 2>/dev/null || netstat -tuln 2>/dev/null | grep -q ":$port "; then
        PROCESS=$(sudo lsof -ti:$port 2>/dev/null || echo "unknown")
        echo -e "${GREEN}✓${NC} Port $port is ${GREEN}LISTENING${NC} (PID: $PROCESS)"
    else
        echo -e "${RED}✗${NC} Port $port is ${RED}NOT LISTENING${NC}"
    fi
done

echo ""
echo -e "${BLUE}=========================================${NC}"
echo -e "${BLUE}Recent Log Entries${NC}"
echo -e "${BLUE}=========================================${NC}"
echo ""

# Show last 3 lines of each log
for service in user-service room-service booking-service payment-service api-gateway frontend; do
    if [ -f $DEPLOY_DIR/$service.log ]; then
        echo -e "${YELLOW}Last 3 lines from $service.log:${NC}"
        tail -3 $DEPLOY_DIR/$service.log 2>/dev/null | sed 's/^/  /'
        echo ""
    fi
done

echo -e "${YELLOW}Tip: To view full logs, use:${NC} tail -f $DEPLOY_DIR/<service-name>.log"
echo ""
