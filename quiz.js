
/*
    Project: JavaScript Quiz Game
    Description: A simple quiz game using JavaScript
*/

// Step 1: Create an array to store questions and answers

const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },

    {
        question: "Which language is used to create the structure of a webpage?",
        answer: "html"
    },

    {
        question: "What does CSS stand for?",
        answer: "cascading style sheets"
    },

    {
        question: "Which programming language is used to make webpages interactive?",
        answer: "javascript"
    },

    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    }
];


// Step 2: Create a function to run the quiz

function runQuiz() {

    // Step 3: Initialize the score
    let score = 0;

    // Step 4: Loop through all the questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Step 5: Display the question and take user input
        let userAnswer = prompt(quizQuestions[i].question);

        // Step 6: Convert answer to lowercase and remove extra spaces
        if (userAnswer === null) {
            userAnswer = "";
        }

        userAnswer = userAnswer.toLowerCase().trim();

        // Step 7: Check whether the answer is correct
        if (userAnswer === quizQuestions[i].answer) {

            // Increase score by 1
            score = score + 1;

            // Display correct answer message
            alert("Correct! Well done.");

        } else {

            // Display wrong answer and correct answer
            alert("Wrong answer! The correct answer is: "
                + quizQuestions[i].answer);
        }
    }

    // Step 8: Display the final score
    alert("Quiz Completed!\nYour Score: "
        + score + " out of " + quizQuestions.length);

}


// Step 9: Start the quiz
runQuiz();
