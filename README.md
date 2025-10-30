# 🛍️ Vibe Commerce - Mock E-Commerce Application

A full-stack e-commerce mock application built with React frontend and Node.js/Express backend, featuring product browsing, shopping cart, and checkout functionality.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-green)
![React](https://img.shields.io/badge/react-19.2.0-blue)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Setup Instructions](#-setup-instructions)
- [API Documentation](#-api-documentation)
- [Demo Video](#-demo-video)
- [Screenshots](#-screenshots)
- [Features Implemented](#-features-implemented)

---

## ✨ Features

- 🛒 **Product Catalog**: Browse products from Fake Store API
- 🛍️ **Shopping Cart**: Add/remove items, update quantities
- 💳 **Checkout Process**: Complete purchase with user information
- 💾 **Data Persistence**: User cart and data saved in JSON database
- 🔄 **Error Handling**: Comprehensive error handling throughout the app
- 🎨 **Modern UI**: Clean and responsive user interface
- ⚡ **Fast Loading**: Optimized API calls with timeout handling

---

## 🛠 Tech Stack

### Frontend
- **React** 19.2.0 - UI library
- **React Router DOM** 7.9.4 - Navigation
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express** 5.1.0 - Web framework
- **Axios** 1.6.0 - HTTP client for Fake Store API
- **CORS** 2.8.5 - Cross-origin resource sharing

### External APIs
- **Fake Store API** - Product data source (https://fakestoreapi.com)

### Data Storage
- **JSON File System** - User data and cart persistence

---

## 📁 Project Structure

```
Mock Cart Assignment/
│
├── backend/
│   ├── data/
│   │   ├── products.js        # Legacy product data (unused)
│   │   └── users.json          # User database (cart persistence)
│   ├── utils/
│   │   └── db.js              # Database utilities
│   ├── public/
│   │   └── images/            # Static product images
│   ├── server.js              # Express server
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js      # Navigation component
│   │   │   └── Navbar.css
│   │   ├── pages/
│   │   │   ├── Products.js    # Product listing page
│   │   │   ├── Cart.js        # Shopping cart page
│   │   │   ├── Checkout.js    # Checkout page
│   │   │   └── *.css          # Page styles
│   │   ├── App.js             # Main app component
│   │   ├── App.css
│   │   ├── index.js           # Entry point
│   │   └── index.css
│   ├── public/
│   └── package.json
│
└── README.md                  # This file

```

---

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)
- **Git** (for cloning the repository)

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd "Mock Cart Assignment"
```

### Step 2: Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

The server will start on `http://localhost:5000`

You should see:
```
✅ Server started on http://localhost:5000
📦 Using Fake Store API: https://fakestoreapi.com/products
💾 User data persistence enabled
```

### Step 3: Frontend Setup

1. Open a **new terminal** and navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

### Step 4: Verify Setup

- Backend health check: Visit `http://localhost:5000/api/health`
- Frontend: Should display the products page automatically

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 1. Health Check
```
GET /api/health
```
**Response:**
```json
{
  "success": true,
  "message": "Server is healthy",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### 2. Get Products
```
GET /api/products
```
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Product Name",
      "price": 10999,
      "image": "https://...",
      "description": "Product description",
      "category": "electronics"
    }
  ]
}
```

#### 3. Get Cart
```
GET /api/cart
```
**Response:**
```json
{
  "success": true,
  "data": {
    "cart": [
      {
        "productId": 1,
        "qty": 2,
        "name": "Product Name",
        "price": 10999,
        "image": "https://..."
      }
    ],
    "total": 21998
  }
}
```

#### 4. Add to Cart
```
POST /api/cart
Content-Type: application/json

{
  "productId": 1,
  "qty": 1
}
```

#### 5. Remove from Cart
```
DELETE /api/cart/:id
```

#### 6. Checkout
```
POST /api/checkout
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "cartItems": [...]
}
```

#### 7. Get User Info
```
GET /api/user
```

---

## 🎬 Demo Video

**Demo Video Link**: [Watch the demo video](https://www.loom.com/share/2aa443bca91043c68b16645f387bbcb2)

### Video Script (1-2 minutes):

1. **Introduction (0:00 - 0:10)**
   - Show the application running
   - Brief overview: "This is Vibe Commerce - a mock e-commerce app"

2. **Products Page (0:10 - 0:30)**
   - Show product listing from Fake Store API
   - Demonstrate browsing products
   - Click "Add to Cart" on a few products

3. **Shopping Cart (0:30 - 0:50)**
   - Navigate to cart
   - Show cart items
   - Demonstrate:
     - Quantity increase/decrease
     - Remove item functionality
     - Total calculation

4. **Checkout (0:50 - 1:10)**
   - Proceed to checkout
   - Fill in name and email
   - Complete checkout
   - Show receipt with order ID

5. **Key Features Highlight (1:10 - 1:30)**
   - Show error handling (if server is down)
   - Show data persistence (refresh and cart remains)
   - Show API integration (Fake Store API)

6. **Wrap Up (1:30 - 2:00)**
   - Quick summary of features
   - Tech stack mention
   - Thank you

### How to Record:

1. **Using Loom**:
   - Go to https://loom.com
   - Install browser extension
   - Click record and select "Desktop + Camera" or "Desktop Only"
   - Record your screen while demonstrating the app
   - Save and get the shareable link

2. **Using OBS + YouTube**:
   - Use OBS Studio to record screen
   - Upload to YouTube as unlisted
   - Share the link

---

## 📸 Screenshots

### Products Page
![Products Page](screenshots/products.png)
*Browse products from Fake Store API*

### Shopping Cart
![Shopping Cart](screenshots/cart.png)
*Manage items in cart with quantity controls*

### Checkout
![Checkout](screenshots/checkout.png)
*Complete purchase with user information*

### Order Receipt
![Order Receipt](screenshots/recipt.png)
*Order receipt after successful checkout*

---

## ✅ Features Implemented

### Core Features
- ✅ Product listing from Fake Store API
- ✅ Add to cart functionality
- ✅ Remove from cart
- ✅ Update quantities
- ✅ Checkout process
- ✅ Order receipt generation

### Advanced Features
- ✅ **Database Persistence**: Cart data saved in JSON file
- ✅ **Error Handling**: Comprehensive error handling with user-friendly messages
- ✅ **Fake Store API Integration**: Real-time product data
- ✅ **User Data Management**: Mock user system with cart persistence
- ✅ **Response Timeout**: 10-second timeout for API calls
- ✅ **Loading States**: User feedback during API calls

### Technical Features
- ✅ RESTful API design
- ✅ CORS enabled for frontend-backend communication
- ✅ JSON-based data persistence
- ✅ Error boundaries and fallbacks
- ✅ Responsive design
- ✅ Clean code architecture

---

## 🐛 Troubleshooting

### Backend not starting
- Check if port 5000 is already in use
- Verify Node.js version: `node --version` (should be 14+)
- Run `npm install` in backend directory

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check console for CORS errors
- Verify both servers are running

### Products not loading
- Check internet connection (needed for Fake Store API)
- Verify backend is running and accessible
- Check browser console for errors

### Cart not persisting
- Ensure `backend/data/users.json` exists
- Check file permissions
- Verify backend has write access

---

## 👨‍💻 Development

### Adding New Features

1. **Backend**: Add routes in `backend/server.js`
2. **Frontend**: Create components in `frontend/src/pages/`
3. **Styling**: Update corresponding CSS files

### Testing

```bash
# Test backend
cd backend
node server.js

# Test frontend
cd frontend
npm start
```

---

## 📝 License

This project is created for educational/demonstration purposes.

---

## 👤 Author

**Your Name**
- GitHub: [Your GitHub](https://github.com/yourusername)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- [Fake Store API](https://fakestoreapi.com) for product data
- React and Express communities for excellent documentation

---

## 📞 Support

For issues or questions:
1. Open an issue on GitHub
2. Check the troubleshooting section
3. Review API documentation

---

**Made with ❤️ for Mock Cart Assignment**

