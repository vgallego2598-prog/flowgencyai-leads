// =============================================
// FlowgencyAI — Lógica del formulario + UTM
// =============================================

// 1. Leer parámetros UTM de la URL
function getUTMParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source:   params.get('utm_source')   || 'direct',
    utm_medium:   params.get('utm_medium')   || 'none',
    utm_campaign: params.get('utm_campaign') || 'none',
  };
}

// 2. Guardar UTM en sessionStorage para no perderlos
(function saveUTM() {
  const utm = getUTMParams();
  if (utm.utm_source !== 'direct') {
    sessionStorage.setItem('flowgency_utm', JSON.stringify(utm));
  }
})();

function getStoredUTM() {
  try {
    const stored = sessionStorage.getItem('flowgency_utm');
    return stored ? JSON.parse(stored) : getUTMParams();
  } catch {
    return getUTMParams();
  }
}

// 3. Validaciones
function validateName(name) {
  return name.trim().length >= 3 && name.trim().includes(' ');
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

// 4. UI helpers
function showFieldError(inputEl, errorEl, show) {
  if (show) {
    inputEl.classList.add('error');
    errorEl.style.display = 'block';
  } else {
    inputEl.classList.remove('error');
    errorEl.style.display = 'none';
  }
}

function setButtonLoading(btn, loading) {
  btn.disabled = loading;
  btn.textContent = loading ? 'Enviando...' : 'Quiero acceso anticipado →';
}

// 5. Formulario
document.addEventListener('DOMContentLoaded', function () {
  const form       = document.getElementById('leadForm');
  if (!form) return;

  const nameInput  = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const nameError  = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const submitBtn  = document.getElementById('submitBtn');
  const errorMsg   = document.getElementById('formErrorMsg');

  // Validación en tiempo real al salir del campo
  nameInput.addEventListener('blur', () => {
    showFieldError(nameInput, nameError, !validateName(nameInput.value));
  });

  emailInput.addEventListener('blur', () => {
    showFieldError(emailInput, emailError, !validateEmail(emailInput.value));
  });

  // Limpiar error al escribir
  nameInput.addEventListener('input', () => {
    if (nameInput.classList.contains('error')) {
      showFieldError(nameInput, nameError, false);
    }
  });

  emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('error')) {
      showFieldError(emailInput, emailError, false);
    }
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const name  = nameInput.value.trim();
    const email = emailInput.value.trim();
    let valid = true;

    if (!validateName(name)) {
      showFieldError(nameInput, nameError, true);
      valid = false;
    }

    if (!validateEmail(email)) {
      showFieldError(emailInput, emailError, true);
      valid = false;
    }

    if (!valid) return;

    errorMsg.style.display = 'none';
    setButtonLoading(submitBtn, true);

    const utm = getStoredUTM();

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: name,
          email:    email,
          ...utm,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Redirigir a la página de éxito con el nombre
        const encodedName = encodeURIComponent(name.split(' ')[0]);
        window.location.href = `/success.html?name=${encodedName}`;
      } else if (response.status === 409) {
        errorMsg.textContent = '¡Este email ya está registrado! Pronto tendrás noticias nuestras.';
        errorMsg.style.display = 'block';
        setButtonLoading(submitBtn, false);
      } else {
        throw new Error(data.error || 'Error desconocido');
      }
    } catch (err) {
      errorMsg.textContent = 'Algo salió mal. Por favor, inténtalo de nuevo.';
      errorMsg.style.display = 'block';
      setButtonLoading(submitBtn, false);
    }
  });
});
