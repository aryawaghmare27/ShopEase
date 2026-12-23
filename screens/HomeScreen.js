
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import ProductCard from '../components/ProductCard';

export default function HomeScreen({
  navigation,
  products,
  loading,
  error,
  onRetry,
  onAddToCart,
  cartCount,
}) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const filteredProducts = products.filter((product) => {
  const matchesSearch = product.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === 'All' ||
    product.category === selectedCategory;

  return matchesSearch && matchesCategory;
});

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>ShopEase</Text>
          <Text style={styles.subtitle}>Find your everyday essentials</Text>
        </View>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => navigation.navigate('Cart')}
        >
          <Text style={styles.cartText}>Cart ({cartCount})</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search products..."
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.heading}>Explore Products</Text>
    <View style={styles.categoryWrapper}>
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.categoryList}
  >
    {['All', ...new Set(products.map((item) => item.category))].map(
      (category) => (
        <TouchableOpacity
          key={category}
          style={[
            styles.categoryButton,
            selectedCategory === category && styles.selectedCategory,
          ]}
          onPress={() => setSelectedCategory(category)}
        >
          <Text
            style={[
              styles.categoryText,
              selectedCategory === category && styles.selectedCategoryText,
            ]}
          >
            {category}
          </Text>
        </TouchableOpacity>
      )
    )}
  </ScrollView>
</View>
      {loading ? (
        <ActivityIndicator size="large" color="#222" />
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      ) : filteredProducts.length === 0 ? (
        <Text style={styles.emptyText}>No products found.</Text>
      ) : (
        <FlatList
  data={filteredProducts}
  keyExtractor={(item) => item.id.toString()}
  numColumns={2}
  showsVerticalScrollIndicator={false}
  columnWrapperStyle={styles.productGrid}
  refreshing={loading}
  onRefresh={onRetry}
  renderItem={({ item }) => (
    <ProductCard
      product={item}
      onPress={() =>
        navigation.navigate('ProductDetails', { product: item })
      }
      onAddToCart={() => onAddToCart(item)}
    />
  )}
  ListEmptyComponent={
    <Text style={styles.emptyText}>No products found.</Text>
  }
/>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 16,
    paddingTop: 45,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222',
  },
  subtitle: {
    color: '#777',
    marginTop: 3,
  },
  cartButton: {
    backgroundColor: '#222',
    padding: 12,
    borderRadius: 10,
  },
  cartText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  searchInput: {
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 10,
    marginBottom: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#222',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  center: {
    alignItems: 'center',
    marginTop: 30,
  },
  error: {
    color: 'red',
    marginBottom: 12,
  },
  retryButton: {
    backgroundColor: '#222',
    padding: 12,
    borderRadius: 8,
  },
  retryText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: '#777',
    marginTop: 30,
  },
  categoryWrapper: {
  height: 55,
  marginBottom: 15,
},

categoryList: {
  alignItems: 'center',
  paddingVertical: 5,
},

categoryButton: {
  backgroundColor: '#EAEAEA',
  paddingHorizontal: 16,
  height: 40,
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 20,
  marginRight: 10,
},

categoryText: {
  color: '#333',
  fontSize: 13,
  fontWeight: '600',
  textTransform: 'capitalize',
  includeFontPadding: true,
},

selectedCategory: {
  backgroundColor: '#222',
},

selectedCategoryText: {
  color: '#FFF',
},
});
