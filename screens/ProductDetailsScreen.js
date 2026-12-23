
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function ProductDetailsScreen({ route, navigation, onAddToCart }) {
  const { product } = route.params;

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.category}>{product.category}</Text>

      <Text style={styles.title}>{product.title}</Text>

      <Text style={styles.price}>₹{product.price}</Text>

      <View style={styles.ratingContainer}>
        <Text style={styles.rating}>
          ⭐ {product.rating?.rate || 'N/A'}
        </Text>
        <Text style={styles.reviews}>
          ({product.rating?.count || 0} reviews)
        </Text>
      </View>

      <Text style={styles.descriptionTitle}>Description</Text>

      <Text style={styles.description}>
        {product.description}
      </Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => onAddToCart(product)}
      >
        <Text style={styles.addButtonText}>Add to Cart</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 18,
    paddingTop: 45,
  },
  backButton: {
    marginBottom: 20,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
  imageContainer: {
    height: 260,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F7F7F7',
    borderRadius: 14,
  },
  image: {
    width: '85%',
    height: '85%',
  },
  category: {
    color: '#888',
    textTransform: 'capitalize',
    marginTop: 22,
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 8,
  },
  price: {
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 12,
    color: '#222',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  rating: {
    fontWeight: 'bold',
  },
  reviews: {
    color: '#777',
    marginLeft: 8,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 22,
    marginBottom: 8,
  },
  description: {
    color: '#666',
    lineHeight: 22,
  },
  addButton: {
    backgroundColor: '#222',
    padding: 16,
    borderRadius: 10,
    marginTop: 25,
    marginBottom: 30,
  },
  addButtonText: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
