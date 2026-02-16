# Kora Noir - Luxury Streetwear E-commerce

A modern luxury streetwear e-commerce platform with a dark, premium aesthetic. Built for the ambitious and exclusive.

## Features

### Customer-Facing Website
- **Landing Page**: Hero section with "Style Meets Ambition" branding
- **Product Showcase**: Premium hoodie collection with KES pricing
- **Product Pages**: Detailed views with size selectors and ordering
- **M-Pesa Integration**: Payment instructions and screenshot upload
- **Order Confirmation**: Automatic delivery timeline display

### Admin Dashboard
- **Secure Authentication**: Admin login system
- **Product Management**: Add, edit, enable/disable products
- **Order Management**: View orders, update status, CSV export
- **Soft Delete**: Remove products without permanent deletion

## Tech Stack

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **Multer** for file uploads
- **bcryptjs** for password hashing

### Frontend
- **Next.js** (React framework)
- **Tailwind CSS** for styling
- **Axios** for API calls
- **Responsive design** with mobile optimization

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running
- Git for cloning

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend/luxury-brand-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create uploads directory:
```bash
mkdir uploads
mkdir uploads/payments
```

4. Seed the database with sample products:
```bash
node seeders/seedProducts.js
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:4000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd luxury-brand-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Default Admin Credentials

- **Username**: admin
- **Password**: admin123

## API Endpoints

### Products
- `GET /api/products` - Get all active products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `PATCH /api/products/:id/toggle` - Toggle product status (admin only)
- `DELETE /api/products/:id` - Soft delete product (admin only)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders (admin only)
- `PATCH /api/orders/:id/status` - Update order status (admin only)
- `GET /api/orders/download/csv` - Download orders as CSV (admin only)

### Admin
- `POST /api/admin/login` - Admin login
- `POST /api/admin/create-default` - Create default admin

## File Structure

```
kora/
├── backend/
│   └── luxury-brand-backend/
│       ├── controllers/
│       ├── models/
│       ├── routes/
│       ├── middleware/
│       ├── config/
│       ├── seeders/
│       └── uploads/
├── luxury-brand-frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── styles/
│   └── public/
└── README.md
```

## Environment Variables

### Backend (.env)
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/kora-noir
JWT_SECRET=kora-noir-secret-key-2024
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Design Features

- **Dark Theme**: Black, charcoal, and deep grey color palette
- **Premium Typography**: Luxury fonts with elegant spacing
- **Minimal Layout**: Clean, uncluttered design
- **Mobile Responsive**: Optimized for all devices
- **Smooth Animations**: Subtle hover effects and transitions

## Payment Flow

1. Customer selects product and size
2. Enters personal details
3. Follows M-Pesa payment instructions
4. Uploads payment confirmation screenshot
5. Receives order confirmation with delivery timeline

## Order Management

- **Pending**: Initial order status
- **Confirmed**: Payment verified
- **Delivered**: Order completed

## Deployment Notes

- Ensure MongoDB is properly configured for production
- Update JWT_SECRET for production security
- Configure file upload storage for production
- Set up proper CORS origins for production domains

## Support

For any issues or questions, please refer to the code documentation or contact the development team.

---

**Kora Noir - Where Style Meets Ambition**
