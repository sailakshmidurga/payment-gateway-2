# 🚀 Async Payment Gateway System

A production-style **Payment Gateway Application** implementing asynchronous payment processing using **Node.js, Express, PostgreSQL, Redis, BullMQ, Docker**, and an embeddable checkout SDK.

---

## ✅ Features

* Async payment processing using Redis job queues
* Worker-based payment execution
* Webhook delivery system
* Refund processing
* Idempotency key handling
* Embeddable Checkout SDK
* Merchant webhook simulation
* Queue monitoring dashboard
* Dockerized microservice architecture

---

## 🧠 Architecture Overview

Business logic is handled within controllers and worker handlers to maintain stability during development.
The structure still follows async queue-based microservice principles using **Redis and BullMQ**.

---

## ⚙️ Tech Stack

* Node.js + Express
* PostgreSQL
* Redis
* BullMQ
* Docker & Docker Compose
* Vanilla JS Checkout SDK

---

## 📂 Project Structure

```
payment-gateway-2
│
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── workers
│   │   ├── queues
│   │   ├── routes
│   │   ├── models
│   │   └── config
│
├── checkout-widget
├── dashboard
├── test-merchant
├── docker-compose.yml
└── submission.yml
```

---

## 🚀 Setup Instructions

### 1️⃣ Clone Repository

```
git clone <repo-url>
cd payment-gateway-2
```

---

### 2️⃣ Start Application

```
docker-compose up -d --build
```

Services started:

| Service    | Port |
| ---------- | ---- |
| API        | 8000 |
| Redis      | 6379 |
| PostgreSQL | 5433 |
| Dashboard  | 3002 |
| Checkout   | 3001 |
| Merchant   | 3000 |

---

## 🔌 API Endpoints

### Create Payment

```
POST /api/v1/payments
```

Body:

```json
{
  "order_id":"order_1",
  "amount":1000,
  "currency":"INR",
  "method":"card"
}
```

Header:

```
Idempotency-Key: unique_key
```

---

### Refund Payment

```
POST /api/v1/refunds
```

---

### Queue Status

```
GET /api/v1/jobs/status
```

---

## 🔁 Async Processing Flow

1. Payment request received
2. Stored in PostgreSQL
3. Job added to Redis queue
4. Payment worker processes job
5. Webhook worker delivers event
6. Dashboard monitors queue status

---

## 🔐 Idempotency

Duplicate requests are prevented using:

```
idempotency_keys table
```

Stored response snapshots ensure safe retries.

---

## 📡 Webhook Integration

Merchant endpoint:

```
POST http://localhost:9000/webhook
```

Webhook payload:

```json
{
  "payment_id":"pay_xxx",
  "status":"success"
}
```

---

## 💳 Checkout SDK Integration

Merchant usage:

```html
<script src="checkout.js"></script>

<script>
const gateway = new PaymentGateway({});
gateway.open();
</script>
```

---

## 📊 Dashboard

Queue monitoring:

```
http://localhost:3002
```

Displays:

* paymentQueue
* webhookQueue
* refundQueue

---

## 🧪 Testing

Create payment → Checkout → Worker → Webhook → Dashboard update.

---

## 🐳 Docker Services

* API
* Payment Worker
* Webhook Worker
* Refund Worker
* PostgreSQL
* Redis

---

## ✅ Database Tables

* payments
* refunds
* webhook_logs
* idempotency_keys

---

## 🏁 Run Complete System

```
docker-compose up -d
```

Application becomes fully operational.

---

## 📌 Notes

This implementation follows async microservice architecture patterns commonly used in modern payment gateways.
