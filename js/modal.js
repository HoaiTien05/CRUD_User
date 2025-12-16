/* =========================================
   MODAL - Functions xử lý modal
   ========================================= */

/**
 * Mở modal ở chế độ Add
 */
function openModal() {
  currentModalMode = MODAL_MODES.ADD;
  const modal = document.getElementById(DOM_IDS.MODAL);
  const modalTitle = modal.querySelector(".modal-header h2");
  const submitBtn = modal.querySelector('button[type="submit"]');

  // Cập nhật title và button text
  modalTitle.textContent = "Thêm User Mới";
  submitBtn.textContent = "Submit";

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
  console.log("📂 Modal mở ở chế độ ADD");
}

/**
 * Mở modal ở chế độ Edit
 * @param {Object} user - Thông tin user cần edit
 */
function openModalForEdit(user) {
  currentModalMode = MODAL_MODES.EDIT;
  currentEditingUser = user;

  const modal = document.getElementById(DOM_IDS.MODAL);
  const modalTitle = modal.querySelector(".modal-header h2");
  const submitBtn = modal.querySelector('button[type="submit"]');

  // Cập nhật title và button text
  modalTitle.textContent = `Chỉnh Sửa User: ${user.name}`;
  submitBtn.textContent = "Update";

  // Điền dữ liệu vào form
  document.getElementById("inputName").value = user.name;
  document.getElementById("inputUsername").value = user.username;
  document.getElementById("inputEmail").value = user.email;
  document.getElementById("inputPhone").value = user.phone;
  document.getElementById("inputWebsite").value = user.website;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
  console.log("📂 Modal mở ở chế độ EDIT cho user #", user.id);
}

/**
 * Đóng modal
 */
function closeModal() {
  const modal = document.getElementById(DOM_IDS.MODAL);
  modal.classList.remove("active");
  document.body.style.overflow = "";

  // Reset form và state
  resetForm();
  currentModalMode = MODAL_MODES.ADD;
  currentEditingUser = null;

  console.log("📁 Modal đã đóng");
}

/**
 * Reset form về trạng thái ban đầu
 */
function resetForm() {
  const form = document.getElementById(DOM_IDS.FORM);
  form.reset();
  clearAllErrors();
}

/**
 * Setup event đóng modal khi click outside
 */
function setupModalCloseOnOutsideClick() {
  const modal = document.getElementById(DOM_IDS.MODAL);
  modal.addEventListener("click", (e) => {
    if (e.target.id === DOM_IDS.MODAL) {
      closeModal();
    }
  });
}
