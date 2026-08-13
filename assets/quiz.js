/* ============================================================
   quiz.js — reusable retrieval-practice widget.

   Markup contract:

   <div class="quiz" data-quiz>
     <ol class="quiz-questions">
       <li class="quiz-q" data-answer="cache">
         <div class="quiz-prompt">…question, may contain <pre>…</pre>…</div>
         <div class="quiz-options">
           <button data-opt="cache">Cache it</button>
           <button data-opt="stream">Stream it</button>
           <button data-opt="leave">Leave it</button>
         </div>
         <div class="quiz-feedback">…why…</div>
       </li>
     </ol>
     <div class="quiz-score"></div>
   </div>

   One attempt per question: the first click is graded, feedback is
   revealed, and the options lock. Grading on first attempt is
   deliberate — retrieval only builds storage strength when the
   answer is actually retrieved, not guessed toward.
   ============================================================ */

(function () {
	function initQuiz(quiz) {
		var questions = Array.prototype.slice.call(
			quiz.querySelectorAll('.quiz-q')
		);
		var scoreEl = quiz.querySelector('.quiz-score');
		var answered = 0;
		var correct = 0;

		function renderScore() {
			if (!scoreEl) return;
			if (answered === 0) {
				scoreEl.textContent = questions.length + ' questions';
				return;
			}
			var line =
				correct + ' / ' + answered + ' correct';
			if (answered === questions.length) {
				line +=
					correct === questions.length
						? ' — all of them. Move on.'
						: ' — re-read the ones you missed before moving on.';
			}
			scoreEl.textContent = line;
		}

		questions.forEach(function (q) {
			var expected = q.getAttribute('data-answer');
			var feedback = q.querySelector('.quiz-feedback');
			var buttons = Array.prototype.slice.call(
				q.querySelectorAll('.quiz-options button')
			);

			buttons.forEach(function (btn) {
				btn.addEventListener('click', function () {
					if (q.hasAttribute('data-done')) return;
					q.setAttribute('data-done', '');

					var picked = btn.getAttribute('data-opt');
					var isRight = picked === expected;

					answered += 1;
					if (isRight) correct += 1;

					buttons.forEach(function (b) {
						b.disabled = true;
						if (b.getAttribute('data-opt') === expected) {
							b.classList.add('is-correct');
						}
					});
					if (!isRight) btn.classList.add('is-wrong');

					if (feedback) feedback.classList.add('is-shown');
					renderScore();
				});
			});
		});

		renderScore();
	}

	function boot() {
		Array.prototype.slice
			.call(document.querySelectorAll('[data-quiz]'))
			.forEach(initQuiz);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', boot);
	} else {
		boot();
	}
})();
