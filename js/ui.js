function renderUsers(users) {
  const tbody = document.getElementById(DOM_IDS.USER_TABLE_BODY);
  const loadingState = document.getElementById(DOM_IDS.LOADING_STATE);
  const table = document.getElementById(DOM_IDS.USER_TABLE);

  loadingState.style.display = "none";
  table.style.display = "table";

  updateUserCount(users.length);
  tbody.innerHTML = "";

  if (users.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="empty-state">Không có dữ liệu</td>
      </tr>
    `;
    return;
  }

  users.forEach((user) => {
    const row = createUserRow(user);
    tbody.appendChild(row);
  });
}

function createUserRow(user) {
  const row = document.createElement("tr");
  row.setAttribute("data-user-id", user.id);

  row.innerHTML = `
    <td>${user.id}</td>
    <td>${user.name}</td>
    <td>${user.username}</td>
    <td>${user.email}</td>
    <td>${user.phone}</td>
    <td>${user.website}</td>
    <td>
      <div class="action-buttons">
        <button class="btn-icon btn-edit" onclick="handleEditClick(${user.id})">
          Edit
        </button>
        <button class="btn-icon btn-delete" onclick="handleDeleteClick(${user.id})">
          Delete
        </button>
      </div>
    </td>
  `;
  return row;
}

function getUserFromTable(userId) {
  const row = document.querySelector(`tr[data-user-id="${userId}"]`);
  if (!row) return null;

  const cells = row.querySelectorAll("td");
  return {
    id: parseInt(cells[0].textContent),
    name: cells[1].textContent,
    username: cells[2].textContent,
    email: cells[3].textContent,
    phone: cells[4].textContent,
    website: cells[5].textContent,
  };
}

function updateUserInTable(userId, userData) {
  const row = document.querySelector(`tr[data-user-id="${userId}"]`);
  if (!row) return;

  const cells = row.querySelectorAll("td");
  cells[1].textContent = userData.name;
  cells[2].textContent = userData.username;
  cells[3].textContent = userData.email;
  cells[4].textContent = userData.phone;
  cells[5].textContent = userData.website;

  row.style.background = "#fff3cd";
  setTimeout(() => {
    row.style.background = "";
  }, 2000);
}

function removeUserFromTable(userId) {
  const row = document.querySelector(`tr[data-user-id="${userId}"]`);
  if (!row) return;

  row.style.transition = "opacity 0.3s";
  row.style.opacity = "0";

  setTimeout(() => {
    row.remove();
    const tbody = document.getElementById(DOM_IDS.USER_TABLE_BODY);
    const currentCount = tbody.querySelectorAll("tr").length;
    updateUserCount(currentCount);
  }, 300);
}

function addUserToTable(user) {
  const tbody = document.getElementById(DOM_IDS.USER_TABLE_BODY);
  const row = createUserRow(user);

  row.style.background = "#e8f5e9";
  setTimeout(() => {
    row.style.background = "";
  }, 2000);

  tbody.insertBefore(row, tbody.firstChild);

  const currentCount = tbody.querySelectorAll("tr").length;
  updateUserCount(currentCount);
}

function updateUserCount(count) {
  const userCount = document.getElementById(DOM_IDS.USER_COUNT);
  userCount.textContent = `Total users: ${count}`;
}
