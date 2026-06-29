import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // @ đại diện cho đường dẫn tuyệt đối ./src tránh phải thoát thư mục hiện tại để ra src bằng ../../
      "@": path.resolve(__dirname, "./src"),
    },
    // Để lệnh import không cần thêm đuôi
    extensions: [".js", ".jsx", ".json"],
  },
  server: {
    // Đặt lại port cho vide và mở lập tức khi dùng npm run dev
    port: 3000,
    open: true,
  },
  css: {
    // Giúp giúp DevTools (F12) biết: CSS này đến từ file và dòng nào dễ debug, ngay gốc phải trên của phần style có lúc thấy có lúc không, nếu không có hiện <style>
    devSourcemap: false,
  },
  build: {
    // Dự án mặc định sau khi build dùng tên "dist" đổi thành tên "build"
    outDir: "build",
    // Chỉ ra tệp và dòng bị lỗi trong file trước khi build, nếu không chỉ hiện thị tệp và dòng sau khi đã build, để giảm kích thước file
    sourcemap: false,
    // Tương tự lazy load chỉ tải CSS cần dùng, thay vì gộp tất cả CSS vào cùng 1 file style.css và load tất cả
    cssCodeSplit: true,
    // Tránh load trước các tệp js sau khi build (các tệp js được chuyển từ jsx trước khi build)
    modulePreload: false,
    // Tệp ảnh nếu kích thước nhỏ hơn 8KB (8192) sẽ chèn mã hóa và chèn trực tiếp vào JS sau khi build, thay vì để thành tệp riêng khi request sẽ phải request thêm tệp ảnh, dùng khi web có nhiều icon nhỏ, thường để giá trị mặc định 4 hoặc 8KB không đụng tới
    assetsInlineLimit: 8192,
    // Để hạn chế kích thước mỗi tệp js sau khi build từ jsx (1 chunk) tránh nếu quá lớn sẽ load chậm, mặc định 500, khi được cảnh báo thì các module thêm lazy load vào để đưa ra thành tệp riêng thay vì gộp thành 1 tệp, dùng rollup-plugin-visualizer để kiểm tra tệp js bị gộp hiện tại được gộp từ các jsx nào gây vượt quá kích thước cảnh bảo để thêm lazy load
    chunkSizeWarningLimit: 600,
    // Nén file (xóa dữ liệu không cần thiết). VD: khoảng trắng, comment,... Mặc định hiện "esbuild" do nhanh. Tại sao dùng terser ???
    minify: "terser",
    terserOptions: {
      compress: {
        // Xóa các lệnh console (VD: console.log thường dùng kiểm tra bug)
        drop_console: true,
        // Xóa các lệnh debugger (để dừng chươn trình cho việc kiểm tra bug)
        drop_debugger: true,
        // Xóa các lệnh pure (chỉ tính và trả kết quả; không thay đổi dữ liệu ngoài (VD: lệnh console.log hiện trong F12), không tương tác file, không gọi API, không sửa biến global). Ở đây vẫn xóa console.log vì nó không có tác dụng trong production. drop_console đã có rồi nên 3 lệnh console này là thừa, pure là hàm do lập trình viên khai báo
        pure_funcs: ["pure", "console.log", "console.info", "console.debug"],
      },
    },
    rollupOptions: {
      output: {
        // id là đường dẫn đầy đủ từng file khi rollup (duyệt từng file để gộp - bundle file)
        // Nếu để tự nhiên vẫn sẽ tự động rollup nhưng cần kiểm soát tránh tải 1 lần quá nặng kết hợp thông báo của chunkSizeWarningLimit và rollup-plugin-visualizer để tách chunk
        // Nên chia theo hệ sinh thái (các cụm thư viện thường được dùng cùng nhau cho 1 chức năng như: react, data/API, Form, UI component, animation, markdown, date/time, chart, editor)
        // Nếu không tự chia chunk thì thường toàn bộ thư viện nằm trong vendor.js khi 1 thư viện nhỏ thay đổi sẽ phải tải lại toàn bộ bundle gói tất cả thư viện
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (
              // Lệnh này kiểm tra đường dẫn có chuỗi tương tứng không (VD: react-router) thì gộp tệp vào chung 1 chunk (VD: vendor-react.js)
              id.includes("react/") ||
              id.includes("react-dom") ||
              id.includes("react-router") ||
              id.includes("@remix-run") ||
              id.includes("scheduler")
            ) {
              return "vendor-react";
            }

            if (id.includes("framer-motion")) {
              return "vendor-animation";
            }

            if (id.includes("react-icons")) {
              return "vendor-icons";
            }

            if (
              id.includes("@tanstack") ||
              id.includes("axios") ||
              id.includes("query-string") ||
              id.includes("decode-uri-component") ||
              id.includes("split-on-first") ||
              id.includes("filter-obj")
            ) {
              return "vendor-data";
            }

            if (
              id.includes("dayjs") ||
              id.includes("react-helmet-async") ||
              id.includes("react-markdown") ||
              id.includes("unified") ||
              id.includes("remark-") ||
              id.includes("rehype-") ||
              id.includes("vfile") ||
              id.includes("unist-") ||
              id.includes("mdast-") ||
              id.includes("micromark") ||
              id.includes("parse5") ||
              id.includes("trough") ||
              id.includes("bail") ||
              id.includes("is-plain-obj") ||
              id.includes("property-information") ||
              id.includes("space-separated-tokens") ||
              id.includes("comma-separated-tokens") ||
              id.includes("web-namespaces") ||
              id.includes("html-void-elements") ||
              id.includes("zwitch") ||
              id.includes("longest-streak") ||
              id.includes("markdown-table") ||
              id.includes("decode-named-character") ||
              id.includes("character-entities")
            ) {
              return "vendor-utils";
            }

            return "vendor-others";
          }
        },
        // Tên file js chính
        chunkFileNames: "assets/[name]-[hash].js",
        // Tên các chunk
        entryFileNames: "assets/[name]-[hash].js",
        // Tên ảnh, CSS ,font
        assetFileNames: "assets/[name]-[hash][extname]",
      },
    },
  },
});
// Lazy load dùng khi import 1 trang nặng nhưng chưa dùng tới. Kiểm tra thông qua kích thước trang sau khi build hoặc trang có các thư viện (react-markdown, chart, monaco-editor - người dùng sửa code, pdfjs - hiển thị pdf trên trình duyệt), các lazyload cũng được tự động build ra chunk riêng
