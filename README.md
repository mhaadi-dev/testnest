# Blog Application - Full Stack

A modern full-stack blog application with NestJS backend and Next.js frontend.

## Project Structure

```
.
├── backend/          # NestJS API
│   ├── src/
│   ├── test/
│   └── package.json
├── frontend/         # Next.js UI
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── package.json
└── README.md
```

## Features

### Backend (NestJS)
- 🔐 Firebase Authentication
- 📝 Blog CRUD operations
- 💬 Comment system with nested replies
- 🔒 Role-based access control (USER/ADMIN)
- ✅ Input validation with class-validator
- 🎯 Response transformation with interceptors
- 📄 Pagination support
- 🗄️ MongoDB with Mongoose

### Frontend (Next.js)
- 🎨 Modern UI with Tailwind CSS
- ⚡ Fast page loads with App Router
- 🔐 Firebase Authentication
- 📱 Responsive design
- 💬 Real-time comment updates
- 🎯 Role-based UI rendering

## Setup

### Backend

```bash
cd backend
npm install
```

Configure `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/nestjs-users
PORT=3000
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_client_email
```

Run backend:
```bash
npm run start:dev
```

Backend runs on http://localhost:3000

### Frontend

```bash
cd frontend
npm install
```

Configure `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
```

Run frontend:
```bash
npm run dev
```

Frontend runs on http://localhost:3002

## API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/signin` - Sign in user
- `POST /auth/verify-email` - Verify email

### Blogs
- `GET /blog` - Get all blogs (paginated)
- `GET /blog/:id` - Get single blog
- `POST /blog` - Create blog (Admin only)
- `PUT /blog/:id` - Update blog (Admin only)
- `DELETE /blog/:id` - Delete blog (Admin only)

### Comments
- `POST /comment/blog/:blogId` - Create comment
- `GET /comment/blog/:blogId` - Get comments for blog
- `GET /comment/:id` - Get single comment
- `PUT /comment/:id` - Update own comment
- `DELETE /comment/:id` - Delete comment (owner or admin)
- `GET /comment/user/:userId` - Get user's comments

## Tech Stack

**Backend:**
- NestJS
- MongoDB + Mongoose
- Firebase Admin SDK
- class-validator
- class-transformer

**Frontend:**
- Next.js 14 (App Router)
- React 19
- Tailwind CSS
- Firebase SDK
- TypeScript

## Development

Both backend and frontend have hot-reload enabled for development.

**Backend:** Changes to `src/` files trigger automatic restart
**Frontend:** Changes trigger fast refresh

## License

MIT
