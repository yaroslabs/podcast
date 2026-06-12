/**
 * Configuración e inicialización diferida de Firebase para el contador de
 * reproducciones.
 *
 * Las variables se leen desde el archivo ".env" (ver ".env.example").
 * Mientras no estén definidas, `isFirebaseConfigured` será `false` y la app
 * funcionará en modo local (ver `src/hooks/usePlayCount.js`), sin lanzar
 * errores ni bloquear la interfaz.
 *
 * El SDK de Firebase solo se importa (de forma dinámica) cuando
 * `getDb()` se llama y la configuración está presente, evitando que ~600 kB
 * de Firebase se incluyan en el bundle principal si no se usa.
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

if (!isFirebaseConfigured && import.meta.env.DEV) {
  // eslint-disable-next-line no-console
  console.info(
    "[Hablemos Más] Firebase no está configurado. El contador de reproducciones " +
      "usará localStorage como respaldo. Completa las variables VITE_FIREBASE_* " +
      "en un archivo .env para activar Firestore (ver .env.example)."
  );
}

/**
 * Nombre de la colección de Firestore donde se guardan las reproducciones.
 * Estructura esperada:
 *
 *   episodios (colección)
 *     └─ <slug-del-episodio> (documento)
 *          └─ reproducciones: number
 */
export const PLAYS_COLLECTION = "episodios";

let dbPromise = null;

/**
 * Devuelve (e inicializa si es necesario) la instancia de Firestore.
 * Resuelve a `null` si Firebase no está configurado.
 */
export function getDb() {
  if (!isFirebaseConfigured) return Promise.resolve(null);

  if (!dbPromise) {
    dbPromise = Promise.all([import("firebase/app"), import("firebase/firestore")]).then(
      ([{ initializeApp, getApps, getApp }, { getFirestore }]) => {
        const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
        return getFirestore(app);
      }
    );
  }

  return dbPromise;
}
