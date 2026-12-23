
import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ProductCard({
  product,
  onPress,
  onAddToCart,
}) {
  return (
    <View style={styles.card}>

      {/* PRODUCT IMAGE */}
      <TouchableOpacity onPress={onPress}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="contain"
        />
      </TouchableOpacity>

      {/* PRODUCT NAME */}
      <Text style={styles.name} numberOfLines={2}>
        {product.title}
      </Text>

      {/* PRODUCT PRICE */}
      <Text style={styles.price}>
        ₹{product.price}
      </Text>

      {/* VIEW DETAILS */}
      <TouchableOpacity
        style={styles.detailsButton}
        onPress={onPress}
      >
        <Text style={styles.detailsText}>
          View Details
        </Text>
      </TouchableOpacity>

      {/* ADD TO CART */}
      <TouchableOpacity
        style={styles.cartButton}
        onPress={onAddToCart}
      >
        <Text style={styles.cartText}>
          Add to Cart
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 10,
    borderRadius: 14,
    marginBottom: 15,
  },

  image: {
    width: '100%',
    height: 125,
  },

  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222',
    marginTop: 10,
    minHeight: 38,
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 5,
  },

  detailsButton: {
    backgroundColor: '#EAEAEA',
    padding: 9,
    borderRadius: 8,
    marginTop: 10,
  },

  detailsText: {
    color: '#222',
    textAlign: 'center',
    fontWeight: '600',
  },

  cartButton: {
    backgroundColor: '#222',
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
  },

  cartText: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: '600',
  },
});
