const form = document.getElementById("form-credenciamento");
const lista = document.getElementById("lista-convidados");
const msgErro = document.getElementById("msg-erro");
const btnDark = document.getElementById("toggle-dark");

btnDark.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode"); 
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const campos = ["nome", "email", "empresa", "cargo", "telefone"];
  const valores = {};
  let erro = false;

  campos.forEach((id) => {
    const campo = document.getElementById(id);
    if (!campo.value.trim()) erro = true;
    valores[id] = campo.value;
  });

  if (erro) {
    msgErro.className = "error-visible";
    return;
  }

  msgErro.className = "error-hidden";
  adicionarCard(valores.nome, valores.cargo);
  form.reset();
});

function adicionarCard(nome, cargo) {
  const li = document.createElement("li");
  li.className = "guest-card";
  li.innerHTML = `
        <div>
            <strong>${nome}</strong><br>
            <small>${cargo}</small>
        </div>
        <button class="btn-remove">Remover</button>
    `;

  li.querySelector(".btn-remove").addEventListener("click", () => li.remove());

  lista.appendChild(li);
}

/*essa parte aq serve pra fechar o card com a tecla ESC*/
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    form.reset();
    msgErro.className = "error-hidden";
  }
});
