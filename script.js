document.getElementById("year").textContent = new Date().getFullYear();

const themeButton = document.getElementById("theme-button");

function lerTemaSalvo() {
  try {
    const salvo = localStorage.getItem("tema");
    if (salvo) return salvo === "escuro";
  } catch (e) {}
 
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function salvarTema(escuro) {
  try {
    localStorage.setItem("tema", escuro ? "escuro" : "claro");
  } catch (e) {}
}

function aplicarTema(escuro) {
  document.body.classList.toggle("dark", escuro);
  themeButton.textContent = escuro ? "Modo claro" : "Modo escuro";
  themeButton.setAttribute("aria-pressed", String(escuro));
}

aplicarTema(lerTemaSalvo());

themeButton.addEventListener("click", function () {
  const escuro = !document.body.classList.contains("dark");
  aplicarTema(escuro);
  salvarTema(escuro);
});
