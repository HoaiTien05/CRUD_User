async function handleSubmit(e) {
  e.preventDefault();

  const formData = {
    name: document.getElementById("inputName").value,
    username: document.getElementById("inputUsername").value,
    email: document.getElementById("inputEmail").value,
    phone: document.getElementById("inputPhone").value,
    website: document.getElementById("inputWebsite").value,
  };

  if (!validateForm(formData)) {
    return;
  }

  if (currentModalMode === MODAL_MODES.EDIT) {
    await handleEditSubmit(formData);
  } else {
    const newUser = await createUser(formData);

    if (newUser) {
      addUserToTable(newUser);
      closeModal();
      alert("Add new user successfully!");
    }
  }
}

function setupEventListeners() {
  document.getElementById(DOM_IDS.BTN_ADD).addEventListener("click", openModal);

  document
    .getElementById(DOM_IDS.BTN_CANCEL)
    .addEventListener("click", closeModal);

  document
    .getElementById(DOM_IDS.FORM)
    .addEventListener("submit", handleSubmit);

  FORM_FIELDS.forEach((field) => {
    document.getElementById(`input${field}`).addEventListener("input", () => {
      clearError(field);
    });
  });

  setupModalCloseOnOutsideClick();
  setupConfirmDialogEvents();
}
