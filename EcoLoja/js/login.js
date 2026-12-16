const form = document.getElementById("auth-form");
const nameField = document.getElementById("name-field");
const nameInput = document.getElementById("name");
const formTitle = document.getElementById("form-title");
const formSubtitle = document.getElementById("form-subtitle");
const submitButton = document.getElementById("submit-button");
const switchText = document.getElementById("switch-text");
const switchMode = document.getElementById("switch-mode");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("toggle-password");
const message = document.getElementById("form-message");
const forgotLink = document.getElementById("forgot-link");

let isRegistering = false;

switchMode.addEventListener("click", () => {
  isRegistering = !isRegistering;
  message.textContent = "";
  nameField.classList.toggle("hidden", !isRegistering);
  nameInput.required = isRegistering;
  formTitle.textContent = isRegistering ? "Crie sua conta EcoVida" : "Bem-vindo ao EcoVida!";
  formSubtitle.textContent = isRegistering
    ? "Preencha seus dados para fazer parte dessa mudança."
    : "Acesse sua conta para continuar sua jornada.";
  submitButton.innerHTML = isRegistering
    ? 'Criar minha conta <span>→</span>'
    : 'Entrar na minha conta <span>→</span>';
  switchText.textContent = isRegistering ? "Já tem uma conta?" : "Ainda não tem uma conta?";
  switchMode.textContent = isRegistering ? "Fazer login" : "Cadastre-se";
  passwordInput.autocomplete = isRegistering ? "new-password" : "current-password";
});

togglePassword.addEventListener("click", () => {
  const showing = passwordInput.type === "text";
  passwordInput.type = showing ? "password" : "text";
  togglePassword.textContent = showing ? "Mostrar" : "Ocultar";
  togglePassword.setAttribute("aria-label", showing ? "Mostrar senha" : "Ocultar senha");
});

forgotLink.addEventListener("click", (event) => {
  event.preventDefault();
  message.textContent = "A recuperação de senha poderá ser conectada ao sistema futuramente.";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const email = document.getElementById("email").value.trim();

  if (isRegistering && !name) {
    nameInput.focus();
    return;
  }

  message.textContent = isRegistering
    ? `Cadastro demonstrativo preenchido para ${name}! Conecte um backend para salvar os dados.`
    : `Formulário preenchido para ${email}. Conecte um backend para validar o acesso.`;
});
