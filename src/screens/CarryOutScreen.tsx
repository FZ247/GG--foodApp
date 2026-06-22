import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export const CarryOutScreen = () => {
  return (
 <View style={styles.container}>
  <View style={styles.whiteBox}>
    <Text style={styles.header}>Order for Pickup</Text>
    <Text style={styles.description}>
      Place your order and pick it up at our location.
    </Text>

    <Text style={styles.sectionTitle}>Restaurant Location</Text>
    <Text style={styles.description}>6806 Long Point Rd ste i</Text>
    <Text style={styles.description}>Houston, Texas, 77055</Text>

    <Text style={styles.sectionTitle}>Pickup Hours</Text>
    <Text style={styles.description}>Mon-Thu: 11:00 AM - 9:00 PM</Text>
    <Text style={styles.description}>Fri-Sat: 11:00 AM - 10:00 PM</Text>
    <Text style={styles.description}>Sunday: 12:00 PM - 8:00 PM</Text>
  </View> 
  <TouchableOpacity style={styles.button} onPress={() => console.log("Order button pressed!")}>
      <Text style={styles.buttonText}>Start Carry-Out Order</Text>
    </TouchableOpacity>
  </View>
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
    backgroundColor: "#0c6312ff", // light grey behind the white box
  },
  whiteBox: {
    backgroundColor: "#ffffff",   // white background
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,  
    marginTop: -100,            // Android shadow
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ff8c00",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: "#333",
    marginBottom: 4,
  },
  button: {
  backgroundColor: "#ff8c00",
  paddingVertical: 14,
  borderRadius: 8,
  alignItems: "center",
  marginTop: 16,
},
buttonText: {
  color: "#fff",
  fontSize: 16,
  fontWeight: "bold",
},
});
