(function () {
  var form = document.getElementById("rueckruf-formular");
  if (!form) return;

  var status = document.getElementById("rueckruf-status");
  var fields = [
    { id: "name", message: "Bitte geben Sie Ihren Namen an." },
    { id: "telefon", message: "Bitte geben Sie eine Telefonnummer an." },
    { id: "anliegen", message: "Bitte beschreiben Sie Ihr Anliegen." }
  ];

  function setError(field, message) {
    var input = document.getElementById(field.id);
    var error = document.getElementById(field.id + "-fehler");
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) {
      error.hidden = !message;
      error.textContent = message || "";
    }
  }

  function validate() {
    var firstInvalid = null;
    fields.forEach(function (field) {
      var input = document.getElementById(field.id);
      var value = (input.value || "").trim();
      var message = value ? "" : field.message;
      if (field.id === "telefon" && value && !/[0-9]/.test(value)) {
        message = "Bitte geben Sie eine Telefonnummer mit Ziffern an.";
      }
      setError(field, message);
      if (message && !firstInvalid) firstInvalid = input;
    });
    return firstInvalid;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var firstInvalid = validate();
    if (firstInvalid) {
      if (status) status.hidden = true;
      firstInvalid.focus();
      return;
    }

    form.hidden = true;
    if (status) {
      status.hidden = false;
      status.focus();
    }
  });
})();
