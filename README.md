# 📝 Todo List REST API

REST API สำหรับโปรแกรม To-Do List สร้างด้วย **Node.js + TypeScript + Express**  
เก็บข้อมูลใน **in-memory** (ไม่ใช้ database)

---

## 🚀 วิธีรัน

```bash
# ติดตั้ง dependencies
npm install

# รันในโหมด development (hot-reload)
npm run dev

# build TypeScript → JavaScript
npm run build

# รัน production
npm start
```

Server จะรันที่ `http://localhost:3000`

---

## 📌 API Endpoints

### Health Check
| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | ตรวจสอบสถานะ server |

### Todos
| Method | Path | Description |
|--------|------|-------------|
| GET | `/todos` | ดึง todo ทั้งหมด |
| GET | `/todos/:id` | ดึง todo ตาม ID |
| POST | `/todos` | สร้าง todo ใหม่ |
| PATCH | `/todos/:id` | แก้ไข todo |
| PATCH | `/todos/:id/toggle` | สลับสถานะ completed |
| DELETE | `/todos/:id` | ลบ todo |
| DELETE | `/todos/completed/all` | ลบ todo ที่เสร็จแล้วทั้งหมด |

---

## 🔍 Query Parameters (GET /todos)

| Parameter | Type | Description | ตัวอย่าง |
|-----------|------|-------------|---------|
| `completed` | boolean | กรองตามสถานะ | `?completed=true` |
| `priority` | string | กรองตาม priority | `?priority=high` |

---

## 📦 Request / Response

### สร้าง Todo (POST /todos)

**Request Body:**
```json
{
  "title": "ซื้อของ",
  "description": "ซื้อนม ไข่ ขนมปัง",
  "priority": "high"
}
```

| Field | Type | Required | Default | หมายเหตุ |
|-------|------|----------|---------|---------|
| `title` | string | ✅ | - | ชื่อ todo |
| `description` | string | ❌ | - | รายละเอียด |
| `priority` | string | ❌ | `medium` | `low` / `medium` / `high` |

**Response (201):**
```json
{
  "data": {
    "id": "a3f2c1d4-...",
    "title": "ซื้อของ",
    "description": "ซื้อนม ไข่ ขนมปัง",
    "completed": false,
    "priority": "high",
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:00:00.000Z"
  }
}
```

---

### แก้ไข Todo (PATCH /todos/:id)

**Request Body** (ส่งเฉพาะ field ที่ต้องการแก้):
```json
{
  "title": "ซื้อของสด",
  "completed": true,
  "priority": "low"
}
```

---

### ดึง Todo ทั้งหมด (GET /todos)

**Response (200):**
```json
{
  "data": [
    {
      "id": "a3f2c1d4-...",
      "title": "ซื้อของ",
      "completed": false,
      "priority": "high",
      "createdAt": "2024-01-15T10:00:00.000Z",
      "updatedAt": "2024-01-15T10:00:00.000Z"
    }
  ],
  "count": 1
}
```

---

## ⚠️ Error Responses

| Status | ความหมาย |
|--------|---------|
| 400 | ข้อมูลไม่ถูกต้อง (เช่น title ว่าง) |
| 404 | ไม่พบ todo ที่ระบุ |
| 500 | Server error |

```json
{ "error": "Todo not found" }
```

---

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **ID Generator**: UUID v4
- **Storage**: In-memory (Map)

---

## 📁 โครงสร้างโปรเจกต์

```
todo-api/
├── src/
│   ├── index.ts     # Entry point + server setup
│   ├── routes.ts    # API route handlers
│   ├── store.ts     # In-memory data store
│   └── types.ts     # TypeScript interfaces
├── package.json
├── tsconfig.json
└── README.md
```
# bdms-crud
