import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';

export default function SwipeCard({ profile }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: profile.photoUrls[0] }} style={styles.image} />
      <Text style={styles.name}>{profile.name}, {profile.age}</Text>
      <Text>{profile.bio}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '90%', height: 500, backgroundColor: 'white', margin: 20, borderRadius: 10 },
  image: { width: '100%', height: '80%', borderRadius: 10 },
  name: { fontWeight: 'bold', fontSize: 20, padding: 10 }
});
