const submitButton = document.getElementById("submit-quiz");
const quizResult = document.getElementById("quiz-result");

submitButton.addEventListener("click", function() {

    let score = 0;

    const correctAnswers = {
        question1: "c",
        question2: "c",
        question3: "b"
    };

    for (let question in correctAnswers) {

        const selectedAnswer = document.querySelector(
            `input[name="${question}"]:checked`
        );

        if (selectedAnswer && selectedAnswer.value === correctAnswers[question]) {
            score++;
        }
    }

    if (score === 3) {
    quizResult.textContent = "Excellent! You're a CyberSafe champion! 🏆";
}
else if (score >= 2) {
    quizResult.textContent = "Good job! Keep learning about cybersecurity! 💙";
}
else {
    quizResult.textContent = "Keep practising! Review the safety tips and try again.";
}

});