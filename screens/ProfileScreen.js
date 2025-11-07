import React from 'react';
import { View, Text } from 'react-native';

export default function ProfileScreen({ route }) {
  const { studentName } = route.params;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24 }}>Perfil: {studentName}</Text>
    </View>
  );
}
