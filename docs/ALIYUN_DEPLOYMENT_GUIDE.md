# Alibaba Cloud Deployment Guide

> A complete guide to deploying AI Frontiers on Alibaba Cloud ECS.

---

## Contents

1. [Register an Alibaba Cloud account](#1-register-an-alibaba-cloud-account)
2. [Purchase an ECS Cloud Server](#2-purchase-an-ecs-cloud-server)
3. [Connect to the server](#3-connect-to-the-server)
4. [Configure the server environment](#4-configure-the-server-environment)
5. [Deploy the project](#5-deploy-the-project)
6. [Configure a domain and SSL](#6-configure-a-domain-and-ssl)
7. [Costs](#7-costs)
8. [FAQ](#8-faq)

---

## 1. Register an Alibaba Cloud account

### 1.1 Visit the Alibaba Cloud website

```
https://www.aliyun.com
```

### 1.2 Register an account

1. Click **"Free Registration"** at the top right
2. Choose a registration method:
   - Phone number registration (recommended)
   - Email registration
3. Enter your phone number or email address
4. Get and enter the verification code
5. Set a password

```
Password requirements:
- 8-20 characters
- Include letters and numbers
- Case-sensitive
```

### 1.3 Identity verification (required)

⚠️ **Important**: Identity verification is required to purchase a server

#### Individual verification

```
1. Log in to the Alibaba Cloud console
2. Click your avatar at the top right → Identity verification
3. Select "Individual verification"
4. Enter your legal name and ID number
5. Choose a verification method:
   - Facial recognition (recommended, instant)
   - Scan the QR code with the Alibaba Cloud app
6. Complete verification
```

#### Business verification (optional)

```
1. Select "Business verification"
2. Enter business information:
   - Company name
   - Unified social credit code
   - Legal representative name
   - Legal representative ID number
3. Upload a business license photo
4. Wait for approval (1-3 business days)
```

### 1.4 Top Up Your Account

```
Console → Cost → Top up

Supported methods:
- Alipay
- Bank card
- Online banking

Suggested initial top-up: ¥100-200
```

---

## 2. Purchase an ECS Cloud Server

### 2.1 Open the purchase page

```
Option 1: Console → ECS → Create an instance
Option 2: Product page → ECS → Buy Now
```

### 2.2 Choose a billing method

| Method | Description | Use case |
|------|------|----------|
| **Subscription** | Prepaid, less expensive | Long-term stable use (recommended) |
| Pay-as-you-go | Postpaid, hourly billing | Testing and temporary use |
| Preemptible instance | Bidding, least expensive | May be reclaimed |

**Recommended**: A one-year subscription at 85% of list price

### 2.3 Choose a region and availability zone

```
Region selection guidelines:
1. Proximity: Choose the region closest to your users
2. Compliance requirements: Data must be stored domestically
3. Price differences: Prices vary slightly by region

Recommended Configuration:
- Region: China East 1 (Hangzhou) or China East 2 (Shanghai)
- Availability zone: Random assignment or select the primary zone
```

| Region | Target users | Network latency |
|------|----------|----------|
| China East 1 (Hangzhou) | Yangtze River Delta users | Low |
| China East 2 (Shanghai) | Yangtze River Delta users | Low |
| China North 2 (Beijing) | Northern China users | Low |
| China South 1 (Shenzhen) | Southern China users | Low |
| Hong Kong | Overseas/international users | Medium |

### 2.4 Choose an instance type

#### Recommended Configuration

| Instance type | vCPU | Memory | Use case | Monthly cost |
|------|------|------|----------|--------|
| ecs.t5-c1m2.large | 2 | 4GB | **Recommended for this project** | ~¥80 |
| ecs.c6.large | 2 | 4GB | Compute-optimized, better performance | ~¥150 |
| ecs.g6.large | 2 | 8GB | For higher memory requirements | ~¥200 |

#### Selection Steps

```
1. Click "Enterprise" or "Entry-level"
2. Select "Compute-optimized" or "General-purpose"
3. Filters:
   - vCPU: 2 cores
   - Memory: 4GB
4. Select ecs.c6.large or ecs.t5-c1m2.large
```

### 2.5 Choose an image

```
Image type: Public image
Operating system: Ubuntu
Version: Ubuntu 22.04 64-bit

Why choose Ubuntu 22.04?
- LTS (long-term support) release
- Excellent Docker compatibility
- Extensive community support
```

### 2.6 Choose storage

```
System disk:
- Type: ESSD cloud disk (recommended)
- Size: 40GB (Free)
- Performance: PL0 (up to 10000 IOPS per disk)

Data disk (optional):
- Type: ESSD cloud disk
- Size: 20-100GB
- Purpose: Database, Log storage

Recommendation: A 40GB system disk is sufficient initially
```

### 2.7 Choose networking and a security group

#### Network type

```
☑ Virtual private cloud VPC (recommended)

VPC: Default VPC
vSwitch: Default vSwitch
Public IP: Assign an address
Bandwidth billing: Fixed bandwidth
Bandwidth: 5 Mbps (sufficient)
```

#### Security Group Configuration

```
☑ Automatically create a security group
☑ Open HTTP(80) port
☑ Open HTTPS(443) port
☑ Open SSH(22) port

Security group rules:
Inbound:
  - port 22, Protocol TCP, Source 0.0.0.0/0
  - port 80, Protocol TCP, Source 0.0.0.0/0
  - port 443, Protocol TCP, Source 0.0.0.0/0
```

### 2.8 Set Login Credentials

```
Login method:
  ☑ Custom password (recommended)

Username: root
Password: your_secure_password123!
Confirm password: your_secure_password123!

⚠️ Password requirements:
- 8-30 characters
- Include uppercase letters
- Include lowercase letters
- Include numbers
- Include special characters (!@#$%^&* etc.)
```

### 2.9 Confirm the Order

```
1. Check configuration details
2. Check "I have read and agree to the ECS Terms of Service"
3. Click "Confirm the Order"
4. Complete payment
```

### 2.10 Wait for Instance Creation

```
Creation time: about 1-3 minutes
Status: from "Creating" to "Running"

Record the following information:
- Instance ID: i-xxxxxxxxxxxxxxx
- Public IP: xx.xx.xx.xx
- Private IP: 172.x.x.x
- Instance name: customizable
```

---

## 3. Connect to the server

### 3.1 Get connection details

```
Console → ECS → Instance list

Find your instance, record:
- Public IP address: xx.xx.xx.xx
- Instance ID
- Instance status: Running
```

### 3.2 Windows Connection Methods

#### Option 1: Use Workbench (recommended, no installation required)

```
1. In the instance list, click "Remote Connection"
2. Select "Remote Connection via Workbench"
3. Enter username: root
4. Enter password: the password you set
5. Click "OK"
```

#### Option 2: Use PowerShell / CMD

```powershell
# PowerShell または CMD を開く
ssh root@your-public-ip

# 初回接続の確認に yes を入力する
# パスワードを入力して Enter を押す（非表示）
```

#### Option 3: Use PuTTY

```
1. Download PuTTY: https://www.putty.org
2. Open PuTTY
3. Host Name: Enter public IP
4. Port: 22
5. Connection Type: SSH
6. Click Open
7. Enter username: root
8. Enter password
```

### 3.3 Mac / Linux Connection Methods

```bash
# ターミナルを開く
ssh root@your-public-ip

# 使用例を示す
ssh root@47.98.123.45

# 初回接続の確認が表示される
The authenticity of host '47.98.123.45' can't be established.
ECDSA key fingerprint is SHA256:xxxxx.
Are you sure you want to continue connecting (yes/no)?

# yes を入力して Enter を押す

# パスワードを入力する（入力中は非表示）
root@47.98.123.45's password:

# 接続成功時の表示を示す
Welcome to Ubuntu 22.04.3 LTS
```

### 3.4 Use SSH key login (more secure)

#### 3.4.1 Create a key pair

```bash
# ローカルで鍵を生成する
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"

# 保存先の確認では Enter を押して既定値を使用する
Enter file to save the key: ~/.ssh/id_rsa

# パスフレーズは Enter を押して省略できる
Enter passphrase:

# 2 つのファイルが生成される
~/.ssh/id_rsa      # 秘密鍵は安全に保管する
~/.ssh/id_rsa.pub  # 公開鍵をサーバーにアップロードする
```

#### 3.4.2 Upload the Public Key

```bash
# 方法 1: ssh-copy-id を使用する（Mac/Linux）
ssh-copy-id -i ~/.ssh/id_rsa.pub root@your-public-ip

# 方法 2: 手動でコピーする
# 最初はパスワードでログインする
ssh root@your-public-ip

# .ssh ディレクトリを作成する
mkdir -p ~/.ssh
chmod 700 ~/.ssh

# ローカルで公開鍵をコピーする
cat ~/.ssh/id_rsa.pub

# サーバーに公開鍵を追加する
nano ~/.ssh/authorized_keys
# 公開鍵を貼り付けて保存し終了する

# アクセス権を設定する
chmod 600 ~/.ssh/authorized_keys

# 終了する
exit
```

#### 3.4.3 Log in with a key

```bash
# パスワードなしで直接ログインできる
ssh root@your-public-ip

# 独自の鍵ファイルを使用する場合
ssh -i ~/.ssh/your_key root@your-public-ip
```

### 3.5 Configure an SSH Shortcut

```bash
# ローカルの SSH 設定を編集する
nano ~/.ssh/config

# 以下の内容を追加する
Host aifrontiers
    HostName your-public-ip
    User root
    IdentityFile ~/.ssh/id_rsa

# 保存後は直接接続できる
ssh aifrontiers
```

---

## 4. Configure the server environment

### 4.1 First Login Setup

```bash
# システムを更新する
apt update && apt upgrade -y

# タイムゾーンを設定する
timedatectl set-timezone Asia/Shanghai

# タイムゾーンを確認する
date
# 表示の例: Thu Mar 27 16:00:00 CST 2026
```

### 4.2 Create a regular user (recommended)

```bash
# ユーザーを作成する
adduser ubuntu

# パスワードを設定する
# パスワードを 2 回入力する

# sudo 権限を追加する
usermod -aG sudo ubuntu

# 新しいユーザーに切り替える
su - ubuntu
```

### 4.3 Configure the firewall

```bash
# UFW をインストールする
apt install -y ufw

# 必要なポートを許可する
ufw allow 22/tcp    # SSH
ufw allow 80/tcp    # HTTP
ufw allow 443/tcp   # HTTPS

# ファイアウォールを有効にする
ufw enable

# 状態を確認する
ufw status
```

### 4.4 Install Docker

```bash
# パッケージを更新する
apt update

# 依存関係をインストールする
apt install -y ca-certificates curl gnupg lsb-release

# Docker の公式 GPG 鍵を追加する
mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg

# Docker リポジトリを追加する
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null

# Docker をインストールする
apt update
apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# Docker を起動する
systemctl start docker
systemctl enable docker

# インストールを確認する
docker --version
docker compose version

# 試しに実行する
docker run hello-world
```

### 4.5 Configure Docker (regular user)

```bash
# 一般ユーザー ubuntu を使用する場合
# ユーザーを docker グループに追加する
usermod -aG docker ubuntu

# 再ログインして反映する
exit
ssh aifrontiers
su - ubuntu

# sudo なしで確認する
docker ps
```

### 4.6 Install Other Tools

```bash
# 一般的なツールをインストールする
apt install -y git vim wget curl htop net-tools

# 必要に応じて Node.js をインストールする
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# Python 3 をインストールする（通常は導入済み）
apt install -y python3 python3-pip python3-venv
```

### 4.7 Configure Swap (small-memory servers)

```bash
# swap の有無を確認する
swapon --show

# なければ 2GB の swap を作成する
fallocate -l 2G /swapfile
chmod 600 /swapfile
mkswap /swapfile
swapon /swapfile

# 永続化する
echo '/swapfile none swap sw 0 0' >> /etc/fstab

# swap の使用を最適化する
sysctl vm.swappiness=10
echo 'vm.swappiness=10' >> /etc/sysctl.conf

# 動作を確認する
free -h
```

---

## 5. Deploy the project

### 5.1 Upload Project Code

#### Option 1: Git Clone (recommended)

```bash
# Git をインストールする
apt install -y git

# プロジェクトをクローンする
git clone https://github.com/longcodexio/ai-frontiers.git

# プロジェクトのディレクトリに移動する
cd ai-frontiers
```

#### Option 2: SCP Upload

```bash
# ローカルでアーカイブを作成する
cd /path/to/ai-frontiers
tar -czvf ai-frontiers.tar.gz .

# サーバーにアップロードする
scp ai-frontiers.tar.gz root@your-ip:/root/

# サーバーで展開する
ssh root@your-ip
cd /root
mkdir -p ai-frontiers
tar -xzvf ai-frontiers.tar.gz -C ai-frontiers
cd ai-frontiers
```

#### Option 3: Use rsync (recommended for development)

```bash
# ローカルで実行する
rsync -avz --progress \
  --exclude 'node_modules' \
  --exclude '.git' \
  --exclude 'venv' \
  --exclude '__pycache__' \
  --exclude '.env' \
  /path/to/ai-frontiers/ \
  root@your-ip:/root/ai-frontiers/
```

### 5.2 Configure environment variables

```bash
# プロジェクトのディレクトリに移動する
cd /root/ai-frontiers

# テンプレートをコピーする
cp .env.example .env

# 設定を編集する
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

### 5.3 Update Docker Configuration (China registry mirrors)

```bash
# Docker のミラーを設定する
mkdir -p /etc/docker

# 設定を編集する
nano /etc/docker/daemon.json
```

```json
{
  "registry-mirrors": [
    "https://docker.1panel.live",
    "https://docker.anyhub.us.kg",
    "https://dockerhub.icu"
  ],
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  }
}
```

```bash
# Docker を再起動する
systemctl daemon-reload
systemctl restart docker
```

### 5.4 Build and Start Services

```bash
# デプロイスクリプトに実行権限を付与する
chmod +x deploy.sh

# デプロイを実行する
./deploy.sh
```

#### Or run manually

```bash
# ベースイメージを取得する
docker compose -f docker-compose.prod.yml pull

# プロジェクトのイメージをビルドする
docker compose -f docker-compose.prod.yml build

# サービスを起動する
docker compose -f docker-compose.prod.yml up -d

# 状態を確認する
docker compose -f docker-compose.prod.yml ps
```

### 5.5 Check Service Status

```bash
# 実行中のコンテナを表示する
docker ps

# 以下が表示される
# - aifrontiers-postgres
# - aifrontiers-redis
# - aifrontiers-api
# - aifrontiers-frontend
# - aifrontiers-nginx

# ログを表示する
docker compose -f docker-compose.prod.yml logs -f

# 特定のサービスのログを表示する
docker compose -f docker-compose.prod.yml logs -f api
```

### 5.6 Health check

```bash
# API を確認する
curl http://localhost:8000/health

# 期待される出力を示す
# {"status":"healthy","version":"0.1.0","environment":"production"}

# フロントエンドを確認する
curl -I http://localhost:3000

# Nginx を確認する
curl -I http://localhost
```

### 5.7 Run the Crawler to Fetch Data

```bash
# API コンテナに入る
docker compose -f docker-compose.prod.yml exec api bash

# クローラーを実行する
python scripts/fetch_arxiv.py

# 出力を確認する
# 表示の例: "Fetched XX papers"

# コンテナを終了する
exit
```

### 5.8 Access the Application

```
Open in a browser:
- Frontend: http://your-public-ip
- API Documentation: http://your-public-ip/api/docs
- Health check: http://your-public-ip/health
```

---

## 6. Configure a domain and SSL

### 6.1 Purchase a Domain

#### Purchase through Alibaba Cloud

```
1. Visit https://wanwang.aliyun.com
2. Search for a domain
3. Choose a suffix (.com, .cn etc.)
4. Add to cart
5. Purchase (identity verification required)

Reference prices:
- .com: ¥55/year
- .cn: ¥29/year
- .net: ¥69/year
```

### 6.2 ICP Filing (required)

⚠️ **Important**: Mainland China servers require ICP filing

#### Filing Process

```
1. Console → Search "ICP filing"
2. Click "Start Filing"
3. Enter registrant information:
   - Individual/business information
   - Identity document details
   - Contact
4. Enter website information:
   - Domain
   - Website name
   - Website content
5. Upload documents:
   - ID photo
   - Photo holding your ID
   - Domain certificate
6. Submit for review
7. Wait for Alibaba Cloud preliminary review (1-2 days)
8. Wait for regulator review (5-20 days)
9. Filing approved
```

#### Filing Notes

```
- Website names cannot contain words such as "blog" or "forum"
- A signed commitment letter is required
- The website is unavailable during filing
- Display the filing number in the website footer
```

### 6.3 Configure DNS

```
1. Console → Domain → DNS settings
2. Add a record:

Type: A
Host record: @
DNS route: Default
Record value: your-public-ip
TTL: 10 minutes

Type: A
Host record: www
DNS route: Default
Record value: your-public-ip
TTL: 10 minutes

3. Save
```

#### Verify DNS

```bash
# 10 分待ってから確認する
ping yourdomain.com

# 自分の公開 IP が返される
```

### 6.4 Request a free SSL certificate

#### Alibaba Cloud Free Certificate

```
1. Console → Search "SSL certificate"
2. Click "Purchase Certificate"
3. Select:
   - Brand: Digicert
   - Type: DV single domain
   - Instance type: Free edition
4. Purchase (0 CNY)
5. Request Certificate:
   - Enter the domain
   - Choose a verification method: DNS verification
   - Submit the request
6. Follow the prompts to add DNS records for verification
7. Wait for issuance (minutes to hours)
```

#### Download Certificate

```
1. After issuance, click "Download"
2. Select the "Nginx" format
3. Download includes:
   - yourdomain.com.pem  (Certificate file)
   - yourdomain.com.key  (Private key file)
```

### 6.5 Configure Nginx SSL

```bash
# 証明書をサーバーにアップロードする
# ローカルで実行する
scp yourdomain.com.pem root@your-ip:/root/ai-frontiers/deployment/nginx/ssl/cert.pem
scp yourdomain.com.key root@your-ip:/root/ai-frontiers/deployment/nginx/ssl/key.pem

# サーバーでアクセス権を設定する
ssh root@your-ip
cd /root/ai-frontiers
chmod 600 deployment/nginx/ssl/*.pem
```

### 6.6 Restart Services

```bash
# Nginx を再起動する
docker compose -f docker-compose.prod.yml restart nginx

# またはすべてのサービスを再起動する
docker compose -f docker-compose.prod.yml down
docker compose -f docker-compose.prod.yml up -d
```

### 6.7 Verify HTTPS

```bash
# HTTPS をテストする
curl https://yourdomain.com/health

# ブラウザーでアクセスする
https://yourdomain.com

# 南京錠アイコンが表示される
```

---

## 7. Costs

### 7.1 Alibaba Cloud ECS Pricing

#### Subscription Pricing

| Configuration | vCPU | Memory | Bandwidth | Monthly cost | Annual cost |
|------|------|------|------|--------|--------|
| ecs.t5-c1m2.large | 2 | 4GB | 5M | ~¥80 | ~¥800 |
| ecs.c6.large | 2 | 4GB | 5M | ~¥150 | ~¥1500 |
| ecs.g6.large | 2 | 8GB | 5M | ~¥200 | ~¥2000 |

#### Pay-as-you-go Pricing

| Configuration | Hourly cost | Monthly cost (730 hours) |
|------|----------|-------------------|
| ecs.t5-c1m2.large | ~¥0.15 | ~¥110 |
| ecs.c6.large | ~¥0.25 | ~¥183 |

### 7.2 New User Discounts

```
New users only:
- ecs.t5-c1m2.large (2 cores, 4G): ¥99/year
- ecs.c6.large (2 cores, 4G): ¥199/year
- Limited to 1-3 instances
- First purchase only
```

### 7.3 Other Costs

| Service | Cost |
|------|------|
| Domain .com | ¥55/year |
| ICP Filing | Free |
| SSL certificate | Free |
| Data disk 20GB | ~¥6/month |
| Snapshot backup | ~¥0.12/GB/month |

### 7.4 Estimated Total Cost

```
Minimum configuration (New User Discounts):
- ECS: ¥99/year
- Domain: ¥55/year
- Total: ¥154/year (about ¥13/month)

Standard configuration:
- ECS: ¥800/year
- Domain: ¥55/year
- Total: ¥855/year (about ¥71/month)
```

---

## 8. FAQ

### 8.1 SSH Connection Refused

```bash
# 問題の例: Connection refused

Check:
1. Check whether the security group allows port 22
2. Check whether the instance is running
3. Check whether the password is correct

Solution:
Console → Instance → Security group → Configure rules → Add an inbound rule
port: 22
Protocol: TCP
Authorized source: 0.0.0.0/0
```

### 8.2 Website Unreachable

```bash
# 問題の例: ブラウザーでアクセスできない

Checklist:
1. Check whether the instance is running
2. Check whether the security group allows ports 80/443
3. Check firewall rules
4. Check that Docker containers are running
5. Check ICP filing (required in mainland China)

# セキュリティグループを確認する
Console → Instance → Security group → Configure rules

# ファイアウォールを確認する
ufw status

# コンテナを確認する
docker ps
```

### 8.3 Domain Unreachable

```bash
# 問題の例: IP では接続できるがドメインでは接続できない

Check:
1. Check DNS configuration
2. Check ICP filing completion
3. Check whether the filing is effective

# 名前解決を確認する
ping yourdomain.com

# ICP 登録の状態を確認する
Console → ICP filing → Check status
```

### 8.4 Docker Image Pulls Are Slow

```bash
# 問題の例: イメージの取得がタイムアウトする

Solution: Configure domestic registry mirrors
nano /etc/docker/daemon.json

{
  "registry-mirrors": [
    "https://docker.1panel.live",
    "https://docker.anyhub.us.kg"
  ]
}

systemctl restart docker
```

### 8.5 Insufficient Disk Space

```bash
# ディスクを確認する
df -h

# Docker をクリーンアップする
docker system prune -a

# ログを削除する
journalctl --vacuum-time=3d

# ディスクを拡張する
Console → Instance → Disk → Expand
```

### 8.6 Insufficient Memory

```bash
# メモリを確認する
free -h

# Swap を追加する
fallocate -l 2G /swapfile
chmod 600 /swapfile
mkswap /swapfile
swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

---

## Appendix: Command Reference

### Service Management

```bash
# コンテナの状態を確認する
docker ps
docker compose -f docker-compose.prod.yml ps

# ログを表示する
docker compose -f docker-compose.prod.yml logs -f
docker compose -f docker-compose.prod.yml logs -f api

# サービスを再起動する
docker compose -f docker-compose.prod.yml restart
docker compose -f docker-compose.prod.yml restart api

# サービスを停止する
docker compose -f docker-compose.prod.yml down

# サービスを起動する
docker compose -f docker-compose.prod.yml up -d
```

### System monitoring

```bash
# CPU とメモリを監視する
htop

# ディスク容量を確認する
df -h

# メモリ使用量を確認する
free -h

# ネットワーク接続を確認する
netstat -tlnp

# システム負荷を確認する
uptime
```

### File Operations

```bash
# ファイルをアップロードする
scp file.txt root@IP:/root/

# ファイルをダウンロードする
scp root@IP:/root/file.txt ./

# ディレクトリを同期する
rsync -avz ./local/ root@IP:/root/remote/
```

---

## Contact Support

- Alibaba Cloud documentation: https://help.aliyun.com
- Support tickets: Console → Tickets → Submit a ticket
- Support phone: 95187

---

**Document version**: 1.0
**Updated**: 2026-03-27
**Applies to**: AI Frontiers
