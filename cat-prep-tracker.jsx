import React, { useState, useEffect } from 'react';
import { Calendar, BookOpen, Brain, Calculator, TrendingUp, CheckCircle2, Circle, Clock, Target, Award, Users, BarChart3, Flame, Zap, Trophy, Star, Sparkles, FileText } from 'lucide-react';

const TIER_SYSTEM = [
  { name: 'Dragon Egg', icon: '🥚', minXP: 0, color: 'from-stone-600 to-stone-700', glow: 'stone' },
  { name: 'Hatchling', icon: '🐣', minXP: 100, color: 'from-emerald-700 to-emerald-800', glow: 'emerald' },
  { name: 'Young Drake', icon: '🦎', minXP: 300, color: 'from-emerald-600 to-teal-700', glow: 'emerald' },
  { name: 'Sky Serpent', icon: '🐍', minXP: 600, color: 'from-amber-600 to-yellow-700', glow: 'amber' },
  { name: 'Wyrm', icon: '🐲', minXP: 1000, color: 'from-rose-700 to-red-800', glow: 'rose' },
  { name: 'Elder Dragon', icon: '🐉', minXP: 1500, color: 'from-rose-600 to-rose-800', glow: 'rose' },
  { name: 'Ancient Dragon', icon: '🔥', minXP: 2200, color: 'from-amber-500 to-orange-700', glow: 'amber' },
  { name: 'Mythic Dragon', icon: '⚡', minXP: 3000, color: 'from-yellow-600 to-amber-700', glow: 'yellow' },
  { name: 'Celestial Dragon', icon: '✨', minXP: 4000, color: 'from-amber-400 to-yellow-600', glow: 'amber' },
  { name: 'ULTRA DRAGON', icon: '👑', minXP: 5500, color: 'from-amber-400 via-yellow-500 to-amber-600', glow: 'rainbow' }
];

// Sound Effects using Web Audio API
const playSound = (type) => {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  switch(type) {
    case 'click':
      oscillator.frequency.value = 800;
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.1);
      break;
    case 'complete':
      oscillator.frequency.value = 523.25; // C5
      gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
      setTimeout(() => {
        const osc2 = audioContext.createOscillator();
        const gain2 = audioContext.createGain();
        osc2.connect(gain2);
        gain2.connect(audioContext.destination);
        osc2.frequency.value = 659.25; // E5
        gain2.gain.setValueAtTime(0.15, audioContext.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        osc2.start(audioContext.currentTime);
        osc2.stop(audioContext.currentTime + 0.3);
      }, 100);
      break;
    case 'achievement':
      const frequencies = [523.25, 659.25, 783.99]; // C-E-G chord
      frequencies.forEach((freq, i) => {
        setTimeout(() => {
          const osc = audioContext.createOscillator();
          const gain = audioContext.createGain();
          osc.connect(gain);
          gain.connect(audioContext.destination);
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.2, audioContext.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
          osc.start(audioContext.currentTime);
          osc.stop(audioContext.currentTime + 0.5);
        }, i * 100);
      });
      break;
    case 'levelup':
      const melody = [523.25, 587.33, 659.25, 783.99, 880.00];
      melody.forEach((freq, i) => {
        setTimeout(() => {
          const osc = audioContext.createOscillator();
          const gain = audioContext.createGain();
          osc.connect(gain);
          gain.connect(audioContext.destination);
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.15, audioContext.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
          osc.start(audioContext.currentTime);
          osc.stop(audioContext.currentTime + 0.3);
        }, i * 80);
      });
      break;
  }
};

export default function CATPrep() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [studyLog, setStudyLog] = useState([]);
  const [dailyTodos, setDailyTodos] = useState([
    { id: 1, section: 'VARC', task: 'Read 2 editorial articles (The Hindu/Economist)', completed: false, time: 30, xp: 15 },
    { id: 2, section: 'VARC', task: 'Solve 4 RC passages with comprehension notes', completed: false, time: 45, xp: 25 },
    { id: 3, section: 'VARC', task: 'Practice 10 verbal ability questions', completed: false, time: 20, xp: 15 },
    { id: 4, section: 'DILR', task: 'Solve 2 DI sets (bar graphs, pie charts)', completed: false, time: 40, xp: 25 },
    { id: 5, section: 'DILR', task: 'Solve 2 LR sets (puzzles, arrangements)', completed: false, time: 40, xp: 25 },
    { id: 6, section: 'QA', task: 'Revise arithmetic concepts (20 problems)', completed: false, time: 45, xp: 25 },
    { id: 7, section: 'QA', task: 'Practice algebra/geometry (15 problems)', completed: false, time: 35, xp: 20 },
    { id: 8, section: 'General', task: 'Review and update error log', completed: false, time: 15, xp: 10 },
    { id: 9, section: 'General', task: 'Analyze yesterday\'s performance', completed: false, time: 10, xp: 10 }
  ]);
  const [mockTests, setMockTests] = useState([]);
  const [crackuClasses, setCrackuClasses] = useState({ total: 0, attended: 0 });
  const [streak, setStreak] = useState(0);
  const [totalXP, setTotalXP] = useState(0);
  const [prevTier, setPrevTier] = useState(0);
  const [sectionStats, setSectionStats] = useState({
    VARC: { hoursStudied: 0, questionsAttempted: 0, accuracy: 0, target: 38 },
    DILR: { hoursStudied: 0, questionsAttempted: 0, accuracy: 0, target: 40 },
    QA: { hoursStudied: 0, questionsAttempted: 0, accuracy: 0, target: 36 }
  });

  const examDate = new Date('2026-11-30');
  const today = new Date();
  const daysLeft = Math.ceil((examDate - today) / (1000 * 60 * 60 * 24));

  const getCurrentTier = () => {
    for (let i = TIER_SYSTEM.length - 1; i >= 0; i--) {
      if (totalXP >= TIER_SYSTEM[i].minXP) {
        return { 
          ...TIER_SYSTEM[i], 
          index: i,
          nextTier: TIER_SYSTEM[i + 1] || null
        };
      }
    }
    return { ...TIER_SYSTEM[0], index: 0, nextTier: TIER_SYSTEM[1] };
  };

  const toggleTodo = (id) => {
    setDailyTodos(dailyTodos.map(todo => {
      if (todo.id === id) {
        const newCompleted = !todo.completed;
        if (newCompleted && !todo.completed) {
          const newXP = totalXP + todo.xp;
          const currentTierIndex = getCurrentTier().index;
          setTotalXP(newXP);
          
          // Check for level up
          const newTierIndex = TIER_SYSTEM.findIndex((tier, i) => 
            i === TIER_SYSTEM.length - 1 ? newXP >= tier.minXP : newXP >= tier.minXP && newXP < TIER_SYSTEM[i + 1].minXP
          );
          
          if (newTierIndex > currentTierIndex) {
            playSound('levelup');
          } else {
            playSound('complete');
          }
        } else if (!newCompleted && todo.completed) {
          setTotalXP(prev => prev - todo.xp);
        }
        return { ...todo, completed: newCompleted };
      }
      return todo;
    }));
  };

  const addStudySession = (section, hours, questions, correct) => {
    const accuracy = questions > 0 ? Math.round((correct / questions) * 100) : 0;
    const newSession = {
      id: Date.now(),
      section,
      hours,
      questions,
      correct,
      accuracy,
      date: new Date().toLocaleDateString()
    };
    
    setStudyLog([newSession, ...studyLog]);
    
    setSectionStats(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        hoursStudied: prev[section].hoursStudied + parseFloat(hours),
        questionsAttempted: prev[section].questionsAttempted + parseInt(questions),
        accuracy: Math.round(((prev[section].questionsAttempted * prev[section].accuracy / 100 + parseInt(correct)) / 
                  (prev[section].questionsAttempted + parseInt(questions))) * 100) || accuracy
      }
    }));
    
    playSound('click');
  };

  const addMockTest = (score, varc, dilr, qa) => {
    const newMock = {
      id: Date.now(),
      score: parseInt(score),
      varc: parseInt(varc),
      dilr: parseInt(dilr),
      qa: parseInt(qa),
      date: new Date().toLocaleDateString()
    };
    setMockTests([newMock, ...mockTests]);
    
    // Award XP based on mock score (100 for taking it + bonus for high scores)
    let mockXP = 100;
    if (parseInt(score) >= 150) mockXP += 50;
    if (parseInt(score) >= 180) mockXP += 50;
    if (parseInt(score) >= 200) mockXP += 100;
    setTotalXP(prev => prev + mockXP);
    
    playSound('achievement');
  };

  const totalHoursStudied = Object.values(sectionStats).reduce((sum, stat) => sum + stat.hoursStudied, 0);
  const completedTodos = dailyTodos.filter(t => t.completed).length;
  const totalTimeToday = dailyTodos.filter(t => t.completed).reduce((sum, t) => sum + t.time, 0);
  const currentTier = getCurrentTier();
  const xpToNext = currentTier.nextTier ? currentTier.nextTier.minXP - totalXP : 0;
  const xpProgress = currentTier.nextTier ? 
    ((totalXP - currentTier.minXP) / (currentTier.nextTier.minXP - currentTier.minXP)) * 100 : 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-950 via-amber-950 to-stone-900 text-amber-50 p-6 relative overflow-hidden">
      {/* Enhanced Decorative Elements - Royal Dark Academia */}
      <div className="fixed inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-800 to-transparent animate-pulse"></div>
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-rose-900 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-emerald-900 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-900 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header with Tier System */}
        <div className="mb-8 border-b border-amber-700/30 pb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent mb-2 tracking-tight font-serif">
                CAT 2026 Preparation
              </h1>
              <p className="text-amber-700 text-sm font-serif italic">Target: 99+ Percentile • Journey to IIM</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-yellow-600 bg-clip-text text-transparent mb-1 font-serif">{daysLeft}</div>
              <div className="text-sm text-amber-700 font-serif">days remaining</div>
              <div className="text-xs text-amber-600 mt-1">Nov 30, 2026</div>
            </div>
          </div>

          {/* Tier System Display */}
          <div className={`bg-gradient-to-r ${currentTier.color} p-1 rounded-2xl shadow-2xl`}>
            <div className="bg-stone-950/95 backdrop-blur rounded-xl p-6 border border-amber-800/30">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={`text-6xl ${currentTier.glow === 'rainbow' ? 'animate-pulse' : ''}`}>
                    {currentTier.icon}
                  </div>
                  <div>
                    <div className={`text-3xl font-bold bg-gradient-to-r ${currentTier.color} bg-clip-text text-transparent font-serif`}>
                      {currentTier.name}
                    </div>
                    <div className="text-sm text-amber-700 font-serif mt-1">
                      Level {currentTier.index + 1} • {totalXP.toLocaleString()} XP
                    </div>
                  </div>
                </div>
                {currentTier.nextTier && (
                  <div className="text-right">
                    <div className="text-xs text-amber-800 mb-1 font-serif">Next: {currentTier.nextTier.name}</div>
                    <div className="text-2xl">{currentTier.nextTier.icon}</div>
                    <div className="text-xs text-amber-700 mt-1 font-serif">{xpToNext.toLocaleString()} XP to go</div>
                  </div>
                )}
              </div>
              {currentTier.nextTier && (
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-amber-700 font-serif">Progress to {currentTier.nextTier.name}</span>
                    <span className="text-amber-500 font-mono font-bold">{Math.round(xpProgress)}%</span>
                  </div>
                  <div className="h-3 bg-stone-900 rounded-full overflow-hidden shadow-inner border border-amber-900/50">
                    <div 
                      className={`h-full bg-gradient-to-r ${currentTier.nextTier.color} transition-all duration-500 shadow-lg`}
                      style={{ width: `${Math.min(xpProgress, 100)}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats Bar */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-stone-900/70 backdrop-blur border border-rose-800/40 rounded-xl p-4 hover:border-rose-700/60 hover:shadow-lg hover:shadow-rose-900/30 transition-all group">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-900/40 to-red-900/40 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform border border-rose-800/30">
                <Flame className="w-6 h-6 text-rose-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-rose-400 font-serif">{streak}</div>
                <div className="text-xs text-amber-700">Day Streak</div>
              </div>
            </div>
          </div>

          <div className="bg-stone-900/70 backdrop-blur border border-emerald-800/40 rounded-xl p-4 hover:border-emerald-700/60 hover:shadow-lg hover:shadow-emerald-900/30 transition-all group">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-900/40 to-teal-900/40 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform border border-emerald-800/30">
                <Clock className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-400 font-serif">{Math.round(totalHoursStudied)}</div>
                <div className="text-xs text-amber-700">Total Hours</div>
              </div>
            </div>
          </div>

          <div className="bg-stone-900/70 backdrop-blur border border-amber-800/40 rounded-xl p-4 hover:border-amber-700/60 hover:shadow-lg hover:shadow-amber-900/30 transition-all group">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-900/40 to-yellow-900/40 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform border border-amber-800/30">
                <CheckCircle2 className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-amber-400 font-serif">{completedTodos}/{dailyTodos.length}</div>
                <div className="text-xs text-amber-700">Today's Tasks</div>
              </div>
            </div>
          </div>

          <div className="bg-stone-900/70 backdrop-blur border border-yellow-800/40 rounded-xl p-4 hover:border-yellow-700/60 hover:shadow-lg hover:shadow-yellow-900/30 transition-all group">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-900/40 to-amber-900/40 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform border border-yellow-800/30">
                <BarChart3 className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-500 font-serif">{mockTests.length}</div>
                <div className="text-xs text-amber-700">Mocks Taken</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
            { id: 'varc', label: 'VARC', icon: BookOpen },
            { id: 'dilr', label: 'DILR', icon: Brain },
            { id: 'qa', label: 'Quant', icon: Calculator },
            { id: 'mocks', label: 'Mock Tests', icon: FileText },
            { id: 'cracku', label: 'Cracku Classes', icon: Users },
            { id: 'todos', label: 'Daily Plan', icon: CheckCircle2 }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                playSound('click');
                setActiveTab(tab.id);
              }}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all whitespace-nowrap font-serif
                ${activeTab === tab.id 
                  ? 'bg-gradient-to-r from-amber-700 to-yellow-700 text-amber-50 shadow-xl shadow-amber-900/50 scale-105 border border-amber-600' 
                  : 'bg-stone-900/60 text-amber-600 hover:text-amber-400 border border-amber-900/40 hover:border-amber-800/60 hover:shadow-lg'}`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Section Overview */}
            <div className="grid grid-cols-3 gap-4">
              {Object.entries(sectionStats).map(([section, stats]) => (
                <div key={section} className="bg-stone-900/70 backdrop-blur border border-amber-800/40 rounded-xl p-6 hover:border-amber-700/60 hover:shadow-xl transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent font-serif">{section}</h3>
                    <Target className="w-6 h-6 text-amber-500" />
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-2">
                        <span className="text-amber-700">Hours Studied</span>
                        <span className="text-emerald-400 font-mono font-bold">{stats.hoursStudied.toFixed(1)}h</span>
                      </div>
                      <div className="h-2 bg-stone-950/70 rounded-full overflow-hidden shadow-inner border border-amber-900/30">
                        <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-600 shadow-lg transition-all" 
                             style={{ width: `${Math.min((stats.hoursStudied / 100) * 100, 100)}%` }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-2">
                        <span className="text-amber-700">Accuracy</span>
                        <span className={`font-mono font-bold ${stats.accuracy >= 85 ? 'text-emerald-400' : 'text-amber-500'}`}>
                          {stats.accuracy}%
                        </span>
                      </div>
                      <div className="h-2 bg-stone-950/70 rounded-full overflow-hidden shadow-inner border border-amber-900/30">
                        <div className={`h-full transition-all shadow-lg ${stats.accuracy >= 85 ? 'bg-gradient-to-r from-emerald-500 to-green-600' : 'bg-gradient-to-r from-amber-500 to-yellow-600'}`}
                             style={{ width: `${stats.accuracy}%` }}></div>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-amber-900/30">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-amber-700 font-serif">Target Score</span>
                        <span className="text-lg font-bold text-amber-400 font-serif">{stats.target}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Study Sessions */}
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-6 shadow-xl">
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-400" />
                Recent Study Sessions
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {studyLog.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-3">📚</div>
                    <p className="text-slate-500 text-sm">No study sessions logged yet.</p>
                    <p className="text-slate-600 text-xs mt-1">Start tracking your progress!</p>
                  </div>
                ) : (
                  studyLog.slice(0, 10).map(session => (
                    <div key={session.id} className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-slate-700/30 hover:border-slate-600 hover:shadow-lg transition-all">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full shadow-lg ${
                          session.section === 'VARC' ? 'bg-purple-500 shadow-purple-500/50' : 
                          session.section === 'DILR' ? 'bg-cyan-500 shadow-cyan-500/50' : 'bg-pink-500 shadow-pink-500/50'
                        }`}></div>
                        <div>
                          <div className="text-sm font-medium">{session.section}</div>
                          <div className="text-xs text-slate-500">{session.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-xs">
                        <span className="text-slate-400 font-mono">{session.hours}h</span>
                        <span className="text-slate-400 font-mono">{session.correct}/{session.questions}</span>
                        <span className={`font-mono font-bold ${session.accuracy >= 85 ? 'text-green-400' : 'text-amber-400'}`}>
                          {session.accuracy}%
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Mock Test Performance */}
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-6 shadow-xl">
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                Mock Test Performance
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {mockTests.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-3">🎯</div>
                    <p className="text-slate-500 text-sm">No mock tests taken yet.</p>
                    <p className="text-slate-600 text-xs mt-1">Go to Mock Tests tab to start!</p>
                  </div>
                ) : (
                  mockTests.map(mock => (
                    <div key={mock.id} className="p-5 bg-slate-900/50 rounded-lg border border-slate-700/30 hover:border-slate-600 hover:shadow-lg transition-all">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-slate-300">{mock.date}</span>
                        <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                          {mock.score}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-3 text-xs">
                        <div className="flex justify-between p-2 bg-purple-500/10 rounded border border-purple-500/20">
                          <span className="text-slate-400">VARC</span>
                          <span className="text-purple-400 font-mono font-bold">{mock.varc}</span>
                        </div>
                        <div className="flex justify-between p-2 bg-cyan-500/10 rounded border border-cyan-500/20">
                          <span className="text-slate-400">DILR</span>
                          <span className="text-cyan-400 font-mono font-bold">{mock.dilr}</span>
                        </div>
                        <div className="flex justify-between p-2 bg-pink-500/10 rounded border border-pink-500/20">
                          <span className="text-slate-400">QA</span>
                          <span className="text-pink-400 font-mono font-bold">{mock.qa}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* VARC Tab */}
        {activeTab === 'varc' && (
          <SectionTab 
            section="VARC" 
            color="purple" 
            stats={sectionStats.VARC}
            onAddSession={addStudySession}
            tips={[
              "Read 2-3 editorial articles daily from The Hindu, The Economist, or Aeon",
              "Focus on RC passages - aim for 16 questions with high accuracy",
              "Practice para-jumbles and sentence correction daily",
              "Build vocabulary through reading, not rote memorization",
              "Time yourself: 2-3 minutes per RC passage read, then answer questions"
            ]}
          />
        )}

        {/* DILR Tab */}
        {activeTab === 'dilr' && (
          <SectionTab 
            section="DILR" 
            color="cyan" 
            stats={sectionStats.DILR}
            onAddSession={addStudySession}
            tips={[
              "Solve 2 DI sets + 2 LR sets daily minimum",
              "Target: 2 full sets + 1 partial set with 95%+ accuracy",
              "Practice non-traditional, logic-based sets (not just data-heavy)",
              "Focus on bar graphs, pie charts, caselets, and puzzles",
              "Time limit: 12-15 minutes per set maximum"
            ]}
          />
        )}

        {/* QA Tab */}
        {activeTab === 'qa' && (
          <SectionTab 
            section="QA" 
            color="pink" 
            stats={sectionStats.QA}
            onAddSession={addStudySession}
            tips={[
              "Master arithmetic and algebra - highest weightage topics",
              "Practice 20-30 problems daily across different topics",
              "Focus on concepts, not shortcuts - CAT tests understanding",
              "Key areas: percentages, ratio, time-work, profit-loss, geometry",
              "Accuracy target: 85%+ with strategic question selection"
            ]}
          />
        )}

        {/* Mock Tests Tab */}
        {activeTab === 'mocks' && (
          <div className="space-y-6">
            {/* Mock Stats Overview */}
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-slate-800/50 backdrop-blur border border-amber-500/30 rounded-xl p-5 hover:shadow-xl transition-all">
                <div className="text-xs text-slate-400 mb-2">Total Mocks</div>
                <div className="text-4xl font-bold text-amber-400">{mockTests.length}</div>
              </div>
              <div className="bg-slate-800/50 backdrop-blur border border-purple-500/30 rounded-xl p-5 hover:shadow-xl transition-all">
                <div className="text-xs text-slate-400 mb-2">Best Score</div>
                <div className="text-4xl font-bold text-purple-400">
                  {mockTests.length > 0 ? Math.max(...mockTests.map(m => m.score)) : 0}
                </div>
              </div>
              <div className="bg-slate-800/50 backdrop-blur border border-cyan-500/30 rounded-xl p-5 hover:shadow-xl transition-all">
                <div className="text-xs text-slate-400 mb-2">Average Score</div>
                <div className="text-4xl font-bold text-cyan-400">
                  {mockTests.length > 0 ? Math.round(mockTests.reduce((sum, m) => sum + m.score, 0) / mockTests.length) : 0}
                </div>
              </div>
              <div className="bg-slate-800/50 backdrop-blur border border-pink-500/30 rounded-xl p-5 hover:shadow-xl transition-all">
                <div className="text-xs text-slate-400 mb-2">XP Earned</div>
                <div className="text-4xl font-bold text-pink-400">
                  {mockTests.length * 100}+
                </div>
              </div>
            </div>

            {/* Add Mock Test Form */}
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-6 shadow-xl">
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                Log Mock Test
              </h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                addMockTest(
                  formData.get('score'),
                  formData.get('varc'),
                  formData.get('dilr'),
                  formData.get('qa')
                );
                e.target.reset();
              }} className="space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-2">Total Score</label>
                    <input
                      type="number"
                      name="score"
                      placeholder="150"
                      required
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-2">VARC Score</label>
                    <input
                      type="number"
                      name="varc"
                      placeholder="50"
                      required
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-2">DILR Score</label>
                    <input
                      type="number"
                      name="dilr"
                      placeholder="50"
                      required
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-2">QA Score</label>
                    <input
                      type="number"
                      name="qa"
                      placeholder="50"
                      required
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-medium hover:shadow-2xl hover:shadow-purple-500/50 transition-all hover:scale-[1.02]"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Trophy className="w-5 h-5" />
                    Add Mock Test (+100 XP minimum)
                  </div>
                </button>
              </form>

              <div className="mt-4 p-4 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-lg">
                <div className="text-sm font-medium text-amber-400 mb-2">🏆 XP Rewards</div>
                <div className="text-xs text-slate-400 space-y-1">
                  <div>• Base: +100 XP for any mock test</div>
                  <div>• 150+ score: +50 XP bonus</div>
                  <div>• 180+ score: +100 XP bonus</div>
                  <div>• 200+ score: +200 XP bonus</div>
                </div>
              </div>
            </div>

            {/* Mock Test History */}
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-6 shadow-xl">
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                Mock Test History
              </h3>
              <div className="space-y-3">
                {mockTests.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🎯</div>
                    <p className="text-slate-400 text-lg mb-2">No mock tests logged yet</p>
                    <p className="text-slate-600 text-sm">Take your first mock and start tracking!</p>
                  </div>
                ) : (
                  mockTests.map((mock, index) => (
                    <div key={mock.id} className="p-5 bg-slate-900/50 rounded-xl border border-slate-700/30 hover:border-slate-600 hover:shadow-2xl transition-all group">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="text-sm text-slate-500 mb-1">Mock #{mockTests.length - index}</div>
                          <div className="text-xs text-slate-600">{mock.date}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            {mock.score}
                          </div>
                          <div className="text-xs text-slate-500">/ 300</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20 group-hover:border-purple-500/40 transition-all">
                          <div className="text-xs text-slate-400 mb-1">VARC</div>
                          <div className="text-xl font-bold text-purple-400">{mock.varc}</div>
                          <div className="text-xs text-slate-600">/ 100</div>
                        </div>
                        <div className="p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/20 group-hover:border-cyan-500/40 transition-all">
                          <div className="text-xs text-slate-400 mb-1">DILR</div>
                          <div className="text-xl font-bold text-cyan-400">{mock.dilr}</div>
                          <div className="text-xs text-slate-600">/ 100</div>
                        </div>
                        <div className="p-3 bg-pink-500/10 rounded-lg border border-pink-500/20 group-hover:border-pink-500/40 transition-all">
                          <div className="text-xs text-slate-400 mb-1">QA</div>
                          <div className="text-xl font-bold text-pink-400">{mock.qa}</div>
                          <div className="text-xs text-slate-600">/ 100</div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Cracku Classes Tab */}
        {activeTab === 'cracku' && (
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 flex items-center gap-2">
              <Users className="w-6 h-6 text-purple-400" />
              Cracku Online Classes
            </h2>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-xl p-6 hover:shadow-2xl hover:shadow-purple-500/20 transition-all">
                <div className="text-sm text-slate-400 mb-2">Classes Attended</div>
                <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-1">
                  {crackuClasses.attended}
                </div>
                <div className="text-xs text-slate-500">out of {crackuClasses.total} total</div>
              </div>

              <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-xl p-6 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all">
                <div className="text-sm text-slate-400 mb-2">Attendance Rate</div>
                <div className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-1">
                  {crackuClasses.total > 0 ? Math.round((crackuClasses.attended / crackuClasses.total) * 100) : 0}%
                </div>
                <div className="text-xs text-slate-500">completion rate</div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-3">Update Class Count</label>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <input
                      type="number"
                      placeholder="Total Classes"
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                      onChange={(e) => setCrackuClasses(prev => ({ ...prev, total: parseInt(e.target.value) || 0 }))}
                    />
                  </div>
                  <div className="flex-1">
                    <input
                      type="number"
                      placeholder="Classes Attended"
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                      onChange={(e) => setCrackuClasses(prev => ({ ...prev, attended: parseInt(e.target.value) || 0 }))}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-xl p-5 shadow-lg">
                <div className="text-sm font-medium text-amber-400 mb-2 flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  Pro Tip
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  99+ percentilers attend 90%+ of live classes. Combine class learning with 5-6 hours of self-study daily for optimal results. Consistent attendance builds momentum and keeps you accountable!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Daily Todos Tab */}
        {activeTab === 'todos' && (
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-purple-400" />
                Daily Study Plan
              </h2>
              <div className="text-right">
                <div className="text-sm text-slate-400">Progress</div>
                <div className="text-2xl font-bold text-cyan-400">
                  {Math.round(totalTimeToday)} / {dailyTodos.reduce((s, t) => s + t.time, 0)} min
                </div>
                <div className="text-xs text-purple-400 mt-1">
                  {dailyTodos.filter(t => t.completed).reduce((sum, t) => sum + t.xp, 0)} XP earned today
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {['VARC', 'DILR', 'QA', 'General'].map(section => (
                <div key={section}>
                  <div className={`text-sm font-bold mb-3 flex items-center gap-2 ${
                    section === 'VARC' ? 'text-purple-400' :
                    section === 'DILR' ? 'text-cyan-400' :
                    section === 'QA' ? 'text-pink-400' : 'text-amber-400'
                  }`}>
                    <div className={`w-1 h-6 rounded-full ${
                      section === 'VARC' ? 'bg-purple-500' :
                      section === 'DILR' ? 'bg-cyan-500' :
                      section === 'QA' ? 'bg-pink-500' : 'bg-amber-500'
                    }`}></div>
                    {section}
                  </div>
                  <div className="space-y-2">
                    {dailyTodos.filter(t => t.section === section).map(todo => (
                      <div
                        key={todo.id}
                        onClick={() => toggleTodo(todo.id)}
                        className={`flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-all
                          ${todo.completed 
                            ? 'bg-slate-900/30 border border-green-500/30 shadow-lg shadow-green-500/10' 
                            : 'bg-slate-900/50 border border-slate-700/30 hover:border-slate-600 hover:shadow-xl'}`}
                      >
                        {todo.completed ? (
                          <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-6 h-6 text-slate-500 flex-shrink-0 mt-0.5 group-hover:text-slate-400" />
                        )}
                        <div className="flex-1">
                          <div className={`text-sm font-medium ${todo.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                            {todo.task}
                          </div>
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-slate-500" />
                              <span className="text-xs text-slate-500 font-mono">{todo.time} min</span>
                            </div>
                            <div className={`flex items-center gap-1.5 ${todo.completed ? 'opacity-50' : ''}`}>
                              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                              <span className="text-xs text-amber-400 font-mono font-bold">+{todo.xp} XP</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-xl shadow-lg">
              <div className="text-sm font-medium text-purple-400 mb-2 flex items-center gap-2">
                <Star className="w-4 h-4" />
                99 Percentiler Wisdom
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Consistency > Intensity. Daily 3-4 hour focused sessions beat occasional 12-hour marathons. Complete all tasks daily to maximize XP and climb the tier system. Track every session, analyze every mock, and maintain 85%+ accuracy over attempting everything.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SectionTab({ section, color, stats, onAddSession, tips }) {
  const [hours, setHours] = useState('');
  const [questions, setQuestions] = useState('');
  const [correct, setCorrect] = useState('');

  const colorClasses = {
    purple: { 
      text: 'text-rose-400', 
      border: 'border-rose-800/40', 
      bg: 'bg-rose-900/20',
      gradient: 'from-rose-600 to-red-700',
      focus: 'focus:border-rose-600 focus:ring-2 focus:ring-rose-600/30'
    },
    cyan: { 
      text: 'text-emerald-400', 
      border: 'border-emerald-800/40', 
      bg: 'bg-emerald-900/20',
      gradient: 'from-emerald-600 to-teal-700',
      focus: 'focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/30'
    },
    pink: { 
      text: 'text-amber-400', 
      border: 'border-amber-800/40', 
      bg: 'bg-amber-900/20',
      gradient: 'from-amber-600 to-yellow-700',
      focus: 'focus:border-amber-600 focus:ring-2 focus:ring-amber-600/30'
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (hours && questions && correct) {
      onAddSession(section, hours, questions, correct);
      setHours('');
      setQuestions('');
      setCorrect('');
    }
  };

  const colors = colorClasses[color];

  return (
    <div className="space-y-6">
      {/* Section Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-stone-900/70 backdrop-blur border border-amber-800/40 rounded-xl p-6 hover:shadow-xl transition-all">
          <div className={`text-xs mb-2 ${colors.text} font-serif`}>Total Hours</div>
          <div className={`text-4xl font-bold bg-gradient-to-r ${colors.gradient} bg-clip-text text-transparent font-serif`}>
            {stats.hoursStudied.toFixed(1)}
          </div>
        </div>
        <div className="bg-stone-900/70 backdrop-blur border border-amber-800/40 rounded-xl p-6 hover:shadow-xl transition-all">
          <div className={`text-xs mb-2 ${colors.text} font-serif`}>Questions Solved</div>
          <div className={`text-4xl font-bold bg-gradient-to-r ${colors.gradient} bg-clip-text text-transparent font-serif`}>
            {stats.questionsAttempted}
          </div>
        </div>
        <div className="bg-stone-900/70 backdrop-blur border border-amber-800/40 rounded-xl p-6 hover:shadow-xl transition-all">
          <div className={`text-xs mb-2 ${colors.text} font-serif`}>Accuracy</div>
          <div className={`text-4xl font-bold ${stats.accuracy >= 85 ? 'text-emerald-400' : 'text-amber-500'} font-serif`}>
            {stats.accuracy}%
          </div>
        </div>
      </div>

      {/* Log Study Session */}
      <div className="bg-stone-900/70 backdrop-blur border border-amber-800/40 rounded-xl p-6 shadow-xl">
        <h3 className={`text-xl font-bold bg-gradient-to-r ${colors.gradient} bg-clip-text text-transparent mb-4 font-serif`}>
          Log Study Session
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-amber-700 mb-2 font-medium font-serif">Hours Studied</label>
              <input
                type="number"
                step="0.5"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                placeholder="2.5"
                className={`w-full bg-stone-950/70 border border-amber-900/50 rounded-lg px-4 py-3 text-amber-50 placeholder-amber-800 focus:outline-none ${colors.focus} transition-all`}
              />
            </div>
            <div>
              <label className="block text-xs text-amber-700 mb-2 font-medium font-serif">Questions Attempted</label>
              <input
                type="number"
                value={questions}
                onChange={(e) => setQuestions(e.target.value)}
                placeholder="50"
                className={`w-full bg-stone-950/70 border border-amber-900/50 rounded-lg px-4 py-3 text-amber-50 placeholder-amber-800 focus:outline-none ${colors.focus} transition-all`}
              />
            </div>
            <div>
              <label className="block text-xs text-amber-700 mb-2 font-medium font-serif">Correct Answers</label>
              <input
                type="number"
                value={correct}
                onChange={(e) => setCorrect(e.target.value)}
                placeholder="45"
                className={`w-full bg-stone-950/70 border border-amber-900/50 rounded-lg px-4 py-3 text-amber-50 placeholder-amber-800 focus:outline-none ${colors.focus} transition-all`}
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-700 to-yellow-700 text-amber-50 py-3 rounded-xl font-medium hover:shadow-2xl hover:shadow-amber-900/50 transition-all hover:scale-[1.02] font-serif border border-amber-600"
          >
            Log Session
          </button>
        </form>
      </div>

      {/* Target & Tips */}
      <div className="bg-stone-900/70 backdrop-blur border border-amber-800/40 rounded-xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-xl font-bold bg-gradient-to-r ${colors.gradient} bg-clip-text text-transparent font-serif`}>
            Target Score for 99%ile
          </h3>
          <div className={`text-4xl font-bold ${colors.text} font-serif`}>{stats.target}</div>
        </div>
        <div className={`p-5 rounded-xl border ${colors.border} ${colors.bg}`}>
          <div className="text-sm font-medium mb-3 flex items-center gap-2 text-amber-400 font-serif">
            <Zap className="w-4 h-4" />
            Expert Tips
          </div>
          <ul className="space-y-2.5 text-xs text-amber-200">
            {tips.map((tip, i) => (
              <li key={i} className="flex gap-2">
                <span className={colors.text}>•</span>
                <span className="leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
