import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function MenuScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Appetizers */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Appetizers</Text>

        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>Akra</Text>
            <Text style={styles.menuPrice}>$10</Text>
          </View>
          <Text style={styles.menuDesc}>
            Fried malanga with Haitian epis and scotch bonnet peppers. Served with
            pikliz.
          </Text>
        </View> 

        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>Conch Concoction</Text>
            <Text style={styles.menuPrice}>$15 / $22</Text>
          </View>
          <Text style={styles.menuDesc}>
            Bahamian fried conch or conch fritter in a seasoned batter with
            onions and peppers.
          </Text>
        </View>

        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>Empanadas</Text>
            <Text style={styles.menuPrice}>$8</Text>
          </View>
          <Text style={styles.menuDesc}>
            Choice of beef, chicken, or griot empanada. Comes with salad and
            pikliz.
          </Text>
        </View>

        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>Kibby</Text>
            <Text style={styles.menuPrice}>$10</Text>
          </View>
          <Text style={styles.menuDesc}>3 beef or chicken Haitian kibby.</Text>
        </View>

        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>Plantain Bowl with Griot</Text>
            <Text style={styles.menuPrice}>$8</Text>
          </View>
          <Text style={styles.menuDesc}>
            Fried plantain boat with griot as captain, pikliz as passenger.
          </Text>
        </View>
      </View>
      {/* Dinner Platos */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Dinner Platos</Text>
      
      <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>Legume</Text>
            <Text style={styles.menuPrice}>$17</Text>
          </View>
          <Text style={styles.menuDesc}>
            A Haitian favorite, mix vegetables with eggplant, cabbage, carrots, and beef.
          </Text>
        </View> 
        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>1/4 Chicken</Text>
            <Text style={styles.menuPrice}>$10</Text>
          </View>
          <Text style={styles.menuDesc}>
            Rotisserie chicken 1/4 chicken dark or white meat.
          </Text>
        </View>
        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>1/2 Chicken</Text>
            <Text style={styles.menuPrice}>$15</Text>
          </View>
          <Text style={styles.menuDesc}>
            Rotisserie Chicken 1/2 chicken dark or white meat.
          </Text>
        </View>
        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>Stew Chicken</Text>
            <Text style={styles.menuPrice}>$15</Text>
          </View>
          <Text style={styles.menuDesc}>
            Haitian stewed chicken.
          </Text>
        </View>
        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>Fried Chicken</Text>
            <Text style={styles.menuPrice}>$15</Text>
          </View>
          <Text style={styles.menuDesc}>
            24 hour marinated with soul and fried till our ancestors said stop.
          </Text>
        </View>
        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>Fried rice</Text>
            <Text style={styles.menuPrice}>$13</Text>
          </View>
          <Text style={styles.menuDesc}>
            Caribbean fried rice eggs & veggies.
          </Text>
        </View>
        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>Griot</Text>
            <Text style={styles.menuPrice}>$22</Text>
          </View>
          <Text style={styles.menuDesc}>
            Haiti's top hitter seasoned fried pork (carne frita contostones).
          </Text>
        </View> 
        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>Stew Turkey</Text>
            <Text style={styles.menuPrice}>$16</Text>
          </View>
          <Text style={styles.menuDesc}>
            Marinated turkey in a flavor packed sauce.
          </Text>
        </View>
        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>Kabrit in sauce</Text>
            <Text style={styles.menuPrice}>$24</Text>
          </View>
          <Text style={styles.menuDesc}>
            Well marinated goat in a flavorful gravy with sliced onions & sweet bell peppers.
          </Text>
        </View>
        <View style={styles.menuItem}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuName}>Beef Tasso</Text>
            <Text style={styles.menuPrice}>$16</Text>
          </View>
          <Text style={styles.menuDesc}>
            Fried marinated beef chunks.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: 16,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#d50101ff",
  },
  menuItem: {
    marginBottom: 20,
  },
  menuHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  menuName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#ff8c00",
  },
  menuPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#ff8c00",
  },
  menuDesc: {
    fontSize: 14,
    color: "#0a0a09ff",
    marginTop: 4,
  },
});
