#!/bin/bash

# AI Frontiers を素早く起動するスクリプト

echo "🚀 Starting the AI Frontiers development environment..."

# 色を定義する
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# PostgreSQL を確認して起動する
if ! brew services list | grep -q "postgresql@18.*started"; then
    echo "${BLUE}Starting PostgreSQL...${NC}"
    brew services start postgresql@18
    sleep 2
fi

# Redis を確認して起動する
if ! brew services list | grep -q "redis.*started"; then
    echo "${BLUE}Starting Redis...${NC}"
    brew services start redis
    sleep 1
fi

echo "${GREEN}✅ Database services started${NC}"

# 仮想環境を有効にして API を起動する
echo "${BLUE}Starting the API service...${NC}"
cd api
source ../venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
