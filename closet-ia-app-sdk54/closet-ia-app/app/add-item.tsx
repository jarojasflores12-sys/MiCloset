import { useState } from 'react';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { AppTextField } from '@/components/AppTextField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { COLORS } from '@/constants/colors';
import { createClothingItem } from '@/database/clothingRepo';
import { saveImageLocally } from '@/utils/imageStorage';

export default function AddItemScreen() {
  const [nombre, setNombre] = useState('');
  const [tipo, setTipo] = useState('');
  const [color, setColor] = useState('');
  const [temporada, setTemporada] = useState('');
  const [ocasion, setOcasion] = useState('');
  const [nivelAbrigo, setNivelAbrigo] = useState('');
  const [notas, setNotas] = useState('');
  const [imageUri, setImageUri] = useState('');
  const [saving, setSaving] = useState(false);

  async function pickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permiso requerido', 'Necesito permiso para seleccionar fotos de tus prendas.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 5],
      quality: 0.82
    });

    if (!result.canceled && result.assets[0]?.uri) {
      setImageUri(result.assets[0].uri);
    }
  }

  async function saveItem() {
    if (!nombre.trim() || !tipo.trim() || !imageUri) {
      Alert.alert('Faltan datos', 'Agrega al menos nombre, tipo y foto de la prenda.');
      return;
    }

    try {
      setSaving(true);
      const localImageUri = await saveImageLocally(imageUri);
      await createClothingItem({
        nombre,
        tipo,
        color,
        temporada,
        ocasion,
        nivelAbrigo,
        imagenUri: localImageUri,
        notas
      });
      Alert.alert('Prenda guardada', 'La prenda fue agregada correctamente.');
      router.back();
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'No se pudo guardar la prenda. Revisa la consola para más detalle.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen>
      <Text style={styles.title}>Nueva prenda</Text>
      <Text style={styles.subtitle}>Completa los datos principales. Después podremos automatizar parte de esto con IA.</Text>

      <View style={styles.imageBox}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.preview} />
        ) : (
          <Text style={styles.imagePlaceholder}>Sin foto seleccionada</Text>
        )}
      </View>

      <PrimaryButton title="Seleccionar foto" variant="outline" onPress={pickImage} />

      <AppTextField label="Nombre" value={nombre} onChangeText={setNombre} placeholder="Ej: Falda negra" />
      <AppTextField label="Tipo" value={tipo} onChangeText={setTipo} placeholder="Ej: Falda, vestido, sweater" />
      <AppTextField label="Color principal" value={color} onChangeText={setColor} placeholder="Ej: Negro, beige, verde salvia" />
      <AppTextField label="Temporada" value={temporada} onChangeText={setTemporada} placeholder="Ej: Invierno, verano, todo el año" />
      <AppTextField label="Ocasión" value={ocasion} onChangeText={setOcasion} placeholder="Ej: Casual, trabajo, salida" />
      <AppTextField label="Nivel de abrigo" value={nivelAbrigo} onChangeText={setNivelAbrigo} placeholder="Ej: Ligero, medio, grueso" />
      <AppTextField
        label="Notas"
        value={notas}
        onChangeText={setNotas}
        placeholder="Ej: queda bien con botas, tela elasticada"
        multiline
        style={styles.textArea}
      />

      <PrimaryButton title={saving ? 'Guardando...' : 'Guardar prenda'} disabled={saving} onPress={saveItem} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '900'
  },
  subtitle: {
    color: COLORS.mutedText,
    lineHeight: 21
  },
  imageBox: {
    height: 260,
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center'
  },
  preview: {
    width: '100%',
    height: '100%'
  },
  imagePlaceholder: {
    color: COLORS.mutedText,
    fontWeight: '700'
  },
  textArea: {
    minHeight: 96,
    textAlignVertical: 'top'
  }
});
