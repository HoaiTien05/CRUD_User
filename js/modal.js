function openModal() {
  currentModalMode = MODAL_MODES.ADD;
  const modal = document.getElementById(DOM_IDS.MODAL);
  const modalTitle = modal.querySelector(".modal-header h2");
  const submitBtn = modal.querySelector('button[type="submit"]');

  modalTitle.textContent = "Add New User";
  submitBtn.textContent = "Submit";

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function openModalForEdit(user) {
  currentModalMode = MODAL_MODES.EDIT;
  currentEditingUser = user;

  const modal = document.getElementById(DOM_IDS.MODAL);
  const modalTitle = modal.querySelector(".modal-header h2");
  const submitBtn = modal.querySelector('button[type="submit"]');

  modalTitle.textContent = `Update User: ${user.name}`;
  submitBtn.textContent = "Update";

  document.getElementById("inputName").value = user.name;
  document.getElementById("inputUsername").value = user.username;
  document.getElementById("inputEmail").value = user.email;
  document.getElementById("inputPhone").value = user.phone;
  document.getElementById("inputWebsite").value = user.website;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById(DOM_IDS.MODAL);
  modal.classList.remove("active");
  document.body.style.overflow = "";

  resetForm();
  currentModalMode = MODAL_MODES.ADD;
  currentEditingUser = null;
}

function resetForm() {
  const form = document.getElementById(DOM_IDS.FORM);
  form.reset();
  clearAllErrors();
}

function setupModalCloseOnOutsideClick() {
  const modal = document.getElementById(DOM_IDS.MODAL);
  modal.addEventListener("click", (e) => {
    if (e.target.id === DOM_IDS.MODAL) {
      closeModal();
    }
  });
}
