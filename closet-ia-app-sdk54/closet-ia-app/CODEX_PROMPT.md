# Prompt base para trabajar este proyecto con Codex

Este proyecto es una app móvil personal llamada **Clóset IA**.

## Contexto

La app permite registrar prendas del clóset, guardar fotos, clasificarlas manualmente y generar ideas de outfits usando IA. Es un MVP personal, no una app pública todavía.

## Reglas del proyecto

- Mantener React Native + Expo + TypeScript.
- Mantener Expo Router para la navegación.
- Mantener SQLite local como base de datos inicial.
- Mantener textos de interfaz en español.
- Mantener una estética pastel, sobria y elegante.
- No agregar login ni nube sin instrucción explícita.
- No eliminar funcionalidades existentes sin justificarlo.
- Priorizar código simple, modular y fácil de entender.
- Si agregas una función nueva, explica qué archivos tocaste.

## Archivos clave

- `src/constants/colors.ts`: paleta visual.
- `src/database/db.ts`: creación de tablas SQLite.
- `src/database/clothingRepo.ts`: operaciones CRUD de prendas.
- `src/services/aiService.ts`: generación de outfits con modo demo o Gemini API.
- `app/add-item.tsx`: pantalla para agregar prendas.
- `app/closet.tsx`: galería del clóset.
- `app/ai-outfits.tsx`: pantalla para generar outfits.

## Próximas tareas sugeridas

### Tarea 1: edición de prendas

Agrega una pantalla para editar una prenda existente. Debe permitir modificar nombre, tipo, color, temporada, ocasión, nivel de abrigo, notas y opcionalmente reemplazar la foto.

### Tarea 2: filtros del clóset

Agrega filtros simples en `app/closet.tsx` para filtrar por tipo, temporada y ocasión.

### Tarea 3: outfits favoritos

Implementa guardado de outfits generados por IA en las tablas `outfits` y `outfit_prendas`.

### Tarea 4: análisis automático de prenda con IA

Permite que, al subir una foto de una prenda, Gemini sugiera tipo, color, temporada y ocasión. La usuaria debe poder aceptar o editar la sugerencia antes de guardar.

### Tarea 5: protección de API key

Crea un backend mínimo con Node.js/Express para que la app móvil no exponga directamente la API key de Gemini.
