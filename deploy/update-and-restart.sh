#!/bin/bash

# ===========================================
# Hotel Booking System - Update & Restart
# ===========================================
# This script pulls latest code from git and restarts all services
# Usage: ./update-and-restart.sh

BASE_DIR=~/hotel-booking-system
DEPLOY_DIR=~/hotel-booking-system/deploy

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}=========================================${NC}"
echo -e "${BLUE}Hotel Booking System - Update & Restart${NC}"
echo -e "${BLUE}=========================================${NC}"
echo ""

# Step 1: Stop all services
echo -e "${YELLOW}Step 1: Stopping all services...${NC}"
cd $DEPLOY_DIR
./stop-all-services.sh
echo ""

# Step 2: Pull latest code
echo -e "${YELLOW}Step 2: Pulling latest code from git...${NC}"
cd $BASE_DIR
git pull origin main
if [ $? -ne 0 ]; then
    echo -e "${RED}Failed to pull from git. Please check your repository status.${NC}"
    echo -e "${YELLOW}You can still proceed with rebuilding and starting services.${NC}"
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi
echo ""

# Step 3: Build and start all services
echo -e "${YELLOW}Step 3: Building and starting all services...${NC}"
cd $DEPLOY_DIR
./start-all-services.sh
echo ""

echo -e "${GREEN}=========================================${NC}"
echo -e "${GREEN}Update and restart completed!${NC}"
echo -e "${GREEN}=========================================${NC}"
echo ""
echo -e "${BLUE}Access your application at:${NC}"
echo -e "  Frontend:    http://$(hostname -I | awk '{print $1}')"
echo -e "  API Gateway: http://$(hostname -I | awk '{print $1}'):8080"
echo ""
