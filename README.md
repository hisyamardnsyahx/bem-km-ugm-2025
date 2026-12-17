# BEM KM UGM 2025 — Web Platform

Official web platform repository for **BEM KM UGM 2025**, organized as a clean monorepo containing the React + Vite frontend and NestJS + Prisma backend.

## Tampilan UI

![Tampilan beranda BEM KM UGM 2025](docs/screenshots/bem.png)

---

## Repository Structure

```text
BEM-KM-UGM-2025/
├── frontend/          # React 19, TypeScript, Vite 6, Tailwind CSS v4
├── backend/           # NestJS 11, Prisma 6.7, MySQL, Swagger
└── .gitignore         # Root ignore rules for dependencies, builds, env, uploads
```

---

## Tech Stack

### Frontend (`/frontend`)
- **Framework:** React 19, TypeScript, Vite 6
- **Styling & UI:** Tailwind CSS v4, Headless UI, Heroicons, Styled Components
- **Routing & State:** React Router DOM v6, Axios, React Context
- **Features & Libraries:** Google OAuth (`@react-oauth/google`), React Quill New, Lenis smooth scroll, AOS, DOMPurify, React Hot Toast
- **Deployment:** Nginx + Docker (`Dockerfile`, `docker-compose.yml`, `docker-compose.prod.yml`)

### Backend (`/backend`)
- **Framework:** NestJS 11, TypeScript
- **Database & ORM:** MySQL + Prisma (`@prisma/client` 6.7.0)
- **Validation & Security:** `class-validator`, `class-transformer`, `argon2`
- **API Docs:** Swagger (`@nestjs/swagger`) at `/<API_PREFIX>/docs` in development mode
- **Deployment:** Docker (`Dockerfile`, `docker-compose.yml`, `dev.docker-compose.yml`)

---

## Getting Started

### Prerequisites
- **Node.js** >= 20
- **npm** and **pnpm**
- **MySQL** 8.x (or Docker)

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
```

Update `backend/.env` with your MySQL credentials and JWT configuration:

```env
NODE_ENV=development
APP_NAME=BEMKM-UGM
APP_PORT=3000
DATABASE_URL=mysql://user:password@localhost:3306/mydb
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=3600
API_PREFIX=api
```

Install dependencies, generate Prisma Client, push schema, and run:

```bash
pnpm install
npx prisma@6.7.0 generate
npx prisma@6.7.0 db push
pnpm prisma:seed
pnpm start:dev
```

In development mode, the API is served at `http://localhost:3000/api` and Swagger docs at `http://localhost:3000/api/docs`.

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env
```

Update `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:3000
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

---

## Available Scripts

### Frontend (`/frontend`)
| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build locally |

### Backend (`/backend`)
| Command | Description |
| :--- | :--- |
| `pnpm start:dev` | Start NestJS in watch mode |
| `pnpm build` | Build production bundle (`dist/`) |
| `pnpm start:prod` | Run compiled production server |
| `pnpm lint` | Run ESLint with auto-fix |
| `pnpm format` | Format code with Prettier |
| `pnpm test` | Run unit tests (Jest) |
| `pnpm test:e2e` | Run end-to-end tests |

---

## Docker Support

Both services include Docker configurations:
- **Frontend:** `frontend/Dockerfile`, `frontend/docker-compose.yml`, `frontend/docker-compose.prod.yml`, `frontend/nginx.conf`
- **Backend:** `backend/Dockerfile`, `backend/docker-compose.yml`, `backend/dev.docker-compose.yml`

---

## Security Notes
- Never commit `.env` files, database credentials, or OAuth/JWT secrets.
- Uploaded media in `backend/uploads/` is excluded from version control via `.gitignore`.
