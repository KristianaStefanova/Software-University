document.addEventListener('DOMContentLoaded', solve);

function solve() {
  const questionSections = document.querySelectorAll('.question');
  const quizAnswers = document.querySelectorAll('.quiz-answer');
  const results = document.getElementById('results');
  quizAnswers.forEach(answer => {
    answer.addEventListener('click', onClick);
  });

  let currentQuestion = 0;
  let rightAnswers = 0;

  function onClick(e) {
    e.preventDefault();

    const correctAnswers = [
      'onclick',
      'JSON.stringify()',
      'A programming API for HTML and XML documents'
    ];

    if (e.target.textContent.trim() === correctAnswers[currentQuestion]) {
      rightAnswers++;
    }

    questionSections[currentQuestion].classList.add('hidden');

    currentQuestion++;

    if (currentQuestion < questionSections.length) {

      questionSections[currentQuestion].classList.remove('hidden');

    } else {

      results.style.display = 'block';

      if (rightAnswers === 3) {
        results.textContent = 'You are recognized as top JavaScript fan!';
      } else {
        results.textContent = `You have ${rightAnswers} right answer${rightAnswers !== 1 ? 's' : ''}`;
      }
    }
  }
}