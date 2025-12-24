const API_CONFIG = {
  BASE_URL: "https://jsonplaceholder.typicode.com",
  ENDPOINTS: {
    USERS: "/users",
  },
};

const FORM_FIELDS = ["Name", "Username", "Email", "Phone", "Website"];

const VALIDATION_RULES = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^\d{9,15}$/,
  WEBSITE_REGEX:
    /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
};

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

const MODAL_MODES = {
  ADD: "add",
  EDIT: "edit",
};

let currentModalMode = MODAL_MODES.ADD;
let currentEditingUser = null;
