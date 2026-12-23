# ShopEase – React Native Shopping App

ShopEase is a simple mobile shopping application built using React Native and Expo. It allows users to browse products, search and filter by category, view product details, and manage items in a shopping cart.

The application fetches product data from Fake Store API and stores cart information locally so that cart items remain available after restarting the app.

## Features

- **Product Listing:** Fetch and display products from a REST API.
- **Search Products:** Search for products by name.
- **Category Filtering:** Filter products by category.
- **Product Details:** View individual product information.
- **Shopping Cart:** Add products, update quantities, and remove items.
- **Cart Total:** Automatically calculate the total price.
- **Local Storage:** Persist cart data using AsyncStorage.
- **Pull to Refresh:** Refresh the product list.
- **Loading and Error Handling:** Display loading indicators and provide retry functionality.
- **Demo Checkout:** Simulate the checkout process and clear the cart.

## Technologies Used

- React Native
- Expo
- JavaScript
- React Navigation
- React Hooks (`useState`, `useEffect`)
- Fake Store API
- AsyncStorage
- REST API

## API Used

Product data is fetched from:

[https://fakestoreapi.com/products](https://fakestoreapi.com/products)

## Project Structure

```text
ShopEase/
│
├── components/
│   └── ProductCard.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── ProductDetailsScreen.js
│   └── CartScreen.js
│
├── assets/
│
├── App.js
├── package.json
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/aryawaghmare27/ShopEase.git
```

2. Navigate to the project folder:

```bash
cd ShopEase
```

3. Install dependencies:

```bash
npm install
```

4. Start the Expo development server:

```bash
npx expo start
```

5. Scan the QR code using Expo Go on your mobile device.

## Learning Outcomes

While developing this project, I practised:

- Building reusable components in React Native.
- Managing application state using React Hooks.
- Fetching and displaying data from REST APIs.
- Implementing navigation between screens.
- Passing data and functions through props.
- Managing asynchronous operations using `async/await`.
- Persisting application data using AsyncStorage.
- Implementing search, filtering, and cart functionality.

## Note

This is a learning project. The checkout process is simulated and does not involve real payments or order processing.

---

**Developed by Arya Waghmare**

GitHub: [aryawaghmare27
