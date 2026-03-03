const createPollForm = document.getElementById("createPollForm");
const optionsContainer = document.getElementById("optionsContainer");
const addOptionBtn = document.getElementById("addOptionBtn");
const pollList = document.getElementById("pollList");
const pollCount = document.getElementById("pollCount");
const pollTemplate = document.getElementById("pollTemplate");

const polls = [
  {
    id: crypto.randomUUID(),
    question: "Какой фронтенд-фреймворк изучать первым?",
    options: [
      { text: "React", votes: 4 },
      { text: "Vue", votes: 2 },
      { text: "Svelte", votes: 1 }
    ]
  }
];

addOptionBtn.addEventListener("click", () => {
  const optionCount = optionsContainer.querySelectorAll("input[name='option']").length + 1;

  const label = document.createElement("label");
  label.innerHTML = `
    Вариант ${optionCount}
    <input type="text" name="option" placeholder="Введите вариант" required>
  `;

  optionsContainer.appendChild(label);
});

createPollForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const question = document.getElementById("pollQuestion").value.trim();
  const optionInputs = Array.from(optionsContainer.querySelectorAll("input[name='option']"));

  const preparedOptions = optionInputs
    .map((input) => input.value.trim())
    .filter((value, index, arr) => value && arr.indexOf(value) === index)
    .map((value) => ({ text: value, votes: 0 }));

  if (question.length < 5) {
    alert("Тема голосования должна быть минимум из 5 символов.");
    return;
  }

  if (preparedOptions.length < 2) {
    alert("Добавьте минимум 2 уникальных варианта.");
    return;
  }

  polls.unshift({
    id: crypto.randomUUID(),
    question,
    options: preparedOptions
  });

  createPollForm.reset();
  optionsContainer.innerHTML = "";
  for (let i = 1; i <= 2; i += 1) {
    const label = document.createElement("label");
    label.innerHTML = `
      Вариант ${i}
      <input type="text" name="option" placeholder="Введите вариант" required>
    `;
    optionsContainer.appendChild(label);
  }

  renderPolls();
});

function getPercent(votes, totalVotes) {
  if (!totalVotes) {
    return 0;
  }
  return Math.round((votes / totalVotes) * 100);
}

function renderPolls() {
  pollList.innerHTML = "";

  polls.forEach((poll) => {
    const totalVotes = poll.options.reduce((sum, option) => sum + option.votes, 0);

    const pollNode = pollTemplate.content.cloneNode(true);
    pollNode.querySelector(".poll-question").textContent = poll.question;

    const optionsNode = pollNode.querySelector(".poll-options");

    poll.options.forEach((option) => {
      const percent = getPercent(option.votes, totalVotes);
      const row = document.createElement("div");
      row.className = "option-row";
      row.innerHTML = `
        <div>
          <div class="option-meta">
            <span>${option.text}</span>
            <span>${option.votes} голос(ов) • ${percent}%</span>
          </div>
          <div class="progress">
            <div class="progress-bar" style="width: ${percent}%"></div>
          </div>
        </div>
        <button class="vote-btn" type="button">Голосовать</button>
      `;

      row.querySelector(".vote-btn").addEventListener("click", () => {
        option.votes += 1;
        renderPolls();
      });

      optionsNode.appendChild(row);
    });

    pollNode.querySelector(".total-votes").textContent = `Всего голосов: ${totalVotes}`;
    pollList.appendChild(pollNode);
  });

  const count = polls.length;
  pollCount.textContent = `${count} голосован${count === 1 ? "ие" : count < 5 ? "ия" : "ий"}`;
}

renderPolls();
