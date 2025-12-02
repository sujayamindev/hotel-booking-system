#!/bin/bash

# Directories
BASE_DIR=~/hotel-booking-system
DEPLOY_DIR=~/hotel-booking-system/deploy

# Start user-service
echo "Starting user-service..."
nohup java -jar $BASE_DIR/user-service/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/user-service.log 2>&1 &
echo $! > $DEPLOY_DIR/user-service.pid
sleep 5

# Start room-service
echo "Starting room-service..."
nohup java -jar $BASE_DIR/room-service/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/room-service.log 2>&1 &
echo $! > $DEPLOY_DIR/room-service.pid
sleep 5

# Start booking-service
echo "Starting booking-service..."
nohup java -jar $BASE_DIR/booking-service/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/booking-service.log 2>&1 &
echo $! > $DEPLOY_DIR/booking-service.pid
sleep 5

# Start payment-service
echo "Starting payment-service..."
nohup java -jar $BASE_DIR/payment-service/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/payment-service.log 2>&1 &
echo $! > $DEPLOY_DIR/payment-service.pid
sleep 5

# Start api-gateway
echo "Starting api-gateway..."
nohup java -jar $BASE_DIR/api-gateway/target/*.jar --spring.profiles.active=prod > $DEPLOY_DIR/api-gateway.log 2>&1 &
echo $! > $DEPLOY_DIR/api-gateway.pid

echo "All services started!"
echo "Check logs in $DEPLOY_DIR/*.log"
