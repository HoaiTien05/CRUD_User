/* =========================================
   VALIDATION - Functions validate form
   ========================================= */

/**
 * Check valid email format
 */
function isValidEmail(email) {
  return VALIDATION_RULES.EMAIL_REGEX.test(email);
}

/**
 * Check valid phone format
 */
function isValidPhone(phone) {
  return VALIDATION_RULES.PHONE_REGEX.test(phone);
}

/**
 * Check valid website format
 */
function isValidWebsite(website) {
  return VALIDATION_RULES.WEBSITE_REGEX.test(website);
}

/**
 * Display error field
 */
function showError(fieldId, message) {
  const input = document.getElementById(`input${fieldId}`);
  const formGroup = input.closest(".form-group");
  const errorDiv = document.getElementById(`error${fieldId}`);

  formGroup.classList.add("error");
  errorDiv.textContent = message;
}

/**
 * Xóa lỗi của một field
 */
function clearError(fieldId) {
  const input = document.getElementById(`input${fieldId}`);
  const formGroup = input.closest(".form-group");
  const errorDiv = document.getElementById(`error${fieldId}`);

  formGroup.classList.remove("error");
  errorDiv.textContent = "";
}

/**
 * Xóa tất cả errors
 */
function clearAllErrors() {
  FORM_FIELDS.forEach((field) => clearError(field));
}

/**
 * Validate toàn bộ form
 * @param {Object} formData
 * @returns {boolean}
 */
function validateForm(formData) {
  let isValid = true;
  clearAllErrors();

  // Validate Name
  if (!formData.name.trim()) {
    showError("Name", "Name không được để trống");
    isValid = false;
  }

  // Validate Username
  if (!formData.username.trim()) {
    showError("Username", "Username không được để trống");
    isValid = false;
  }

  // Validate Email
  if (!formData.email.trim()) {
    showError("Email", "Email không được để trống");
    isValid = false;
  } else if (!isValidEmail(formData.email)) {
    showError("Email", "Email không đúng định dạng");
    isValid = false;
  }

  // Validate Phone
  if (!formData.phone.trim()) {
    showError("Phone", "Phone không được để trống");
    isValid = false;
  } else if (!isValidPhone(formData.phone)) {
    showError("Phone", "Phone phải là số, độ dài 9-15 ký tự");
    isValid = false;
  }

  // Validate Website
  if (!formData.website.trim()) {
    showError("Website", "Website không được để trống");
    isValid = false;
  } else if (!isValidWebsite(formData.website)) {
    showError("Website", "Website không đúng định dạng URL");
    isValid = false;
  }

  return isValid;
}
