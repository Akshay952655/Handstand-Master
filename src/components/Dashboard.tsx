import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Flame, 
  Trophy, 
  Timer, 
  Dumbbell, 
  BookOpen, 
  Plus, 
  LogOut, 
  Award, 
  ChevronRight, 
  Sparkles,
  Weight,
  HelpCircle,
  Activity,
  Heart
} from 'lucide-react';
import { User, SkillLevel, TrainingProgram, Exercise, LoggedWorkout, UserStats } from '../types';
import { TRAINING_PROGRAMS, EXERCISES, GENERAL_COACHING_TIPS } from '../data';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  // --- STATE ---
  // Active Program and active training exercise
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram>(TRAINING_PROGRAMS[0]);
  const [activeExercise, setActiveExercise] = useState<Exercise>(TRAINING_PROGRAMS[0].exercises[0]);
  const [activeSetsCount, setActiveSetsCount] = useState<number>(0);
  
  // Custom workouts logged
  const [workoutLogs, setWorkoutLogs] = useState<LoggedWorkout[]>([
    {
      id: 'log-1',
      exerciseId: 'hollow-body-hold',
      exerciseName: 'Hollow Body Hold',
      holdSeconds: 40,
      setsCompleted: 4,
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      notes: " lumbar spine stayed flat. Squeezed toes super tight.",
      isSuccess: true
    },
    {
      id: 'log-2',
      exerciseId: 'wrist-extension-prep',
      exerciseName: 'Wrist Durability Prep',
      holdSeconds: 30,
      setsCompleted: 3,
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      notes: "Minor wrist tension but felt sturdy. Great warmup.",
      isSuccess: true
    },
    {
      id: 'log-3',
      exerciseId: 'chest-to-wall-hold',
      exerciseName: 'Chest-to-Wall Support',
      holdSeconds: 15,
      setsCompleted: 2,
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      notes: "Lost balance on the 3rd set, but core alignment is improving.",
      isSuccess: false
    },
    {
      id: 'log-4',
      exerciseId: 'chest-to-wall-hold',
      exerciseName: 'Chest-to-Wall Support',
      holdSeconds: 25,
      setsCompleted: 4,
      date: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      notes: "Smashed it. Absolute vertical line. Shoulders fully pushed out.",
      isSuccess: true
    }
  ]);

  // User Stats state
  const [userStats, setUserStats] = useState<UserStats>({
    level: SkillLevel.BEGINNER,
    currentStreak: 5,
    maxStreak: 12,
    allTimeHoldSeconds: 320,
    longestHoldSeconds: 40,
    totalWorkoutsLogged: 4
  });

  // Stopwatch state
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [elapsedMs, setElapsedMs] = useState<number>(0);
  const incrementInterval = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  // Manual fast-log state
  const [manualSeconds, setManualSeconds] = useState<string>('20');
  const [manualSets, setManualSets] = useState<string>('3');
  const [manualNotes, setManualNotes] = useState<string>('');
  const [manualExerciseId, setManualExerciseId] = useState<string>(EXERCISES[0].id);
  const [showManualForm, setShowManualForm] = useState<boolean>(false);

  // Coaching Tip active modal or quick selector
  const [selectedTip, setSelectedTip] = useState<number>(0);

  // --- STATS DYNAMICS EFFECT ---
  // Re-calculate user stats whenever workoutLogs changes
  useEffect(() => {
    if (workoutLogs.length === 0) return;
    
    // Find longest hold
    const longest = Math.max(...workoutLogs.map(l => l.holdSeconds), 0);
    // Find sum
    const totalSecs = workoutLogs.reduce((sum, log) => sum + log.holdSeconds * log.setsCompleted, 0);
    // Determine level based on the selected program or highest completed exercise category
    let calculatedLevel = SkillLevel.BEGINNER;
    const hasAdvanced = workoutLogs.some(l => {
      const ex = EXERCISES.find(e => e.id === l.exerciseId);
      return ex?.category === 'STRENGTH' || ex?.category === 'BALANCE';
    });
    if (longest >= 45) {
      calculatedLevel = SkillLevel.ADVANCED;
    } else if (longest >= 25 || hasAdvanced) {
      calculatedLevel = SkillLevel.INTERMEDIATE;
    }

    setUserStats(prev => ({
      ...prev,
      longestHoldSeconds: longest,
      allTimeHoldSeconds: totalSecs,
      totalWorkoutsLogged: workoutLogs.length,
      level: calculatedLevel
    }));
  }, [workoutLogs]);

  // --- STOPWATCH TIME CONTROL ---
  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now() - elapsedMs;
      incrementInterval.current = setInterval(() => {
        setElapsedMs(Date.now() - startTimeRef.current);
      }, 10); // accurate to 10ms (tenths/hundredths)
    } else {
      if (incrementInterval.current) {
        clearInterval(incrementInterval.current);
        incrementInterval.current = null;
      }
    }

    return () => {
      if (incrementInterval.current) {
        clearInterval(incrementInterval.current);
      }
    };
  }, [isRunning]);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleResetStopwatch = () => {
    setIsRunning(false);
    setElapsedMs(0);
  };

  // Log active stopwatch timing to workout history
  const handleLogStopwatchSet = () => {
    const elapsedSeconds = parseFloat((elapsedMs / 1000).toFixed(2));
    if (elapsedSeconds < 2) {
      alert("Holds under 2 seconds are too brief to log towards elite performance.");
      return;
    }

    const setsToLog = activeSetsCount + 1;
    setActiveSetsCount(setsToLog);

    const isSuccess = elapsedSeconds >= activeExercise.targetSeconds;
    
    const newLog: LoggedWorkout = {
      id: `log-${Date.now()}`,
      exerciseId: activeExercise.id,
      exerciseName: activeExercise.name,
      holdSeconds: elapsedSeconds,
      setsCompleted: 1, // logged set by set
      date: new Date().toISOString(),
      notes: `Set ${setsToLog} captured via active stopwatch.`,
      isSuccess
    };

    setWorkoutLogs([newLog, ...workoutLogs]);

    // Briefly notify athlete
    const originalText = isSuccess ? "TARGET SECURED!" : "SET RECORDED";
    setHoldToast(`${originalText} (${elapsedSeconds}s)`);
    setTimeout(() => setHoldToast(null), 3000);
    
    // Auto reset timer after successful log so they can prepare for next set
    setIsRunning(false);
    setElapsedMs(0);
  };

  const [holdToast, setHoldToast] = useState<string | null>(null);

  // Add manually logged workout (e.g. they trained without dynamic stopwatch)
  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const secs = parseFloat(manualSeconds);
    const sets = parseInt(manualSets);
    if (!secs || secs <= 0 || !sets || sets <= 0) {
      alert("Specify valid metric coordinates (Hold time & complete sets).");
      return;
    }

    const targetEx = EXERCISES.find(ex => ex.id === manualExerciseId) || activeExercise;

    const newLog: LoggedWorkout = {
      id: `log-${Date.now()}`,
      exerciseId: targetEx.id,
      exerciseName: targetEx.name,
      holdSeconds: secs,
      setsCompleted: sets,
      date: new Date().toISOString(),
      notes: manualNotes.trim() || 'Manual workout logged retroactively.',
      isSuccess: secs >= targetEx.targetSeconds
    };

    setWorkoutLogs([newLog, ...workoutLogs]);
    setManualNotes('');
    setShowManualForm(false);
  };

  // Maintain daily check-in streak
  const handleDailyCheckIn = () => {
    setUserStats(prev => ({
      ...prev,
      currentStreak: prev.currentStreak + 1,
      maxStreak: Math.max(prev.currentStreak + 1, prev.maxStreak)
    }));
    alert("STREAK INCREASED! Your commitment has been audited by the workspace.");
  };

  // Quick select an exercise from the cards list
  const handleSelectExercise = (exercise: Exercise) => {
    setActiveExercise(exercise);
    setActiveSetsCount(0);
    // If stopwatch is running, pause it & reset
    setIsRunning(false);
    setElapsedMs(0);
  };

  // Clean formatted time conversion helper: MM : SS . mm
  const formatTimeParts = (totalMs: number) => {
    const mins = Math.floor(totalMs / 60000);
    const secs = Math.floor((totalMs % 60000) / 1000);
    const hundredths = Math.floor((totalMs % 1000) / 10);

    const pad = (num: number) => num.toString().padStart(2, '0');
    return {
      minutes: pad(mins),
      seconds: pad(secs),
      hundredths: pad(hundredths)
    };
  };

  const timeParts = formatTimeParts(elapsedMs);

  // Render SVG laser plot of historical Max Holds
  const renderMaxHoldChart = () => {
    // Collect the last 5 workouts (reversed so chronological order)
    const recentLogs = [...workoutLogs].slice(0, 7).reverse();
    if (recentLogs.length === 0) {
      return (
        <div className="h-32 flex items-center justify-center text-zinc-600 font-mono text-xs">
          [ NO DATA POINT DETECTED ]
        </div>
      );
    }

    const width = 360;
    const height = 120;
    const padding = 20;

    const maxVal = Math.max(...workoutLogs.map(l => l.holdSeconds), 10) + 5;
    const count = recentLogs.length;

    // Map each log to coordinate point
    const points = recentLogs.map((log, index) => {
      const x = padding + (index * (width - 2 * padding)) / Math.max(count - 1, 1);
      // invert Y coordinate because SVG 0 is top
      const y = height - padding - ((log.holdSeconds / maxVal) * (height - 2 * padding));
      return { x, y, val: log.holdSeconds, name: log.exerciseName.split(' ')[0] };
    });

    // Construct path line
    let pathD = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      pathD += ` L ${points[i].x} ${points[i].y}`;
    }

    return (
      <div className="bg-[#1f201f]/40 p-4 border border-zinc-800 rounded-sm">
        <div className="flex justify-between items-center mb-3">
          <span className="font-mono text-[10px] text-zinc-400 tracking-wider">MAX CAPACITY TREND</span>
          <span className="font-mono text-[10px] text-emerald-500">ACTIVE LOGS ({count})</span>
        </div>
        
        <div className="relative">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-28 overflow-visible">
            {/* Horizontal guideline dividers */}
            <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#2e2e2d" strokeWidth="1" strokeDasharray="3 3"/>
            <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="#2e2e2d" strokeWidth="1" strokeDasharray="3 3"/>
            <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#fff" strokeWidth="1" opacity="0.1"/>

            {/* Dynamic Laser Line */}
            {points.length > 1 && (
              <path 
                d={pathD} 
                fill="none" 
                stroke="#ffffff" 
                strokeWidth="2.5" 
                className="drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] animate-dash"
              />
            )}

            {/* Data nodes */}
            {points.map((pt, i) => (
              <g key={i} className="group cursor-help">
                <circle 
                  cx={pt.x} 
                  cy={pt.y} 
                  r="4" 
                  fill="#ffffff" 
                  stroke="#131313" 
                  strokeWidth="2"
                  className="hover:scale-150 transition-all duration-200"
                />
                
                {/* Micro tooltip label */}
                <text 
                  x={pt.x} 
                  y={pt.y - 10} 
                  textAnchor="middle" 
                  fill="#98e200" 
                  fontSize="9px" 
                  fontWeight="bold"
                  className="font-mono fill-white opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-900"
                >
                  {pt.val}s
                </text>

                {/* Subtitle key under data points */}
                <text 
                  x={pt.x} 
                  y={height - 2} 
                  textAnchor="middle" 
                  fill="#444748" 
                  fontSize="8px" 
                  className="font-mono"
                >
                  W{i+1}
                </text>
              </g>
            ))}
          </svg>
        </div>
        
        {/* Legend */}
        <div className="flex justify-between items-center mt-3 pt-2 text-[10px] font-mono text-zinc-500 border-t border-zinc-900">
          <span>Target: {activeExercise.targetSeconds}s</span>
          <span>Workspace Max: {userStats.longestHoldSeconds}s</span>
        </div>
      </div>
    );
  };

  // --- TAB STATE ---
  const [activeTab, setActiveTab] = useState<'practice' | 'tracks' | 'analytics' | 'compliance'>('practice');

  return (
    <div className="w-full min-h-screen bg-[#131313] text-[#e4e2e0] font-hanken p-4 md:p-6 pb-28 select-none selection:bg-white selection:text-black">
      
      {/* HEADER SECTION */}
      <header className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 mb-6 border-b border-zinc-800">
        <div>
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-sm text-black">
              <Dumbbell className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <h1 className="font-anybody text-xl font-bold tracking-tight text-white uppercase flex items-center gap-2">
                HANDSTAND MASTER
                <span className="text-[10px] font-mono border border-zinc-700 px-1.5 py-0.5 text-zinc-400 font-normal">
                  LAB-04
                </span>
              </h1>
              <p className="font-mono text-[10px] text-zinc-500 tracking-wider uppercase">
                STRICT PHYSICAL COMPLIANCE &bull; ATHLETE WORKSPACE
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Athlete Profile Indicator */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Active Training Status light */}
          <div className="bg-[#1f201f] px-4 py-2 border border-zinc-800 flex items-center gap-3 rounded-none">
            <div className="relative">
              <div className="w-9 h-9 bg-zinc-900 rounded-full border border-zinc-700 overflow-hidden flex items-center justify-center">
                <span className="font-anybody font-bold text-sm text-white">{user.username.slice(0,2).toUpperCase()}</span>
              </div>
              <div className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-[#131313] ${
                isRunning ? 'bg-[#98e200] animate-ping' : 'bg-orange-500'
              }`} />
            </div>
            <div>
              <p className="font-mono text-xs text-white leading-none">@{user.username}</p>
              <p className="font-mono text-[9px] text-zinc-500 mt-1 uppercase">
                {isRunning ? 'STATUS: IN TRAINING' : 'STATUS: STATIONARY'}
              </p>
            </div>
          </div>

          <div className="bg-[#1f201f] px-4 py-2 border border-zinc-800 flex items-center gap-3">
            <Flame className="w-5 h-5 text-[#98e200] fill-[#98e200]/30" />
            <div>
              <p className="font-mono text-xs font-bold text-white leading-none">{userStats.currentStreak} DAYS</p>
              <p className="font-mono text-[9px] text-zinc-500 mt-1 uppercase">CURRENT STREAK</p>
            </div>
          </div>

          <button 
            id="action-logout-trigger"
            onClick={onLogout}
            title="Terminate session"
            className="ml-auto md:ml-0 bg-transparent border border-zinc-800 hover:border-red-500 text-zinc-400 hover:text-white px-3 py-3 rounded-none transition-all duration-150 active:scale-95"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* DASHBOARD SEPARATED PAGES WORKSPACE */}
      <main className="max-w-3xl mx-auto">
        
        {/* ================= PAGE 1: PRACTICE LAB (Timer, Target, Cues) ================= */}
        {activeTab === 'practice' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#1f201f] border border-zinc-800 p-6 relative rounded-none">
              {/* Visual calibration header */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-mono text-xs text-white tracking-widest uppercase flex items-center gap-2">
                  <Activity className="w-4 h-4 text-zinc-400 animate-pulse" />
                  ACTIVE LAB MONITOR
                </h2>
                <span className="font-mono text-[10px] text-zinc-500">[ REAL-TIME SECONDS ]</span>
              </div>

              {/* Target Alert */}
              <div className="bg-[#131313] border border-zinc-800 p-3 mb-6 flex justify-between items-center">
                <div>
                  <p className="text-[10px] font-mono text-zinc-400 uppercase">ACTIVE TARGET DETECTED</p>
                  <p className="text-sm font-anybody font-bold text-white mt-1">{activeExercise.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-mono text-zinc-500">GOAL SECS</p>
                  <p className="text-lg font-mono text-[#98e200] font-bold">{activeExercise.targetSeconds}s</p>
                </div>
              </div>

              {/* HIGH PRECISION STOPWATCH STYLING */}
              <div className="text-center bg-[#131313] py-8 rounded-sm mb-6 border border-zinc-900 relative overflow-hidden">
                {/* Pulsing balance line overlay */}
                {isRunning && (
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-transparent via-[#98e200]/30 to-transparent animate-pulse" />
                )}
                
                <div className="font-mono font-bold tracking-tight text-white inline-block">
                  <span className="text-5xl md:text-6xl text-white">{timeParts.minutes}</span>
                  <span className="text-2xl text-zinc-600">:</span>
                  <span className="text-5xl md:text-6xl text-white">{timeParts.seconds}</span>
                  <span className="text-2xl text-[#98e200]">.</span>
                  <span className="text-3xl text-[#98e200]">{timeParts.hundredths}</span>
                </div>
                
                <div className="flex justify-center items-center gap-6 mt-2 text-[10px] font-mono text-zinc-500">
                  <span>MINUTES</span>
                  <span>SECONDS</span>
                  <span>HUNDREDTHS</span>
                </div>
              </div>

              {/* Stopwatch Controls */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <button
                  id="stopwatch-reset"
                  onClick={handleResetStopwatch}
                  className="bg-transparent border border-zinc-800 text-zinc-400 hover:text-white font-mono text-xs py-3.5 rounded-none transition-all active:scale-95 flex items-center justify-center gap-2 uppercase"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>

                <button
                  id="stopwatch-toggle"
                  onClick={handleStartPause}
                  className={`col-span-2 text-black font-anybody font-bold py-3.5 rounded-none transition-all active:scale-95 flex items-center justify-center gap-2 uppercase ${
                    isRunning 
                      ? 'bg-amber-400 hover:bg-amber-500 hover:shadow-[0_0_10px_rgba(251,191,36,0.3)]' 
                      : 'bg-white hover:bg-zinc-200 hover:shadow-[0_0_10px_rgba(255,255,255,0.3)]'
                  }`}
                >
                  {isRunning ? (
                    <>
                      <Pause className="w-4 h-4 fill-black" />
                      PAUSE SESSION
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-black" />
                      START PRACTICE
                    </>
                  )}
                </button>
              </div>

              {/* Set Logging Action */}
              <div className="space-y-3">
                <button
                  id="stopwatch-log-set"
                  onClick={handleLogStopwatchSet}
                  disabled={elapsedMs === 0}
                  className="w-full bg-[#131313] hover:bg-zinc-900 border border-zinc-700 hover:border-white text-white font-mono text-xs py-3.5 rounded-none transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 uppercase"
                >
                  <Plus className="w-4 h-4" />
                  Commit Active Hold ({activeSetsCount}/4 Sets Done)
                </button>

                {holdToast && (
                  <div className="bg-[#98e200]/20 border border-[#98e200] text-[#98e200] text-center font-mono text-[11px] py-1 px-3 rounded-none animate-bounce">
                    ⚡ {holdToast}
                  </div>
                )}
              </div>

              {/* Target Progress Bar */}
              <div className="mt-6 pt-4 border-t border-zinc-800">
                <div className="flex justify-between text-xs text-zinc-400 font-mono mb-2">
                  <span>Set Progression Goal</span>
                  <span className="text-[#98e200]">
                    {Math.min(activeSetsCount, 4)} / 4 COMPLETE
                  </span>
                </div>
                <div className="w-full h-2.5 bg-[#131313] rounded-none overflow-hidden border border-zinc-900">
                  <div 
                    className="h-full bg-white transition-all duration-300" 
                    style={{ width: `${Math.min((activeSetsCount / 4) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* ACTIVE EXERCISE CUES & INSTRUCTIONS */}
            <div className="bg-[#1f201f] border border-zinc-800 p-5 rounded-none">
              <h3 className="font-mono text-xs text-white tracking-wider uppercase mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-zinc-400" />
                COACHING CUES FOR THIS HOLD
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                {activeExercise.description}
              </p>
              <div className="bg-[#131313] p-3 border-l-2 border-[#98e200] font-mono text-xs text-zinc-400 space-y-1">
                <span className="block text-[#98e200] uppercase font-bold text-[10px]">EXECUTION STANDARD:</span>
                <p>&bull; Shoulder elevation must remain locked out at 100% capacity.</p>
                <p>&bull; Squeeze feet and thighs; eliminate hyper-extension banana shape.</p>
              </div>
            </div>
          </div>
        )}

        {/* ================= PAGE 2: DRILLS & PROGRESSIVE TRACKS ================= */}
        {activeTab === 'tracks' && (
          <div className="bg-[#1f201f] border border-zinc-800 p-5 rounded-none space-y-6 animate-fadeIn">
            
            <div className="mb-4">
              <h2 className="font-mono text-xs text-white tracking-widest uppercase mb-1 flex items-center gap-2">
                <Award className="w-4 h-4 text-zinc-400" />
                ACTIVE ATHLETIC TRACK
              </h2>
              <p className="text-[10px] text-zinc-500 font-mono">SELECT PROGRAM TO ADJUST TARGET LEVEL</p>
            </div>

            {/* Dynamic Level Selectors */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {TRAINING_PROGRAMS.map((program) => (
                <button
                  key={program.id}
                  id={`program-select-${program.id}`}
                  onClick={() => {
                    setSelectedProgram(program);
                    handleSelectExercise(program.exercises[0]);
                  }}
                  className={`p-2.5 border transition-all text-left flex flex-col justify-between ${
                    selectedProgram.id === program.id
                      ? 'border-white bg-[#131313] text-white'
                      : 'border-zinc-800 bg-transparent text-zinc-500 hover:border-zinc-700 hover:text-zinc-300'
                  }`}
                >
                  <span className="font-anybody font-bold text-xs uppercase block">
                    {program.title.split(':')[0]}
                  </span>
                  <span className="font-mono text-[9px] mt-1.5 opacity-80 uppercase tracking-widest">
                    {program.difficulty}
                  </span>
                </button>
              ))}
            </div>

            {/* Track Description */}
            <div className="bg-[#131313] p-3 border border-zinc-900 mb-6 rounded-none">
              <p className="font-anybody font-semibold text-xs text-white mb-1">
                {selectedProgram.title}
              </p>
              <p className="text-zinc-400 text-xs leading-relaxed">
                {selectedProgram.description}
              </p>
            </div>

            {/* Exercises List within Selected Program */}
            <div className="space-y-4">
              <h3 className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
                PRESCRIBED DRILLS ({selectedProgram.exercises.length})
              </h3>
              
              <div className="space-y-3">
                {selectedProgram.exercises.map((ex) => {
                  const isActive = activeExercise.id === ex.id;
                  return (
                    <div
                      key={ex.id}
                      id={`ex-card-${ex.id}`}
                      onClick={() => handleSelectExercise(ex)}
                      className={`group cursor-pointer border p-3 flex justify-between items-center transition-all ${
                        isActive
                          ? 'border-white bg-[#2a2a29]'
                          : 'border-zinc-800 bg-[#131313]/50 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex-grow pr-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-[9px] text-[#98e200] border border-[#98e200]/20 px-1 font-bold">
                            {ex.category}
                          </span>
                          <span className="font-mono text-[9px] text-zinc-500">
                            TARGET: {ex.targetSeconds}s
                          </span>
                        </div>
                        <h4 className="font-anybody text-sm font-semibold text-white group-hover:text-[#90e200] transition-colors">
                          {ex.name}
                        </h4>
                        <p className="text-zinc-500 text-xs mt-1 line-clamp-1">
                          {ex.description}
                        </p>
                      </div>

                      <div className="flex-shrink-0">
                        {isActive ? (
                          <div className="w-8 h-8 rounded-full bg-[#98e200] flex items-center justify-center text-black">
                            <Play className="w-3.5 h-3.5 fill-black" />
                          </div>
                        ) : (
                          <div className="w-8 h-8 rounded-full border border-zinc-800 group-hover:border-white transition-colors flex items-center justify-center text-zinc-500 group-hover:text-white">
                            <ChevronRight className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Aspect Ratio 16:9 Exercise Highlight Box */}
            <div className="mt-6 pt-4 border-t border-zinc-800">
              <div className="flex justify-between items-center mb-2">
                <span className="font-mono text-[10px] text-zinc-400">DEMO PREVIEW MODULE</span>
                <span className="font-mono text-[9px] text-[#98e200] animate-pulse">FORM CALIB ACTIVE</span>
              </div>
              
              {/* Aspect-ratio 16:9 Video Simulation player container */}
              <div className="relative w-full aspect-video bg-zinc-950 border border-zinc-805 flex flex-col justify-end p-4 group overflow-hidden">
                {/* Silhouette background inside preview */}
                <div className="absolute inset-0 z-0 opacity-40">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKkZauPaUYpge_ajAuaRbBchuaXeqomrLkBRoR76CTwht6rBMa6fypDAkt224Zqklpjif-uIRQBfCDhf0U14j-kAtIK4GUSjg2P6vpVX6qZdjPtWj5pZ2dGTb9y-uESAPZbtEboH4SkzR476eXNZ-FWehWq7jP5ZNWOtR5Igr10lhXtQtfPWrV3Q4QGIJ8QIV8LgjhogKH805eMsmUs7zCqA4viU5ZPXp3406KjgS7Ft_J0NFeSjlne987XBheowPqvBpdnLwQd4Xl" 
                    className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-all duration-700" 
                    alt="Active Video Backdrop"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent z-5"></div>
                
                {/* Centered play icon */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="w-12 h-12 bg-white flex items-center justify-center rounded-none shadow-[0_0_15px_rgba(255,255,255,0.4)] group-hover:scale-110 transition-transform">
                    <Play className="text-black w-5 h-5 fill-black ml-0.5" />
                  </div>
                </div>

                <div className="relative z-10 text-left">
                  <p className="font-mono text-[9px] text-zinc-400 tracking-wider">CUE LAB // SHIFT BALANCE</p>
                  <p className="font-anybody text-sm font-bold text-white uppercase">{activeExercise.name}</p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ================= PAGE 3: PERFORMANCE TREND & SPECS ================= */}
        {activeTab === 'analytics' && (
          <div className="space-y-6 animate-fadeIn">
            {/* DAILY WORKOUT LOGS CHART */}
            {renderMaxHoldChart()}

            {/* HIGHER ATHLETIC INTEL STATS CARD */}
            <div className="bg-[#1f201f] border border-zinc-800 p-5 rounded-none space-y-4">
              <h3 className="font-mono text-xs text-white tracking-wider uppercase flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[#98e200]" />
                PERFORMANCE SPECS
              </h3>

              <div className="grid grid-cols-2 gap-3.5 text-center">
                <div className="bg-[#131313] p-3 border border-zinc-900 rounded-none">
                  <span className="font-mono text-2xl font-bold text-white tracking-tight">
                    {userStats.longestHoldSeconds}s
                  </span>
                  <p className="font-mono text-[9px] text-zinc-500 mt-1 uppercase">MAX HOLD SECS</p>
                </div>

                <div className="bg-[#131313] p-3 border border-zinc-900 rounded-none">
                  <span className="font-mono text-2xl font-bold text-white tracking-tight">
                    {Math.round(userStats.allTimeHoldSeconds)}s
                  </span>
                  <p className="font-mono text-[9px] text-zinc-500 mt-1 uppercase">ALL-TIME SECS</p>
                </div>

                <div className="bg-[#131313] p-3 border border-zinc-900 rounded-none">
                  <span className="font-mono text-2xl font-bold text-white tracking-tight">
                    {workoutLogs.filter(w => w.isSuccess).length}
                  </span>
                  <p className="font-mono text-[9px] text-zinc-500 mt-1 uppercase">GOALS SECURED</p>
                </div>

                <div className="bg-[#131313] p-3 border border-zinc-900 rounded-none text-emerald-400">
                  <span className="font-mono text-2xl font-bold tracking-tight text-emerald-400">
                    {userStats.level}
                  </span>
                  <p className="font-mono text-[9px] text-zinc-500 mt-1 uppercase">ATHLETE LEVEL</p>
                </div>
              </div>

              {/* Log Maintenance Checks */}
              <div className="space-y-2">
                <button
                  id="action-daily-checkin"
                  onClick={handleDailyCheckIn}
                  className="w-full bg-[#131313] text-zinc-300 hover:text-white border border-zinc-800 hover:border-[#98e200] font-mono text-xs py-3 rounded-none transition-all flex items-center justify-center gap-2 uppercase"
                >
                  <Sparkles className="w-4 h-4 text-[#98e200]" />
                  Daily Streak Check-In
                </button>

                <button
                  id="action-toggle-manual-log"
                  onClick={() => setShowManualForm(!showManualForm)}
                  className="w-full text-black bg-white hover:bg-zinc-200 font-anybody font-bold text-xs py-3 rounded-none transition-all flex items-center justify-center gap-2 uppercase"
                >
                  <Plus className="w-4 h-4" />
                  {showManualForm ? 'CLOSE MANUAL FORM' : 'ADD RETROACTIVE LOG'}
                </button>
              </div>

              {/* MANUAL RECORD FORM SHEET */}
              {showManualForm && (
                <form onSubmit={handleManualSubmit} className="bg-[#131313] border border-zinc-800 p-4 space-y-4 rounded-none">
                  <div className="flex justify-between items-center pb-2 border-b border-zinc-900">
                    <span className="font-mono text-[10px] text-white">RETROACTIVE LOG COORDINATES</span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="font-mono text-[9px] text-zinc-500 uppercase block mb-1">CHOOSE DRILL</label>
                      <select
                        id="log-manual-exercise-select"
                        value={manualExerciseId}
                        onChange={(e) => setManualExerciseId(e.target.value)}
                        className="w-full bg-[#1f201f] border border-zinc-800 p-2 text-white font-mono text-xs rounded-none outline-none focus:border-white"
                      >
                        {EXERCISES.map(ex => (
                          <option key={ex.id} value={ex.id} className="bg-zinc-900">
                            {ex.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="font-mono text-[9px] text-zinc-500 uppercase block mb-1">HOLD TIME (SECS)</label>
                        <input
                          id="log-manual-seconds"
                          type="number"
                          placeholder="20"
                          value={manualSeconds}
                          onChange={(e) => setManualSeconds(e.target.value)}
                          className="w-full bg-[#1f201f] border border-zinc-800 p-2 text-white font-mono text-xs rounded-none outline-none focus:border-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[9px] text-zinc-500 uppercase block mb-1">SETS COMPLETED</label>
                        <input
                          id="log-manual-sets"
                          type="number"
                          placeholder="3"
                          value={manualSets}
                          onChange={(e) => setManualSets(e.target.value)}
                          className="w-full bg-[#1f201f] border border-zinc-800 p-2 text-white font-mono text-xs rounded-none outline-none focus:border-white"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-mono text-[9px] text-zinc-500 uppercase block mb-1">COMPLIANCE NOTES</label>
                      <textarea
                        id="log-manual-notes"
                        placeholder="e.g., Kept elbows locked. Fingertips worked extremely hard."
                        value={manualNotes}
                        onChange={(e) => setManualNotes(e.target.value)}
                        className="w-full bg-[#1f201f] border border-zinc-800 p-2 text-white text-xs rounded-none outline-none focus:border-white h-16 resize-none"
                      />
                    </div>
                  </div>

                  <button
                    id="log-manual-submit"
                    type="submit"
                    className="w-full bg-[#98e200] hover:bg-[#a6f400] text-black font-anybody font-bold text-xs py-2.5 rounded-none transition-all uppercase"
                  >
                    TRANSMIT RETROACTIVE METRICS
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* ================= PAGE 4: COMPLIANCE LOGS & AUDIT WISDOM ================= */}
        {activeTab === 'compliance' && (
          <div className="space-y-6 animate-fadeIn">
            {/* HISTORICAL WORKOUT ACTION LOG LIST */}
            <div className="bg-[#1f201f] border border-zinc-800 p-5 rounded-none space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-mono text-xs text-white tracking-wider uppercase">
                  ATHLETE WORK HISTORY
                </h3>
                <span className="font-mono text-[9px] text-zinc-600">[ DESATURATED RECORD ]</span>
              </div>

              <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1">
                {workoutLogs.map((log) => {
                  const dateObj = new Date(log.date);
                  const timeStr = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                  const dateStr = dateObj.toLocaleDateString([], { month: 'short', day: 'numeric' });

                  return (
                    <div key={log.id} className="border-b border-zinc-900 pb-3 last:border-0 last:pb-0">
                      <div className="flex justify-between items-start gap-1">
                        <div>
                          <h4 className="text-white text-xs font-semibold leading-tight font-anybody">{log.exerciseName}</h4>
                          <span className="font-mono text-[9px] text-zinc-500 block mt-0.5">
                            {dateStr} &bull; {timeStr}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className={`font-mono text-xs font-bold ${
                            log.isSuccess ? 'text-[#98e200]' : 'text-zinc-400'
                          }`}>
                            {log.holdSeconds}s &times; {log.setsCompleted}
                          </span>
                          <span className={`block font-mono text-[8px] uppercase mt-0.5 ${
                            log.isSuccess ? 'text-zinc-500' : 'text-amber-500'
                          }`}>
                            {log.isSuccess ? 'SECURED' : 'UNFINISHED'}
                          </span>
                        </div>
                      </div>
                      {log.notes && (
                        <p className="text-zinc-400 text-[11px] font-sans mt-1 bg-[#131313] py-1 px-2 border-l border-zinc-800 rounded-none leading-relaxed">
                          &quot;{log.notes}&quot;
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* DYNAMIC INDUSTRIAL EDUCATION BLOCK */}
            <div className="bg-[#1f201f] border border-zinc-800 p-5 rounded-none">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-mono text-[10px] text-white tracking-wider uppercase">
                  CORE CALISTHETICS AUDIT
                </h3>
                <HelpCircle className="w-4 h-4 text-zinc-500" />
              </div>

              <div className="space-y-3">
                {GENERAL_COACHING_TIPS.map((tip, index) => (
                  <div 
                    key={index} 
                    onClick={() => setSelectedTip(index)}
                    className={`p-2.5 cursor-pointer border transition-all ${
                      selectedTip === index 
                        ? 'border-[#98e200] bg-[#131313]' 
                        : 'border-zinc-900 bg-[#131313]/30 hover:border-zinc-800'
                    }`}
                  >
                    <p className="font-anybody font-bold text-xs text-white">{tip.title}</p>
                    {selectedTip === index && (
                      <p className="text-zinc-400 text-xs mt-1 leading-relaxed animate-fadeIn">
                        {tip.detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* FOOTER COOLDOWN BRANDING */}
      <footer className="max-w-5xl mx-auto mt-12 py-6 border-t border-zinc-900 opacity-35 text-center">
        <p className="font-mono text-[10px] text-zinc-500 tracking-wider">
          HANDSTAND MASTER WORKSPACE ENGINE V.2.4.0 • CRAFTED WITH RECTILINEAR DISCIPLINE
        </p>
        <p className="font-mono text-[9px] text-zinc-600 mt-1.5 uppercase">
          STARK LAB MODULE &bull; HIGH PERFORMANCE ATHLETE METRICS ONLY
        </p>
      </footer>

      {/* FIXED BOTTOM INDUSTRIAL TAB NAVIGATION */}
      <nav id="bottom-industrial-navigation" className="fixed bottom-0 left-0 right-0 bg-[#1f201f]/95 backdrop-blur-md border-t-2 border-zinc-800 py-3 px-4 z-40 shadow-[0_-8px_30px_rgba(0,0,0,0.8)]">
        <div className="max-w-xl mx-auto flex justify-between items-center gap-1">
          
          {/* Tab 1: Practice */}
          <button
            id="nav-tab-practice"
            onClick={() => setActiveTab('practice')}
            className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 transition-all ${
              activeTab === 'practice' 
                ? 'text-[#98e200]' 
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Timer className="w-5 h-5" />
            <span className="font-mono text-[9px] tracking-wider uppercase font-bold">PRACTICE</span>
          </button>

          {/* Tab 2: Tracks */}
          <button
            id="nav-tab-tracks"
            onClick={() => setActiveTab('tracks')}
            className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 transition-all ${
              activeTab === 'tracks' 
                ? 'text-[#98e200]' 
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Dumbbell className="w-5 h-5" />
            <span className="font-mono text-[9px] tracking-wider uppercase font-bold">TRACKS</span>
          </button>

          {/* Tab 3: Analytics */}
          <button
            id="nav-tab-analytics"
            onClick={() => setActiveTab('analytics')}
            className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 transition-all ${
              activeTab === 'analytics' 
                ? 'text-[#98e200]' 
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Trophy className="w-5 h-5" />
            <span className="font-mono text-[9px] tracking-wider uppercase font-bold">SPECS</span>
          </button>

          {/* Tab 4: Compliance */}
          <button
            id="nav-tab-compliance"
            onClick={() => setActiveTab('compliance')}
            className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 transition-all ${
              activeTab === 'compliance' 
                ? 'text-[#98e200]' 
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="font-mono text-[9px] tracking-wider uppercase font-bold">LOGS</span>
          </button>

        </div>
      </nav>

    </div>
  );
}
