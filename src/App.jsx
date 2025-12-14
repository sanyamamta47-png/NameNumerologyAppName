import React, { useState } from 'react';
import { Printer, Sparkles, BookOpen, Star, Calculator, Info, RefreshCw, Clock, ArrowRight, FileText, Activity, ShieldCheck, AlertTriangle, Scale, Link2 } from 'lucide-react';

// --- NUMEROLOGY LOGIC ---

// Mappings
const chaldeanMap = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8
};

// Relationship / Compatibility Matrix (General Vedic/Chaldean based)
// 1=Friend, 0=Neutral, -1=Enemy/Challenge
const compatibilityMatrix = {
  1: { friends: [1, 2, 3, 9], enemies: [6, 8], neutral: [4, 5, 7] },
  2: { friends: [1, 2, 3], enemies: [4, 8, 9], neutral: [5, 6, 7] },
  3: { friends: [1, 2, 3, 9], enemies: [5, 6], neutral: [4, 7, 8] },
  4: { friends: [1, 5, 6, 7], enemies: [2, 4, 8, 9], neutral: [3] },
  5: { friends: [1, 5, 6], enemies: [2], neutral: [3, 4, 7, 8, 9] },
  6: { friends: [5, 6, 8], enemies: [1, 2], neutral: [3, 4, 7, 9] },
  7: { friends: [1, 4, 6], enemies: [2, 9], neutral: [3, 5, 7, 8] },
  8: { friends: [5, 6], enemies: [1, 2, 4, 8, 9], neutral: [3, 7] },
  9: { friends: [1, 2, 3], enemies: [4, 5], neutral: [6, 7, 8, 9] }
};

const getRelationship = (sourceNum, targetNum) => {
  // Ensure we are working with 1-9
  if (sourceNum < 1 || sourceNum > 9 || targetNum < 1 || targetNum > 9) return { type: 'Unknown', score: 0 };
  
  const rules = compatibilityMatrix[sourceNum];
  if (rules.friends.includes(targetNum)) return { type: 'Friend', score: 1, label: 'Harmonious' };
  if (rules.enemies.includes(targetNum)) return { type: 'Enemy', score: -1, label: 'Challenging' };
  return { type: 'Neutral', score: 0, label: 'Neutral' };
};

// Interpretations for Pair Sums (1-9)
const pairMeanings = {
  1: { title: "Leadership Flow", desc: "A powerful start. This transition brings initiative, ego, and the drive to push forward. It indicates a section of the name where you take charge." },
  2: { title: "Emotional Connection", desc: "A soft, fluid transition. This pairing brings sensitivity and cooperation, but may cause indecision or emotional fluctuations." },
  3: { title: "Creative Expansion", desc: "A joyful and expressive link. This flow enhances communication and popularity. It indicates a 'lucky patch' in the name." },
  4: { title: "Solidifying Block", desc: "A vibration of hard work. This pairing acts as a 'speed bump'—it slows down the energy to build structure, but can create mental stress or delays." },
  5: { title: "Dynamic Shift", desc: "A fast-moving transition. This pairing brings speed, travel, and adaptability. It creates a sense of freedom but can be unstable." },
  6: { title: "Harmonious Bond", desc: "A luxurious and comforting flow. This link attracts beauty, family support, and financial ease. It is very stabilizing." },
  7: { title: "Mystical Gap", desc: "A deep, analytical transition. This acts as a 'pause for thought'. It brings intuition but may create social distance or misunderstanding." },
  8: { title: "Karmic Weight", desc: "A high-pressure link. This pairing represents authority and power, but often through struggle or heavy responsibility. A serious vibration." },
  9: { title: "Action Surge", desc: "A high-energy, aggressive flow. This transition brings courage and completion. It pushes the name forward with great force, sometimes impulsively." }
};

// Detailed Number Profiles (1-9)
const numberDetailedMeanings = {
  1: "The Leader (Sun). Independent, ambitious, and original. You are a self-starter who prefers to lead. You have a strong drive for success and innovation, often paving your own way rather than following others. Your challenge is to lead without being domineering.",
  2: "The Diplomat (Moon). Sensitive, cooperative, and intuitive. You are a peacemaker who thrives in partnerships. You have a natural ability to understand others' feelings and bring harmony to conflicting situations. You may struggle with being too sensitive.",
  3: "The Creative (Jupiter). Expressive, social, and joyful. You bring optimism and communication skills. You are often the life of the party and have a talent for words and art. Your challenge is to stay focused and avoid scattering your energy.",
  4: "The Builder (Rahu). Practical, disciplined, and hard-working. You value order and solid foundations. You are reliable and excellent at managing details. You may need to guard against being too rigid or stubborn.",
  5: "The Adventurer (Mercury). Free-spirited, adaptable, and clever. You love change and intellectual stimulation. You are a natural promoter and quick thinker. You thrive on variety but must learn to finish what you start.",
  6: "The Nurturer (Venus). Responsible, loving, and artistic. You focus on home, family, and beauty. You are often the caretaker of your community. Your challenge is to help others without interfering or becoming overburdened.",
  7: "The Mystic (Ketu). Analytical, spiritual, and introspective. You seek deeper truths and value solitude. You are a thinker and a philosopher who looks beneath the surface. You must avoid becoming socially isolated or cynical.",
  8: "The Executive (Saturn). Ambitious, efficient, and material-focused. You seek success and power. You have a natural understanding of money and authority. You must learn to balance material ambition with spiritual values.",
  9: "The Humanitarian (Mars). Compassionate, selfless, and generous. You want to heal the world. You have a broad perspective and a desire to give back. Your lesson is to let go of the past and practice forgiveness.",
};

const chaldeanCompoundMeanings = {
  10: "The Wheel of Fortune. Honor, faith, and self-confidence. A very lucky number suggesting your plans will succeed.",
  11: "A Lion Muzzled. Represents hidden dangers or trials you must overcome with spiritual strength. Great power if directed wisely.",
  12: "The Sacrifice. Anxiety and suffering caused by others. Be careful who you trust and avoid being victimized.",
  13: "Regeneration. Indicates change and upheaval. If used wisely, it brings power; if not, destruction. A number of transformation.",
  14: "Movement and Challenge. A number of risk and money. Business dealings require caution but can be successful.",
  15: "The Magician. A very lucky number for obtaining favors from others. Associated with art, eloquence, and charisma.",
  16: "The Shattered Citadel. Warns of accidents or defeat of plans. Avoid risky ventures and focus on safety.",
  17: "The Star of the Magi. A highly spiritual and fortunate number representing immortality of name. Success is assured.",
  18: "Material Conflict. Indicates quarrels, family disputes, or danger from natural forces. Requires caution.",
  19: "The Prince of Heaven. One of the luckiest numbers. Promises success, honor, happiness, and fulfillment.",
  20: "The Awakening. A call to action for a new purpose or plan. It is a spiritual number, not material.",
  21: "The Crown of the Magi. Indicates victory after a long struggle. Success is assured late in life.",
  22: "False Judgment. A warning of illusion and bad decisions. Be careful of dreaming without acting.",
  23: "The Royal Star of the Lion. A promise of success, help from superiors, and protection. A very fortunate number.",
  24: "Love and Creativity. Luck in love and assistance from people in high positions. Success through attraction.",
  25: "Strength through Experience. Success comes after learning difficult lessons. Growth through trials.",
  26: "Partnership Dangers. Warns of disasters brought about by association with others. carefully vet partners.",
  27: "The Sceptre. A number of authority and command. Very good for intellect and leadership.",
  28: "The Trusting Lamb. Indicates loss through trusting others too much. Legal issues may arise.",
  29: "Uncertainty. Warning of deception and unexpected dangers. A number requiring constant vigilance.",
  30: "Mental Superiority. A thoughtful, lonely number. Good for history or retrospective, but not commerce.",
  31: "The Recluse. Similar to 30, but more isolated. Not good for worldly success, favors the hermit.",
  32: "Communication. Success with large groups of people or international connections. Good for mass media.",
  33: "Universal Service. A fortunate number if used for the good of others, otherwise it can be burdening."
};

const letterMeanings = {
  A: "This is a year of mental clarity and new beginnings. The vibration of 'A' brings independence and the drive to start fresh projects. You may feel a surge of ego or a desire to lead. It's an excellent time to stand on your own feet and make bold decisions.",
  B: "A period calling for cooperation, patience, and sensitivity. The 'B' vibration is about partnerships and emotions. You might feel more introverted or nurturing. It is a time to listen to others and heal relationships rather than force issues.",
  C: "A joyful, creative, and social phase. 'C' encourages self-expression through words, art, or social interaction. You may find yourself scattering energy, so try to focus. It's a lucky time for friendships and enjoying the lighter side of life.",
  D: "A practical year requiring hard work and discipline. The 'D' vibration is not about shortcuts; it's about building solid foundations. You may face obstacles that test your resolve, but overcoming them will secure your future security.",
  E: "A dynamic year full of movement and change. 'E' brings freedom, travel, and unexpected twists. You may feel restless or desire variety. It is a good time to promote yourself and adapt to new circumstances, but avoid being impulsive.",
  F: "A time focused on responsibility, home, and family. The 'F' vibration highlights domestic matters and duty. You may be called upon to care for others or settle family issues. It brings a warm, protective energy but requires self-sacrifice.",
  G: "A spiritual and introspective period. 'G' is the vibration of the loner or the mystic. You may prefer solitude to study, think, or meditate. It is not the best time for aggressive commercial expansion, but excellent for planning and self-analysis.",
  H: "A powerful phase for financial gain and material achievement. The 'H' vibration demands effort but rewards it with success. You may deal with legal matters or corporate structures. It is a time to be executive and manage your resources wisely.",
  I: "A time of completion and sensitivity. 'I' represents the end of a cycle. You may feel emotional or dramatic. It is a period to finish old projects and let go of what no longer serves you. Avoid starting brand new long-term ventures now.",
  J: "A period of renewal and ambition. Like 'A', 'J' is a leader, but with more maturity. You will feel a strong desire to improve your station in life. It represents a fresh start with the potential for financial gain if you take the initiative.",
  K: "A time of nervous energy and sudden inspiration. 'K' is a master vibration of intuition. You may feel 'keyed up' or anxious. Trust your hunches, as they are likely correct. Seek balance to avoid emotional extremes.",
  L: "A social and creative time, similar to 'C' but more mental. You will gather knowledge and share it. It can bring travel and pleasant associations. Be careful not to be indecisive or sacrifice your own needs just to please others.",
  M: "A serious phase focused on stability and manual work. 'M' brings a heavy workload but builds character. You must be practical and down-to-earth. It is a time to fix things, organize your life, and attend to the details.",
  N: "A time of versatility and sensuality. 'N' brings many changes and requires flexibility. You may experience a busy social life or public activity. It is a sensory period—enjoy the physical world but don't lose your direction.",
  O: "A period requiring patience and study. 'O' can bring hidden matters to light. You may deal with institutions or large organizations. It is a time to learn and observe rather than act impulsively. Secure your home base.",
  P: "A time for introspection and analyzing your true desires. 'P' can make you feel mentally isolated even in a crowd. Use this time to study metaphysics or analyze your plans. Don't let your thoughtful nature be mistaken for coldness.",
  Q: "A powerful period of business activity and financial focus. 'Q' brings strong executive ability but can be erratic. You may experience sudden financial ups and downs. Maintain your authority but avoid being domineering.",
  R: "A time of emotional power and helping others. 'R' is associated with tolerance and humanity. You may face heavy responsibilities that require a cool head. It is a time of endings and new starts, often involving charity or public service.",
  S: "A highly emotional and dramatic period. 'S' brings turning points. You may face intense experiences that change your perspective. It is a time of fluctuations—success followed by challenge. Stay grounded.",
  T: "A time for peace, cooperation, and waiting. 'T' is the peacemaker. You may feel sensitive to your environment. Do not force things; let life unfold. It is a time to build alliances and settle disputes calmly.",
  U: "A creative and social phase where your intuition is strong. 'U' brings luck in social affairs but a loss of focus. You may scatter your energies. Protect your nervous system and avoid drama.",
  V: "A master period of building and manifesting. 'V' is powerful and commanding. Your dreams can become reality now through hard work. It connects the spiritual with the material. Think big.",
  W: "A time of change and variety. 'W' brings ups and downs. You may feel restless and desire adventure. Channel this energy into constructive change rather than mere disruption. Communication is highlighted.",
  X: "A period of responsibility towards others. 'X' is often a vibration of sacrifice. You may have to care for family or community at your own expense. It brings public notice, but ensure it is for the right reasons.",
  Y: "A spiritual or analytical phase. 'Y' is mystical. You might feel a need to withdraw and think deeply about the mysteries of life. It is a period of psychic opening and intellectual discovery.",
  Z: "A powerful time of hope, inspiration, and material success. 'Z' brings a zest for life. It is a time to organize large projects and trust in your ability to succeed. Keep your optimism high."
};

// Helper: Reduce number to single digit
const reduceNumber = (num, strict = false) => {
  let n = parseInt(num);
  if (isNaN(n)) return 0;
  
  while (n > 9) {
    if (!strict && (n === 11 || n === 22 || n === 33)) return n;
    n = n.toString().split('').reduce((acc, curr) => acc + parseInt(curr), 0);
  }
  return n;
};

// Helper: Calculate Pairings
const calculatePairings = (cleanName) => {
  let pairs = [];
  if (cleanName.length < 2) return pairs;

  for (let i = 0; i < cleanName.length - 1; i++) {
    const char1 = cleanName[i];
    const char2 = cleanName[i+1];
    const v1 = chaldeanMap[char1] || 0;
    const v2 = chaldeanMap[char2] || 0;
    
    // Calculate Pair Sum and Reduce to Single Digit for interpretation
    const sum = v1 + v2;
    const reducedSum = reduceNumber(sum, true); // Strict 1-9
    
    pairs.push({
      chars: `${char1}-${char2}`,
      values: `${v1} + ${v2}`,
      sum: sum,
      vibration: reducedSum,
      meaning: pairMeanings[reducedSum]
    });
  }
  return pairs;
};

// Helper: Calculate Name Value
const calculateName = (name, systemMap) => {
  const cleanName = name.toUpperCase().replace(/[^A-Z]/g, '');
  let sum = 0;
  let breakdown = [];
  
  for (let char of cleanName) {
    const val = systemMap[char] || 0;
    sum += val;
    breakdown.push({ char, val });
  }
  
  const reduced = reduceNumber(sum, false);
  const strictReduced = reduceNumber(sum, true); 
  const pairings = calculatePairings(cleanName);
  
  return { sum, reduced, strictReduced, breakdown, cleanName, pairings };
};

// Helper: Calculate Age and Current Letter Vibration
const calculateAgeVibration = (name, dob) => {
  const cleanName = name.toUpperCase().replace(/[^A-Z]/g, '');
  if (!dob || cleanName.length === 0) return null;

  const birthDate = new Date(dob);
  const today = new Date();
  
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  const currentIndex = age % cleanName.length;
  const currentLetter = cleanName[currentIndex];
  
  const nextIndex = (age + 1) % cleanName.length;
  const nextLetter = cleanName[nextIndex];

  return {
    age,
    currentLetter,
    currentMeaning: letterMeanings[currentLetter] || "A time of unique potential.",
    nextLetter,
    nextMeaning: letterMeanings[nextLetter] || "A time of unique potential.",
    totalLength: cleanName.length
  };
};

// Helper: Date Calculations
const calculateDate = (dob) => {
  if (!dob) return { psychic: 0, destiny: 0 };
  const date = new Date(dob);
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  
  const psychic = reduceNumber(day, true); // Strict 1-9
  
  const fullString = `${day}${month}${year}`;
  const totalSum = fullString.split('').reduce((acc, curr) => acc + parseInt(curr), 0);
  const destiny = reduceNumber(totalSum, true); // Strict 1-9
  
  return { psychic, destiny, day, month, year };
};

const getChaldeanMeaning = (num) => {
  if (chaldeanCompoundMeanings[num]) return chaldeanCompoundMeanings[num];
  if (num > 52) return "A powerful vibration requiring balance. This is a high-frequency number often associated with public life or heavy responsibilities.";
  return "A compound number of mystery and potential.";
};

// --- COMPONENT ---

export default function NamePronology() {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [report, setReport] = useState(null);

  const generateReport = (e) => {
    e.preventDefault();
    if (!name || !dob) return;

    const chaldean = calculateName(name, chaldeanMap);
    const ageVibration = calculateAgeVibration(name, dob);
    const birthData = calculateDate(dob);

    // Calculate Relationships
    const driverRel = getRelationship(birthData.psychic, chaldean.strictReduced);
    const conductorRel = getRelationship(birthData.destiny, chaldean.strictReduced);

    setReport({
      name,
      dob,
      chaldean,
      ageVibration,
      birthData,
      driverRel,
      conductorRel,
      timestamp: new Date().toLocaleDateString()
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const reset = () => {
    setReport(null);
    setName('');
    setDob('');
  };

  const renderRelIcon = (type) => {
    if (type === 'Friend') return <ShieldCheck className="h-6 w-6 text-green-600" />;
    if (type === 'Enemy') return <AlertTriangle className="h-6 w-6 text-red-600" />;
    return <Scale className="h-6 w-6 text-yellow-600" />;
  };

  const getRelColor = (type) => {
    if (type === 'Friend') return 'bg-green-50 border-green-200 text-green-800';
    if (type === 'Enemy') return 'bg-red-50 border-red-200 text-red-800';
    return 'bg-yellow-50 border-yellow-200 text-yellow-800';
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans print:bg-white">
      
      {/* HEADER */}
      <header className="bg-indigo-900 text-white p-6 shadow-lg print:hidden">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
             <img 
              src="https://ik.imagekit.io/alj2mkmic/WhatsApp%20Image%202025-12-11%20at%2010.45.10%20PM.jpeg?updatedAt=1765473418361" 
              alt="Divine Aura Logo" 
              className="h-12 w-12 rounded-full border-2 border-yellow-400 object-cover"
            />
            <h1 className="text-2xl font-bold tracking-wider">Divine<span className="text-yellow-400">Aura</span></h1>
          </div>
          <p className="text-indigo-200 text-sm hidden sm:block">Advanced Name Numerology Software</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        
        {/* INPUT FORM */}
        {!report && (
          <div className="bg-white rounded-xl shadow-xl p-8 max-w-lg mx-auto mt-10 border border-slate-200">
            <div className="text-center mb-8">
              <Calculator className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-slate-800">Generate Your Report</h2>
              <p className="text-slate-500 mt-2">Enter your details for a complete Name & Birth Chart Analysis.</p>
            </div>

            <form onSubmit={generateReport} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all uppercase"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Date of Birth</label>
                <input
                  type="date"
                  required
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-md flex items-center justify-center space-x-2"
              >
                <Star className="h-5 w-5" />
                <span>Analyze Chart</span>
              </button>
            </form>
          </div>
        )}

        {/* REPORT VIEW */}
        {report && (
          <div className="animate-fade-in">
            
            {/* ACTION BAR */}
            <div className="flex justify-between items-center mb-6 print:hidden bg-indigo-50 p-4 rounded-lg border border-indigo-100">
              <button onClick={reset} className="flex items-center text-indigo-600 hover:text-indigo-800 font-medium">
                <RefreshCw className="h-4 w-4 mr-2" />
                New Analysis
              </button>
              <button 
                onClick={handlePrint}
                className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg flex items-center shadow-sm transition-all"
              >
                <Printer className="h-4 w-4 mr-2" />
                Print PDF Report
              </button>
            </div>

            {/* PRINTABLE AREA */}
            <div id="print-area" className="bg-white shadow-2xl rounded-xl overflow-hidden w-full">
              
              {/* Report Header */}
              <div className="bg-slate-900 text-white p-10 text-center">
                <div className="flex justify-center mb-6">
                   <img 
                    src="https://ik.imagekit.io/alj2mkmic/WhatsApp%20Image%202025-12-11%20at%2010.45.10%20PM.jpeg?updatedAt=1765473418361" 
                    alt="Divine Aura Logo" 
                    className="h-16 w-16 rounded-full border-2 border-yellow-400 object-cover"
                  />
                </div>
                <h1 className="text-4xl font-serif font-bold mb-4 uppercase tracking-widest">{report.name}</h1>
                <p className="text-slate-300 text-lg">Born: {new Date(report.dob).toLocaleDateString(undefined, {dateStyle: 'long'})}</p>
                <p className="text-xs mt-6 text-slate-400 uppercase tracking-widest">Advanced Numerology Report</p>
              </div>

              <div className="p-10 print:p-8">
                
                {/* 1. KEY NUMBERS (Horizontal) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 border-b pb-12 border-slate-200 break-inside-avoid">
                  
                  {/* Driver */}
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 text-center">
                    <span className="text-sm font-bold text-slate-500 uppercase tracking-wider block mb-2">Driver (Psychic)</span>
                    <span className="text-5xl font-bold text-indigo-600">{report.birthData.psychic}</span>
                    <p className="text-xs text-slate-500 mt-2">Inner Self</p>
                  </div>

                  {/* Name */}
                  <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 text-center transform scale-105 shadow-md">
                    <span className="text-sm font-bold text-indigo-800 uppercase tracking-wider block mb-2">Name (Single)</span>
                    <span className="text-6xl font-bold text-indigo-900">{report.chaldean.strictReduced}</span>
                    <p className="text-xs text-indigo-600 mt-2">Compound: {report.chaldean.sum}</p>
                  </div>

                  {/* Conductor */}
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 text-center">
                    <span className="text-sm font-bold text-slate-500 uppercase tracking-wider block mb-2">Conductor (Destiny)</span>
                    <span className="text-5xl font-bold text-indigo-600">{report.birthData.destiny}</span>
                    <p className="text-xs text-slate-500 mt-2">Life Path</p>
                  </div>
                </div>

                {/* 2. CHALDEAN ANALYSIS */}
                <div className="mb-14 border-b pb-12 border-slate-200 break-inside-avoid">
                  <div className="flex items-center space-x-2 mb-6">
                    <Star className="h-6 w-6 text-indigo-600" />
                    <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-wide">Name Analysis</h2>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100">
                      <h3 className="font-bold text-indigo-800 mb-2 text-lg">Compound Meaning ({report.chaldean.sum}):</h3>
                      <p className="text-slate-700 leading-relaxed">{getChaldeanMeaning(report.chaldean.sum)}</p>
                    </div>
                  </div>
                </div>

                {/* 3. LIFE PATH PROFILE (Detailed) */}
                <div className="mb-14 border-b pb-12 border-slate-200 break-inside-avoid">
                   <div className="flex items-center space-x-2 mb-6">
                    <FileText className="h-6 w-6 text-indigo-600" />
                    <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-wide">Life Path Profile</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* Psychic Number */}
                    <div className="p-6 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-bold text-slate-700">Driver Number</h3>
                        <span className="text-3xl font-bold text-indigo-600">{report.birthData.psychic}</span>
                      </div>
                      <p className="text-xs text-slate-500 uppercase font-bold mb-3">Derived from Day of Birth ({report.birthData.day})</p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {numberDetailedMeanings[report.birthData.psychic]}
                      </p>
                    </div>

                    {/* Destiny Number */}
                    <div className="p-6 rounded-lg bg-slate-50 border border-slate-200">
                       <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-bold text-slate-700">Conductor Number</h3>
                        <span className="text-3xl font-bold text-indigo-600">{report.birthData.destiny}</span>
                      </div>
                      <p className="text-xs text-slate-500 uppercase font-bold mb-3">Derived from Full DOB</p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {numberDetailedMeanings[report.birthData.destiny]}
                      </p>
                    </div>

                  </div>
                </div>

                {/* 4. RELATIONSHIP EFFECTS */}
                <div className="mb-14 border-b pb-12 border-slate-200 break-inside-avoid">
                  <div className="flex items-center space-x-2 mb-6">
                    <Activity className="h-6 w-6 text-indigo-600" />
                    <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-wide">Vibrational Compatibility</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* Relation 1: Name vs Driver */}
                    <div className={`p-6 rounded-xl border ${getRelColor(report.driverRel.type)}`}>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-lg">Name vs. Driver</h3>
                        {renderRelIcon(report.driverRel.type)}
                      </div>
                      <div className="flex items-center gap-4 mb-4 text-sm font-mono">
                         <span className="font-bold">Name ({report.chaldean.strictReduced})</span>
                         <ArrowRight className="h-4 w-4" />
                         <span className="font-bold">Driver ({report.birthData.psychic})</span>
                      </div>
                      
                      <div className="text-sm leading-relaxed">
                        <p className="font-bold uppercase tracking-wider mb-2">{report.driverRel.label} Relationship</p>
                        {report.driverRel.type === 'Friend' && (
                          <p>Your Name supports your Driver number perfectly. This means your external identity (Name) is in harmony with your internal nature (Psychic). You likely feel "at home" with yourself, and your natural talents are easily expressed to the world without friction.</p>
                        )}
                        {report.driverRel.type === 'Enemy' && (
                          <p>Your Name creates a vibration that challenges your Driver number. There may be a conflict between who you feel you are inside (Psychic) and how the world sees you (Name). This can create inner tension or a feeling of being misunderstood, but it also drives growth through overcoming contrast.</p>
                        )}
                        {report.driverRel.type === 'Neutral' && (
                          <p>Your Name has a balanced, neutral relationship with your Driver number. It neither aggressively boosts nor blocks your inner nature. This suggests a flexible personality where you can separate your personal feelings from your public image effectively.</p>
                        )}
                      </div>
                    </div>

                    {/* Relation 2: Name vs Conductor */}
                    <div className={`p-6 rounded-xl border ${getRelColor(report.conductorRel.type)}`}>
                       <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-lg">Name vs. Conductor</h3>
                        {renderRelIcon(report.conductorRel.type)}
                      </div>
                      <div className="flex items-center gap-4 mb-4 text-sm font-mono">
                         <span className="font-bold">Name ({report.chaldean.strictReduced})</span>
                         <ArrowRight className="h-4 w-4" />
                         <span className="font-bold">Conductor ({report.birthData.destiny})</span>
                      </div>
                      
                      <div className="text-sm leading-relaxed">
                        <p className="font-bold uppercase tracking-wider mb-2">{report.conductorRel.label} Relationship</p>
                        {report.conductorRel.type === 'Friend' && (
                          <p>Your Name acts as a powerful fuel for your Life Path (Conductor). This is a "lucky" alignment. The opportunities you attract (Destiny) will resonate with your skills and reputation (Name). Success may come more easily because you are "named" for the road you are traveling.</p>
                        )}
                        {report.conductorRel.type === 'Enemy' && (
                          <p>Your Name vibration may struggle against your Life Path (Conductor). You might find that the career or destiny life pushes you toward doesn't quite fit the image or skills your name projects. You may have to work harder to prove yourself in your chosen field.</p>
                        )}
                        {report.conductorRel.type === 'Neutral' && (
                          <p>Your Name allows for a steady journey along your Life Path. It doesn't provide a "supercharge" effect, but it also doesn't create obstacles. You have the freedom to define your success through effort rather than relying solely on vibrational luck.</p>
                        )}
                      </div>
                    </div>

                  </div>
                </div>

                {/* 5. VIBRATIONAL PAIRINGS (NEW SECTION) */}
                <div className="mb-14 border-b pb-12 border-slate-200 break-inside-avoid">
                  <div className="flex items-center space-x-2 mb-6">
                    <Link2 className="h-6 w-6 text-indigo-600" />
                    <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-wide">Vibrational Flow (Pairings)</h2>
                  </div>

                  <p className="text-sm text-slate-500 mb-6">
                    Divine Aura analyzes how one letter flows into the next. Each connection creates a specific vibration.
                  </p>

                  <div className="grid grid-cols-1 gap-4">
                    {report.chaldean.pairings.map((pair, index) => (
                      <div key={index} className="flex flex-col sm:flex-row items-center bg-slate-50 border border-slate-200 rounded-lg p-4">
                        
                        {/* The Pair Visual */}
                        <div className="flex items-center mb-3 sm:mb-0 sm:mr-6">
                          <div className="flex flex-col items-center">
                            <span className="text-xl font-bold text-slate-700">{pair.chars.split('-')[0]}</span>
                          </div>
                          <div className="w-8 h-1 bg-indigo-200 mx-1 relative">
                            <div className="absolute -top-3 left-2 text-xs font-bold text-indigo-500">{pair.sum}</div>
                          </div>
                          <div className="flex flex-col items-center">
                            <span className="text-xl font-bold text-slate-700">{pair.chars.split('-')[1]}</span>
                          </div>
                        </div>

                        {/* The Interpretation */}
                        <div className="flex-1 text-center sm:text-left">
                          <div className="flex items-center justify-center sm:justify-start space-x-2 mb-1">
                            <span className="text-xs font-mono bg-slate-200 px-2 py-0.5 rounded text-slate-600">Values: {pair.values}</span>
                            <ArrowRight className="h-3 w-3 text-slate-400" />
                            <span className="text-sm font-bold text-indigo-700">Vibration {pair.vibration}</span>
                          </div>
                          <h4 className="font-bold text-slate-800 text-sm">{pair.meaning.title}</h4>
                          <p className="text-xs text-slate-600 leading-relaxed mt-1">{pair.meaning.desc}</p>
                        </div>

                      </div>
                    ))}
                  </div>
                </div>

                {/* 6. CURRENT FORECAST */}
                <div className="mb-14 border-b pb-12 border-slate-200 break-inside-avoid">
                  <div className="flex items-center space-x-2 mb-6">
                    <Clock className="h-6 w-6 text-indigo-600" />
                    <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-wide">Age {report.ageVibration.age} Forecast</h2>
                  </div>
                  
                  <div className="bg-white border-l-4 border-indigo-600 pl-6 py-2">
                    <div className="flex items-start">
                      <div className="hidden sm:flex items-center justify-center h-16 w-16 bg-indigo-100 rounded-full text-2xl font-bold text-indigo-800 mr-6 shrink-0">
                        {report.ageVibration.currentLetter}
                      </div>
                      <div>
                        <p className="text-lg text-slate-800 leading-relaxed mb-4">
                          You are currently moving through the vibration of the letter <strong>'{report.ageVibration.currentLetter}'</strong>.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                          {report.ageVibration.currentMeaning}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 7. MATRIX & HARMONY */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 break-inside-avoid mt-8">
                  
                  {/* Name Matrix */}
                  <div>
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 border-b pb-2">Name Matrix</h3>
                    <div className="flex flex-wrap gap-2">
                      {report.chaldean.breakdown.map((item, idx) => (
                        <div key={idx} className={`flex flex-col items-center justify-center w-12 h-16 rounded border ${idx === (report.ageVibration.age % report.ageVibration.totalLength) ? 'bg-indigo-600 text-white ring-2 ring-yellow-400 border-transparent' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
                          <span className="text-xs opacity-70 font-mono">{item.val}</span>
                          <span className="text-xl font-bold">{item.char}</span>
                        </div>
                      ))}
                    </div>
                     <p className="text-xs text-slate-400 mt-2 italic">* Highlighted block indicates current age vibration</p>
                  </div>

                  {/* Harmony Analysis */}
                  <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
                    <div className="flex items-center mb-4 text-yellow-800">
                      <Info className="h-5 w-5 mr-2" />
                      <h3 className="text-lg font-bold">Harmony Analysis</h3>
                    </div>
                    
                    {(report.chaldean.strictReduced === report.birthData.psychic || report.chaldean.strictReduced === report.birthData.destiny) ? (
                       <div className="text-green-800">
                         <p className="font-bold mb-2 text-lg">✨ Excellent Harmony</p>
                         <p className="leading-relaxed">Your Name Number ({report.chaldean.strictReduced}) is in perfect sync with your Birth energy. This creates a natural flow of luck and opportunities. Your path is cleared of many obstacles because your inner nature aligns with your destiny.</p>
                       </div>
                    ) : (
                      <div className="text-slate-700">
                        <p className="font-bold mb-2 text-lg">⚖️ Unique Balance</p>
                        <p className="leading-relaxed">Your Name Number ({report.chaldean.strictReduced}) provides a different vibration than your Birth Number ({report.birthData.destiny}). This suggests you have developed skills (Name) that add variety to your life path. You are versatile and can handle different types of challenges.</p>
                      </div>
                    )}
                  </div>

                </div>

                {/* FOOTER */}
                <div className="border-t-2 mt-16 pt-8 text-center text-xs text-slate-400">
                  <p className="font-bold mb-1">Generated by Divine Aura Software</p>
                  <p>Driver (Inner Self) | Conductor (Life Path) | Name (Vibration)</p>
                </div>

              </div>
            </div>
          </div>
        )}
      </main>

      {/* GLOBAL STYLES FOR PRINTING */}
      <style>{`
        @media print {
          @page { margin: 0.5cm; size: auto; }
          body { 
            -webkit-print-color-adjust: exact !important; 
            print-color-adjust: exact !important; 
            background: white; 
          }
          
          /* Hide UI elements */
          header, form, button, nav { display: none !important; }
          
          /* Reset layout for full width */
          main { 
            max-width: 100% !important; 
            margin: 0 !important; 
            padding: 0 !important; 
          }
          
          #print-area { 
            display: block !important; 
            box-shadow: none !important; 
            border-radius: 0 !important; 
            width: 100% !important;
          }
          
          /* Ensure backgrounds render */
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>
    </div>
  );
}