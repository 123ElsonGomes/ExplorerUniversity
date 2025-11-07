import React from 'react';
import { View, Text, Button } from 'react-native';

export default function StudentsScreen({ navigation }) {
  const estudantes = ['Joana', 'Clayton', 'Haider'];

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {estudantes.map((estudante, index) => (
        <Button
          key={index}
          title={estudante}
          onPress={() => navigation.navigate('Profile', { studentName: estudante })}
        />
      ))}
    </View>
  );
}
