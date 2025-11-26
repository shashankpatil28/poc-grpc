# ⚡ gRPC Microservices PoC

### **Node.js Gateway + Python gRPC Worker**

A high‑performance **microservices Proof of Concept** demonstrating how REST, gRPC, and language‑agnostic services work together. The architecture uses:

* **Node.js (Express)** as an API Gateway (BFF Layer)
* **Python (gRPC Worker)** for compute‑intensive processing
* **Protocol Buffers** for fast, binary RPC communication

---

## 🧠 Architecture Overview

```
Client → REST/JSON → Node.js Gateway → Protobuf → gRPC → Python Worker → Response
```

1. **Client:** Sends JSON request.
2. **Node.js Gateway:** Converts JSON → Protobuf and forwards over gRPC.
3. **gRPC Transport:** Uses HTTP/2 for low‑latency messaging.
4. **Python Worker:** Performs heavy logic (ML/processing simulation) and responds.

---

## 🛠 Tech Stack

| Component          | Technology          |
| ------------------ | ------------------- |
| API Gateway        | Node.js, Express.js |
| Worker Service     | Python 3, grpcio    |
| Transport Protocol | gRPC over HTTP/2    |
| Serialization      | Protocol Buffers v3 |

---

## 📦 Folder Structure

```
/ ├── protos
│   └── processing.proto
├── node-app
│   └── server.js
└── python-worker
    ├── worker.py
    └── generated gRPC Python files
```

---

## 🚀 Setup Instructions

### **Prerequisites**

Ensure the following are installed:

* Node.js + npm
* Python 3 + pip

---

## 📥 Installation

### **1️⃣ Setup Python Worker**

```bash
git clone <repo>
cd python-worker
pip install grpcio grpcio-tools

# Generate Python gRPC bindings
python -m grpc_tools.protoc -I../protos --python_out=. --grpc_python_out=. ../protos/processing.proto
```

### **2️⃣ Setup Node.js Gateway**

```bash
cd ../node-app
npm install express @grpc/grpc-js @grpc/proto-loader
```

---

## ▶️ Run Services

### **Step 1: Start Python Worker (Terminal 1)**

```bash
cd python-worker
python worker.py
```

➡ Output:

```
[Python Worker] Server started on port 50051...
```

### **Step 2: Start Node.js Gateway (Terminal 2)**

```bash
cd node-app
node server.js
```

➡ Output:

```
[Node Gateway] REST API running at http://localhost:3000
```

---

## 🧪 Testing the System

Send a POST request to the Node Gateway:

```bash
curl -X POST http://localhost:3000/api/process \
     -H "Content-Type: application/json" \
     -d '{"image":"https://example.com/photo.jpg","quality":"4K"}'
```

### 📌 Expected Response

```json
{
  "status": "Complete",
  "data": {
    "success": true,
    "message": "Image processed and upscaled successfully.",
    "processing_time_ms": 2000
  }
}
```

---

## 📦 Optional: Docker Support

Want a `docker-compose up` deployment? It's ready to be added.

➡ Run one command to containerize both services.

---

## 🔮 Next Steps

* Add Authentication (JWT, API Keys, mTLS)
* Add Streaming / Async Workers
* Deploy on Kubernetes using Helm

---

### ⭐ If this PoC helped you — consider starring & contributing!
