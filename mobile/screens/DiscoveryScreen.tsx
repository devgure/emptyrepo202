import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SwipeCard from '../components/SwipeCard';

export const DiscoveryScreen = () => {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    fetch('https://api.matchsphere.com/location/nearby?radius=10')
      .then(r => r.json())
      .then(setProfiles);
  }, []);

  return (
    <View style={styles.container}>
      {profiles.length === 0 ? (
        <Text>No more profiles</Text>
      ) : (
        profiles.map(p => (
          <SwipeCard key={p.id} profile={p} />
        ))
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 }
});
