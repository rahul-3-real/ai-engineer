/*
  Quiz widget. Markup:

  <div class="quiz" data-answer="2" data-explain="Why the answer is right.">
    <p class="question">Question text?</p>
    <button class="option">Answer A</button>
    <button class="option">Answer B</button>
    <button class="option">Answer C</button>
    <p class="feedback"></p>
  </div>

  data-answer is the 1-based position of the correct option.
  Tapping an option locks the quiz, marks right/wrong, and shows the explanation.
*/
document.querySelectorAll(".quiz").forEach((quiz) => {
  const answer = Number(quiz.dataset.answer) - 1;
  const options = [...quiz.querySelectorAll(".option")];
  const feedback = quiz.querySelector(".feedback");

  options.forEach((option, i) => {
    option.addEventListener("click", () => {
      options.forEach((o) => (o.disabled = true));
      options[answer].classList.add("correct");
      if (i !== answer) option.classList.add("wrong");
      if (feedback) {
        const verdict = i === answer ? "Correct." : "Not quite.";
        feedback.textContent = `${verdict} ${quiz.dataset.explain || ""}`.trim();
      }
    });
  });
});
