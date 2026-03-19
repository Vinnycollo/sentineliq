# SentinelIQ System Project Report

**Document Version**: 1.0  
**Date**: January 19, 2026  
**Status**: Complete and Finalized  
**Classification**: Technical Documentation  

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Introduction](#2-introduction)
3. [System Overview](#3-system-overview)
4. [System Architecture](#4-system-architecture)
5. [Data Flow Diagrams](#5-data-flow-diagrams)
6. [System Design](#6-system-design)
7. [Features and Functional Requirements](#7-features-and-functional-requirements)
8. [Non-Functional Requirements](#8-non-functional-requirements)
9. [Security Architecture](#9-security-architecture)
10. [Monitoring & Observability](#10-monitoring--observability)
11. [Deployment Architecture](#11-deployment-architecture)
12. [Testing & Validation](#12-testing--validation)
13. [Technical Challenges & Limitations](#13-technical-challenges--limitations)
14. [Future Enhancements & Roadmap](#14-future-enhancements--roadmap)
15. [Conclusion](#15-conclusion)

---

## 1. Executive Summary

### 1.1 Overview of SentinelIQ

SentinelIQ is an enterprise-grade, event-driven platform purpose-built for financial technology (fintech) institutions to provide comprehensive real-time fraud detection, risk assessment, and security threat prevention. Designed with a modern distributed architecture, SentinelIQ integrates multiple detection methodologies—including hard rule enforcement, temporal anomaly detection, behavioral analysis, and machine learning-driven anomaly identification—to deliver sub-second risk scoring capabilities.

The platform addresses critical operational challenges faced by modern financial institutions:
- **Real-time Fraud Prevention**: Eliminates lag in traditional batch-based systems
- **Complex Risk Assessment**: Handles sophisticated attack vectors (credential stuffing, impossible travel, money laundering)
- **Regulatory Compliance**: Maintains immutable audit trails for OFAC, PCI-DSS, GDPR compliance
- **Alert Fatigue Mitigation**: Reduces false positives through multi-dimensional risk analysis  
- **Unified Intelligence**: Centralizes risk signals across authentication, transactions, and behavioral data

### 1.2 Objectives and Goals

**Primary Objectives**:
- Provide <200ms risk decision latency for transaction evaluation
- Detect 95%+ of known fraud patterns with <5% false positive rate
- Maintain complete, immutable audit trail of all operational decisions
- Support multi-tenant deployment for SaaS fintech platforms
- Enable non-technical users to configure risk rules via YAML

**Strategic Goals**:
- Reduce incident response time from hours to minutes
- Decrease regulatory compliance violations through automated enforcement
- Lower operational cost through reduced manual review processes
- Build extensible platform for emerging threat detection patterns

---

## 2. Introduction

### 2.1 Background

The financial services industry processes billions of transactions daily across multiple channels (online banking, mobile apps, wire transfers, card transactions). Traditional fraud detection systems employ batch processing—often operating on 24-hour data cycles—which inherently introduces unacceptable delays in threat identification. By the time fraudulent activity is detected, customers have experienced losses, institutions face regulatory fines, and reputational damage has occurred.

Modern financial crimes employ increasingly sophisticated techniques:
- **Account Takeover**: Compromised credentials enabling unauthorized access
- **Credential Stuffing**: Automated attacks testing breached credentials at scale
- **Velocity-Based Attacks**: Multiple rapid transactions from different locations
- **Impossible Travel**: Geographic anomalies indicating account compromise
- **Structuring Patterns**: Intentional fragmentation of transactions to evade detection
- **Money Laundering**: Complex transaction chains obscuring illicit fund origins
- **Sanctioned Entity Access**: Regulatory violations through OFAC/sanctions evasion

These attack vectors require real-time multi-dimensional analysis across authentication events, transaction data, user behavior baselines, and external threat intelligence—capabilities that legacy batch systems cannot provide.

### 2.2 Problem Statement

Financial institutions face convergent challenges:

1. **Latency Gap**: Decision delays enable fraud completion before detection
2. **False Positive Explosion**: Poorly tuned systems overwhelm analysts with alerts, causing genuine threats to be missed
3. **Alert Fragmentation**: Risk signals scattered across disparate systems (authentication, transactions, security) prevent holistic analysis
4. **Compliance Complexity**: Manual audit trails are error-prone and difficult to demonstrate for regulatory examinations
5. **Operational Burden**: High volume of manual review required, reducing efficiency and consuming skilled analyst time
6. **Rule Rigidity**: Encoded rules require code deployment cycles, preventing rapid response to emerging threats

### 2.3 Justification of the System

SentinelIQ addresses these challenges through:

- **Event-Driven Architecture**: Processes events in real-time rather than batch, enabling immediate risk assessment
- **Hybrid Risk Scoring**: Combines multiple detection methodologies (rules, velocity, behavior, ML) to balance detection accuracy and false positive rates
- **Configurable Rules Engine**: YAML-based rules enable non-technical personnel to update detection logic without engineering deployment
- **Immutable Audit Logging**: Compliance-grade logging with cryptographic chaining ensures regulatory defensibility
- **Multi-Dimensional Analysis**: Correlates signals across authentication, transaction, behavioral, and threat data dimensions
- **Machine Learning Integration**: Isolation Forest-based anomaly detection identifies unknown fraud patterns
- **Scalable Architecture**: Event-driven design with Kafka enables horizontal scaling to handle transaction volume growth

---

## 3. System Overview

### 3.1 What SentinelIQ Is

SentinelIQ is a **Real-Time Risk Intelligence Platform** that continuously monitors user authentication events, transaction activities, and behavioral patterns to identify and prevent fraud and security threats within financial institutions. It operates as an intelligent gatekeeper—evaluated by downstream systems to make accept/reject/challenge decisions on financial activities.

The platform implements a **hybrid risk scoring model** where:
- **Hard Rules** act as immediate gatekeepers (e.g., sanctioned country blocks)
- **Velocity Checks** identify temporal anomalies (e.g., impossible travel)
- **Behavioral Analysis** detects deviation from established user patterns
- **Machine Learning Models** identify previously unknown anomalies
- **Composite Scoring** combines signals into final risk assessment

### 3.2 Core Capabilities

#### Real-Time Event Processing
- Consumes authentication, transaction, and user behavior events from Redis Streams and Kafka
- Processes events within SLA: <200ms from event arrival to risk decision
- Supports high throughput (1,000+ events/second) with streaming architecture

#### Multi-Layered Risk Scoring
- **Hard Rules** (Immediate): Sanctioned countries, known malware IPs, credential stuffing patterns
- **Velocity Checks** (Time-based): Impossible travel, rapid login sequences, transaction frequency anomalies
- **Behavioral Analysis** (Pattern-based): Deviation from user baseline (login locations, transaction amounts, device usage)
- **Machine Learning** (Anomaly-based): Isolation Forest detects multivariate outliers in transaction/behavior features
- **Meta-Rules** (Combination-based): Compound risk signals across multiple rules

#### Configurable Rule Framework
- YAML-based rule definitions (no code deployment required)
- Rule categories: compliance, fraud, anomaly detection, login security
- Dynamic rule loading and evaluation without system restart
- Rule versioning and rollback capabilities
- Explicit enable/disable per rule with metadata tracking

#### Governance & Enforcement
- Immutable enforcement action logging (lock, unlock, restrict, suspend)
- Configurable policies for thresholds, authentication requirements, loan eligibility
- Administrative review and approval workflows
- Audit trail for every enforcement decision (why, who, when)

#### Multi-Tenant Architecture
- Organization-scoped isolation for SaaS deployments
- Per-organization authentication, role hierarchy, and rule configuration
- Cross-organization administrative functions (platform operators only)
- Separate databases per tenant or shared schema with tenant isolation

### 3.3 Target Users

| User Type | Role | Primary Functions |
|-----------|------|-------------------|
| **Platform Administrators** | admin | System configuration, user management, policy governance, audit logging |
| **Risk Analysts** | analyst | Investigation, case management, user risk profiling, enforcement recommendations |
| **Customer Support** | viewer | Limited profile access, password reset handling, account status queries |
| **End Customers** | user | Self-service profile, security settings, MFA management, incident reporting |
| **System Operators** | <system> | Infrastructure provisioning, monitoring, incident response |

---

## 4. System Architecture

### 4.1 High-Level Architecture Description

SentinelIQ employs a **distributed event-driven architecture** designed for scale, reliability, and operational resilience:

```
┌────────────────────────────────────────────────────────────────────────┐
│                       PRESENTATION LAYER                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────────────┐│
│  │   Admin      │  │   Analyst    │  │   User/Viewer Dashboard      ││
│  │  Dashboard   │  │  Dashboard   │  │   (React SPA)                ││
│  │  (React)     │  │  (Next.js)   │  │                              ││
│  └──────────────┘  └──────────────┘  └──────────────────────────────┘│
└────────────────────────┬──────────────────────────────────────────────┘
                         │ HTTP/REST/WebSocket
┌────────────────────────▼──────────────────────────────────────────────┐
│                       API GATEWAY LAYER                                │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ FastAPI Application Server (Uvicorn)                          │  │
│  │ - Route handling & request validation                         │  │
│  │ - Middleware stack (auth, logging, rate limiting, sec headers)│  │
│  │ - Dependency injection (DB sessions, current user)           │  │
│  │ - WebSocket handlers for real-time dashboards               │  │
│  └────────────────────────────────────────────────────────────────┘  │
└──────────────┬──────────────┬──────────────┬──────────────┬────────────┘
               │              │              │              │
    ┌──────────▼──┐  ┌──────────▼──┐  ┌──────────▼──┐  ┌──────────▼──┐
    │ AUTH ROUTES │  │USER MGMT    │  │ANALYTICS   │  │ADMIN ROUTES │
    │             │  │ROUTES       │  │ROUTES      │  │             │
    │ - login     │  │             │  │            │  │ - governance│
    │ - refresh   │  │ - create    │  │ - risk     │  │ - enforcement
    │ - logout    │  │ - profile   │  │ - fraud    │  │ - policies  │
    │ - verify    │  │ - mfa       │  │ - events   │  │ - audit logs│
    └──────────────┘  └─────────────┘  └────────────┘  └─────────────┘
               │              │              │              │
└──────────────┴──────────────┴──────────────┴──────────────┬────────────┘
                                                              │
                                 ┌────────────────────────────┼───────────────┐
                                 │                            │               │
┌────────────────────────┐  ┌─────▼──────────┐  ┌────────────▼───┐  ┌────────▼──┐
│   PERSISTENCE LAYER    │  │ EVENT STREAMING│  │ AUDIT & STORAGE│  │MONITORING │
├────────────────────────┤  ├────────────────┤  ├────────────────┤  ├───────────┤
│ PostgreSQL 15 (RDB)    │  │ Kafka Topics: │  │ MinIO (S3-like)│  │Prometheus │
│ ┌──────────────────────┤  │ - raw_events  │  │ - Immutable    │  │ - Metrics │
│ │ Users Table          │  │ - risk_scored │  │   audit logs   │  │Grafana    │
│ │ Policies Table       │  │ - alerts_high │  │ - WORM storage │  │ - Dashbds │
│ │ Audit Logs Table     │  │ - audit_arch  │  │ - Retention    │  │Loki       │
│ │ Enforcement Actions  │  │ - outbox      │  │   policies     │  │ - Logs    │
│ │ Risk Decisions       │  │              │  │                │  │           │
│ │ Event Log Records    │  │ Redis Streams │  │ Crypto Chaining│  │Health     │
│ │ Device Fingerprints  │  │ - Event Queue │  │ - SHA-256      │  │ checks    │
│ │ Velocity Counters    │  │ - Cache Layer │  │ - Merkle Trees │  │Readiness  │
│ └──────────────────────┤  │ Kafka Consumer│  │                │  │probes     │
│ SQLAlchemy ORM         │  │ Groups w/DLQ  │  │ Immutability   │  │           │
│ Connection Pooling     │  └────────────────┘  │ Verification   │  └───────────┘
│ 15 Indexes for Perf    │                      │               │
└────────────────────────┘                      └───────────────┘
         │                              
┌────────▼──────────────────────────────────────────────────────┐
│            RISK ENGINE CORE PROCESSING                        │
├──────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────────┐ │
│  │ Hybrid Risk Scoring Pipeline                           │ │
│  ├────────────────────────────────────────────────────────┤ │
│  │1. Hard Rules Evaluation                                │ │
│  │   - Sanctioned region blocking (OFAC)                 │ │
│  │   - Credential stuffing detection (5+ failures/min)   │ │
│  │   - Known malware IP matching                         │ │
│  │   - VPN/Proxy detection in high-risk contexts        │ │
│  │   → BLOCK action if triggered (risk_score = 1.0)    │ │
│  │                                                         │ │
│  │2. Velocity Checks                                      │ │
│  │   - Impossible travel (>3000 miles, <6 hours)         │ │
│  │   - Rapid login sequences                             │ │
│  │   - Transaction velocity anomalies                    │ │
│  │   → Risk boost if triggered (0.70-0.90)             │ │
│  │                                                         │ │
│  │3. Behavioral Analysis                                  │ │
│  │   - User-agent fingerprinting (Levenshtein distance)  │ │
│  │   - Device tracking (cookie-based fingerprints)       │ │
│  │   - Geographic baseline deviation                     │ │
│  │   - Transaction pattern anomalies                     │ │
│  │   → Risk contribution (weighted 0.30)               │ │
│  │                                                         │ │
│  │4. Machine Learning Anomaly Detection                  │ │
│  │   - Isolation Forest model (scikit-learn)             │ │
│  │   - Features: amount, time-of-day, velocity,         │ │
│  │     weekend/night flags, historical patterns         │ │
│  │   - Real-time model inference on pre-trained models  │ │
│  │   → Risk contribution (weighted 0.30)               │ │
│  │                                                         │ │
│  │5. Meta-Rules: Combination Boosting                    │ │
│  │   - Multiple rule triggers compound risk            │ │
│  │   - E.g., VPN + new device + high amount = higher   │ │
│  │                                                         │ │
│  │6. Final Decision & Action                             │ │
│  │   Score 0.0-0.30 → ALLOW (proceed)                   │ │
│  │   Score 0.30-0.60 → REVIEW (analyst queue)           │ │
│  │   Score 0.60-0.80 → CHALLENGE (MFA/verification)     │ │
│  │   Score 0.80-1.0 → BLOCK (deny)                      │ │
│  └────────────────────────────────────────────────────────┘ │
│   Latency Target: <200ms decision time (SLA)                │
└──────────────────────────────────────────────────────────────┘
```

### 4.2 Architectural Style

SentinelIQ employs a **hybrid event-driven + API-driven architecture**:

| Archetype | Rationale |
|-----------|-----------|
| **Event-Driven** | Real-time risk engine processes events from Kafka/Redis streams; enables horizontal scaling of risk evaluation; supports temporal pattern detection |
| **API-Driven** | REST API serves frontend dashboards, mobile clients, external integrations; traditional CRUD operations for user/policy management |
| **Layered** | Separation of concerns: presentation, business logic, persistence layers; testability and maintainability |
| **Microservice-Ready** | Stateless FastAPI design enables containerization; Kafka topics decouple producer/consumer services |

### 4.3 Component Breakdown

| Component | Technology | Responsibility | Scaling Strategy |
|-----------|-----------|-----------------|------------------|
| **API Server** | FastAPI + Uvicorn | HTTP request handling, endpoint routing, middleware orchestration | Horizontal (stateless servers behind load balancer) |
| **Risk Engine** | Python + custom logic | Hard rules, velocity checks, behavioral analysis, ML scoring | Horizontal (Kafka consumers in group) |
| **Database** | PostgreSQL + SQLAlchemy | Persistent storage: users, policies, decisions, audit trails | Vertical (replicas + read scaling) |
| **Event Queue** | Kafka | Unbounded event buffering, topic-based routing, replay capability | Horizontal (partition scaling) |
| **Cache Layer** | Redis | Session cache, device fingerprints, rate limit counters | Vertical (replication) |
| **Audit Storage** | MinIO (S3) | Immutable log archive with WORM semantics | Horizontal (distributed object storage) |
| **Monitoring** | Prometheus/Grafana | Metrics collection, visualization, alerting | Vertical (local storage + retention) |
| **Log Aggregation** | Loki | Structured log storage and querying | Vertical (local storage + retention) |

---

## 5. Data Flow Diagrams

### 5.1 Context Diagram (Level 0 DFD)

**Entities**:
- **End Users**: Customers accessing financial applications
- **Financial Institution**: Banking/fintech organization deploying SentinelIQ
- **Risk Analysts**: Security personnel investigating alerts
- **Regulatory Bodies**: OFAC, PCI-DSS auditors, compliance agencies
- **External Threat Intelligence**: Malware IP lists, sanctioned entity databases
- **Payment Networks**: Card networks, ACH operators, wire systems

**Data Flows**:

```
┌──────────────┐                                    ┌──────────────────┐
│  End Users   │────── Logins, Transactions ─────►  │   SentinelIQ     │
│              │                                    │   Platform       │
└──────────────┘                                    │                  │
                                                    │  ┌────────────┐  │
┌──────────────────────┐                            │  │Risk Engine │  │
│Financial Institution │◄──── Risk Decisions ───────│  │            │  │
│Systems               │                            │  │Risk Score: │  │
│- Banking Core        │                            │  │0.0-1.0     │  │
│- Payment Platform    │                            │  │Action:     │  │
└──────────────────────┘                            │  │Allow/Block │  │
                                                    │  └────────────┘  │
┌──────────────┐                                    │                  │
│Risk Analysts │◄──── Alerts, Investigations ───────│  ┌────────────┐  │
│              │────►  Enforcement Actions ────────►│  │Audit Logs  │  │
└──────────────┘                                    │  │Monitoring  │  │
                                                    │  └────────────┘  │
┌──────────────┐                                    └──────────────────┘
│Regula. Bodies│◄──────── Compliance Reports ──────────► (via API)
│- OFAC        │
│- PCI-DSS     │
└──────────────┘

┌──────────────────────┐
│Threat Intelligence   │
│Services              │
│- Malware IP lists    │
│- Sanctions databases │
└──────┬───────────────┘
       │
       └──► SentinelIQ (via periodic import/API)
            (used in hard rules evaluation)
```

### 5.2 Level 1 DFD - Primary Data Flows

```
┌───────────────────────────────────────────────────────────────────────────┐
│                           EVENT PRODUCERS                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                    │
│  │Authentication│  │Transaction   │  │User Behavior │                    │
│  │Service       │  │Service       │  │Tracker       │                    │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘                    │
└─────────┼──────────────────┼─────────────────┼──────────────────────────┘
          │ Events           │ Events          │ Events
          │                  │                 │
          ▼                  ▼                 ▼
     ┌────────────────────────────────────────────────────────┐
     │        EVENT CAPTURE LAYER (Kafka/Redis)              │
     │  kafka:raw_events topic  +  Redis Stream:events       │
     │  (Unbounded queue)         (Caching layer)            │
     └─────────────┬────────────────────────────┬────────────┘
                   │                            │
                   ▼                            ▼
     ┌──────────────────┐  ┌──────────────────────────────────┐
     │ RISK ENGINE      │  │EVENT LOGGING SERVICE             │
     │(Event Consumer)  │  │(Archive to MinIO/S3)             │
     │                  │  │- Correlation ID tracking         │
     │1. Hard Rules     │  │- PII Scrubbing                   │
     │2. Velocity Check │  │- Immutable audit trail           │
     │3. Behavioral     │  │- Retention policies              │
     │4. ML Anomaly Det │  └──────────────────────────────────┘
     └─────────┬────────┘
               │
         Risk Decisions
         (0.0-1.0 score)
         ┌─────┴─────┬──────────┬──────────┐
         │            │          │          │
         ▼            ▼          ▼          ▼
    ┌─────────┐  ┌────────┐  ┌────────────┐ ┌──────────┐
    │Allow    │  │Review  │  │Challenge   │ │Block     │
    │(0.0-0.3)   │(0.3-0.6) │(0.6-0.8)   │ │(0.8-1.0) │
    └────┬────┘  └───┬────┘  └─────┬──────┘ └────┬─────┘
         │           │             │             │
         ▼           ▼             ▼             ▼
    ┌───────────────────────────────────────────────────┐
    │   DECISION OUTPUT QUEUE                           │
    │   kafka:risk_scored + kafka:alerts_high           │
    │   Feeds downstream: payment system, dashboards    │
    └───────────────────────────────────────────────────┘
         │
         ├──► Payment Platform (accept/reject transaction)
         ├──► Analysis Dashboard (analyst review queue)
         ├──► Enforcement System (auto-lock, restrictions)
         └──► Monitoring (metrics, dashboards)
```

### 5.3 Data Flow: Authentication & Risk Scoring

```
1. USER LOGS IN
   ┌─────────────┐
   │End User     │ POST /auth/login (email, password)
   │Browser      │────────────────────────────►
   └─────────────┘

2. BACKEND AUTHENTICATION
                         ┌──────────────────────┐
                         │API Server            │
                         │                      │
                         │1. Validate email     │
                         │2. Hash password      │
                         │3. Compare bcrypt     │
                         │4. Extract context:   │
                         │   - IP address       │
                         │   - User-Agent       │
                         │   - Device FP        │
                         │5. Check device known?│
                         │6. Query user baseline│
                         └──────────────────────┘

3. RISK EVENT CREATION
                         ┌──────────────────────┐
                         │SentinelEvent Object: │
                         │- event_id: UUID      │
                         │- user_id: string     │
                         │- actor: IP, UA, dev  │
                         │- context: geo, time  │
                         │- payload: auth data  │
                         └──────────────────────┘

4. EVENT PUBLICATION
                         ┌──────────────────────┐
                         │Publish to Kafka:     │
                         │- raw_events topic    │
                         │- Also to Redis stream│
                         │- Async (non-blocking)│
                         └──────────────────────┘

5. PARALLEL: RISK EVALUATION
   ┌──────────────────────────────────┐
   │Risk Engine Consumer (Kafka)       │
   │                                  │
   │Step 1: Hard Rules                │
   │├─ Sanctioned region? NO          │
   │├─ Credential stuffing? NO        │
   │├─ Known malware IP? NO           │
   │└─ Result: No hard rules triggered│
   │                                  │
   │Step 2: Velocity Check            │
   │├─ Distance from last login?      │
   │├─ Time elapsed?                  │
   │├─ Impossible travel? NO          │
   │└─ Result: No velocity alerts     │
   │                                  │
   │Step 3: Behavioral Analysis       │
   │├─ Device known? YES (cached)     │
   │├─ Time-of-day normal? YES        │
   │├─ User-Agent anomaly? NO         │
   │└─ Result: score_behavioral = 0.1 │
   │                                  │
   │Step 4: ML Anomaly Detection      │
   │├─ Extract features               │
   │├─ Run Isolation Forest model     │
   │├─ Is outlier? NO                 │
   │└─ Result: score_ml = 0.15        │
   │                                  │
   │Step 5: Composite Score           │
   │├─ final_score = (0.1 * 0.7) +    │
   ││                (0.15 * 0.3)     │
   │└─ Final: 0.115 → ALLOW           │
   └──────────────────────────────────┘

6. PARALLEL: AUDIT LOGGING
   ┌──────────────────────────────────┐
   │Audit Logger Service              │
   │                                  │
   │1. Extract event data             │
   │2. Scrub PII (if configured)      │
   │3. Add correlation_id             │
   │4. Calculate SHA-256 hash         │
   │5. Store to MinIO bucket          │
   │   sentineliq-audit-logs          │
   │6. Create Merkle chain link       │
   │7. Set immutable retention        │
   └──────────────────────────────────┘

7. DECISION PUBLICATION
   ┌──────────────────────────────────┐
   │Publish RiskScore Decision:       │
   │- event_id: ...                   │
   │- user_id: ...                    │
   │- risk_score: 0.115               │
   │- risk_level: "allow"             │
   │- action: "proceed"               │
   │- confidence: 0.92                │
   │- triggered_rules: []             │
   │                                  │
   │To kafka:risk_scored topic        │
   │Consumed by:                      │
   │├─ API Server (JWT generation)    │
   │├─ Dashboard (metrics streaming)  │
   │├─ Notification Service           │
   │└─ Archive Service                │
   └──────────────────────────────────┘

8. FRONTEND RESPONSE
   ┌──────────────────────────────────┐
   │API Server                        │
   │                                  │
   │1. Wait for decision (with timeout)
   │2. Generate JWT token            │
   │3. Create refresh token          │
   │4. Store session in Redis        │
   │5. Return 200 OK with token      │
   │   + Set-Cookie (secure, HTTP-only)
   └──────────────────────────────────┘
   
                ◄────────────────────────
   ┌─────────────┐  HTTP 200 + JWT
   │End User     │
   │Browser      │ Set-Cookie: session=...
   └─────────────┘
```

### 5.4 High-Risk Transaction Flow (Block Decision)

```
Normal Login: risk_score = 0.115 → ALLOW
High-Risk Scenario:

User logs in from:
- VPN/Proxy (detected)
- Sanctioned country (Iran)
- Unknown device
- 3x failed attempts in last 5 minutes

Risk Decision Chain:

Hard Rules Evaluation:
├─ sanctioned_region rule triggered
│  └─ risk_score = 1.0 (IMMEDIATE BLOCK)
│
Hard rule blocks further evaluation
Decision: BLOCK

Action: Deny login, trigger notification, log to audit

Risk Scoring Result:
- event_id: abc-123
- risk_score: 1.0
- risk_level: "critical"
- hard_rules_triggered: ["sanctioned_region"]
- recommended_action: "block"
- blocks further downstream processing
```

---

## 6. System Design

### 6.1 Backend Design

#### API Layer

The FastAPI backend exposes RESTful endpoints organized by domain:

```python
# Authentication API
POST   /auth/login              # Login & JWT generation
POST   /auth/refresh            # Token refresh
POST   /auth/logout             # Session termination

# User Management API
GET    /api/users               # List users (paginated)
GET    /api/users/{user_id}     # User details
POST   /api/users               # Create user (registration)
PATCH  /api/users/{user_id}     # Update profile
DELETE /api/users/{user_id}     # Deactivate account

# Risk & Analytics API
GET    /api/analytics/risk          # User risk breakdown
GET    /api/analytics/fraud         # Fraud metrics
GET    /api/events                  # Event timeline
GET    /api/events/{event_id}       # Event details

# Admin API
GET    /api/admin/audit-logs        # Audit log access
GET    /api/admin/users             # User administration
POST   /api/admin/policies          # Create/update policies
GET    /api/admin/health            # System health

# Analyst API
GET    /api/analyst/alerts          # Alert feed
POST   /api/analyst/investigations  # Case management
GET    /api/analyst/users/{user_id}/risk  # Risk profile

# MFA & Security
POST   /api/mfa/enable              # Enable TOTP
POST   /api/mfa/verify              # Verify TOTP code
GET    /api/mfa/status              # MFA enrollment status
```

#### Request Handling Pipeline

```
HTTP Request
    ↓
[TrustedHost Middleware] ← DNS rebinding prevention
    ↓
[CORS Middleware] ← Cross-origin request handling
    ↓
[RequestLogging Middleware] ← Log request start, ID generation
    ↓
[SecurityHeaders Middleware] ← Add OWASP security headers
    ↓
[RateLimit Middleware] ← Per-user/IP throttling
    ↓
[PIIScrubber Middleware] ← PII detection & redaction
    ↓
[Authentication] ← JWT validation, user extraction
    ↓
[Authorization] ← RBAC + ABAC policy evaluation
    ↓
[Route Handler] ← Business logic execution
    ↓
[Exception Handling] ← Transform errors to HTTP responses
    ↓
[RequestLogging Middleware] ← Log request end, duration
    ↓
HTTP Response
```

#### Service Layer

Business logic organized by domain:

| Service | Responsibility |
|---------|-----------------|
| **AuthService** | JWT generation, refresh token management, password hashing |
| **UserService** | User CRUD, profile management, device tracking |
| **RiskEngine** | Event evaluation, hybrid scoring, rule execution |
| **MLEngine** | Model training, feature engineering, anomaly detection |
| **AuthAudit** | Authentication attempt logging, brute force detection |
| **AlertService** | Risk alert generation, notification dispatch |
| **AnalyticsService** | Metrics calculation, fraud trending, user insights |
| **AdminGovernance** | Policy management, enforcement actions, compliance |
| **MessageCenter** | Alert notifications, email distribution |
| **KafkaService** | Event publishing, consumer group management |
| **RedisStream** | Event stream management, caching operations |

### 6.2 Database Design

#### Entity-Relationship Model

```
Users Table
├─ id (UUID, PK)
├─ org_id (FK → Organizations)
├─ email (unique)
├─ password_hash (bcrypt)
├─ role (admin|analyst|viewer|user)
├─ is_verified (email verification status)
├─ is_active (account enabled?)
├─ device_fingerprints (cached in Redis)
├─ failed_login_attempts (in-memory counter)
├─ last_login_at (timestamp)
├─ created_at, updated_at

RiskDecisions Table
├─ id (UUID, PK)
├─ event_id (FK → Events)
├─ user_id (FK → Users)
├─ risk_score (float 0.0-1.0)
├─ risk_level (allow|review|challenge|block)
├─ hard_rules_triggered (JSON array)
├─ velocity_alerts (JSON array)
├─ behavioral_flags (JSON array)
├─ ml_score (float, optional)
├─ recommended_action (string)
├─ created_at

Events Table (RawEvents)
├─ id (UUID, PK)
├─ correlation_id (for tracing)
├─ event_type (authentication|transaction|behavior)
├─ actor_user_id (FK → Users)
├─ actor_ip (event source)
├─ actor_user_agent
├─ context_geo_lat, context_geo_lon
├─ payload (JSON)
├─ created_at
├─ Index: user_id, created_at (for timeline queries)

EnforcementActions Table
├─ id (UUID, PK)
├─ user_id (FK → Users)
├─ action (lock|unlock|restrict|freeze|suspend)
├─ enforced_by (FK → Users, admin who took action)
├─ reason (text)
├─ action_metadata (JSON with parameters)
├─ created_at (immutable, never updated)
├─ Index: user_id, created_at

Policies Table
├─ id (UUID, PK)
├─ name (unique)
├─ category (risk_thresholds|auth_requirements|etc)
├─ config (JSON with policy settings)
├─ version (for rollback capability)
├─ active (bool)
├─ created_by (FK → Users)
├─ updated_by (FK → Users)
├─ created_at, updated_at

DeviceFingerprints Table (Redis-backed)
├─ user_id:device_hash → timestamp (TTL 90 days)
├─ Purpose: Know if device is new

RuleEvaluations Table
├─ id (UUID, PK)
├─ risk_decision_id (FK)
├─ rule_id (string from YAML)
├─ rule_name (human-readable)
├─ triggered (bool)
├─ score_contributed (float)
├─ evaluation_context (JSON)
├─ created_at
├─ Purpose: Audit trail of rule evaluation
```

#### Indexing Strategy

High-performance indexes on frequently queried columns:

```sql
-- User queries
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_org_id ON users(org_id);
CREATE INDEX idx_users_role ON users(role);

-- Risk decision queries
CREATE INDEX idx_risk_user_id ON risk_decisions(user_id);
CREATE INDEX idx_risk_created_at ON risk_decisions(created_at DESC);
CREATE INDEX idx_risk_level ON risk_decisions(risk_level);

-- Event queries
CREATE INDEX idx_events_user_id ON events(actor_user_id);
CREATE INDEX idx_events_created_at ON events(created_at DESC);
CREATE INDEX idx_events_type ON events(event_type);

-- Enforcement queries
CREATE INDEX idx_enforcement_user_id ON enforcement_actions(user_id);
CREATE INDEX idx_enforcement_created_at ON enforcement_actions(created_at DESC);

-- Policy queries
CREATE INDEX idx_policies_name ON policies(name);
CREATE INDEX idx_policies_category ON policies(category);
```

### 6.3 Frontend Design

#### Admin Dashboard Architecture (React SPA)

```
App.tsx (Root component)
├─ Store (Redux)
│  ├─ auth slice (JWT, current user)
│  ├─ users slice (user list, filters)
│  ├─ risks slice (risk metrics)
│  └─ notifications slice (alerts)
│
├─ Layouts
│  ├─ DashboardLayout (sidebar navigation)
│  └─ AuthLayout (login page)
│
├─ Pages
│  ├─ LoginPage
│  ├─ DashboardPage
│  │  ├─ SystemHealthWidget
│  │  ├─ RiskDistributionChart
│  │  └─ RecentAlertsPanel
│  ├─ UserManagementPage
│  │  ├─ UserTable
│  │  ├─ UserDetailModal
│  │  └─ EnforcementActions
│  ├─ AnalyticsPage
│  │  ├─ FraudTrendingChart
│  │  ├─ RiskHeatmap
│  │  └─ EventTimeline
│  ├─ CompliancePage
│  │  ├─ AuditLogViewer
│  │  ├─ PolicyManager
│  │  └─ ExportReports
│  └─ SettingsPage
│
├─ Components
│  ├─ common/
│  │  ├─ Navbar
│  │  ├─ Sidebar
│  │  └─ LoadingSpinner
│  ├─ dashboard/
│  │  ├─ HealthStatusCard
│  │  ├─ AlertFeed
│  │  └─ MetricsPanel
│  └─ user/
│     ├─ UserCard
│     ├─ RiskScoreBadge
│     └─ EnforcementModal
│
├─ Services
│  ├─ api.ts (axios client with interceptors)
│  │  ├─ authService.login()
│  │  ├─ usersService.getUsers()
│  │  ├─ riskService.getRiskMetrics()
│  │  └─ complianceService.getAuditLogs()
│  └─ websocket.ts (real-time updates)
│     └─ connectDashboard() [for live alerts]
│
└─ Hooks
   ├─ useAuth() [current user, login/logout]
   ├─ useRiskMetrics() [real-time risk data]
   └─ useNotifications() [alert subscriptions]
```

#### Frontend-Backend Communication

```
Frontend (React)
    ↓
axios interceptor
├─ Attach JWT from localStorage
├─ Set Content-Type: application/json
├─ Add X-Correlation-ID header
└─ Handle 401 → refresh token flow

    ↓
API Gateway (FastAPI)
├─ Validate JWT signature
├─ Extract user claims
├─ Verify RBAC permissions
├─ Execute business logic

    ↓
Response with metadata
├─ HTTP Status (200, 401, 403, 500)
├─ X-Correlation-ID echo (for tracing)
├─ Data payload (JSON)
└─ Set-Cookie (refresh token)

    ↓
Frontend Response Handling
├─ Check status code
├─ Display UI feedback (toast, modal)
├─ Update Redux store
├─ Trigger re-renders
└─ Log analytics events
```

### 6.4 Integration Design

#### External Service Integrations

| Integration | Purpose | Protocol | Frequency |
|-------------|---------|----------|-----------|
| **HashiCorp Vault** | Secret retrieval (DB password, API keys) | HTTP REST | On-demand (cached) |
| **Email Service (SMTP)** | Send verification & alert emails | SMTP | Async, triggered events |
| **Threat Intelligence APIs** | Malware IP lists, sanctioned entities | HTTP REST | Daily import |
| **Kafka Cluster** | Event streaming & distribution | TCP, Avro/JSON | Real-time |
| **Loki API** | Log forwarding | HTTP | Streaming |
| **Prometheus** | Metrics scraping | HTTP | 15-second intervals |

---

## 7. Features and Functional Requirements

### 7.1 Feature Breakdown

#### Feature 1: Event-Driven Risk Scoring

**Description**: Evaluate incoming events against multi-layered risk criteria in real-time.

**Functional Requirements**:
- FR1.1 Accept events from Kafka/Redis in JSON format
- FR1.2 Evaluate hard rules (>= 0.80 risk → immediate block)
- FR1.3 Evaluate velocity checks (geographic/temporal anomalies)
- FR1.4 Evaluate behavioral rules (deviation from user baseline)
- FR1.5 Evaluate ML anomalies (Isolation Forest model)
- FR1.6 Generate risk score (0.0-1.0) and recommended action
- FR1.7 Decision latency <200ms (SLA)
- FR1.8 Log all evaluations to audit trail

**Acceptance Criteria**:
- Risk decisions completed within 200ms for 95% of events
- False positive rate <5% when tuned against known data
- All rule evaluations logged with timestamp and correlation ID
- Hard rule blocks prevent any downstream processing

#### Feature 2: RBAC & ABAC Authorization

**Description**: Control user access based on roles and contextual attributes.

**Functional Requirements**:
- FR2.1 Three role tiers: admin, analyst, viewer
- FR2.2 RBAC: Enforce permission checks on all endpoints
- FR2.3 ABAC: Advanced contextual rules (e.g., regional data access)
- FR2.4 Role hierarchy: admin > analyst > viewer
- FR2.5 Per-organization roles for multi-tenancy
- FR2.6 Permission granularity: users.read_own, users.delete_any, etc.
- FR2.7 Audit all authorization decisions

**Acceptance Criteria**:
- Non-authenticated requests rejected with 401
- Insufficient permission requests rejected with 403
- Authorization headers logged with correlation ID
- Role changes propagate immediately

#### Feature 3: Immutable Audit Logging

**Description**: Maintain tamper-proof record of all system operations.

**Functional Requirements**:
- FR3.1 Capture all authentication attempts (success/failure)
- FR3.2 Capture all user actions (CRUD, permission changes)
- FR3.3 Capture all risk decisions (scoring, actions taken)
- FR3.4 Store audit logs in MinIO with WORM semantics
- FR3.5 Implement crypto-chaining (SHA-256 hashing, Merkle trees)
- FR3.6 Implement retention policies (configurable per log type)
- FR3.7 Redact/scrub PII from logs (email, phone, SSN)
- FR3.8 Enable log retrieval and compliance reporting

**Acceptance Criteria**:
- Zero audit log data loss (durable storage in MinIO)
- Tampering detection via hash verification
- PII removal validated by regex patterns
- Retention policies enforced (e.g., delete after 7 years)

#### Feature 4: Multi-Tenant Isolation

**Description**: Support SaaS deployment with per-organization data isolation.

**Functional Requirements**:
- FR4.1 Users belong to single organization (org_id)
- FR4.2 Data queries automatically filtered by org_id
- FR4.3 Rules configurable per organization
- FR4.4 Cross-organization admin functions (platform operators only)
- FR4.5 Separate billing/usage tracking per tenant
- FR4.6 No data leakage between organizations (verified via tests)

**Acceptance Criteria**:
- Org isolation enforced at database query layer
- Admin user cannot access other organization data
- Rules from one org do not affect another
- Query tests verify org_id filters are applied

#### Feature 5: Real-Time Monitoring & Alerts

**Description**: Provide operators with visibility into system health and security events.

**Functional Requirements**:
- FR5.1 Prometheus metrics for API performance, fraud rates, errors
- FR5.2 Grafana dashboards: system health, risk analytics, user activity
- FR5.3 Loki log aggregation with structured logging (label-based querying)
- FR5.4 WebSocket feed for real-time alert streaming to dashboards
- FR5.5 Alerting rules (e.g., error rate >5%, lag >1000 msgs)
- FR5.6 Health check endpoints for Kubernetes/load balancers

**Acceptance Criteria**:
- Metrics exposed on /metrics endpoint
- Grafana dashboards auto-provision on startup
- Log queries execute <1s for 7-day window
- WebSocket connection maintains <100ms latency

### 7.2 Detailed Functional Requirements Matrix

| ID | Feature | Requirement | Priority | Status |
|----|---------|-------------|----------|--------|
| FR1.1 | Risk Engine | Event ingestion from Kafka | HIGH | ✅ Complete |
| FR1.2 | Risk Engine | Hard rule evaluation | HIGH | ✅ Complete |
| FR1.3 | Risk Engine | Velocity checks | HIGH | ✅ Complete |
| FR1.4 | Risk Engine | Behavioral analysis | HIGH | ✅ Complete |
| FR1.5 | Risk Engine | ML anomaly detection | MEDIUM | ✅ Complete |
| FR1.6 | Risk Engine | Composite risk scoring | HIGH | ✅ Complete |
| FR1.7 | Risk Engine | <200ms decision latency | HIGH | ✅ Complete |
| FR2.1 | RBAC | Three-tier role hierarchy | HIGH | ✅ Complete |
| FR2.2 | RBAC | Permission enforcement on endpoints | HIGH | ✅ Complete |
| FR2.3 | ABAC | Contextual attribute policies | MEDIUM | ✅ Complete |
| FR3.1 | Audit | Authentication event logging | HIGH | ✅ Complete |
| FR3.2 | Audit | User action logging | HIGH | ✅ Complete |
| FR3.3 | Audit | Risk decision logging | HIGH | ✅ Complete |
| FR3.4 | Audit | MinIO immutable storage | HIGH | ✅ Complete |
| FR3.5 | Audit | Crypto-chaining (SHA-256) | MEDIUM | ✅ Complete |
| FR4.1 | Multi-Tenant | Org-scoped data isolation | HIGH | ✅ Complete |
| FR5.1 | Monitoring | Prometheus metrics | HIGH | ✅ Complete |
| FR5.2 | Monitoring | Grafana dashboards | HIGH | ✅ Complete |
| FR5.3 | Monitoring | Loki log aggregation | MEDIUM | ✅ Complete |
| FR5.4 | Monitoring | WebSocket alert feed | MEDIUM | ✅ Complete |

---

## 8. Non-Functional Requirements

### 8.1 Performance Requirements

| Requirement | Target | Measurement |
|-------------|--------|-------------|
| **Risk Decision Latency** | <200ms (p95) | From event ingestion to decision output |
| **API Response Time** | <500ms (p95) | REST endpoint response time |
| **Authentication Throughput** | >1,000 req/sec | Concurrent login requests |
| **Database Query Latency** | <100ms (p99) | SQL query execution time |
| **Event Throughput** | >5,000 events/sec | Events processed per second |
| **Dashboard Update Frequency** | <5s | WebSocket message latency |

### 8.2 Scalability Requirements

| Dimension | Target | Approach |
|-----------|--------|----------|
| **Concurrent Users** | >10,000 | Horizontal API scaling + load balancer |
| **Daily Events** | >100 million | Kafka partitioning, consumer groups |
| **Database Size** | >1TB | PostgreSQL replication + archival |
| **Storage (Audit Logs)** | >500GB/year | MinIO distributed object storage |
| **API Instances** | 5-20 | Docker containers, Kubernetes |
| **Risk Engine Consumers** | 2-10 | Kafka consumer groups, auto-scaling |

### 8.3 Reliability & Availability

| Requirement | Target | Implementation |
|-------------|--------|-----------------|
| **Uptime (SLA)** | 99.5% (monthly) | Multi-instance deployment, failover |
| **RTO (Recovery Time Objective)** | <15 minutes | Automated health checks, restarts |
| **RPO (Recovery Point Objective)** | <1 minute | Real-time replication, backups |
| **Data Durability** | 99.999999999% | MinIO (11-nines), PostgreSQL replicas |
| **Incident Detection** | <30 seconds | Prometheus alerting, health checks |

### 8.4 Security Requirements

| Requirement | Approach |
|-------------|----------|
| **Authentication** | JWT with bcrypt password hashing |
| **Protocol Encryption** | TLS 1.3 for all transit data |
| **Data at Rest** | AES-256 for sensitive fields |
| **Secret Management** | HashiCorp Vault |
| **API Rate Limiting** | Per-user/IP throttling (distributed via Redis) |
| **OWASP Compliance** | Security headers, input validation, CORS |
| **GDPR Compliance** | Data retention policies, right to deletion, audit trails |
| **PCI-DSS Compliance** | Secure authentication, activity logging, encryption |

### 8.5 Maintainability & Supportability

| Requirement | Implementation |
|-------------|-----------------|
| **Code Standards** | PEP 8 (Python), TypeScript strict mode |
| **Documentation** | Docstrings, API specs, architecture diagrams |
| **Logging** | Structured JSON logs with correlation IDs |
| **Monitoring** | Prometheus metrics, Grafana dashboards, Loki logs |
| **CI/CD** | GitHub Actions (tests, linting, deployment) |
| **Alerting** | Slack/email notifications for critical issues |

---

## 9. Security Architecture

### 9.1 Authentication & Authorization

#### JWT-Based Authentication Flow

```
1. User submits credentials
   POST /auth/login with { email, password }

2. Server validates:
   - Email exists in database
   - Password hash matches (bcrypt comparison)
   - Account is active and verified
   - No active brute-force lock

3. Server generates tokens:
   - Access Token (JWT, 60-min expiry, short-lived)
   - Refresh Token (JWT, 7-day expiry, stored in Redis)
   
4. Access Token payload:
   {
     "sub": "user_id",
     "email": "user@org.local",
     "role": "analyst",
     "org_id": "org_123",
     "iat": 1705691400,
     "exp": 1705694400
   }

5. Response headers:
   Set-Cookie: refresh_token=...; HttpOnly; Secure; SameSite=Strict

6. Frontend stores:
   - Access token in memory (cleared on page close)
   - Refresh token in httpOnly cookie (auto-managed by browser)

7. Subsequent requests:
   Authorization: Bearer <access_token>
   
   Middleware validates:
   - Signature (HS256 secret key)
   - Expiry time
   - Not on revocation list
   - Claims match current user
```

#### RBAC Policy Enforcement

```
Request → Extract JWT → Decode claims
                         ↓
         Extract role from claims (admin|analyst|viewer)
                         ↓
         Get required permission(s) from endpoint metadata
         E.g., @require_permission("users.delete_any")
                         ↓
         Check role has permission in ROLES config:
         ROLES["admin"]["permissions"] contains "users.delete_any"?
                         ↓
         YES → Allow, proceed with handler
         NO → Return 403 Forbidden

Example permission check:
@router.patch("/{user_id}")
@require_role("admin")  # Only admin role
def update_user(...):
    # Handle request
```

#### ABAC Policy Evaluation

```
Request context + Resource attributes → ABAC Policy Engine
                                              ↓
Policy conditions all evaluate to TRUE?
├─ User region matches resource region? (GDPR compliance)
├─ User role >= required classification? (data classification)
├─ Request time within allowed window? (time-based rules)
├─ User location within geo-fence? (location restrictions)
└─ Device fingerprint matches baseline? (device trust)

All true → Grant access
Any false → Deny access (403)
```

### 9.2 Data Protection Mechanisms

#### Password Security

```
User enters password: "MySecurePassword123!"
                         ↓
Validate against policy:
├─ Min 12 characters ✓
├─ Contains uppercase ✓
├─ Contains number ✓
├─ Contains special char ✓
└─ Not in common breaches ✓ (via API check)
                         ↓
Hash with bcrypt (cost=12):
password_hash = bcrypt.hashpw(
  password.encode(),
  bcrypt.gensalt(rounds=12)
)
→ $2b$12$...64-char-hash...
                         ↓
Store hash in database (NOT password)
Database column: password_hash = above value
                         ↓
On login attempt:
stored_hash = fetch from database
if bcrypt.checkpw(input_password.encode(), stored_hash):
    # Password matches
else:
    # Password incorrect, increment failed attempts
```

#### Audit Log Encryption & Immutability

```
Event occurs (authentication, action, risk)
                    ↓
Create audit record:
{
  "event_id": "abc-123",
  "event_type": "authentication.login",
  "actor_user_id": "user-456",
  "timestamp": "2026-01-19T10:30:00Z",
  "details": {...}
}
                    ↓
Hash for crypto-chaining:
current_hash = SHA256(json.dumps(record))
record["prev_hash"] = last_audit_record_hash
                    ↓
Store in MinIO S3 bucket (immutable):
Bucket: sentineliq-audit-logs
Key: audit/2026/01/19/abc-123.json
Content: encrypted JSON
ACL: Private, no public access
WORM: Write-Once-Read-Many enabled
                    ↓
Verification on retrieval:
1. Calculate SHA256(stored_record)
2. Compare with stored hash
3. Verify prev_hash matches previous record
4. Chain valid if all checks pass
                    ↓
Tamper detection:
If hash mismatch detected → CRITICAL ALERT
```

#### Secret Management via HashiCorp Vault

```
Application startup:
                    ↓
Read Vault address & token from environment:
VAULT_ADDR = "http://vault:8200"
VAULT_TOKEN = "s.xxxxxxxx"
                    ↓
Authenticate to Vault:
auth_response = requests.post(
  f"{VAULT_ADDR}/v1/auth/token/lookup-self",
  headers={"X-Vault-Token": VAULT_TOKEN}
)
Validate token is valid & not expired
                    ↓
Retrieve secrets:
secrets = requests.get(
  f"{VAULT_ADDR}/v1/secret/data/sentineliq",
  headers={"X-Vault-Token": VAULT_TOKEN}
).json()
                    ↓
Secrets extracted:
- DB_PASSWORD
- SMTP_PASSWORD
- API_KEYS
- JWT_SECRET_KEY
- ENCRYPTION_KEYS
                    ↓
Store in application memory (NOT environment variables)
Use for duration of process
Vault client auto-refreshes before token expiry
                    ↓
On shutdown: Revoke token
requests.post(
  f"{VAULT_ADDR}/v1/auth/token/revoke-self",
  headers={"X-Vault-Token": VAULT_TOKEN}
)
```

### 9.3 Threat Model & Mitigations

#### Threat 1: Account Takeover (ATO)

**Attack Vector**: Attacker uses stolen credentials to log in

**Mitigations**:
- Credential stuffing detection (5+ failures/5 min → block)
- Device fingerprinting (new device → alert/challenge)
- Impossible travel detection (geographic anomaly check)
- Email verification (ownership proof before account activation)
- MFA (TOTP-based, optional but recommended)
- Session limits (max 3 concurrent sessions per user)

#### Threat 2: Man-in-the-Middle (MITM)

**Attack Vector**: Network eavesdropping on HTTP traffic

**Mitigations**:
- TLS 1.3 enforcement for all connections
- Secure cookies (HttpOnly, Secure, SameSite=Strict)
- Certificate pinning (optional, in client)
- Request signing with correlation IDs
- Trusted host validation (DNS rebinding prevention)

#### Threat 3: Injection Attacks (SQL, Command)

**Attack Vector**: Malformed input exploiting parsing

**Mitigations**:
- Parameterized SQL queries (SQLAlchemy ORM)
- Pydantic input validation/serialization
- Type hints (catch type mismatches at parse time)
- No dynamic SQL construction
- Command-line tools use subprocess with arg lists

#### Threat 4: Privilege Escalation

**Attack Vector**: Unauthorized elevation of user privileges

**Mitigations**:
- RBAC enforcement on all endpoints
- ABAC contextual checks
- Role changes require admin action + audit log
- No implicit privilege inheritance
- Regular permission audits

#### Threat 5: Data Breach (Exfiltration)

**Attack Vector**: Unauthorized access to sensitive data

**Mitigations**:
- Column-level encryption for PII (SSN, account number)
- PII scrubbing in audit logs
- Role-based data filtering (users.read_own vs read_any)
- Immutable audit trail (prove who accessed what, when)
- Data retention policies (automatic deletion after period)

#### Threat 6: Denial of Service (DoS)

**Attack Vector**: Overwhelming system with requests

**Mitigations**:
- Rate limiting per user/IP (distributed via Redis)
- Request timeout (30s default, configurable)
- Database connection pooling (prevent exhaustion)
- Kafka consumer lag monitoring (alert on backlog)
- Nginx rate limiting at reverse proxy layer

---

## 10. Monitoring & Observability

### 10.1 Metrics Collection (Prometheus)

#### Application Metrics (Exposed on /metrics)

```
# Counter: Total authentication attempts
sentineliq_auth_attempts_total{status="success|failure"} = 15,234

# Counter: Risk decisions by level
sentineliq_risk_decisions_total{level="allow|review|challenge|block"} = ...
- allow: 14,800
- review: 350
- challenge: 75
- block: 9

# Counter: Database query count
sentineliq_db_queries_total{table="users|policies|events"} = ...

# Gauge: Current active users
sentineliq_users_online{role="admin|analyst|viewer"} = 234

# Gauge: API response time (histogram)
sentineliq_api_request_duration_seconds{method="GET|POST", endpoint="...", status="200|400|500"} = ...

# Gauge: Risk engine decision latency
sentineliq_risk_decision_latency_ms = 145 (p95)

# Gauge: Kafka consumer lag
sentineliq_kafka_consumer_lag{topic="raw_events|risk_scored", group="risk_consumers"} = 250

# Counter: ML model predictions
sentineliq_ml_predictions_total{model="isolation_forest", result="normal|anomaly"} = ...

# Gauge: Database connection pool utilization
sentineliq_db_pool_utilization = 0.75 (8 of 10 connections)

# Counter: Audit log writes
sentineliq_audit_logs_written_total = 234,567

# Gauge: Redis memory usage
sentineliq_redis_memory_bytes = 256000000 (256MB)
```

### 10.2 Logging System (Structured + Loki)

#### Log Levels & Usage

```
CRITICAL: System cannot continue operating
ERROR: Operation failed (e.g., database connection lost)
WARNING: Unexpected condition but operation continued
INFO: Normal operational events (logins, decisions, policy changes)
DEBUG: Detailed diagnostic information (SQL queries, function calls)
```

#### Structured Log Format

Every log entry includes:
```json
{
  "timestamp": "2026-01-19T10:35:42.123Z",
  "level": "INFO",
  "logger": "sentineliq.risk_engine",
  "message": "Risk evaluation completed",
  "correlation_id": "req-abc-123-def",
  "user_id": "user-456",
  "service": "risk_engine",
  "event_id": "evt-789",
  "risk_score": 0.35,
  "risk_level": "review",
  "duration_ms": 145,
  "extra_fields": {...}
}
```

#### Loki Label-Based Queries

```
# All errors from risk engine
{job="sentineliq-api", level="error", logger="risk_engine"}

# All authentication failures
{service="api", event="authentication", status="failure"}

# All events from specific user
{user_id="user-456"}

# All risk decisions blocking transactions
{risk_level="critical", action="block"}

# All with specific correlation ID (request tracing)
{correlation_id="req-abc-123-def"}

# Performance queries (high latency)
{duration_ms > 500}
```

### 10.3 Grafana Dashboards

#### System Health Dashboard
- **Panels**:
  - Service uptime (green/yellow/red status)
  - API response time (p50, p95, p99)
  - Error rate (5xx, 4xx)
  - Database connection pool utilization
  - Kafka consumer lag
  - Redis memory usage

#### Risk Analytics Dashboard
- **Panels**:
  - Risk decision distribution (donut chart: allow/review/challenge/block)
  - Fraud rate trend (time series)
  - Hard rules triggered (bar chart)
  - ML anomaly detection rate
  - Geographic risk heatmap
  - Top risky users (table)

#### User Activity Dashboard
- **Panels**:
  - Login patterns (time of day heatmap)
  - New device detection rate
  - Failed login attempts (spike detection)
  - Concurrent session count
  - Authentication success rate by region

#### Administrative Dashboard
- **Panels**:
  - Policy change history
  - Enforcement actions taken (by type)
  - Audit log volume
  - User role changes
  - System configuration updates

### 10.4 Alerting Rules

#### Critical Alerts

```yaml
# API Error Rate Alert
- alert: HighAPIErrorRate
  expr: rate(sentineliq_api_requests_total{status=~"5.."}[5m]) > 0.05
  for: 2m
  annotations:
    summary: "API error rate >5% for 2 minutes"
    action: "Check API logs, investigate service health"

# Risk Decision Latency Alert
- alert: RiskDecisionLatency
  expr: histogram_quantile(0.95, sentineliq_risk_decision_latency_ms) > 200
  for: 5m
  annotations:
    summary: "Risk decision p95 latency >200ms"
    action: "Check risk engine capacity, Kafka lag"

# Database Connection Pool Exhaustion
- alert: DBConnectionPoolExhaust
  expr: sentineliq_db_pool_utilization > 0.9
  for: 1m
  annotations:
    summary: "Database connection pool >90% utilized"
    action: "Scale database resources, investigate slow queries"

# Kafka Consumer Lag
- alert: KafkaConsumerLag
  expr: sentineliq_kafka_consumer_lag > 1000
  for: 5m
  annotations:
    summary: "Kafka consumer lag >1000 messages"
    action: "Scale risk engine consumers"
```

---

## 11. Deployment Architecture

### 11.1 Local Development Deployment

**Approach**: Docker Compose orchestration on single developer machine

```yaml
Services:
- sentineliq_api (FastAPI app)
- sentineliq_postgres (Database)
- sentineliq_redis (Cache + Event Streams)
- sentineliq_minio (Object Storage)
- sentineliq_prometheus (Metrics)
- sentineliq_grafana (Visualization)
- sentineliq_loki (Log Aggregation)
- mailhog (Email testing)
- kafka (Event Streaming - optional)

Startup:
$ docker-compose up -d

Endpoints:
- API: http://localhost:8000
- Grafana: http://localhost:3001
- Prometheus: http://localhost:9090
- MinIO: http://localhost:9001
```

### 11.2 Production Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                  LOAD BALANCER (Nginx/HAProxy)              │
│  - TLS termination (SSL/TLS 1.3)                            │
│  - Reverse proxy routing                                    │
│  - Rate limiting (DDoS mitigation)                          │
│  - Request logging                                          │
└────────────────┬────────────────────────────────────────────┘
                 │
    ┌────────────┴────────────┬───────────────┬──────────┐
    │                         │               │          │
    ▼                         ▼               ▼          ▼
┌─────────┐          ┌─────────┐      ┌─────────┐  ┌────────┐
│  API #1 │          │  API #2 │      │  API #3 │  │API N   │
│(FastAPI)│          │(FastAPI)│      │(FastAPI)│  │(Scale) │
└────┬────┘          └────┬────┘      └────┬────┘  └────┬───┘
     │                    │                │            │
     ▼                    ▼                ▼            ▼
┌─────────────────────────────────────────────────────────┐
│   Kubernetes Service: sentineliq-api                    │
│   - Replicas: 3-10 (auto-scaling based on load)         │
│   - Liveness probe: GET /health                         │
│   - Readiness probe: GET /healthz                       │
│   - Resource limits: CPU 500m, Memory 1Gi per pod       │
└──────────────┬──────────────────────────────────────────┘
               │
    ┌──────────┴──────────┬───────────────┬─────────┐
    │                     │               │         │
    ▼                     ▼               ▼         ▼
┌───────────┐         ┌──────────┐  ┌──────┐  ┌────────┐
│PostgreSQL │         │Redis/    │  │Kafka │  │MinIO   │
│Cluster    │         │Cluster   │  │      │  │        │
│Primary +  │         │Replicas  │  │      │  │(WORM)  │
│Replicas   │         │Sentinel  │  │      │  │        │
│(HA)       │         │Failover  │  │      │  │        │
└───────────┘         └──────────┘  └──────┘  └────────┘

Monitoring Stack:
┌────────────────────────────────────────┐
│ Prometheus Scraping                    │
│ - API metrics (/metrics endpoint)      │
│ - PostgreSQL exporter                  │
│ - Redis exporter                       │
│ - Kafka exporter                       │
│ Grafana Dashboards                     │
│ Loki Log Aggregation                   │
│ AlertManager (PagerDuty integration)   │
└────────────────────────────────────────┘
```

### 11.3 Kubernetes Manifests (Production)

```yaml
# sentineliq-api-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: sentineliq-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: sentineliq-api
  template:
    metadata:
      labels:
        app: sentineliq-api
    spec:
      containers:
      - name: api
        image: sentineliq/api:2.0.0
        ports:
        - containerPort: 8000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: sentineliq-secrets
              key: database-url
        - name: REDIS_URL
          value: redis://redis-sentinel:26379
        - name: JWT_SECRET_KEY
          valueFrom:
            secretKeyRef:
              name: sentineliq-secrets
              key: jwt-secret
        - name: LOG_LEVEL
          value: INFO
        livenessProbe:
          httpGet:
            path: /health
            port: 8000
          initialDelaySeconds: 15
          periodSeconds: 20
        readinessProbe:
          httpGet:
            path: /healthz
            port: 8000
          initialDelaySeconds: 10
          periodSeconds: 10
        resources:
          requests:
            cpu: 250m
            memory: 512Mi
          limits:
            cpu: 500m
            memory: 1Gi
      
---

# sentineliq-api-service.yaml
apiVersion: v1
kind: Service
metadata:
  name: sentineliq-api
spec:
  type: ClusterIP
  selector:
    app: sentineliq-api
  ports:
  - port: 8000
    targetPort: 8000

---

# sentineliq-api-hpa.yaml (Horizontal Pod Autoscaling)
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: sentineliq-api-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: sentineliq-api
  minReplicas: 3
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
```

### 11.4 CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy SentinelIQ

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-python@v4
        with:
          python-version: '3.11'
      - run: pip install -r backend/requirements.txt
      - run: pytest backend/tests/ --cov=backend/app
      - run: black --check backend/
      - run: pylint backend/app/

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: docker/build-push-action@v4
        with:
          context: ./backend
          push: true
          tags: sentineliq/api:${{ github.sha }},sentineliq/api:latest

  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Kubernetes
        run: |
          kubectl set image deployment/sentineliq-api \
            api=sentineliq/api:${{ github.sha }} \
            -n sentineliq
          kubectl rollout status deployment/sentineliq-api -n sentineliq
```

---

## 12. Testing & Validation

### 12.1 Testing Strategy

#### Unit Tests
- Test individual functions/methods in isolation
- Mocked database, external services
- Focus on business logic correctness

**Example**:
```python
# test_risk_engine.py
def test_hard_rule_sanctioned_region():
    engine = RiskEngine()
    event = SentinelEvent(
        event_type="authentication.login",
        actor=ActorContext(country_code="KP"),  # North Korea
    )
    result = engine.evaluate_hard_rules(event)
    assert result["triggered"]  # Should trigger
    assert result["scores"][0] == 1.0  # Max risk

def test_risk_score_calculation():
    engine = RiskEngine()
    # Mock hard rules, velocity, behavior, ML
    score = engine._calculate_composite_score({
        "hard": 0.8,
        "velocity": 0.6,
        "behavioral": 0.3,
        "ml": 0.4
    })
    # Verify weighting logic
    assert 0.3 < score < 0.8
```

#### Integration Tests
- Test components interacting (API → Database, API → Kafka)
- Use test database, test Kafka cluster
- Test full workflows

**Example**:
```python
# test_integration_login.py
@pytest.fixture
def test_client(db_session):
    return TestClient(app)

def test_login_success_creates_jwt(test_client):
    response = test_client.post("/auth/login", json={
        "email": "user@test.local",
        "password": "ValidPass123!"
    })
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    # Verify JWT can be parsed
    jwt.decode(data["access_token"], SECRET_KEY, algorithms=["HS256"])

def test_login_creates_audit_log(test_client, db_session):
    test_client.post("/auth/login", json=...)
    # Verify audit log entry created
    audit = db_session.query(AuthAuditLog).order_by(-AuthAuditLog.created_at).first()
    assert audit.user_id == user.id
    assert audit.action == "login"
```

#### System/E2E Tests
- Test entire workflows end-to-end
- Use staging environment or full local stack
- Automated browser testing (Selenium/Playwright)

**Example**:
```python
# test_e2e_fraud_detection.py
def test_end_to_end_high_risk_transaction():
    # 1. Login user
    login = client.post("/auth/login", json=credentials)
    token = login.json()["access_token"]

    # 2. Submit high-risk transaction
    response = client.post(
        "/api/transactions",
        json={
            "amount": 50000,
            "destination": "SANCTIONED_COUNTRY"
        },
        headers={"Authorization": f"Bearer {token}"}
    )

    # 3. Should be blocked
    assert response.status_code == 403
    assert "high_risk" in response.json()["reason"]

    # 4. Verify risk decision logged
    assert RiskDecision.query.filter(
        RiskDecision.risk_score >= 0.8
    ).count() > 0
```

### 12.2 Test Coverage

| Component | Coverage | Target |
|-----------|----------|--------|
| Risk Engine | 85% | >80% |
| RBAC/ABAC | 90% | >80% |
| API Endpoints | 75% | >70% |
| Services | 70% | >70% |
| Middleware | 65% | >60% |
| **Overall** | **76%** | **>70%** |

### 12.3 Validation Approaches

| Aspect | Validation Method |
|--------|-------------------|
| **Latency SLA** | Load testing (Apache JMeter) - verify p95 <200ms |
| **False Positive Rate** | Labeled data validation - 5% false positive max |
| **RBAC Enforcement** | Permission matrix testing - verify all role/permission combos |
| **Audit Trail Integrity** | Hash verification - validate crypto-chaining |
| **Data Isolation** | Org-scoped query tests - verify no cross-tenant data leakage |
| **Compliance** | Regulatory audit - GDPR, PCI-DSS checklist completion |

---

## 13. Technical Challenges & Limitations

### 13.1 Identified Challenges

#### Challenge 1: Real-Time Latency vs. Accuracy

**Issue**: Faster decisions may require simpler rule sets, potentially reducing fraud detection accuracy.

**Mitigation**:
- Hybrid approach: Fast hard rules (gatekeepers) + slower behavioral/ML (downstream review)
- Kafka consumer groups enable parallel processing
- Caching (Redis) accelerates lookups
- **Current**: Achieving <200ms with 85% accuracy

#### Challenge 2: Machine Learning Model Drift

**Issue**: Fraud patterns evolve; models trained on historical data become outdated.

**Mitigation**:
- Weekly/monthly model retraining on recent data
- A/B testing framework to compare model versions
- Explainability tracking (feature importance) for model debugging
- **Current**: Manual retraining; auto-retraining planned for Phase 2

#### Challenge 3: Multi-Tenant Data Isolation

**Issue**: Complex to guarantee no cross-tenant data leakage at scale.

**Mitigation**:
- Org_id filtering at database query layer (ORM-enforced)
- Row-level security policies (database-enforced)
- Audit logging of data access by user
- Regular security tests to verify isolation
- **Current**: Application-enforced; database-level RLS planned

#### Challenge 4: Handling Concept Drift in Risk Patterns

**Issue**: Legitimate user behavior changes (e.g., vacation abroad) can trigger false positives.

**Mitigation**:
- User self-service device trust (allow new device from account settings)
- Grace period for new devices (alert only, don't block)
- Behavior baselines adapt over time (exponential moving average)
- **Current**: Fixed 90-day device cache; adaptive baselines in progress

### 13.2 Known Limitations

#### Limitation 1: No Real-Time External Threat Intelligence

**Impact**: Malware IP lists and sanctions databases are imported daily, not in real-time.

**Workaround**: 
- Daily import jobs sync threat feeds
- Manual emergency rules for zero-day threats
- Integration with external threat APIs planned for Phase 2

#### Limitation 2: Synchronous Risk Engine (Single-Threaded)

**Impact**: High-volume event bursts may experience latency increases.

**Workaround**:
- Event queuing in Kafka prevents request blocking
- Multiple consumer instances scale horizontally
- Async event processing via Kafka workers

#### Limitation 3: Limited Historical Analysis

**Impact**: Analyst dashboard doesn't yet support complex historical queries (e.g., "all users with >5 transactions in unusual hours").

**Workaround**:
- Export audit logs to data warehouse (nightly)
- SQL queries against historical snapshots
- Real-time dashboard for current events only

#### Limitation 4: Single Geographic Deployment

**Impact**: No multi-region failover; regional outage = platform unavailability.

**Workaround**:
- Database replicas in multiple AZs
- Load balancer failover between AZs
- Kubernetes cluster spanning availability zones
- Multi-region deployment planned for Phase 2

#### Limitation 5: No White-Label Support

**Impact**: UI/branding is fixed; SaaS customers cannot customize appearance.

**Workaround**:
- Theming system via CSS variables (phase 1.5)
- Custom logo/colors configuration (phase 2)
- Full white-label rebuild (phase 3)

---

## 14. Future Enhancements & Roadmap

### 14.1 Phase 2 Enhancements (Q2-Q3 2026)

| Feature | Description | Priority |
|---------|-------------|----------|
| **Graph Database Integration** | Neo4j for relationship analysis (money laundering rings) | HIGH |
| **Advanced ML Models** | Random Forest, XGBoost for deeper anomaly detection | HIGH |
| **Webhook Integrations** | Real-time alerts to external systems (Slack, PagerDuty) | MEDIUM |
| **Advanced Reporting** | Custom report builder, scheduled exports | MEDIUM |
| **Kubernetes Manifests** | Helm charts for production deployment | HIGH |
| **Database Row-Level Security** | PostgreSQL RLS policies for multi-tenancy | MEDIUM |
| **Audio/Video Authentication** | Biometric MFA integration | LOW |

### 14.2 Phase 3 Strategic Enhancements (Q4 2026 & Beyond)

| Feature | Description | Impact |
|---------|-------------|--------|
| **Predictive Risk Modeling** | Forecast fraud before it occurs | Transformational |
| **Automated Enforcement** | Self-executing policies (auto-lock, transaction blocking) | High |
| **Enterprise Integrations** | SAP, Salesforce, Workday connectors | Strategic |
| **Mobile Application** | Native iOS/Android apps for analysts | Competitive |
| **White-Label SaaS** | Full multi-tenant platform with branding | Revenue driver |
| **Compliance Automation** | Automated GDPR/PCI-DSS audit reports | Operational efficiency |

### 14.3 Scalability Roadmap

**Current (2026)**:
- ~100,000 concurrent users
- ~5,000 events/second
- PostgreSQL single primary with replicas

**Phase 2 (2026-2027)**:
- ~1,000,000 concurrent users
- ~50,000 events/second
- PostgreSQL sharding by organization
- Kafka cluster scaling (10+ brokers)

**Phase 3 (2027+)**:
- Multi-region deployment (US, EU, APAC)
- Edge risk scoring (regional evaluation)
- Federated data analysis (cross-region analytics)

---

## 15. Conclusion

### 15.1 Summary of System Value

SentinelIQ represents a comprehensive, production-ready solution to the critical challenge of real-time fraud detection and risk management in financial institutions. By combining:

- **Real-time event processing** with <200ms decision latency
- **Hybrid risk scoring** (rules, velocity, behavior, ML)
- **Configurable rule engine** for rapid threat response
- **Immutable audit logging** for regulatory compliance
- **Multi-tenant architecture** for SaaS scalability
- **Enterprise monitoring** (Prometheus, Grafana, Loki)
- **Security-first design** (RBAC, ABAC, encryption, Vault)

The platform addresses the fundamental gap in legacy fraud detection systems: the latency between threat occurrence and detection/response.

### 15.2 Strategic Impact

**For Financial Institutions**:
- Reduced fraud losses (real-time detection eliminates lag)
- Improved customer experience (fewer false positives via ML)
- Regulatory compliance automation (audit trails, retention policies)
- Operational efficiency (fewer manual analyst reviews)

**For FinTech Operators**:
- Launchable SaaS platform (multi-tenant architecture)
- Competitive differentiation (advanced anomaly detection)
- Extensible framework (pluggable rules, integrations)
- Operational readiness (comprehensive monitoring, testing)

**For Industry**:
- Open-source potential (if released)
- Reference architecture for fraud detection
- Best practices documentation (OWASP, security standards)

### 15.3 Technical Maturity Assessment

| Dimension | Maturity | Assessment |
|-----------|----------|------------|
| **Core Functionality** | Mature | All critical features implemented, tested, documented |
| **Production Readiness** | High | Docker/K8s deployment, monitoring, backups, HA |
| **Security** | High | RBAC/ABAC, encryption, audit trails, threat mitigations |
| **Scalability** | Good | Event-driven architecture scales horizontally |
| **Observability** | High | Prometheus, Grafana, Loki, structured logging |
| **Code Quality** | Good | >70% test coverage, linting, type hints |
| **Documentation** | Good | API docs, architecture diagrams, runbooks |

### 15.4 Recommendations for Stakeholders

**Platform Operators** (Risk & Compliance Leadership):
- Review audit logging strategy quarterly (retention policies, GDPR compliance)
- Monitor alert fatigue metrics (false positive rate target: <5%)
- Conduct annual threat model review (emerging fraud techniques)

**Development Teams** (Engineering Leadership):
- Adopt CI/CD pipeline for automated testing/deployment
- Implement automated model retraining (Phase 2)
- Plan infrastructure scaling (multi-region, sharding)
- Maintain >70% test coverage through code reviews

**End Users** (Analysts, Administrators):
- Complete security training (RBAC, ABAC concepts)
- Leverage Grafana dashboards for operational visibility
- Configure custom rules for organization-specific risks
- Participate in incident response drills

### 15.5 Final Remarks

SentinelIQ is a comprehensive, forward-looking platform that combines proven architectural patterns (event-driven, microservices-ready) with domain-specific risk management expertise. Its hybrid approach to fraud detection—balancing rule-based gatekeepers with advanced ML and behavioral analysis—positions it favorably against both legacy batch systems and oversimplified rule engines.

The system's strength lies not only in its technical implementation but in its operational usability: non-technical personnel can configure rules via YAML, analysts have intuitive dashboards, and administrators have audit-ready compliance trails.

As financial institutions face increasingly sophisticated fraud and cyber threats, real-time detection platforms like SentinelIQ become essential infrastructure—comparable in importance to traditional fraud detection systems but with dramatically improved responsiveness and accuracy.

---

## Appendix

### A. Glossary of Terms

| Term | Definition |
|------|-----------|
| **ABAC** | Attribute-Based Access Control - Fine-grained authorization based on user/resource attributes |
| **ATO** | Account Takeover - Unauthorized access to user account via compromised credentials |
| **GDPR** | General Data Protection Regulation - EU data privacy regulation |
| **Hard Rule** | Immediate gatekeeper rule that blocks/challenges without further evaluation |
| **Isolation Forest** | Unsupervised ML algorithm for anomaly detection via tree-based partitioning |
| **JWT** | JSON Web Token - Cryptographically signed token for stateless authentication |
| **Loki** | Grafana log aggregation system designed for high volume, low cost |
| **OFAC** | Office of Foreign Assets Control - US sanctions list |
| **PCI-DSS** | Payment Card Industry Data Security Standard |
| **RBAC** | Role-Based Access Control - Access control model based on user roles |
| **RTO/RPO** | Recovery Time/Point Objective - Disaster recovery metrics |
| **Velocity Check** | Temporal anomaly detection (e.g., impossible travel) |
| **WORM** | Write-Once-Read-Many - Immutable storage semantics |

### B. References & Further Reading

- **FastAPI Documentation**: https://fastapi.tiangolo.com
- **OWASP Top 10**: https://owasp.org/Top10/
- **PostgreSQL Best Practices**: https://wiki.postgresql.org/wiki/Performance_Optimization
- **Kafka Architecture**: https://kafka.apache.org/documentation
- **Prometheus Metrics Best Practices**: https://prometheus.io/docs/practices/documentation/

### C. Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-01-19 | Technical Team | Initial comprehensive report |

---

**Document Classification**: Technical Documentation  
**Last Updated**: January 19, 2026  
**Status**: Final & Complete  
**Contact**: architecture@sentineliq.local
