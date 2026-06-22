import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const DeliveryScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Delivery Orders</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c6312ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
});
