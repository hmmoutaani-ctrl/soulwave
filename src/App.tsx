import React, { useState, useEffect, useRef } from "react";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Sparkles, 
  Layers, 
  Music, 
  Mic, 
  Sliders, 
  Video, 
  Cpu, 
  Database, 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  Code, 
  Zap, 
  DollarSign, 
  Layers3,
  Server,
  Download,
  Info
} from "lucide-react";
import { PRESETS, WORKERS, ARCHITECTURE_STEPS, SongPreset } from "./data";

import { DEVOPS_TEMPLATES } from "./devopsTemplates";
import { packageSoulWaveZip } from "./zipService";

export default function App() {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<"playground" | "architecture" | "workers" | "calculator" | "devops">("playground");
  const [selectedDevopsFile, setSelectedDevopsFile] = useState<string>("docker-compose.yml");
  const [isZipping, setIsZipping] = useState<boolean>(false);

  const handleDownloadZip = async () => {
    try {
      setIsZipping(true);
      const blob = await packageSoulWaveZip();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "soulwave-orchestrator-app.zip";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Erreur lors de la création du ZIP", err);
      alert("Une erreur est survenue lors de l'archivage du projet.");
    } finally {
      setIsZipping(false);
    }
  };
  
  // Simulator State
  const [selectedPresetId, setSelectedPresetId] = useState<string>("maman");
  const [customPrompt, setCustomPrompt] = useState<string>("");
  const [emotionStrength, setEmotionStrength] = useState<number>(85);
  const [voiceModel, setVoiceModel] = useState<"Féminin" | "Masculin" | "Hybride">("Féminin");
  const [architectureMode, setArchitectureMode] = useState<"monolith" | "orchestrator">("orchestrator");
  
  // Simulation execution state
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simulationProgress, setSimulationProgress] = useState<number>(0);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(-1);
  const [logs, setLogs] = useState<string[]>([]);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  
  // Generated output state
  const [currentSong, setCurrentSong] = useState<SongPreset>(PRESETS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [activeLyricsIndex, setActiveLyricsIndex] = useState<number>(0);
  
  // Stems audio mixer state
  const [stems, setStems] = useState({
    vocals: true,
    drums: true,
    synth: true,
    bass: true,
    fx: true
  });
  
  // Active Interactive Nodes
  const [selectedArchNode, setSelectedArchNode] = useState<string>("orchestrator");
  const [selectedWorkerId, setSelectedWorkerId] = useState<string>("emotion");
  
  // Cost Calculator State
  const [songsPerMonth, setSongsPerMonth] = useState<number>(10000);
  const [monetizationTier, setMonetizationTier] = useState<"free" | "premium" | "enterprise">("premium");
  
  // Interval references for simulation
  const simTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const playIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load selected preset data
  const handlePresetSelect = (id: string) => {
    const found = PRESETS.find(p => p.id === id);
    if (found) {
      setSelectedPresetId(id);
      setCurrentSong(found);
      setCustomPrompt("");
      setVoiceModel(found.voice.gender);
      // Reset simulator if not running
      if (!isSimulating) {
        setIsPlaying(false);
        setCurrentTime(0);
        setActiveLyricsIndex(0);
        setLogs([`[SYSTEM] Prêt pour simuler l'orchestration de : "${found.prompt}"`]);
        setCompletedSteps([]);
        setActiveStepIndex(-1);
        setSimulationProgress(0);
      }
    }
  };

  // Custom prompt submit
  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;

    // Create a dynamic custom preset
    const customPreset: SongPreset = {
      id: "custom",
      prompt: customPrompt,
      emotion: {
        primary: "Mix Émotionnel Personnalisé",
        intensity: `${emotionStrength}%`,
        tempo: Math.floor(65 + Math.random() * 75),
        key: ["La mineur", "Do majeur", "Fa mineur", "Mi mineur"][Math.floor(Math.random() * 4)],
        vibes: ["Sur-mesure", "Intensité " + emotionStrength + "%", "Inspiré"]
      },
      lyrics: {
        title: `Écho de : "${customPrompt.substring(0, 24)}..."`,
        style: "Moderne hybride",
        verse1: `Dans le silence de mes pensées captives\nJe cherche l'écho de cette phrase que j'écris\n${customPrompt}\nEt les ondes s'élèvent sous la lueur tardive.`,
        chorus: "C'est l'appel de l'orchestre mécanique\nQui transforme nos pleurs en hymne harmonique\nUne onde de choc, un cri magnétique\nSoulWave murmure notre destin poétique.",
        verse2: "Les processeurs tournent en rythme synchrone\nDécoupant le signal en mille éclats dorés\nChaque worker spécialisé pose sa couronne\nSur les émotions que tu as osé libérer.",
        hook: `Vibration programmée à ${emotionStrength}% de puissance.`
      },
      music: {
        genre: "Electro-Pop Hybride customisée",
        bpm: Math.floor(70 + Math.random() * 60),
        instruments: ["Synthétiseur analogique", "Sub Basses", "Batterie hybride", "Harmonies vocales IA"],
        structure: ["Intro Émotionnelle", "Couplet 1", "Refrain", "Pont Instrumental", "Outro"]
      },
      voice: {
        gender: voiceModel,
        tone: voiceModel === "Féminin" ? "Soprano expressive" : voiceModel === "Masculin" ? "Baryton intimiste" : "Voix androïde texturée",
        accent: "Universel"
      },
      video: {
        scene: `Visualiseur de fréquences audio génératives avec textures de fluides réagissant à l'émotion (${customPrompt})`,
        colorPalette: emotionStrength > 60 ? "Teintes de rouge et magenta électriques" : "Bleu glacier et violet profond",
        visualStyle: "Abstrait génératif 9:16 vertical loop"
      },
      viralPotential: {
        score: Math.floor(82 + Math.random() * 18),
        trendingFactor: "Niche émotionnelle à forte résonance",
        recommendedTags: ["#SoulWaveCustom", "#EmotionToSong", "#CyberMusic", "#IAOrchestrator"]
      }
    };

    setCurrentSong(customPreset);
    startSimulation(customPreset);
  };

  // Run the full step-by-step orchestrator simulation
  const startSimulation = (targetSong: SongPreset = currentSong) => {
    if (isSimulating) return;
    
    setIsSimulating(true);
    setIsPlaying(false);
    setCurrentTime(0);
    setActiveLyricsIndex(0);
    setSimulationProgress(0);
    setActiveStepIndex(0);
    setCompletedSteps([]);
    
    const timestamp = () => {
      const now = new Date();
      return `[${now.toTimeString().split(' ')[0]}]`;
    };

    if (architectureMode === "monolith") {
      // Monolith simulation sequence (Heavy load, bottlenecks, memory limits, no stems isolation)
      const newLogs = [
        `${timestamp()} [SYSTEM] ⚠️ Mode MONOLITHE activé : Lancement d'un gros conteneur unique (80 Go VRAM).`,
        `${timestamp()} [SYSTEM] ⏳ Mise en file d'attente globale. GPU alloué occupé par un autre utilisateur...`,
      ];
      setLogs(newLogs);

      let step = 0;
      const runMonolithStep = () => {
        const time = timestamp();
        if (step === 0) {
          setLogs(prev => [
            ...prev,
            `${time} [MONOLITHE] 🔋 Chargement des poids multimodaux en cours... (15 secondes estimées)`,
            `${time} [MONOLITHE] ❌ Alerte : Surcharge mémoire VRAM évitée de justesse. Page swapping activé.`
          ]);
          setSimulationProgress(25);
          step++;
          simTimeoutRef.current = setTimeout(runMonolithStep, 2500);
        } else if (step === 1) {
          setLogs(prev => [
            ...prev,
            `${time} [MONOLITHE] 📝 Génération simultanée du texte, de l'audio et des voix par le même réseau neuronal...`,
            `${time} [MONOLITHE] ⚠️ Impossible d'isoler les instruments (stems) ! Le modèle produit un flux audio unique pré-mélangé.`,
            `${time} [MONOLITHE] ⚠️ La voix et la musique souffrent de distorsion croisée.`
          ]);
          setSimulationProgress(50);
          step++;
          simTimeoutRef.current = setTimeout(runMonolithStep, 3000);
        } else if (step === 2) {
          setLogs(prev => [
            ...prev,
            `${time} [MONOLITHE] 🎥 Lancement de la génération vidéo 9:16 séquentielle (le GPU attendait la fin du calcul audio).`,
            `${time} [MONOLITHE] ⚠️ Vitesse de rendu ralentie à 4 FPS due à l'empreinte mémoire du modèle audio.`
          ]);
          setSimulationProgress(75);
          step++;
          simTimeoutRef.current = setTimeout(runMonolithStep, 2500);
        } else {
          setIsSimulating(false);
          setSimulationProgress(100);
          setLogs(prev => [
            ...prev,
            `${time} [MONOLITHE] 🏆 Rendu terminé avec de fortes contraintes.`,
            `${time} [SYSTEM] Rendu monolithique total effectué en 29.5s. Les contrôles de stems audio seront bloqués.`
          ]);
          setIsPlaying(true);
        }
      };
      simTimeoutRef.current = setTimeout(runMonolithStep, 1500);

    } else {
      // SoulWave Hybrid OS simulation sequence (Dynamic parallel microservices)
      const newLogs = [
        `${timestamp()} [ORCHESTRATOR] ⚡ Initialisation de la requête pour "${targetSong.prompt}"`,
        `${timestamp()} [ORCHESTRATOR] 🎯 Allocation dynamique des GPU workers en cours...`,
      ];
      setLogs(newLogs);

      let step = 0;
      const runNextStep = () => {
        if (step > 6) {
          setIsSimulating(false);
          setSimulationProgress(100);
          setLogs(prev => [
            ...prev,
            `${timestamp()} [ORCHESTRATOR] 🏆 TOUTES LES TÂCHES ONT ÉTÉ TRAITÉES EN PARALLÈLE/SÉQUENTIEL AVEC SUCCÈS !`,
            `${timestamp()} [SYSTEM] Audio masterisé (.mp3) et clip vidéo (.mp4) générés en 11.2s. Stems isolés prêts.`
          ]);
          // Auto play generated result
          setIsPlaying(true);
          return;
        }

        setActiveStepIndex(step);
        setSimulationProgress(Math.floor(((step + 1) / 7) * 100));

        const time = timestamp();
        
        switch (step) {
          case 0:
            setLogs(prev => [
              ...prev,
              `${time} [EMOTION ENGINE] 🧠 Analyse sémantique: Intensité émotionnelle de ${targetSong.emotion.intensity} détectée.`,
              `${time} [EMOTION ENGINE] Config réglée sur: ${targetSong.emotion.primary}. Tonalité idéale proposée: ${targetSong.emotion.key}.`
            ]);
            setCompletedSteps(prev => [...prev, "emotion"]);
            break;
          case 1:
            setLogs(prev => [
              ...prev,
              `${time} [LYRICS AI] ✍️ Rédaction des paroles. Titre généré: "${targetSong.lyrics.title}".`,
              `${time} [LYRICS AI] Intégration de hooks mémorables et rimes pour le style "${targetSong.lyrics.style}".`
            ]);
            setCompletedSteps(prev => [...prev, "lyrics"]);
            break;
          case 2:
            setLogs(prev => [
              ...prev,
              `${time} [MUSIC AI] 🎹 Génération du squelette musical à ${targetSong.music.bpm} BPM.`,
              `${time} [MUSIC AI] Synthèse de 4 stems distincts: ${targetSong.music.instruments.join(', ')}.`
            ]);
            setCompletedSteps(prev => [...prev, "music"]);
            break;
          case 3:
            setLogs(prev => [
              ...prev,
              `${time} [SINGING VOICE AI] 🎤 Synthèse vocale avec le modèle Vocal ${voiceModel}.`,
              `${time} [SINGING VOICE AI] Application du timbre "${targetSong.voice.tone}" avec intonation réaliste.`
            ]);
            setCompletedSteps(prev => [...prev, "voice"]);
            break;
          case 4:
            setLogs(prev => [
              ...prev,
              `${time} [MIXING/MASTERING AI] 🎛️ Traitement DSP. Auto-mixage des stems et égalisation dynamique de la voix lead.`,
              `${time} [MIXING/MASTERING AI] Limitation à -14 LUFS cible pour Spotify, Apple Music & TikTok.`
            ]);
            setCompletedSteps(prev => [...prev, "mixing"]);
            break;
          case 5:
            setLogs(prev => [
              ...prev,
              `${time} [VIDEO GENERATOR AI] 🎬 Lancement du rendu du clip vidéo vertical (9:16). Scene: "${targetSong.video.scene.substring(0, 60)}..."`,
              `${time} [VIDEO GENERATOR AI] Palette colorimétrique appliquée: ${targetSong.video.colorPalette}.`
            ]);
            setCompletedSteps(prev => [...prev, "video"]);
            break;
          case 6:
            setLogs(prev => [
              ...prev,
              `${time} [RECOMMENDATION AI] 📈 Analyse de viralité effectuée. Score de performance estimé: ${targetSong.viralPotential.score}/100.`,
              `${time} [RECOMMENDATION AI] Hashtags conseillés: ${targetSong.viralPotential.recommendedTags.join(' ')}`
            ]);
            setCompletedSteps(prev => [...prev, "recommendation"]);
            break;
        }

        step++;
        simTimeoutRef.current = setTimeout(runNextStep, 900); // Speeds up the playground simulator to 900ms per step
      };

      // Trigger sequential steps simulating workers
      simTimeoutRef.current = setTimeout(runNextStep, 800);
    }
  };

  // Stop current simulation
  const resetSimulation = () => {
    if (simTimeoutRef.current) clearTimeout(simTimeoutRef.current);
    setIsSimulating(false);
    setSimulationProgress(0);
    setActiveStepIndex(-1);
    setCompletedSteps([]);
    setIsPlaying(false);
    setCurrentTime(0);
    setActiveLyricsIndex(0);
    setLogs([`[SYSTEM] Réinitialisation. Prêt à lancer une nouvelle orchestration.`]);
  };

  // Mock audio player timer and active lyrics line change
  useEffect(() => {
    if (isPlaying) {
      playIntervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          const next = prev + 1;
          // Rotate lyrics lines
          if (next % 6 === 0) {
            setActiveLyricsIndex(p => (p + 1) % 4);
          }
          return next > 30 ? 0 : next; // loop after 30 seconds mock length
        });
      }, 1000);
    } else {
      if (playIntervalRef.current) clearInterval(playIntervalRef.current);
    }

    return () => {
      if (playIntervalRef.current) clearInterval(playIntervalRef.current);
    };
  }, [isPlaying]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (simTimeoutRef.current) clearTimeout(simTimeoutRef.current);
    };
  }, []);

  // Calculate audio wave height modifier based on unmuted stems count
  const getUnmutedCount = () => {
    return Object.values(stems).filter(Boolean).length;
  };

  // Cost simulator formulas
  const calculateCosts = () => {
    // Monolithic approach: Single heavy model instance (e.g. running multiple tasks on single high-end GPU A100 per generation)
    // Coût moyen par génération monolithique : ~0.45$ (lenteur, gaspillage de ressources idle)
    const monolithicCost = songsPerMonth * 0.48;
    
    // SoulWave Orchestration + Specialized Workers approach:
    // Only call specific workers when needed. Shorter execution time, light GPU instances, queues and warm pools.
    // Coût moyen par génération optimisée : ~0.08$
    const optimizedCost = songsPerMonth * 0.09;
    
    const savings = monolithicCost - optimizedCost;
    const timeSavedHours = Math.round((songsPerMonth * 180 - songsPerMonth * 42) / 3600); // 180s monolith vs 42s optimized

    return {
      monolithicCost: Math.round(monolithicCost),
      optimizedCost: Math.round(optimizedCost),
      savings: Math.round(savings),
      timeSavedHours
    };
  };

  const costResults = calculateCosts();

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col selection:bg-cyan-500 selection:text-black">
      
      {/* Top Banner: Status Indicators of the Live Cloud System */}
      <div className="bg-gray-900 border-b border-gray-800 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-4 justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-gray-300 font-medium font-mono">SoulWave AI Orchestrator : <span className="text-emerald-400 font-bold">ACTIF (v2.4)</span></span>
          </div>
          <div className="flex items-center gap-4 text-gray-400">
            <span className="hidden sm:inline font-mono">⚡ GPU Cluster Auto-Scaling: <span className="text-cyan-400 font-medium">99.8% Efficacité</span></span>
            <span className="font-mono">📦 Workers Actifs: <span className="text-violet-400 font-medium">7/7 Spécialisés</span></span>
            <span className="hidden md:inline font-mono">🚀 Rendu Moyen: <span className="text-cyan-400 font-medium">11.2s</span></span>
          </div>
          <div className="flex items-center gap-1.5 bg-gray-800/80 px-2 py-0.5 rounded text-[10px] border border-gray-700 text-cyan-300">
            <Cpu className="w-3 h-3 text-cyan-400" />
            FastAPI + LangGraph + Triton GPU
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur sticky top-0 z-40 px-4 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500 rounded-lg blur-md opacity-40"></div>
              <div className="relative bg-gradient-to-br from-cyan-500 via-indigo-500 to-violet-600 p-2.5 rounded-lg shadow-lg flex items-center justify-center">
                <Layers className="w-6 h-6 text-white animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-cyan-300 to-violet-400 bg-clip-text text-transparent">SoulWave</span>
                <span className="bg-cyan-500/10 text-cyan-300 text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded border border-cyan-500/30">Orchestrator Architecture</span>
              </div>
              <p className="text-xs text-gray-400">Le système émotionnel IA de création musicale mondiale</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex flex-wrap p-1 bg-gray-900 rounded-lg border border-gray-800">
            <button
              onClick={() => setActiveTab("playground")}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-all flex items-center gap-2 ${
                activeTab === "playground"
                  ? "bg-cyan-500 text-black shadow-lg"
                  : "text-gray-300 hover:text-white hover:bg-gray-800"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Playground & Émotion-to-Song
            </button>
            <button
              onClick={() => setActiveTab("architecture")}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-all flex items-center gap-2 ${
                activeTab === "architecture"
                  ? "bg-cyan-500 text-black shadow-lg"
                  : "text-gray-300 hover:text-white hover:bg-gray-800"
              }`}
            >
              <Layers3 className="w-3.5 h-3.5" />
              Modèle d'Architecture
            </button>
            <button
              onClick={() => setActiveTab("workers")}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-all flex items-center gap-2 ${
                activeTab === "workers"
                  ? "bg-cyan-500 text-black shadow-lg"
                  : "text-gray-300 hover:text-white hover:bg-gray-800"
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              Workers Spécialisés (7)
            </button>
            <button
              onClick={() => setActiveTab("calculator")}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-all flex items-center gap-2 ${
                activeTab === "calculator"
                  ? "bg-cyan-500 text-black shadow-lg"
                  : "text-gray-300 hover:text-white hover:bg-gray-800"
              }`}
            >
              <DollarSign className="w-3.5 h-3.5" />
              Calculateur ROI & Scale
            </button>
            <button
              onClick={() => setActiveTab("devops")}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-all flex items-center gap-2 ${
                activeTab === "devops"
                  ? "bg-cyan-500 text-black shadow-lg"
                  : "text-gray-300 hover:text-white hover:bg-gray-800"
              }`}
            >
              <Server className="w-3.5 h-3.5" />
              Déploiement & DevOps
            </button>
          </nav>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-8">
        
        {/* Core Architecture Intro Section */}
        <section className="bg-gradient-to-r from-gray-900 via-gray-900 to-indigo-950/40 p-6 rounded-2xl border border-gray-800 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent pointer-events-none" />
          <div className="absolute left-1/4 top-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-400/10 text-cyan-300 border border-cyan-400/20">
                <Sparkles className="w-3.5 h-3.5" /> Modèle Stratégique IA Gagnant
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Pourquoi l'approche <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">“Orchestrateur + Workers Spécialisés”</span> est la seule viable
              </h1>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Créer une musique avec paroles, mélodie, voix chantée et vidéo requiert de l'audio haute fidélité, de l'émotion et de la vidéo HD. Un modèle d'IA unique monolithique serait trop lourd, lent et extrêmement coûteux à scaler. SoulWave découpe le travail : <strong>chaque IA effectue une seule mission précise sous le contrôle d'un orchestrateur central.</strong>
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-gray-950/60 p-3 rounded-lg border border-gray-800">
                  <div className="text-xs text-gray-400">Scalabilité</div>
                  <div className="text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    GPU Autoscaling
                  </div>
                  <div className="text-[10px] text-gray-500 mt-1">Chaque worker se scale à la demande</div>
                </div>

                <div className="bg-gray-950/60 p-3 rounded-lg border border-gray-800">
                  <div className="text-xs text-gray-400">Coûts d'Inférence</div>
                  <div className="text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    Réduits de 80%
                  </div>
                  <div className="text-[10px] text-gray-500 mt-1">Pas de ressource GPU gaspillée</div>
                </div>

                <div className="bg-gray-950/60 p-3 rounded-lg border border-gray-800">
                  <div className="text-xs text-gray-400">Qualité du rendu</div>
                  <div className="text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    Haute Fidélité Stems
                  </div>
                  <div className="text-[10px] text-gray-500 mt-1">Mastering et Voix isolés</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-gray-950 p-4 rounded-xl border border-gray-800 space-y-3">
              <h3 className="text-sm font-bold tracking-wider text-gray-300 uppercase">Aperçu du Flux de Travail</h3>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2 rounded bg-cyan-950/40 border border-cyan-800/40">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-cyan-400 text-black flex items-center justify-center font-bold text-[10px]">1</span>
                    <span className="text-gray-300 font-medium">Emotion Engine</span>
                  </div>
                  <span className="text-cyan-400 text-[10px]">Calcule la Vibe</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-indigo-950/30 border border-indigo-900/30">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-indigo-400 text-black flex items-center justify-center font-bold text-[10px]">2</span>
                    <span className="text-gray-300 font-medium">Lyrics & Music AI</span>
                  </div>
                  <span className="text-indigo-400 text-[10px]">Paroles & Partition</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-violet-950/30 border border-violet-900/30">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-violet-400 text-black flex items-center justify-center font-bold text-[10px]">3</span>
                    <span className="text-gray-300 font-medium">Singing Voice AI</span>
                  </div>
                  <span className="text-violet-400 text-[10px]">Interprétation vocale</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-fuchsia-950/30 border border-fuchsia-900/30">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-fuchsia-400 text-black flex items-center justify-center font-bold text-[10px]">4</span>
                    <span className="text-gray-300 font-medium">Mixing & Video AI</span>
                  </div>
                  <span className="text-fuchsia-400 text-[10px]">Mastering & Clip 9:16</span>
                </div>
              </div>
              <button 
                onClick={() => setActiveTab("architecture")}
                className="w-full text-center text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors pt-1 block"
              >
                Inspecter le schéma technique →
              </button>
            </div>
          </div>
        </section>

        {/* Tab 1: PLAYGROUND & SIMULATOR */}
        {activeTab === "playground" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Input Config Panel (Left) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Preset Selector */}
              <div className="bg-gray-900 p-5 rounded-xl border border-gray-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-md font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    Fonctionnalité : "Emotion-to-Song"
                  </h3>
                  <span className="bg-emerald-500/10 text-emerald-400 text-[11px] px-2 py-0.5 rounded font-mono">
                    Générateur Connecté
                  </span>
                </div>
                
                {/* Working Interactive Architecture Switcher */}
                <div className="bg-gray-950 p-3 rounded-lg border border-gray-800 space-y-2">
                  <span className="text-[10px] uppercase font-mono text-gray-400 block font-semibold">
                    CHOISIR L'ARCHITECTURE DE DÉMO À SIMULER :
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setArchitectureMode("monolith");
                        resetSimulation();
                      }}
                      className={`py-2 px-3 rounded text-[11px] font-bold transition-all border flex flex-col items-center justify-center text-center ${
                        architectureMode === "monolith"
                          ? "bg-red-950/80 border-red-500 text-red-300 font-extrabold"
                          : "bg-gray-900 border-gray-800 text-gray-400 hover:text-gray-200"
                      }`}
                    >
                      <span>❌ Monolithe Unique</span>
                      <span className="text-[8px] opacity-80 font-normal mt-0.5">Lent, coûteux, mono-piste</span>
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => {
                        setArchitectureMode("orchestrator");
                        resetSimulation();
                      }}
                      className={`py-2 px-3 rounded text-[11px] font-bold transition-all border flex flex-col items-center justify-center text-center ${
                        architectureMode === "orchestrator"
                          ? "bg-cyan-950/80 border-cyan-500 text-cyan-300 font-extrabold"
                          : "bg-gray-900 border-gray-800 text-gray-400 hover:text-gray-200"
                      }`}
                    >
                      <span>✅ Orchestrateur IA OS</span>
                      <span className="text-[8px] opacity-80 font-normal mt-0.5">Rapide, économique, stems</span>
                    </button>
                  </div>
                  
                  {architectureMode === "monolith" ? (
                    <div className="text-[9px] text-red-400/90 leading-tight bg-red-950/30 p-2 rounded border border-red-900/30">
                      ⚠️ <strong>Limitation démo :</strong> Pas de réglage de stems séparés (les volumes seront verrouillés car le monolithe fusionne l'audio). Le rendu prendra plus de temps.
                    </div>
                  ) : (
                    <div className="text-[9px] text-cyan-400/90 leading-tight bg-cyan-950/30 p-2 rounded border border-cyan-900/30">
                      🚀 <strong>Optimisation :</strong> Vous pourrez ajuster le volume individuel des pistes (stems de chant, batterie, basses) après génération !
                    </div>
                  )}
                </div>

                <p className="text-xs text-gray-400">
                  Sélectionnez une émotion ou tapez votre phrase ci-dessous pour tester l'architecture sélectionnée.
                </p>

                {/* Preset Chips */}
                <div className="space-y-2">
                  <span className="text-xs text-gray-400 block font-semibold">Exemples de prompts émotionnels :</span>
                  <div className="grid grid-cols-1 gap-2">
                    {PRESETS.map((p) => {
                      const isSelected = selectedPresetId === p.id && !customPrompt;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => handlePresetSelect(p.id)}
                          className={`w-full text-left p-3 rounded-lg text-xs transition-all border flex items-center justify-between ${
                            isSelected
                              ? "bg-cyan-950/60 border-cyan-500/70 text-white font-medium"
                              : "bg-gray-950 hover:bg-gray-800 border-gray-800 text-gray-300"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-base">
                              {p.id === "maman" ? "👵" : p.id === "tokyo-rain" ? "🏙️" : p.id === "rage-cyberpunk" ? "⚡" : p.id === "broken-heart" ? "⛈️" : "☀️"}
                            </span>
                            <div>
                              <div className="font-semibold">{p.prompt}</div>
                              <div className="text-[10px] text-gray-400 mt-0.5">Vibe: {p.emotion.primary} ({p.music.genre})</div>
                            </div>
                          </div>
                          <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-cyan-400" : "text-gray-600"}`} />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative my-4 flex items-center justify-center">
                  <span className="absolute bg-gray-900 px-3 text-xs text-gray-500 uppercase tracking-widest font-mono">OU TAPER VOTRE PROMPT DÉDIÉ</span>
                  <hr className="w-full border-gray-800" />
                </div>

                {/* Custom Prompt Form */}
                <form onSubmit={handleCustomSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                      Rédiger l'état d'esprit libre :
                    </label>
                    <textarea
                      value={customPrompt}
                      onChange={(e) => setCustomPrompt(e.target.value)}
                      placeholder="Exemple: Je regarde les lumières s'éteindre sur la côte après la fête..."
                      className="w-full bg-gray-950 text-gray-200 border border-gray-800 rounded-lg p-3 text-xs focus:ring-1 focus:ring-cyan-500 focus:outline-none placeholder-gray-600 min-h-[70px]"
                    />
                  </div>

                  {/* Tuning settings */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-400 mb-1">
                        Intensité émotionnelle
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={emotionStrength}
                          onChange={(e) => setEmotionStrength(Number(e.target.value))}
                          className="w-full accent-cyan-400 bg-gray-800 rounded-lg appearance-none h-1"
                        />
                        <span className="text-xs text-cyan-300 font-mono w-8 text-right font-bold">{emotionStrength}%</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-gray-400 mb-1">
                        Modèle de Voix IA
                      </label>
                      <select
                        value={voiceModel}
                        onChange={(e) => setVoiceModel(e.target.value as any)}
                        className="w-full bg-gray-950 text-xs text-gray-200 border border-gray-800 rounded p-1.5 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                      >
                        <option value="Féminin">Féminin (Soprano)</option>
                        <option value="Masculin">Masculin (Baryton)</option>
                        <option value="Hybride">Hybride (Synth/Cyber)</option>
                      </select>
                    </div>
                  </div>

                  {/* Trigger buttons */}
                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      disabled={isSimulating}
                      className="flex-1 bg-gradient-to-r from-cyan-400 to-indigo-500 text-black hover:from-cyan-300 hover:to-indigo-400 font-bold py-2.5 px-4 rounded-lg text-xs transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-40"
                    >
                      <Sparkles className="w-4 h-4 animate-spin text-black shrink-0" />
                      Générer en 60s (Simuler)
                    </button>
                    
                    {isSimulating && (
                      <button
                        type="button"
                        onClick={resetSimulation}
                        className="bg-red-950 text-red-400 border border-red-800/60 px-3 py-2 rounded-lg text-xs hover:bg-red-900 transition-colors"
                        title="Arrêter la génération"
                      >
                        Annuler
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* LIVE ORCHESTRATOR MONITOR LOGS */}
              <div className="bg-gray-900 p-5 rounded-xl border border-gray-800 space-y-3 font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-300 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    Console de l'Orchestrateur (FastAPI)
                  </span>
                  {isSimulating ? (
                    <span className="text-[10px] text-cyan-400 animate-pulse bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/40">Génération en cours...</span>
                  ) : (
                    <span className="text-[10px] text-gray-500 bg-gray-950 px-2 py-0.5 rounded">En attente</span>
                  )}
                </div>

                {/* Live Worker Step Indicator showing orchestration flow */}
                <div className="grid grid-cols-7 gap-1 bg-gray-950 p-1.5 rounded border border-gray-800 text-[8px] text-center font-mono">
                  {['emotion', 'lyrics', 'music', 'voice', 'mixing', 'video', 'recommendation'].map((wKey, idx) => {
                     const isCompleted = completedSteps.includes(wKey);
                     const isActive = activeStepIndex === idx;
                     return (
                       <div key={wKey} className={`py-1 rounded transition-all border ${
                         isActive ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/50 animate-pulse font-bold" :
                         isCompleted ? "bg-emerald-950/40 text-emerald-400 border-emerald-900/30 font-medium" :
                         "bg-gray-900/40 text-gray-600 border-transparent"
                       }`} title={`Worker : ${wKey}`}>
                         {wKey.substring(0, 4).toUpperCase()}
                       </div>
                     )
                  })}
                </div>

                <div className="bg-gray-950 p-3 rounded-lg border border-gray-800 text-[10px] text-gray-300 space-y-1.5 max-h-[180px] overflow-y-auto min-h-[140px]">
                  {logs.map((log, idx) => (
                    <div
                      key={idx}
                      className={`${
                        log.includes("[ORCHESTRATOR]")
                          ? "text-cyan-300"
                          : log.includes("[SYSTEM]")
                          ? "text-emerald-400 font-bold"
                          : log.includes("[MONOLITHE]")
                          ? "text-red-400 font-medium"
                          : log.includes("[EMOTION ENGINE]")
                          ? "text-yellow-200"
                          : log.includes("[LYRICS AI]")
                          ? "text-indigo-300"
                          : log.includes("[MUSIC AI]")
                          ? "text-purple-300"
                          : log.includes("[SINGING VOICE AI]")
                          ? "text-pink-300"
                          : log.includes("[VIDEO GENERATOR AI]")
                          ? "text-rose-300"
                          : log.includes("[RECOMMENDATION AI]")
                          ? "text-amber-300"
                          : "text-gray-400"
                      }`}
                    >
                      {log}
                    </div>
                  ))}
                  {isSimulating && (
                    <div className="flex items-center gap-1.5 italic animate-pulse">
                      {architectureMode === "monolith" ? (
                        <span className="text-red-400">⚠️ CPU/GPU saturés par le modèle de 80B...</span>
                      ) : (
                        <span className="text-cyan-400">⚡ Appel du prochain worker spécialisé...</span>
                      )}
                    </div>
                  )}
                </div>

                {/* Simulation progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>Progression du Pipeline IA :</span>
                    <span className="font-bold text-cyan-400">{simulationProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-950 h-2.5 rounded-full overflow-hidden border border-gray-800">
                    <div
                      className={`h-full transition-all duration-500 ${
                        architectureMode === "monolith" ? "bg-gradient-to-r from-red-600 to-orange-500" : "bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-600"
                      }`}
                      style={{ width: `${simulationProgress}%` }}
                    />
                  </div>
                </div>
              </div>

            </div>

            {/* Simulated Live Output & Player Panel (Right) */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
                <div className="bg-gradient-to-r from-cyan-950/60 to-purple-950/40 p-4 border-b border-gray-800 flex items-center justify-between">
                  <div>
                    <span className="bg-cyan-500/20 text-cyan-300 text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider">
                      MULTIMODAL OUTPUT PREVIEW
                    </span>
                    <h3 className="text-base font-bold text-white mt-1">
                      {isSimulating ? "Création en cours..." : currentSong.lyrics.title}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] text-gray-400">Viralité estimée</div>
                    <div className="text-sm font-extrabold text-cyan-400 font-mono">
                      {isSimulating ? "Calcul..." : `${currentSong.viralPotential.score}%`}
                    </div>
                  </div>
                </div>

                {/* Body: Two columns (Video preview on left, Player & Lyrics on right) */}
                <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Vertical Video Visualizer Simulator (35% width equivalent) */}
                  <div className="md:col-span-5 space-y-2">
                    <span className="text-xs font-semibold text-gray-400 block flex items-center gap-1.5">
                      <Video className="w-3.5 h-3.5 text-rose-400" />
                      Clip Vidéo TikTok/Shorts (9:16)
                    </span>
                    
                    {/* Simulated Phone Screen */}
                    <div className="relative aspect-[9/16] w-full bg-black rounded-2xl border-4 border-gray-800 overflow-hidden shadow-2xl flex flex-col justify-between p-3 select-none">
                      
                      {/* Dynamic Background simulation based on current state */}
                      <div className="absolute inset-0 z-0 opacity-80 transition-all duration-700 overflow-hidden">
                        {/* Audio responsive glowing circles */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-gray-950/90 to-transparent z-10" />
                        
                        {/* Dynamic visuals matching preset style */}
                        {currentSong.id === "maman" && (
                          <div className={`w-full h-full bg-gradient-to-tr from-amber-900/40 via-yellow-950/60 to-purple-950/30 flex items-center justify-center p-4 transition-all duration-1000 ${isPlaying ? 'scale-110 duration-[15000ms]' : ''}`}>
                            <div className="w-40 h-40 rounded-full bg-amber-500/10 blur-xl animate-pulse" />
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_40%,_rgba(3,7,18,0.9))] pointer-events-none" />
                            <div className="text-[10px] text-center text-amber-200/40 italic z-10 pointer-events-none">
                              [Grain super-8 activé]
                            </div>
                          </div>
                        )}

                        {currentSong.id === "tokyo-rain" && (
                          <div className={`w-full h-full bg-gradient-to-tr from-indigo-950/80 via-purple-950/70 to-cyan-950/50 flex items-center justify-center p-4 transition-all duration-1000 ${isPlaying ? 'scale-110 duration-[15000ms]' : ''}`}>
                            <div className="w-44 h-44 rounded-full bg-cyan-500/10 blur-2xl animate-pulse" />
                            <div className="w-32 h-32 rounded-full bg-purple-500/10 blur-xl" />
                            <div className="text-[10px] text-center text-cyan-200/40 italic z-10 pointer-events-none">
                              [Shibuya Neon-Rain Loop]
                            </div>
                          </div>
                        )}

                        {currentSong.id === "rage-cyberpunk" && (
                          <div className={`w-full h-full bg-gradient-to-tr from-red-950/90 via-black to-red-900/60 flex items-center justify-center p-4 transition-all duration-500 ${isPlaying ? 'scale-125 duration-[8000ms]' : ''}`}>
                            <div className="w-full h-1/2 bg-red-600/10 animate-wave blur-lg" />
                            <div className="text-[10px] text-center text-red-400/40 italic z-10 pointer-events-none">
                              [Berlin Indus Stroboscope]
                            </div>
                          </div>
                        )}

                        {currentSong.id === "broken-heart" && (
                          <div className={`w-full h-full bg-gradient-to-tr from-slate-900/90 via-blue-950/90 to-slate-950 flex items-center justify-center p-4 transition-all duration-1000 ${isPlaying ? 'scale-110 duration-[15000ms]' : ''}`}>
                            <div className="w-full h-full bg-blue-500/5 animate-pulse" />
                            <div className="text-[10px] text-center text-blue-200/40 italic z-10 pointer-events-none">
                              [Orage & Éclairs simulés]
                            </div>
                          </div>
                        )}

                        {currentSong.id === "espoir-solaire" && (
                          <div className={`w-full h-full bg-gradient-to-tr from-amber-950/70 via-orange-950/60 to-yellow-950/40 flex items-center justify-center p-4 transition-all duration-1000 ${isPlaying ? 'scale-115 duration-[15000ms]' : ''}`}>
                            <div className="w-48 h-48 rounded-full bg-orange-500/20 blur-3xl animate-pulse" />
                            <div className="text-[10px] text-center text-yellow-200/40 italic z-10 pointer-events-none">
                              [Lever de soleil doré]
                            </div>
                          </div>
                        )}

                        {/* Fallback custom */}
                        {currentSong.id === "custom" && (
                          <div className="w-full h-full bg-gradient-to-tr from-purple-950/90 via-gray-950 to-cyan-950/90 flex items-center justify-center p-4">
                            <div className="w-36 h-36 rounded-full bg-purple-500/10 blur-xl animate-pulse" />
                            <div className="text-[10px] text-center text-purple-300/40 italic z-10 pointer-events-none">
                              [Visualiseur dynamique IA]
                            </div>
                          </div>
                        )}

                        {/* Interactive dynamic particle rain to show it's active */}
                        {isPlaying && (
                          <div className="absolute inset-0 z-20 pointer-events-none opacity-60">
                            <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                            <div className="absolute top-2/3 right-1/3 w-2 h-2 rounded-full bg-cyan-400 animate-ping" style={{ animationDelay: '0.3s' }} />
                            <div className="absolute bottom-1/4 left-1/2 w-1 h-1 rounded-full bg-violet-400 animate-ping" style={{ animationDelay: '0.6s' }} />
                          </div>
                        )}
                      </div>

                      {/* Header metrics overlay */}
                      <div className="relative z-30 flex justify-between items-start">
                        <div className="flex items-center gap-1 bg-black/60 backdrop-blur px-2 py-0.5 rounded text-[8px] border border-white/10 text-gray-300 font-mono">
                          <Music className="w-2.5 h-2.5 text-cyan-400" />
                          <span>{currentSong.music.genre}</span>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="bg-black/60 backdrop-blur px-1.5 py-0.5 rounded text-[8px] font-mono text-cyan-300 border border-cyan-500/20">
                            {currentSong.music.bpm} BPM
                          </span>
                          <span className="bg-black/60 backdrop-blur px-1.5 py-0.5 rounded text-[8px] font-mono text-pink-300 border border-pink-500/20">
                            {voiceModel}
                          </span>
                        </div>
                      </div>

                      {/* Middle watermark or play state indicator */}
                      <div className="relative z-30 flex justify-center items-center h-full">
                        {!isPlaying && !isSimulating && (
                          <div className="bg-cyan-500/90 text-black p-3 rounded-full cursor-pointer hover:scale-105 transition-transform" onClick={() => setIsPlaying(true)}>
                            <Play className="w-6 h-6 fill-black" />
                          </div>
                        )}
                        {isSimulating && (
                          <div className="text-center bg-black/80 backdrop-blur p-3 rounded-lg border border-cyan-500/20 text-xs">
                            <Cpu className="w-5 h-5 text-cyan-400 mx-auto animate-spin mb-1" />
                            <span className="text-[10px] text-cyan-300 font-mono">Orchestrating...</span>
                          </div>
                        )}
                      </div>

                      {/* Bottom overlay: lyrics synchronised */}
                      <div className="relative z-30 space-y-2 bg-gradient-to-t from-black via-black/80 to-transparent p-2 rounded-lg">
                        <div className="space-y-1">
                          <p className="text-[11px] font-bold text-cyan-300 drop-shadow">
                            🎵 {currentSong.lyrics.title}
                          </p>
                          <p className="text-[10px] text-gray-300 font-semibold italic drop-shadow-md leading-tight line-clamp-3">
                            {isPlaying ? (
                              <>
                                {activeLyricsIndex === 0 && currentSong.lyrics.verse1.split('\n')[0]}
                                {activeLyricsIndex === 1 && currentSong.lyrics.chorus.split('\n')[0]}
                                {activeLyricsIndex === 2 && currentSong.lyrics.verse2.split('\n')[0]}
                                {activeLyricsIndex === 3 && currentSong.lyrics.hook}
                              </>
                            ) : (
                              "[Cliquez sur Play pour lire et faire défiler les paroles]"
                            )}
                          </p>
                        </div>

                        {/* TikTok interactive simulation bar */}
                        <div className="flex items-center justify-between text-[8px] text-gray-400 pt-1 border-t border-white/5">
                          <span className="flex items-center gap-1 font-mono text-cyan-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                            SOULWAVE.AI WATERMARK
                          </span>
                          <span className="font-mono">{isPlaying ? `0:0${currentTime}` : "0:00"} / 0:30</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Player, Stems Mixer & Lyrics (65% width equivalent) */}
                  <div className="md:col-span-7 space-y-4">
                    
                    {/* Audio Player Controls */}
                    <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-semibold text-gray-400">Lecteur Audio Multicanaux</div>
                        <span className="text-[11px] font-mono text-violet-400 bg-violet-950/80 px-2 py-0.5 rounded border border-violet-800/40">
                          {currentSong.music.structure[0]}
                        </span>
                      </div>

                      {/* Wave visualization */}
                      <div className="bg-gray-900 rounded-lg p-3 border border-gray-800 flex flex-col justify-center min-h-[70px]">
                        <div className="flex items-end justify-between gap-[2px] h-10 w-full px-1">
                          {Array.from({ length: 42 }).map((_, i) => {
                            // Determine height based on muted stems and play state
                            const baseHeight = 15 + Math.sin(i * 0.4) * 20 + Math.cos(i * 0.1) * 10;
                            const unmutedFactor = getUnmutedCount() / 5; // 0 to 1
                            const height = isPlaying 
                              ? Math.max(4, baseHeight * unmutedFactor * (0.4 + Math.random() * 0.6))
                              : Math.max(4, baseHeight * unmutedFactor * 0.2);
                            
                            return (
                              <div
                                key={i}
                                className={`w-[6px] rounded-full transition-all duration-300 ${
                                  isPlaying 
                                    ? "bg-gradient-to-t from-indigo-500 via-cyan-400 to-teal-300"
                                    : "bg-gray-700"
                                }`}
                                style={{ height: `${height}px` }}
                              />
                            );
                          })}
                        </div>
                        <div className="flex justify-between text-[9px] text-gray-500 mt-2 font-mono">
                          <span>0:00</span>
                          <span>BPM: {currentSong.music.bpm} ({currentSong.emotion.key})</span>
                          <span>0:30 (Extrait)</span>
                        </div>
                      </div>

                      {/* Control buttons bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="bg-cyan-500 text-black hover:bg-cyan-400 px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow"
                          >
                            {isPlaying ? (
                              <>
                                <Pause className="w-3.5 h-3.5 fill-black" />
                                Pause
                              </>
                            ) : (
                              <>
                                <Play className="w-3.5 h-3.5 fill-black" />
                                Jouer l'extrait
                              </>
                            )}
                          </button>
                          
                          <button
                            onClick={() => { setCurrentTime(0); setIsPlaying(false); }}
                            className="bg-gray-800 hover:bg-gray-700 text-gray-300 p-1.5 rounded-lg text-xs transition-colors"
                            title="Recommencer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-gray-400 font-mono">Export:</span>
                          <button 
                            onClick={() => alert(`Téléchargement simulé de la piste mixée: ${currentSong.lyrics.title}.wav`)}
                            className="bg-gray-800 hover:bg-cyan-950/60 hover:text-cyan-300 text-gray-300 px-2.5 py-1 rounded text-[10px] border border-gray-700 flex items-center gap-1 transition-all"
                          >
                            <Download className="w-3 h-3" />
                            WAV Master
                          </button>
                          <button 
                            onClick={() => alert(`Téléchargement simulé du ZIP contenant les 5 stems isolés pour FL Studio / Ableton.`)}
                            className="bg-gray-800 hover:bg-purple-950/60 hover:text-purple-300 text-gray-300 px-2.5 py-1 rounded text-[10px] border border-gray-700 flex items-center gap-1 transition-all"
                            title="Stems séparés"
                          >
                            <Layers className="w-3 h-3" />
                            ZIP Stems
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Stems Audio Mixer (Exclusive Feature) */}
                    <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 space-y-3 relative overflow-hidden">
                      {architectureMode === "monolith" && (
                        <div className="absolute inset-0 bg-gray-950/90 z-20 flex flex-col items-center justify-center text-center p-4">
                          <XCircle className="w-8 h-8 text-red-500 mb-1" />
                          <span className="text-xs font-bold text-red-400 uppercase tracking-widest">
                            CONSOLE BLOQUÉE (MODE MONOLITHE ❌)
                          </span>
                          <p className="text-[10px] text-gray-400 max-w-sm mt-1 leading-normal">
                            L'IA monolithique unique exporte une piste plate stéréo fusionnée. Pour activer l'isolation des stems (Voix, Batterie, Basse, Mélodies), basculez sur l'architecture <strong>Orchestrateur SoulWave ✅</strong> dans la configuration.
                          </p>
                        </div>
                      )}
                      
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-gray-300 flex items-center gap-1.5">
                          <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                          Console de Mixage Dynamique (Stems de sortie du Music & Voice AI)
                        </span>
                        <span className="text-[10px] text-gray-500">Muter/Activer pour tester le rendu</span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {/* Vocal Stem */}
                        <button
                          onClick={() => setStems(p => ({ ...p, vocals: !p.vocals }))}
                          className={`p-2.5 rounded-lg border text-center transition-all flex flex-col items-center justify-center ${
                            stems.vocals 
                              ? "bg-pink-950/30 border-pink-500/50 text-pink-300"
                              : "bg-gray-900/50 border-gray-800 text-gray-500"
                          }`}
                        >
                          <Mic className={`w-4 h-4 mb-1 ${stems.vocals ? "text-pink-400" : "text-gray-600"}`} />
                          <span className="text-[10px] font-bold">🎤 Voix</span>
                          <span className="text-[9px] opacity-75 mt-0.5">{stems.vocals ? "Actif (Voix IA)" : "Muet"}</span>
                        </button>

                        {/* Drums Stem */}
                        <button
                          onClick={() => setStems(p => ({ ...p, drums: !p.drums }))}
                          className={`p-2.5 rounded-lg border text-center transition-all flex flex-col items-center justify-center ${
                            stems.drums 
                              ? "bg-amber-950/30 border-amber-500/50 text-amber-300"
                              : "bg-gray-900/50 border-gray-800 text-gray-500"
                          }`}
                        >
                          <Music className={`w-4 h-4 mb-1 ${stems.drums ? "text-amber-400" : "text-gray-600"}`} />
                          <span className="text-[10px] font-bold">🥁 Batterie</span>
                          <span className="text-[9px] opacity-75 mt-0.5">{stems.drums ? "Actif (112 BPM)" : "Muet"}</span>
                        </button>

                        {/* Synth Stem */}
                        <button
                          onClick={() => setStems(p => ({ ...p, synth: !p.synth }))}
                          className={`p-2.5 rounded-lg border text-center transition-all flex flex-col items-center justify-center ${
                            stems.synth 
                              ? "bg-purple-950/30 border-purple-500/50 text-purple-300"
                              : "bg-gray-900/50 border-gray-800 text-gray-500"
                          }`}
                        >
                          <Layers className={`w-4 h-4 mb-1 ${stems.synth ? "text-purple-400" : "text-gray-600"}`} />
                          <span className="text-[10px] font-bold">🎹 Mélodies</span>
                          <span className="text-[9px] opacity-75 mt-0.5">{stems.synth ? "Actif (Midi)" : "Muet"}</span>
                        </button>

                        {/* Bass Stem */}
                        <button
                          onClick={() => setStems(p => ({ ...p, bass: !p.bass }))}
                          className={`p-2.5 rounded-lg border text-center transition-all flex flex-col items-center justify-center ${
                            stems.bass 
                              ? "bg-cyan-950/30 border-cyan-500/50 text-cyan-300"
                              : "bg-gray-900/50 border-gray-800 text-gray-500"
                          }`}
                        >
                          <Cpu className={`w-4 h-4 mb-1 ${stems.bass ? "text-cyan-400" : "text-gray-600"}`} />
                          <span className="text-[10px] font-bold">🎸 Sub-Bass</span>
                          <span className="text-[9px] opacity-75 mt-0.5">{stems.bass ? "Actif (Fat)" : "Muet"}</span>
                        </button>

                        {/* FX Stem */}
                        <button
                          onClick={() => setStems(p => ({ ...p, fx: !p.fx }))}
                          className={`p-2.5 rounded-lg border text-center transition-all flex flex-col items-center justify-center ${
                            stems.fx 
                              ? "bg-emerald-950/30 border-emerald-500/50 text-emerald-300"
                              : "bg-gray-900/50 border-gray-800 text-gray-500"
                          }`}
                        >
                          <Sparkles className={`w-4 h-4 mb-1 ${stems.fx ? "text-emerald-400" : "text-gray-600"}`} />
                          <span className="text-[10px] font-bold">✨ FX (Pluie/Atm)</span>
                          <span className="text-[9px] opacity-75 mt-0.5">{stems.fx ? "Actif" : "Muet"}</span>
                        </button>
                      </div>
                    </div>

                    {/* Lyrics Display */}
                    <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-gray-300">
                          Paroles écrites par le worker <span className="text-indigo-400 font-bold">Lyrics AI</span> :
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono bg-gray-900 px-2 py-0.5 rounded">
                          Langue: FR
                        </span>
                      </div>

                      <div className="space-y-3 text-xs">
                        <div className="p-2.5 rounded bg-gray-900/60 border-l-2 border-indigo-500">
                          <span className="text-[10px] text-indigo-400 uppercase tracking-widest block font-mono font-bold mb-1">Couplet 1</span>
                          <p className="text-gray-200 whitespace-pre-line leading-relaxed">{currentSong.lyrics.verse1}</p>
                        </div>

                        <div className="p-2.5 rounded bg-cyan-950/20 border-l-2 border-cyan-400">
                          <span className="text-[10px] text-cyan-400 uppercase tracking-widest block font-mono font-bold mb-1">Refrain (Viral)</span>
                          <p className="text-white whitespace-pre-line leading-relaxed font-medium">{currentSong.lyrics.chorus}</p>
                        </div>

                        <div className="p-2.5 rounded bg-gray-900/60 border-l-2 border-indigo-500">
                          <span className="text-[10px] text-indigo-400 uppercase tracking-widest block font-mono font-bold mb-1">Couplet 2</span>
                          <p className="text-gray-200 whitespace-pre-line leading-relaxed">{currentSong.lyrics.verse2}</p>
                        </div>

                        <div className="p-2.5 rounded bg-purple-950/20 border-l-2 border-purple-500">
                          <span className="text-[10px] text-purple-400 uppercase tracking-widest block font-mono font-bold mb-1">Hook Viral (TikTok)</span>
                          <p className="text-gray-200 italic leading-relaxed">"{currentSong.lyrics.hook}"</p>
                        </div>
                      </div>
                    </div>

                  </div>

                </div>

                {/* Footer specs overview */}
                <div className="bg-gray-900 p-4 border-t border-gray-800 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                  <div>
                    <div className="text-gray-400">Emotion Engine Output</div>
                    <div className="font-semibold text-white font-mono text-[11px] mt-0.5">{currentSong.emotion.primary}</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Music AI Output</div>
                    <div className="font-semibold text-white font-mono text-[11px] mt-0.5">{currentSong.music.genre} - {currentSong.music.bpm} BPM</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Singing Voice Tone</div>
                    <div className="font-semibold text-white font-mono text-[11px] mt-0.5">{currentSong.voice.tone}</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Video Render Style</div>
                    <div className="font-semibold text-white font-mono text-[11px] mt-0.5">{currentSong.video.visualStyle.substring(0, 32)}...</div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* Tab 2: ARCHITECTURE MODEL */}
        {activeTab === "architecture" && (
          <div className="space-y-6">
            
            {/* Architecture Explainer Alert */}
            <div className="bg-cyan-950/40 border border-cyan-800 p-4 rounded-xl flex items-start gap-3">
              <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-cyan-300">Architecture IA Hybride : "Orchestrator + Specialized AI Workers"</h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Ce modèle technique garantit un coût d'inférence minimal et une rapidité de rendu imbattable. Plutôt que de charger un unique modèle multimodal de 100 milliards de paramètres sur une carte GPU A100 (qui mettrait 5 minutes à répondre et saturerait la VRAM), nous orchestrons des micro-workers Python ultra-rapides. Cliquez sur les étapes ci-dessous pour inspecter les payloads JSON transmis entre l'orchestrateur et les services.
                </p>
              </div>
            </div>

            {/* Interactive Architecture Flow Diagram */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Diagram Node List (Left 7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                <div className="bg-gray-900 p-4 rounded-xl border border-gray-800">
                  <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider text-gray-400 font-mono">
                    Flux d'Exécution de la Requête (Cliquer sur une étape pour inspecter)
                  </h3>

                  <div className="space-y-3 relative">
                    
                    {/* Visual Connector Line */}
                    <div className="absolute left-[21px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-cyan-500 via-indigo-500 to-violet-600 pointer-events-none" />

                    {ARCHITECTURE_STEPS.map((step, idx) => {
                      const isSelected = selectedArchNode === step.id;
                      return (
                        <div
                          key={step.id}
                          onClick={() => setSelectedArchNode(step.id)}
                          className={`relative flex items-start gap-4 p-3.5 rounded-xl cursor-pointer transition-all border ${
                            isSelected 
                              ? "bg-gradient-to-r from-gray-900 to-indigo-950/50 border-cyan-400 glow-cyan" 
                              : "bg-gray-950/90 border-gray-800 hover:bg-gray-900/60"
                          }`}
                        >
                          {/* Node Icon Circle */}
                          <div className={`z-10 w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                            isSelected 
                              ? "bg-cyan-400 text-black shadow-lg" 
                              : "bg-gray-800 text-gray-300"
                          }`}>
                            {idx + 1}
                          </div>

                          {/* Node Text info */}
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h4 className={`text-sm font-bold ${isSelected ? "text-cyan-300" : "text-white"}`}>
                                {step.title}
                              </h4>
                              <span className="bg-gray-900 text-gray-400 text-[10px] px-2 py-0.5 rounded font-mono border border-gray-800">
                                {step.tech}
                              </span>
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed">
                              {step.description}
                            </p>
                          </div>

                          {/* Arrow right indicator if active */}
                          {isSelected && (
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-cyan-400 font-bold text-sm">
                              ACTIF ◉
                            </div>
                          )}
                        </div>
                      );
                    })}

                  </div>
                </div>
              </div>

              {/* Node Inspector & Live JSON Preview (Right 5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                
                {/* Node details */}
                {(() => {
                  const node = ARCHITECTURE_STEPS.find(n => n.id === selectedArchNode);
                  if (!node) return null;
                  return (
                    <div className="bg-gray-900 p-5 rounded-xl border border-gray-800 space-y-4 sticky top-24">
                      <div className="flex items-center gap-2 pb-3 border-b border-gray-800">
                        <div className="p-1.5 bg-cyan-950 rounded border border-cyan-800">
                          <Code className="w-4 h-4 text-cyan-400" />
                        </div>
                        <div>
                          <span className="text-[10px] text-cyan-300 font-mono block">INSPECTEUR ARCHITECTURE</span>
                          <h3 className="text-md font-bold text-white">{node.title}</h3>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-gray-300 uppercase tracking-widest font-mono">Description Détaillée</h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          Ce composant de l'architecture SoulWave est écrit principalement en <strong className="text-gray-200">{node.tech}</strong>. 
                          Il garantit que les données restent isolées pour éviter les goulets d'étranglement réseau et maximiser la tolérance aux pannes.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-gray-300 uppercase tracking-widest font-mono flex items-center justify-between">
                          <span>Exemple Payload JSON d'échange</span>
                          <span className="text-[9px] text-cyan-400 font-mono bg-black px-1.5 py-0.5 rounded">application/json</span>
                        </h4>
                        
                        {/* Code snippet display */}
                        <pre className="bg-gray-950 p-3 rounded-lg border border-gray-800 text-[11px] text-cyan-300 font-mono overflow-x-auto leading-relaxed max-h-[250px]">
                          {node.payload}
                        </pre>
                      </div>

                      <div className="bg-gray-950/80 p-3 rounded border border-gray-800 space-y-2">
                        <div className="text-[11px] font-bold text-gray-300 uppercase tracking-widest font-mono">Impact de cette étape sur le MVP</div>
                        <p className="text-[11px] text-gray-400 leading-normal">
                          {node.id === "orchestrator" && "Permet de brancher ou débrancher des workers à volonté sans jamais réécrire l'application cliente."}
                          {node.id === "user" && "Le point d'entrée épuré. Garantit une expérience utilisateur fluide sans barrières techniques."}
                          {node.id === "frontend" && "Maintient une connexion persistante. Permet de notifier l'utilisateur de l'avancement worker par worker."}
                          {node.id === "gateway" && "Sécurise l'infrastructure contre le pillage d'API et gère les priorités premium sur les GPU."}
                          {node.id === "workers" && "L'atout majeur. Les workers s'exécutent en parallèle (ex: les clips vidéo peuvent se préparer en même temps que les chœurs vocaux)."}
                          {node.id === "storage" && "Permet la diffusion en streaming ultra-rapide et l'hébergement permanent des fichiers média."}
                          {node.id === "export" && "Termine le cycle de vie du job et libère les slots de queue pour les autres utilisateurs."}
                        </p>
                      </div>
                    </div>
                  );
                })()}

              </div>

            </div>

            {/* MONOLITH VS SOULWAVE COMPARISON CARDS */}
            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 space-y-6">
              <h3 className="text-lg font-bold text-white text-center">
                Comparatif Stratégique : Quel modèle choisir pour le déploiement ?
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Monolithic structure */}
                <div className="bg-gray-950 p-5 rounded-xl border border-red-900/40 relative">
                  <div className="absolute top-4 right-4 bg-red-900/20 text-red-400 border border-red-900/60 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                    ❌ Mauvaise Idée
                  </div>

                  <h4 className="text-md font-bold text-white flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-red-500" />
                    Le Monolithe Multimodal Unique
                  </h4>
                  <p className="text-xs text-gray-400 mt-2">
                    Tenter d'entraîner ou d'héberger un seul gros modèle d'IA généraliste gérant la musique, le texte, la voix et la vidéo simultanément.
                  </p>

                  <ul className="space-y-2 mt-4 text-xs text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span><strong>Extrêmement coûteux :</strong> Requiert des instances GPU haut de gamme (ex: Nvidia H100) allumées 24h/24.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span><strong>Lenteur :</strong> Temps de génération supérieur à 4 minutes par chanson (timeout fréquent des requêtes).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span><strong>Rendu opaque :</strong> Impossible d'isoler les stems séparément pour le mixage professionnel ou la personnalisation.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span><strong>Évolutivité zéro :</strong> Si la techno de voix s'améliore, vous devez ré-entraîner ou ré-architecturer TOUT le modèle.</span>
                    </li>
                  </ul>
                </div>

                {/* Specialized OS structure */}
                <div className="bg-gray-950 p-5 rounded-xl border border-emerald-900/40 relative">
                  <div className="absolute top-4 right-4 bg-emerald-900/20 text-emerald-400 border border-emerald-900/60 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                    ✅ Meilleure Solution
                  </div>

                  <h4 className="text-md font-bold text-white flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                    AI Operating System (SoulWave)
                  </h4>
                  <p className="text-xs text-gray-400 mt-2">
                    Chaque micro-modèle d'IA gère une tâche ultra-précise et s'exécute sur le matériel GPU le plus adapté (petits GPUs économiques).
                  </p>

                  <ul className="space-y-2 mt-4 text-xs text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span><strong>Économie massive :</strong> Possibilité de faire tourner le Lyrics AI sur CPU standard, et d'activer les GPUs uniquement pour l'audio.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span><strong>Rendu en &lt; 60 secondes :</strong> Exécution asynchrone et parallélisation optimale.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span><strong>Ultra flexible :</strong> Si un meilleur modèle de génération de clip sort demain, remplacez juste le worker Video AI.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span><strong>Stems éditables :</strong> L'utilisateur peut couper la voix ou modifier le tempo sans tout régénérer.</span>
                    </li>
                  </ul>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* Tab 3: DETAILED WORKERS EXPLORER */}
        {activeTab === "workers" && (
          <div className="space-y-6">
            
            <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
              <h2 className="text-xl font-bold text-white">Catalogue des 7 AI Workers Spécialisés</h2>
              <p className="text-xs text-gray-400 mt-1">
                Découvrez la fiche technique de chaque worker composant le cluster SoulWave. Chacun tourne dans son propre container Docker et communique via des queues Redis ou FastAPI.
              </p>

              {/* Workers list tabs grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mt-6">
                {WORKERS.map((worker) => {
                  const isActive = selectedWorkerId === worker.id;
                  return (
                    <button
                      key={worker.id}
                      onClick={() => setSelectedWorkerId(worker.id)}
                      className={`p-3 rounded-lg border text-center transition-all ${
                        isActive 
                          ? "bg-cyan-500 text-black border-cyan-400 font-bold shadow-md"
                          : "bg-gray-950 text-gray-300 border-gray-850 hover:bg-gray-800"
                      }`}
                    >
                      <div className="text-[11px] truncate">{worker.name}</div>
                      <div className={`text-[8px] mt-1 ${isActive ? "text-gray-950 font-bold" : "text-gray-500"}`}>
                        {worker.id === "emotion" ? "🧠 Core" : worker.id === "lyrics" ? "✍️ Text" : "🎹 Media"}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Worker Specification Detail Sheet */}
              {(() => {
                const spec = WORKERS.find(w => w.id === selectedWorkerId);
                if (!spec) return null;
                return (
                  <div className="mt-6 bg-gray-950 p-6 rounded-xl border border-gray-850 grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 bg-cyan-950 text-cyan-400 text-xs font-mono rounded border border-cyan-800">
                          WORKER ID: {spec.id.toUpperCase()}_WORKER_V1
                        </span>
                        <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded font-mono">
                          Ready & Idle
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        {spec.name} 
                        <span className="text-xs font-normal text-gray-400">({spec.role})</span>
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-mono text-gray-400 tracking-wider">Technologie IA</span>
                          <p className="text-xs text-white bg-gray-900 p-2.5 rounded border border-gray-800 font-medium">
                            {spec.tech}
                          </p>
                        </div>
                        
                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-mono text-gray-400 tracking-wider">Optimisations de production</span>
                          <p className="text-xs text-white bg-gray-900 p-2.5 rounded border border-gray-800 font-medium">
                            {spec.optimizations}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-mono text-red-400 tracking-wider">Entrées attendues (Input)</span>
                          <div className="text-xs text-gray-300 bg-gray-900/50 p-2.5 rounded border border-gray-800/80">
                            {spec.input}
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-mono text-emerald-400 tracking-wider">Sorties générées (Output)</span>
                          <div className="text-xs text-gray-300 bg-gray-900/50 p-2.5 rounded border border-gray-800/80">
                            {spec.output}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5 space-y-2">
                      <span className="text-[11px] font-mono text-gray-400 block uppercase tracking-wider">Extrait du Code Microservice (Python)</span>
                      
                      <div className="bg-gray-900 p-4 rounded-lg border border-gray-800 font-mono text-xs text-cyan-300 overflow-x-auto min-h-[160px] flex flex-col justify-between">
                        <pre className="whitespace-pre">{spec.snippet}</pre>
                        <div className="text-[9px] text-gray-500 text-right pt-2 border-t border-gray-850">
                          # Docker: alpine-cuda-python3.10
                        </div>
                      </div>

                      <div className="bg-cyan-950/20 p-3 rounded-lg border border-cyan-800/30 text-xs">
                        <span className="font-bold text-cyan-300 block mb-1">Performance Métrique</span>
                        <div className="flex justify-between text-gray-300">
                          <span>Temps de traitement moyen :</span>
                          <span className="font-mono font-bold text-white">
                            {spec.id === "emotion" ? "0.8s" : spec.id === "lyrics" ? "2.1s" : spec.id === "music" ? "4.5s" : "3.2s"}
                          </span>
                        </div>
                        <div className="flex justify-between text-gray-300 mt-1">
                          <span>Mémoire GPU allouée :</span>
                          <span className="font-mono text-white">
                            {spec.id === "emotion" ? "CPU Standard" : "4.2 GB VRAM (T4 GPU)"}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })()}
            </div>

            {/* Database & Infrastructure Layer Detail */}
            <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white">Infrastructure & Base de Données Idéale</h3>
                <p className="text-xs text-gray-400">L'architecture matérielle qui soutient le passage du MVP à l'échelle mondiale.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                <div className="bg-gray-950 p-4 rounded-lg border border-gray-850 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Database className="w-5 h-5" />
                    <h4 className="font-bold text-sm text-white">PostgreSQL (Base Principale)</h4>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Stocke de manière robuste les données utilisateurs, les projets d'albums, l'historique des générations émotionnelles et les abonnements/paiements Stripe.
                  </p>
                  <div className="text-[10px] font-mono text-gray-500">
                    🔥 Idéal pour : Transactions ACIDs & Rapports financiers.
                  </div>
                </div>

                <div className="bg-gray-950 p-4 rounded-lg border border-gray-850 space-y-2">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <Zap className="w-5 h-5" />
                    <h4 className="font-bold text-sm text-white">Redis (Queue & Cache)</h4>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Gère la file d'attente des tâches asynchrones envoyées aux GPU Workers, stocke l'état d'avancement de la chanson et garde en cache les requêtes de viralité fréquentes.
                  </p>
                  <div className="text-[10px] font-mono text-gray-500">
                    🔥 Idéal pour : Jobs temps réel & Quotas utilisateurs instantanés.
                  </div>
                </div>

                <div className="bg-gray-950 p-4 rounded-lg border border-gray-850 space-y-2">
                  <div className="flex items-center gap-2 text-purple-400">
                    <Server className="w-5 h-5" />
                    <h4 className="font-bold text-sm text-white">S3 Object Storage + CDN</h4>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Héberge les fichiers audio WAV haute définition, les pistes stems séparées pour les créateurs Premium et les fichiers vidéo MP4 verticaux prêts pour l'export TikTok.
                  </p>
                  <div className="text-[10px] font-mono text-gray-500">
                    🔥 Idéal pour : Fichiers lourds diffusés à l'échelle internationale.
                  </div>
                </div>

              </div>

              {/* Infrastructure Scale Levels */}
              <div className="bg-gray-950 p-4 rounded-lg border border-gray-850 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-gray-400 block font-semibold">
                  Évolutivité de l'Infrastructure
                </span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-900/80 p-3 rounded border border-gray-800">
                    <span className="text-[11px] font-mono text-cyan-300 font-bold block">1. MVP (Lancement Rapide)</span>
                    <p className="text-xs text-gray-400 mt-1">
                      Une seule machine GPU dédiée (ex: VPS RunPod ou Lambda Labs) faisant tourner Docker Compose avec l'API FastAPI et 3 workers CUDA. Permet de valider l'intérêt des utilisateurs avec un coût fixe de 70$/mois.
                    </p>
                  </div>

                  <div className="bg-gray-900/80 p-3 rounded border border-gray-800">
                    <span className="text-[11px] font-mono text-violet-300 font-bold block">2. Échelle Mondiale (Kubernetes)</span>
                    <p className="text-xs text-gray-400 mt-1">
                      Déploiement sur un cluster Kubernetes auto-scalé avec GPU provisionning dynamique. Un CDN mondial sert les morceaux instantanément. L'orchestrateur équilibre la charge entre l'Europe, l'Asie et l'Amérique selon les heures d'affluence.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* Tab 4: ROI & SCALE CALCULATOR */}
        {activeTab === "calculator" && (
          <div className="space-y-6">
            
            {/* Business Model Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div 
                onClick={() => { setMonetizationTier("free"); setSongsPerMonth(5000); }}
                className={`bg-gray-900 p-5 rounded-xl border cursor-pointer transition-all space-y-3 ${
                  monetizationTier === "free" ? "border-cyan-400 bg-cyan-950/20 shadow-lg" : "border-gray-850 hover:border-gray-700"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">OFFRE GRATUITE</span>
                  <span className="text-xs text-cyan-300 font-bold font-mono">0 € / mois</span>
                </div>
                <h4 className="text-lg font-bold text-white">Découverte & Viralité</h4>
                <p className="text-xs text-gray-400">
                  Générations de chansons limitées, watermark sonore obligatoire dans le clip vertical, exports limités au format MP3 basse qualité.
                </p>
                <div className="pt-2 text-xs text-gray-300 font-mono">
                  • 5 morceaux / mois<br />
                  • Modèle de voix standard<br />
                  • Publicité intégrée
                </div>
              </div>

              <div 
                onClick={() => { setMonetizationTier("premium"); setSongsPerMonth(25000); }}
                className={`bg-gray-900 p-5 rounded-xl border cursor-pointer transition-all relative space-y-3 shadow-xl ${
                  monetizationTier === "premium" ? "border-cyan-400 bg-cyan-950/20" : "border-gray-850 hover:border-gray-700"
                }`}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cyan-500 text-black text-[10px] font-extrabold uppercase px-3 py-1 rounded-full tracking-widest shadow">
                  RECOMMANDE FORTE CROISSANCE
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-xs font-bold text-cyan-300 uppercase tracking-widest">PREMIUM TIER</span>
                  <span className="text-xs text-cyan-300 font-bold font-mono">19 € / mois</span>
                </div>
                <h4 className="text-lg font-bold text-white">Créateur Indépendant</h4>
                <p className="text-xs text-gray-400">
                  Accès complet aux voix de chant HD, suppression des filigranes, téléchargement des stems séparés pour mixage, usage commercial autorisé.
                </p>
                <div className="pt-2 text-xs text-gray-300 font-mono">
                  • Morceaux illimités (Fair use)<br />
                  • Accès direct aux 7 Workers<br />
                  • Licence commerciale incluse
                </div>
              </div>

              <div 
                onClick={() => { setMonetizationTier("enterprise"); setSongsPerMonth(80000); }}
                className={`bg-gray-900 p-5 rounded-xl border cursor-pointer transition-all space-y-3 ${
                  monetizationTier === "enterprise" ? "border-cyan-400 bg-cyan-950/20 shadow-lg" : "border-gray-850 hover:border-gray-700"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-purple-300 uppercase tracking-widest font-mono">ENTERPRISE</span>
                  <span className="text-xs text-purple-300 font-bold font-mono">Sur devis (299€+)</span>
                </div>
                <h4 className="text-lg font-bold text-white">Labels & Agences</h4>
                <p className="text-xs text-gray-400">
                  API ultra-rapide pour intégration dans des applications tierces, serveurs GPU dédiés, voix personnalisées clonées à partir d'artistes sous contrat.
                </p>
                <div className="pt-2 text-xs text-gray-300 font-mono">
                  • API à haute disponibilité<br />
                  • Support dédié 24/7<br />
                  • Retours de droits SACEM/Copyright
                </div>
              </div>

            </div>

            {/* Interactive Calculator Container */}
            <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-cyan-950 rounded border border-cyan-800">
                  <DollarSign className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Simulateur d'Économies d'Échelle (ROI)</h3>
                  <p className="text-xs text-gray-400">Estimez la différence de coût d'hébergement serveur avec notre architecture modulaire face au modèle classique.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Input Fields */}
                <div className="lg:col-span-5 bg-gray-950 p-5 rounded-xl border border-gray-800 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-2">
                      Volume estimé de générations musicales / mois :
                    </label>
                    <input
                      type="range"
                      min="1000"
                      max="100000"
                      step="1000"
                      value={songsPerMonth}
                      onChange={(e) => setSongsPerMonth(Number(e.target.value))}
                      className="w-full accent-cyan-400 bg-gray-850 h-2 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-gray-400 font-mono mt-2">
                      <span>1 000 chansons</span>
                      <span className="text-cyan-300 font-bold text-sm bg-gray-900 px-2 py-0.5 rounded">
                        {songsPerMonth.toLocaleString()} chansons / mois
                      </span>
                      <span>100 000 chansons</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-gray-400 block">Structure des requêtes utilisateurs (Estimée) :</span>
                    <div className="text-xs space-y-1.5 text-gray-300">
                      <div className="flex justify-between">
                        <span>Recherche d'émotion (Lyrics & Sentiment) :</span>
                        <span className="text-cyan-400">100%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Générations audio de Stems instrumentaux :</span>
                        <span className="text-cyan-400">85%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Rendu de clips vidéo verticaux (HD) :</span>
                        <span className="text-cyan-400">45%</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-gray-500 italic mt-2">
                      💡 Grâce aux workers séparés, les 55% d'utilisateurs qui ne demandent pas le rendu vidéo économisent 100% de la ressource GPU Video AI ! C'est le secret de la rentabilité de SoulWave.
                    </p>
                  </div>
                </div>

                {/* Outputs & Comparison Card */}
                <div className="lg:col-span-7 bg-gray-950 p-5 rounded-xl border border-gray-800 flex flex-col justify-between space-y-4">
                  <div>
                    <h4 className="text-xs uppercase font-mono text-gray-400 tracking-wider">Coûts de fonctionnement serveur comparés</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                      
                      <div className="bg-red-950/20 border border-red-900/40 p-4 rounded-lg">
                        <div className="text-xs text-red-400 font-bold">Modèle Monolithique Unique</div>
                        <div className="text-2xl font-black text-white font-mono mt-1">
                          {costResults.monolithicCost.toLocaleString()} $ <span className="text-xs font-normal text-gray-400">/ mois</span>
                        </div>
                        <p className="text-[10px] text-gray-400 mt-2 leading-relaxed">
                          Chaque génération réveille un conteneur lourd de 32 Go de VRAM. Beaucoup d'inactivité facturée par les fournisseurs cloud.
                        </p>
                      </div>

                      <div className="bg-emerald-950/20 border border-emerald-900/40 p-4 rounded-lg">
                        <div className="text-xs text-emerald-400 font-bold">SoulWave Workers (FastAPI)</div>
                        <div className="text-2xl font-black text-cyan-300 font-mono mt-1">
                          {costResults.optimizedCost.toLocaleString()} $ <span className="text-xs font-normal text-cyan-400">/ mois</span>
                        </div>
                        <p className="text-[10px] text-gray-400 mt-2 leading-relaxed">
                          Parallélisation et extinction automatique des workers inactifs. Utilisation de GPUs T4 peu onéreux pour l'inférence.
                        </p>
                      </div>

                    </div>
                  </div>

                  {/* Savings summary banner */}
                  <div className="bg-gradient-to-r from-indigo-950 to-cyan-950/60 p-4 rounded-lg border border-cyan-800/30 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-cyan-300 font-bold">ÉCONOMIE NETTE POUR SOULWAVE</div>
                      <div className="text-2xl font-extrabold text-white font-mono mt-0.5">
                        +{costResults.savings.toLocaleString()} $ <span className="text-xs font-normal text-gray-300">économisés / mois</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-gray-400">Temps GPU économisé</div>
                      <div className="text-sm font-bold text-emerald-400 font-mono">~{costResults.timeSavedHours} heures / mois</div>
                    </div>
                  </div>

                  <div className="text-xs text-gray-400 flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">✓</span>
                    <span>
                      Cette marge permet de proposer une offre gratuite généreuse pour rendre le produit viral tout en maintenant un coût d'acquisition client (CAC) extrêmement bas.
                    </span>
                  </div>

                </div>

              </div>
            </div>

          </div>
        )}

        {/* Tab 5: DEPLOYMENT & DEVOPS */}
        {activeTab === "devops" && (
          <div className="space-y-6">
            <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-cyan-950 rounded border border-cyan-800">
                    <Server className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Guide de Déploiement Cloud pour SoulWave</h3>
                    <p className="text-xs text-gray-400">Suivez les étapes ci-dessous et téléchargez les configurations clés pour déployer l'Orchestrateur & les AI Workers.</p>
                  </div>
                </div>

                {/* Real ZIP Downloader Button */}
                <button
                  type="button"
                  onClick={handleDownloadZip}
                  disabled={isZipping}
                  className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-extrabold px-5 py-2.5 rounded-lg text-xs transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Download className="w-4 h-4 animate-bounce shrink-0" />
                  {isZipping ? "Création du ZIP..." : "Télécharger le Projet Source (.ZIP)"}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
                
                {/* Steps left list */}
                <div className="lg:col-span-4 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-wider text-gray-400 block font-semibold">
                    Procédure de mise en production (MVP)
                  </span>

                  <div className="space-y-3">
                    <div className="bg-gray-950 p-3 rounded-lg border border-gray-800 text-xs">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-cyan-400 text-black flex items-center justify-center font-bold text-[9px]">1</span>
                        Provisionner le GPU Host
                      </div>
                      <p className="text-gray-400 mt-1 text-[11px] leading-relaxed">
                        Louez une instance GPU (ex: 1x NVIDIA RTX 4090 ou Tesla T4 sur RunPod, Lambda Labs, AWS EC2). Installez le driver NVIDIA et le <strong>NVIDIA Container Toolkit</strong> pour le passthrough Docker.
                      </p>
                    </div>

                    <div className="bg-gray-950 p-3 rounded-lg border border-gray-800 text-xs">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-cyan-400 text-black flex items-center justify-center font-bold text-[9px]">2</span>
                        Héberger la Base de Données
                      </div>
                      <p className="text-gray-400 mt-1 text-[11px] leading-relaxed">
                        Déployez un cluster <strong>PostgreSQL</strong> managé (ex: Supabase, Neon) et un serveur <strong>Redis</strong> pour le stockage des tâches en file d'attente (Redis Queue / Celery).
                      </p>
                    </div>

                    <div className="bg-gray-950 p-3 rounded-lg border border-gray-800 text-xs">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-cyan-400 text-black flex items-center justify-center font-bold text-[9px]">3</span>
                        Lancer le Docker Compose
                      </div>
                      <p className="text-gray-400 mt-1 text-[11px] leading-relaxed">
                        Déposez les configurations ci-contre sur votre VPS, modifiez vos secrets dans les variables d'environnement, puis exécutez <code>docker compose up -d --build</code>.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Templates viewer right */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="bg-gray-950 p-4 rounded-xl border border-gray-850 space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-gray-800">
                      <span className="text-xs font-semibold text-gray-300">
                        Fichiers de Configuration DevOps Copiables :
                      </span>
                      <div className="flex gap-2">
                        {DEVOPS_TEMPLATES.map((t) => {
                          const isActive = selectedDevopsFile === t.filename;
                          return (
                            <button
                              key={t.filename}
                              onClick={() => setSelectedDevopsFile(t.filename)}
                              className={`px-3 py-1 rounded text-[10px] font-bold font-mono transition-all ${
                                isActive 
                                  ? "bg-cyan-500 text-black"
                                  : "bg-gray-900 text-gray-400 border border-gray-850 hover:bg-gray-800"
                              }`}
                            >
                              {t.filename}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Active File Config */}
                    {(() => {
                      const activeFile = DEVOPS_TEMPLATES.find(t => t.filename === selectedDevopsFile);
                      if (!activeFile) return null;
                      return (
                        <div className="space-y-3">
                          <p className="text-xs text-gray-400 italic">
                            💡 {activeFile.description}
                          </p>

                          <div className="relative">
                            <button
                              onClick={() => {
                                navigator.clipboard.writeText(activeFile.code);
                                alert(`Le contenu de ${activeFile.filename} a été copié dans votre presse-papiers.`);
                              }}
                              className="absolute top-2 right-2 bg-gray-900 text-[10px] hover:bg-gray-850 border border-gray-700 text-cyan-300 px-2 py-1 rounded font-bold transition-all"
                            >
                              Copier le code
                            </button>
                            <pre className="bg-gray-900 p-4 rounded-lg border border-gray-800 text-xs text-cyan-300 font-mono overflow-x-auto leading-relaxed max-h-[380px]">
                              {activeFile.code}
                            </pre>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* Section: The long-term vision */}
        <section className="bg-gradient-to-b from-gray-900 to-black p-8 rounded-2xl border border-gray-800 text-center space-y-4 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            La Vision Long Terme de SoulWave
          </h2>
          <blockquote className="text-lg italic text-cyan-300 font-serif">
            “SoulWave ne doit pas devenir un simple 'générateur de musique'. Mais le système émotionnel IA de création musicale mondiale.”
          </blockquote>
          <p className="text-xs text-gray-400 max-w-2xl mx-auto leading-relaxed">
            En connectant l'état d'esprit brut des utilisateurs à une chaîne de montage artistique automatisée (lyrics, cordes, chant humain synthétisé, clip vertical 9:16), nous redéfinissons le rapport à la création. L'utilisateur n'écrit pas des invites d'ingénieur (prompts), il exprime des émotions sincères. L'orchestrateur fait le reste.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2 text-xs">
            <span className="bg-gray-900 text-gray-300 px-3 py-1.5 rounded-full border border-gray-800 font-mono">
              🚀 Étape 1 : Prompt ➔ Chanson (MVP Actuel)
            </span>
            <span className="bg-gray-900 text-cyan-300 px-3 py-1.5 rounded-full border border-cyan-800/40 font-mono">
              🎤 Étape 2 : Voix IA HD (Optimisé)
            </span>
            <span className="bg-gray-900 text-purple-300 px-3 py-1.5 rounded-full border border-purple-800/40 font-mono">
              🎬 Étape 3 : Vidéo IA Automatisée (TikTok)
            </span>
            <span className="bg-gray-900 text-emerald-300 px-3 py-1.5 rounded-full border border-emerald-800/40 font-mono">
              🌐 Étape 4 : Écosystème Social Viral (Scale)
            </span>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-gray-900 bg-gray-950 py-8 px-4 text-center mt-12 text-xs text-gray-500">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span className="text-white font-bold">SoulWave</span> — Architecture de pointe "Orchestrator + Specialized AI Workers".
          </div>
          <p>
            Créé pour la démonstration technique de la plateforme. FastAPI, LangGraph, Python Workers, Docker & Kubernetes ready.
          </p>
          <div className="text-gray-600 font-mono">
            © {new Date().getFullYear()} SoulWave AI Music Inc. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}
