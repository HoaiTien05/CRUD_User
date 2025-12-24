function isValidEmail(email) {
  return VALIDATION_RULES.EMAIL_REGEX.test(email);
}

function isValidPhone(phone) {
  return VALIDATION_RULES.PHONE_REGEX.test(phone);
}

function isValidWebsite(website) {
  return VALIDATION_RULES.WEBSITE_REGEX.test(website);
}

function showError(fieldId, message) {
  const input = document.getElementById(`input${fieldId}`);
  const formGroup = input.closest(".form-group");
  const errorDiv = document.getElementById(`error${fieldId}`);

  formGroup.classList.add("error");
  errorDiv.textContent = message;
}

function clearError(fieldId) {
  const input = document.getElementById(`input${fieldId}`);
  const formGroup = input.closest(".form-group");
  const errorDiv = document.getElementById(`error${fieldId}`);

  formGroup.classList.remove("error");
  errorDiv.textContent = "";
}

function clearAllErrors() {
  FORM_FIELDS.forEach((field) => clearError(field));
}

function validateForm(formData) {
  let isValid = true;
  clearAllErrors();

  if (!formData.name.trim()) {
    showError("Name", "Name không được để trống");
    isValid = false;
  }

  if (!formData.username.trim()) {
    showError("Username", "Username không được để trống");
    isValid = false;
  }

  if (!formData.email.trim()) {
    showError("Email", "Email không được để trống");
    isValid = false;
  } else if (!isValidEmail(formData.email)) {
    showError("Email", "Email không đúng định dạng");
    isValid = false;
  }

  if (!formData.phone.trim()) {
    showError("Phone", "Phone không được để trống");
    isValid = false;
  } else if (!isValidPhone(formData.phone)) {
    showError("Phone", "Phone phải là số, độ dài 9-15 ký tự");
    isValid = false;
  }

  if (!formData.website.trim()) {
    showError("Website", "Website không được để trống");
    isValid = false;
  } else if (!isValidWebsite(formData.website)) {
    showError("Website", "Website không đúng định dạng URL");
    isValid = false;
  }

  return isValid;
}
