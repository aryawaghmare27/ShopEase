import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import ProductDetailsScreen from './screens/ProductDetailsScreen';
import CartScreen from './screens/CartScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cart, setCart] = useState([]);
  const [cartLoaded, setCartLoaded] = useState(false);

  // Fetch products from REST API
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch('https://fakestoreapi.com/products');

      if (!response.ok) {
        throw new Error('Unable to fetch products.');
      }

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);
  useEffect(() => {
  const loadCart = async () => {
    try {
      const savedCart = await AsyncStorage.getItem('shoppingCart');

      if (savedCart !== null) {
        setCart(JSON.parse(savedCart));
      }
    } catch (error) {
      console.log('Error loading cart:', error);
    } finally {
      setCartLoaded(true);
    }
  };

  loadCart();
}, []);
  useEffect(() => {
  if (cartLoaded) {
    AsyncStorage.setItem('shoppingCart', JSON.stringify(cart))
      .catch((error) => console.log('Error saving cart:', error));
  }
}, [cart, cartLoaded]);
  // Add product to cart
  const addToCart = (product) => {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });

    Alert.alert('Added to Cart', `${product.title} added successfully.`);
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product
  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };
  const clearCart = () => {
  setCart([]);
};

  // Total number of products in cart
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        <Stack.Screen name="Home">
          {(props) => (
            <HomeScreen
              {...props}
              products={products}
              loading={loading}
              error={error}
              onRetry={fetchProducts}
              onAddToCart={addToCart}
              cartCount={cartCount}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="ProductDetails">
          {(props) => (
            <ProductDetailsScreen
              {...props}
              onAddToCart={addToCart}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Cart">
          {(props) => (
            <CartScreen
              {...props}
              cart={cart}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
              onRemove={removeFromCart}
              onCheckout={clearCart}
            />
          )}
        </Stack.Screen>

      </Stack.Navigator>
    </NavigationContainer>
  );
}
