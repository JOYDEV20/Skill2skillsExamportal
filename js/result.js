const result =
   JSON.parse(
      localStorage.getItem(
         "result"
      )
   );

const student =
   JSON.parse(
      localStorage.getItem(
         "submittedStudent"
      )
   );

if (!result || !student) {
   window.location = "login.html";
}

document.getElementById(
   "studentName"
).innerHTML = student.name;

document.getElementById(
   "studentRoll"
).innerHTML =
   "Roll No : " +
   student.roll;

const reviews =
   Array.isArray(result.result)
      ? result.result
      : [];

const correctCount =
   reviews.filter(
      q =>
         q.yourAnswer ===
         q.correctAnswer
   ).length;

const wrongCount =
   reviews.length -
   correctCount;

const marksPerQuestion = 4;
const calculatedMarks =
   correctCount *
   marksPerQuestion;
const fullMarks =
   reviews.length *
   marksPerQuestion;

document.getElementById(
   "marks"
).innerHTML =
   calculatedMarks;

document.getElementById(
   "fullMarks"
).innerHTML =
   fullMarks;

document.getElementById(
   "correct"
).innerHTML =
   correctCount;

document.getElementById(
   "wrong"
).innerHTML =
   wrongCount;



function optionText(
   question,
   answer
) {
   if (
      answer === null ||
      answer === undefined ||
      answer === ""
   ) {
      return "Not Answered";
   }

   const normalized =
      String(answer).trim();

   if (
      /^[A-D]$/i.test(
         normalized
      )
   ) {
      const option =
         normalized
            .toUpperCase();
      const key =
         option.toLowerCase();

      if (
         question &&
         question[key] !== undefined
      ) {
         return question[key];
      }

      if (
         question &&
         question[option] !== undefined
      ) {
         return question[option];
      }

      if (
         Array.isArray(
            question.options
         )
      ) {
         return question.options[
            option.charCodeAt(0) -
            65
         ] || normalized;
      }
   }

   return normalized;
}

let html = "";

reviews.forEach(
   q => {
      const isCorrect =
         q.yourAnswer ===
         q.correctAnswer;

      html += `

    <div class="answer-card">

      <h3>
      ${q.question}
      </h3>

      <p>
      Your Answer :
      <span class="${isCorrect
            ? "correct"
            : "wrong"
         }">

      ${optionText(
         q,
         q.yourAnswer
      )}

      </span>
      </p>

      <p>
      Correct Answer :
      <span class="correct">

      ${optionText(
         q,
         q.correctAnswer
      )}

      </span>
      </p>

    </div>

    `;
   }
);

document
   .getElementById(
      "answers"
   )
   .innerHTML =
   html;

document
   .getElementById(
      "downloadPdf"
   )
   .addEventListener(
      "click",
      () => window.print()
   );
