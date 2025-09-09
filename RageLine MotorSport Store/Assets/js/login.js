document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const mensaje = document.getElementById('loginMensaje');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    mensaje.textContent = '';

    const email = form.email.value.trim();
    const password = form.password.value;

    // Obtener usuarios registrados
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Buscar usuario
    const usuarioValido = usuarios.find(u => u.email === email && u.password === password);

    if (usuarioValido) {
      mensaje.textContent = `✅ Bienvenido, ${usuarioValido.username}!`;
      mensaje.style.color = 'green';
      form.reset();
      marcarCamposValidos();
      // Aquí puedes redirigir a otra página si quieres
      // window.location.href = "index.html";
    } else {
      mensaje.textContent = '❌ Usuario o contraseña incorrecta.';
      mensaje.style.color = 'red';
      marcarCamposInvalidos();
    }
  });

  function clearErrors() {
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => input.classList.remove('is-invalid', 'is-valid'));
  }

  function marcarCamposValidos() {
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => input.classList.add('is-valid'));
  }

  function marcarCamposInvalidos() {
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => input.classList.add('is-invalid'));
  }
});
