# Blog Application - Full Stack

A modern full-stack blog application with NestJS backend and Next.js frontend.

## Project Structure

```
.
├── src/              # NestJS Backend Source
│   ├── auth/
│   ├── blog/
│   ├── comment/
│   └── common/
├── frontend/         # Next.js Frontend
│   ├── app/
│   ├── components/
│   └── lib/
├── test/             # Backend Tests
└── README.md
```

## Features

### Backend (NestJS)
- 🔐 Firebase Authentication proxy
- 📝 Blog CRUD operations (Admin only)
- 💬 Comment system
- 🔒 Role-based access control (USER/ADMIN)
- ✅ Input validation with class-validator
- 🎯 Response transformation with interceptors
- 📄 Pagination support
- 🗄️ MongoDB with Mongoose
- 🔄 Circular dependency handling with forwardRef

### Frontend (Next.js)
- 🎨 Modern UI with Tailwind CSS
- ⚡ Fast page loads with App Router
- 🔐 Authentication integration
- 📱 Responsive design
- 💬 Comment system
- 🎯 Role-based UI rendering

## Setup

### Prerequisites
- Node.js 18+
- MongoDB running locally or remote
- Firebase project with service account

### Backend Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/nestjs-app
AUTH_SERVICE_URL=http://localhost:3001
PORT=3000
```

3. Create `firebase.json` from template:
```bash
cp firebase.json.example firebase.json
```
Then add your Firebase service account credentials to `firebase.json`.

**⚠️ IMPORTANT:** Never commit `firebase.json` to Git - it contains secrets!

4. Run backend:
```bash
npm run start:dev
```

Backend runs on http://localhost:3000

### Frontend Setup

1. Navigate to frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

4. Run frontend:
```bash
npm run dev
```

Frontend runs on http://localhost:3002

## API Endpoints

### Authentication (Proxied)
- `POST /auth/signup` - Register new user
- `POST /auth/signin` - Sign in user
- `POST /auth/verify-email` - Verify email
- `GET /auth/profile` - Get user profile

### Blogs
- `GET /blog?page=1&perPage=10&includeComments=true` - Get all blogs
- `GET /blog/:id?includeComments=true` - Get single blog
- `POST /blog` - Create blog (Admin only) 🔒
- `PUT /blog/:id` - Update blog (Admin only) 🔒
- `DELETE /blog/:id` - Delete blog (Admin only) 🔒

### Comments
- `POST /comment/blog/:blogId` - Create comment 🔒
- `GET /comment/blog/:blogId?page=1&perPage=10` - Get comments
- `GET /comment/:id` - Get single comment
- `PUT /comment/:id` - Update own comment 🔒
- `DELETE /comment/:id` - Delete comment (owner or admin) 🔒
- `GET /comment/user/:userId` - Get user's comments 🔒

🔒 = Requires authentication

## Tech Stack

**Backend:**
- NestJS 11
- MongoDB + Mongoose
- Firebase Admin SDK
- class-validator & class-transformer
- Axios (for auth service proxy)

**Frontend:**
- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- TypeScript

## Architecture Highlights

### Circular Dependency Resolution
The Blog and Comment modules have a circular dependency:
- BlogService needs CommentService (to count comments)
- CommentService needs BlogService (to verify blog exists)

This is resolved using `forwardRef()` in both modules and services.

### Response Transformation
All API responses are transformed to a consistent format:
```json
{
  "result": {
    "data": { ... },
    "metadata": {
      "page": 1,
      "perPage": 10,
      "total": 100,
      "hasNext": true,
      "hasPrevious": false
    }
  }
}
```

### Authentication Flow
1. Frontend sends credentials to backend `/auth/signin`
2. Backend proxies request to external auth service
3. Auth service returns nested response with token
4. Frontend extracts `accessToken` from `result.data.result.token.accessToken`
5. Token is stored in localStorage and sent in Authorization header

## Development

**Backend:** Changes to `src/` files trigger automatic restart
**Frontend:** Changes trigger fast refresh

## Security Notes

- `firebase.json` contains sensitive credentials - never commit it
- `.env` files are gitignored
- Use `firebase.json.example` as a template
- Rotate Firebase credentials if accidentally exposed

## License

MIT
