import React from 'react';
import { View, Text, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  const cursos = ['Engenharia', 'Linguas', 'Medicina'];

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {cursos.map((curso, index) => (
        <Button
          key={index}
          title={curso}
          onPress={() => navigation.navigate('Course', { courseName: curso })}
        />
      ))}
    </View>
  );
}
