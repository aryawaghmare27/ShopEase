
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

export default function CartScreen({
  navigation,
  cart,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const handleCheckout = () => {
  Alert.alert(
    'Order Placed!',
    `Your demo order of ₹${total.toFixed(2)} has been placed successfully.`,
    [
      {
        text: 'Continue Shopping',
        onPress: () => {
          onCheckout();
          navigation.navigate('Home');
        },
      },
    ]
  );
};
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>My Cart</Text>
      </View>

      {cart.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your cart is empty.</Text>
          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.shopButtonText}>Continue Shopping</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <ScrollView>
            {cart.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.image}
                  resizeMode="contain"
                />

                <View style={styles.details}>
                  <Text style={styles.productName} numberOfLines={2}>
                    {item.title}
                  </Text>

                  <Text style={styles.price}>₹{item.price}</Text>

                  <View style={styles.quantityRow}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => onDecrease(item.id)}
                    >
                      <Text style={styles.quantityText}>−</Text>
                    </TouchableOpacity>

                    <Text style={styles.quantity}>{item.quantity}</Text>

                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => onIncrease(item.id)}
                    >
                      <Text style={styles.quantityText}>+</Text>
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity onPress={() => onRemove(item.id)}>
                    <Text style={styles.removeText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={styles.footer}>
            <Text style={styles.total}>Total: ₹{total.toFixed(2)}</Text>

            <TouchableOpacity style={styles.checkoutButton}
            onPress={handleCheckout}>
              <Text style={styles.checkoutText}>Proceed to Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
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
    alignItems: 'center',
    marginBottom: 20,
  },
  backText: {
    fontSize: 16,
    color: '#222',
    marginRight: 20,
  },
  heading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#222',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 17,
    color: '#777',
    marginBottom: 20,
  },
  shopButton: {
    backgroundColor: '#222',
    padding: 13,
    borderRadius: 8,
  },
  shopButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  image: {
    width: 95,
    height: 110,
  },
  details: {
    flex: 1,
    marginLeft: 12,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 6,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 8,
  },
  quantityButton: {
    backgroundColor: '#EAEAEA',
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },
  quantityText: {
    fontSize: 20,
    color: '#222',
  },
  quantity: {
    marginHorizontal: 15,
    fontWeight: 'bold',
  },
  removeText: {
    color: '#C0392B',
    fontWeight: '600',
    marginTop: 3,
  },
  footer: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginTop: 12,
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 14,
  },
  checkoutButton: {
    backgroundColor: '#222',
    padding: 15,
    borderRadius: 9,
  },
  checkoutText: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
