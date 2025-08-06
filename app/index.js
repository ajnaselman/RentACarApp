import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.leftSide}>
        <Text style={styles.rentText}>RENT</Text>
        <Text style={styles.anytimeText}>ANYTIME,</Text>
        <Text style={styles.anywhereText}>ANYWHERE</Text>

        <TouchableOpacity style={styles.button} onPress={() => router.push('/login')}>
          <Text style={styles.buttonText}>Započni sada</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.rightSide}>
        <Image
          source={{ uri: 'https://images.elite-auto.fr/visuel/AUDI/audi_19a6designsd5b_angularfront.png' }}
          style={styles.carImage}
          resizeMode="contain"
          
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#2a2d34',
  },
  leftSide: {
    flex: 1,
    paddingLeft: 30,
    justifyContent: 'flex-start', // tekst ide prema vrhu
    paddingTop: 80, // pomakni tekst više gore
  },
  rightSide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rentText: {
    fontSize: 50, // smanjeno
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 4,
    marginBottom: 10,
  },
  anytimeText: {
    fontSize: 28, // smanjeno
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 4,
    marginBottom: 15,
  },
  anywhereText: {
    fontSize: 27, // smanjeno
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 2,
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#7e9bcdff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    alignSelf: 'flex-start',
    marginTop: 380,
    
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  carImage: {
    width: width * 0.85,
    height: height * 0.6,
  },
});




