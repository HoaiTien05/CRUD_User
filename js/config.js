/* =========================================
   CONFIG - Cấu hình ứng dụng
   ========================================= */

// API Configuration
const API_CONFIG = {
  BASE_URL: "https://jsonplaceholder.typicode.com",
  ENDPOINTS: {
    USERS: "/users",
  },
};

// Form Field Names
const FORM_FIELDS = ["Name", "Username", "Email", "Phone", "Website"];

// Validation Rules
const VALIDATION_RULES = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^\d{9,15}$/,
  WEBSITE_REGEX:
    /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
};

// DOM Element IDs
const DOM_IDS = {
  USER_TABLE: "userTable",
  USER_TABLE_BODY: "userTableBody",
  LOADING_STATE: "loadingState",
  USER_COUNT: "userCount",
  MODAL: "modalAddUser",
  FORM: "formAddUser",
  BTN_ADD: "btnAddUser",
  BTN_CANCEL: "btnCancel",
  CONFIRM_DIALOG: "confirmDialog",
  BTN_CONFIRM: "btnConfirm",
  BTN_CANCEL_CONFIRM: "btnCancelConfirm",
};

// Modal Modes
const MODAL_MODES = {
  ADD: "add",
  EDIT: "edit",
};

// Global State - Lưu trạng thái hiện tại của modal
let currentModalMode = MODAL_MODES.ADD;
let currentEditingUser = null;
