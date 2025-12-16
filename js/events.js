/* =========================================
   EVENTS - Event handlers
   ========================================= */

/**
 * Handel submit form (cho cả Add và Edit)
 */
async function handleSubmit(e) {
  e.preventDefault();

  console.log("📝 Đang xử lý submit form...");

  // Get data from the form
  const formData = {
    name: document.getElementById("inputName").value,
    username: document.getElementById("inputUsername").value,
    email: document.getElementById("inputEmail").value,
    phone: document.getElementById("inputPhone").value,
    website: document.getElementById("inputWebsite").value,
  };

  // Validate
  if (!validateForm(formData)) {
    console.log("❌ Validation failed");
    return;
  }

  console.log("✅ Validation passed");

  // “Handle according to the current mode
  if (currentModalMode === MODAL_MODES.EDIT) {
    // Edit mode
    await handleEditSubmit(formData);
  } else {
    // Add mode
    const newUser = await createUser(formData);

    if (newUser) {
      addUserToTable(newUser);
      closeModal();
      alert("Thêm user thành công!");
    }
  }
}

/**
 * Setup all event listeners
 */
function setupEventListeners() {
  // Button Add User
  document.getElementById(DOM_IDS.BTN_ADD).addEventListener("click", openModal);

  // Button Cancel
  document
    .getElementById(DOM_IDS.BTN_CANCEL)
    .addEventListener("click", closeModal);

  // Form Submit
  document
    .getElementById(DOM_IDS.FORM)
    .addEventListener("submit", handleSubmit);

  // Clear error khi user bắt đầu nhập
  FORM_FIELDS.forEach((field) => {
    document.getElementById(`input${field}`).addEventListener("input", () => {
      clearError(field);
    });
  });

  // Setup modal close on outside click
  setupModalCloseOnOutsideClick();

  // Setup confirm dialog events
  setupConfirmDialogEvents();

  console.log("🎯 Event listeners đã được setup");
}

/**
 * Setup tất cả event listeners
 */
function setupEventListeners() {
  // Button Add User
  document.getElementById(DOM_IDS.BTN_ADD).addEventListener("click", openModal);

  // Button Cancel
  document
    .getElementById(DOM_IDS.BTN_CANCEL)
    .addEventListener("click", closeModal);

  // Form Submit
  document
    .getElementById(DOM_IDS.FORM)
    .addEventListener("submit", handleSubmit);

  // Clear error khi user bắt đầu nhập
  FORM_FIELDS.forEach((field) => {
    document.getElementById(`input${field}`).addEventListener("input", () => {
      clearError(field);
    });
  });

  // Setup modal close on outside click
  setupModalCloseOnOutsideClick();

  console.log("🎯 Event listeners đã được setup");
}
