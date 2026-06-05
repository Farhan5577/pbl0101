# 📝 SocialBoard — Mini Social Platform

A full-stack web application with role-based authentication and real-time post feed, built with **Next.js**, **TypeScript**, **Prisma**, and **Tailwind CSS**.

## ✨ Features

### 👤 User
- Register & Login with secure authentication
- Create text posts visible to all users
- Real-time timestamp on every post

### 🛡️ Admin
- Login to dedicated admin dashboard
- View all user posts
- Manage user accounts (view & delete)

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, TypeScript, Tailwind CSS |
| Backend | Next.js API Routes |
| Database ORM | Prisma |
| Auth | NextAuth.js |
| Database | PostgreSQL |

## 📸 Screenshots

> *(Add screenshots here — login page, user feed, admin dashboard)*

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database

### Installation

```bash
# Clone the repository
git clone https://github.com/Farhan5577/pbl0101.git
cd pbl0101

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Fill in your DATABASE_URL and NEXTAUTH_SECRET in .env

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

```env
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"
```

## 📁 Project Structure

```
pbl0101/
├── app/              # Next.js App Router pages & layouts
├── pages/api/auth/   # NextAuth.js authentication handlers
├── prisma/           # Database schema & migrations
├── src/              # Components & utilities
└── public/           # Static assets
```

## 🔑 Demo Accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@example.com | *(set in seed)* |
| User | user@example.com | *(set in seed)* |

> You can seed the database by running `npx prisma db seed`

## 📚 What I Learned

- Implementing role-based access control (RBAC) with NextAuth.js
- Building real-time UI updates with Next.js
- Database modeling and relations with Prisma ORM
- Full-stack TypeScript development

## 📄 License

MIT
