# E-commerce Backend API

A scalable and secure backend system for an eCommerce platform built using MongoDB, Node.js and Express.js.  
The project provides RESTful APIs for handling authentication, product, order, and user operations

---

## Features

- User Authentication & Authorization
- JWT Security System
- Product Management APIs
- RESTful API Architecture
- MongoDB Database Integration
- Error Handling Middleware
- Password Hashing & Security
- Role-Based Access Control
- Input Validation
- Image Upload Handling with Cloudinary

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt.js
- dotenv
- Postman

---

## API Modules

### Authentication
- Register User
- Login User
- Reset password
- Confirm Email by OTP 
- Protected Routes

### Products
- Create Product
- Update Product
- Soft Delete Products for Future Retrieval
- Get All Products

---

## Advanced Features

### Filtering System
- Filter products by categories
- Filter by price range
- Dynamic query filtering

### Sorting System
- Sort by price
- Sort by newest entries
- Sort by specific fields

### Search Functionality
- Search products by name and keywords

### Pagination
- Efficient pagination for handling large product data
  
---

## Project Structure

```bash
src/
│
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── utils/
├── validations/
├── views/
├── app.js
└── server.js
```

---

## Installation

```bash
git clone <repository-link>

cd e-commerce-backend

npm install
```

---

## Environment Variables

Create a `.env` file and add:

```env
PORT =
DATABASE_URL =

SALT_ROUNDS =

ADMIN_USER =
ADMIN_PASS =
SECRET_KEY =

CLOUD_NAME =
API_KEY =
SECRET_KEY_CLOUD =
```

---

## Running the Server

```bash
npm run dev
```

---

## API Reference

API endpoints and testing collection are available on Postman.

### Postman Collection
[Open Collection](https://ebtehalneseem-95976.postman.co/workspace/Ebtehal-Mohamed's-Workspace~a2404c6c-a36a-4322-8555-b7b8d67829e3/collection/54232499-1b595197-2f6d-4eb7-b59c-dc9f2597b14d?action=share&source=copy-link&creator=54232499)

---

## Future Improvements

- Shopping Cart Operations
- Payment Gateway Integration
- Admin Dashboard APIs
- Product Reviews & Ratings
- Email Notifications

---

## Author

[@EbtehalNeseem](https://www.github.com/EbtehalNeseem)

Electronics & Communication Engineer | MEAN Stack Developer
