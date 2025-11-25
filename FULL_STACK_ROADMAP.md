# Full-Stack Development Roadmap
## EnProbe - Vulnerability Management System

### Current Status: Frontend-Only (Dummy Data)
### Target: Full-Stack Application with Backend API

---

## Phase 1: Environment & Configuration Setup ✅ (Current Task)

### 1.1 Frontend Configuration
- [x] Create `lib/config.ts` for frontend environment variables
- [x] Set up API base URLs
- [x] Configure environment-specific settings

### 1.2 Backend Configuration
- [x] Create `.env.example` for backend
- [x] Set up database connection strings
- [x] Configure JWT secrets
- [x] Set up CORS settings

### 1.3 Environment Variables Structure
```
Frontend (.env.local):
- NEXT_PUBLIC_API_URL
- NEXT_PUBLIC_APP_URL
- NEXT_PUBLIC_ENVIRONMENT

Backend (.env):
- DATABASE_URL
- JWT_SECRET
- JWT_REFRESH_SECRET
- PORT
- NODE_ENV
```

---

## Phase 2: Backend Architecture Setup

### 2.1 Choose Backend Approach

**Option A: Next.js API Routes (Recommended for MVP)**
- Pros: Same codebase, easy deployment, built-in routing
- Cons: Limited scalability, shared resources
- Location: `app/api/` directory

**Option B: Separate Backend Service**
- Pros: Better scalability, independent deployment, microservices-ready
- Cons: More complex setup, separate deployment
- Tech Stack Options:
  - **Node.js + Express** (Simple, fast setup)
  - **Node.js + NestJS** (Enterprise-grade, TypeScript-first)
  - **Python + FastAPI** (Fast, modern, great docs)
  - **Go + Gin** (High performance)

### 2.2 Database Selection

**Recommended: PostgreSQL**
- Robust, ACID compliant
- Great for complex relationships
- Excellent with Prisma/TypeORM
- Free tier available (Supabase, Neon, Railway)

**Alternative Options:**
- **MongoDB**: If you prefer NoSQL
- **MySQL**: Traditional, widely used
- **SQLite**: For development/testing

### 2.3 ORM/Query Builder Selection

**Recommended: Prisma**
- Type-safe database client
- Great migrations
- Excellent TypeScript support
- Auto-generated types

**Alternatives:**
- **TypeORM**: More features, more complex
- **Drizzle**: Lightweight, SQL-like
- **Kysely**: Type-safe SQL builder

---

## Phase 3: Database Schema Design

### 3.1 Core Entities

```
Organizations
- id (UUID)
- name (String)
- slug (String, unique)
- status (Enum: active/inactive)
- createdAt (DateTime)
- updatedAt (DateTime)

Users
- id (UUID)
- email (String, unique)
- password (String, hashed)
- name (String)
- role (Enum: superadmin/admin/tester/developer/client)
- organizationId (FK)
- status (Enum: active/inactive)
- lastLogin (DateTime)
- createdAt (DateTime)
- updatedAt (DateTime)

Projects
- id (UUID)
- name (String)
- description (Text)
- organizationId (FK)
- status (Enum: active/completed/on-hold)
- progress (Int, 0-100)
- startDate (DateTime)
- endDate (DateTime)
- createdAt (DateTime)
- updatedAt (DateTime)

Issues
- id (UUID)
- name (String)
- description (Text)
- projectId (FK)
- severity (Enum: Critical/High/Medium/Low)
- status (Enum: Open/In-Progress/Fixed/Retest/Verified/Closed)
- assignedToId (FK, nullable)
- reportedById (FK)
- dueDate (DateTime)
- createdAt (DateTime)
- updatedAt (DateTime)

Comments
- id (UUID)
- issueId (FK)
- userId (FK)
- content (Text)
- createdAt (DateTime)
- updatedAt (DateTime)
```

### 3.2 Relationships
- Organizations → Users (1:N)
- Organizations → Projects (1:N)
- Projects → Issues (1:N)
- Users → Issues (assigned) (1:N)
- Users → Issues (reported) (1:N)
- Issues → Comments (1:N)

---

## Phase 4: Authentication & Authorization

### 4.1 Authentication Flow
1. User logs in with email/password
2. Backend validates credentials
3. Backend generates JWT access token + refresh token
4. Frontend stores tokens (httpOnly cookies recommended)
5. Middleware validates tokens on protected routes

### 4.2 Implementation Steps
- [ ] Set up JWT token generation
- [ ] Implement password hashing (bcrypt)
- [ ] Create login endpoint (`POST /api/auth/login`)
- [ ] Create register endpoint (`POST /api/auth/register`)
- [ ] Create refresh token endpoint (`POST /api/auth/refresh`)
- [ ] Create logout endpoint (`POST /api/auth/logout`)
- [ ] Update middleware to validate JWT tokens
- [ ] Implement role-based access control (RBAC)

### 4.3 Security Features
- Password hashing (bcrypt, argon2)
- JWT token expiration
- Refresh token rotation
- Rate limiting
- CORS configuration
- Input validation (Zod)

---

## Phase 5: API Endpoints Development

### 5.1 Authentication Endpoints
```
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/refresh
POST   /api/auth/logout
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
```

### 5.2 Organizations Endpoints
```
GET    /api/organizations
GET    /api/organizations/:id
POST   /api/organizations
PUT    /api/organizations/:id
DELETE /api/organizations/:id
GET    /api/organizations/:id/stats
```

### 5.3 Projects Endpoints
```
GET    /api/projects
GET    /api/projects/:id
POST   /api/projects
PUT    /api/projects/:id
DELETE /api/projects/:id
GET    /api/projects/:id/issues
GET    /api/projects/:id/stats
```

### 5.4 Issues Endpoints
```
GET    /api/issues
GET    /api/issues/:id
POST   /api/issues
PUT    /api/issues/:id
DELETE /api/issues/:id
PATCH  /api/issues/:id/status
PATCH  /api/issues/:id/assign
GET    /api/issues/:id/comments
POST   /api/issues/:id/comments
```

### 5.5 Users Endpoints
```
GET    /api/users
GET    /api/users/:id
POST   /api/users
PUT    /api/users/:id
DELETE /api/users/:id
PATCH  /api/users/:id/status
```

### 5.6 Dashboard/Analytics Endpoints
```
GET    /api/dashboard/stats
GET    /api/dashboard/metrics
GET    /api/analytics/mttr
GET    /api/analytics/sla-compliance
GET    /api/analytics/trends
```

---

## Phase 6: Frontend Integration

### 6.1 API Client Setup
- [ ] Create API client utility (`lib/api/client.ts`)
- [ ] Set up request interceptors (add auth tokens)
- [ ] Set up response interceptors (handle errors)
- [ ] Implement retry logic
- [ ] Add request/response logging (dev only)

### 6.2 Service Layer
- [ ] Create auth service (`lib/api/services/auth.service.ts`)
- [ ] Create organizations service
- [ ] Create projects service
- [ ] Create issues service
- [ ] Create users service
- [ ] Create dashboard service

### 6.3 Replace Mock Data
- [ ] Replace all mock data with API calls
- [ ] Update components to use services
- [ ] Add loading states
- [ ] Add error handling
- [ ] Implement optimistic updates

### 6.4 State Management (Optional but Recommended)
- [ ] Set up TanStack Query for server state
- [ ] Set up Zustand for client state
- [ ] Implement caching strategies
- [ ] Add real-time updates (WebSockets/SSE)

---

## Phase 7: Advanced Features

### 7.1 Real-time Updates
- WebSocket connection for live updates
- Server-Sent Events (SSE) for notifications
- Real-time issue status changes
- Live activity feeds

### 7.2 File Uploads
- Issue attachments
- Project documents
- User avatars
- Report generation & download

### 7.3 Notifications
- Email notifications
- In-app notifications
- Push notifications (optional)
- Notification preferences

### 7.4 Reporting
- PDF report generation
- Excel export
- Custom date ranges
- Scheduled reports

### 7.5 Search & Filtering
- Full-text search
- Advanced filters
- Saved filter presets
- Export filtered data

---

## Phase 8: Testing

### 8.1 Backend Testing
- [ ] Unit tests for services
- [ ] Integration tests for API endpoints
- [ ] Database migration tests
- [ ] Authentication flow tests

### 8.2 Frontend Testing
- [ ] Component tests (React Testing Library)
- [ ] Integration tests
- [ ] E2E tests (Playwright/Cypress)
- [ ] API mocking for tests

---

## Phase 9: Deployment

### 9.1 Backend Deployment
- [ ] Set up production database
- [ ] Configure environment variables
- [ ] Set up CI/CD pipeline
- [ ] Deploy to hosting (Vercel/Railway/Render/AWS)

### 9.2 Frontend Deployment
- [ ] Build optimization
- [ ] Environment variable configuration
- [ ] Deploy to Vercel/Netlify
- [ ] Set up custom domain

### 9.3 Monitoring & Logging
- [ ] Error tracking (Sentry)
- [ ] Analytics (PostHog/Mixpanel)
- [ ] Logging (Winston/Pino)
- [ ] Performance monitoring

---

## Phase 10: Security & Performance

### 10.1 Security
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention
- [ ] XSS protection
- [ ] CSRF protection
- [ ] Rate limiting
- [ ] Security headers
- [ ] Regular dependency updates

### 10.2 Performance
- [ ] Database indexing
- [ ] Query optimization
- [ ] Caching strategy (Redis)
- [ ] CDN for static assets
- [ ] Image optimization
- [ ] Code splitting
- [ ] Lazy loading

---

## Recommended Tech Stack Summary

### Backend (Next.js API Routes)
- **Runtime**: Node.js
- **Framework**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: Zod
- **Password Hashing**: bcrypt

### Alternative Backend (Separate Service)
- **Framework**: NestJS or Express
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma or TypeORM
- **Authentication**: Passport.js or JWT
- **Validation**: class-validator + class-transformer

### Frontend (Already Set Up)
- **Framework**: Next.js 16
- **UI Library**: shadcn/ui
- **Styling**: Tailwind CSS
- **State Management**: TanStack Query + Zustand (recommended)
- **Forms**: React Hook Form + Zod

---

## Next Steps (Immediate Actions)

1. ✅ Create `.env.example` for backend
2. ✅ Create `lib/config.ts` for frontend
3. ⏭️ Set up database (PostgreSQL)
4. ⏭️ Install Prisma and initialize
5. ⏭️ Create database schema
6. ⏭️ Set up first API route (auth/login)
7. ⏭️ Connect frontend to backend

---

## Estimated Timeline

- **Phase 1-2**: 1-2 days (Setup & Architecture)
- **Phase 3-4**: 3-5 days (Database & Auth)
- **Phase 5**: 5-7 days (API Development)
- **Phase 6**: 3-5 days (Frontend Integration)
- **Phase 7**: 5-10 days (Advanced Features)
- **Phase 8-10**: 5-7 days (Testing, Deployment, Security)

**Total: ~4-6 weeks for MVP**

---

## Questions to Decide

1. **Backend Approach**: Next.js API Routes or Separate Service?
2. **Database**: PostgreSQL, MongoDB, or MySQL?
3. **ORM**: Prisma, TypeORM, or Drizzle?
4. **State Management**: TanStack Query + Zustand or Redux Toolkit?
5. **Deployment**: Vercel, Railway, Render, or AWS?

Let me know your preferences and we can start implementing!




