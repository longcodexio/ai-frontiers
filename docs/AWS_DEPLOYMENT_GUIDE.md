# AWS Cloud Deployment Guide

> A complete guide to deploying AI Frontiers on AWS EC2.

---

## Contents

1. [Register an AWS Account](#1-register-an-aws-account)
2. [Start EC2 Instance](#2-start-ec2-instance)
3. [Connect to the server](#3-connect-to-the-server)
4. [Install Docker Environment](#4-install-docker-environment)
5. [Deploy the project](#5-deploy-the-project)
6. [Configure a domain and SSL](#6-configure-a-domain-and-ssl)
7. [Costs](#7-costs)
8. [FAQ](#8-faq)

---

## 1. Register an AWS Account

### 1.1 Visit the AWS Website

```
https://aws.amazon.com
```

### 1.2 Create an Account

1. Click the **"Create AWS account"** button
2. Enter the following information:
   - Email address
   - Password (at least 8 characters, Include uppercase and lowercase letters, numbers, special characters)
   - AWS Account name
3. Click **"Verify Email"**
4. Enter the received verification code

### 1.3 Set Root user password

```
- At least 8 characters
- Include uppercase letters
- Include lowercase letters
- Include numbers
- Include special characters (!@#$%^&* etc.)
```

### 1.4 Choose an Account Type

```
☐ Business
☑ Personal  ← choose this
```

### 1.5 Enter Contact Details

```
- Full name
- Phone number (verification required)
- Country/Region
- Address
- City
- Province/autonomous region
- Postal code
```

### 1.6 Add a Payment Method

⚠️ **Important**: A credit or debit card is required

```
Supported methods:
- Visa
- MasterCard
- American Express
- UnionPay (some cards)
```

### 1.7 Verify Identity

```
1. Choose a verification method: SMS or voice call
2. Enter your phone number
3. Receive a verification code
4. Enter the code to complete verification
```

### 1.8 Choose a Support Plan

```
☐ Developer Support - $29/month
☐ Business Support - $100/month
☑ Basic Support - Free  ← choose this
```

### 1.9 Complete Registration

```
Wait for account activation (usually a few minutes to 24 hours)
Log in after receiving the notification email
```

---

## 2. Start EC2 Instance

### 2.1 Log in to the AWS Console

```
https://console.aws.amazon.com
```

### 2.2 Open the EC2 Service

```
Method 1: Enter "EC2" in the search bar → click to open
Method 2: Services menu → Compute → EC2
```

### 2.3 Launch an instance

Click the **"Launch an instance"** button

### 2.4 Configure Instance Details

#### Basic Information

| Setting | Recommended value | Description |
|--------|--------|------|
| Name | `ai-frontiers-server` | Instance name, for easy identification |

#### Operating System (AMI)

```
Select: Ubuntu Server 22.04 LTS (HVM), SSD Volume Type
Type: 64-bit (x86)

Why choose Ubuntu?
- Good community support
- Excellent Docker compatibility
- Extensive documentation
```

#### Instance Type

| Type | vCPU | Memory | Use case | Monthly cost |
|------|------|------|----------|--------|
| t2.micro | 1 | 1GB | Testing and development | Free (12 months) |
| t3.small | 2 | 2GB | Small applications | ~$15 |
| **t3.medium** | 2 | 4GB | **Recommended for this project** | ~$30 |
| t3.large | 2 | 8GB | Medium applications | ~$60 |

#### Key Pair

```
1. Click "Create New Key Pair"
2. Key pair name: ai-frontiers-key
3. Key pair type: RSA
4. Private key format: .pem (Mac/Linux) or .ppk (Windows)
5. Click "Create a key pair"
6. The key file downloads automatically → store it safely!
```

⚠️ **Warning**: The key file can only be downloaded once, it cannot be recovered if lost!

#### Network Settings

```
VPC: Default
Subnet: Default
Auto-assign public IP: Enable

Firewall (Security group):
☑ Create a security group
☑ Allow SSH traffic - Source: Anywhere 0.0.0.0/0
☑ Allow HTTP traffic - Source: Anywhere 0.0.0.0/0
☑ Allow HTTPS traffic - Source: Anywhere 0.0.0.0/0
```

#### Configure Storage

```
Size: 30 GB
Type: gp3 (general-purpose SSD)
IOPS: 3000 (Default)
Throughput: 125 MB/s (Default)

Note: 30GB is within the free tier
```

### 2.5 Advanced Settings (optional)

```yaml
Details:
  - Purchase option: On-demand
  - IAM instance profile: None
  - Shutdown behavior: Stop
  - Stop protection: Disabled
  - Termination protection: Disabled

User data (optional):
  #!/bin/bash
  # Docker を自動インストールする
  curl -fsSL https://get.docker.com | sh
  usermod -aG docker ubuntu
```

### 2.6 Launch an instance

1. Check the configuration summary
2. Click **"Launch an instance"**
3. Wait for the instance to start (about 1-2 minutes)

---

## 3. Connect to the server

### 3.1 Get Instance Details

```
EC2 Console → Instance → Select the instance

Record the following information:
- Instance ID: i-xxxxxxxx
- Public IPv4 address: xx.xx.xx.xx
- Public IPv4 DNS: ec2-xx-xx-xx-xx.region.compute.amazonaws.com
```

### 3.2 Prepare the Key File

#### Mac / Linux

```bash
# 鍵ファイルを安全な場所に移動する
mkdir -p ~/.ssh
mv ~/Downloads/ai-frontiers-key.pem ~/.ssh/

# 正しいアクセス権を必ず設定する
chmod 400 ~/.ssh/ai-frontiers-key.pem

# アクセス権を確認する
ls -l ~/.ssh/ai-frontiers-key.pem
# 表示の例: -r-------- 1 user user ...
```

#### Windows (PowerShell)

```powershell
# 鍵ファイルを移動する
mkdir C:\Users\your-username\.ssh
move Downloads\ai-frontiers-key.pem C:\Users\your-username\.ssh\

# 管理者権限でアクセス権を設定する
icacls C:\Users\your-username\.ssh\ai-frontiers-key.pem /inheritance:r
icacls C:\Users\your-username\.ssh\ai-frontiers-key.pem /grant:r "$($env:USERNAME):R"
```

### 3.3 Connect via SSH

#### Mac / Linux

```bash
# 基本的な接続を行う
ssh -i ~/.ssh/ai-frontiers-key.pem ubuntu@your-public-ip

# 使用例を示す
ssh -i ~/.ssh/ai-frontiers-key.pem ubuntu@54.123.45.67

# 初回接続では指紋を確認して yes を入力する
```

#### Windows

```powershell
# PowerShell または Windows Terminal を使用する
ssh -i C:\Users\your-username\.ssh\ai-frontiers-key.pem ubuntu@your-public-ip
```

#### Use SSH configuration file (recommended)

```bash
# 設定ファイルを編集する
nano ~/.ssh/config

# 以下の内容を追加する
Host aifrontiers
    HostName your-public-ip
    User ubuntu
    IdentityFile ~/.ssh/ai-frontiers-key.pem

# 保存後は直接接続できる
ssh aifrontiers
```

### 3.4 Verify the Connection

```bash
# 接続後は次のような表示になる
Welcome to Ubuntu 22.04.3 LTS

# システム情報を確認する
uname -a
lsb_release -a

# リソースを確認する
df -h        # ディスク容量を確認する
free -h      # メモリを確認する
nproc        # CPU コア数を確認する
```

---

## 4. Install Docker Environment

### 4.1 Update the system

```bash
# パッケージ一覧を更新する
sudo apt update

# インストール済みパッケージを更新する
sudo apt upgrade -y

# 必要なツールをインストールする
sudo apt install -y curl wget git vim
```

### 4.2 Install Docker

```bash
# 公式スクリプトで簡単にインストールする
curl -fsSL https://get.docker.com | sh

# 現在のユーザーを docker グループに追加する
sudo usermod -aG docker ubuntu

# インストールを確認する
docker --version
# 出力の例: Docker version 24.x.x, build xxxxxxx
```

### 4.3 Install Docker Compose

```bash
# Docker Compose プラグインをインストールする
sudo apt install -y docker-compose-plugin

# インストールを確認する
docker compose version
# 出力の例: Docker Compose version v2.x.x
```

### 4.4 Configure Docker (optional tuning)

```bash
# Docker 設定ディレクトリを作成する
sudo mkdir -p /etc/docker

# Docker daemon を設定する
sudo tee /etc/docker/daemon.json <<EOF
{
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  },
  "storage-driver": "overlay2",
  "live-restore": true
}
EOF

# Docker サービスを再起動する
sudo systemctl restart docker

# 起動時の自動実行を設定する
sudo systemctl enable docker
```

### 4.5 Apply Group Permissions

```bash
# 重要: 再ログインして docker グループを反映する
exit

# 再接続する
ssh aifrontiers

# sudo なしで docker コマンドを確認する
docker ps
docker run hello-world
```

---

## 5. Deploy the project

### 5.1 Upload Project Code

#### Option 1: Clone from GitHub (recommended)

```bash
# 未導入なら Git をインストールする
sudo apt install -y git

# プロジェクトをクローンする
git clone https://github.com/longcodexio/ai-frontiers.git

# プロジェクトのディレクトリに移動する
cd ai-frontiers
```

#### Option 2: Use SCP Upload

```bash
# ローカルで実行する
# プロジェクトをアーカイブする
tar -czvf ai-frontiers.tar.gz /path/to/ai-frontiers

# サーバーにアップロードする
scp -i ~/.ssh/ai-frontiers-key.pem ai-frontiers.tar.gz ubuntu@your-ip:~

# サーバーで展開する
ssh aifrontiers
tar -xzvf ~/ai-frontiers.tar.gz
cd ai-frontiers
```

#### Option 3: Synchronize with rsync (recommended for development)

```bash
# ローカルで実行する
rsync -avz -e "ssh -i ~/.ssh/ai-frontiers-key.pem" \
  --exclude 'node_modules' \
  --exclude '.git' \
  --exclude 'venv' \
  --exclude '__pycache__' \
  /path/to/ai-frontiers/ \
  ubuntu@your-ip:~/ai-frontiers/
```

### 5.2 Configure environment variables

```bash
# 環境変数テンプレートをコピーする
cp .env.example .env

# 設定ファイルを編集する
nano .env
```

#### Required Settings

```bash
# データベースの設定
POSTGRES_USER=aifrontiers
POSTGRES_PASSWORD=your_secure_password123!
POSTGRES_DB=aifrontiers

# Redis の設定
REDIS_PASSWORD=your_redis_password456!

# API キーは必須となる
ANTHROPIC_API_KEY=sk-ant-xxxxx
OPENAI_API_KEY=sk-xxxxx

# アプリケーションの設定
ENVIRONMENT=production
DEBUG=false
SECRET_KEY=your_random_secret789!

# ドメインがある場合に設定する
DOMAIN=yourdomain.com
```

#### Generate a Random Secret

```bash
# SECRET_KEY を生成する
openssl rand -hex 32

# パスワードを生成する
openssl rand -base64 24
```

### 5.3 Run deployment

```bash
# デプロイスクリプトに実行権限を付与する
chmod +x deploy.sh

# デプロイを実行する
./deploy.sh
```

#### Deployment Script Steps

```bash
1. ✓ Check Docker Environment
2. ✓ Create required directories
3. ✓ Pull Docker image
4. ✓ Build project images
5. ✓ Start all services
6. ✓ Wait for services to become ready
7. ✓ Run health checks
```

### 5.4 Verify Deployment

```bash
# 実行中のコンテナを表示する
docker ps

# 以下のコンテナが表示される
# - aifrontiers-postgres
# - aifrontiers-redis
# - aifrontiers-api
# - aifrontiers-frontend
# - aifrontiers-nginx

# API のヘルス状態を確認する
curl http://localhost:8000/health

# フロントエンドを確認する
curl http://localhost:3000

# ログを表示する
docker compose -f docker-compose.prod.yml logs -f
```

### 5.5 Run the Crawler to Fetch Data

```bash
# API コンテナに入る
docker compose -f docker-compose.prod.yml exec api bash

# クローラーを実行する
python scripts/fetch_arxiv.py

# Python の出力を確認する
# 表示の例: "Fetched XX papers"

# コンテナを終了する
exit
```

### 5.6 Access the Application

```
Open in a browser:
- Frontend: http://your-public-ip
- API Documentation: http://your-public-ip/api/docs
- Health check: http://your-public-ip/health
```

---

## 6. Configure a domain and SSL

### 6.1 Purchase a Domain

Suggested domain registrars:

| Registrar | Price | Features |
|--------|------|------|
| Namecheap | $8.88/year | Inexpensive, Free privacy protection |
| Cloudflare | $8.03/year | At cost, Free proxy |
| GoDaddy | $11.99/year | Widely known |
| Alibaba Cloud | ¥55/year | Fast access in China |

### 6.2 Configure DNS Resolution

#### Add an A Record at Your Domain Registrar

```
Type: A
Name: @
Value: your-aws-public-ip
TTL: 600 (10 minutes)

Type: A
Name: www
Value: your-aws-public-ip
TTL: 600
```

#### Verify DNS resolution

```bash
# 数分待ってから確認する
ping yourdomain.com

# 自分の AWS IP が返される
```

### 6.3 Install SSL certificate

#### Use Certbot (Let's Encrypt)

```bash
# Certbot をインストールする
sudo apt install -y certbot

# 実行中であれば Nginx を停止する
docker compose -f docker-compose.prod.yml stop nginx

# 証明書を取得する
sudo certbot certonly --standalone -d yourdomain.com -d www.yourdomain.com

# 案内に従って入力する
# - メールアドレスを入力する
# - 利用規約に同意する
# - メールの受信を選択する（N も選択可能）

# 証明書の保存先を示す
# /etc/letsencrypt/live/yourdomain.com/fullchain.pem
# /etc/letsencrypt/live/yourdomain.com/privkey.pem
```

#### Copy Certificates to the Project

```bash
# SSL ディレクトリを作成する
mkdir -p deployment/nginx/ssl

# 証明書をコピーする
sudo cp /etc/letsencrypt/live/yourdomain.com/fullchain.pem deployment/nginx/ssl/cert.pem
sudo cp /etc/letsencrypt/live/yourdomain.com/privkey.pem deployment/nginx/ssl/key.pem

# アクセス権を変更する
sudo chown -R ubuntu:ubuntu deployment/nginx/ssl
chmod 600 deployment/nginx/ssl/*.pem
```

#### Restart Services

```bash
# すべてのサービスを再起動する
docker compose -f docker-compose.prod.yml up -d

# HTTPS を確認する
curl https://yourdomain.com/health
```

### 6.4 Configure Automatic Renewal

```bash
# 更新をテストする
sudo certbot renew --dry-run

# 自動更新タスクを追加する
sudo crontab -e

# 以下の行を追加する（1 日 2 回確認）
0 0,12 * * * certbot renew --quiet --post-hook "docker compose -f /home/ubuntu/ai-frontiers/docker-compose.prod.yml restart nginx"
```

---

## 7. Costs

### 7.1 AWS EC2 Pricing

| Resource | Configuration | Monthly cost |
|------|------|--------|
| EC2 t3.medium | 2vCPU, 4GB | ~$30.37 |
| EBS gp3 30GB | 30GB SSD | ~$2.40 |
| Data transfer | 100GB outbound | ~$8.00 |
| Elastic IP | 1 | Free (when attached to an instance) |
| **Total** | - | **~$40.77/month** |

### 7.2 Free Tier (new users)

```
✓ EC2 t2.micro - 750 hours/month (12 months)
✓ EBS 30GB - (12 months)
✓ Data transfer - 100GB/month (12 months)

Total value: ~$170/year
```

### 7.3 Cost-saving Tips

#### Use Reserved Instances

```
Prepay 1 year: Save ~30-40%
Prepay 3 years: Save ~50-60%
```

#### Use Spot Instances

```
Spot instances: Save 70-90%
Drawback: May be interrupted, suitable for batch jobs
```

#### Use Savings Plans

```
Committed usage: Save 20-72%
Flexible: Applies to EC2, Lambda, Fargate
```

### 7.4 Configure Budget Alerts

```bash
# AWS コンソールを使用する
# 請求から予算を選んで予算を作成する

Suggested settings:
- Monthly budget: $50
- Warning threshold: 80% ($40)
- Notification email: your@email.com
```

---

## 8. FAQ

### 8.1 SSH Connection Refused

```bash
# エラーの例: Connection refused

Solutions:
1. Check that the security group allows port 22
2. Check that the instance is running
3. Check key file permissions (chmod 400)
4. Check that the key is correct
```

### 8.2 Permission denied (publickey)

```bash
# エラーの例: Permission denied (publickey)

Solutions:
1. Confirm the username is correct (ubuntu)
2. Confirm the key file path is correct
3. Download the key pair again

ssh -i ~/.ssh/ai-frontiers-key.pem ubuntu@your-ip
```

### 8.3 Docker commands require sudo

```bash
# 問題の例: docker: permission denied

Solutions:
# ユーザーを docker グループに再追加する
sudo usermod -aG docker ubuntu

# ログアウトして再ログインする
exit
ssh aifrontiers
```

### 8.4 Port Unreachable

```bash
# 問題の例: IP への接続がタイムアウトする

Solutions:
1. Check security group inbound rules
2. Check that containers are running (docker ps)
3. Check the firewall (sudo ufw status)

# セキュリティグループのルールを追加する
EC2 → Security group → Edit inbound rules
Add: HTTP 80, HTTPS 443
```

### 8.5 Insufficient Disk Space

```bash
# ディスク使用量を確認する
df -h

# Docker をクリーンアップする
docker system prune -a

# ログを削除する
sudo journalctl --vacuum-time=3d

# EBS ボリュームを拡張する（再起動が必要）
# AWS コンソールでボリュームを選び容量を増やす
```

### 8.6 Insufficient Memory

```bash
# メモリを確認する
free -h

# Swap を追加する
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile

# 永続化する
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

---

## Appendix: Command Reference

### Server Management

```bash
# システム状態を確認する
htop                    # CPU とメモリを監視する
df -h                   # ディスク容量を確認する
free -h                 # メモリ使用量を確認する
uptime                  # 稼働時間を確認する

# 再起動またはシャットダウンする
sudo reboot
sudo shutdown -h now
```

### Docker Commands

```bash
# コンテナを表示する
docker ps               # 実行中のコンテナを表示する
docker ps -a            # すべてのコンテナを表示する

# ログを確認する
docker logs container-name
docker logs -f container-name   # リアルタイムでログを確認する
docker logs --tail 100 container-name

# コンテナに入る
docker exec -it container-name bash

# サービスを再起動する
docker compose restart
docker compose restart api

# 停止または起動する
docker compose down
docker compose up -d
```

### File Transfer

```bash
# ファイルをアップロードする
scp -i ~/.ssh/key.pem file.txt ubuntu@IP:~

# ファイルをダウンロードする
scp -i ~/.ssh/key.pem ubuntu@IP:~/file.txt ./

# ディレクトリを同期する
rsync -avz -e "ssh -i ~/.ssh/key.pem" ./local/ ubuntu@IP:~/remote/
```

---

## Contact Support

- AWS Documentation: https://docs.aws.amazon.com
- AWS forum: https://forums.aws.amazon.com
- Technical support: AWS Support Center

---

**Document version**: 1.0
**Updated**: 2026-03-27
**Applies to**: AI Frontiers
