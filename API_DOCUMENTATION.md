# 📡 API Documentation

## Base URL
```
http://localhost:5000
```

---

## Endpoints

### 1. Health Check

Check if the server is running.

**Endpoint**: `GET /api/health`

**Response**:
```json
{
  "success": true,
  "message": "Server is healthy",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

---

### 2. Get Products

Fetch all products from Fake Store API.

**Endpoint**: `GET /api/products`

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Fjallraven - Foldsack No. 1 Backpack",
      "price": 10999,
      "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
      "description": "Your perfect pack for everyday use...",
      "category": "men's clothing"
    }
  ]
}
```

**Error Responses**:
- `500`: Failed to fetch products
- `503`: Cannot connect to product API
- `504`: Request timeout

---

### 3. Get Cart

Retrieve current user's shopping cart.

**Endpoint**: `GET /api/cart`

**Response**:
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

**Error Responses**:
- `500`: Failed to fetch cart

---

### 4. Add to Cart

Add a product to the cart or update quantity.

**Endpoint**: `POST /api/cart`

**Request Body**:
```json
{
  "productId": 1,
  "qty": 1
}
```

**Response**:
```json
{
  "success": true,
  "message": "Item added to cart",
  "data": {
    "cart": [...],
    "total": 21998
  }
}
```

**Error Responses**:
- `400`: Product ID is required
- `404`: Product not found
- `500`: Failed to add item to cart

---

### 5. Remove from Cart

Remove a product from the cart.

**Endpoint**: `DELETE /api/cart/:id`

**Parameters**:
- `id` (path): Product ID to remove

**Response**:
```json
{
  "success": true,
  "message": "Item removed from cart",
  "data": {
    "cart": [...],
    "total": 10999
  }
}
```

**Error Responses**:
- `400`: Invalid product ID
- `500`: Failed to remove item from cart

---

### 6. Checkout

Process checkout and create order.

**Endpoint**: `POST /api/checkout`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "cartItems": [
    {
      "productId": 1,
      "qty": 2,
      "name": "Product Name",
      "price": 10999,
      "image": "https://..."
    }
  ]
}
```

**Response**:
```json
{
  "success": true,
  "message": "Checkout successful",
  "data": {
    "receipt": {
      "total": 21998,
      "timestamp": "2024-01-01T12:00:00.000Z",
      "orderId": "ORD-1704110400000",
      "itemsCount": 2
    }
  }
}
```

**Error Responses**:
- `400`: Cart is empty
- `500`: Failed to process checkout

---

### 7. Get User Info

Get current user information.

**Endpoint**: `GET /api/user`

**Response**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Mock User",
    "email": "mockuser@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses**:
- `500`: Failed to fetch user data

---

### 8. Root Endpoint

Get API information.

**Endpoint**: `GET /`

**Response**:
```json
{
  "success": true,
  "message": "Backend is running...",
  "endpoints": {
    "health": "/api/health",
    "products": "/api/products",
    "cart": "/api/cart",
    "checkout": "/api/checkout",
    "user": "/api/user"
  }
}
```

---

## Error Response Format

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error message here",
  "error": "Detailed error (only in development)"
}
```

---

## Status Codes

- `200`: Success
- `400`: Bad Request (invalid input)
- `404`: Not Found (resource doesn't exist)
- `500`: Internal Server Error
- `502`: Bad Gateway (invalid API response)
- `503`: Service Unavailable (connection error)
- `504`: Gateway Timeout (request timeout)

---

## Rate Limiting

Currently, there are no rate limits. In production, consider implementing rate limiting.

---

## Authentication

Currently, the app uses a mock user system. All requests use the default user (ID: 1).

---

**Last Updated**: January 2024

