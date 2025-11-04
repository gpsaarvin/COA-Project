import sql from "../utils/sql";
import {
  QUESTION_BANK,
  QuestionGenerators,
  DIFFICULTY_LEVELS,
  TOPICS,
} from "../../../utils/quiz";

/**
 * GET /api/quiz - Get quiz questions based on parameters
 * Query params: difficulty, topic, count
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const difficulty =
      searchParams.get("difficulty") || DIFFICULTY_LEVELS.BEGINNER;
    const topic = searchParams.get("topic") || TOPICS.BASES;
    const count = parseInt(searchParams.get("count") || "10");

    // Filter static questions by criteria
    const filteredQuestions = QUESTION_BANK.filter(
      (q) => q.difficulty === difficulty && q.topic === topic,
    );

    // Take static questions up to 60% of requested count
    const staticCount = Math.min(
      filteredQuestions.length,
      Math.floor(count * 0.6),
    );
    let questions = [...filteredQuestions.slice(0, staticCount)];

    // Generate dynamic questions for remaining slots
    const dynamicCount = count - staticCount;
    for (let i = 0; i < dynamicCount; i++) {
      if (topic === TOPICS.BASES) {
        questions.push(QuestionGenerators.generateBaseConversion(difficulty));
      } else if (topic === TOPICS.SIGNED) {
        questions.push(QuestionGenerators.generateSignedNumber(difficulty));
      }
    }

    // Shuffle and limit to requested count
    questions = questions.sort(() => Math.random() - 0.5).slice(0, count);

    return Response.json({
      questions,
      metadata: {
        difficulty,
        topic,
        total: questions.length,
        staticCount,
        dynamicCount: Math.min(dynamicCount, questions.length - staticCount),
      },
    });
  } catch (error) {
    console.error("Quiz generation error:", error);
    return Response.json(
      { error: "Failed to generate quiz questions" },
      { status: 500 },
    );
  }
}

/**
 * POST /api/quiz - Submit quiz attempt and save results
 * Body: { userId?, difficulty, topics, score, answers, timeSpent, settings }
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      userId = null,
      difficulty,
      topics,
      score,
      correctAnswers,
      totalQuestions,
      timeSpentSeconds,
      answers = [],
      settings = {},
    } = body;

    // Validate required fields
    if (
      !difficulty ||
      !topics ||
      score === undefined ||
      correctAnswers === undefined ||
      totalQuestions === undefined
    ) {
      return Response.json(
        {
          error:
            "Missing required fields: difficulty, topics, score, correctAnswers, totalQuestions",
        },
        { status: 400 },
      );
    }

    // Save quiz attempt
    const quizAttempt = await sql`
      INSERT INTO quiz_attempts (
        user_id, difficulty, topics, score, correct_answers, total_questions, 
        time_spent_seconds, started_at, settings
      ) VALUES (
        ${userId}, ${difficulty}, ${topics}, ${score}, ${correctAnswers}, 
        ${totalQuestions}, ${timeSpentSeconds}, NOW() - INTERVAL '${timeSpentSeconds} seconds', ${JSON.stringify(settings)}
      )
      RETURNING id, completed_at
    `;

    const attemptId = quizAttempt[0].id;

    // Save individual question responses if provided
    if (answers.length > 0) {
      for (const answer of answers) {
        await sql`
          INSERT INTO question_responses (
            quiz_attempt_id, question_id, question_prompt, user_answer, 
            correct_answer, is_correct, time_spent_milliseconds, topic, difficulty, question_type
          ) VALUES (
            ${attemptId}, ${answer.questionId}, ${answer.prompt || ""}, ${answer.userAnswer}, 
            ${answer.correctAnswer}, ${answer.isCorrect}, ${answer.timeSpent || 0}, 
            ${answer.topic || topics[0]}, ${difficulty}, ${answer.questionType || "unknown"}
          )
        `;
      }
    }

    // Update learning progress if user is provided
    if (userId) {
      for (const topic of topics) {
        await sql`
          INSERT INTO learning_progress (user_id, topic, difficulty, total_attempts, correct_answers, total_questions, best_score, last_attempt_at)
          VALUES (${userId}, ${topic}, ${difficulty}, 1, ${correctAnswers}, ${totalQuestions}, ${score}, NOW())
          ON CONFLICT (user_id, topic, difficulty)
          DO UPDATE SET
            total_attempts = learning_progress.total_attempts + 1,
            correct_answers = learning_progress.correct_answers + ${correctAnswers},
            total_questions = learning_progress.total_questions + ${totalQuestions},
            best_score = GREATEST(learning_progress.best_score, ${score}),
            last_attempt_at = NOW(),
            updated_at = NOW()
        `;
      }
    }

    return Response.json({
      success: true,
      attemptId,
      completedAt: quizAttempt[0].completed_at,
      message: "Quiz results saved successfully",
    });
  } catch (error) {
    console.error("Quiz submission error:", error);
    return Response.json(
      { error: "Failed to save quiz results" },
      { status: 500 },
    );
  }
}
