#!/bin/bash

# ===========================================
# Hotel Booking System - Restart Single Service
# ===========================================
# This script restarts a specific service
# Usage: ./restart-service.sh <service-name>

BASE_DIR=~/hotel-booking-system
# Load DB_PASSWORD / JWT_SECRET for the prod profile
set -a; [ -f "$BASE_DIR/.env" ] && . "$BASE_DIR/.env"; set +a
DEPLOY_DIR=~/hotel-booking-system/deploy

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if service name is provided
if [ -z "$1" ]; then
    echo -e "${RED}Error: Service name required${NC}"
    echo ""
    echo -e "${YELLOW}Usage:${NC} ./restart-service.sh <service-name>"
    echo ""
    echo -e "${YELLOW}Available services:${NC}"
    echo "  - user-service"
    echo "  - room-service"
    echo "  - booking-service"
    echo "  - payment-service"
    echo "  - api-gateway"
    echo "  - frontend"
    echo ""
    echo -e "${YELLOW}Example:${NC} ./restart-service.sh api-gateway"
    exit 1
fi

SERVICE=$1

# Validate service name
case $SERVICE in
    user-service|room-service|booking-service|payment-service|api-gateway|frontend)
        ;;
    *)
        echo -e "${RED}Error: Invalid service name: $SERVICE${NC}"
        echo -e "${YELLOW}Valid services:${NC} user-service, room-service, booking-service, payment-service, api-gateway, frontend"
        exit 1
        ;;
esac

echo -e "${BLUE}=========================================${NC}"
echo -e "${BLUE}Restarting $SERVICE${NC}"
echo -e "${BLUE}=========================================${NC}"
echo ""

# Step 1: Stop the service
if [ -f $DEPLOY_DIR/$SERVICE.pid ]; then
    PID=$(cat $DEPLOY_DIR/$SERVICE.pid)
    echo -e "${YELLOW}Stopping $SERVICE (PID: $PID)...${NC}"
    kill $PID 2>/dev/null
    sleep 2
    
    # Force kill if still running
    if ps -p $PID > /dev/null 2>&1; then
        kill -9 $PID 2>/dev/null
    fi
    
    rm $DEPLOY_DIR/$SERVICE.pid
    echo -e "${GREEN}Service stopped${NC}"
else
    echo -e "${YELLOW}Service not running (no PID file)${NC}"
fi

# Step 2: Build the service (skip for frontend if --skip-build flag is passed)
if [ "$2" != "--skip-build" ]; then
    if [ "$SERVICE" != "frontend" ]; then
        echo ""
        echo -e "${YELLOW}Building $SERVICE...${NC}"
        cd $BASE_DIR/$SERVICE
        mvn clean package -DskipTests
        if [ $? -ne 0 ]; then
            echo -e "${RED}Build failed!${NC}"
            exit 1
        fi
        echo -e "${GREEN}Build successful${NC}"
    else
        echo ""
        echo -e "${YELLOW}Building frontend...${NC}"
        cd $BASE_DIR/frontend
        npm install
        NODE_OPTIONS="--max-old-space-size=4096" npm run build
        if [ $? -ne 0 ]; then
            echo -e "${RED}Build failed!${NC}"
            exit 1
        fi
        echo -e "${GREEN}Build successful${NC}"
    fi
else
    echo -e "${YELLOW}Skipping build (--skip-build flag provided)${NC}"
fi

# Step 3: Start the service
echo ""
echo -e "${YELLOW}Starting $SERVICE...${NC}"

case $SERVICE in
    user-service)
        nohup java -jar $BASE_DIR/user-service/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/user-service.log 2>&1 &
        echo $! > $DEPLOY_DIR/user-service.pid
        PORT=8081
        ;;
    room-service)
        nohup java -jar $BASE_DIR/room-service/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/room-service.log 2>&1 &
        echo $! > $DEPLOY_DIR/room-service.pid
        PORT=8082
        ;;
    booking-service)
        nohup java -jar $BASE_DIR/booking-service/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/booking-service.log 2>&1 &
        echo $! > $DEPLOY_DIR/booking-service.pid
        PORT=8083
        ;;
    payment-service)
        nohup java -jar $BASE_DIR/payment-service/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/payment-service.log 2>&1 &
        echo $! > $DEPLOY_DIR/payment-service.pid
        PORT=8084
        ;;
    api-gateway)
        nohup java -jar $BASE_DIR/api-gateway/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/api-gateway.log 2>&1 &
        echo $! > $DEPLOY_DIR/api-gateway.pid
        PORT=8080
        ;;
    frontend)
        cd $BASE_DIR/frontend
        sudo nohup serve -s dist -l 80 > $DEPLOY_DIR/frontend.log 2>&1 &
        echo $! > $DEPLOY_DIR/frontend.pid
        PORT=80
        ;;
esac

NEW_PID=$(cat $DEPLOY_DIR/$SERVICE.pid)
echo -e "${GREEN}$SERVICE started (PID: $NEW_PID, Port: $PORT)${NC}"

# Step 4: Wait and verify
echo ""
echo -e "${YELLOW}Waiting for service to start...${NC}"
sleep 5

# Check if process is still running
if ps -p $NEW_PID > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Service is running${NC}"
    
    # Check if port is listening
    if nc -z localhost $PORT 2>/dev/null || netstat -tuln 2>/dev/null | grep -q ":$PORT "; then
        echo -e "${GREEN}✓ Port $PORT is listening${NC}"
    else
        echo -e "${RED}⚠ Port $PORT is not listening yet (may still be starting)${NC}"
    fi
else
    echo -e "${RED}✗ Service failed to start${NC}"
    echo -e "${YELLOW}Check logs:${NC} tail -50 $DEPLOY_DIR/$SERVICE.log"
    exit 1
fi

echo ""
echo -e "${GREEN}=========================================${NC}"
echo -e "${GREEN}$SERVICE restarted successfully!${NC}"
echo -e "${GREEN}=========================================${NC}"
echo ""
echo -e "${YELLOW}View logs:${NC} tail -f $DEPLOY_DIR/$SERVICE.log"
echo -e "${YELLOW}Check status:${NC} ./check-services.sh"
echo ""
