export interface SongPreset {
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
      verse1: "Dans la pénombre de la cuisine vide\nJe revois tes mains fatiguées, mais si douces\nLes années passent sur ton front humide\nPendant que le temps s'écoule et nous pousse.",
      chorus: "Oh maman, sous la lumière du soir\nTon rire reste le plus beau de mes phares\nMême si la distance nous sépare ce soir\nJe chante pour ne jamais perdre l'espoir.",
      verse2: "Tu m'as appris à marcher sans crainte\nÀ porter les fardeaux avec un sourire\nSur le sable chaud, je suis ton empreinte\nPrêt à te rendre tout ce que tu as pu offrir.",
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
      verse1: "Les reflets violets coulent sur la vitre\nLa ville accélère sans me demander mon avis\nJe marche sans but, anonyme dans le titre\nD'un film nocturne où l'on s'oublie.",
      chorus: "Sous la pluie de Shibuya, les néons pleurent\nJe perds le compte des heures\nLa basse résonne au rythme de mon cœur\nUne lueur d'espoir au milieu des peurs.",
      verse2: "Les écrans géants diffusent des sourires faux\nTandis que mon ombre danse sur le bitume glacé\nJe cherche ton regard dans le flot des métros\nMais tout n'est qu'un hologramme du passé.",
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
  },
  {
    id: "rage-cyberpunk",
    prompt: "Frénésie électro cyberpunk à Berlin 🎧",
    emotion: {
      primary: "Adrénaline & Libération",
      intensity: "98%",
      tempo: 140,
      key: "Ré mineur (D Minor)",
      vibes: ["Énergie brute", "Colère positive", "Industriel", "Vitesse"]
    },
    lyrics: {
      title: "Distorsion Système",
      style: "Cyber-Metal & Techno indus",
      verse1: "Les câbles brûlent dans la boîte crânienne\nLe signal sature, je refuse leur contrôle\nUne basse lourde coule dans mes veines\nJe reprends la main, je joue mon propre rôle.",
      chorus: "Brise les verrous, pirate la fréquence !\nCe soir on danse en pleine résistance\nLa distorsion crie notre délivrance\nAu cœur de Berlin commence l'insurgence !",
      verse2: "Hologrammes brisés, murs de béton armé\nLa basse frappe à 140 battements minute\nNos cœurs de métal sont enfin programmés\nPour gagner la seule et ultime lutte.",
      hook: "ERROR 404: L'émotion a pris le contrôle !"
    },
    music: {
      genre: "Dark Synth & Industrial Techno",
      bpm: 140,
      instruments: ["Distorted Synth Bass", "Aggressive Glitch FX", "Heavy Metal Guitar Sample", "Industrial Kick"],
      structure: ["Glitch Intro", "Couplet parlé agressif", "Refrain Explosif", "Heavy Drop", "Couplet 2", "Climax", "Outro Noise"]
    },
    voice: {
      gender: "Hybride",
      tone: "Voix robotique glitchée combinée avec cris saturés harmonieux",
      accent: "Sans accent, universel cyber"
    },
    video: {
      scene: "Graphiques audio stroboscopiques, glitchs analogiques rapides et vues aériennes de clubs industriels sombres",
      colorPalette: "Rouge acide, orange feu, noir absolu",
      visualStyle: "Stroboscopique, énergique, montage ultra-rapide"
    },
    viralPotential: {
      score: 91,
      trendingFactor: "Vidéos de workout extrêmes, jeux vidéo (Cyberpunk) et reels sport auto",
      recommendedTags: ["#TechnoIndus", "#CyberpunkMusic", "#WorkoutBeats", "#GlitchArt", "#SoulWave"]
    }
  },
  {
    id: "broken-heart",
    prompt: "Rupture amoureuse sous l'orage ⚡",
    emotion: {
      primary: "Détresse & Tristesse infinie",
      intensity: "95%",
      tempo: 82,
      key: "Sol mineur (G Minor)",
      vibes: ["Larmes", "Orage sonore", "Trahison", "Transition"]
    },
    lyrics: {
      title: "L'eau sur nos visages",
      style: "Pop mélancolique moderne / Emo Rap",
      verse1: "Tu as claqué la porte au premier coup de tonnerre\nLaissant nos promesses s'effondrer au sol\nLe ciel a pris le relais de ma colère\nEt je regarde vers le bas depuis mon vol.",
      chorus: "C'est l'orage dans mon cœur qui gronde\nPendant que la pluie lave le reste du monde\nJe croyais qu'on était seuls sur cette terre ronde\nMais tu m'as laissé sombrer sous l'onde.",
      verse2: "Ton parfum s'évapore avec l'humidité\nLes éclairs dessinent ton profil sur les murs\nJe cherche l'erreur dans notre équation brisée\nMais il ne reste que des cicatrices dures.",
      hook: "Une étincelle... puis le vide absolu."
    },
    music: {
      genre: "Sad Trap & Dark Orchestral",
      bpm: 82,
      instruments: ["Piano triste", "808 Bass glissante", "Orage enregistré en direct", "Hi-hats rapides trap"],
      structure: ["Intro Orage & Piano", "Couplet Trap", "Refrain Orchestral", "Couplet 2", "Refrain Double", "Outro Pluie fine"]
    },
    voice: {
      gender: "Masculin",
      tone: "Autotune mélancolique, éraillé et rempli de trémolos",
      accent: "Français avec un léger autotune émotionnel"
    },
    video: {
      scene: "Une vitre striée de gouttes de pluie avec des éclairs révélant des silhouettes nostalgiques en arrière-plan",
      colorPalette: "Bleu nuit, gris orageux, éclats blancs de foudre",
      visualStyle: "Cinématique mélancolique sombre avec paroles en police néon clignotante"
    },
    viralPotential: {
      score: 97,
      trendingFactor: "Partage massif de citations tristes sur TikTok avec musique de fond",
      recommendedTags: ["#Rupture", "#CoeurBrise", "#SadRap", "#Orage", "#EmotionEngine"]
    }
  },
  {
    id: "espoir-solaire",
    prompt: "Renaissance spirituelle et soleil d'été ☀️",
    emotion: {
      primary: "Espoir radieux & Extase",
      intensity: "90%",
      tempo: 122,
      key: "La majeur (A Major)",
      vibes: ["Guérison", "Chaleur", "Liberté", "Nature"]
    },
    lyrics: {
      title: "L'Aube Dorée",
      style: "Afro-House spirituelle / Organic Pop",
      verse1: "La nuit la plus longue finit toujours par s'en aller\nLes premiers rayons viennent réchauffer ma peau\nJe respire enfin le vent de la liberté\nLes nuages s'écartent pour laisser place au renouveau.",
      chorus: "Regarde l'horizon qui s'enflamme d'or !\nNotre histoire ne fait que commencer encore\nChaque battement est un trésor\nNous sommes vivants, plus forts que la mort.",
      verse2: "Les oiseaux chantent la fin de la tempête\nLes arbres dansent au son de nos sourires\nJe laisse les regrets loin derrière ma tête\nPrêt à accueillir ce que l'avenir veut écrire.",
      hook: "Respire la lumière, sens la vibration..."
    },
    music: {
      genre: "Afro House & Organic Beats",
      bpm: 122,
      instruments: ["Kalimba électrique", "Flûte en bois", "Shakers naturels", "Basse ronde organique", "Pads solaires"],
      structure: ["Intro Kalimba", "Couplet Minimaliste", "Build-up Organique", "Drop Afro-House", "Refrain Solaire", "Outro Percussions"]
    },
    voice: {
      gender: "Féminin",
      tone: "Voix puissante, gospel, pleine de réverbération et d'harmonies lumineuses",
      accent: "Français avec accents du sud chaleureux"
    },
    video: {
      scene: "Un lever de soleil spectaculaire sur une falaise surplombant l'océan avec des vagues dorées",
      colorPalette: "Orange mandarine, jaune or, bleu turquoise",
      visualStyle: "Esthétique solaire, chaleureuse, grand angle cinématographique"
    },
    viralPotential: {
      score: 93,
      trendingFactor: "Vlogs de voyage, vidéos inspirantes du matin et transitions d'été",
      recommendedTags: ["#AfroHouse", "#GoodVibes Only", "#Inspiration", "#Ete2026", "#SoulWave"]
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
    snippet: `def generate_lyrics(emotion_data, style):\n    prompt = f"Write viral lyrics. Emotion: {emotion_data.primary}, Vibe: {style}"\n    raw_text = LLMAgent.generate(prompt, temperature=0.85)\n    return parse_to_song_structure(raw_text)`
  },
  {
    id: "music",
    name: "Music AI",
    role: "Compose la structure instrumentale, définit le tempo (BPM), la tonalité et génère les pistes d'instruments.",
    tech: "AudioCraft (MusicGen) fine-tuned + Diffusions MIDI symboliques propriétaires.",
    optimizations: "Séparation automatique en stems de haute qualité (MP3, WAV, MIDI) et cohérence harmonique.",
    input: "BPM + Tonalité + Liste d'instruments + Profil émotionnel",
    output: "Fichiers stems audio multitrack séparés (Drums, Bass, Synths, FX)",
    snippet: `async def generate_instrumental(bpm, key, instruments):\n    midi_structure = generate_midi_backbone(bpm, key)\n    stems = await MusicGenWorker.render_stems(midi_structure, instruments)\n    return stems  # Returns dict of URLs`
  },
  {
    id: "voice",
    name: "Singing Voice AI",
    role: "Transforme les paroles écrites en chant réaliste avec la bonne intonation et l'émotion demandée.",
    tech: "VITS / So-Vits-SVC 4.0 & Fish Speech custom models.",
    optimizations: "Contrôle micro-tonal de la justesse, souffle artificiel réaliste, vibrato contrôlé par l'émotion.",
    input: "Lyrics + Guide mélodique MIDI + Modèle de voix choisi + Intensité",
    output: "Piste vocale lead claire + chœurs harmoniques (stems de chant)",
    snippet: `def synthesize_singing(lyrics, voice_model, emotional_profile):\n    guide_melody = generate_vocal_melody_line(lyrics, emotional_profile)\n    vocal_wav = SoVitsSVC.synthesize(text=lyrics, melody=guide_melody, voice=voice_model)\n    return vocal_wav`
  },
  {
    id: "emotion",
    name: "Emotion Engine",
    role: "Le chef d'orchestre de la sensibilité. Ajuste dynamiquement tous les paramètres de production en fonction du sentiment.",
    tech: "Neural Valence-Arousal Mapping (VAD Model) & Rules Engine basé sur la psychoacoustique.",
    optimizations: "Ajustement automatique du tempo (un tempo plus lent pour la tristesse), de la tonalité (mineur pour le spleen, majeur pour la joie) et de la saturation harmonique.",
    input: "Texte libre de l'utilisateur (ex: 'Je pense à ma mère...')",
    output: "Vecteur d'émotion standardisé (Valence, Arousal, Dominance) + Paramètres de production recommandés",
    snippet: `def analyze_emotion(user_prompt):\n    sentiment = NLPClassifier.predict_valence_arousal(user_prompt)\n    return {\n        "tempo": calculate_ideal_bpm(sentiment),\n        "scale": "minor" if sentiment.valence < 0.4 else "major",\n        "intensity": sentiment.arousal\n    }`
  },
  {
    id: "mixing",
    name: "Mixing & Mastering AI",
    role: "Fusionne l'instrumental, la voix lead et les chœurs pour en faire une piste homogène et puissante.",
    tech: "Deep Learning Audio Processing pipeline (basé sur des DSPs neuronaux).",
    optimizations: "Égalisation dynamique, compression sidechain (la voix baisse légèrement le volume de la musique pour rester audible), réverbération spatiale et mastering final aux normes streaming (-14 LUFS).",
    input: "Stems de musique + Stems de voix + Métadonnées de mastering",
    output: "Fichier audio final stéréo masterisé (WAV 24-bit / MP3 320kbps)",
    snippet: `def master_audio(stems_dict):\n    mixed_audio = DSP.sidechain_compress(stems_dict['vocals'], stems_dict['instruments'])\n    final_master = DSP.apply_limiting(mixed_audio, target_lufs=-14.0)\n    return final_master`
  },
  {
    id: "video",
    name: "Video Generator AI",
    role: "Génère un clip vidéo vertical immersif ou un visualizer rythmé avec affichage synchronisé des paroles.",
    tech: "Stable Diffusion XL (Turbo) en boucle temporelle + FFmpeg Lyrics Overlay Engine.",
    optimizations: "Format vertical 9:16 idéal pour TikTok, Reels et YouTube Shorts, synchronisation parfaite avec les kicks de la batterie.",
    input: "Fichier audio final + Lyrics + Style visuel + Thématique d'ambiance",
    output: "Vidéo MP4 HD verticale avec sous-titres animés intégrés",
    snippet: `async def generate_lyric_video(audio_url, lyrics, visual_prompt):\n    frames = await SDXLWorker.generate_loop(visual_prompt, fps=24)\n    video_file = FFmpeg.overlay_lyrics_and_audio(frames, audio_url, lyrics)\n    return video_file`
  },
  {
    id: "recommendation",
    name: "Recommendation AI",
    role: "Analyse en continu les tendances mondiales pour suggérer des optimisations de viralité avant le rendu final.",
    tech: "Social Trend Scraping & Graph Neural Networks analysant les classements Spotify et TikTok.",
    optimizations: "Prédictions de scores de viralité, hashtags recommandés et hooks temporels (ex: placer le refrain dès la 5ème seconde).",
    input: "Structure finale de la chanson + Paroles + Thématique",
    output: "Rapport de viralité + Score sur 100 + Recommandations d'optimisations marketing",
    snippet: `def score_viral_potential(lyrics, music_features):\n    current_trends = TrendTracker.get_latest_tiktok_trends()\n    score = compare_features(lyrics, music_features, current_trends)\n    return {\n        "viral_score": score,\n        "best_hashtags": generate_tags(lyrics, current_trends)\n    }`
  }
];

export const ARCHITECTURE_STEPS = [
  {
    id: "user",
    title: "1. Utilisateur",
    description: "Saisit une phrase ou une émotion (ex: 'Je pense à ma mère...') via l'application web ou mobile.",
    tech: "React / Next.js / Tailwind CSS",
    payload: `{\n  "prompt": "Je pense à ma mère...",\n  "user_tier": "premium",\n  "desired_lang": "fr"\n}`
  },
  {
    id: "frontend",
    title: "2. Frontend App",
    description: "Valide les données, ouvre un canal WebSocket avec le backend pour les notifications en temps réel.",
    tech: "Vite + TypeScript / React Native",
    payload: `// Connexion WebSocket\nconst socket = new WebSocket('wss://api.soulwave.ai/v1/generator/ws');\nsocket.send(JSON.stringify({ action: 'start', prompt: '...' }));`
  },
  {
    id: "gateway",
    title: "3. API Gateway & Auth",
    description: "Gère l'authentification JWT, vérifie les quotas de l'utilisateur et gère le Rate Limiting.",
    tech: "Traefik / Kong / AWS API Gateway",
    payload: `{\n  "status": "authorized",\n  "remaining_quota": 48,\n  "rate_limit_reset": "in_22_minutes"\n}`
  },
  {
    id: "orchestrator",
    title: "4. AI Orchestrator (Le Cerveau)",
    description: "Le composant central. Reçoit la requête, interroge l'Emotion Engine en premier, puis distribue le travail aux Workers spécialisés en parallèle ou séquentiel.",
    tech: "Python FastAPI + LangGraph / Celery Queue",
    payload: `{\n  "session_id": "sw_987654321",\n  "execution_graph": ["emotion", "lyrics", "music", "voice", "mixing", "video", "recommendation"],\n  "current_step": "emotion_analysis"\n}`
  },
  {
    id: "workers",
    title: "5. AI Workers Spécialisés",
    description: "Un ensemble de microservices GPU isolés. Chaque modèle fait UNE seule tâche ultra-spécifique, évitant les surcharges mémoires.",
    tech: "Python Workers + PyTorch / Docker / Nvidia Triton Inference Server",
    payload: `{\n  "workers_status": {\n    "lyrics_ai": "completed",\n    "music_ai": "rendering_stems",\n    "voice_ai": "pending_instrumental",\n    "emotion_engine": "completed"\n  }\n}`
  },
  {
    id: "storage",
    title: "6. Storage & CDN",
    description: "Sauvegarde les pistes audio brutes (stems), le mix final WAV/MP3 et le clip MP4 sur un stockage objet haut débit.",
    tech: "Amazon S3 / Cloudflare R2 + Cloudflare CDN",
    payload: `{\n  "audio_url": "https://cdn.soulwave.ai/exports/sw_987.mp3",\n  "video_url": "https://cdn.soulwave.ai/exports/sw_987_vertical.mp4",\n  "stems_zip": "https://cdn.soulwave.ai/exports/sw_987_stems.zip"\n}`
  },
  {
    id: "export",
    title: "7. Export Final",
    description: "Renvoie les liens à l'utilisateur, déclenche le webhook de notification et met à jour l'historique utilisateur.",
    tech: "PostgreSQL Database / Webhook Push",
    payload: `{\n  "success": true,\n  "project_id": "proj_abc123",\n  "duration_seconds": 42.8,\n  "download_ready": true\n}`
  }
];
