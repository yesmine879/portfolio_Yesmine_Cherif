const quizForm = document.querySelector("#web-quiz");
const quizResult = document.querySelector("#quiz-result");

if (quizForm && quizResult) {
  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!quizForm.reportValidity()) {
      return;
    }

    const questions = [...quizForm.querySelectorAll(".quiz-question")];
    let score = 0;
    const answers = questions.map((question, index) => {
      const selected = question.querySelector("input:checked");
      const correctValue = question.dataset.answer;
      const correctOption = question.querySelector(`input[value="${correctValue}"]`);
      const correctText = correctOption.closest("label").textContent.trim();
      const isCorrect = selected.value === correctValue;

      if (isCorrect) {
        score += 1;
      }

      return `<li class="${isCorrect ? "quiz-correct" : "quiz-incorrect"}">Question ${index + 1} : ${isCorrect ? "correcte" : "incorrecte"} — bonne réponse : ${correctText}</li>`;
    });

    quizResult.innerHTML = `<h2>Votre résultat : ${score} / ${questions.length}</h2><p>${score === questions.length ? "Excellent, toutes vos réponses sont correctes !" : "Consultez les corrections ci-dessous et réessayez si vous le souhaitez."}</p><ol>${answers.join("")}</ol>`;
    quizResult.focus();
  });

  quizForm.addEventListener("reset", () => {
    quizResult.replaceChildren();
  });
}
