/* =========================================
   API - Functions xử lý API calls
   ========================================= */

/**
 * Lấy danh sách users từ API
 * @returns {Promise<Array>} Danh sách users
 */
async function fetchUsers() {
  try {
    const url = API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.USERS;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const users = await response.json();
    console.log("✅ Fetch users thành công:", users.length, "users");
    return users;
  } catch (error) {
    console.error("❌ Lỗi khi fetch users:", error);
    alert("Không thể tải danh sách users. Vui lòng thử lại!");
    return [];
  }
}

/**
 * Thêm user mới qua API
 * @param {Object} userData - Dữ liệu user cần tạo
 * @returns {Promise<Object|null>} User mới được tạo
 */
async function createUser(userData) {
  try {
    const url = API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.USERS;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const newUser = await response.json();
    console.log("✅ Tạo user thành công:", newUser);
    return newUser;
  } catch (error) {
    console.error("❌ Lỗi khi tạo user:", error);
    alert("Không thể thêm user. Vui lòng thử lại!");
    return null;
  }
}
/**
 * Cập nhật thông tin user
 * @param {number} userId - ID của user cần update
 * @param {Object} userData - Dữ liệu user mới
 * @returns {Promise<Object|null>} User đã được cập nhật
 */
async function updateUser(userId, userData) {
  try {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USERS}/${userId}`;
    const response = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const updatedUser = await response.json();
    console.log("✅ Update user thành công:", updatedUser);
    return updatedUser;
  } catch (error) {
    console.error("❌ Lỗi khi update user:", error);
    alert("Không thể cập nhật user. Vui lòng thử lại!");
    return null;
  }
}

/**
 * Xóa user
 * @param {number} userId - ID của user cần xóa
 * @returns {Promise<boolean>} True nếu xóa thành công
 */
async function deleteUser(userId) {
  try {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USERS}/${userId}`;
    const response = await fetch(url, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    console.log("✅ Xóa user thành công");
    return true;
  } catch (error) {
    console.error("❌ Lỗi khi xóa user:", error);
    alert("Không thể xóa user. Vui lòng thử lại!");
    return false;
  }
}
