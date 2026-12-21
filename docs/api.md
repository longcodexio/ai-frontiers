# API Design Document

## 📝 Overview

The AI Frontiers API follows a RESTful design.

**Base URL**: `https://api.aifrontiers.com/v1`

**Authentication Methods**: Bearer Token (JWT) or API Key

---

## 🔐 Authentication

### JWT Authentication

```http
Authorization: Bearer <access_token>
```

### API Key Authentication

```http
X-API-Key: <your_api_key>
```

---

## 📚 Endpoints

### 1. Authentication

#### 1.1 Register a User

```http
POST /auth/register
```

**Request body**:
```json
{
  "email": "user@example.com",
  "password": "secure_password",
  "preferences": {
    "language": "zh",
    "categories": ["nlp", "computer_vision"]
  }
}
```

**Response** (201 Created):
```json
{
  "id": 1,
  "email": "user@example.com",
  "created_at": "2024-03-15T10:30:00Z"
}
```

---

#### 1.2 Log in

```http
POST /auth/login
```

**Request body**:
```json
{
  "email": "user@example.com",
  "password": "secure_password"
}
```

**Response** (200 OK):
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "token_type": "bearer",
  "expires_in": 1800
}
```

---

### 2. Content

#### 2.1 Get the Content List

```http
GET /contents?page=1&size=20&category=nlp&tags=transformer&sort=published_at
```

**Parameters**:
- `page` (int): Page number (Default: 1)
- `size` (int): Items per page (Default: 20, maximum: 100)
- `category` (string, optional): Category filter
- `tags` (string, optional): Tag filter (comma-separated)
- `sort` (string, optional): Sort order (published_at, popularity)
- `language` (string, optional): Language (zh, en)

**Response** (200 OK):
```json
{
  "items": [
    {
      "id": 123,
      "title": "GPT-4 new features",
      "summary": "Detailed description of new GPT-4 features...",
      "category": "nlp",
      "tags": ["gpt-4", "openai", "llm"],
      "source": "OpenAI Blog",
      "original_url": "https://openai.com/blog/...",
      "published_at": "2024-03-15T09:00:00Z",
      "view_count": 1234,
      "like_count": 56
    }
  ],
  "total": 150,
  "page": 1,
  "size": 20,
  "pages": 8
}
```

---

#### 2.2 Get Content Details

```http
GET /contents/{content_id}
```

**Response** (200 OK):
```json
{
  "id": 123,
  "title": "GPT-4 new features",
  "summary": "Detailed description of new GPT-4 features...",
  "content": "Full content...",
  "category": "nlp",
  "tags": ["gpt-4", "openai", "llm"],
  "source": "OpenAI Blog",
  "original_url": "https://openai.com/blog/...",
  "published_at": "2024-03-15T09:00:00Z",
  "translations": {
    "en": "Introduction to new features of GPT-4...",
    "ja": "GPT-4の新機能について..."
  },
  "related_contents": [
    {
      "id": 124,
      "title": "Related article 1",
      "similarity_score": 0.85
    }
  ],
  "metadata": {
    "author": "OpenAI Team",
    "read_time": 5
  }
}
```

---

#### 2.3 Search

```http
GET /search?q=gpt-4&use_semantic=true&page=1&size=20
```

**Parameters**:
- `q` (string): Search query
- `use_semantic` (bool): Use semantic search (Default: false)
- `page` (int): Page number
- `size` (int): Items per page
- `filters` (object, optional): Filters

**Response** (200 OK):
```json
{
  "items": [
    {
      "id": 123,
      "title": "GPT-4 new features",
      "summary": "...",
      "highlight": "GPT-4 <em>new</em> features...",
      "score": 0.92
    }
  ],
  "total": 45,
  "page": 1,
  "size": 20,
  "query_time_ms": 45
}
```

---

### 3. Recommendations

#### 3.1 Personalized recommendations

```http
GET /recommendations?page=1&size=20
```

**Request headers**: `Authorization: Bearer <token>`

**Response** (200 OK):
```json
{
  "items": [
    {
      "id": 125,
      "title": "Claude 3 latest updates",
      "summary": "...",
      "recommendation_reason": "Related to articles you viewed",
      "score": 0.88
    }
  ],
  "algorithm": "hybrid",
  "last_updated": "2024-03-15T10:00:00Z"
}
```

---

#### 3.2 Similar Content

```http
GET /contents/{content_id}/similar?k=10
```

**Response** (200 OK):
```json
{
  "items": [
    {
      "id": 126,
      "title": "Similar article 1",
      "similarity_score": 0.91
    }
  ],
  "based_on": {
    "id": 123,
    "title": "Original article"
  }
}
```

---

### 4. Users

#### 4.1 Get User Profile

```http
GET /users/me
```

**Request headers**: `Authorization: Bearer <token>`

**Response** (200 OK):
```json
{
  "id": 1,
  "email": "user@example.com",
  "preferences": {
    "language": "zh",
    "categories": ["nlp", "computer_vision"],
    "daily_digest": true
  },
  "stats": {
    "views_count": 234,
    "likes_count": 45,
    "bookmarks_count": 12
  },
  "created_at": "2024-01-01T00:00:00Z"
}
```

---

#### 4.2 Update User Settings

```http
PATCH /users/me
```

**Request body**:
```json
{
  "preferences": {
    "language": "en",
    "categories": ["nlp", "reinforcement_learning"]
  }
}
```

**Response** (200 OK):
```json
{
  "id": 1,
  "preferences": {
    "language": "en",
    "categories": ["nlp", "reinforcement_learning"]
  }
}
```

---

#### 4.3 Record User Activity

```http
POST /users/me/actions
```

**Request body**:
```json
{
  "content_id": 123,
  "action_type": "view"  // view, like, bookmark, share
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "action_id": 5678
}
```

---

### 5. API Key Management

#### 5.1 Create API Key

```http
POST /api-keys
```

**Request body**:
```json
{
  "name": "My application",
  "rate_limit": 100
}
```

**Response** (201 Created):
```json
{
  "id": 1,
  "name": "My application",
  "api_key": "ak_live_abc123...",  // 初回のみ表示する
  "rate_limit": 100,
  "created_at": "2024-03-15T10:00:00Z"
}
```

---

#### 5.2 API Key List

```http
GET /api-keys
```

**Response** (200 OK):
```json
{
  "items": [
    {
      "id": 1,
      "name": "My application",
      "key_prefix": "ak_live_abc***",
      "rate_limit": 100,
      "last_used_at": "2024-03-15T09:30:00Z",
      "created_at": "2024-03-15T10:00:00Z"
    }
  ]
}
```

---

### 6. Knowledge graph

#### 6.1 Get Entity Relationships

```http
GET /knowledge-graph/{entity}?depth=2
```

**Parameters**:
- `entity` (string): Entity name (e.g.: "GPT-4")
- `depth` (int): Relationship depth (Default: 2, maximum: 3)

**Response** (200 OK):
```json
{
  "nodes": [
    {
      "id": "gpt-4",
      "name": "GPT-4",
      "type": "model",
      "description": "Large language model developed by OpenAI"
    },
    {
      "id": "openai",
      "name": "OpenAI",
      "type": "company"
    }
  ],
  "edges": [
    {
      "source": "gpt-4",
      "target": "openai",
      "relation": "developed_by",
      "weight": 0.95
    }
  ]
}
```

---

## 🚦 Rate Limiting

### Limits

| Plan | Requests | Period |
|------|--------|--------|
| Free | 100 | 1 hour |
| Basic | 1,000 | 1 hour |
| Pro | 10,000 | 1 hour |

### Response Headers

```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1705312800
```

---

## ❌ Error Responses

### Error Format

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input parameters",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ]
  }
}
```

### HTTP Status Codes

- `400 Bad Request`: Invalid request parameters
- `401 Unauthorized`: Authentication failed
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Internal server error

---

## 📊 Statistics API

#### Site Statistics

```http
GET /stats
```

**Response** (200 OK):
```json
{
  "total_contents": 5000,
  "total_users": 1200,
  "active_users_today": 234,
  "popular_categories": [
    {"name": "nlp", "count": 1500},
    {"name": "computer_vision", "count": 1200}
  ],
  "last_updated": "2024-03-15T10:00:00Z"
}
```

---

## 🔄 Webhooks

### Event Subscriptions

```http
POST /webhooks
```

**Request body**:
```json
{
  "url": "https://your-app.com/webhook",
  "events": ["content.created", "content.updated"],
  "secret": "webhook_secret"
}
```

**Event payload**:
```json
{
  "event": "content.created",
  "timestamp": "2024-03-15T10:00:00Z",
  "data": {
    "id": 123,
    "title": "New article",
    "url": "https://aifrontiers.com/contents/123"
  }
}
```

---

## 📖 SDK

### Python SDK

```python
from ai_frontiers import Client

client = Client(api_key="your_api_key")

# コンテンツ一覧を取得する
contents = client.contents.list(
    category="nlp",
    page=1,
    size=20
)

# 検索する
results = client.search(
    q="GPT-4",
    use_semantic=True
)

# おすすめを取得する
recommendations = client.recommendations.get()
```

---

**Last updated**: 2024-03-26
**API Version**: v1
