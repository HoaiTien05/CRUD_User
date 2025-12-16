/* =========================================
   DELETE - Xử lý chức năng Delete User
   ========================================= */

/**
 * Hiển thị confirm dialog
 * @param {string} message - Nội dung message
 * @param {Function} onConfirm - Callback khi confirm
 */
function showConfirmDialog(message, onConfirm) {
  const dialog = document.getElementById(DOM_IDS.CONFIRM_DIALOG);
  const messageEl = document.getElementById("confirmMessage");

  messageEl.innerHTML = message;
  dialog.classList.add("active");
  document.body.style.overflow = "hidden";

  // Xóa event listeners cũ
  const btnConfirm = document.getElementById(DOM_IDS.BTN_CONFIRM);
  const newBtnConfirm = btnConfirm.cloneNode(true);
  btnConfirm.parentNode.replaceChild(newBtnConfirm, btnConfirm);

  // Thêm event listener mới
  newBtnConfirm.addEventListener("click", () => {
    onConfirm();
    hideConfirmDialog();
  });
}

/**
 * Ẩn confirm dialog
 */
function hideConfirmDialog() {
  const dialog = document.getElementById(DOM_IDS.CONFIRM_DIALOG);
  dialog.classList.remove("active");
  document.body.style.overflow = "";
}

/**
 * Xử lý khi click button Delete
 * @param {number} userId - ID của user cần xóa
 */
function handleDeleteClick(userId) {
  console.log("🗑️ Yêu cầu xóa user #", userId);

  // Lấy thông tin user
  const user = getUserFromTable(userId);

  if (!user) {
    alert("Không tìm thấy user!");
    return;
  }

  // Hiển thị confirm dialog
  const message = `
        Are you sure you want to delete this user?<br><br>
        <strong>ID:</strong> ${user.id}<br>
        <strong>Name:</strong> ${user.name}<br>
        <strong>Email:</strong> ${user.email}
    `;

  showConfirmDialog(message, async () => {
    await performDelete(userId);
  });
}

/**
 * Thực hiện xóa user
 * @param {number} userId - ID của user cần xóa
 */
async function performDelete(userId) {
  console.log("🗑️ Đang xóa user #", userId);

  // Gọi API để xóa user
  const success = await deleteUser(userId);

  if (success) {
    // Xóa user khỏi table
    removeUserFromTable(userId);

    // Thông báo thành công
    alert("Remove user successfully!");
  }
}

/**
 * Setup event listeners cho confirm dialog
 */
function setupConfirmDialogEvents() {
  // Button Cancel
  document
    .getElementById(DOM_IDS.BTN_CANCEL_CONFIRM)
    .addEventListener("click", hideConfirmDialog);

  // Click outside to close
  document
    .getElementById(DOM_IDS.CONFIRM_DIALOG)
    .addEventListener("click", (e) => {
      if (e.target.id === DOM_IDS.CONFIRM_DIALOG) {
        hideConfirmDialog();
      }
    });
}
