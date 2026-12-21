# System Architecture (target design)

> This document describes the planned design. Several parts, including recommendations, the knowledge graph (Neo4j), Elasticsearch search, and the admin dashboard, are not implemented yet. See the README for what exists today.

## 📐 Architecture Overview

AI Frontiers uses a scalable, highly available microservice architecture.

### Overall Architecture

```mermaid
flowchart TD
    Presentation["Presentation: Web App (Next.js), Mobile Web, Admin Dashboard"] -->|HTTPS| Gateway["Gateway: Nginx reverse proxy and load balancing; SSL termination, rate limits, routing"]
    Gateway --> Services["Services: API (FastAPI), recommendations, search, users"]
    Services --> Processing["Processing: crawler, NLP, translation, knowledge graph"]
    Processing --> Data["Data: PostgreSQL (RDB), Redis (cache), Elasticsearch (search), Neo4j (graph)"]
```

---

## 🔧 Service Design

### 1. Crawler Service

**Responsibilities**:
- Collect data from multiple sources
- Deduplication
- Data cleaning
- Task scheduling

**Technology Stack**:
- Python 3.11
- Scrapy
- APScheduler
- Redis (Queue)

**Core Components**:

```python
class CrawlerService:
    """
    クローラーサービス
    """

    def __init__(self):
        self.scheduler = AsyncIOScheduler()
        self.redis_queue = RedisQueue()
        self.deduplicator = URLDeduplicator()

    async def crawl_source(self, source: SourceConfig):
        """
        指定されたソースを収集する

        Args:
            source: ソースの設定

        Returns:
            収集したコンテンツの一覧
        """
        # 実装の詳細を記述する
        pass
```

**Scheduling Strategy**:
- Important sources: 5-minute intervals
- Standard sources: 15-minute intervals
- Low-priority sources: 1-hour intervals

---

### 2. NLP Processing Service

**Responsibilities**:
- Text summarization
- Entity extraction
- Keyword extraction
- Sentiment analysis

**Technology Stack**:
- Python 3.11
- Claude API (Anthropic)
- Sentence Transformers
- spaCy

**Processing Pipeline**:

```mermaid
flowchart TD
    Raw["Raw content"] --> Clean["Text cleaning: remove HTML tags and noise"]
    Clean --> Summary["Summary generation: 200-character summary via Claude API"]
    Summary --> Entities["Entity extraction: model, company, and person names"]
    Entities --> Embedding["Embeddings: generate a 384-dimensional vector"]
    Embedding --> Category["Categorize: papers, news, blogs, etc."]
    Category --> Processed["Processed content"]
```

**API Design**:

```python
class NLPProcessor:
    """
    NLP 処理を行うサービス
    """

    async def process_content(self, content: str) -> ProcessedContent:
        """
        コンテンツを処理する

        Args:
            content: 元のテキスト

        Returns:
            処理済みのコンテンツ（要約、エンティティ、ベクトル）
        """
        cleaned = await self.clean(content)
        summary = await self.summarize(cleaned)
        entities = await self.extract_entities(cleaned)
        embedding = self.generate_embedding(cleaned)

        return ProcessedContent(
            original=content,
            cleaned=cleaned,
            summary=summary,
            entities=entities,
            embedding=embedding
        )
```

---

### 3. Recommendation Service

**Responsibilities**:
- Personalized recommendations
- Similar Content
- Popular content recommendations

**Recommendation Algorithms**:

#### 3.1 Collaborative Filtering (Collaborative Filtering)

```python
def collaborative_filter(user_id: int, k: int = 20) -> List[Content]:
    """
    ユーザーに基づく協調フィルタリング

    Args:
        user_id: ユーザー ID
        k: おすすめの件数

    Returns:
        おすすめのコンテンツ一覧
    """
    # 1. 類似ユーザーを探す
    similar_users = find_similar_users(user_id)

    # 2. 類似ユーザーが好むコンテンツを集める
    candidate_items = get_items_liked_by_users(similar_users)

    # 3. スコアを計算する
    scored_items = calculate_scores(candidate_items, similar_users)

    # 4. 上位 K 件を返す
    return scored_items[:k]
```

#### 3.2 Content-based Recommendations (Content-Based Filtering)

```python
def content_based_filter(user_id: int, k: int = 20) -> List[Content]:
    """
    コンテンツに基づくおすすめ

    Args:
        user_id: ユーザー ID
        k: おすすめの件数

    Returns:
        おすすめのコンテンツ一覧
    """
    # 1. ユーザーベクトルを取得する
    user_embedding = get_user_embedding(user_id)

    # 2. Elasticsearch でベクトル類似度を検索する
    similar_contents = es.search(
        index="contents",
        body={
            "query": {
                "script_score": {
                    "query": {"match_all": {}},
                    "script": {
                        "source": "cosineSimilarity(params.query_vector, 'embedding')",
                        "params": {"query_vector": user_embedding}
                    }
                }
            },
            "size": k
        }
    )

    return similar_contents
```

#### 3.3 Hybrid Recommendations

```python
def hybrid_recommend(user_id: int, k: int = 20) -> List[Content]:
    """
    協調フィルタリングとコンテンツを組み合わせたおすすめ

    Args:
        user_id: ユーザー ID
        k: おすすめの件数

    Returns:
        おすすめのコンテンツ一覧
    """
    # 各手法でおすすめを取得する
    cf_items = collaborative_filter(user_id, k=50)
    cb_items = content_based_filter(user_id, k=50)
    hot_items = get_hot_items(k=20)

    # 重み付けして統合する
    merged = merge_with_weights(
        cf_items,    # 重みを設定する: 0.3
        cb_items,    # 重みを設定する: 0.5
        hot_items    # 重みを設定する: 0.2
    )

    return merged[:k]
```

---

### 4. Search Service

**Responsibilities**:
- Full-text search
- Semantic search
- Faceted search

**Technology Stack**:
- Elasticsearch 8
- KNN Search (Vector search)

**Index Design**:

```json
{
  "mappings": {
    "properties": {
      "title": {
        "type": "text",
        "analyzer": "standard",
        "fields": {
          "keyword": {"type": "keyword"}
        }
      },
      "summary": {
        "type": "text",
        "analyzer": "standard"
      },
      "category": {
        "type": "keyword"
      },
      "tags": {
        "type": "keyword"
      },
      "source": {
        "type": "keyword"
      },
      "published_at": {
        "type": "date"
      },
      "embedding": {
        "type": "dense_vector",
        "dims": 384,
        "index": true,
        "similarity": "cosine"
      },
      "popularity_score": {
        "type": "float"
      }
    }
  }
}
```

---

### 5. API Gateway Service

**Responsibilities**:
- Route requests
- Authentication and authorization
- Rate limiting
- Logging

**Technology Stack**:
- FastAPI
- python-jose (JWT)
- fastapi-limiter

**API Design**:

```python
@app.get("/api/v1/contents")
async def get_contents(
    category: Optional[str] = None,
    tags: Optional[List[str]] = None,
    page: int = 1,
    size: int = 20,
    current_user: User = Depends(get_current_user)
):
    """
    コンテンツ一覧を取得する

    Args:
        category: カテゴリの絞り込み
        tags: タグの絞り込み
        page: ページ番号
        size: ページあたりの件数

    Returns:
        コンテンツの一覧
    """
    pass

@app.get("/api/v1/search")
async def search_contents(
    q: str,
    use_semantic: bool = False,
    page: int = 1,
    size: int = 20
):
    """
    コンテンツを検索する

    Args:
        q: 検索クエリ
        use_semantic: 意味検索を使用するか
        page: ページ番号
        size: ページあたりの件数

    Returns:
        検索の結果
    """
    pass
```

---

## 💾 Data Layer Design

### PostgreSQL Design

#### ER Diagram

```mermaid
erDiagram
    users ||--o{ user_actions : performs
    users ||--o{ api_keys : owns
    users {
        int id PK
        string email
        json preferences
        datetime created_at
    }
    user_actions {
        int id PK
        int user_id FK
        int content_id
        string action_type
        datetime created_at
    }
    api_keys {
        int id PK
        int user_id FK
        string key_hash
        int rate_limit
        bool is_active
    }
    contents {
        int id PK
        string title
        string summary
        string original_url
        string source
        string category
        datetime published_at
        vector embedding
        json metadata
        datetime created_at
    }
```

### Redis Design

#### Data Structures

```
# Cache
content:{id}                    # Content detail cache (TTL: 1h)
user:{id}:recommendations       # Recommendation cache (TTL: 15m)
search:{query_hash}:results     # Search result cache (TTL: 5m)

# Rankings
hot_contents:24h                # 24 hour popular content (ZSET)
hot_contents:7d                 # 7 day popular content (ZSET)

# Queue
queue:crawler:high              # High-priority crawler queue
queue:crawler:normal            # Normal-priority queue
queue:processing                # Processing queue

# Rate Limiting
ratelimit:{api_key}:{endpoint}  # Rate limit counter
```

---

## 🚀 Deployment Architecture

### MVP Phase (single server)

```mermaid
flowchart TD
    subgraph Server["Single server: 4 cores, 8GB RAM"]
        Nginx["Nginx :80"]
        Next["Next.js :3000"]
        API["FastAPI :8000"]
        DB["PostgreSQL :5432"]
        Redis["Redis :6379"]
        Elastic["Elasticsearch :9200"]
        Crawler["Crawler service"]
        Scheduler["Scheduler (Cron)"]
    end
```

**Cost**: $40-50/month

---

### Growth Phase (multiple servers)

```mermaid
flowchart TD
    LB["Load balancer (Nginx)"] --> App1["App #1 (FastAPI)"]
    LB --> App2["App #2 (FastAPI)"]
    LB --> App3["App #3 (FastAPI)"]
    App1 --> Data["Shared data services"]
    App2 --> Data
    App3 --> Data
    Data --> DB["PostgreSQL (primary/replica)"]
    Data --> Redis["Redis cluster"]
```

**Cost**: $150-300/month

---

## 📊 Performance optimization

### Caching Strategy

1. **Multi-level caching**
   - L1: Application memory (LRU Cache)
   - L2: Redis (Distributed cache)
   - L3: CDN (Cloudflare)

2. **Cache invalidation**
   - TTL mechanism
   - Event-driven (when content changes)

### Database Optimization

1. **Index Design**
   - Based on frequent query patterns
   - Use composite indexes

2. **Query Optimization**
   - Avoid N+1 queries
   - Lazy loading

3. **Connection pooling**
   - SQLAlchemy Pool
   - PgBouncer

---

## 🔒 Security Design

### Authentication and authorization

1. **JWT Authentication**
   - Access token: 30 minutes
   - Refresh token: 7 days

2. **API Key Authentication**
   - User-specific API Key
   - Rate limiting

### Data Protection

1. **Encryption**
   - Encryption at rest: PostgreSQL Encryption
   - Encryption in transit: TLS 1.3

2. **Input Validation**
   - Pydantic validation
   - SQL injection protection

---

**Last updated**: 2024-03-26
**Author**: System architect
