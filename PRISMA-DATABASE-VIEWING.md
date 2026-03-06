# Prisma Database Viewing Guide

## Option 1: Prisma Studio (Local GUI) - RECOMMENDED

Prisma Studio is a visual database browser that runs locally and connects to your database.

### Start Prisma Studio:
```bash
cd ecommerce-app
npm run db:studio
```

This will open Prisma Studio at **http://localhost:5555** where you can:
- ✅ View all tables (User, Account, Session, Product, Order, Cart, etc.)
- ✅ Browse and filter data
- ✅ Edit records directly
- ✅ Add/delete records
- ✅ See relationships between tables
- ✅ Search and sort data

**Note:** Prisma Studio uses your `DATABASE_URL` from `.env` to connect directly to your PostgreSQL database.

---

## Option 2: Prisma Console (Online) - View via Prisma Website

Since you're using **Prisma Accelerate**, you can view your database through Prisma's web console:

### Steps:
1. **Go to Prisma Console:**
   - Visit: https://console.prisma.io/
   - Sign in with your Prisma account

2. **Navigate to your project:**
   - Find your project (the one with tenant ID: `b75c23cc6352f12cf07c361e74ff50a418fc9bc627381c9a093b24995f5743eb`)
   - Click on it

3. **View Database:**
   - In the project dashboard, you'll see options to:
     - View database connection details
     - See query logs
     - Monitor performance
     - View schema

4. **Query Data:**
   - Use the Data Explorer or Query tab (if available)
   - Or use the API to query data

**Note:** Prisma Console may not have a full SQL browser like Prisma Studio, but it's great for monitoring and viewing connection details.

---

## Option 3: Direct PostgreSQL Client

You can also connect directly to your PostgreSQL database using any PostgreSQL client:

### Connection Details:
```
Host: db.prisma.io
Port: 5432
Database: postgres
Username: b75c23cc6352f12cf07c361e74ff50a418fc9bc627381c9a093b24995f5743eb
Password: sk_PV9GXYkf7kVE2lfhpkklz
SSL: Required
```

### Recommended Tools:
- **pgAdmin** (Desktop GUI)
- **DBeaver** (Cross-platform)
- **TablePlus** (Mac/Windows)
- **psql** (Command line)
- **Postico** (Mac)

---

## Quick Commands

### View Database Schema:
```bash
cd ecommerce-app
npx prisma db pull  # Pull schema from DB to see current state
```

### Generate Prisma Client:
```bash
cd ecommerce-app
npx prisma generate
```

### Run Migrations:
```bash
cd ecommerce-app
npx prisma migrate dev --name init
```

### Push Schema (no migrations):
```bash
cd ecommerce-app
npx prisma db push
```

---

## Troubleshooting

### If Prisma Studio can't connect:
1. Check `.env` file has `DATABASE_URL` set
2. Verify database credentials are correct
3. Ensure database is accessible (not blocked by firewall)

### If Prisma Console doesn't show data:
- Prisma Console is mainly for monitoring Accelerate connections
- Use **Prisma Studio** for full database browsing

---

**Best Option:** Use **Prisma Studio** (`npm run db:studio`) for the best database viewing experience! 🎉
