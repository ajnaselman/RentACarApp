import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

const plans = [
  { id: 'premier', name: 'Premier', price: 50, description: 'Full coverage, no deductibles, roadside assistance.' },
  { id: 'standard', name: 'Standard', price: 30, description: 'Partial coverage with reasonable deductibles.' },
  { id: 'minimum', name: 'Minimum', price: 10, description: 'Basic protection, high deductibles.' },
];

export default function ProtectionPlans() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { carId, carName, carPrice, carImage } = params;

  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleProceed = () => {
    if (!selectedPlan) return;
    const plan = plans.find((p) => p.id === selectedPlan);
    router.push({
      pathname: '/price-details',
      params: {
        carId,
        carName,
        carPrice,
        carImage,
        planId: plan?.id,
        planName: plan?.name,
        planPrice: plan?.price,
      },
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Choose from a range of protection plans</Text>

      {plans.map((plan) => (
        <TouchableOpacity
          key={plan.id}
          style={[
            styles.planCard,
            selectedPlan === plan.id ? styles.selectedPlan : null,
          ]}
          onPress={() => setSelectedPlan(plan.id)}
        >
          <Text style={styles.planName}>{plan.name}</Text>
          <Text style={styles.planPrice}>{plan.price}€</Text>
          <Text style={styles.planDescription}>{plan.description}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        disabled={!selectedPlan}
        style={[styles.proceedButton, !selectedPlan && styles.disabledButton]}
        onPress={handleProceed}
      >
        <Text style={styles.proceedButtonText}>Proceed to Pay</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:'#f8f9fa' },
  title: { fontSize:24, fontWeight:'bold', marginBottom:20, color:'#1E90FF', textAlign:'center' },
  planCard: {
    backgroundColor:'white',
    padding:20,
    borderRadius:15,
    marginBottom:15,
    elevation:3,
    shadowColor:'#000',
    shadowOpacity:0.1,
    shadowRadius:5,
    shadowOffset:{ width:0, height:2 },
  },
  selectedPlan: {
    borderWidth:3,
    borderColor:'#1E90FF',
  },
  planName: {
    fontSize:20,
    fontWeight:'bold',
  },
  planPrice: {
    fontSize:18,
    color:'#1E90FF',
    marginVertical:5,
  },
  planDescription: {
    fontSize:14,
    color:'#555',
  },
  proceedButton: {
    backgroundColor:'#1E90FF',
    padding:15,
    borderRadius:10,
    marginTop:30,
  },
  disabledButton: {
    backgroundColor:'#aaa',
  },
  proceedButtonText: {
    color:'white',
    fontSize:18,
    fontWeight:'bold',
    textAlign:'center',
  },
});
