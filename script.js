// Handle quiz submission
document.getElementById("quizForm").addEventListener("submit", function(event) {
    event.preventDefault();

    // Correct answers for the five questions
    let answers = ["a", "b", "c", "b", "c"];
    let score = 0;

    // Check each question and count correct answers
    for (let i = 1; i <= 5; i++) {
        let selected = document.querySelector('input[name="q' + i + '"]:checked');

        if (selected && selected.value === answers[i - 1]) {
            score++;
        }
    }

    // Display the final score on the webpage
    document.getElementById("result").textContent =
        "Your Score: " + score + " out of 5";
});
