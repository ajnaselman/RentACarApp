import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Greška', 'Unesite korisničko ime i lozinku.');
      return;
    }
    router.push('/cars');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prijava</Text>

      <TextInput
        style={styles.input}
        placeholder="Korisničko ime"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Lozinka"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Prijavi se</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', padding:20, backgroundColor:'#f8f9fa' },
  title: { fontSize:28, fontWeight:'bold', marginBottom:30, color:'#1E90FF', textAlign:'center' },
  input: {
    backgroundColor:'white',
    padding:15,
    marginBottom:15,
    borderRadius:8,
    fontSize:16,
    borderWidth:1,
    borderColor:'#ccc',
  },
  button: {
    backgroundColor:'#1E90FF',
    paddingVertical:15,
    borderRadius:10,
    marginTop:5,
  },
  buttonText: {
    color:'white',
    fontWeight:'bold',
    textAlign:'center',
    fontSize:18,
  },
});


