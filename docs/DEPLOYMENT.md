# AI Frontiers Deployment guide

## 🚀 Quick Cloud Deployment

### Prerequisites

- Docker 20.10+
- Docker Compose 2.0+
- At least 4GB RAM
- At least 20GB Disk space

### One-command Deployment

```bash
# 1. プロジェクトをクローンする
git clone https://github.com/longcodexio/ai-frontiers.git
cd ai-frontiers

# 2. 環境変数を設定する
cp .env.example .env
# .env を編集して必要な API キーを設定する

# 3. デプロイする
chmod +x deploy.sh
./deploy.sh
```

---

## 📋 Detailed Configuration

### 1. Environment Variables

Create a `.env` file:

```bash
# Database
POSTGRES_USER=aifrontiers
POSTGRES_PASSWORD=your_secure_password
POSTGRES_DB=aifrontiers

# Redis
REDIS_PASSWORD=your_redis_password

# API Keys
ANTHROPIC_API_KEY=your_anthropic_key
OPENAI_API_KEY=your_openai_key

# Application
ENVIRONMENT=production
DEBUG=false
SECRET_KEY=your_secret_key_here
```

### 2. SSL Certificate Configuration

#### Use Let's Encrypt (recommended)

```bash
# certbot をインストールする
sudo apt-get install certbot

# 証明書を取得する
sudo certbot certonly --standalone -d yourdomain.com

# 証明書をコピーする
sudo cp /etc/letsencrypt/live/yourdomain.com/fullchain.pem deployment/nginx/ssl/cert.pem
sudo cp /etc/letsencrypt/live/yourdomain.com/privkey.pem deployment/nginx/ssl/key.pem
```

#### Use a self-signed certificate (development only)

```bash
# 自己署名証明書を生成する
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout deployment/nginx/ssl/key.pem \
  -out deployment/nginx/ssl/cert.pem
```

### 3. Start services

```bash
# 本番環境で実行する
docker-compose -f docker-compose.prod.yml up -d

# ログを表示する
docker-compose -f docker-compose.prod.yml logs -f

# サービスの状態を確認する
docker-compose -f docker-compose.prod.yml ps
```

---

## 🏗️ Architecture

```mermaid
flowchart TD
    Nginx["Nginx :80/:443"] --> Frontend["Frontend: Next.js"]
    Nginx --> API["API: FastAPI"]
    Nginx --> Static["Static files"]
    API --> Postgres["PostgreSQL + pgvector"]
    API --> Redis["Redis cache"]
    API --> arXiv["arXiv API"]
```

---

## 🔧 Service Management

### Common Commands

```bash
# すべてのサービスを起動する
docker-compose -f docker-compose.prod.yml up -d

# すべてのサービスを停止する
docker-compose -f docker-compose.prod.yml down

# 特定のサービスを再起動する
docker-compose -f docker-compose.prod.yml restart api

# ログを表示する
docker-compose -f docker-compose.prod.yml logs -f api

# コンテナに入る
docker-compose -f docker-compose.prod.yml exec api bash

# サービスを更新する
docker-compose -f docker-compose.prod.yml pull
docker-compose -f docker-compose.prod.yml up -d
```

### Data Backup

```bash
# PostgreSQL をバックアップする
docker-compose -f docker-compose.prod.yml exec postgres \
  pg_dump -U aifrontiers aifrontiers > backup.sql

# PostgreSQL を復元する
cat backup.sql | docker-compose -f docker-compose.prod.yml exec -T postgres \
  psql -U aifrontiers aifrontiers
```

---

## 📊 Monitoring and Logs

### Check service status

```bash
# すべてのサービスの状態を確認する
docker-compose -f docker-compose.prod.yml ps

# リソース使用量を確認する
docker stats
```

### Log Management

```bash
# API ログを確認する
docker-compose -f docker-compose.prod.yml logs -f api

# Nginx のアクセスログを確認する
docker-compose -f docker-compose.prod.yml exec nginx \
  tail -f /var/log/nginx/access.log

# Nginx のエラーログを確認する
docker-compose -f docker-compose.prod.yml exec nginx \
  tail -f /var/log/nginx/error.log
```

---

## 🌐 Cloud Providers

### AWS

```bash
# 1. EC2 インスタンスを起動する（t3.medium を推奨）
# 2. セキュリティグループで 80/443 ポートを開放する
# 3. SSH で接続して Docker をインストールする
# 4. デプロイスクリプトを実行する
```

### Google Cloud Platform

```bash
# 1. Compute Engine インスタンスを作成する
# 2. ファイアウォールのルールを設定する
# 3. SSH で接続してデプロイする
```

### DigitalOcean

```bash
# 1. Droplet を作成する（4GB RAM を推奨）
# 2. Docker イメージを選択する
# 3. SSH で接続してデプロイする
```

### Vercel + Railway (recommended for quick deployment)

```bash
# フロントエンドを Vercel にデプロイする
cd frontend
vercel --prod

# バックエンドを Railway にデプロイする
railway login
railway init
railway up
```

---

## 🔒 Security Recommendations

1. **Change default passwords**: Change all passwords in `.env`
2. **Configure the firewall**: Only open required ports (80, 443, 22)
3. **Update regularly**: Update Docker images and the system regularly
4. **Back up data**: Set up automatic backups
5. **Monitor logs**: Check regularly for unusual access

---

## 📞 Troubleshooting

### FAQ

**1. Database connection failed**
```bash
# PostgreSQL の状態を確認する
docker-compose -f docker-compose.prod.yml ps postgres

# ログを表示する
docker-compose -f docker-compose.prod.yml logs postgres
```

**2. API Will Not Start**
```bash
# 環境変数を確認する
docker-compose -f docker-compose.prod.yml exec api env

# 依存関係を確認する
docker-compose -f docker-compose.prod.yml exec api pip list
```

**3. Frontend Unreachable**
```bash
# Nginx の設定を確認する
docker-compose -f docker-compose.prod.yml exec nginx nginx -t

# 設定を再読み込みする
docker-compose -f docker-compose.prod.yml exec nginx nginx -s reload
```

---

## 📈 Performance optimization

### Database Optimization

```sql
-- pgvector のインデックスを作成する
CREATE INDEX ON contents USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);

-- クエリの性能を分析する
EXPLAIN ANALYZE SELECT * FROM contents ORDER BY embedding <=> '[...]'::vector;
```

### Redis Cache

```bash
# Redis のメモリ上限を設定する
# docker-compose.prod.yml に追加する
command: redis-server --maxmemory 256mb --maxmemory-policy allkeys-lru
```

---

**After Deployment, Visit:**
- Frontend: https://yourdomain.com
- API Documentation: https://yourdomain.com/api/docs
- Health check: https://yourdomain.com/health
