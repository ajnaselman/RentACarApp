import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function CarDetails() {
  const { name, price, image, description } = useLocalSearchParams();

  return (
    <ScrollView style={styles.container}>
      {/* Slika auta */}
      <Image source={{ uri: image as string }} style={styles.image} />

      {/* Detalji */}
      <View style={styles.details}>
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.price}>{price}€ / dan</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      {/* Dugme za rezervaciju */}
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={() => alert(`✅ Uspješno ste rezervirali: ${name}`)}
      >
        <Text style={styles.buttonText}>Rezerviraj sada</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8f9fa' 
  },
  image: { 
    width: '100%', 
    height: 280, 
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  details: { 
    padding: 20, 
    backgroundColor: '#fff', 
    marginHorizontal: 15, 
    marginTop: -20,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 }
  },
  title: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    marginBottom: 5, 
    color: '#222' 
  },
  price: { 
    fontSize: 20, 
    color: '#1E90FF', 
    marginBottom: 12, 
    fontWeight: '600' 
  },
  description: { 
    fontSize: 16, 
    lineHeight: 22, 
    color: '#555',
  },
  button: { 
    marginHorizontal: 30,
    marginVertical: 25, 
    backgroundColor: '#0B3D91',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  buttonText: { 
    color: '#fff', 
    fontSize: 18, 
    fontWeight: 'bold', 
    letterSpacing: 1 
  },
});




