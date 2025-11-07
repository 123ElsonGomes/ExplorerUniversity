import React from 'react';
import { View, Text, Button } from 'react-native';

export default function CourseScreen({ navigation, route }) {
  const { courseName } = route.params;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24 }}>{courseName}</Text>
      <Text>Descrição do curso {courseName}...</Text>
      <Button title="Ver Estudantes" onPress={() => navigation.navigate('Students')} />
    </View>
  );
}
