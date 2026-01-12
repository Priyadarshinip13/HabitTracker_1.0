
import { GoogleGenAI, Type } from "@google/genai";
import { Habit } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getHabitInsights = async (habits: Habit[]) => {
  if (!habits.length) return "I'm waiting for your first move. Habit-less life is just reacting to entropy.";

  const habitSummary = habits.map(h => ({
    name: h.name,
    streak: calculateStreak(h),
    completionRate: calculateCompletionRate(h),
    lastLogs: h.logs.slice(-7)
  }));

  const prompt = `
    Analyze these habits: ${JSON.stringify(habitSummary)}.
    Context: Today is ${new Date().toISOString().split('T')[0]}.
    Tone: Smart, minimal, calm authority, slightly witty.
    Goal: Provide a short, sharp insight about consistency, patterns, or warnings about habit decay.
    Don't be a cheerleader. Be a mentor.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text || "Systems operational. Continue the grind.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Link to neural net unstable. Trust your discipline for now.";
  }
};

const calculateStreak = (habit: Habit) => {
  let streak = 0;
  const today = new Date().toISOString().split('T')[0];
  const sortedLogs = [...habit.logs].sort((a, b) => b.date.localeCompare(a.date));
  
  for (const log of sortedLogs) {
    if (log.completed) streak++;
    else if (log.date !== today) break;
  }
  return streak;
};

const calculateCompletionRate = (habit: Habit) => {
  if (habit.logs.length === 0) return 0;
  const completed = habit.logs.filter(l => l.completed).length;
  return Math.round((completed / habit.logs.length) * 100);
};
