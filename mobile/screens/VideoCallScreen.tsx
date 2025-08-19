import React, { useRef, useState } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { RTCView, mediaDevices, RTCPeerConnection } from 'react-native-webrtc';

export default function VideoCallScreen() {
  const [localStream, setLocalStream] = useState(null);
  const pc = useRef(null);

  const startCall = async () => {
    const stream = await mediaDevices.getUserMedia({ video: true, audio: true });
    setLocalStream(stream);
    pc.current = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
    pc.current.addStream(stream);
  };

  return (
    <View style={{ flex: 1 }}>
      {localStream && <RTCView streamURL={localStream.toURL()} style={{ flex: 1 }} />}
      <TouchableOpacity onPress={startCall} style={{ backgroundColor: 'green', padding: 20 }}>
        <Text style={{ color: 'white' }}>Start Call</Text>
      </TouchableOpacity>
    </View>
  );
}
