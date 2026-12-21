# Release Process Guide

> **Version**: 1.0
> **Updated**: 2026-03-29

---

## 📋 Release Overview

```mermaid
flowchart LR
    Merge["1. Merge code"] --> Tests["2. Pass tests"] --> Checklist["3. Complete checklist"] --> Release["4. Tag release"] --> Verify["5. Verify and monitor"]
```

---

## 1️⃣ Merge Code

### Prerequisites

- [ ] PR has passed Code Review
- [ ] All CI checks pass
- [ ] The branch is synchronized with main

### Merge Steps

```bash
# 1. main ブランチであることを確認する
git checkout main
git pull origin main

# 2. GitHub UI またはコマンドで PR をマージする
gh pr merge <PR_NUMBER> --squash --delete-branch

# 3. 最新のコードを取得する
git pull origin main
```

---

## 2️⃣ Test and Validate

### Local Tests

```bash
# バックエンドのテストを実行する
cd api
pytest tests/ -v

# フロントエンドをビルドする
cd ../frontend
npm run build
npm run lint
```

### Staging Tests

```bash
# staging にデプロイする
docker compose -f docker-compose.staging.yml up -d --build

# 結合テストを実行する
./scripts/run_integration_tests.sh staging
```

---

## 3️⃣ Release Checklist

### Run the checklist script

```bash
./scripts/checklist.sh
```

### Manual Checks

| Check | Description |
|--------|------|
| Code Review | At least one reviewer has approved |
| Test coverage | Core features have tests |
| Documentation updates | API/architecture documentation updated |
| Changelog | CHANGELOG.md updated |
| Sensitive data | No exposed keys or passwords |
| Backward compatible | No breaking changes (or a migration plan exists) |

---

## 4️⃣ Create a Release

### Automatic Release (recommended)

```bash
# Patch バージョンを更新する（v1.0.0 -> v1.0.1）
./scripts/release.sh patch "fix search bug"

# Minor バージョンを更新する（v1.0.0 -> v1.1.0）
./scripts/release.sh minor "Add Redis Cache"

# Major バージョンを更新する（v1.0.0 -> v2.0.0）
./scripts/release.sh major "Architecture refactoring"
```

### Manual Release

```bash
# 1. タグを作成する
git tag -a v1.0.1 -m "Release v1.0.1: fix search bug"

# 2. タグをプッシュする
git push origin v1.0.1

# 3. GitHub が自動でビルドしてデプロイする
```

---

## 5️⃣ Verify Deployment

### Automatic Deployment

CI/CD automatically deploys to production after a tag is pushed.

### Manual Deployment

```bash
# SSH でサーバーに接続する
ssh root@<SERVER_IP>

# 最新のコードを取得する
cd /root/ai-frontiers
git pull origin main

# 再ビルドしてデプロイする
docker compose -f docker-compose.prod.yml up -d --build

# ログを表示する
docker compose -f docker-compose.prod.yml logs -f
```

### Health check

```bash
# API のヘルスチェックを行う
curl http://localhost:8000/health

# フロントエンドへの接続を確認する
curl http://localhost:3000

# データベースへの接続を確認する
docker compose exec postgres pg_isready
```

---

## 🚨 Rollback Plan

### Quick Rollback

```bash
# 最近のタグを表示する
git tag -l | tail -5

# 前のバージョンに戻す
git checkout <PREVIOUS_TAG>
docker compose -f docker-compose.prod.yml up -d --build
```

### Database Rollback

```bash
# データベースマイグレーションがある場合
cd api
alembic downgrade -1
```

---

## 📊 Post-release Monitoring

### Monitoring Metrics

| Metric | Check frequency | Alert threshold |
|------|----------|----------|
| API Availability | 1 minute | <99% |
| Response time | 1 minute | >500ms |
| Error rate | 1 minute | >1% |
| Disk space | 5 minutes | >80% |

### View logs

```bash
# リアルタイムでログを確認する
docker compose logs -f api

# 最近のエラーを確認する
docker compose logs api 2>&1 | grep -i error | tail -20
```

---

## 📝 Release Notification Templates

### Release Succeeded

```markdown
## 🚀 Release v1.0.1

**Release time**: 2026-03-29
**Release type**: Patch

### Changes
- Fix HTTP 500 errors in the search endpoint
- Improve homepage loading speed

### Deployment Status
✅ Deployed to production
✅ Health checks passed
✅ Monitoring healthy

### Related Issue
- #123 fix search bug
```

### Release Failed

```markdown
## ❌ Release v1.0.1 Failed

**Release time**: 2026-03-29
**Failure reason**: [Describe the failure]

### Current Status
- Production: Roll back to v1.0.0
- Impact: [Describe the impact]

### Follow-up Plan
- [ ] Fix the issue
- [ ] Retest
- [ ] Release again
```

---

## 🔧 Command Reference

```bash
# 現在のバージョンを表示する
git describe --tags

# リリース履歴を表示する
git tag -l | sort -V

# 指定バージョンの変更を表示する
git log v1.0.0..v1.0.1 --oneline

# バージョン間の差分を比較する
git diff v1.0.0 v1.0.1

# リモートタグを削除する（注意して実行）
git push --delete origin v1.0.1
```

---

**Document version**: 1.0
**Last updated**: 2026-03-29
