# URL Shortener

A simple URL shortener built with Node.js, Express, and MongoDB.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

## Getting Started

### 1. Clone the repository

```
git clone https://github.com/Saadjassal/DevWeekend---Nodejs.git
cd "DevWeekend---Nodejs/URL Shortener"
```

### 2. Install dependencies

```
npm install
```

### 3. Create a `.env` file in the root folder

```
MONGODB_URL=mongodb://127.0.0.1:27017/short-url
PORT=8001
```

### 4. Start the server

```
npm start
```

## API Routes

| Method | Route                     | Description                   |
| ------ | ------------------------- | ----------------------------- |
| POST   | `/url`                    | Generate a short URL          |
| GET    | `/:shortId`               | Redirect to original URL      |
| GET    | `/url/analytics/:shortId` | Get analytics for a short URL |

## Examples

**Generate a short URL:**

```
POST http://localhost:8001/url
Content-Type: application/json

{
    "url": "https://www.google.com"
}
```

**Response:**

```json
{
  "id": "abc123"
}
```

**Redirect to original URL:**

```
GET http://localhost:8001/abc123
→ redirects to https://www.google.com
```

**Get analytics:**

```
GET http://localhost:8001/url/analytics/abc123
```

**Response:**

```json
{
  "totalClicks": 3,
  "analytics": [
    { "timestamp": 1718123456789 },
    { "timestamp": 1718123478234 },
    { "timestamp": 1718123490123 }
  ]
}
```
