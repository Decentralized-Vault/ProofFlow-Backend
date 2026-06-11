# 🧠 ProofFlow Backend

The system-of-record and orchestration engine for verifiable digital work.

It manages task lifecycles, coordination logic, reputation, and integrations while delegating financial settlement to Soroban smart contracts on Stellar.

---

## 🚀 Overview

ProofFlow Backend powers the execution layer of the ProofFlow protocol.

It is responsible for:

* Task lifecycle state management
* Work assignment and coordination
* Review workflows
* GitHub-based proof verification
* Reputation computation
* Dispute orchestration
* Event indexing from Soroban (settlement layer)

---

## 🧠 Core Architecture Principle

> **Backend defines and tracks work.
> Soroban enforces and settles payments.
> Frontend connects users to both.**



Instead:

* Backend = work lifecycle truth (system of record)
* Soroban = financial truth (escrow + settlement)
* Frontend = interaction layer

---

# 🏗️ System Architecture

## 🔵 High-Level Design

```id="h52b7g"
                ┌────────────────────────────┐
                │        Frontend            │
                │  Transaction + UI Layer    │
                └──────────┬─────────────────┘
                           │
                           ▼
                ┌────────────────────────────┐
                │        Backend API         │
                │ System of Record Layer     │
                └───────┬───────────┬────────┘
                        │           │
                        ▼           ▼
             PostgreSQL + Redis   GitHub API
             Workflow Engine      Reputation Engine
             Dispute System      WebSocket Gateway
                        │
                        ▼
            Soroban Event Indexer (Read-only)
                        │
                        ▼
        ┌────────────────────────────────────┐
        │     Soroban Smart Contracts        │
        │   Escrow + Payment Settlement      │
        └────────────────────────────────────┘
```

---

## 🧱 System Responsibilities

### 🔵 Backend (System of Record + Orchestration Layer)

Responsible for:

* Task lifecycle state machine
* Assignment logic
* Review workflow coordination
* GitHub verification (proof of work)
* Reputation computation
* Dispute coordination
* Event indexing from Soroban
* API + WebSocket layer

👉 Backend defines "what is happening in work"

---

### 🟣 Soroban (Settlement Layer — External System)

Responsible for:

* USDC escrow locking
* Payment release
* Refund execution
* Dispute payout finalization
* Agreement hash validation (minimal enforcement)

👉 Soroban only handles financial truth

Backend does NOT control funds directly.

---

## 📦 Core Modules

---

### 1. Tasks Module (System of Record)

This is the authoritative workflow engine.

```ts id="3l0r9m"
CREATED
FUNDED
ASSIGNED
IN_PROGRESS
UNDER_REVIEW
COMPLETED
DISPUTED
EXPIRED
```

Responsibilities:

* Task creation
* Assignment logic
* Lifecycle transitions
* State persistence
* Workflow validation

---

### 2. Escrow Integration Module (Soroban Bridge)

Handles:

* Creating escrow requests
* Monitoring funding status
* Triggering payout transactions (via frontend + signed actions)
* Listening to settlement events

Important:

> Backend never directly moves funds.

It only coordinates and reacts.

---

### 3. Work Agreement Module

Stores structured work definitions:

```json id="8c8j8q"
{
  "title": "Task name",
  "deliverables": [],
  "acceptance_criteria": [],
  "definition_of_done": [],
  "deadline": "timestamp"
}
```

Responsibilities:

* Normalize agreement data
* Generate SHA256 hash
* Sync hash with Soroban escrow contract
* Store canonical off-chain record

---

### 4. Review Module

Handles:

* Submission review lifecycle
* Approval / rejection logic
* Time-bound review enforcement
* Triggering settlement or dispute flow

If review expires:

* backend signals auto-release condition
* Soroban executes payout logic

---

### 5. Dispute Module

Manages dispute lifecycle:

* Evidence collection
* Dispute creation
* Jury selection (if applicable)
* Resolution computation

Final payout outcome is executed on Soroban.

---

### 6. GitHub Verification Module

Validates proof of work using:

* merged PRs
* repository OAuth verification
* contributor identity linkage

Rejects:

* raw commits
* fake activity signals
* unverified repos

---

### 7. Reputation Module

Computes trust score based on:

* task completion rate
* dispute frequency
* payout history
* review latency
* organization credibility

Important:

> Reputation is OFF-CHAIN computed and stored.

---

### 8. Contribution Graph Module

Stores immutable work history:

* completed tasks
* verified GitHub proofs
* payout history
* organizational relationships

This forms the **professional identity layer** of ProofFlow.

---

### 9. Event Indexing Module (Soroban → Backend)

Listens to blockchain events:

* escrow funded
* payout released
* dispute resolved
* agreement verified

Responsibilities:

* update backend state
* sync PostgreSQL projections
* trigger downstream workflows

---

### 10. Queue System (BullMQ)

Handles background processes:

* review deadlines
* reminders
* GitHub webhook retries
* reputation recalculation
* event reprocessing
* async workflow tasks

---

### 11. Realtime Module (WebSockets)

Streams:

* task updates
* review updates
* assignment changes
* settlement confirmations
* dispute updates

---

## 🔁 End-to-End System Flow

```id="m3h2q9"
Create Task (Backend)
      ↓
Fund Escrow (Soroban via Frontend)
      ↓
Backend marks FUNDED
      ↓
Assign Contributor (Backend)
      ↓
Execute Work (External)
      ↓
Submit Work (Frontend → Backend)
      ↓
Review (Backend)
      ↓
Approve / Dispute (Backend)
      ↓
Settlement Execution (Soroban)
      ↓
Event Indexing (Backend)
      ↓
Final State Update (Backend DB)
```

---

## 🔐 Environment Variables

```env id="v3q1k9"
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

## 🧠 Key Design Rules

* Backend owns workflow truth
* Soroban owns financial truth
* Backend never directly moves funds
* All blockchain interactions are event-driven
* Postgres = system of record for work lifecycle
* Blockchain = settlement verification layer only

---

## ⚡ API Structure

### Tasks

* `POST /tasks`
* `POST /tasks/:id/assign`
* `POST /tasks/:id/submit`
* `POST /tasks/:id/review`

### Work Agreements

* `POST /agreements/sign`
* `GET /agreements/:id`

### Escrow (Orchestration Only)

* `POST /escrow/initiate`
* `POST /escrow/monitor`

### Disputes

* `POST /disputes/create`
* `POST /disputes/resolve`

---

## 🚀 Positioning

ProofFlow Backend is:

> The orchestration engine for structured, verifiable digital work coordination

---

## 🧭 Final System Definition

ProofFlow is now cleanly separated:

* **Backend → truth of work (workflow + coordination)**
* **Soroban → truth of money (escrow + settlement)**
* **Frontend → interaction + transaction layer**

---

## ⚡ Why this architecture works

* Fast iteration (workflow stays off-chain)
* Strong financial guarantees (on-chain settlement)
* Clean separation of concerns
* Lower smart contract complexity
* Scalable dispute + reputation logic


