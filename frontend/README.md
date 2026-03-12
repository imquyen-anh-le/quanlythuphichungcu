# Hệ Thống Quản Lý Chung Cư Đức Trần - Frontend

## 📋 Mô Tả

Hệ thống Frontend cho ứng dụng quản lý chung cư Đức Trần được xây dựng với **Vanilla JavaScript**, **HTML5**, và **CSS3**. Hệ thống cung cấp giao diện cho cả **Cư Dân** và **Quản Trị Viên** với đầy đủ các tính năng quản lý hóa đơn, thanh toán, và báo cáo.

## 🚀 Tính Năng

### 👤 Dành cho Cư Dân
- ✅ Xem tổng quan tài khoản
- 💰 Xem danh sách hóa đơn và chi tiết
- 💳 Gửi yêu cầu thanh toán
- 📝 Tạo và theo dõi khiếu nại
- 👨‍💼 Quản lý thông tin cá nhân

### 👨‍💼 Dành cho Quản Trị Viên
- 📊 Dashboard tổng quan hệ thống
- 👥 Quản lý cư dân
- 🏢 Quản lý căn hộ
- 💰 Tạo và quản lý hóa đơn
- 💳 Xác nhận thanh toán
- 💵 Cấu hình giá dịch vụ
- 📈 Xem báo cáo doanh thu và công nợ

## 📁 Cấu Trúc Thư Mục

```
frontend/
├── index.html              # Trang chủ
├── login.html              # Trang đăng nhập
├── css/
│   ├── global.css          # CSS toàn cục với animations
│   ├── home.css            # CSS cho trang chủ
│   ├── login.css           # CSS cho trang đăng nhập
│   ├── tenant.css          # CSS cho giao diện cư dân
│   └── admin.css           # CSS cho giao diện admin
├── js/
│   ├── auth.js             # Xử lý authentication
│   ├── api.js              # API service
│   └── utils.js            # Hàm tiện ích
├── tenant/                 # Thư mục giao diện cư dân
│   ├── dashboard.html      # Tổng quan cư dân
│   ├── bills.html          # Quản lý hóa đơn
│   ├── payments.html       # Thanh toán
│   ├── complaints.html     # Khiếu nại
│   └── profile.html        # Thông tin cá nhân
├── admin/                  # Thư mục giao diện admin
│   ├── dashboard.html      # Tổng quan admin
│   ├── tenants.html        # Quản lý cư dân
│   ├── apartments.html     # Quản lý căn hộ
│   ├── bills.html          # Quản lý hóa đơn
│   ├── payments.html       # Quản lý thanh toán
│   ├── pricing.html        # Cấu hình giá
│   └── reports.html        # Báo cáo
└── assets/                 # Thư mục tài nguyên (images, icons)
```

## 🎨 Thiết Kế UI/UX

### Colors
- **Primary:** #1976D2 (Blue)
- **Success:** #4CAF50 (Green)
- **Warning:** #FF9800 (Orange)
- **Error:** #F44336 (Red)
- **Info:** #03A9F4 (Light Blue)

### Animations & Effects
- ✨ Smooth transitions (300ms ease-in-out)
- 🎭 Fade in/out animations
- 📱 Hover effects trên buttons và cards
- 🔄 Loading spinners
- 🎯 Ripple effects khi click
- 📊 Scroll animations

### Responsive Design
- 📱 Mobile-first approach
- 🖥️ Breakpoints: 320px, 768px, 1024px, 1440px
- 🍔 Hamburger menu cho mobile
- 📐 Flexible grid system

## 🔐 Authentication

### Demo Accounts

**Admin:**
- Username: `admin`
- Password: `admin123`

**Tenant:**
- Username: `tenant`
- Password: `tenant123`

## 🛠️ Cài Đặt và Chạy

### Yêu Cầu
- Web browser hiện đại (Chrome, Firefox, Safari, Edge)
- Live Server hoặc web server đơn giản

### Cách 1: Sử dụng VS Code Live Server

1. Cài đặt extension "Live Server" trong VS Code
2. Click chuột phải vào file `index.html`
3. Chọn "Open with Live Server"

### Cách 2: Sử dụng Python HTTP Server

```bash
# Navigate to frontend folder
cd frontend

# Python 3
python -m http.server 8000

# Truy cập: http://localhost:8000
```

### Cách 3: Sử dụng Node.js http-server

```bash
# Install http-server globally
npm install -g http-server

# Navigate to frontend folder
cd frontend

# Start server
http-server -p 8000

# Truy cập: http://localhost:8000
```

## 📚 Hướng Dẫn Sử Dụng

### Đăng Nhập

1. Truy cập trang chủ: `http://localhost:8000`
2. Click "Đăng Nhập"
3. Nhập thông tin tài khoản (xem Demo Accounts)
4. Hệ thống tự động chuyển hướng theo role

### Cư Dân

**Xem Hóa Đơn:**
1. Vào menu "Hóa Đơn"
2. Sử dụng bộ lọc để tìm kiếm
3. Click "Xem chi tiết" để xem thông tin đầy đủ

**Thanh Toán:**
1. Vào menu "Thanh Toán"
2. Chọn hóa đơn cần thanh toán
3. Nhập số tiền và phương thức
4. Tải lên chứng từ (nếu có)
5. Gửi yêu cầu

**Khiếu Nại:**
1. Vào menu "Khiếu Nại"
2. Click "Tạo Khiếu Nại Mới"
3. Điền thông tin
4. Gửi khiếu nại

### Quản Trị Viên

**Quản Lý Cư Dân:**
1. Vào menu "Cư Dân"
2. Click "Thêm Cư Dân" để thêm mới
3. Sử dụng nút Edit/Delete để chỉnh sửa
4. Export Excel để xuất dữ liệu

**Tạo Hóa Đơn:**
1. Vào Dashboard
2. Click "Tạo Hóa Đơn Tháng Này"
3. Xác nhận để tạo hóa đơn tự động

**Xem Báo Cáo:**
1. Vào menu "Báo Cáo"
2. Chọn loại báo cáo
3. Chọn khoảng thời gian
4. Xem hoặc xuất báo cáo

## 🔌 Kết Nối Backend

Để kết nối với backend API:

1. Mở file `js/api.js`
2. Thay đổi `BASE_URL`:
   ```javascript
   this.BASE_URL = 'http://your-api-url.com/api';
   ```
3. Xóa hoặc comment phần `mockData` (demo data)

## 🎯 Best Practices

### Security
- ✅ Placeholder cho sensitive data (<API_KEY>, <SECRET>)
- ✅ JWT token authentication
- ✅ Input validation & sanitization
- ✅ HTTPS/TLS recommendation
- ✅ No hardcoded credentials

### Code Quality
- ✅ Clean code principles
- ✅ Consistent naming conventions
- ✅ Modular structure
- ✅ Comments và documentation
- ✅ Error handling

### Performance
- ✅ Optimized animations
- ✅ Lazy loading
- ✅ Minimal DOM manipulation
- ✅ Debounced search/filter
- ✅ Caching strategies

## 📱 Browser Support

- ✅ Chrome (latest 2 versions)
- ✅ Firefox (latest 2 versions)
- ✅ Safari (latest 2 versions)
- ✅ Edge (latest 2 versions)

## 🐛 Known Issues

- File upload chỉ là demo (chưa kết nối backend)
- Export Excel sử dụng CSV format
- Mock data cho development

## 🚧 Future Enhancements

- [ ] Real-time notifications với WebSocket
- [ ] Mobile app (React Native)
- [ ] Advanced filtering & sorting
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Offline mode với Service Worker

## 📞 Support

Nếu có vấn đề hoặc câu hỏi, vui lòng liên hệ:
- Email: support@ductran.com
- Phone: 1900-xxxx

## 📄 License

© 2026 Hệ Thống Quản Lý Chung Cư Đức Trần. All rights reserved.

---

**Developed with ❤️ by NTQ Solution JSC**
