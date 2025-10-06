# Quiz Application Demo

This demo includes a programming quiz with sample questions to showcase the quiz application functionality.

## Demo Quiz: "JavaScript Programming Basics"

### Questions Included:

1. **Multiple Choice Question:**
   - **Prompt:** "What is the correct way to declare a variable in JavaScript that can be reassigned?"
   - **Options:**
     - `const myVar = 'value';`
     - `let myVar = 'value';`
     - `var myVar = 'value';`
     - `Both let and var are correct`
   - **Correct Answer:** "Both let and var are correct"

2. **Short Answer Question:**
   - **Prompt:** "What keyword is used to define a function in JavaScript?"
   - **Correct Answer:** "function"

## How to Run the Demo

1. Make sure your backend API is running on `http://localhost:4000`
2. Start the frontend development server:
   ```bash
   npm run dev
   ```
3. Run the demo data script:
   ```bash
   node demo-data.js
   ```
4. Open your browser and navigate to `http://localhost:3000`
5. You should see the "JavaScript Programming Basics" quiz available for attempts

## Features Demonstrated

- Quiz creation with title, description, and time limit
- Multiple choice questions with multiple options
- Short answer questions with text input
- Quiz publishing and availability for attempts
- Clean, modern UI with lavender theme

The demo showcases the core functionality of the quiz application with programming-focused questions that are concise and educational.
