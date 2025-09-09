document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registroForm');
  const resultado = document.getElementById('registroMensaje');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    resultado.textContent = '';
    resultado.classList.remove('show');

    const datos = {
      username: form.username.value.trim(),
      email: form.email.value.trim(),
      password: form.password.value,
      confirmPassword: form.confirmPassword.value
    };

    const errores = validarDatos(datos);

    if (Object.keys(errores).length === 0) {
      // Guardar usuario en LocalStorage
      let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      usuarios.push({ username: datos.username, email: datos.email, password: datos.password });
      localStorage.setItem("usuarios", JSON.stringify(usuarios));

      resultado.textContent = '✅ Registro exitoso!';
      resultado.style.color = 'green';
      resultado.classList.add('show');
      form.reset();
      marcarCamposValidos(datos);
    } else {
      mostrarErrores(errores);
    }
  });

  function validarDatos({ username, email, password, confirmPassword }) {
    const errores = {};

    if (username.length < 3) {
      errores.username = 'El nombre de usuario debe tener al menos 3 caracteres.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errores.email = 'El correo no es válido.';
    }

    if (password.length < 6) {
      errores.password = 'La contraseña debe tener al menos 6 caracteres.';
    }

    if (password !== confirmPassword) {
      errores.confirmPassword = 'Las contraseñas no coinciden.';
    }

    return errores;
  }

  function mostrarErrores(errores) {
    Object.entries(errores).forEach(([campo, mensaje]) => {
      const input = form[campo];
      const errorElement = input.nextElementSibling; // Aquí asumimos que hay un <span class="error-message"></span> después del input
      input.classList.add('is-invalid');
      if (errorElement) errorElement.textContent = mensaje;
    });
  }

  function clearErrors() {
    const inputs = form.querySelectorAll('input');
    inputs.forEach((input) => input.classList.remove('is-invalid', 'is-valid'));

    const errores = form.querySelectorAll('.error-message');
    errores.forEach((elem) => (elem.textContent = ''));
  }

  function marcarCamposValidos(datos) {
    Object.keys(datos).forEach((campo) => {
      const input = form[campo];
      input.classList.add('is-valid');
    });
  }
});
