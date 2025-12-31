import React, { useState, useEffect, useMemo } from 'react';
import { Beer, RotateCcw, Trophy, Zap, Hash, CheckCircle2, MinusCircle, PlusCircle, Info, Sparkles } from 'lucide-react';

// ============================================================================
// DONNÉES DES DÉFIS (49 items pour une grille 7x7)
// ============================================================================
const CHALLENGES_DATA = [
  { id: 1, name: "Kill éco adverse", category: "simple", gorgees: 1, maxValidations: 3, desc: "Tuer un ennemi full stuff alors que tu es en éco ou semi-éco." },
  { id: 2, name: "Kill au pistol", category: "simple", gorgees: 1, maxValidations: 3, desc: "Réussir un kill au pistolet en dehors du premier round (pistol round)." },
  { id: 3, name: "First bullet kill", category: "simple", gorgees: 1, maxValidations: 3, desc: "Tuer un ennemi dès la toute première balle tirée de ton chargeur." },
  { id: 4, name: "Survie à 1 HP", category: "simple", gorgees: 1, maxValidations: 3, desc: "Finir un round vivant avec exactement 1 point de vie affiché." },
  { id: 5, name: "Smoke kill", category: "simple", gorgees: 1, maxValidations: 3, desc: "Tuer un ennemi à travers une smoke sans info visuelle préalable." },
  { id: 6, name: "Spray panique", category: "simple", gorgees: 1, maxValidations: 3, desc: "Réussir un kill en vidant tout ton chargeur n'importe comment sous le stress." },
  { id: 7, name: "Accusé de cheat", category: "simple", gorgees: 1, maxValidations: 3, desc: "Un joueur adverse écrit 'report' ou t'insulte de cheater dans le chat." },
  { id: 8, name: "Double kill", category: "moyen", gorgees: 2, maxValidations: 2, desc: "Faire deux kills durant le même round." },
  { id: 9, name: "Double headshot", category: "moyen", gorgees: 2, maxValidations: 2, desc: "Mettre deux têtes (HS) durant le même round." },
  { id: 10, name: "Kill à la HE", category: "moyen", gorgees: 2, maxValidations: 2, desc: "Achever un ennemi avec l'explosion d'une grenade HE." },
  { id: 11, name: "Kill wallbang", category: "moyen", gorgees: 2, maxValidations: 2, desc: "Tuer un ennemi à travers une surface (porte, caisse, mur)." },
  { id: 12, name: "Kill en saut", category: "moyen", gorgees: 2, maxValidations: 2, desc: "Réussir un kill alors que tes pieds ne touchent pas le sol." },
  { id: 13, name: "Kill post-plant", category: "moyen", gorgees: 2, maxValidations: 2, desc: "Réussir un kill décisif après que la bombe ait été posée." },
  { id: 14, name: "Défense BP (2k+)", category: "moyen", gorgees: 2, maxValidations: 2, desc: "En CT, tuer au moins 2 ennemis qui tentent d'entrer sur ton site." },
  { id: 15, name: "1v2 gagné", category: "moyen", gorgees: 2, maxValidations: 2, desc: "Remporter un round en étant seul contre deux adversaires." },
  { id: 16, name: "Retake solo", category: "moyen", gorgees: 2, maxValidations: 2, desc: "Reprendre un site et defuse la bombe alors que tu es seul survivant." },
  { id: 17, name: "Clutch gagné", category: "moyen", gorgees: 2, maxValidations: 2, desc: "Remporter un round où tu étais le dernier survivant (1vsX)." },
  { id: 18, name: "Double kill (fail)", category: "moyen", gorgees: 2, maxValidations: 2, desc: "Faire un double kill mais ton équipe perd quand même le round." },
  { id: 19, name: "3 MVP map", category: "moyen", gorgees: 2, maxValidations: 1, desc: "Obtenir au moins 3 étoiles MVP sur l'ensemble de la partie." },
  { id: 20, name: "3 kills AWP", category: "moyen", gorgees: 2, maxValidations: 1, desc: "Réussir au moins 3 kills au sniper durant la map." },
  { id: 21, name: "Anti-eco clean", category: "moyen", gorgees: 2, maxValidations: 2, desc: "Gagner un round contre des ennemis en éco sans perdre de coéquipier." },
  { id: 22, name: "Kill last 10s", category: "moyen", gorgees: 2, maxValidations: 2, desc: "Tuer un ennemi alors qu'il reste moins de 10 secondes au timer." },
  { id: 23, name: "Kill turn 180°", category: "moyen", gorgees: 2, maxValidations: 2, desc: "Se retourner brusquement et tuer un mec qui te tirait dans le dos." },
  { id: 24, name: "Triple kill", category: "difficile", gorgees: 3, maxValidations: 1, desc: "Éliminer 3 adversaires dans le même round." },
  { id: 25, name: "Quad kill", category: "difficile", gorgees: 3, maxValidations: 1, desc: "Éliminer 4 adversaires dans le même round." },
  { id: 26, name: "Ace", category: "difficile", gorgees: 3, maxValidations: 1, desc: "Éliminer TOUTE l'équipe adverse seul (5 kills)." },
  { id: 27, name: "Knife kill", category: "difficile", gorgees: 3, maxValidations: 1, desc: "Tuer un ennemi au couteau (humiliation)." },
  { id: 28, name: "No scope", category: "difficile", gorgees: 3, maxValidations: 1, desc: "Tuer un ennemi au sniper sans utiliser la lunette." },
  { id: 29, name: "Kill full flash", category: "difficile", gorgees: 3, maxValidations: 1, desc: "Tuer un ennemi alors que ton écran est totalement blanc." },
  { id: 30, name: "Spray transfert", category: "difficile", gorgees: 3, maxValidations: 1, desc: "Tuer un ennemi, puis glisser ton tir sans lâcher pour tuer un 2ème." },
  { id: 31, name: "Ninja defuse", category: "difficile", gorgees: 3, maxValidations: 1, desc: "Désamorcer alors que les ennemis sont vivants et sur site." },
  { id: 32, name: "Defuse < 1s", category: "difficile", gorgees: 3, maxValidations: 1, desc: "Finir le désamorçage à moins d'une seconde de l'explosion." },
  { id: 33, name: "1v3 gagné", category: "difficile", gorgees: 3, maxValidations: 1, desc: "Gagner un round seul contre trois adversaires." },
  { id: 34, name: "Clutch 1v3+", category: "difficile", gorgees: 3, maxValidations: 1, desc: "Remporter une situation seul contre 3 joueurs ou plus." },
  { id: 35, name: "Wallbang aveugle", category: "difficile", gorgees: 3, maxValidations: 1, desc: "Tuer un ennemi à travers un mur sans info sonore/visuelle." },
  { id: 36, name: "Vocal toxique", category: "mates", gorgees: 4, maxValidations: 1, desc: "Mate parle en clutch, hurle ou met de la musique." },
  { id: 37, name: "Blyat / Dolbayob", category: "mates", gorgees: 4, maxValidations: 1, desc: "Entendre ces insultes russes mythiques dans le vocal." },
  { id: 38, name: "Green, problem?", category: "mates", gorgees: 4, maxValidations: 1, desc: "Un joueur s'en prend à la couleur d'un autre (meme)." },
  { id: 39, name: "Force buy débile", category: "mates", gorgees: 4, maxValidations: 1, desc: "Achat d'armes alors qu'on n'a pas d'argent (éco cassée)." },
  { id: 40, name: "Mate AFK spawn", category: "mates", gorgees: 4, maxValidations: 1, desc: "Un coéquipier ne bouge pas au début du round." },
  { id: 41, name: "Mort nade en main", category: "mates", gorgees: 4, maxValidations: 1, desc: "Un mate meurt avec une grenade déguillée en main." },
  { id: 42, name: "Oubli bombe", category: "mates", gorgees: 4, maxValidations: 1, desc: "Bombe oubliée au spawn ou perdue dans un coin." },
  { id: 43, name: "Teamkill", category: "mates", gorgees: 4, maxValidations: 1, desc: "Un coéquipier tue un autre allié." },
  { id: 44, name: "Dust2: Pas de spawn", category: "mates", gorgees: 4, maxValidations: 1, desc: "Sur Dust2, personne ne court Long/B malgré un bon spawn." },
  { id: 45, name: "5 Russes Mirage", category: "mates", gorgees: 4, maxValidations: 1, desc: "Tomber contre/avec 5 joueurs russes sur Mirage." },
  { id: 46, name: "Mauvaise couleur", category: "mates", gorgees: 4, maxValidations: 1, desc: "Un mate écorche le nom d'une couleur (ex: 'Perpel')." },
  { id: 47, name: "N-Word vocal", category: "mates", gorgees: 4, maxValidations: 1, desc: "Entendre ou lire le 'N-word' (racisme)." },
  { id: 48, name: "Cheater visible", category: "mates", gorgees: 4, maxValidations: 1, desc: "Wallhack évident ou aimbot sol (Spinbot)." },
  { id: 49, name: "Français raciste", category: "mates", gorgees: 4, maxValidations: 1, desc: "Un Français sympa qui finit par tenir des propos racistes." },
];

const seededShuffle = (array, seed) => {
  let h = 0;
  for (let j = 0; j < seed.length; j++) h = (Math.imul(31, h) + seed.charCodeAt(j)) | 0;
  const rng = () => {
    let t = h += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export default function CS2BingoApp() {
  const [challenges, setChallenges] = useState([]);
  const [seed, setSeed] = useState("MAJOR");
  const [selectedId, setSelectedId] = useState(null);
  const [bingoCount, setBingoCount] = useState(0);
  const [showBingoAnim, setShowBingoAnim] = useState(false);

  const GRID_SIZE = 7;

  useEffect(() => {
    const saved = localStorage.getItem('cs2-bingo-ultra-state');
    const savedSeed = localStorage.getItem('cs2-bingo-ultra-seed');
    if (saved) setChallenges(JSON.parse(saved));
    else setChallenges(CHALLENGES_DATA.map(c => ({ ...c, currentValidations: 0 })));
    if (savedSeed) setSeed(savedSeed);
  }, []);

  useEffect(() => {
    if (challenges.length > 0) {
      localStorage.setItem('cs2-bingo-ultra-state', JSON.stringify(challenges));
      localStorage.setItem('cs2-bingo-ultra-seed', seed);
    }
  }, [challenges, seed]);

  const grid = useMemo(() => {
    const shuffled = seededShuffle(CHALLENGES_DATA, seed);
    const rows = [];
    for (let i = 0; i < GRID_SIZE; i++) {
      rows.push(shuffled.slice(i * GRID_SIZE, (i + 1) * GRID_SIZE).map(c => c.id));
    }
    return rows;
  }, [seed]);

  const bingos = useMemo(() => {
    const lines = [];
    const isDone = (id) => challenges.find(c => c.id === id)?.currentValidations > 0;
    for (let r = 0; r < GRID_SIZE; r++) if (grid[r].every(isDone)) lines.push(`r${r}`);
    for (let c = 0; c < GRID_SIZE; c++) if (grid.every(row => isDone(row[c]))) lines.push(`c${c}`);
    return lines;
  }, [challenges, grid]);

  // Déclencheur d'animation Bingo
  useEffect(() => {
    if (bingos.length > bingoCount) {
      setShowBingoAnim(true);
      setBingoCount(bingos.length);
      setTimeout(() => setShowBingoAnim(false), 3000);
    }
  }, [bingos, bingoCount]);

  const totalGorgees = challenges.reduce((sum, c) => sum + (c.currentValidations * c.gorgees), 0) + (bingos.length * 5);

  const updateVal = (id, delta) => {
    setChallenges(prev => prev.map(c => c.id === id ? { 
      ...c, currentValidations: Math.max(0, Math.min(c.maxValidations, c.currentValidations + delta)) 
    } : c));
  };

  const getStyle = (cat, current, max) => {
    const isDone = current > 0;
    const isFull = current === max;
    
    const palette = {
      simple: isDone ? 'bg-[#4ade80] text-black border-[#22c55e]' : 'bg-[#4ade80]/10 text-[#4ade80] border-[#4ade80]/30',
      moyen: isDone ? 'bg-[#facc15] text-black border-[#eab308]' : 'bg-[#facc15]/10 text-[#facc15] border-[#facc15]/30',
      difficile: isDone ? 'bg-[#fb7185] text-black border-[#f43f5e]' : 'bg-[#fb7185]/10 text-[#fb7185] border-[#fb7185]/30',
      mates: isDone ? 'bg-[#c084fc] text-black border-[#a855f7]' : 'bg-[#c084fc]/10 text-[#c084fc] border-[#c084fc]/30',
    };
    
    return `${palette[cat]} ${isFull ? 'ring-2 ring-white animate-pulse-slow shadow-[0_0_15px_rgba(255,255,255,0.2)]' : ''}`;
  };

  const selected = challenges.find(c => c.id === selectedId);

  return (
    <div className="h-screen w-full bg-[#050507] text-white p-2 flex flex-col overflow-hidden font-sans relative">
      
      {/* ANIMATION BINGO OVERLAY */}
      {showBingoAnim && (
        <div className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center bg-white/10 backdrop-blur-sm animate-in fade-in duration-500">
          <div className="text-center animate-bounce">
            <h2 className="text-8xl font-black italic text-yellow-400 drop-shadow-[0_0_30px_rgba(250,204,21,0.8)] uppercase">BINGO !</h2>
            <p className="text-2xl font-bold text-white mt-4 uppercase tracking-[0.5em]">+5 GORGÉES GÉNÉRALES</p>
          </div>
          {/* Particules simples (CSS) */}
          {[...Array(20)].map((_, i) => (
            <div key={i} className="absolute w-4 h-4 bg-yellow-400 rounded-sm animate-ping" 
              style={{ top: `${Math.random()*100}%`, left: `${Math.random()*100}%`, animationDelay: `${Math.random()*2}s` }} 
            />
          ))}
        </div>
      )}

      {/* HEADER */}
      <header className="flex flex-col gap-2 shrink-0 mb-2 max-w-[1400px] mx-auto w-full">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="text-yellow-500 w-5 h-5" />
            <h1 className="text-xl font-black italic tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">CS2 BINGO</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-white/5 border border-white/10 rounded-lg px-2 py-1">
              <Hash size={12} className="text-blue-400 mr-1" />
              <input value={seed} onChange={e => setSeed(e.target.value.toUpperCase())} className="bg-transparent font-bold w-14 text-[10px] outline-none uppercase text-blue-400" />
            </div>
            <button onClick={() => { if(window.confirm("Reset?")) setChallenges(CHALLENGES_DATA.map(c => ({...c, currentValidations: 0}))); }} className="p-1.5 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 hover:bg-red-500 hover:text-white transition-all">
              <RotateCcw size={16} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white/5 border border-white/10 rounded-lg p-2 flex items-center justify-between shadow-inner">
            <Beer className="text-yellow-500 w-4 h-4" />
            <div className="text-right">
              <div className="text-[8px] font-bold text-gray-500 uppercase">Total Gorgees</div>
              <div className="text-lg font-black leading-none">{totalGorgees}</div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-2 flex items-center justify-between shadow-inner">
            <Sparkles className="text-purple-400 w-4 h-4" />
            <div className="text-right">
              <div className="text-[8px] font-bold text-gray-500 uppercase">Lignes Complétées</div>
              <div className="text-lg font-black leading-none text-purple-400">{bingos.length}</div>
            </div>
          </div>
        </div>
      </header>

      {/* GRID WITH HOVER EFFECTS */}
      <main className="flex-1 max-w-[1400px] mx-auto w-full overflow-hidden flex flex-col pb-2">
        <div className="grid grid-cols-7 grid-rows-7 gap-1 h-full w-full bg-white/[0.01] p-1 rounded-xl border border-white/5">
          {grid.flat().map((id, idx) => {
            const ch = challenges.find(c => c.id === id);
            const r = Math.floor(idx/GRID_SIZE), c = idx%GRID_SIZE;
            const isBingo = bingos.includes(`r${r}`) || bingos.includes(`c${c}`);

            return (
              <button key={`${id}-${idx}`} onClick={() => setSelectedId(id)}
                className={`relative flex flex-col items-center justify-center p-1 rounded-lg transition-all duration-200 border group
                  ${getStyle(ch?.category, ch?.currentValidations, ch?.maxValidations)}
                  ${isBingo ? 'opacity-100 scale-100' : 'opacity-90'}
                  hover:z-20 hover:scale-105 hover:brightness-125 hover:shadow-2xl
                  active:scale-95
                `}
              >
                <span className="text-[7px] md:text-[10px] font-black leading-tight uppercase italic text-center px-0.5 pointer-events-none">
                  {ch?.name}
                </span>

                {ch?.maxValidations > 1 && (
                  <div className={`mt-0.5 font-bold text-[7px] px-1 rounded shadow-sm ${ch.currentValidations > 0 ? 'bg-black/20 text-black' : 'bg-white/5 text-white/40'}`}>
                    {ch.currentValidations}/{ch.maxValidations}
                  </div>
                )}
                
                {ch?.currentValidations === ch?.maxValidations && <CheckCircle2 size={10} className="mt-0.5" />}
              </button>
            );
          })}
        </div>
      </main>

      {/* MODAL DESCRIPTION */}
      {selectedId && selected && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 z-[110]" onClick={() => setSelectedId(null)}>
          <div className="bg-[#0e0e12] border border-white/10 p-6 rounded-[2rem] w-full max-w-sm shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-in zoom-in-95" onClick={e => e.stopPropagation()}>
            <div className={`w-12 h-1 rounded-full mb-4 mx-auto ${getStyle(selected.category, 1, 1).split(' ')[0]}`} />
            
            <h3 className="text-2xl font-black italic uppercase text-center mb-1 tracking-tighter">{selected.name}</h3>
            <p className="text-center text-yellow-500 font-bold text-xs uppercase mb-6">{selected.gorgees} GORGÉES • {selected.category}</p>
            
            <div className="bg-white/5 border border-white/5 rounded-2xl p-4 mb-8 flex gap-3 items-start">
              <Info className="shrink-0 text-blue-400 mt-0.5" size={16} />
              <p className="text-xs text-gray-400 leading-relaxed italic uppercase">
                {selected.desc}
              </p>
            </div>

            <div className="flex items-center justify-center gap-8 mb-10">
              <button onClick={() => updateVal(selected.id, -1)} className="text-gray-600 hover:text-red-500 transition-colors">
                <MinusCircle size={48} strokeWidth={1} />
              </button>
              <div className="text-6xl font-black italic tabular-nums">
                {selected.currentValidations}<span className="text-lg text-gray-700 not-italic ml-1">/{selected.maxValidations}</span>
              </div>
              <button onClick={() => updateVal(selected.id, 1)} className="text-gray-600 hover:text-green-500 transition-colors">
                <PlusCircle size={48} strokeWidth={1} />
              </button>
            </div>

            <button onClick={() => setSelectedId(null)} className="w-full py-4 bg-white text-black rounded-xl font-black uppercase tracking-widest active:scale-95 transition-transform">
              RETOUR AU MATCH
            </button>
          </div>
        </div>
      )}

      {/* CSS CUSTOM ANIMATIONS */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(0.98); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}