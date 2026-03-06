# Admin Panel Setup

## Database migration (required for inventory & categories)

The admin panel uses **inventory** (stock, low-stock threshold) and **categories**. Apply the schema changes:

```bash
npx prisma migrate dev --name add_inventory_and_categories
```

Then regenerate the Prisma client if needed:

```bash
npx prisma generate
```

This adds to the database:

- **Product**: `originalPrice`, `categoryId`, `stockQuantity`, `lowStockThreshold`
- **Category**: new table `Category` with `id`, `name`, `slug`, `description`, `createdAt`, `updatedAt`

## Admin routes

- **Dashboard** `/admin` – stats (products, orders, low stock), recent orders
- **Products** `/admin/products` – list with image, category, price, stock, inline stock edit, edit/delete
- **Categories** `/admin/categories` – list, add, edit, delete categories
- **Orders** `/admin/orders` – list all orders, update status (pending → processing → shipped → delivered / cancelled)

## APIs

- `GET /api/admin/stats` – dashboard counts and recent orders (auth required)
- `GET /api/admin/orders` – all orders (auth required)
- `PATCH /api/admin/orders/[id]` – update order status (auth required)
- `GET /api/categories` – list categories
- `POST /api/categories` – create category (auth required)
- `GET/PUT/DELETE /api/categories/[id]` – get/update/delete category (auth required for PUT/DELETE)

Products API already supports `stockQuantity`, `lowStockThreshold`, `originalPrice`, `categoryId` in create/update.
