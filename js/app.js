/* =========================================
   APP - File main khởi động ứng dụng
   ========================================= */

/**
 * Khởi tạo ứng dụng
 */
async function initApp() {
  console.log("🚀 Đang khởi động ứng dụng...");

  try {
    // Load users từ API
    const users = await fetchUsers();

    // Render users ra table
    renderUsers(users);

    // Setup event listeners
    setupEventListeners();

    console.log("✅ Ứng dụng đã khởi động thành công!");
  } catch (error) {
    console.error("❌ Lỗi khi khởi động ứng dụng:", error);
  }
}

/**
 * Chạy app khi DOM đã load xong
 */
document.addEventListener("DOMContentLoaded", () => {
  console.log("📄 DOM đã load xong");
  initApp();
});
