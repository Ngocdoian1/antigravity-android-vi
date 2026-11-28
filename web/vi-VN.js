(function () {
  "use strict";

  const DICT = {
    "New Chat": "Cuộc trò chuyện mới",
    "New Conversation": "Cuộc trò chuyện mới",
    "History": "Lịch sử",
    "Settings": "Cài đặt",
    "Account": "Tài khoản",
    "Sign in": "Đăng nhập",
    "Sign In": "Đăng nhập",
    "Sign out": "Đăng xuất",
    "Sign Out": "Đăng xuất",
    "Log out": "Đăng xuất",
    "Search": "Tìm kiếm",
    "Search...": "Tìm kiếm...",
    "Cancel": "Hủy",
    "Confirm": "Xác nhận",
    "Save": "Lưu",
    "Delete": "Xóa",
    "Remove": "Gỡ bỏ",
    "Edit": "Chỉnh sửa",
    "Rename": "Đổi tên",
    "Copy": "Sao chép",
    "Copied": "Đã sao chép",
    "Copied!": "Đã sao chép!",
    "Close": "Đóng",
    "Open": "Mở",
    "Done": "Xong",
    "Apply": "Áp dụng",
    "Reset": "Đặt lại",
    "Refresh": "Làm mới",
    "Reload": "Tải lại",
    "Retry": "Thử lại",
    "Continue": "Tiếp tục",
    "Back": "Quay lại",
    "Next": "Tiếp theo",
    "Skip": "Bỏ qua",
    "Submit": "Gửi",
    "Send": "Gửi",
    "Stop": "Dừng",
    "Run": "Chạy",
    "Running": "Đang chạy",
    "Loading...": "Đang tải...",
    "Thinking...": "Đang suy nghĩ...",
    "Thought": "Đã suy nghĩ",
    "Thinking": "Suy nghĩ",
    "Show thinking": "Hiện quá trình suy nghĩ",
    "Hide thinking": "Ẩn quá trình suy nghĩ",
    "Ask anything...": "Hỏi bất cứ điều gì...",
    "Ask anything": "Hỏi bất cứ điều gì",
    "Type a message...": "Nhập tin nhắn...",
    "Send a message...": "Gửi tin nhắn...",
    "Attach file": "Đính kèm tệp",
    "Attach": "Đính kèm",
    "Upload": "Tải lên",
    "Download": "Tải xuống",
    "Export": "Xuất",
    "Clear": "Xóa",
    "Clear chat": "Xóa cuộc trò chuyện",
    "Regenerate": "Tạo lại",
    "Theme": "Giao diện",
    "Appearance": "Hiển thị",
    "Dark": "Tối",
    "Light": "Sáng",
    "System": "Hệ thống",
    "Auto": "Tự động",
    "General": "Chung",
    "Advanced": "Nâng cao",
    "Language": "Ngôn ngữ",
    "Model": "Mô hình",
    "Models": "Các mô hình",
    "Select model": "Chọn mô hình",
    "Workspace": "Không gian làm việc",
    "Workspaces": "Không gian làm việc",
    "Files": "Tệp tin",
    "Folder": "Thư mục",
    "Terminal": "Thiết bị đầu cuối",
    "Logs": "Nhật ký",
    "Notifications": "Thông báo",
    "Permissions": "Quyền hạn",
    "About": "Giới thiệu",
    "Version": "Phiên bản",
    "Help": "Trợ giúp",
    "Feedback": "Phản hồi",
    "Error": "Lỗi",
    "Warning": "Cảnh báo",
    "Success": "Thành công",
    "Connected": "Đã kết nối",
    "Disconnected": "Mất kết nối",
    "Connecting...": "Đang kết nối...",
    "Offline": "Ngoại tuyến",
    "Online": "Trực tuyến",
    "No results found": "Không tìm thấy kết quả",
    "Empty": "Trống",

    // Projects & Agent Settings
    "Projects": "Dự án",
    "Configure agent execution, queued message delivery, and permissions.": "Cấu hình thực thi tác nhân, gửi tin nhắn hàng đợi và quyền hạn.",
    "Execution": "Thực thi",
    "Queued Messages": "Tin nhắn hàng đợi",
    "Configure when follow-up messages are sent.": "Cấu hình thời điểm gửi tin nhắn tiếp theo.",
    "Queue": "Xếp hàng đợi",
    "Send Immediately": "Gửi ngay lập tức",
    "Keyboard shortcuts": "Phím tắt",
    "Global Permissions": "Quyền hạn chung",
    "Security Preset": "Mức bảo mật",
    "Controls the actions the agent can take.": "Kiểm soát các hành động tác nhân có thể thực hiện.",
    "Custom": "Tùy chỉnh",
    "Outside of folders file access policy": "Chính sách truy cập tệp ngoài thư mục",
    "Configures how the agent tries to access files outside of its working folders.": "Cấu hình cách tác nhân truy cập tệp bên ngoài thư mục làm việc.",
    "Always Ask": "Luôn hỏi",
    "Terminal Command Auto Execution": "Tự động chạy lệnh Terminal",
    "Controls whether terminal commands require your approval before running.": "Kiểm soát việc lệnh terminal có cần bạn phê duyệt trước khi chạy hay không.",
    "Proceed In Sandbox": "Chạy trong Sandbox",
    "Enable Sandbox Mode (Preview)": "Bật chế độ Sandbox (Xem trước)"
  };

  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "CODE", "PRE", "TEXTAREA", "NOSCRIPT"]);

  function translateText(text) {
    if (!text) return text;
    const trimmed = text.trim();
    if (!trimmed || !DICT[trimmed]) return text;
    return text.replace(trimmed, DICT[trimmed]);
  }

  function translateNode(node) {
    if (!node) return;
    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (parent && SKIP_TAGS.has(parent.tagName)) return;
      if (parent && parent.isContentEditable) return;
      const next = translateText(node.nodeValue);
      if (next !== node.nodeValue) {
        node.nodeValue = next;
      }
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (SKIP_TAGS.has(node.tagName)) return;

    for (const attr of ["placeholder", "aria-label", "title"]) {
      if (node.hasAttribute && node.hasAttribute(attr)) {
        const val = node.getAttribute(attr);
        const next = translateText(val);
        if (next !== val) node.setAttribute(attr, next);
      }
    }

    for (let child = node.firstChild; child; child = child.nextSibling) {
      translateNode(child);
    }
  }

  function init() {
    if (!document.body) return;
    translateNode(document.body);

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "characterData") {
          translateNode(m.target);
        } else if (m.type === "childList") {
          for (const added of m.addedNodes) {
            translateNode(added);
          }
        } else if (m.type === "attributes") {
          translateNode(m.target);
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["placeholder", "aria-label", "title"]
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
