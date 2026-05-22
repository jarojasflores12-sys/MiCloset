# Clóset IA

Prototipo MVP de app móvil personal para guardar prendas, organizar un clóset y generar ideas de outfits con IA.

## Stack

- React Native
- Expo
- Expo Router
- TypeScript
- SQLite local con `expo-sqlite`
- Selección de fotos con `expo-image-picker`
- Modo demo de IA + preparación para Gemini API

## Funcionalidades incluidas

- Pantalla de inicio con resumen de prendas guardadas.
- Registro de prendas con foto, nombre, tipo, color, temporada, ocasión, nivel de abrigo y notas.
- Galería de clóset con tarjetas visuales.
- Detalle de cada prenda.
- Eliminación de prendas.
- Pantalla para seleccionar prendas y generar propuestas de outfit.
- Servicio de IA preparado para Gemini API.
- Modo demo si no existe API key configurada.

## Diseño

Paleta pastel sobria y elegante:

- Fondo crema claro.
- Rosado tierra como color principal.
- Verde salvia como color secundario.
- Beige/café suave para detalles.
- Texto gris oscuro.

Los colores se pueden ajustar en:

```txt
src/constants/colors.ts
```

## Cómo probar en el celular con Expo Go

### 1. Instalar dependencias

```bash
npm install
```

### 2. Iniciar Expo

```bash
npx expo start
```

### 3. Abrir en Android

- Instala Expo Go desde Play Store.
- Asegúrate de que el celular y el computador estén en la misma red Wi-Fi.
- Escanea el QR que aparece en la terminal o en el navegador de Expo.

## IA: modo demo y Gemini API

La app funciona sin API key usando respuestas demo.

Para activar IA real:

1. Copia `.env.example` como `.env`.
2. Agrega tu API key:

```env
EXPO_PUBLIC_GEMINI_API_KEY=tu_api_key_aqui
```

3. Reinicia Expo:

```bash
npx expo start -c
```

### Importante sobre seguridad

Este prototipo usa `EXPO_PUBLIC_GEMINI_API_KEY`, lo que sirve para pruebas personales, pero no es lo ideal para una app pública. En una versión productiva conviene crear un backend pequeño para proteger la API key.

## Estructura principal

```txt
app/
  _layout.tsx
  index.tsx
  add-item.tsx
  closet.tsx
  item-detail.tsx
  ai-outfits.tsx

src/
  components/
  constants/
  database/
  services/
  types/
  utils/
```

## Siguiente backlog recomendado

1. Agregar edición de prendas.
2. Agregar filtros por tipo, color, temporada y ocasión.
3. Guardar outfits favoritos.
4. Analizar fotos de prendas con IA para sugerir tipo/color automáticamente.
5. Agregar foto de cómo queda puesta la prenda.
6. Crear backend para proteger la API key.
7. Generar APK o development build.

## Comando útil para revisar TypeScript

```bash
npm run typecheck
```
