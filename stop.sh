#!/bin/bash

# AI Frontiers を停止するスクリプト

echo "🛑 Stopping the AI Frontiers development environment..."

# API サービスを停止する
if pgrep -f "uvicorn main:app" > /dev/null; then
    echo "Stopping the API service..."
    pkill -f "uvicorn main:app"
fi

# 必要に応じてデータベースサービスを停止する
# brew services stop postgresql@18
# brew services stop redis

echo "✅ Development environment stopped"
