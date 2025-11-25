# Setup Guide - EnProbe Full-Stack Application

## Quick Start

### 1. Environment Setup

#### Frontend (.env.local)
```bash
# Copy the example file
cp env.local.example .env.local

# Edit .env.local with your values
# At minimum, set:
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

#### Backend (.env)
```bash
# Copy the example file
cp env.example .env

# Edit .env with your values
# At minimum, set:
DATABASE_URL=postgresql://user:password@localhost:5432/enprobe_db
JWT_SECRET=your-secret-key-here
```

### 2. Install Dependencies
```bash
npm install
# or
pnpm install
```

### 3. Using the Config

The frontend config is now available in `lib/config.ts`:

```typescript
import { config, apiEndpoints, getApiUrl } from '@/lib/config';

// Use config values
const apiUrl = config.apiUrl;
const isDev = config.environment === 'development';

// Use API endpoints
const loginUrl = apiEndpoints.auth.login;
const orgUrl = apiEndpoints.organizations.get('123');

// Get full URL
const fullUrl = getApiUrl('/organizations');
```

### 4. Next Steps

1. **Set up Database** (PostgreSQL recommended)
   - Install PostgreSQL locally or use cloud service (Supabase, Neon, Railway)
   - Update `DATABASE_URL` in `.env`

2. **Install Prisma** (if using)
   ```bash
   npm install prisma @prisma/client
   npx prisma init
   ```

3. **Create First API Route**
   - Create `app/api/auth/login/route.ts`
   - Connect to database
   - Implement authentication

4. **Update Frontend**
   - Replace mock data with API calls
   - Use `lib/config.ts` for API URLs
   - Use `apiEndpoints` for endpoint paths

## File Structure

```
v0-next-js-ui-design/
├── env.example              # Backend env template
├── env.local.example        # Frontend env template
├── .env                     # Backend env (gitignored)
├── .env.local               # Frontend env (gitignored)
├── lib/
│   └── config.ts           # Frontend configuration
├── app/
│   └── api/                # API routes (to be created)
│       └── auth/
│           └── route.ts
└── FULL_STACK_ROADMAP.md   # Complete roadmap

```

## Environment Variables Reference

### Frontend (.env.local)
- `NEXT_PUBLIC_API_URL` - Backend API URL
- `NEXT_PUBLIC_APP_URL` - Application URL
- `NEXT_PUBLIC_ENVIRONMENT` - Environment (development/production)

### Backend (.env)
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - JWT signing secret
- `JWT_REFRESH_SECRET` - Refresh token secret
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Node environment

## Security Notes

⚠️ **IMPORTANT:**
- Never commit `.env` or `.env.local` files
- Generate strong JWT secrets (use `openssl rand -base64 32`)
- Use different secrets for development and production
- Keep database credentials secure
- Use environment-specific values

## Need Help?

Refer to `FULL_STACK_ROADMAP.md` for detailed implementation steps.




