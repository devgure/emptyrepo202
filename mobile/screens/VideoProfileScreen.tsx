import React, { useRef, useState } from 'react';
import { View, Button } from 'react-native';
import { Camera } from 'expo-camera';

export default function VideoProfileScreen() {
  const cameraRef = useRef();
  const [recording, setRecording] = useState(false);

  const start = async () => {
    if (cameraRef.current) {
      setRecording(true);
      await cameraRef.current.recordAsync();
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Camera style={{ flex: 1 }} ref={cameraRef} />
      <Button title={recording ? "Recording..." : "Record"} onPress={start} />
    </View>
  );
}
