import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import IcebreakerButton from '../components/IcebreakerButton';

export const ChatScreen = () => {
  const [message, setMessage] = useState('');

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        value={message}
        onChangeText={setMessage}
        placeholder="Type a message"
      />
      <IcebreakerButton targetBio="Loves hiking and coffee" onSend={setMessage} />
      <Button title="Send" onPress={() => console.log(message)} />
    </View>
  );
};
