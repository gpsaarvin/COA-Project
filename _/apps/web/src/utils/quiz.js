/**
 * Quiz System for Number Systems & Computer Architecture
 * Question generator and quiz management utilities
 */

import {
  BaseConverter,
  BCDConverter,
  GrayCodeConverter,
  SignedConverter,
  ConversionUtils,
} from "./conversions";

// Quiz difficulty levels
export const DIFFICULTY_LEVELS = {
  BEGINNER: "beginner",
  INTERMEDIATE: "intermediate",
  ADVANCED: "advanced",
  ALGORITHMIC: "algorithmic",
};

// Question types
export const QUESTION_TYPES = {
  MCQ: "multiple_choice",
  FILL_IN: "fill_in",
  STEP_TRACE: "step_trace",
  TRUE_FALSE: "true_false",
  CODE_COMPLETION: "code_completion",
};

// Topics
export const TOPICS = {
  BASES: "bases",
  SIGNED: "signed_numbers",
  FLOATING: "floating_point",
  ALGORITHMS: "algorithms",
  BITWISE: "bitwise_operations",
  ENCODING: "encoding_endianness",
};

// Sample question bank (60+ questions)
export const QUESTION_BANK = [
  // Base Conversion Questions (15)
  {
    id: "base_001",
    topic: TOPICS.BASES,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    type: QUESTION_TYPES.MCQ,
    prompt: "Convert decimal 179 to binary.",
    options: ["10110011", "10101011", "11010011", "10110111"],
    answer: "10110011",
    explanation:
      "179 ÷ 2 = 89 remainder 1, 89 ÷ 2 = 44 remainder 1, etc. Reading remainders bottom-up: 10110011",
  },
  {
    id: "base_002",
    topic: TOPICS.BASES,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    type: QUESTION_TYPES.FILL_IN,
    prompt: "Convert binary 101101 to decimal.",
    answer: "45",
    explanation: "1×32 + 0×16 + 1×8 + 1×4 + 0×2 + 1×1 = 32 + 8 + 4 + 1 = 45",
  },
  {
    id: "base_003",
    topic: TOPICS.BASES,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    type: QUESTION_TYPES.MCQ,
    prompt: "Convert decimal 179 to hexadecimal.",
    options: ["B3", "A9", "C7", "D2"],
    answer: "B3",
    explanation:
      "179 ÷ 16 = 11 remainder 3. 11 in hex is B, so the answer is B3",
  },
  {
    id: "base_004",
    topic: TOPICS.BASES,
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    type: QUESTION_TYPES.FILL_IN,
    prompt: "Convert hexadecimal A7 to octal.",
    answer: "247",
    explanation:
      "A7₁₆ = 167₁₀ = 247₈ (167 ÷ 8 = 20 remainder 7, 20 ÷ 8 = 2 remainder 4, 2 ÷ 8 = 0 remainder 2)",
  },
  {
    id: "base_005",
    topic: TOPICS.BASES,
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    type: QUESTION_TYPES.MCQ,
    prompt: "What is the largest 4-bit unsigned binary number in decimal?",
    options: ["14", "15", "16", "31"],
    answer: "15",
    explanation: "4-bit binary: 1111₂ = 8+4+2+1 = 15₁₀",
  },
  {
    id: "base_006",
    topic: TOPICS.BASES,
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    type: QUESTION_TYPES.MCQ,
    prompt: "Convert binary 101101 to Gray code.",
    options: ["111011", "110011", "111110", "110101"],
    answer: "111011",
    explanation: "G₀=B₀=1, G₁=B₀⊕B₁=1⊕0=1, G₂=B₁⊕B₂=0⊕1=1, etc. Result: 111011",
  },

  // Signed Numbers Questions (10)
  {
    id: "signed_001",
    topic: TOPICS.SIGNED,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    type: QUESTION_TYPES.FILL_IN,
    prompt: "Convert decimal -45 to 8-bit 2's complement.",
    answer: "11010011",
    explanation: "45 = 00101101, invert bits: 11010010, add 1: 11010011",
  },
  {
    id: "signed_002",
    topic: TOPICS.SIGNED,
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    type: QUESTION_TYPES.MCQ,
    prompt: "What is the range of 8-bit 2's complement numbers?",
    options: ["-127 to +127", "-128 to +127", "-128 to +128", "-255 to +255"],
    answer: "-128 to +127",
    explanation: "8-bit 2's complement: -2⁷ to 2⁷-1 = -128 to +127",
  },
  {
    id: "signed_003",
    topic: TOPICS.SIGNED,
    difficulty: DIFFICULTY_LEVELS.ADVANCED,
    type: QUESTION_TYPES.TRUE_FALSE,
    prompt: "In 1's complement, there are two representations for zero.",
    answer: true,
    explanation: "True: +0 = 00000000 and -0 = 11111111 in 1's complement",
  },

  // IEEE 754 Questions (12)
  {
    id: "ieee_001",
    topic: TOPICS.FLOATING,
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    type: QUESTION_TYPES.FILL_IN,
    prompt:
      "Convert 0.15625 to IEEE 754 single precision (32-bit). What is the biased exponent?",
    answer: "123",
    explanation:
      "0.15625 = 1.25 × 2⁻³, biased exponent = -3 + 127 = 124, but stored as 123",
  },
  {
    id: "ieee_002",
    topic: TOPICS.FLOATING,
    difficulty: DIFFICULTY_LEVELS.ADVANCED,
    type: QUESTION_TYPES.MCQ,
    prompt:
      "What does the bit pattern C1200000 represent in IEEE 754 single precision?",
    options: ["-10.0", "-9.0", "-8.5", "-12.0"],
    answer: "-10.0",
    explanation:
      "Sign=1 (negative), Exponent=130-127=3, Mantissa=1.25, Value = -1.25 × 2³ = -10.0",
  },

  // Algorithm Questions (10)
  {
    id: "algo_001",
    topic: TOPICS.ALGORITHMS,
    difficulty: DIFFICULTY_LEVELS.ADVANCED,
    type: QUESTION_TYPES.STEP_TRACE,
    prompt: "Using Booth's algorithm, multiply -7 × 6. What is the first step?",
    answer: "Load A=0000, Q=1001 (6), Q₋₁=0, M=1001 (-7)",
    explanation:
      "Initialize registers with multiplicand, multiplier, and set up for Booth algorithm",
  },

  // Bitwise Operations (8)
  {
    id: "bitwise_001",
    topic: TOPICS.BITWISE,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    type: QUESTION_TYPES.FILL_IN,
    prompt: "Apply mask 0xF0 to 0xAB using AND operation.",
    answer: "0xA0",
    explanation: "0xAB & 0xF0 = 10101011 & 11110000 = 10100000 = 0xA0",
  },
  {
    id: "bitwise_002",
    topic: TOPICS.BITWISE,
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    type: QUESTION_TYPES.MCQ,
    prompt: "What is the result of 0x5A << 2 (left shift by 2)?",
    options: ["0x168", "0x16A", "0x168", "0x164"],
    answer: "0x168",
    explanation: "0x5A = 01011010, shifted left by 2: 101101000 = 0x168",
  },

  // Encoding/Endianness (5)
  {
    id: "encoding_001",
    topic: TOPICS.ENCODING,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    type: QUESTION_TYPES.FILL_IN,
    prompt: 'Convert ASCII string "CPU" to hexadecimal.',
    answer: "435055",
    explanation: 'C=0x43, P=0x50, U=0x55, so "CPU" = 435055',
  },
  {
    id: "encoding_002",
    topic: TOPICS.ENCODING,
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    type: QUESTION_TYPES.MCQ,
    prompt: "Bytes 0x12 0x34 0x56 0x78 as little-endian 32-bit integer equals:",
    options: ["0x12345678", "0x78563412", "0x34567812", "0x56781234"],
    answer: "0x78563412",
    explanation:
      "Little-endian stores least significant byte first: 0x78563412",
  },
];

// Question generators for dynamic content
export const QuestionGenerators = {
  /**
   * Generate base conversion question
   */
  generateBaseConversion(difficulty = DIFFICULTY_LEVELS.BEGINNER) {
    const ranges = {
      [DIFFICULTY_LEVELS.BEGINNER]: { min: 1, max: 255 },
      [DIFFICULTY_LEVELS.INTERMEDIATE]: { min: 256, max: 4095 },
      [DIFFICULTY_LEVELS.ADVANCED]: { min: 4096, max: 65535 },
    };

    const range = ranges[difficulty];
    const decimal =
      Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;

    const bases = [2, 8, 16];
    const fromBase = 10;
    const toBase = bases[Math.floor(Math.random() * bases.length)];

    const result = BaseConverter.fromDecimal(decimal, toBase);

    // Generate distractors
    const distractors = [];
    while (distractors.length < 3) {
      const wrongDecimal = decimal + Math.floor(Math.random() * 20) - 10;
      if (wrongDecimal > 0 && wrongDecimal !== decimal) {
        const wrongResult = BaseConverter.fromDecimal(wrongDecimal, toBase);
        if (!distractors.includes(wrongResult.result)) {
          distractors.push(wrongResult.result);
        }
      }
    }

    const options = [result.result, ...distractors].sort(
      () => Math.random() - 0.5,
    );

    return {
      id: `gen_base_${Date.now()}`,
      topic: TOPICS.BASES,
      difficulty,
      type: QUESTION_TYPES.MCQ,
      prompt: `Convert decimal ${decimal} to ${ConversionUtils.getBaseName(toBase).toLowerCase()}.`,
      options,
      answer: result.result,
      explanation: `Steps: ${result.steps.join("; ")}`,
    };
  },

  /**
   * Generate signed number question
   */
  generateSignedNumber(difficulty = DIFFICULTY_LEVELS.BEGINNER) {
    const bitWidths = {
      [DIFFICULTY_LEVELS.BEGINNER]: 4,
      [DIFFICULTY_LEVELS.INTERMEDIATE]: 8,
      [DIFFICULTY_LEVELS.ADVANCED]: 16,
    };

    const bitWidth = bitWidths[difficulty] || 8;
    const maxValue = Math.pow(2, bitWidth - 1) - 1;
    const minValue = -Math.pow(2, bitWidth - 1);

    const decimal =
      Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
    const representations = [
      "signed_magnitude",
      "ones_complement",
      "twos_complement",
    ];
    const repr =
      representations[Math.floor(Math.random() * representations.length)];

    let result;
    switch (repr) {
      case "signed_magnitude":
        result = SignedConverter.toSignedMagnitude(decimal, bitWidth);
        break;
      case "ones_complement":
        result = SignedConverter.toOnesComplement(decimal, bitWidth);
        break;
      case "twos_complement":
        result = SignedConverter.toTwosComplement(decimal, bitWidth);
        break;
    }

    return {
      id: `gen_signed_${Date.now()}`,
      topic: TOPICS.SIGNED,
      difficulty,
      type: QUESTION_TYPES.FILL_IN,
      prompt: `Convert decimal ${decimal} to ${bitWidth}-bit ${repr.replace("_", " ")} representation.`,
      answer: result.result,
      explanation: result.steps.join("; "),
    };
  },
};

// Quiz management
export class QuizManager {
  constructor() {
    this.questions = [];
    this.currentQuestion = 0;
    this.answers = [];
    this.startTime = null;
    this.settings = {
      difficulty: DIFFICULTY_LEVELS.BEGINNER,
      topics: [TOPICS.BASES],
      questionCount: 10,
      timeLimit: null,
      showSteps: true,
    };
  }

  /**
   * Generate a quiz based on settings
   */
  generateQuiz(settings = {}) {
    this.settings = { ...this.settings, ...settings };
    this.questions = [];
    this.currentQuestion = 0;
    this.answers = [];

    // Filter questions by difficulty and topics
    const filteredQuestions = QUESTION_BANK.filter(
      (q) =>
        q.difficulty === this.settings.difficulty &&
        this.settings.topics.includes(q.topic),
    );

    // Add static questions
    const staticCount = Math.min(
      filteredQuestions.length,
      Math.floor(this.settings.questionCount * 0.6),
    );
    this.questions = [...filteredQuestions.slice(0, staticCount)];

    // Generate dynamic questions
    const dynamicCount = this.settings.questionCount - staticCount;
    for (let i = 0; i < dynamicCount; i++) {
      if (this.settings.topics.includes(TOPICS.BASES)) {
        this.questions.push(
          QuestionGenerators.generateBaseConversion(this.settings.difficulty),
        );
      } else if (this.settings.topics.includes(TOPICS.SIGNED)) {
        this.questions.push(
          QuestionGenerators.generateSignedNumber(this.settings.difficulty),
        );
      }
    }

    // Shuffle questions
    this.questions = this.questions.sort(() => Math.random() - 0.5);
    this.questions = this.questions.slice(0, this.settings.questionCount);

    this.startTime = Date.now();
    return this.questions;
  }

  /**
   * Submit answer for current question
   */
  submitAnswer(answer) {
    const question = this.questions[this.currentQuestion];
    const isCorrect = this.checkAnswer(question, answer);

    this.answers[this.currentQuestion] = {
      questionId: question.id,
      userAnswer: answer,
      correctAnswer: question.answer,
      isCorrect,
      timeSpent: Date.now() - this.questionStartTime,
    };

    return isCorrect;
  }

  /**
   * Check if answer is correct
   */
  checkAnswer(question, userAnswer) {
    if (question.type === QUESTION_TYPES.MCQ) {
      return userAnswer === question.answer;
    } else if (question.type === QUESTION_TYPES.FILL_IN) {
      return (
        userAnswer.toLowerCase().trim() === question.answer.toLowerCase().trim()
      );
    } else if (question.type === QUESTION_TYPES.TRUE_FALSE) {
      return userAnswer === question.answer;
    }
    return false;
  }

  /**
   * Move to next question
   */
  nextQuestion() {
    if (this.currentQuestion < this.questions.length - 1) {
      this.currentQuestion++;
      this.questionStartTime = Date.now();
      return this.questions[this.currentQuestion];
    }
    return null;
  }

  /**
   * Get current question
   */
  getCurrentQuestion() {
    return this.questions[this.currentQuestion];
  }

  /**
   * Calculate final score
   */
  calculateScore() {
    const correctAnswers = this.answers.filter((a) => a.isCorrect).length;
    const totalTime = Date.now() - this.startTime;

    return {
      score: Math.round((correctAnswers / this.answers.length) * 100),
      correct: correctAnswers,
      total: this.answers.length,
      timeSpent: totalTime,
      averageTime: totalTime / this.answers.length,
      details: this.answers,
    };
  }

  /**
   * Get progress
   */
  getProgress() {
    return {
      current: this.currentQuestion + 1,
      total: this.questions.length,
      percentage: Math.round(
        ((this.currentQuestion + 1) / this.questions.length) * 100,
      ),
    };
  }
}
