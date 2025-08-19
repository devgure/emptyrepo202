import { useEffect } from 'react';
import * as Location from 'expo-location';
import { io } from 'socket.io-client';

const socket = io('https://api.matchsphere.com');

export default function LocationTracker({ userId }) {
  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      socket.auth = { userId };
      socket.connect();

      const sub = await Location.watchPositionAsync(
        { timeInterval: 5000 },
        (loc) => {
          socket.emit('send-location', {
            lat: loc.coords.latitude,
            lng: loc.coords.longitude,
          });
        }
      );

      return () => {
        sub.remove();
        socket.disconnect();
      };
    })();
  }, []);

  return null;
}
