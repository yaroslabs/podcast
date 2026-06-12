import { useCallback, useEffect, useState } from "react";
import { getDb, isFirebaseConfigured, PLAYS_COLLECTION } from "../lib/firebase";

const LOCAL_STORAGE_PREFIX = "hablemos-mas:reproducciones:";

function readLocalCount(slug) {
  if (typeof window === "undefined") return 0;
  const raw = window.localStorage.getItem(`${LOCAL_STORAGE_PREFIX}${slug}`);
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : 0;
}

function writeLocalCount(slug, value) {
  window.localStorage.setItem(`${LOCAL_STORAGE_PREFIX}${slug}`, String(value));
}

/**
 * Hook para leer y registrar el contador de reproducciones de un episodio.
 *
 * - Si Firebase está configurado (ver `src/lib/firebase.js`), el contador se
 *   guarda en Firestore: colección `episodios`, documento `<slug>`,
 *   campo `reproducciones`. Se escucha en tiempo real con `onSnapshot`.
 * - Si Firebase NO está configurado, el contador se guarda en
 *   `localStorage` del navegador para que la interfaz funcione igual
 *   durante el desarrollo.
 *
 * Uso:
 *   const { count, registerPlay } = usePlayCount(episode.slug);
 *   <button onClick={() => { registerPlay(); audio.play(); }}>Reproducir</button>
 */
export function usePlayCount(slug) {
  const [count, setCount] = useState(() => readLocalCount(slug));
  const [loading, setLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setCount(readLocalCount(slug));
      setLoading(false);
      return;
    }

    let unsubscribe = () => {};

    (async () => {
      const [db, { doc, onSnapshot }] = await Promise.all([getDb(), import("firebase/firestore")]);
      const ref = doc(db, PLAYS_COLLECTION, slug);
      unsubscribe = onSnapshot(
        ref,
        (snapshot) => {
          const data = snapshot.data();
          setCount(data?.reproducciones ?? 0);
          setLoading(false);
        },
        () => setLoading(false)
      );
    })();

    return () => unsubscribe();
  }, [slug]);

  const registerPlay = useCallback(async () => {
    if (!isFirebaseConfigured) {
      const next = readLocalCount(slug) + 1;
      writeLocalCount(slug, next);
      setCount(next);
      return;
    }

    const [db, { doc, setDoc, increment }] = await Promise.all([getDb(), import("firebase/firestore")]);
    const ref = doc(db, PLAYS_COLLECTION, slug);
    await setDoc(ref, { reproducciones: increment(1) }, { merge: true });
  }, [slug]);

  return { count, loading, registerPlay };
}
