

# 🧠 ProofFlow Backend

**Execution Layer for Funded, Verified Digital Work on Stellar**

ProofFlow Backend powers the core execution protocol for escrowed digital work. It manages task lifecycle state machines, cryptographic work agreements, escrow orchestration, dispute resolution, reputation tracking, and external integrations (GitHub, Figma, Stellar USDC via Soroban).

---

## 🚀 Overview

ProofFlow is not a marketplace.
It is a **programmable execution protocol**.

This backend enforces:

* Escrow-backed task funding (USDC on Stellar)
* Cryptographically signed work agreements
* Time-bound execution and review flows
* Automated settlement logic
* Verifiable contribution tracking via GitHub
* Reputation computation
* Dispute resolution workflows

---

## 🧱 Tech Stack

### Core Framework

* [NestJS](https://nestjs.com/) — Modular backend architecture
* TypeScript — Type safety across the system

### Data Layer

* PostgreSQL — Primary database
* Prisma — ORM and migrations

### Infrastructure

* Redis — Caching + queue state
* BullMQ — Job queues (escrow, reminders, auto-release)
* WebSockets — Real-time task updates

### Blockchain Layer

* Stellar Network — USDC settlement layer
* Soroban Smart Contracts — Escrow + state enforcement

### Integrations

* GitHub OAuth + Webhooks — Proof of work validation
* Figma API — Design verification (planned/phase 1)

---

## 📦 Core Modules

### 1. Auth Module

Handles:

* Contributor login
* Organization authentication
* GitHub OAuth linking
* Wallet linking (Stellar)

---

### 2. Users Module

Manages:

* Contributors
* Maintainers (organizations)
* Reputation profiles
* Role-based access control

---

### 3. Tasks Module (Core System)

Responsible for the full execution lifecycle:

#### Task States

* `CREATED`
* `FUNDED`
* `ASSIGNED`
* `IN_PROGRESS`
* `UNDER_REVIEW`
* `COMPLETED`
* `DISPUTED`
* `EXPIRED`

#### Features:

* Task creation
* Scope definition
* Assignment logic
* Deadline enforcement
* State transitions

---

### 4. Escrow Module (Stellar / Soroban)

Handles:

* USDC deposit locking
* Smart contract interaction
* Release conditions
* Refund logic

Key rules:

* No funding → no task execution
* No contract → no escrow
* No approval → no payout

---

### 5. Work Agreement Module

Implements cryptographic scope locking.

#### Structure

```json
{
  "title": "Task name",
  "deliverables": [],
  "acceptance_criteria": [],
  "definition_of_done": [],
  "deadline": "timestamp"
}
```

#### Behavior:

* Normalized JSON hashing (SHA256)
* Immutable agreement snapshot
* Stored on-chain + database

---

### 6. Review Module

Handles:

* Maintainer review workflow
* Approval / rejection logic
* Review deadlines
* Auto-release triggers

Rules:

* If review expires → auto-settle to contributor
* If rejected → dispute or revision loop

---

### 7. Dispute Module

Triggered when:

* Work rejection occurs
* Scope disagreement arises
* Delivery mismatch is flagged

#### Resolution system:

* Weighted jury voting (reputation-based)
* Outcome:

  * Pay contributor
  * Refund maintainer
  * Split payout

---

### 8. GitHub Verification Module

Validates proof of work.

Only counts:

* Merged PRs
* Verified repository connections

Rejects:

* Raw commits
* Local git activity
* Fake contribution signals

---

### 9. Reputation Module

Computes a single trust score based on:

* Completion rate
* Dispute frequency
* Payout volume
* Review latency
* Organization credibility

> No badges. No XP. No gamification layers.

---

### 10. Contribution Graph Module

Creates permanent records of:

* Completed tasks
* Verified GitHub proof
* Payment history
* Organization relationships

This is the **long-term identity layer** of ProofFlow.

---

### 11. Queue System (BullMQ)

Handles background jobs:

* Escrow funding confirmation
* Deadline enforcement
* Review timeout checks
* Auto-release execution
* Reputation recalculation
* Webhook processing (GitHub, etc.)

---

### 12. Realtime Module (WebSockets)

Provides live updates for:

* Task state changes
* Review status
* Assignment updates
* Payment settlement
* Dispute events

---

## 🔁 Task Lifecycle (End-to-End)

```
CREATE TASK
→ FUND ESCROW
→ ASSIGN CONTRIBUTOR
→ SIGN WORK AGREEMENT
→ IN_PROGRESS
→ SUBMIT WORK
→ UNDER_REVIEW
→ APPROVE / DISPUTE
→ SETTLEMENT
→ CONTRIBUTION GRAPH UPDATE
```

---

## 🔐 Security Principles

* Escrow-first execution (no funding = no work)
* Immutable scope via SHA256 hashing
* Contract-driven state transitions
* No manual payment release paths
* Verified GitHub identity only for proof of work
* Role-based access control (RBAC)

---

## ⚙️ Environment Variables

```env
DATABASE_URL=
REDIS_URL=

STELLAR_NETWORK=public|testnet
SOROBAN_RPC_URL=
USDC_ASSET_ID=

GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

JWT_SECRET=

WEBHOOK_SECRET=
```

---

## 🧪 Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Run database

```bash
docker-compose up -d
```

### 3. Run migrations

```bash
npx prisma migrate dev
```

### 4. Start backend

```bash
npm run start:dev
```

---

## 🧭 API Structure

Base URL:

```
/api/v1
```

### Key endpoints

#### Tasks

* `POST /tasks` — Create task
* `POST /tasks/:id/fund` — Fund escrow
* `POST /tasks/:id/assign` — Assign contributor
* `POST /tasks/:id/submit` — Submit work
* `POST /tasks/:id/review` — Review submission

#### Agreements

* `POST /agreements/sign`
* `GET /agreements/:id`

#### Escrow

* `POST /escrow/deposit`
* `POST /escrow/release`
* `POST /escrow/refund`

#### Disputes

* `POST /disputes/create`
* `POST /disputes/vote`

---

## 🧠 Key Design Philosophy

ProofFlow backend is built on one principle:

> **Work should behave like a financial transaction, not a social agreement.**

That means:

* scope is locked, not negotiated endlessly
* time is enforced, not suggested
* payment is automatic, not requested
* proof is verifiable, not claimed

---

## 📊 Future Extensions

* Multi-chain escrow support (beyond Stellar)
* AI-assisted review summarization
* Automated scope validation
* Cross-platform proof adapters (Figma, Notion, Linear)
* DAO-based dispute juries

---

## 📄 License

Proprietary (or TBD)

---


