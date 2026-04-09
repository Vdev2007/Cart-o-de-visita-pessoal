// Automatizar data
ano.textContent = new Date().getFullYear();

// Salvar contato
const botao = document.getElementById("botao");
const popup = document.getElementById("popup");

botao.addEventListener("click", () => {

  popup.classList.add("mostrar");

  setTimeout(() => {
    popup.classList.remove("mostrar");
  }, 3000);

});
