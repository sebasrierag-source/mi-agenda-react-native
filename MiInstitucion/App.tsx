import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Técnico Salesiano</Text>
      <Text>¡Bienvenidos a nuestra plataforma estudiantil!</Text>

      <Button
        title="Oferta académica"
        onPress={() =>
          Alert.alert(
            'Oferta académica',
            'Bachillerato Técnico en Informática y Desarrollo de Software.'
          )
        }
      />

      <Button
        title="Horarios"
        onPress={() =>
          Alert.alert(
            'Horarios',
            'Jornada Matutina: 07:00 a 13:00.'
          )
        }
      />

      <Button
        title="Contacto"
        onPress={() =>
          Alert.alert(
            'Contacto',
            'Teléfono: (07) 280-0000 | Correo: info@institucion.edu.ec'
          )
        }
      />
    </View>
  );
}