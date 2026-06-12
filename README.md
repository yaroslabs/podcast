# Hablemos Más

Biblioteca multimedia corporativa donde los trabajadores acceden a episodios de
audio acompañados de su material de apoyo (documentos PDF). Construida con
**React + Vite**, con detección automática de episodios, reproductor de audio
propio y un contador de reproducciones con arquitectura lista para Firebase.

---

## 1. Cómo ejecutar el proyecto

Requisitos: Node.js 18 o superior.

```bash
# Instalar dependencias
npm install

# Entorno de desarrollo (http://localhost:5173)
npm run dev

# Build de producción (genera /dist)
npm run build

# Previsualizar el build de producción
npm run preview
```

No se requiere configuración adicional para empezar: la app funciona "out of
the box" detectando los episodios incluidos en `public/episodios/` y usando
`localStorage` como respaldo del contador de reproducciones mientras Firebase
no esté configurado (ver sección 3).

---

## 2. Cómo agregar nuevos episodios

Todos los episodios viven en `public/episodios/`. Cada episodio es **una
carpeta** que la aplicación detecta automáticamente al iniciar (`npm run dev`)
o al compilar (`npm run build`) — no es necesario tocar código.

```
public/episodios/
  capitulo-1-procedimientos-asesoria-psicosocial/
    audio.m4a
    portada.png
    info.txt
    Procedimiento Implementación ... .pdf
    Procedimiento Programa ... .pdf
  capitulo-2-manual-beneficios/
    portada.png
    info.txt
    Manual-de-Beneficios_VF.pdf
```

### Pasos para crear un episodio nuevo

1. Crea una carpeta dentro de `public/episodios/`. El nombre de la carpeta
   (slug) se usa como identificador único del episodio — por ejemplo:
   `capitulo-3-induccion-seguridad`.
2. Copia dentro:
   - **Un archivo de audio** (`.mp3`, `.m4a`, `.wav`, `.ogg`, `.aac` o `.flac`).
     Se toma el primero que se encuentre.
   - **Una imagen de portada** (`.png`, `.jpg`, `.jpeg`, `.webp`, `.gif` o
     `.avif`). Se toma la primera que se encuentre.
   - **Un archivo `.txt`** con los metadatos del episodio (ver formato abajo).
   - **Uno o más archivos `.pdf`** — todos se listan como material de apoyo
     descargable, ordenados alfabéticamente.
3. Listo. Si tienes `npm run dev` corriendo, la página se recarga sola al
   detectar cambios dentro de `public/episodios/`. Si no, simplemente vuelve a
   compilar/iniciar.

### Formato del archivo `info.txt`

```
Título: Inducción de Seguridad
Descripción: En este episodio revisamos los protocolos de seguridad y las
responsabilidades de cada colaborador dentro de la planta.
Fecha: 2025-11-10
Documentos:
- Manual de Inducción de Seguridad
- Anexo de Elementos de Protección Personal
```

- **Título / Descripción / Fecha** son opcionales. Si falta el título, se
  genera uno a partir del nombre de la carpeta. La fecha debe tener formato
  `YYYY-MM-DD` para que el ordenamiento funcione correctamente.
- **Documentos** es una lista opcional de etiquetas para los PDF, en el mismo
  orden alfabético en que se encuentran los archivos `.pdf` en la carpeta. Si
  no se especifica (o faltan etiquetas), se usa el nombre del archivo.
- La **duración** del audio se detecta automáticamente en el navegador cuando
  se carga el reproductor (no es necesario indicarla a mano). Si quieres
  forzar un valor, puedes agregar una línea `Duración: 45:30`.

### Orden de los episodios

Los episodios se ordenan por **Fecha descendente** (el más reciente primero).
Si un episodio no tiene fecha, se ubica después de los que sí la tienen,
ordenado por el nombre de su carpeta de forma descendente. Por eso, con las
fechas actuales:

1. **Capítulo 2 — Manual de Beneficios** (`Fecha: 2025-10-15`)
2. **Capítulo 1 — Procedimientos de Asesoría Psicosocial** (`Fecha: 2025-09-01`)

Toda la lógica de detección vive en [`vite-plugin-episodes.js`](vite-plugin-episodes.js),
un plugin de Vite que expone el resultado como el módulo virtual
`virtual:episodes`, consumido en [`src/App.jsx`](src/App.jsx).

### Episodios sin audio

Si una carpeta no tiene archivo de audio (como ocurre actualmente con el
Capítulo 2), la tarjeta del episodio muestra automáticamente el aviso "Audio
disponible próximamente" y oculta el reproductor y el contador de
reproducciones, pero sigue mostrando la portada, la descripción y los
documentos descargables.

---

## 3. Cómo conectar Firebase para las reproducciones

La arquitectura del contador de reproducciones ya está implementada y lista
para usar Firestore. Mientras no la configures, funciona en **modo local**
(cada navegador guarda su propio contador en `localStorage`), por lo que la
interfaz es completamente funcional desde el primer momento.

### Estructura de datos esperada

```
Firestore
└─ episodios (colección)
    ├─ capitulo-1-procedimientos-asesoria-psicosocial (documento)
    │    └─ reproducciones: number
    └─ capitulo-2-manual-beneficios (documento)
         └─ reproducciones: number
```

El nombre del documento es siempre el **slug** (nombre de la carpeta) del
episodio.

### Pasos para activarlo

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/)
   y habilita **Firestore Database**.
2. Ve a *Configuración del proyecto → General → Tus apps* y registra una app
   web para obtener las credenciales del SDK.
3. Copia `.env.example` a `.env` y completa los valores:

   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```

4. Define reglas de seguridad en Firestore que permitan lectura pública y
   escritura solo del campo `reproducciones` (ejemplo de punto de partida):

   ```js
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /episodios/{episodioId} {
         allow read: if true;
         allow write: if request.resource.data.keys().hasOnly(['reproducciones'])
                      && request.resource.data.reproducciones is int;
       }
     }
   }
   ```

5. Reinicia `npm run dev`. La app detecta automáticamente que Firebase está
   configurado y empieza a leer/escribir en Firestore en tiempo real.

### Dónde está implementado

- [`src/lib/firebase.js`](src/lib/firebase.js): inicializa Firebase de forma
  perezosa (solo si está configurado) y expone `isFirebaseConfigured` y
  `getDb()`. Así, si no usas Firebase, el SDK (~600 kB) ni siquiera se
  descarga.
- [`src/hooks/usePlayCount.js`](src/hooks/usePlayCount.js): hook
  `usePlayCount(slug)` que devuelve `{ count, loading, registerPlay }`.
  - `count`: número de reproducciones (vía `onSnapshot` en tiempo real, o
    `localStorage` en modo local).
  - `registerPlay()`: incrementa el contador con `increment(1)` cada vez que
    se presiona reproducir.
- [`src/components/episodes/PlayCounter.jsx`](src/components/episodes/PlayCounter.jsx):
  muestra el ícono de auriculares + el número de reproducciones (con una
  pequeña animación al incrementarse).
- [`src/components/episodes/AudioPlayer.jsx`](src/components/episodes/AudioPlayer.jsx):
  llama a `onPlay` (es decir, `registerPlay`) cada vez que el usuario presiona
  el botón de reproducir.

---

## 4. Dependencias utilizadas

| Paquete | Uso |
| --- | --- |
| `react` / `react-dom` | Librería base de la interfaz. |
| `vite` / `@vitejs/plugin-react` | Entorno de desarrollo y build. |
| `tailwindcss` / `@tailwindcss/vite` | Sistema de estilos utilitario (Tailwind v4), con el theme de marca definido en `src/index.css`. |
| `framer-motion` | Animaciones de entrada, hover y microinteracciones. |
| `lucide-react` | Set de iconos modernos (reproducción, descarga, calendario, etc.). |
| `@fontsource/montserrat` / `@fontsource/open-sans` | Tipografías Montserrat (títulos) y Open Sans (texto), auto-hospedadas. |
| `firebase` | SDK de Firestore para el contador de reproducciones (carga diferida). |
| `eslint` + plugins | Linting de código React. |

---

## 5. Estructura del proyecto

```
public/
  episodios/                  ← episodios detectados automáticamente
  favicon.svg
src/
  components/
    layout/                   ← Header, Footer
    home/                     ← Hero, Highlights, EpisodesSection
    episodes/                 ← EpisodeCard, AudioPlayer, DocumentList, PlayCounter
    ui/                       ← Container, Badge, SectionHeading, GradientBlobs
  hooks/
    usePlayCount.js           ← contador de reproducciones (Firestore/localStorage)
  lib/
    firebase.js                ← inicialización perezosa de Firebase
    formatters.js               ← formato de fechas, duración y números
    episodeUtils.js             ← helpers (número de episodio, etc.)
  App.jsx
  main.jsx
  index.css                    ← theme de marca (colores, tipografías, utilidades)
vite-plugin-episodes.js         ← escaneo automático de public/episodios
vite.config.js
```
