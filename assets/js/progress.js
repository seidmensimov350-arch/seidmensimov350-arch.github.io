const skills = [
  { name: "Docker", status: "Planned", xp: 70 },
  { name: "AWS Fundamentals", status: "Planned", xp: 80 },
  { name: "Computer Networks", status: "In Progress", xp: 60 },
  { name: "Python Scripting", status: "In Progress", xp: 55 },
  { name: "Linux Basics", status: "Completed", xp: 50 },
  { name: "Git and GitHub", status: "Completed", xp: 40 },
  { name: "HTML and CSS", status: "Completed", xp: 45 }
];

const statuses = ["Planned", "In Progress", "Completed"];

const levels = [
  { level: 1, minXp: 0, rank: "Beginner" },
  { level: 2, minXp: 50, rank: "Trainee" },
  { level: 3, minXp: 150, rank: "Specialist" },
  { level: 4, minXp: 300, rank: "Professional" }
];

const columns = {
  "Planned": document.getElementById("plannedCards"),
  "In Progress": document.getElementById("inProgressCards"),
  "Completed": document.getElementById("completedCards")
};

const columnCounters = {
  "Planned": document.getElementById("plannedCount"),
  "In Progress": document.getElementById("inProgressCount"),
  "Completed": document.getElementById("completedCount")
};

function createSkillCard(skill, index) {
  const card = document.createElement("div");
  card.className = "cp-card";

  const title = document.createElement("h5");
  title.textContent = skill.name;

  const footer = document.createElement("div");
  footer.className = "cp-card-footer";

  const status = document.createElement("span");
  status.className = "cp-status";
  status.textContent = skill.status;

  const xp = document.createElement("span");
  xp.className = "cp-xp";
  xp.textContent = skill.xp + " XP";

  footer.appendChild(status);
  footer.appendChild(xp);

  const select = document.createElement("select");
  select.className = "cp-select";
  select.setAttribute("aria-label", "Change status of " + skill.name);

  statuses.forEach(function (statusName) {
    const option = document.createElement("option");
    option.value = statusName;
    option.textContent = statusName;
    if (statusName === skill.status) {
      option.selected = true;
    }
    select.appendChild(option);
  });

  select.addEventListener("change", function () {
    changeSkillStatus(index, select.value);
  });

  card.appendChild(title);
  card.appendChild(footer);
  card.appendChild(select);

  return card;
}

function renderSkillCards() {
  statuses.forEach(function (statusName) {
    columns[statusName].innerHTML = "";
  });

  skills.forEach(function (skill, index) {
    columns[skill.status].appendChild(createSkillCard(skill, index));
  });

  statuses.forEach(function (statusName) {
    const count = skills.filter(function (skill) {
      return skill.status === statusName;
    }).length;
    columnCounters[statusName].textContent = count + (count === 1 ? " skill" : " skills");
  });
}

function calculateTotalXp() {
  let total = 0;
  skills.forEach(function (skill) {
    if (skill.status === "Completed") {
      total += skill.xp;
    }
  });
  return total;
}

function getLevelInfo(totalXp) {
  let current = levels[0];
  levels.forEach(function (item) {
    if (totalXp >= item.minXp) {
      current = item;
    }
  });
  return current;
}

function updateProgress() {
  const totalXp = calculateTotalXp();
  const current = getLevelInfo(totalXp);

  document.getElementById("totalXp").textContent = totalXp + " XP";
  document.getElementById("levelValue").textContent = "Level " + current.level;
  document.getElementById("rankValue").textContent = current.rank;

  const progressLabel = document.getElementById("progressLabel");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");

  if (current.level === levels.length) {
    progressLabel.textContent = "Maximum level reached";
    progressText.textContent = "100% (" + totalXp + " XP)";
    progressFill.style.width = "100%";
    return;
  }

  const next = levels[current.level];
  const percent = Math.round(((totalXp - current.minXp) / (next.minXp - current.minXp)) * 100);

  progressLabel.textContent = "Progress to Level " + next.level;
  progressText.textContent = percent + "% (" + totalXp + " / " + next.minXp + " XP)";
  progressFill.style.width = percent + "%";
}

function updateStatistics() {
  const total = skills.length;
  const completed = skills.filter(function (skill) {
    return skill.status === "Completed";
  }).length;
  const rate = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("totalSkills").textContent = total;
  document.getElementById("completedSkills").textContent = completed;
  document.getElementById("completionRate").textContent = rate + "%";
}

function updateModule() {
  renderSkillCards();
  updateProgress();
  updateStatistics();
}

const storageKey = "skillStatuses";

function saveSkills() {
  const savedStatuses = skills.map(function (skill) {
    return { name: skill.name, status: skill.status };
  });
  localStorage.setItem(storageKey, JSON.stringify(savedStatuses));
}

function loadSkills() {
  const savedData = localStorage.getItem(storageKey);

  if (savedData === null) {
    return;
  }

  try {
    const savedStatuses = JSON.parse(savedData);

    savedStatuses.forEach(function (saved) {
      const skill = skills.find(function (item) {
        return item.name === saved.name;
      });

      if (skill && statuses.includes(saved.status)) {
        skill.status = saved.status;
      }
    });
  } catch (error) {
    localStorage.removeItem(storageKey);
  }
}

function changeSkillStatus(index, newStatus) {
  skills[index].status = newStatus;
  saveSkills();
  updateModule();
}

loadSkills();
updateModule();