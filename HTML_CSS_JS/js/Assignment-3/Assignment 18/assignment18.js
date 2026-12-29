const fallback = [
  { name: "HTML", learned: true },
  { name: "DOM", learned: false },
  { name: "Git", learned: false },
];

let skills = JSON.parse(localStorage.getItem("skills_q18") || JSON.stringify(fallback));
const ul = document.getElementById("skillsList");

function render() {
  ul.innerHTML = "";
  skills.forEach((skill, i) => {
    const li = document.createElement("li");
    li.textContent = skill.name + " ";
    li.className = skill.learned ? "learned" : "pending";
    const btn = document.createElement("button");
    btn.textContent = skill.learned ? "Unmark" : "Learned";
    btn.onclick = () => {
      skills[i].learned = !skills[i].learned;
      localStorage.setItem("skills_q18", JSON.stringify(skills));
      render();
    };
    li.appendChild(btn);
    ul.appendChild(li);
  });
}

render();