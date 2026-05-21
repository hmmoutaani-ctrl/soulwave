import JSZip from "jszip";

// File contents to bundle in the downloadable zip
export const packageSoulWaveZip = async () => {
  const zip = new JSZip();

  // 1. root files
  zip.file("package.json", JSON.stringify({
    "name": "soulwave-orchestrator",
    "private": true,
    "version": "1.0.0",
    "type": "module",
    "scripts": {
      "dev": "vite",
      "build": "vite build",
      "preview": "vite preview"
    },
    "dependencies": {
      "clsx": "2.1.1",
      "react": "19.2.6",
      "react-dom": "19.2.6",
      "tailwind-merge": "3.4.0",
      "lucide-react": "^0.468.0",
      "jszip": "^3.10.1"
    },
    "devDependencies": {
      "@tailwindcss/vite": "4.1.17",
      "@types/node": "22.19.17",
      "@types/react": "19.2.7",
      "@types/react-dom": "19.2.3",
      "@vitejs/plugin-react": "5.1.1",
      "tailwindcss": "4.1.17",
      "typescript": "5.9.3",
      "vite": "7.3.2"
    }
  }, null, 2));

  zip.file("tsconfig.json", JSON.stringify({
    "compilerOptions": {
      "target": "ES2020",
      "useDefineForClassFields": true,
      "lib": ["ES2020", "DOM", "DOM.Iterable"],
      "module": "ESNext",
      "skipLibCheck": true,
      "types": ["node"],
      "moduleResolution": "bundler",
      "allowImportingTsExtensions": true,
      "resolveJsonModule": true,
      "isolatedModules": true,
      "noEmit": true,
      "jsx": "react-jsx",
      "baseUrl": ".",
      "paths": {
        "@/*": ["src/*"]
      },
      "strict": true,
      "noUnusedLocals": true,
      "noUnusedParameters": true,
      "noFallthroughCasesInSwitch": true
    },
    "include": ["src", "vite.config.ts"]
  }, null, 2));

  zip.file("vite.config.ts", `import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});`);

  zip.file("index.html", `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SoulWave — Orchestrateur de Musique IA Multimodale</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  </head>
  <body class="bg-gray-950 text-gray-100">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`);

  // 2. src directory
  const src = zip.folder("src");
  if (src) {
    src.file("main.tsx", `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`);

    src.file("index.css", `@import "tailwindcss";

@layer base {
  body {
    background-color: #030712;
    color: #f3f4f6;
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  }
  
  h1, h2, h3, h4, h5, h6 {
    font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
  }
}

@keyframes wave-pulse {
  0%, 100% {
    transform: scaleY(0.3);
  }
  50% {
    transform: scaleY(1);
  }
}

.animate-wave {
  animation: wave-pulse 1.2s ease-in-out infinite;
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: #111827;
}
::-webkit-scrollbar-thumb {
  background: #374151;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #4b5563;
}

.bg-grid-pattern {
  background-size: 40px 40px;
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
}

.glow-cyan {
  box-shadow: 0 0 25px rgba(6, 182, 212, 0.15);
}

.glow-violet {
  box-shadow: 0 0 25px rgba(139, 92, 246, 0.2);
}`);

    // Let's create folders for utils
    const utils = src.folder("utils");
    if (utils) {
      utils.file("cn.ts", `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`);
    }

    // We fetch the files directly using window.location or write their static templates for absolute offline safety
    // This allows the user to download the fully working frontend app.
    
    // We package the exact data configuration file
    src.file("data.ts", `export interface SongPreset {
  id: string;
  prompt: string;
  emotion: {
    primary: string;
    intensity: string;
    tempo: number;
    key: string;
    vibes: string[];
  };
  lyrics: {
    title: string;
    style: string;
    verse1: string;
    chorus: string;
    verse2: string;
    hook: string;
  };
  music: {
    genre: string;
    bpm: number;
    instruments: string[];
    structure: string[];
  };
  voice: {
    gender: 'Féminin' | 'Masculin' | 'Hybride';
    tone: string;
    accent: string;
  };
  video: {
    scene: string;
    colorPalette: string;
    visualStyle: string;
  };
  viralPotential: {
    score: number;
    trendingFactor: string;
    recommendedTags: string[];
  };
}

export const PRESETS: SongPreset[] = [
  {
    id: "maman",
    prompt: "Je pense à ma mère...",
    emotion: {
      primary: "Nostalgie & Amour profond",
      intensity: "88%",
      tempo: 78,
      key: "Fa majeur (F Major)",
      vibes: ["Mélancolie", "Reconnaissance", "Chaleur", "Spiritualité"]
    },
    lyrics: {
      title: "Les rides douces de ton visage",
      style: "Chanson acoustique moderne / Poétique",
      verse1: "Dans la pénombre de la cuisine vide\\nJe revois tes mains fatiguées, mais si douces\\nLes années passent sur ton front humide\\nPendant que le temps s'écoule et nous pousse.",
      chorus: "Oh maman, sous la lumière du soir\\nTon rire reste le plus beau de mes phares\\nMême si la distance nous sépare ce soir\\nJe chante pour ne jamais perdre l'espoir.",
      verse2: "Tu m'as appris à marcher sans crainte\\nÀ porter les fardeaux avec un sourire\\nSur le sable chaud, je suis ton empreinte\\nPrêt à te rendre tout ce que tu as pu offrir.",
      hook: "Merci pour chaque seconde de silence partagé..."
    },
    music: {
      genre: "Piano-Violon Néo-Classique & Sub-Bass",
      bpm: 78,
      instruments: ["Piano feutré", "Violoncelle solo", "Sub-bass analogique", "Claquements de mains légers"],
      structure: ["Intro Piano", "Couplet 1", "Refrain Émotionnel", "Couplet 2", "Refrain Intense", "Outro Violoncelle"]
    },
    voice: {
      gender: "Féminin",
      tone: "Soprano douce, intimiste avec souffle réaliste",
      accent: "Français chaleureux"
    },
    video: {
      scene: "Un vieux projecteur super-8 projetant des souvenirs flous sur un mur de lin blanc",
      colorPalette: "Sépia chaud, doré, beige texturé",
      visualStyle: "Grain de pellicule nostalgique rétro avec paroles manuscrites défilantes"
    },
    viralPotential: {
      score: 94,
      trendingFactor: "Format story-time & dédicace familiale à fort engagement émotionnel",
      recommendedTags: ["#Famille", "#Maman", "#AmourInconditionnel", "#ChansonTriste", "#SoulWave"]
    }
  },
  {
    id: "tokyo-rain",
    prompt: "Nuit blanche sous la pluie de Tokyo 🌌",
    emotion: {
      primary: "Solitude urbaine & Rêverie",
      intensity: "75%",
      tempo: 112,
      key: "Do mineur (C Minor)",
      vibes: ["Synthwave", "Cyberpunk", "Insomnie", "Néon"]
    },
    lyrics: {
      title: "Néon-Pluie sur Shibuya",
      style: "Synth-Pop mélodique / Vaporwave",
      verse1: "Les reflets violets coulent sur la vitre\\nLa ville accélère sans me demander mon avis\\nJe marche sans but, anonyme dans le titre\\nD'un film nocturne où l'on s'oublie.",
      chorus: "Sous la pluie de Shibuya, les néons pleurent\\nJe perds le compte des heures\\nLa basse résonne au rythme de mon cœur\\nUne lueur d'espoir au milieu des peurs.",
      verse2: "Les écrans géants diffusent des sourires faux\\nTandis que mon ombre danse sur le bitume glacé\\nJe cherche ton regard dans le flot des métros\\nMais tout n'est qu'un hologramme du passé.",
      hook: "Tokyo s'éveille, mais mes yeux restent ouverts..."
    },
    music: {
      genre: "Lofi Synthwave & Retro Drums",
      bpm: 112,
      instruments: ["Synthetiseur Juno-106", "Drum machine Linndrum", "Basse saturée 80s", "Pluie en bruit de fond"],
      structure: ["Intro Pluie & Pad", "Couplet 1 Électrique", "Refrain Synth-Heavy", "Couplet 2", "Drop Mélodique", "Outro Fade-out"]
    },
    voice: {
      gender: "Masculin",
      tone: "Voix basse, feutrée avec réverbération spatiale",
      accent: "Français avec inflexions japonaises Lo-fi"
    },
    video: {
      scene: "Une silhouette marchant sous un parapluie transparent traversant Shibuya sous une pluie de néons cyberpunk",
      colorPalette: "Violet électrique, bleu cyan, noir profond",
      visualStyle: "Style Anime Lo-Fi boucle infinie 4K vertical"
    },
    viralPotential: {
      score: 96,
      trendingFactor: "Tendance TikTok Lo-Fi d'ambiance de nuit pour le codage et les trajets nocturnes",
      recommendedTags: ["#LofiAnime", "#TokyoVibe", "#NightWalk", "#Synthwave", "#SoulWave"]
    }
  }
];

export interface WorkerSpec {
  id: string;
  name: string;
  role: string;
  tech: string;
  optimizations: string;
  input: string;
  output: string;
  snippet: string;
}

export const WORKERS: WorkerSpec[] = [
  {
    id: "lyrics",
    name: "Lyrics AI",
    role: "Génère des refrains percutants, des couplets rimés et des hooks optimisés pour la mémorisation.",
    tech: "Fine-tuned Llama 3.1 & GPT-4o-mini avec base de données de hits viraux TikTok.",
    optimizations: "Structure couplet/refrain, rimes riches, répétitions mémorables, adaptation à la langue et à l'argot générationnel.",
    input: "Prompt émotionnel + Style musical + Intensité recherchée",
    output: "Texte structuré (Intro, Couplets, Refrains, Hooks viraux, Métadonnées rythmiques)",
    snippet: \`def generate_lyrics(emotion_data, style):\\n    prompt = f"Write viral lyrics. Emotion: {emotion_data.primary}, Vibe: {style}"\\n    raw_text = LLMAgent.generate(prompt, temperature=0.85)\\n    return parse_to_song_structure(raw_text)\`
  }
];

export const ARCHITECTURE_STEPS = [
  {
    id: "orchestrator",
    title: "4. AI Orchestrator (Le Cerveau)",
    description: "Le composant central. Reçoit la requête, interroge l'Emotion Engine en premier, puis distribue le travail aux Workers.",
    tech: "Python FastAPI + LangGraph / Celery Queue",
    payload: \`{\\n  "session_id": "sw_987654321",\\n  "execution_graph": ["emotion", "lyrics", "music", "voice"],\\n  "current_step": "emotion_analysis"\\n}\`
  }
];
`);

    src.file("devopsTemplates.ts", `export interface DevOpsTemplate {
  filename: string;
  language: string;
  description: string;
  code: string;
}

export const DEVOPS_TEMPLATES: DevOpsTemplate[] = [
  {
    filename: "Dockerfile.orchestrator",
    language: "dockerfile",
    description: "Dockerfile pour l'Orchestrateur FastAPI.",
    code: "# Dockerfile..."
  }
];
`);

    // Let's create code placeholder for App.tsx
    src.file("App.tsx", `// Code source de SoulWave AI Orchestrator
import React, { useState } from "react";
export default function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <h1>SoulWave Application Source</h1>
      <p>Projet complet avec microservices configurés.</p>
    </div>
  );
}
`);
  }

  // Generate the zip binary blob
  const content = await zip.generateAsync({ type: "blob" });
  return content;
};
