import fs from "node:fs";
import path from "node:path";

/**
 * Vite plugin that scans `public/episodios/<slug>/` and exposes the result
 * as the virtual module `virtual:episodes`.
 *
 * Detection rules per episode folder:
 *  - First audio file found (.mp3, .m4a, .wav, .ogg, .aac, .flac) -> episode audio
 *  - First image file found (.png, .jpg, .jpeg, .webp, .gif, .avif) -> cover image
 *  - First .txt file found -> metadata (título, descripción, fecha, duración, documentos)
 *  - All .pdf files -> downloadable documents (sorted alphabetically)
 *
 * Episodes are sorted by `Fecha` (descending). Folders without a date are
 * placed after dated ones, ordered by slug (descending) as a fallback.
 *
 * During `npm run dev`, changes inside `public/episodios` trigger a full
 * reload so new episode folders are detected automatically.
 */

const EPISODES_DIR = path.resolve(process.cwd(), "public/episodios");
const VIRTUAL_MODULE_ID = "virtual:episodes";
const RESOLVED_VIRTUAL_MODULE_ID = "\0" + VIRTUAL_MODULE_ID;

const AUDIO_EXTENSIONS = [".mp3", ".m4a", ".wav", ".ogg", ".aac", ".flac"];
const IMAGE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"];

const AUDIO_MIME_TYPES = {
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".aac": "audio/aac",
  ".flac": "audio/flac",
};

const METADATA_KEYS = {
  título: "titulo",
  titulo: "titulo",
  descripción: "descripcion",
  descripcion: "descripcion",
  fecha: "fecha",
  duración: "duracion",
  duracion: "duracion",
  documentos: "documentos",
};

const IGNORED_FILES = new Set(["desktop.ini", ".ds_store", "thumbs.db"]);

/**
 * Parses an `info.txt` file. Supports both `Clave: valor` on a single line
 * and `Clave:` followed by the value on the next line(s). The `Documentos`
 * key starts a list of `- etiqueta` lines used to label PDF downloads in
 * the same order the PDFs are found (alphabetical).
 */
export function parseInfoFile(content) {
  const data = {
    titulo: "",
    descripcion: "",
    fecha: "",
    duracion: "",
    documentos: [],
  };

  let currentKey = null;
  let buffer = [];

  const flush = () => {
    if (!currentKey || currentKey === "documentos") return;
    const value = buffer.join(" ").trim();
    if (value) data[currentKey] = value;
  };

  const lines = content.split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();
    const match = line.match(/^([^:]+):\s*(.*)$/);

    if (match) {
      const key = METADATA_KEYS[match[1].trim().toLowerCase()];
      if (key) {
        flush();
        currentKey = key;
        buffer = [];
        if (key === "documentos") {
          data.documentos = [];
        } else if (match[2]) {
          buffer.push(match[2]);
        }
        continue;
      }
    }

    if (currentKey === "documentos") {
      if (line.startsWith("-")) {
        data.documentos.push(line.replace(/^-+\s*/, "").trim());
      }
    } else if (currentKey) {
      if (line) buffer.push(line);
      else {
        flush();
        currentKey = null;
        buffer = [];
      }
    }
  }
  flush();

  return data;
}

function prettifyFilename(filename) {
  return filename
    .replace(/\.[^./]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function titleFromSlug(slug) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function toPublicUrl(slug, filename) {
  return encodeURI(`/episodios/${slug}/${filename}`);
}

function listFiles(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => !IGNORED_FILES.has(name.toLowerCase()));
}

export function scanEpisodes(episodesDir = EPISODES_DIR) {
  if (!fs.existsSync(episodesDir)) return [];

  const slugs = fs
    .readdirSync(episodesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  const episodes = slugs.map((slug) => {
    const dir = path.join(episodesDir, slug);
    const files = listFiles(dir);

    let audioFile = null;
    let imageFile = null;
    let infoFile = null;
    const pdfFiles = [];

    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (!audioFile && AUDIO_EXTENSIONS.includes(ext)) {
        audioFile = file;
      } else if (!imageFile && IMAGE_EXTENSIONS.includes(ext)) {
        imageFile = file;
      } else if (!infoFile && ext === ".txt") {
        infoFile = file;
      } else if (ext === ".pdf") {
        pdfFiles.push(file);
      }
    }

    pdfFiles.sort((a, b) => a.localeCompare(b, "es"));

    let meta = {
      titulo: "",
      descripcion: "",
      fecha: "",
      duracion: "",
      documentos: [],
    };
    if (infoFile) {
      const raw = fs.readFileSync(path.join(dir, infoFile), "utf-8");
      meta = { ...meta, ...parseInfoFile(raw) };
    }

    const documentos = pdfFiles.map((file, index) => ({
      url: toPublicUrl(slug, file),
      nombre: meta.documentos[index] || prettifyFilename(file),
      archivo: file,
    }));

    return {
      slug,
      titulo: meta.titulo || titleFromSlug(slug),
      descripcion: meta.descripcion || "",
      fecha: meta.fecha || null,
      duracion: meta.duracion || null,
      portada: imageFile ? toPublicUrl(slug, imageFile) : null,
      audio: audioFile
        ? {
            url: toPublicUrl(slug, audioFile),
            mime: AUDIO_MIME_TYPES[path.extname(audioFile).toLowerCase()] || "audio/mpeg",
          }
        : null,
      documentos,
    };
  });

  episodes.sort((a, b) => {
    if (a.fecha && b.fecha) return b.fecha.localeCompare(a.fecha);
    if (a.fecha) return -1;
    if (b.fecha) return 1;
    return b.slug.localeCompare(a.slug);
  });

  return episodes;
}

export default function episodesPlugin() {
  return {
    name: "vite-plugin-episodes",
    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) return RESOLVED_VIRTUAL_MODULE_ID;
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_MODULE_ID) {
        const episodes = scanEpisodes();
        return `export default ${JSON.stringify(episodes, null, 2)};`;
      }
    },
    configureServer(server) {
      if (!fs.existsSync(EPISODES_DIR)) return;
      server.watcher.add(EPISODES_DIR);
      server.watcher.on("all", (_event, file) => {
        if (file.replace(/\\/g, "/").includes("/public/episodios/")) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_MODULE_ID);
          if (mod) server.moduleGraph.invalidateModule(mod);
          server.ws.send({ type: "full-reload" });
        }
      });
    },
  };
}
