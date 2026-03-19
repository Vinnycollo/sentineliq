# SentinelIQ - Fintech Risk & Security Intelligence Platform

**Advanced Event-Driven Risk Detection, Real-Time Fraud Prevention, and Comprehensive Security Monitoring for Financial Institutions**

---

## 🎯 Overview

SentinelIQ is an enterprise-grade, event-driven platform designed for financial institutions to detect, prevent, and respond to fraud, security threats, and suspicious activities in real-time. Built with a modern microservices-ready architecture, it combines **rule-based risk scoring**, **behavioral analysis**, **machine learning integration**, and **immutable audit logging** to provide complete security posture for fintech organizations.

### Key Value Propositions
- ⚡ **Real-time Detection** - Sub-second decision latency for fraud scoring
- 🎯 **Multi-dimensional Risk** - Hard rules + velocity checks + behavioral analysis + ML
- 📋 **Regulatory Compliance** - Immutable audit trails, GDPR-ready retention policies
- 🔒 **Enterprise Security** - RBAC/ABAC, encrypted secrets, device fingerprinting, multi-factor authentication
- 📊 **Operational Visibility** - Native Prometheus/Grafana/Loki integration for observability
- 🏢 **Multi-tenant Ready** - Organization-scoped isolation for SaaS deployments

---

## 🚀 Key Features & Capabilities

### 1. **Event-Driven Risk Engine**
- **Real-time Event Processing**: Consumes authentication, transaction, and user behavior events
- **Hybrid Risk Scoring**:
  - **Hard Rules**: Immediate gatekeepers (sanctioned countries, credential stuffing detection)
  - **Velocity Checks**: Temporal anomalies (impossible travel, rapid login attempts)
  - **Behavioral Analysis**: Deviation from user baseline patterns
  - **ML Integration**: Isolation Forest-based unsupervised anomaly detection
  - **Composite Scoring**: Weighted combination across all dimensions

### 2. **Configurable Rule Framework**
- **YAML-Based Rules** - Deploy rules without code changes
- **Rule Categories**:
  - Compliance rules (OFAC/sanctions)
  - Fraud detection (account takeover, suspicious patterns)
  - Anomaly detection (geographic, velocity, behavioral)
  - Login security (brute force, credential stuffing)
- **Dynamic Updates** - Modify rules and reload without restart

### 3. **Multi-Layered Authentication & Authorization**
- **JWT-Based Authentication** with refresh tokens and session management
- **Role-Based Access Control (RBAC)** - Hierarchical roles (admin, analyst, viewer)
- **Attribute-Based Access Control (ABAC)** - Fine-grained contextual authorization
- **Multi-Tenancy** - Organization-scoped isolation
- **Multi-Factor Authentication** - TOTP-based MFA with device tracking
- **Email Verification & Password Reset** - Secure account recovery workflows

### 4. **Immutable Audit & Compliance Logging**
- **MinIO S3-Compatible Storage** - Immutable object storage for regulatory compliance
- **Structured JSON Logging** - Correlation IDs for request tracing
- **Comprehensive Audit Trail**:
  - Authentication attempts (success/failure)
  - User actions and permission changes
  - Risk decisions and enforcement actions
  - ABAC policy evaluations
- **GDPR Compliance** - Configurable retention policies

### 5. **Real-Time Monitoring & Observability**
- **Prometheus Metrics** - Application performance and custom metrics
- **Loki Log Aggregation** - Structured log storage and querying
- **Grafana Dashboards** - Pre-configured visualizations for:
  - System health and infrastructure
  - Risk distribution and fraud metrics
  - User activity patterns
  - Administrative operations
- **Request Tracing** - Correlation IDs through entire request lifecycle
- **Health Checks** - Readiness/liveness probes for Kubernetes

### 6. **Security Hardening**
- **OWASP Security Headers** - HSTS, CSP, X-Frame-Options, etc.
- **Trusted Host Middleware** - DNS rebinding attack prevention
- **Device Fingerprinting** - User-Agent and device tracking
- **Encrypted Secrets Management** - HashiCorp Vault integration
- **Redis Stream Persistence** - Event reliability with persistence
- **PII Scrubber Middleware** - Automatic sensitive data redaction

### 7. **Machine Learning & Analytics**
- **Isolation Forest Anomaly Detection** - Unsupervised ML for outlier detection
- **Feature Engineering** - Transaction patterns, temporal features, velocity metrics
- **Batch Training** - Daily/weekly model updates on historical data
- **Real-time Inference** - Pre-loaded models for sub-millisecond scoring
- **Explainability** - Feature importance tracking

---

## 📊 System Architecture

### High-Level Architecture
```
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND APPLICATIONS                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │   Admin      │  │   Analyst    │  │   User Dashboard     │  │
│  │  Dashboard   │  │  Dashboard   │  │   (React)            │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
└────────────────────────┬─────────────────────────────────────────┘
                         │ HTTP REST API
┌────────────────────────▼─────────────────────────────────────────┐
│                  BACKEND API LAYER (FastAPI)                     │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │  Authentication │ User Mgmt │ Analytics │ Compliance    │    │
│  └─────────────────────────────────────────────────────────┘    │
└────────────────────────┬──────────┬─────────────┬────────────────┘
                         │          │             │
        ┌────────────────┴──┐   ┌───▼────┐   ┌───▼──────┐
        │  EVENT-DRIVEN     │   │ STORAGE │   │MONITORING│
        │  RISK ENGINE      │   │ LAYER   │   │  STACK   │
        │ ┌─────────────┐   │   │         │   │         │
        │ │ Hard Rules  │   │   │-RDB/ORM│   │Prometheus│
        │ │ Velocity    │   │   │(SQL+   │   │Grafana   │
        │ │ Behavioral  │───┼──→│Alchemy)│   │Loki      │
        │ │ ML (IF)     │   │   │        │   │         │
        │ └─────────────┘   │   │-Cache  │   └──────────┘
        │ ┌──────────────┐  │   │(Redis) │
        │ │ Redis Streams│  │   │        │
        │ │ Kafka Topics │  │   │-S3     │
        │ │ Event Queue  │  │   │(MinIO) │
        │ └──────────────┘  │   └────────┘
        └─────────────────┘
```

### Component Breakdown

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Backend API** | FastAPI, Uvicorn | REST API, request handling |
| **Authentication** | JWT, Passlib, bcrypt | Token-based auth, password hashing |
| **Database** | PostgreSQL, SQLAlchemy | Persistent data storage with ORM |
| **Event Streams** | Redis, Kafka | Real-time event processing |
| **Risk Engine** | Custom Python + ML | Fraud detection and scoring |
| **ML Models** | scikit-learn | Isolation Forest anomaly detection |
| **Immutable Logs** | MinIO (S3) | WORM (Write-Once-Read-Many) storage |
| **Caching** | Redis | Session cache, device fingerprints |
| **Metrics** | Prometheus | Time-series metrics collection |
| **Visualization** | Grafana | Dashboard and alerting |
| **Log Aggregation** | Loki | Structured log storage |
| **Secrets Vault** | HashiCorp Vault | Encrypted credential management |
| **Frontend** | React, Vite, TailwindCSS | Web user interfaces |

---

## 🛠️ Tech Stack

### Backend
- **Framework**: FastAPI 0.110.0
- **Web Server**: Uvicorn
- **Database ORM**: SQLAlchemy 2.0.29
- **Database**: PostgreSQL 15
- **Cache & Events**: Redis 7
- **Event Streaming**: Kafka
- **Authentication**: JWT (PyJWT), bcrypt, Passlib
- **Configuration**: Python-dotenv, Pydantic
- **Logging**: Python-json-logger
- **ML**: scikit-learn (Isolation Forest)
- **Monitoring**: Prometheus Client
- **Email**: aiosmtplib, Jinja2
- **Device Fingerprinting**: user-agents
- **Secrets Management**: hvac (Vault client)
- **MFA**: pyotp (TOTP)
- **HTTP**: requests

### Frontend
- **Framework**: React 18.2.0
- **Build Tool**: Vite 5
- **Styling**: TailwindCSS 3.4.1
- **State Management**: Redux Toolkit 2.0.1
- **HTTP Client**: axios
- **Routing**: react-router-dom 6.21.3
- **UI Components**: Headless UI, Heroicons
- **Charts**: Recharts 2.10.4
- **Language**: TypeScript 5.3.3
- **CSS Utilities**: clsx, tailwind-merge

### Infrastructure & Monitoring
- **Containerization**: Docker & Docker Compose
- **Metrics Collection**: Prometheus
- **Visualization**: Grafana
- **Log Aggregation**: Loki
- **Object Storage**: MinIO (S3-compatible)
- **Email Testing**: MailHog

---

## 📦 Installation & Setup

### Prerequisites
- Docker and Docker Compose (v20.10+)
- Git
- Node.js 16+ (for frontend development)
- Python 3.11+ (for backend development)

### Quick Start (Docker Compose)

```bash
# Clone the repository
git clone https://github.com/your-org/sentineliq.git
cd sentineliq

# Create environment file (copy from template)
cp .env.example .env

# Start all services
docker-compose up -d

# Initialize database (first run)
docker-compose exec api python -m alembic upgrade head

# Seed initial data
docker-compose exec api python -c "from app.core.seed import seed_all; seed_all()"
```

### Service Endpoints (Local Development)
- **API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Admin Dashboard**: http://localhost:3000
- **Analyst Dashboard**: http://localhost:4100
- **User Dashboard**: http://localhost:4000
- **Grafana**: http://localhost:3001 (admin/admin)
- **Prometheus**: http://localhost:9090
- **MinIO Console**: http://localhost:9001 (minioadmin/minioadmin)
- **MailHog**: http://localhost:8025

### Environment Configuration

Key environment variables:

```env
# Database
POSTGRES_USER=sentineliq
POSTGRES_PASSWORD=secure_password
POSTGRES_DB=sentineliq_db

# Authentication
JWT_SECRET_KEY=your-secret-key
JWT_ALGORITHM=HS256
ADMIN_EMAIL=admin@sentineliq.local
ADMIN_PASSWORD=Admin@SentinelIQ#2025

# Event Processing
KAFKA_BOOTSTRAP_SERVERS=kafka:9092
REDIS_URL=redis://redis:6379/0

# Storage
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin

# Monitoring
LOKI_ENABLED=true
LOKI_URL=http://loki:3100
METRICS_ENABLED=true

# Email
SMTP_HOST=mailhog
SMTP_PORT=1025

# Frontend URLs
ADMIN_FRONTEND_URL=http://localhost:3000
ANALYST_FRONTEND_URL=http://localhost:4100
VIEWER_FRONTEND_URL=http://localhost:4000
```

---

## 🏃 Usage Instructions

### Starting Services

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f api

# Stop all services
docker-compose down
```

### Backend Development

```bash
# Install dependencies
cd backend
pip install -r requirements.txt

# Run database migrations
alembic upgrade head

# Seed test data
python -c "from app.core.seed import seed_all; seed_all()"

# Start development server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Development

```bash
# Admin Dashboard
cd frontend
npm install
npm run dev  # Runs on port 3000

# Analyst Dashboard
cd frontend/analyticsdashboard
npm install
npm run dev  # Runs on port 4100

# User Dashboard
cd frontend/userdashboard
npm install
npm run dev  # Runs on port 4000
```

---

## 🔌 API Overview

### Core API Endpoints

#### Authentication
```
POST   /auth/login              - Login with email/password
POST   /auth/refresh            - Refresh JWT token
POST   /auth/logout             - Logout and invalidate token
```

#### User Management
```
GET    /api/users               - List users (admin)
GET    /api/users/{user_id}     - Get user details
POST   /api/users               - Create user (registration)
PATCH  /api/users/{user_id}     - Update user
GET    /api/users/me            - Get current user profile
```

#### Risk & Analytics
```
GET    /api/analytics/risk      - Risk score breakdown
GET    /api/analytics/fraud     - Fraud patterns
GET    /api/events              - Event timeline
```

#### MFA & Security
```
POST   /api/mfa/enable          - Enable TOTP MFA
POST   /api/mfa/verify          - Verify TOTP code
GET    /api/mfa/status          - MFA status
```

#### Admin Operations
```
GET    /api/admin/audit-logs    - Audit log access
POST   /api/admin/policies      - Manage governance policies
GET    /api/admin/health        - System health status
```

#### Analyst Features
```
GET    /api/analyst/alerts      - Alert feed
POST   /api/analyst/investigations - Create investigation
GET    /api/analyst/users/{user_id}/risk - User risk profile
```

### API Documentation
Interactive API documentation available at:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

---

## ⚙️ Configuration

### Rule Configuration (fraud_rules.yaml)

Rules are defined in YAML format and loaded at startup:

```yaml
rules:
  hard_rules:
    - id: "sanctioned_region"
      name: "Sanctioned Region Access"
      enabled: true
      conditions:
        country_code:
          in: ["KP", "IR", "SY", "CU"]
      risk_score: 1.0
      action: "block"
  
  velocity_checks:
    - id: "impossible_travel"
      name: "Impossible Travel Velocity"
      enabled: true
      conditions:
        distance_miles: { gt: 3000 }
      risk_score: 0.90
      action: "challenge"
```

### Risk Thresholds

| Threshold | Score Range | Action |
|-----------|------------|--------|
| Allow | 0.0 - 0.30 | Proceed normally |
| Review | 0.30 - 0.60 | Flag for analyst review |
| Challenge | 0.60 - 0.80 | Require additional verification |
| Block | 0.80 - 1.0 | Deny transaction |

### Policy Configuration

Governance policies are stored in the database and editable via admin API:

```python
{
    "name": "high_amount_policy",
    "category": "loan_eligibility",
    "config": {
        "min_credit_score": 650,
        "max_loan_amount": 100000,
        "max_dti_ratio": 0.43
    }
}
```

---

## 📊 Monitoring & Observability

### Prometheus Metrics

The platform exposes metrics on `/metrics` endpoint:

```
# Counter metrics
sentineliq_auth_attempts_total{status="success|failure"}
sentineliq_risk_decisions_total{level="allow|review|challenge|block"}
sentineliq_fraud_alerts_total{severity="low|medium|high|critical"}

# Gauge metrics
sentineliq_users_online{role="admin|analyst|viewer"}
sentineliq_kafka_consumer_lag{topic="..."}

# Histogram metrics
sentineliq_api_request_duration_seconds{method="GET|POST", endpoint="..."}
sentineliq_risk_decision_latency_ms
```

### Grafana Dashboards

Pre-configured dashboards available:
- **System Overview** - Infrastructure health, service status
- **Risk Analytics** - Risk distribution, fraud metrics, alert trends
- **User Activity** - Login patterns, session management
- **Administrative** - Policy changes, enforcement actions
- **Performance** - API latency, throughput, error rates

### Loki Log Aggregation

Query logs with labels:
```
{job="sentineliq-api", level="error"}
{job="sentineliq-api", correlation_id="..."}
{service="risk_engine", status="triggered"}
```

### Alerting

Configure alerts in Prometheus for:
- High error rates (>5% 5xx errors)
- API latency spikes (p95 > 2s)
- Database connection pool exhaustion
- Kafka consumer lag (>1000 messages)
- Risk engine decision timeout (>200ms)

---

## 🔐 Security Architecture

### Authentication Flow
```
User Credentials → Bcrypt Hash Comparison → JWT Generation → Refresh Token Storage
     ↓                    ↓                       ↓                  ↓
Browser Cookie/Header    <−−−−−−−−−−−−−−−−− JWT Token−−−−−−−−−−−→ Redis Cache
```

### Authorization Flow
```
Request → Extract JWT → Validate Signature → Extract Claims → RBAC Check → ABAC Evaluation
                           ↓                        ↓              ↓           ↓
                      Expiry Check                Role         Permission   Resource
                        Revoked?                Hierarchy      Matching     Attributes
```

### Risk Decision Flow
```
Event → Hard Rules → Velocity Checks → Behavioral → ML Anomaly → Risk Score → Action
        (Immediate)   (Time-based)      (Pattern)   (Isolation F.) (0-1.0)  (Block/Challenge/Allow)
```

### Data Protection
- **Passwords**: bcrypt with configurable cost factor
- **Secrets**: HashiCorp Vault encryption
- **Audit Logs**: MinIO WORM (immutable) storage
- **Cache**: Redis with TTL-based expiration
- **Encryption**: TLS 1.3 for transit, AES-256 for sensitive fields

### Compliance Standards
- **GDPR**: Data retention policies, right to deletion, audit trails
- **PCI-DSS**: Secure authentication, activity logging
- **OFAC**: Sanctioned entity screening
- **HIPAA**: (Applicable in healthcare fintech scenarios)

---

## 📁 Folder Structure

```
sentineliq/
├── backend/                          # FastAPI backend
│   ├── app/
│   │   ├── main.py                  # Application entry point
│   │   ├── config.py                # Configuration and settings
│   │   ├── database.py              # Database connections
│   │   ├── dependencies.py          # Dependency injection
│   │   ├── api/                     # Old API routes (legacy)
│   │   ├── routes/                  # Current API routes
│   │   │   ├── auth.py              # Authentication
│   │   │   ├── users.py             # User management
│   │   │   ├── admin.py             # Admin operations
│   │   │   ├── analyst.py           # Analyst features
│   │   │   ├── analytics.py         # Analytics & reporting
│   │   │   ├── dashboard_ws.py      # WebSocket dashboards
│   │   │   └── ...
│   │   ├── services/                # Business logic
│   │   │   ├── risk_engine.py       # Risk scoring engine
│   │   │   ├── ml_engine.py         # ML anomaly detection
│   │   │   ├── auth_audit.py        # Auth logging
│   │   │   ├── analytics.py         # Analytics service
│   │   │   ├── message_center.py    # Notifications
│   │   │   ├── kafka_service.py     # Kafka integration
│   │   │   └── ...
│   │   ├── models/                  # SQLAlchemy models
│   │   │   ├── base.py              # Base model class
│   │   │   ├── admin.py             # Admin governance models
│   │   │   ├── analyst.py           # Analyst data models
│   │   │   ├── events.py            # Event models
│   │   │   └── ...
│   │   ├── schemas/                 # Pydantic request/response schemas
│   │   ├── middleware/              # HTTP middleware
│   │   │   ├── security_headers.py  # OWASP security headers
│   │   │   ├── request_logging.py   # Request/response logging
│   │   │   ├── rate_limiter.py      # Rate limiting
│   │   │   └── pii_scrubber.py      # PII redaction
│   │   └── core/                    # Core utilities
│   │       ├── db.py                # Database session management
│   │       ├── logging.py           # Structured logging
│   │       ├── metrics.py           # Prometheus metrics
│   │       ├── security.py          # Security utilities
│   │       ├── abac.py              # ABAC implementation
│   │       ├── vault_client.py      # Vault integration
│   │       └── constants.py         # Constants
│   ├── rules/                       # Rule configurations
│   │   └── fraud_rules.yaml         # Fraud detection rules
│   ├── config/                      # Infrastructure configs
│   │   └── debezium-connector.json  # CDC connector config
│   ├── scripts/                     # Setup and utility scripts
│   ├── tests/                       # Test suites
│   ├── requirements.txt             # Python dependencies
│   └── Dockerfile                   # Container configuration
├── frontend/                         # Main dashboard (React)
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   ├── pages/                   # Page components
│   │   ├── features/                # Feature modules
│   │   ├── store/                   # Redux state management
│   │   ├── services/                # API client services
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── types/                   # TypeScript types
│   │   ├── utils/                   # Utility functions
│   │   └── main.tsx                 # App entry point
│   ├── public/                      # Static assets
│   ├── vite.config.ts              # Vite configuration
│   ├── tailwind.config.js           # TailwindCSS config
│   ├── tsconfig.json                # TypeScript config
│   └── package.json                 # Dependencies
├── frontend/analyticsdashboard/    # Analyst Dashboard (Next.js)
├── frontend/userdashboard/          # User Dashboard (Next.js)
├── monitoring/                      # Monitoring configurations
│   ├── prometheus.yml               # Prometheus scrape config
│   ├── loki-config.yml              # Loki log storage config
│   └── grafana/                     # Grafana provisioning
├── docs/                            # Documentation
│   ├── README.md                    # General documentation
│   ├── ADMIN_DASHBOARD_SPEC.md     # Admin dashboard specification
│   └── api/                         # API documentation
├── docker-compose.yml               # Container orchestration
├── .env.example                     # Environment template
└── README.md                        # Project README
```

---

## 🧪 Testing & Validation

### Test Suites

```bash
# Run all tests
pytest tests/

# Run specific test file
pytest tests/test_rbac.py -v

# Run with coverage
pytest --cov=app tests/

# Run integration tests
pytest tests/test_milestone_1_2.py -v
```

### Key Test Files
- `test_rbac.py` - Role-Based Access Control validation
- `test_milestone_1_2.py` - Event-driven risk engine tests
- `test_milestone_8.py` - Advanced feature validation
- `test_system_user.py` - System user permission tests

### Manual Testing
- Postman/Insomnia collections available in `/docs/api`
- Interactive Swagger UI at `/docs` endpoint
- Frontend development with hot reload

---

## ⚡ Performance & Scalability

### Performance Targets
- **Risk Decision Latency**: <200ms (SLA)
- **API Response Time (p95)**: <500ms
- **Authentication Throughput**: >1,000 requests/second
- **Database Query Latency (p99)**: <100ms

### Scalability Considerations

1. **Horizontal Scaling**:
   - FastAPI stateless design allows multiple API instances
   - Load balancer (nginx/HAProxy) for traffic distribution
   - Kafka consumer groups for parallel event processing

2. **Database Optimization**:
   - PostgreSQL connection pooling
   - Indexed queries on high-traffic tables
   - Prepared statements via SQLAlchemy ORM

3. **Caching Strategy**:
   - Redis for session cache and device fingerprints
   - TTL-based cache expiration
   - Cache invalidation on policy updates

4. **Event Processing**:
   - Kafka for unbounded event queues
   - Consumer lag monitoring
   - Dead letter queue for failed messages

---

## 🤝 Contribution Guidelines

### Code Standards
- **Python**: PEP 8 compliance, type hints recommended
- **Frontend**: TypeScript strict mode, ESLint configuration
- **Documentation**: Docstrings for all public functions
- **Commits**: Conventional Commit format

### Development Workflow
1. Create feature branch: `git checkout -b feature/my-feature`
2. Make changes and commit: `git commit -m "feat: add new feature"`
3. Push to remote: `git push origin feature/my-feature`
4. Create pull request with description
5. Code review and CI/CD validation
6. Merge to main branch

### Running Pre-commit Checks
```bash
# Format code
black backend/
isort backend/

# Lint
eslint frontend/src/
pylint backend/app/

# Type check
mypy backend/
```

---

## 📝 License

This project is provided for educational and organizational use. Actual deployment and production use requires appropriate licensing agreements. Contact the development team for licensing details.

---

## 📞 Support & Resources

### Documentation
- [Admin Dashboard Specification](./docs/ADMIN_DASHBOARD_SPEC.md)
- [API Documentation](./docs/api/README.md)  
- [Deployment Guide](./docs/deployment/README.md)

### Getting Help
- **Issues**: GitHub Issues tracker
- **Discussions**: GitHub Discussions forum
- **Email**: support@sentineliq.local

### Key Contacts
- **Architecture**: architecture@sentineliq.local
- **Security**: security@sentineliq.local
- **Operations**: ops@sentineliq.local

---

## 🎯 Roadmap & Future Enhancements

### Phase 1 (Current)
- ✅ Event-driven risk engine
- ✅ RBAC and ABAC
- ✅ Basic ML integration
- ✅ Audit logging

### Phase 2 (Planned)
- 🔜 Graph-based relationship analysis
- 🔜 Advanced ML models (Random Forest, XGBoost)
- 🔜 Real-time alerting via webhooks
- 🔜 Kubernetes deployment manifests

### Phase 3 (Future)
- 🔮 Predictive risk scoring
- 🔮 Automated enforcement workflows
- 🔮 Integration with external risk data feeds
- 🔮 Mobile application
- 🔮 White-label SaaS platform

---

## 📊 Project Statistics

| Metric | Value |
|--------|-------|
| **Backend Code** | ~10K lines (Python) |
| **Frontend Code** | ~5K lines (TypeScript/React) |
| **Database Tables** | 15+ |
| **API Endpoints** | 40+ |
| **Fraud Rules** | 20+ YAML rules |
| **Test Coverage** | >60% |
| **Documentation** | Comprehensive |

---

**Last Updated**: January 2026  
**Status**: Active Development  
**Version**: 2.0.0

For more information or questions, please contact the development team.
