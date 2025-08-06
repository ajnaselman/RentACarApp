import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import CarCard from '../components/CarCard';

const cars = [
  {
    id: '1',
    name: 'Audi A4',
    price: 80,
    image: 'https://www.motortrend.com/uploads/2023/08/2-2024-Audi-A4-front-view.jpg',
    description: 'Luksuzna limuzina s automatskim mjenjačem, 5 sjedala, klima uređaj, navigacija i vrhunska udobnost.'
  },
  {
    id: '2',
    name: 'BMW X5',
    price: 120,
    image: 'https://th.bing.com/th/id/R.a4b353534842b39e86adf7abee9040ea?rik=ZX4efLHsQFesCw&pid=ImgRaw&r=0',
    description: 'Prostrani SUV s pogonom na sve kotače, idealan za duža putovanja i vožnju u svim uvjetima.'
  },
  {
    id: '3',
    name: 'Mercedes E-Class',
    price: 150,
    image: 'https://th.bing.com/th/id/R.41a7c45325eab935d673bedbeb60ebe3?rik=QLFhEESAhWt8uw&pid=ImgRaw&r=0',
    description: 'Elegantan luksuzni automobil s vrhunskim komforom, savršen za poslovna i privatna putovanja.'
  },
  {
    id: '4',
    name: 'Tesla Model S',
    price: 200,
    image: 'https://static0.carbuzzimages.com/wordpress/wp-content/uploads/2024/09/tesla-model-s.jpg',
    description: 'Električni luksuzni automobil sa dugim dometom, autopilot funkcijom i modernim interijerom.'
  }
];

export default function Cars() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <FlatList
        data={cars}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarCard
            car={item}
            onPress={() =>
              router.push({
                pathname: '/car-details',
                params: {
                  id: item.id,
                  name: item.name,
                  price: String(item.price),
                  image: item.image,
                  description: item.description,
                },
              })
            }
          />
        )}
        contentContainerStyle={{ paddingVertical: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
});
