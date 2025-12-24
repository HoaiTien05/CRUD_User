function handleEditClick(userId) {
  const user = getUserFromTable(userId);

  if (!user) {
    alert("Không tìm thấy user!");
    return;
  }

  openModalForEdit(user);
}

async function handleEditSubmit(formData) {
  if (!currentEditingUser) {
    return;
  }

  const updatedUser = await updateUser(currentEditingUser.id, formData);

  if (updatedUser) {
    updateUserInTable(currentEditingUser.id, {
      ...formData,
      id: currentEditingUser.id,
    });

    closeModal();
    alert("Update user successfully!");
  }
}
