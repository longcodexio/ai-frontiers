# AI Frontiers Project - Quick Start Guide

## 🎉 Project Setup Complete!

Your AI information platform infrastructure is fully configured and tested!

---

## ✅ Current Status

### Installed Services
- ✅ **PostgreSQL 18.3** - Primary database
- ✅ **pgvector 0.8.2** - Vector search extension
- ✅ **Redis 8.6.2** - Cache and message queue
- ✅ **FastAPI 0.128.8** - API framework
- ✅ **Python 3.9.6** - Runtime

### Completed Setup
- ✅ Database Schema design and migrations
- ✅ 6 core tables
- ✅ API base framework
- ✅ Complete English documentation

---

## 🚀 Quick Start

### Method 1: Manual startup (recommended)

```bash
# 1. データベースサービスを起動する
brew services start postgresql@18
brew services start redis

# 2. Python 仮想環境を有効にする
source venv/bin/activate

# 3. API サービスを起動する
cd api
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### Method 2: One-command Startup

```bash
# プロジェクトのルートにいる場合
./start.sh
```

---

## 📍 Service URLs

After starting the services, you can access:

| Service | URL | Description |
|------|------|------|
| API root path | http://localhost:8000/ | API welcome page |
| API Documentation | http://localhost:8000/docs | Swagger interactive documentation |
| ReDoc Documentation | http://localhost:8000/redoc | ReDoc formatted documentation |
| Health check | http://localhost:8000/health | Service health status |

---

## 📊 API Tests

### Test the root path
```bash
curl http://localhost:8000/
```

Expected response:
```json
{
  "message": "Welcome to AI Frontiers API",
  "version": "0.1.0",
  "docs": "/docs"
}
```

### Test the health check
```bash
curl http://localhost:8000/health
```

Expected response:
```json
{
  "status": "healthy",
  "version": "0.1.0",
  "environment": "development"
}
```

### Test the content list (authentication required)
```bash
curl http://localhost:8000/api/v1/contents
```

---

## 🗂️ Project Structure

```
ai-frontiers/
├── api/                    # FastAPI Backend
│   ├── core/              # Core configuration
│   ├── models/            # Data models
│   ├── routes/            # API Routes
│   ├── services/          # Business logic
│   ├── alembic/           # Database migrations
│   └── main.py            # Application entry point
├── crawler/               # Crawler service (planned)
├── frontend/              # Frontend application (planned)
├── processing/            # Data processing (planned)
├── docs/                  # Full documentation
├── deployment/            # Deployment configuration
├── venv/                  # Python virtual environment
├── .env                   # Environment variables
├── requirements.txt       # Python Dependencies
└── docker-compose.yml     # Docker Configuration
```

---

## 📚 Documentation Index

### Project Documents
- [README.md](../README.md) - Project overview
- [CONTRIBUTING.md](../CONTRIBUTING.md) - Contributing
- [CHANGELOG.md](../CHANGELOG.md) - Changelog

### Technical Documents
- [docs/PROJECT.md](PROJECT.md) - Project management
- [docs/architecture.md](architecture.md) - System architecture
- [docs/api.md](api.md) - API Documentation
- [docs/TEST_RESULTS.md](TEST_RESULTS.md) - Test results
- [docs/INFRASTRUCTURE_TEST_REPORT.md](INFRASTRUCTURE_TEST_REPORT.md) - Infrastructure test report

---

## 🛠️ Development Guide

### Suggested Next Steps

#### Priority 1: Core Features
1. **arXiv crawler** - Automatically collect papers
2. **NLP Processing** - Content summaries and categorization
3. **Search** - Full-text and vector search
4. **Basic frontend** - Content display interface

#### Priority 2: Additional Features
5. **User authentication** - JWT authentication system
6. **Recommendation system** - Personalized recommendations
7. **Multiple languages** - Translation service
8. **Monitoring and alerts** - System monitoring

### Development Commands

```bash
# データベースマイグレーションを実行する
cd api
alembic upgrade head

# 新しいマイグレーションを作成する
alembic revision --autogenerate -m "description"

# API ログを確認する
tail -f logs/api.log

# テストを実行する
pytest

# コードを整形する
black .

# コードを検査する
flake8 .
```

---

## 🔧 FAQ

### Q1: How do I reset the database?
```bash
# すべてのテーブルを削除して再度マイグレーションを実行する
cd api
alembic downgrade base
alembic upgrade head
```

### Q2: How do I add a new API endpoint?
1. Create a route file in `api/routes/`
2. Register the route in `api/main.py`
3. Implement business logic in `api/services/`

### Q3: How do I inspect database data?
```bash
# psql を使用する
/opt/homebrew/opt/postgresql@18/bin/psql -d aifrontiers

# テーブルを表示する
\dt

# データを照会する
SELECT * FROM contents LIMIT 10;
```

### Q4: How do I stop all services?
```bash
# API を停止する
pkill -f "uvicorn main:app"

# 必要に応じてデータベースを停止する
brew services stop postgresql@18
brew services stop redis
```

---

## 📈 Performance Recommendations

1. **Database Optimization**
   - Add appropriate indexes
   - Use connection pooling
   - Periodically VACUUM

2. **API Optimization**
   - Use asynchronous operations
   - Add a cache layer
   - Implement pagination

3. **Caching Strategy**
   - Cache frequently accessed data in Redis
   - Set an appropriate TTL
   - Warm the cache

---

## 🎯 MVP Goals

### 3-Month Goals
- [ ] 1,000 registered users
- [ ] DAU 200+
- [ ] 5,000 indexed items
- [ ] API Availability 99%+

### Success Metrics
- ✅ Infrastructure complete
- ✅ Documentation complete
- ⏳ Core feature development
- ⏳ User testing

---

## 💡 Tips

1. **Keep the API running during development** - so you can test endpoints in real time
2. **Commit code regularly** - Use Git for version control
3. **See API Documentation** - http://localhost:8000/docs
4. **Monitor logs** - Watch for errors and performance issues

---

## 📞 Get Help

- **Read the documentation**: the `docs/` directory
- **API Documentation**: http://localhost:8000/docs
- **Report issues**: Create a GitHub Issue

---

**Happy coding!🚀**

You can now start developing the core features!We suggest starting with the arXiv crawler.
