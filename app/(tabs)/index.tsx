import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rent ANYTIME, ANYWHERE</Text>
      <TouchableOpacity style={styles.button} onPress={() => router.push('/login')}>
        <Text style={styles.buttonText}>Prijavi se</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#1E90FF' },
  title: { fontSize:32, fontWeight:'bold', color:'white', marginBottom:40, textAlign:'center' },
  button: { backgroundColor:'white', paddingVertical:15, paddingHorizontal:50, borderRadius:30 },
  buttonText: { fontSize:18, fontWeight:'bold', color:'#1E90FF' },
});












