(() => {
  const members = [
    { name: "Prof. Dr. Ing. Diego Herbin Stalder Díaz", role: "Vicedecano" },
    { name: "Prof. Ing. Ariel Jorge Martínez Marín", role: "Docente" },
    { name: "Prof. Dr. Ing. Sergio Ramón Toledo Gallardo", role: "Docente" },
    { name: "Prof. Ing. Luis Antonio Sosa Almirón", role: "Docente" },
    { name: "Prof. Ing. Carlos Gustavo Martínez Ortiz", role: "Docente" },
    { name: "Ing. Herbert Raúl Segovia Lohse", role: "Graduado" },
    { name: "Ing. Rodney Javier Román Salinas", role: "Graduado" },
    { name: "Ing. Rodrigo Miguel Arias Araujo", role: "Graduado" },
    { name: "Est. Mauricio Elías Benítez Parodi", role: "Estudiante" },
    { name: "Est. Rodrigo Iván Quintana Acuña", role: "Estudiante" },
    { name: "Est. Nicolás Daniel Cardozo Lucena", role: "Estudiante" },
    { name: "Est. Micaela Beatriz González Estigarribia", role: "Estudiante" },
    { name: "Est. Mijal Thamara Alcaraz Osorio", role: "Estudiante" }
  ];

  const sampleCases = [
    { number: "EXP-DEMO-001", title: "Revisión de lineamientos académicos", priority: "Prioridad media", className: "" },
    { number: "EXP-DEMO-002", title: "Seguimiento de propuesta curricular", priority: "Prioridad baja", className: "priority-low" }
  ];

  function initials(name) {
    const words = name.replace(/^(?:(?:Prof\.|Dr\.|Ing\.|Est\.)\s*)+/g, "").split(/\s+/).filter(Boolean);
    return words.slice(0, 2).map((word) => word[0]).join("").toUpperCase();
  }

  function renderMembers() {
    const grid = document.getElementById("member-grid");
    const fragment = document.createDocumentFragment();
    members.forEach((member) => {
      const card = document.createElement("article");
      card.className = "member-card";
      const icon = document.createElement("span");
      icon.className = "member-initial";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = initials(member.name);
      const details = document.createElement("span");
      const name = document.createElement("strong");
      name.textContent = member.name;
      const role = document.createElement("small");
      role.textContent = member.role;
      details.append(name, role);
      card.append(icon, details);
      fragment.append(card);
    });
    grid.replaceChildren(fragment);
  }

  function renderSampleCases() {
    const list = document.getElementById("sample-cases");
    const fragment = document.createDocumentFragment();
    sampleCases.forEach((item) => {
      const card = document.createElement("article");
      card.className = `sample-case ${item.className}`;
      const details = document.createElement("span");
      const title = document.createElement("strong");
      title.textContent = item.title;
      const number = document.createElement("small");
      number.textContent = item.number;
      details.append(title, number);
      const priority = document.createElement("span");
      priority.className = "sample-state";
      priority.textContent = item.priority;
      card.append(details, priority);
      fragment.append(card);
    });
    list.replaceChildren(fragment);
  }

  function activateDemoTabs() {
    const buttons = [...document.querySelectorAll("[data-demo-view]")];
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((tab) => {
          const active = tab === button;
          tab.classList.toggle("is-active", active);
          tab.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".demo-view").forEach((panel) => {
          panel.hidden = panel.id !== button.dataset.demoView;
        });
        const warning = document.getElementById("demo-warning");
        warning.textContent = button.dataset.demoView === "internal-view"
          ? "Panel interno ilustrativo: no hay login, permisos, datos ni documentos conectados."
          : "Vista de ejemplo: no requiere inicio de sesión y no consulta ni guarda información.";
      });
    });
  }

  renderMembers();
  renderSampleCases();
  activateDemoTabs();
})();
