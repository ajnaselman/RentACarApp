import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function PriceDetails() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const {
    carName,
    carPrice,
    carImage,
    planName,
    planPrice,
  } = params;

  const totalPrice = Number(carPrice) + Number(planPrice);

  const handlePay = () => {
    Alert.alert('Plaćanje', `Plaćanje uspješno za ${carName} sa planom ${planName}!`);
    router.push('/');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Price Details</Text>
      <Image source={{ uri: String(carImage) }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.item}><Text style={styles.bold}>Auto:</Text> {carName}</Text>
        <Text style={styles.item}><Text style={styles.bold}>Cijena auta:</Text> {carPrice}€</Text>
        <Text style={styles.item}><Text style={styles.bold}>Zaštitni plan:</Text> {planName}</Text>
        <Text style={styles.item}><Text style={styles.bold}>Cijena plana:</Text> {planPrice}€</Text>
        <Text style={styles.total}><Text style={styles.bold}>Ukupno:</Text> {totalPrice}€</Text>
      </View>

      <TouchableOpacity style={styles.payButton} onPress={handlePay}>
        <Text style={styles.payButtonText}>Proceed to Pay</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:'#f8f9fa' },
  title: { fontSize:28, fontWeight:'bold', marginBottom:20, color:'#1E90FF', textAlign:'center' },
  image: { width:'100%', height:220, borderRadius:15, marginBottom:20 },
  details: { backgroundColor:'white', padding:15, borderRadius:15, elevation:3 },
  item: { fontSize:18, marginVertical:5, color:'#333' },
  bold: { fontWeight:'bold' },
  total: { fontSize:20, fontWeight:'bold', marginTop:15, color:'#1E90FF' },
  payButton: {
    backgroundColor:'#1E90FF',
    padding:15,
    borderRadius:10,
    marginTop:30,
  },
  payButtonText: {
    color:'white',
    fontSize:18,
    fontWeight:'bold',
    textAlign:'center',
  },
});
