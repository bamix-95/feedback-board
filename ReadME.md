# TrackIt

A public feedback board for your product. Let users report bugs, request features, and vote on what matters most — all in one place.

## Tech Stack

**Frontend**

- React 19 + TypeScript
- Tailwind CSS v4
- Zustand (state management)
- React Hook Form + Zod (forms + validation)
- Axios (HTTP client)
- Sonner (toasts)
- Lucide React (icons)

**Backend**

- Node.js + Express
- Drizzle ORM + PostgreSQL (Neon)
- JWT (httpOnly cookies)
- Zod (validation)
- Bcryptjs (password hashing)

## Features

- Public feedback boards
- Bug reports and feature requests
- Voting system (one vote per user per post)
- Comments on posts
- Role-based access (user / admin)
- Admin can create, edit, and delete boards
- Admin can update post statuses
- Filter and sort posts by type, status, and votes

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database (or Neon account)

### Backend

```bash
cd backend
npm install
cp .env.example .env
npx drizzle-kit migrate
npm run dev
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Environment Variables

See `backend/.env.example` and `frontend/.env.example` for required variables.

## Deployment

- **Frontend** → [Vercel](https://vercel.com)
- **Backend** → [Railway](https://railway.app) or [Render](https://render.com)
- **Database** → [Neon](https://neon.tech)
