# CA Shambhu Backend - NestJS & Mongoose API

Complete backend service built with **NestJS**, **MongoDB / Mongoose**, **JWT Authentication**, and **Class Validator**.

---

## 🚀 Features & Modules

1. **Authentication & Authorization (`/api/auth`)**:
   - `POST /api/auth/register` - User registration
   - `POST /api/auth/login` - User authentication (JWT issuance)
   - `GET /api/auth/profile` - Protected route returning active user details

2. **User Management (`/api/users`)**:
   - Admin-only user viewing and management (`admin` role enforcement)

3. **CA Services (`/api/services`)**:
   - `GET /api/services` - Public list of services (Filter by `?category=Taxation`)
   - `GET /api/services/:slug` - Detailed service page data by unique slug
   - `POST /api/services` - Admin service creation
   - `PUT /api/services/:id` - Admin service update
   - `DELETE /api/services/:id` - Admin service deletion

4. **Articles & Insights (`/api/articles`)**:
   - `GET /api/articles` - Public list of insights (Filter by `?category=...&search=...`)
   - `GET /api/articles/:slug` - Get article by slug (automatically increments view count)
   - `POST /api/articles` - Admin article creation
   - `PUT /api/articles/:id` - Admin article update
   - `DELETE /api/articles/:id` - Admin article deletion

5. **Contact & Consultation Enquiries (`/api/enquiries`)**:
   - `POST /api/enquiries` - Public contact form submission
   - `GET /api/enquiries` - Admin view of client enquiries (Filter by `?status=pending`)
   - `PUT /api/enquiries/:id` - Update status (`pending`, `contacted`, `resolved`, `rejected`)

---

## 🛠️ Setup & Running Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` if not already present:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ca_sambhu_db
JWT_SECRET=ca_sambhu_super_secret_jwt_key_2026
JWT_EXPIRATION=7d
NODE_ENV=development
```

### 3. Seed Database (Optional)
Populate initial default Admin account (`admin@cashambhu.com` / `Admin@123456`) and sample services/articles:
```bash
npm run seed
```

### 4. Start Development Server
```bash
npm run start:dev
```

### 5. Build for Production
```bash
npm run build
npm run start:prod
```
