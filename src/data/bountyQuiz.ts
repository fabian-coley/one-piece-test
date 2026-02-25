/**
 * Preguntas del quiz para estimar la recompensa del pirata (estilo One Piece / anime).
 * Cada opción tiene unos puntos; la suma determina la recompensa en berries.
 */

export interface QuizOption {
  label: string;
  points: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
}

export const BOUNTY_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "role",
    question: "¿Cuál sería tu rol en la tripulación?",
    options: [
      { label: "Cocinero (como Sanji)", points: 2 },
      { label: "Navegante (como Nami)", points: 1 },
      { label: "Luchador / espadachín (como Zoro)", points: 3 },
      { label: "Capitán (como Luffy)", points: 4 },
    ],
  },
  {
    id: "fruit",
    question: "¿Qué tipo de Fruta del Diablo te gustaría tener?",
    options: [
      { label: "Ninguna, confío en mi habilidad", points: 2 },
      { label: "Paramecia (poderes especiales)", points: 2 },
      { label: "Zoan (transformación animal)", points: 3 },
      { label: "Logia (elemento natural)", points: 4 },
    ],
  },
  {
    id: "feat",
    question: "¿Cuál sería tu mayor hazaña?",
    options: [
      { label: "Robar un mapa del tesoro", points: 1 },
      { label: "Derrotar a un oficial de la Marina", points: 2 },
      { label: "Invadir Enies Lobby", points: 3 },
      { label: "Derrotar a un Shichibukai", points: 4 },
    ],
  },
  {
    id: "enemy",
    question: "¿A qué Yonko te enfrentarías?",
    options: [
      { label: "A ninguno, mejor evitarlos", points: 0 },
      { label: "Shanks", points: 2 },
      { label: "Big Mom o Kaido", points: 3 },
      { label: "Barbanegra (te da igual)", points: 4 },
    ],
  },
  {
    id: "dream",
    question: "¿Cuál es tu sueño como pirata?",
    options: [
      { label: "Ser libre en el mar", points: 1 },
      { label: "Encontrar el One Piece", points: 4 },
      { label: "Ser el mejor en algo (espada, cocina, etc.)", points: 3 },
      { label: "Proteger a mi tripulación", points: 2 },
    ],
  },
];

const MIN_BOUNTY = 100_000;
const MAX_BOUNTY = 5_000_000;
const MAX_POINTS = BOUNTY_QUIZ_QUESTIONS.reduce(
  (sum, q) => sum + Math.max(...q.options.map((o) => o.points)),
  0
);

/**
 * Calcula la recompensa en berries según la suma de puntos del quiz.
 * Mínimo 100.000 Berry, máximo 5.000.000 Berry.
 */
export function calculateBountyFromQuiz(totalPoints: number): number {
  if (totalPoints <= 0) return MIN_BOUNTY;
  const ratio = totalPoints / MAX_POINTS;
  return Math.round(MIN_BOUNTY + ratio * (MAX_BOUNTY - MIN_BOUNTY));
}
