/* =========================================
   UI - Functions render giao diện
   ========================================= */

/**
 * Render danh sách users ra table
 * @param {Array} users - Danh sách users
 */
function renderUsers(users) {
  const tbody = document.getElementById(DOM_IDS.USER_TABLE_BODY);
  const loadingState = document.getElementById(DOM_IDS.LOADING_STATE);
  const table = document.getElementById(DOM_IDS.USER_TABLE);
  const userCount = document.getElementById(DOM_IDS.USER_COUNT);

  // Ẩn loading, hiện table
  loadingState.style.display = "none";
  table.style.display = "table";

  // Cập nhật số lượng user
  updateUserCount(users.length);

  // Clear table trước khi render
  tbody.innerHTML = "";

  // Nếu không có user nào
  if (users.length === 0) {
    tbody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-state">Không có dữ liệu</td>
            </tr>
        `;
    return;
  }

  // Render từng user
  users.forEach((user) => {
    const row = createUserRow(user);
    tbody.appendChild(row);
  });

  console.log(`📊 Đã render ${users.length} users`);
}

/**
 * Tạo một row cho user với action buttons
 * @param {Object} user - Thông tin user
 * @returns {HTMLElement} Table row element
 */
function createUserRow(user) {
  const row = document.createElement("tr");
  row.setAttribute("data-user-id", user.id); // Thêm attribute để dễ tìm row

  row.innerHTML = `
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.username}</td>
        <td>${user.email}</td>
        <td>${user.phone}</td>
        <td>${user.website}</td>
        <td>
            <div class="action-buttons">
                <button class="btn-icon btn-edit" onclick="handleEditClick(${user.id})" title="Sửa">
                    Edit
                </button>
                <button class="btn-icon btn-delete" onclick="handleDeleteClick(${user.id})" title="Xóa">
                    Delete
                </button>
            </div>
        </td>
    `;
  return row;
}

/**
 * Tìm và lấy thông tin user từ table bằng ID
 * @param {number} userId - ID của user
 * @returns {Object|null} Thông tin user
 */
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

/**
 * Cập nhật một row trong table
 * @param {number} userId - ID của user
 * @param {Object} userData - Dữ liệu user mới
 */
function updateUserInTable(userId, userData) {
  const row = document.querySelector(`tr[data-user-id="${userId}"]`);
  if (!row) return;

  const cells = row.querySelectorAll("td");
  cells[1].textContent = userData.name;
  cells[2].textContent = userData.username;
  cells[3].textContent = userData.email;
  cells[4].textContent = userData.phone;
  cells[5].textContent = userData.website;

  // Highlight row vừa update
  row.style.background = "#fff3cd";
  setTimeout(() => {
    row.style.background = "";
  }, 2000);

  console.log(`✏️ Update user #${userId} in the table`);
}

/**
 * Xóa một row khỏi table
 * @param {number} userId - ID của user cần xóa
 */
function removeUserFromTable(userId) {
  const row = document.querySelector(`tr[data-user-id="${userId}"]`);
  if (!row) return;

  // Animation fade out
  row.style.transition = "opacity 0.3s";
  row.style.opacity = "0";

  setTimeout(() => {
    row.remove();

    // Cập nhật user count
    const tbody = document.getElementById(DOM_IDS.USER_TABLE_BODY);
    const currentCount = tbody.querySelectorAll("tr").length;
    updateUserCount(currentCount);

    console.log(`🗑️ Deleted user #${userId} from the table.`);
  }, 300);
}

/**
 * Thêm user mới vào đầu table
 * @param {Object} user - User cần thêm
 */
function addUserToTable(user) {
  const tbody = document.getElementById(DOM_IDS.USER_TABLE_BODY);
  const row = createUserRow(user);

  // Highlight row mới thêm
  row.style.background = "#e8f5e9";
  setTimeout(() => {
    row.style.background = "";
  }, 2000);

  // Thêm vào đầu table
  tbody.insertBefore(row, tbody.firstChild);

  // Cập nhật user count
  const currentCount = tbody.querySelectorAll("tr").length;
  updateUserCount(currentCount);

  console.log("➕ New user added to the table.");
}

/**
 * Cập nhật số lượng users
 * @param {number} count - Số lượng users
 */
function updateUserCount(count) {
  const userCount = document.getElementById(DOM_IDS.USER_COUNT);
  userCount.textContent = `Total users: ${count}`;
}
