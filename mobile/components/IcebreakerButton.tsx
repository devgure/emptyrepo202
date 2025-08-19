import React, { useState } from 'react';
import { TouchableOpacity, Text } from 'react-native';

export default function IcebreakerButton({ targetBio, onSend }) {
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    const res = await fetch(\`https://api.matchsphere.com/ai/icebreaker?targetBio=\${encodeURIComponent(targetBio)}\`);
    const data = await res.json();
    onSend(data.icebreaker);
    setLoading(false);
  };

  return (
    <TouchableOpacity onPress={generate} disabled={loading}>
      <Text>{loading ? '...' : '✨ AI Message'}</Text>
    </TouchableOpacity>
  );
}
