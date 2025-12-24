function showConfirmDialog(message, onConfirm) {
  const dialog = document.getElementById(DOM_IDS.CONFIRM_DIALOG);
  const messageEl = document.getElementById("confirmMessage");

  messageEl.innerHTML = message;
  dialog.classList.add("active");
  document.body.style.overflow = "hidden";

  const btnConfirm = document.getElementById(DOM_IDS.BTN_CONFIRM);
  const newBtnConfirm = btnConfirm.cloneNode(true);
  btnConfirm.parentNode.replaceChild(newBtnConfirm, btnConfirm);

  newBtnConfirm.addEventListener("click", () => {
    onConfirm();
    hideConfirmDialog();
  });
}

function hideConfirmDialog() {
  const dialog = document.getElementById(DOM_IDS.CONFIRM_DIALOG);
  dialog.classList.remove("active");
  document.body.style.overflow = "";
}

function handleDeleteClick(userId) {
  const user = getUserFromTable(userId);

  if (!user) {
    alert("Không tìm thấy user!");
    return;
  }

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

async function performDelete(userId) {
  const success = await deleteUser(userId);

  if (success) {
    removeUserFromTable(userId);
    alert("Remove user successfully!");
  }
}

function setupConfirmDialogEvents() {
  document
    .getElementById(DOM_IDS.BTN_CANCEL_CONFIRM)
    .addEventListener("click", hideConfirmDialog);

  document
    .getElementById(DOM_IDS.CONFIRM_DIALOG)
    .addEventListener("click", (e) => {
      if (e.target.id === DOM_IDS.CONFIRM_DIALOG) {
        hideConfirmDialog();
      }
    });
}
