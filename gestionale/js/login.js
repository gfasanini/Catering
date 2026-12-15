const loginForm = document.querySelector("[data-login-form]");

if (loginForm) {
  const status = loginForm.querySelector("[data-login-status]");
  const submitButton = loginForm.querySelector('button[type="submit"]');
  const csrfInput = loginForm.querySelector('[name="csrf_token"]');
  const endpoint = loginForm.action;

  const setStatus = (message) => {
    status.textContent = message;
  };

  const readResponse = async (response) => {
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Impossibile accedere. Riprova.");
    }
    return data;
  };

  fetch(endpoint, { credentials: "same-origin", headers: { Accept: "application/json" } })
    .then(readResponse)
    .then((data) => {
      if (data.authenticated) {
        window.location.assign(data.redirect);
        return;
      }

      csrfInput.value = data.csrfToken;
      submitButton.disabled = false;
      setStatus("");
    })
    .catch(() => {
      setStatus("Backend PHP non raggiungibile: avvia il sito con un server PHP, non con un server statico.");
    });

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    submitButton.disabled = true;
    setStatus("Verifica delle credenziali…");

    fetch(endpoint, {
      method: "POST",
      body: new FormData(loginForm),
      credentials: "same-origin",
      headers: { Accept: "application/json" },
    })
      .then(readResponse)
      .then((data) => {
        if (data.authenticated) {
          window.location.assign(data.redirect);
          return;
        }

        throw new Error("Risposta di accesso non valida.");
      })
      .catch((error) => {
        setStatus(error.message);
        submitButton.disabled = false;
      });
  });
}
