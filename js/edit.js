/* =========================================
   EDIT - Xử lý chức năng Edit User
   ========================================= */

/**
 * Xử lý khi click button Edit
 * @param {number} userId - ID của user cần edit
 */
function handleEditClick(userId) {
  console.log("✏️ Edit user #", userId);

  // Lấy thông tin user từ table
  const user = getUserFromTable(userId);

  if (!user) {
    alert("Không tìm thấy user!");
    return;
  }

  // Mở modal ở chế độ edit với dữ liệu user
  openModalForEdit(user);
}

/**
 * Xử lý submit form khi ở chế độ Edit
 * @param {Object} formData - Dữ liệu từ form
 */
async function handleEditSubmit(formData) {
  if (!currentEditingUser) {
    console.error("❌ Không có user đang được edit");
    return;
  }

  console.log("💾 Đang cập nhật user #", currentEditingUser.id);

  // Gọi API để update user
  const updatedUser = await updateUser(currentEditingUser.id, formData);

  if (updatedUser) {
    // Cập nhật user trong table
    updateUserInTable(currentEditingUser.id, {
      ...formData,
      id: currentEditingUser.id,
    });

    // Đóng modal
    closeModal();

    // Thông báo thành công
    alert("Update user successfully!");
  }
}
