#!/bin/bash

# ===========================================
# Hotel Booking System - Build & Start Script
# ===========================================
# This script builds and starts all services including frontend
# Usage: ./start-all-services.sh [--skip-build]

# Directories
BASE_DIR=~/hotel-booking-system
# Load DB_PASSWORD / JWT_SECRET for the prod profile
set -a; [ -f "$BASE_DIR/.env" ] && . "$BASE_DIR/.env"; set +a
DEPLOY_DIR=~/hotel-booking-system/deploy
FRONTEND_DIR=$BASE_DIR/frontend

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if --skip-build flag is passed
SKIP_BUILD=false
if [ "$1" == "--skip-build" ]; then
    SKIP_BUILD=true
    echo -e "${YELLOW}Skipping build step...${NC}"
fi

# ===========================================
# Build Phase
# ===========================================
if [ "$SKIP_BUILD" = false ]; then
    echo -e "${GREEN}=========================================${NC}"
    echo -e "${GREEN}Building All Services${NC}"
    echo -e "${GREEN}=========================================${NC}"

    # Build user-service
    echo -e "${YELLOW}Building user-service...${NC}"
    cd $BASE_DIR/user-service
    mvn clean package -DskipTests
    if [ $? -ne 0 ]; then
        echo -e "${RED}Failed to build user-service${NC}"
        exit 1
    fi

    # Build room-service
    echo -e "${YELLOW}Building room-service...${NC}"
    cd $BASE_DIR/room-service
    mvn clean package -DskipTests
    if [ $? -ne 0 ]; then
        echo -e "${RED}Failed to build room-service${NC}"
        exit 1
    fi

    # Build booking-service
    echo -e "${YELLOW}Building booking-service...${NC}"
    cd $BASE_DIR/booking-service
    mvn clean package -DskipTests
    if [ $? -ne 0 ]; then
        echo -e "${RED}Failed to build booking-service${NC}"
        exit 1
    fi

    # Build payment-service
    echo -e "${YELLOW}Building payment-service...${NC}"
    cd $BASE_DIR/payment-service
    mvn clean package -DskipTests
    if [ $? -ne 0 ]; then
        echo -e "${RED}Failed to build payment-service${NC}"
        exit 1
    fi

    # Build api-gateway
    echo -e "${YELLOW}Building api-gateway...${NC}"
    cd $BASE_DIR/api-gateway
    mvn clean package -DskipTests
    if [ $? -ne 0 ]; then
        echo -e "${RED}Failed to build api-gateway${NC}"
        exit 1
    fi

    # Build frontend
    echo -e "${YELLOW}Building frontend...${NC}"
    cd $FRONTEND_DIR
    npm install
    if [ $? -ne 0 ]; then
        echo -e "${RED}Failed to install frontend dependencies${NC}"
        exit 1
    fi
    NODE_OPTIONS="--max-old-space-size=4096" npm run build
    if [ $? -ne 0 ]; then
        echo -e "${RED}Failed to build frontend${NC}"
        exit 1
    fi

    echo -e "${GREEN}All builds completed successfully!${NC}"
    echo ""
fi

# ===========================================
# Start Phase
# ===========================================
echo -e "${GREEN}=========================================${NC}"
echo -e "${GREEN}Starting All Services${NC}"
echo -e "${GREEN}=========================================${NC}"

# Start user-service
echo -e "${YELLOW}Starting user-service on port 8081...${NC}"
nohup java -jar $BASE_DIR/user-service/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/user-service.log 2>&1 &
echo $! > $DEPLOY_DIR/user-service.pid
sleep 5

# Start room-service
echo -e "${YELLOW}Starting room-service on port 8082...${NC}"
nohup java -jar $BASE_DIR/room-service/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/room-service.log 2>&1 &
echo $! > $DEPLOY_DIR/room-service.pid
sleep 5

# Start booking-service
echo -e "${YELLOW}Starting booking-service on port 8083...${NC}"
nohup java -jar $BASE_DIR/booking-service/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/booking-service.log 2>&1 &
echo $! > $DEPLOY_DIR/booking-service.pid
sleep 5

# Start payment-service
echo -e "${YELLOW}Starting payment-service on port 8084...${NC}"
nohup java -jar $BASE_DIR/payment-service/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/payment-service.log 2>&1 &
echo $! > $DEPLOY_DIR/payment-service.pid
sleep 5

# Start api-gateway
echo -e "${YELLOW}Starting api-gateway on port 8080...${NC}"
nohup java -jar $BASE_DIR/api-gateway/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/api-gateway.log 2>&1 &
echo $! > $DEPLOY_DIR/api-gateway.pid
sleep 5

# Start frontend with serve
echo -e "${YELLOW}Starting frontend on port 80...${NC}"
cd $FRONTEND_DIR
# Install serve if not already installed
if ! command -v serve &> /dev/null; then
    echo -e "${YELLOW}Installing 'serve' globally...${NC}"
    sudo npm install -g serve
fi
# Start frontend with serve on port 80
sudo nohup serve -s dist -l 80 > $DEPLOY_DIR/frontend.log 2>&1 &
echo $! > $DEPLOY_DIR/frontend.pid

echo ""
echo -e "${GREEN}=========================================${NC}"
echo -e "${GREEN}All services started successfully!${NC}"
echo -e "${GREEN}=========================================${NC}"
echo ""
echo -e "${GREEN}Service Status:${NC}"
echo -e "  user-service:    http://localhost:8081 (PID: $(cat $DEPLOY_DIR/user-service.pid))"
echo -e "  room-service:    http://localhost:8082 (PID: $(cat $DEPLOY_DIR/room-service.pid))"
echo -e "  booking-service: http://localhost:8083 (PID: $(cat $DEPLOY_DIR/booking-service.pid))"
echo -e "  payment-service: http://localhost:8084 (PID: $(cat $DEPLOY_DIR/payment-service.pid))"
echo -e "  api-gateway:     http://localhost:8080 (PID: $(cat $DEPLOY_DIR/api-gateway.pid))"
echo -e "  frontend:        http://localhost:80   (PID: $(cat $DEPLOY_DIR/frontend.pid))"
echo ""
echo -e "${YELLOW}Logs available at:${NC} $DEPLOY_DIR/*.log"
echo -e "${YELLOW}To stop all services:${NC} ./stop-all-services.sh"
echo ""
