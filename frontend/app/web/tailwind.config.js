/** @type {import('tailwindcss').Config} */
export default {
  // Để chỉ định vị trí dùng CSS tailwind do cấu trúc src nhiều framework khác nhau (VD: React, Vue,...)
  // **/* là lấy file trong thư mục hiện tại và thư mục con
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    // Để bổ sung giá trị cho các thuộc tính CSS của tailwind (VD: primary: #2563eb sẽ thêm thuộc tính bg, text,... giá trị primary thành bg-primary, text-primary)
    extend: {},
  },
  plugins: [],
  // Aggressive CSS purging - remove unused utilities
  // Tail wind sẽ quét text và kiểm tra text nào giống CSS nó có và tạo trước trong lúc build, để trong runtime lấy ra sử dụng
  // Tailwind không đọc được giá trị thay đổi theo runtime nên sẽ không tạo thuộc tính CSS lúc build như: dữ liệu trả về từ func, dữ liệu trả về từ biến (VD: nối chuỗi để tạo class nhưng <div className={isOpen ? "block" : "hidden"} /> thì đọc được), dữ liệu ngoài vị trí tailwind quét biểu diễn trong thuộc tính conten (VD: API DB, Json, localStorage)
  // safelist để trong giai đoạn build tạo các CSS mà tailwind không đọc được khi build, lúc runtime thì khi xuất hiện các giá trị này sẽ tự động gán vô
  safelist: [
    // Only whitelist styles that are dynamically applied
    "hidden",
    "block",
    "flex",
    "grid",
  ],
};
