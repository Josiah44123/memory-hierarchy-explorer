import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, XCircle, RefreshCw, Trophy, ChevronRight } from 'lucide-react';
import { quizQuestions, Question } from '../data/quizData';

export default function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const [identInput, setIdentInput] = useState('');

  useEffect(() => {
    // Shuffle questions on mount
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
  }, []);

  const currentQuestion = shuffledQuestions[currentQuestionIndex];

  const handleAnswer = (answer: string) => {
    if (showFeedback) return;

    setSelectedAnswer(answer);
    
    let correct = false;
    if (currentQuestion.type === 'identification') {
      // Case-insensitive check for identification
      correct = answer.toLowerCase().trim() === currentQuestion.correctAnswer.toLowerCase().trim();
    } else {
      correct = answer === currentQuestion.correctAnswer;
    }

    setIsCorrect(correct);
    if (correct) setScore(score + 1);
    setShowFeedback(true);
  };

  const handleNext = () => {
    setShowFeedback(false);
    setSelectedAnswer(null);
    setIdentInput('');
    
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setShuffledQuestions([...quizQuestions].sort(() => Math.random() - 0.5));
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowFeedback(false);
    setSelectedAnswer(null);
    setQuizFinished(false);
    setIdentInput('');
  };

  if (shuffledQuestions.length === 0) return null;

  return (
    <div className="w-full max-w-4xl mx-auto mt-24 mb-24">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-4">
          Master Mastery Quiz
        </h2>
        <p className="text-slate-400 text-lg">
          Test your knowledge with 50 comprehensive questions covering the entire memory hierarchy.
        </p>
      </div>

      <div className="bg-slate-900/80 border border-slate-700 rounded-3xl p-8 shadow-2xl relative overflow-hidden backdrop-blur-md">
        {/* Progress Bar */}
        {!quizFinished && (
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-800">
            <motion.div 
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestionIndex) / shuffledQuestions.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}

        <AnimatePresence mode="wait">
          {!quizFinished ? (
            <motion.div
              key={currentQuestionIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col min-h-[400px]"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-cyan-400 font-mono font-bold text-sm tracking-widest uppercase">
                  Question {currentQuestionIndex + 1} of {shuffledQuestions.length}
                </span>
                <span className="text-slate-400 font-mono text-sm">
                  Score: {score}
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-tight">
                {currentQuestion.question}
              </h3>

              <div className="flex-grow flex flex-col gap-4">
                {currentQuestion.type === 'identification' ? (
                  <div className="flex flex-col gap-4">
                    <input
                      type="text"
                      value={identInput}
                      onChange={(e) => setIdentInput(e.target.value)}
                      disabled={showFeedback}
                      placeholder="Type your answer here..."
                      className="w-full bg-slate-800 border border-slate-600 text-white rounded-xl p-4 text-lg focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all disabled:opacity-50"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && identInput.trim() && !showFeedback) {
                          handleAnswer(identInput);
                        }
                      }}
                    />
                    {!showFeedback && (
                      <button
                        onClick={() => handleAnswer(identInput)}
                        disabled={!identInput.trim()}
                        className="self-end px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Submit Answer
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentQuestion.options?.map((option, index) => {
                      const isSelected = selectedAnswer === option;
                      const isCorrectAnswer = option === currentQuestion.correctAnswer;
                      
                      let buttonClass = "bg-slate-800 border-slate-700 hover:bg-slate-700 hover:border-slate-500 text-slate-200";
                      
                      if (showFeedback) {
                        if (isCorrectAnswer) {
                          buttonClass = "bg-emerald-500/20 border-emerald-500 text-emerald-300";
                        } else if (isSelected && !isCorrectAnswer) {
                          buttonClass = "bg-rose-500/20 border-rose-500 text-rose-300";
                        } else {
                          buttonClass = "bg-slate-800/50 border-slate-800 text-slate-500 opacity-50";
                        }
                      } else if (isSelected) {
                        buttonClass = "bg-cyan-500/20 border-cyan-500 text-cyan-300";
                      }

                      return (
                        <button
                          key={index}
                          onClick={() => handleAnswer(option)}
                          disabled={showFeedback}
                          className={`p-4 rounded-xl border-2 text-left font-medium transition-all duration-200 ${buttonClass}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Feedback Area */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-8 p-6 rounded-2xl border ${
                      isCorrect ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {isCorrect ? (
                        <CheckCircle className="w-8 h-8 text-emerald-400 shrink-0 mt-1" />
                      ) : (
                        <XCircle className="w-8 h-8 text-rose-400 shrink-0 mt-1" />
                      )}
                      <div>
                        <h4 className={`text-xl font-bold mb-2 ${isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {isCorrect ? 'Correct!' : 'Incorrect'}
                        </h4>
                        {!isCorrect && currentQuestion.type === 'identification' && (
                          <p className="text-slate-300 mb-2">
                            The correct answer is: <span className="font-bold text-white">{currentQuestion.correctAnswer}</span>
                          </p>
                        )}
                        <p className="text-slate-300 leading-relaxed">
                          {currentQuestion.explanation}
                        </p>
                      </div>
                    </div>
                    
                    <div className="mt-6 flex justify-end">
                      <button
                        onClick={handleNext}
                        className="flex items-center gap-2 px-6 py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-200 transition-colors"
                      >
                        {currentQuestionIndex < shuffledQuestions.length - 1 ? 'Next Question' : 'See Results'}
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(34,211,238,0.3)]">
                <Trophy className="w-12 h-12 text-white" />
              </div>
              
              <h3 className="text-4xl font-bold text-white mb-4">Quiz Completed!</h3>
              
              <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-6">
                {score} <span className="text-3xl text-slate-500">/ {shuffledQuestions.length}</span>
              </div>
              
              <p className="text-xl text-slate-300 mb-12 max-w-md">
                {score >= 45 ? "Outstanding! You've mastered the memory hierarchy." :
                 score >= 35 ? "Great job! You have a solid understanding of the concepts." :
                 score >= 25 ? "Good effort! Review the modules to strengthen your knowledge." :
                 "Keep learning! The memory hierarchy takes time to master."}
              </p>
              
              <button
                onClick={restartQuiz}
                className="flex items-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-2xl border border-slate-600 transition-all hover:shadow-lg"
              >
                <RefreshCw className="w-5 h-5" />
                Retake Quiz
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
