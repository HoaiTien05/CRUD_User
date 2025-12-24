async function initApp() {
  try {
    const users = await fetchUsers();
    renderUsers(users);
    setupEventListeners();
  } catch (error) {}
}

document.addEventListener("DOMContentLoaded", () => {
  initApp();
});
