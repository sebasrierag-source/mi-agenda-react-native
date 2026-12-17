import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text>Estudiante: Tu Nombre Aquí</Text>

      <Button
        title="Clases"
        onPress={() =>
          Alert.alert(
            'Clases',
            'Hoy tienes Desarrollo de Software y Programación Web.'
          )
        }
      />

      <Button
        title="Actividades"
        onPress={() =>
          Alert.alert(
            'Actividades',
            'Completar los retos autónomos de React Native.'
          )
        }
      />

      <Button
        title="Recordatorios"
        onPress={() =>
          Alert.alert(
            'Recordatorios',
            'Entregar el proyecto antes del viernes.'
          )
        }
      />
    </View>
  );
}