import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

type CarProps = {
  car: {
    id: string;
    name: string;
    price: number;
    image: string;
    description: string;
  };
  onPress: () => void;
};

export default function CarCard({ car, onPress }: CarProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image source={{ uri: car.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{car.name}</Text>
        <Text style={styles.price}>{car.price}€ / dan</Text>
        <Text style={styles.details}>Klikni za detalje</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 15,
    marginHorizontal: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  image: {
    width: '100%',
    height: 200,
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 16,
    color: '#1E90FF',
    marginVertical: 5,
  },
  details: {
    fontSize: 14,
    color: '#666',
  },
});




