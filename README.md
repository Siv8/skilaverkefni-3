# Skilaverkefni 3 – Recipe API (Express + PostgreSQL + TypeScript)

Þetta verkefni er REST API fyrir uppskriftir og matargerðir (cuisines), byggt með:

- Node.js + Express
- TypeScript
- PostgreSQL
- pg-promise

API-ið styður fullkomið CRUD á bæði **recipes** og **cuisines**, ásamt leit og tengdum fyrirspurnum.

---

## 🔧 Uppsetning

### 1. Forsendur

- Node.js (t.d. v18+)
- PostgreSQL (t.d. v14+)

### 2. Install dependencies

```bash
npm install
```

### 3. Umhverfisbreytur

Í rót verkefnisins er skráin **`.env.example`**. Búðu til eigin `.env` út frá henni:

```env
PORT=3000
PGHOST=localhost
PGPORT=5432
PGDATABASE=recipe_homework
PGUSER=þitt_username
PGPASSWORD=þitt_password
```

**Mikilvægt:**

- `.env` er **ekki** committað í Git (er í `.gitignore`).
- `.env.example` er templatið sem fer með verkefninu.

---

## 🗄️ Gagnagrunnur

Búðu til gagnagrunn í PostgreSQL:

```sql
CREATE DATABASE recipe_homework;
```

Veldu svo þann gagnagrunn og keyrðu:

```sql
CREATE TABLE cuisines (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE recipes (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    cook_time_minutes INTEGER,
    difficulty VARCHAR(50),
    rating DECIMAL(3,1) CHECK (rating >= 0 AND rating <= 5),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    cuisine_id BIGINT NOT NULL,
    FOREIGN KEY (cuisine_id) REFERENCES cuisines(id) ON DELETE CASCADE
);
```

---

## 🚀 Keyrsla

### Development mode (með tsx + nodemon)

```bash
npm run dev
```

Serverinn keyrir þá á:

```text
http://localhost:3000
```

### Build + production mode

```bash
npm run build
npm start
```

---

## 📁 Möppustrúktúr

```text
src/
├── app.ts
├── server.ts
├── config/
│   └── db.ts
├── controllers/
│   ├── cuisineController.ts
│   └── recipeController.ts
├── models/
│   ├── cuisineModel.ts
│   └── recipeModel.ts
├── routes/
│   ├── cuisineRoutes.ts
│   └── recipeRoutes.ts
├── schemas/
│   ├── cuisineSchema.ts
│   └── recipeSchema.ts
└── middleware/
    ├── validate.ts
    └── errorHandler.ts
```

---

## 🌍 API Endpoints – Cuisines

Base URL: `/api/cuisines`

### GET /api/cuisines

Sækir allar matargerðir.

**Response 200:**

```json
[
  {
    "id": 1,
    "name": "Italian"
  }
]
```

### GET /api/cuisines/:id

Sækir eina matargerð eftir ID.

- `200 OK` – fannst  
- `400 Bad Request` – ógilt ID  
- `404 Not Found` – ekki til  

### POST /api/cuisines

Býr til nýja matargerð.

**Body:**

```json
{
  "name": "Mexican"
}
```

**Success 201:**

```json
{
  "id": 2,
  "name": "Mexican"
}
```

**Validation 400 (vantar name):**

```json
{
  "error": "Cuisine name is required"
}
```

**Duplicate 400 (case-insensitive):**

```json
{
  "error": "Cuisine already exists",
  "message": "Cuisine with name 'mexican' already exists"
}
```

### PUT /api/cuisines/:id

Uppfærir nafn á matargerð.

- `200 OK` – skilar uppfærðri matargerð  
- `400 Bad Request` – invalid ID eða invalid name  
- `404 Not Found` – ef ID er ekki til  

### DELETE /api/cuisines/:id

Eyðir matargerð.

- `204 No Content` – tókst  
- `404 Not Found` – ef ID er ekki til  

---

## 🍳 API Endpoints – Recipes

Base URL: `/api/recipes`

### GET /api/recipes

Sækir allar uppskriftir.

### GET /api/recipes/:id

- `200 OK`
- `400 Bad Request`
- `404 Not Found`

### POST /api/recipes

Býr til nýja uppskrift.

### PUT /api/recipes/:id

Uppfærir uppskrift (partial update leyfilegt).

### DELETE /api/recipes/:id

Eyðir uppskrift.

---

## 🔍 Search & tengdir endpointar

### GET /api/recipes?q=query

- Leitar í recipe title, description og cuisine name.

### GET /api/cuisines/:id/recipes

Sækir allar uppskriftir sem tengjast ákveðinni matargerð.

### GET /api/recipes/:id/cuisine

Sækir matargerðina sem uppskrift tilheyrir.

---

## 📝 Auka – Case-insensitive uniqueness fyrir cuisines

Matargerðir (`cuisines`) eru með **case-insensitive uniqueness** í kóðanum.  
Ef `"Thai"` er til, þá er ekki leyfilegt að bjóða til `"thai"` eða `"THAI"`.

API skilar þá:

```json
{
  "error": "Cuisine already exists",
  "message": "Cuisine with name 'thai' already exists"
}
```

---

## ⚠️ Error handling

- **400 Bad Request** – validation / invalid ID  
- **404 Not Found** – resource ekki til  
- **500 Internal Server Error**  
- **503 Service Unavailable** – ef DB tenging bilar

---

## ✅ Postman Testing

API-ið hefur verið prófað með Postman fyrir:

- CRUD á cuisines og recipes  
- Leitar endpoint  
- Tengdar fyrirspurnir  
- Villutilfelli (400/404/500)


## ⭐ Bonus Features (Optional Enhancements)

Þetta verkefni inniheldur einnig nokkra **bónus eiginleika** sem fara umfram grunnkröfurnar.

### ✅ Pagination Support
Bætti við stuðningi fyrir síður (`?page=`) og fjölda raða (`?limit=`) á eftirfarandi endpoints:

- `GET /api/recipes?page=1&limit=10`
- `GET /api/recipes?q=pasta&page=2&limit=5`
- `GET /api/cuisines?page=1&limit=10`
- `GET /api/cuisines/:id/recipes?page=1&limit=5`

**Default:** page = 1, limit = 10  
**Max limit:** 100

---

### ✅ Sorting Support
Hægt er að raða niðurstöðum með `?sort=` og `?order=` á eftirfarandi endpoints:

#### Cuisines
- `GET /api/cuisines?sort=name&order=asc`
- `GET /api/cuisines?sort=id&order=desc`

Leyfð sort-gildi: `id`, `name`

#### Recipes
- `GET /api/recipes?sort=title&order=asc`
- `GET /api/recipes?sort=rating&order=desc`
- `GET /api/recipes?sort=created_at&order=asc`

Leyfð sort-gildi:  
`id`, `title`, `rating`, `created_at`, `cook_time_minutes`

**Order:** `asc` eða `desc`

---

### ✅ Vitest Unit Tests
Verkefnið inniheldur **Vitest test suite** fyrir validation rules:

- `tests/cuisineSchema.test.ts`
- `tests/recipeSchema.test.ts`

Til að keyra test:

```bash
npm test