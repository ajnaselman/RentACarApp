import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function Confirmation() {
  const router = useRouter();
  const { name, fullName, pickup, returnDate } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✅ Rezervacija potvrđena!</Text>
      <Text style={styles.text}>Hvala, {fullName}!</Text>
      <Text style={styles.text}>Vozilo: {name}</Text>
      <Text style={styles.text}>Preuzimanje: {pickup}</Text>
      <Text style={styles.text}>Vraćanje: {returnDate}</Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/')}>
        <Text style={styles.buttonText}>Nazad na početnu</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, color: '#28a745' },
  text: { fontSize: 18, marginBottom: 5 },
  button: { backgroundColor: '#1E90FF', padding: 15, borderRadius: 10, marginTop: 20, width: '80%' },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 18, fontWeight: 'bold' }
});
