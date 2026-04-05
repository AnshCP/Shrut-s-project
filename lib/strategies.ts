export interface Strategy {
  id: number;
  name: string;
  description: string;
  icon: string;
}

export const strategies: Strategy[] = [
  {
    id: 1,
    name: 'Pomodoro Technique',
    description: 'Break work into 25-minute focused sessions with 5-minute breaks to maintain concentration and prevent burnout.',
    icon: '⏱️',
  },
  {
    id: 2,
    name: 'Spaced Repetition',
    description: 'Review material at increasing intervals to strengthen long-term retention and combat the forgetting curve.',
    icon: '🔁',
  },
  {
    id: 3,
    name: 'Active Recall',
    description: 'Test yourself on material without looking at notes to strengthen memory and identify weak areas.',
    icon: '🧠',
  },
  {
    id: 4,
    name: 'Mind Mapping',
    description: 'Create visual diagrams that connect ideas and show relationships between concepts hierarchically.',
    icon: '🗺️',
  },
  {
    id: 5,
    name: 'Feynman Technique',
    description: 'Explain concepts in simple terms to identify gaps in understanding and reinforce learning.',
    icon: '💡',
  },
  {
    id: 6,
    name: 'Interleaving',
    description: 'Mix different topics or problem types during study sessions to improve problem-solving skills.',
    icon: '🎯',
  },
  {
    id: 7,
    name: 'Elaboration',
    description: 'Connect new information to existing knowledge by asking "why" and "how" questions.',
    icon: '🔗',
  },
  {
    id: 8,
    name: 'Leitner System',
    description: 'Use flashcard boxes organized by difficulty to focus on challenging material and review mastered content.',
    icon: '📚',
  },
];
