const defaultSkills = [
  { name: "HTML", learned: true },
  { name: "CSS", learned: false },
  { name: "JavaScript", learned: false },
  { name: "React", learned: false },
];

function getSkills() {
  return JSON.parse(localStorage.getItem("skills_q17") || JSON.stringify(defaultSkills));
}

function render() {
  const ul = document.getElementById("skillsList");
  const skills = getSkills();
  ul.innerHTML = "";
  skills.forEach((skill, idx) => {
    const li = document.createElement("li");
    li.textContent = `${skill.name} (${skill.learned ? "Learned" : "Pending"}) `;
    const btn = document.createElement("button");
    btn.textContent = "Mark Learned";
    btn.disabled = skill.learned;
    btn.onclick = () => {
      skills[idx].learned = true;
      localStorage.setItem("skills_q17", JSON.stringify(skills));
      render();
    };
    li.appendChild(btn);
    ul.appendChild(li);
  });
}

render();