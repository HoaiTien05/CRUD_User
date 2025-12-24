async function fetchUsers() {
  try {
    const url = API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.USERS;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const users = await response.json();
    return users;
  } catch (error) {
    alert("Không thể tải danh sách users. Vui lòng thử lại!");
    return [];
  }
}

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
    return newUser;
  } catch (error) {
    alert("Không thể thêm user. Vui lòng thử lại!");
    return null;
  }
}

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
    return updatedUser;
  } catch (error) {
    alert("Không thể cập nhật user. Vui lòng thử lại!");
    return null;
  }
}

async function deleteUser(userId) {
  try {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USERS}/${userId}`;
    const response = await fetch(url, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    alert("Không thể xóa user. Vui lòng thử lại!");
    return false;
  }
}
