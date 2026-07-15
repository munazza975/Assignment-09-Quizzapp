import { useState } from "react";
import { questions } from "../questions";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Quiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const navigate = useNavigate();

  const handleNext = () => {
    setAnswers([...answers, selectedAnswer]);
    setSelectedAnswer("");
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const totalQuestions = questions.length;
  const correctAnswers = answers.filter((ans, idx) => ans === questions[idx].answer).length;
  const wrongAnswers = totalQuestions - correctAnswers;
  const totalMarks = totalQuestions * 10;
  const obtainedMarks = correctAnswers * 10;
  const percentage = (obtainedMarks / totalMarks) * 100;
  const passStatus = percentage >= 50 ? "PASSED 🎉" : "FAILED 😢";
  const progressPercent = ((currentIdx + 1) / totalQuestions) * 100;

  return (
    <div className="flex min-h-screen flex-col bg-[#030712] text-white">
      {/* High-Performance Dashboard Header */}
      <header className="flex justify-between items-center px-10 py-6 bg-[#0b0f19]/60 backdrop-blur-xl border-b border-slate-800/60 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.6)] animate-pulse"></div>
          <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent tracking-widest uppercase">
            MindSpark Elite
          </h1>
        </div>
        <button 
          onClick={handleLogout} 
          className="relative group overflow-hidden bg-rose-600 hover:bg-rose-500 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider shadow-lg shadow-rose-950/20 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          Logout
        </button>
      </header>

      {/* Arena Stage */}
      <main className="flex flex-1 items-center justify-center p-6 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#0c1224] via-[#030712] to-[#010205]">
        {!showResult ? (
          /* --- BOLD IMMERSIVE QUIZ INTERFACE --- */
          <div className="w-full max-w-3xl bg-[#0b0f19]/40 rounded-[32px] p-10 border border-slate-800 shadow-[0_0_80px_rgba(6,182,212,0.08)] backdrop-blur-2xl relative overflow-hidden">
            
            {/* Top Thick Glowing Active Progress */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-800/40">
              <div 
                className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            <div className="flex justify-between items-center mb-10">
              <span className="text-sm font-black tracking-widest text-cyan-400 uppercase">
                Challenge Arena
              </span>
              <span className="text-xs font-black bg-slate-800/80 px-5 py-2 rounded-full text-slate-200 border border-slate-700/60 uppercase tracking-wider">
                Q. {currentIdx + 1} / {totalQuestions}
              </span>
            </div>
            
            {/* Bold massive question */}
            <h2 className="text-3xl font-extrabold mb-10 leading-snug text-slate-100 tracking-tight">
              {questions[currentIdx].question}
            </h2>

            {/* MASSIVE OPTION BUTTONS */}
            <div className="space-y-5">
              {questions[currentIdx].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedAnswer(option)}
                  className={`w-full text-left p-6 rounded-2xl border-[3px] transition-all duration-200 flex items-center justify-between ${
                    selectedAnswer === option
                      ? "bg-cyan-500/15 border-cyan-400 text-cyan-200 shadow-[0_0_40px_rgba(6,182,212,0.2)] scale-[1.01]"
                      : "bg-[#050811]/90 border-slate-800 hover:border-slate-700 hover:bg-[#0c1224] text-slate-300 hover:scale-[1.005]"
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <span className={`h-10 w-10 rounded-2xl flex items-center justify-center text-lg font-black transition-all duration-200 ${
                      selectedAnswer === option 
                        ? "bg-cyan-400 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.6)]" 
                        : "bg-slate-800 text-slate-400"
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="font-extrabold text-lg md:text-xl tracking-tight">{option}</span>
                  </div>
                  {selectedAnswer === option && (
                    <span className="h-3 w-3 rounded-full bg-cyan-400 animate-ping"></span>
                  )}
                </button>
              ))}
            </div>

            {/* Massive Continue Action Button */}
            <div className="mt-12">
              <button
                onClick={handleNext}
                disabled={!selectedAnswer}
                className="w-full relative group overflow-hidden bg-gradient-to-r from-cyan-400 to-blue-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:shadow-none text-slate-950 font-black text-xl py-5 rounded-2xl tracking-widest uppercase transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] disabled:hover:scale-100"
              >
                {selectedAnswer && (
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                )}
                {currentIdx + 1 === totalQuestions ? "Finish Test 🏆" : "Next Question ➡️"}
              </button>
            </div>
          </div>
        ) : (
          /* --- PROFESSSIONAL RESULT SHEET --- */
          <div className="w-full max-w-5xl bg-[#0b0f19]/40 rounded-[32px] p-10 border border-slate-800 shadow-[0_0_100px_rgba(6,182,212,0.05)] backdrop-blur-2xl">
            
            <h2 className="text-4xl font-black tracking-wider text-white mb-8 text-left uppercase bg-gradient-to-r from-white via-slate-300 to-slate-500 bg-clip-text text-transparent">
              Result Sheet
            </h2>
            
            {/* Left Aligned Clean Horizontal Data-Dock */}
            <div className="flex flex-wrap items-center justify-start gap-12 border-2 border-slate-800 bg-[#030712]/60 p-8 rounded-[24px] mb-10">
              
              <div className="text-left">
                <span className="text-xs font-black text-slate-500 uppercase tracking-widest block mb-1">Total Marks</span>
                <span className="text-3xl font-extrabold text-white">{totalMarks}</span>
              </div>
              
              <div className="h-10 w-[1px] bg-slate-800 hidden lg:block"></div>

              <div className="text-left">
                <span className="text-xs font-black text-slate-500 uppercase tracking-widest block mb-1">Obtained Marks</span>
                <span className="text-3xl font-extrabold text-cyan-400">{obtainedMarks}</span>
              </div>

              <div className="h-10 w-[1px] bg-slate-800 hidden lg:block"></div>

              <div className="text-left">
                <span className="text-xs font-black text-slate-500 uppercase tracking-widest block mb-1">Correct Answers</span>
                <span className="text-3xl font-extrabold text-emerald-400">{correctAnswers}</span>
              </div>

              <div className="h-10 w-[1px] bg-slate-800 hidden lg:block"></div>

              <div className="text-left">
                <span className="text-xs font-black text-slate-500 uppercase tracking-widest block mb-1">Wrong Answers</span>
                <span className="text-3xl font-extrabold text-rose-500">{wrongAnswers}</span>
              </div>

              <div className="h-10 w-[1px] bg-slate-800 hidden lg:block"></div>

              <div className="text-left">
                <span className="text-xs font-black text-slate-500 uppercase tracking-widest block mb-1">Percentage</span>
                <span className="text-3xl font-extrabold text-cyan-400">{percentage.toFixed(0)}%</span>
              </div>

              <div className="h-10 w-[1px] bg-slate-800 hidden lg:block"></div>

              <div className="text-left">
                <span className="text-xs font-black text-slate-500 uppercase tracking-widest block mb-1">Status</span>
                <span className={`text-2xl font-black block tracking-wider ${
                  percentage >= 50 ? "text-emerald-400" : "text-rose-500"
                }`}>
                  {passStatus}
                </span>
              </div>
            </div>

            {/* Restart Action aligned to left */}
            <div className="flex justify-start">
              <button
                onClick={() => {
                  setCurrentIdx(0);
                  setSelectedAnswer("");
                  setAnswers([]);
                  setShowResult(false);
                }}
                className="w-full sm:w-auto relative group overflow-hidden bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 font-black text-lg px-12 py-5 rounded-2xl transition-all duration-300 hover:scale-[1.03] text-center active:scale-[0.97]"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                Restart Challenge 🔄
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}