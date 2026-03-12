# PHÂN TÍCH DỰ ÁN QUẢN LÝ CHUNG CƯ DỤC TRẦN

**Ngày phân tích:** 08 tháng 02 năm 2026  
**Người phân tích:** Senior System Analyst  
**Dự án:** Hệ thống Quản lý Chung cư và Thanh toán Hóa đơn  

---

## MỤC LỤC

1. [Tổng quan Dự án](#1-tổng-quan-dự-án)
2. [Phân tích Yêu cầu Người dùng](#2-phân-tích-yêu-cầu-người-dùng)
3. [Phân tích Quy trình Nghiệp vụ](#3-phân-tích-quy-trình-nghiệp-vụ)
4. [Phân tích Dữ liệu và Mô hình](#4-phân-tích-dữ-liệu-và-mô-hình)
5. [Phân tích Rủi ro và Ràng buộc](#5-phân-tích-rủi-ro-và-ràng-buộc)
6. [Đề xuất Giải pháp Kỹ thuật](#6-đề-xuất-giải-pháp-kỹ-thuật)
7. [Kế hoạch Triển khai](#7-kế-hoạch-triển-khai)

---

## 1. TỔNG QUAN DỰ ÁN

### 1.1 Mục đích Dự án
Hệ thống Quản lý Chung cư Dục Trần được thiết kế để tự động hóa việc quản lý hóa đơn, theo dõi thanh toán, quản lý công nợ và quản lý người thuê nhà (tenant) cho các căn hộ dân cư. Hệ thống hỗ trợ cả người thuê nhà và người sở hữu căn hộ với các mức giá linh hoạt và quản lý dịch vụ tiện ích.

### 1.2 Phạm vi Dự án
- **Quản lý Người dùng:** Tạo và quản lý tài khoản cho người thuê/sở hữu căn hộ
- **Quản lý Hóa đơn:** Tự động tạo hóa đơn hàng tháng, theo dõi thanh toán
- **Thanh toán:** Tích hợp thanh toán qua mã QR
- **Quản lý Công nợ:** Theo dõi và xử lý các khoản nợ
- **Báo cáo và Thống kê:** Xuất báo cáo doanh thu và công nợ
- **Khiếu nại:** Xử lý các vấn đề và khiếu nại từ người dùng

### 1.3 Các Bên Liên quan
- **Người thuê nhà (Tenant):** Người sử dụng căn hộ
- **Quản trị viên (Admin):** Nhân viên quản lý tòa nhà
- **Đội ngũ Tài chính:** Theo dõi doanh thu và công nợ
- **Người sở hữu:** Chủ sở hữu căn hộ

---

## 2. PHÂN TÍCH YÊU CẦU NGƯỜI DÙNG

### 2.1 Yêu cầu của Người thuê nhà (Tenant)

#### 2.1.1 Chức năng Cơ bản
- **Xem Hóa đơn:** Truy cập hóa đơn tháng hiện tại và lịch sử
- **Thanh toán:** Tạo yêu cầu thanh toán và nhận mã QR
- **Khiếu nại:** Gửi khiếu nại về lỗi hóa đơn hoặc vấn đề dịch vụ
- **Quản lý Hồ sơ Cá nhân:** Xem và cập nhật thông tin cá nhân

#### 2.1.2 Kỳ vọng Người dùng
- Giao diện đơn giản, dễ sử dụng
- Thông báo kịp thời về hóa đơn và hạn thanh toán
- Quy trình thanh toán nhanh chóng và an toàn
- Hỗ trợ nhiều phương thức thanh toán

### 2.2 Yêu cầu của Quản trị viên (Admin)

#### 2.2.1 Chức năng Quản lý
- **Quản lý Tài khoản Người dùng:** Tạo, cập nhật, xóa tài khoản tenant
- **Quản lý Giá Dịch vụ:** Thiết lập giá điện, nước, phòng, và các dịch vụ khác
- **Tạo và Quản lý Hóa đơn:** Tự động hoặc thủ công tạo hóa đơn
- **Quản lý Công nợ:** Theo dõi và xử lý các khoản nợ
- **Thống kê và Báo cáo:** Xuất báo cáo doanh thu và công nợ

#### 2.2.2 Kỳ vọng Quản trị viên
- Giao diện quản lý toàn diện và hiệu quả
- Tự động hóa các tác vụ lặp lại
- Báo cáo chi tiết và có thể tùy chỉnh
- Bảo mật cao và kiểm soát truy cập

---

## 3. PHÂN TÍCH QUY TRÌNH NGHIỆP VỤ

### 3.1 Quy trình Chính

#### 3.1.1 Quy trình Tạo Tài khoản Tenant
```
1. Admin nhập thông tin hợp đồng của tenant
2. Hệ thống tạo tài khoản với thông tin cơ bản
3. Gửi thông tin đăng nhập cho tenant
4. Tenant đăng nhập và cập nhật thông tin bổ sung
```

#### 3.1.2 Quy trình Tạo Hóa đơn
```
1. Admin nhập giá dịch vụ (điện, nước, phòng, v.v.)
2. Hệ thống thu thập dữ liệu tiêu thụ (điện, nước)
3. Tính toán tổng tiền dựa trên công thức
4. Tạo hóa đơn và gửi thông báo cho tenant
```

#### 3.1.3 Quy trình Thanh toán
```
1. Tenant xem hóa đơn và chuẩn bị thanh toán
2. Tenant chuyển khoản theo thông tin trên hóa đơn
3. Admin ghi nhận thanh toán thủ công vào hệ thống
4. Hệ thống cập nhật trạng thái hóa đơn
```

#### 3.1.4 Quy trình Xử lý Khiếu nại
```
1. Tenant gửi khiếu nại với mô tả và bằng chứng
2. Admin nhận và đánh giá khiếu nại
3. Nếu hợp lệ, điều chỉnh hóa đơn hoặc giải quyết vấn đề
4. Thông báo kết quả cho tenant
```

### 3.2 Quy trình Quản lý Công nợ
```
1. Hệ thống kiểm tra hóa đơn quá hạn
2. Tạo công nợ tự động hoặc thủ công
3. Theo dõi và gửi nhắc nhở
4. Xử lý thanh toán công nợ
```

---

## 4. PHÂN TÍCH DỮ LIỆU VÀ MÔ HÌNH

### 4.1 Các Thực thể Chính

#### 4.1.1 Người dùng (Users)
- **Thuộc tính:** ID, tên đăng nhập, mật khẩu, vai trò, trạng thái
- **Mối quan hệ:** Một người dùng có thể là tenant hoặc admin

#### 4.1.2 Căn hộ (Apartments)
- **Thuộc tính:** ID căn hộ, tòa nhà, tầng, số phòng, loại căn hộ, diện tích
- **Mối quan hệ:** Một căn hộ có thể có nhiều tenant theo thời gian

#### 4.1.3 Người thuê nhà (Tenants)
- **Thuộc tính:** ID, thông tin cá nhân, căn hộ, loại (thuê/mua), ngày hợp đồng
- **Mối quan hệ:** Liên kết với user và apartment

#### 4.1.4 Hóa đơn (Bills)
- **Thuộc tính:** ID, tenant, tháng, tổng tiền, trạng thái, ngày đáo hạn
- **Mối quan hệ:** Thuộc về một tenant, có thể có nhiều chi tiết

#### 4.1.5 Thanh toán (Payments)
- **Thuộc tính:** ID, hóa đơn, số tiền, phương thức, trạng thái
- **Mối quan hệ:** Liên kết với bill và tenant

#### 4.1.6 Công nợ (Debts)
- **Thuộc tính:** ID, tenant, số tiền nợ, ngày đáo hạn, trạng thái
- **Mối quan hệ:** Liên kết với tenant và có thể với bill

### 4.2 Công thức Tính toán

#### 4.2.1 Tiền Điện
```
Tiền điện = Số điện tiêu thụ × Đơn giá điện
```
- Đơn giá có thể là cố định hoặc theo bậc thang

#### 4.2.2 Tiền Nước
```
Tiền nước = Số khối nước × Đơn giá nước
```

#### 4.2.3 Tiền Phòng
```
Tiền phòng = Giá phòng cơ bản × Hệ số (1 nếu thuê, 0 nếu mua)
```

#### 4.2.4 Các Phí Khác
- **Mạng:** Phí cố định hàng tháng
- **Rác:** Phí cố định hàng tháng
- **Gửi xe:** Tùy theo số lượng và loại xe
- **Phí phát sinh:** Có thể thêm một hoặc nhiều phí bổ sung

#### 4.2.5 Tổng Tiền
```
Tổng tiền = Tiền điện + Tiền nước + Tiền phòng + Mạng + Rác + Gửi xe + Phí phát sinh
```

---

## 5. PHÂN TÍCH RỦI RO VÀ RÀNG BUỘC

### 5.1 Rủi ro Kỹ thuật
- **Bảo mật Dữ liệu:** Cần tuân thủ các quy định về bảo vệ dữ liệu cá nhân
- **Khả năng Mở rộng:** Hệ thống cần xử lý được số lượng lớn tenant và giao dịch
- **Tính toán Hóa đơn:** Đảm bảo độ chính xác cao trong các công thức tính toán phức tạp

### 5.2 Rủi ro Nghiệp vụ
- **Độ chính xác của Dữ liệu:** Sai sót trong việc nhập liệu có thể dẫn đến tranh chấp
- **Tuân thủ Pháp luật:** Cần tuân thủ các quy định về quản lý chung cư và thanh toán
- **Thay đổi Yêu cầu:** Yêu cầu có thể thay đổi trong quá trình phát triển

### 5.3 Ràng buộc
- **Ngân sách:** Giới hạn ngân sách cho phát triển và triển khai
- **Thời gian:** Thời hạn hoàn thành dự án
- **Công nghệ:** Sử dụng các công nghệ phù hợp với đội ngũ phát triển
- **Tuân thủ:** Phải tuân thủ các tiêu chuẩn bảo mật và pháp lý

---

## 6. ĐỀ XUẤT GIẢI PHÁP KỸ THUẬT

### 6.1 Kiến trúc Hệ thống
- **Kiến trúc 3 tầng:** Trình bày (Frontend), Logic nghiệp vụ (Backend), Dữ liệu (Database)
- **Công nghệ đề xuất:**
  - **Backend:** C# ASP.NET với Dapper ORM
  - **Frontend:** HTML, CSS, JavaScript thuần (không sử dụng framework)
  - **Database:** SQL Server
  - **Thanh toán:** Thủ công (không tích hợp cổng thanh toán)

### 6.2 Các Module Chính
1. **Quản lý Người dùng:** Xác thực, phân quyền
2. **Quản lý Căn hộ:** Thông tin căn hộ và giá cả
3. **Quản lý Hóa đơn:** Tạo, chỉnh sửa, theo dõi
4. **Quản lý Thanh toán:** Ghi nhận thanh toán thủ công
5. **Báo cáo:** Thống kê và xuất báo cáo
6. **Khiếu nại:** Quản lý và xử lý khiếu nại

### 6.3 Bảo mật
- **Xác thực:** Sử dụng JWT cho API
- **Phân quyền:** Role-based access control (RBAC)
- **Mã hóa:** Mã hóa dữ liệu nhạy cảm
- **Tuân thủ:** Đáp ứng các tiêu chuẩn bảo mật như OWASP

---

## 7. KẾ HOẠCH TRIỂN KHAI

### 7.1 Các Giai đoạn Phát triển
1. **Giai đoạn 1:** Phân tích và Thiết kế (2 tuần)
2. **Giai đoạn 2:** Phát triển Core Features (6 tuần)
3. **Giai đoạn 3:** Tích hợp và Kiểm thử (4 tuần)
4. **Giai đoạn 4:** Triển khai và Đào tạo (2 tuần)

### 7.2 Yêu cầu Tài nguyên
- **Nhân lực:** 1 Senior SA, 2 Backend Dev (.NET), 1 Frontend Dev (JavaScript), 1 QA
- **Công cụ:** Git, Visual Studio, SQL Server Management Studio
- **Môi trường:** Development, Staging, Production

### 7.3 Tiêu chí Thành công
- Hệ thống hoạt động ổn định với 99.9% uptime
- Thời gian phản hồi dưới 2 giây
- Độ chính xác của hóa đơn trên 99%
- Quản lý công nợ hiệu quả

---

## KẾT LUẬN

Dự án Hệ thống Quản lý Chung cư Dục Trần là một giải pháp toàn diện để tự động hóa các quy trình quản lý chung cư. Với việc phân tích chi tiết các yêu cầu, quy trình và rủi ro, dự án có thể được triển khai thành công với các giải pháp kỹ thuật phù hợp.

**Đề xuất Tiếp theo:**
- Tiến hành workshop với các bên liên quan để xác nhận yêu cầu
- Phát triển prototype để demo các chức năng chính
- Bắt đầu phát triển theo giai đoạn với ưu tiên các tính năng cốt lõi

---

**Người phân tích:** Senior System Analyst  
**Ngày:** 08/02/2026  
**Phiên bản:** 1.1 (Đã cập nhật công nghệ)  

---

**Phụ lục: Tài liệu Tham khảo**
- Tài liệu yêu cầu gốc: "Luồng dự án đức trần .txt"
- Các tiêu chuẩn ngành: OWASP, GDPR
- Công nghệ đề xuất: C# ASP.NET, Dapper, JavaScript thuần, SQL Server