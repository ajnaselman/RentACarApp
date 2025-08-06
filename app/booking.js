import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function Booking() {
  const router = useRouter();
  const { name, price } = useLocalSearchParams();

  const [fullName, setFullName] = useState('');
  const [pickup, setPickup] = useState('');
  const [returnDate, setReturnDate] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Rezervacija: {name}</Text>
      <Text style={styles.price}>Cijena: {price}€ / dan</Text>

      <TextInput style={styles.input} placeholder="Vaše ime" value={fullName} onChangeText={setFullName} />
      <TextInput style={styles.input} placeholder="Datum preuzimanja (YYYY-MM-DD)" value={pickup} onChangeText={setPickup} />
      <TextInput style={styles.input} placeholder="Datum vraćanja (YYYY-MM-DD)" value={returnDate} onChangeText={setReturnDate} />

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => router.push({ pathname: '/confirmation', params: { name, fullName, pickup, returnDate } })}
      >
        <Text style={styles.buttonText}>Potvrdi rezervaciju</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 5 },
  price: { fontSize: 18, color: '#1E90FF', marginBottom: 15 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 15, fontSize: 16 },
  button: { backgroundColor: '#28a745', padding: 15, borderRadius: 10 },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 18, fontWeight: 'bold' }
});
