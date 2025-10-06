// Demo data script to create a programming quiz with sample questions
// This script creates demo data for testing the quiz application

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

const demoQuiz = {
  title: "JavaScript Programming Basics",
  description: "Test your knowledge of JavaScript fundamentals including variables, functions, and basic programming concepts.",
  timeLimitSeconds: 1800, // 30 minutes
  isPublished: true
};

const demoQuestions = [
  {
    type: "mcq",
    prompt: "What is the correct way to declare a variable in JavaScript that can be reassigned?",
    options: [
      "const myVar = 'value';",
      "let myVar = 'value';",
      "var myVar = 'value';",
      "Both let and var are correct"
    ],
    correctAnswer: 3, // Index 3: "Both let and var are correct"
    position: 1
  },
  {
    type: "short",
    prompt: "What keyword is used to define a function in JavaScript?",
    options: [],
    correctAnswer: "function",
    position: 2
  }
];

async function createDemoData() {
  try {
    console.log('Creating demo quiz...');
    
    // Create the quiz
    const quizResponse = await fetch(`${API_BASE_URL}/quizzes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer dev-token'
      },
      body: JSON.stringify(demoQuiz)
    });

    if (!quizResponse.ok) {
      throw new Error(`Failed to create quiz: ${quizResponse.statusText}`);
    }

    const quiz = await quizResponse.json();
    console.log('Quiz created successfully:', quiz);

    // Create questions
    for (const questionData of demoQuestions) {
      const questionPayload = {
        ...questionData,
        quizId: quiz.id
      };

      const questionResponse = await fetch(`${API_BASE_URL}/quizzes/${quiz.id}/questions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer dev-token'
        },
        body: JSON.stringify(questionPayload)
      });

      if (!questionResponse.ok) {
        throw new Error(`Failed to create question: ${questionResponse.statusText}`);
      }

      const question = await questionResponse.json();
      console.log('Question created successfully:', question);
    }

    console.log('Demo data created successfully!');
    console.log(`Quiz ID: ${quiz.id}`);
    console.log(`Quiz URL: http://localhost:3000/quiz/${quiz.id}`);
    
  } catch (error) {
    console.error('Error creating demo data:', error);
  }
}

// Run the script
createDemoData();
