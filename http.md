========================================
BASE URL
========================================
http://localhost:3000/api

* LƯU Ý TRƯỚC KHI TEST TRÊN POSTMAN:
1. Chạy API Login trước để lấy chuỗi "token".
2. Ở các API khác (Contacts, Groups...), vào tab "Authorization" trong Postman.
3. Chọn Type là "Bearer Token" và dán token vừa lấy được vào.

========================================
1. AUTH (Đăng ký & Đăng nhập)
========================================

# Đăng ký tài khoản
POST http://localhost:3000/api/auth/register
Body (JSON):
{
  "username": "userA",
  "email": "usera@fpt.edu.vn",
  "password": "123"
}

# Đăng nhập
POST http://localhost:3000/api/auth/login
Body (JSON):
{
  "username": "userA",
  "password": "123"
}

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZDQ3NjFlNGIwZjA3MzhjNGNlZGRkZiIsImlhdCI6MTc3NTUzMTU3MCwiZXhwIjoxNzc1NjE3OTcwfQ.JcSKBKx9gVjEnk-4hH9IzHX6fvExF4DOsLNnk0p889U


========================================
2. GROUPS - CRUD
========================================

# Lấy danh sách nhóm của tôi
GET http://localhost:3000/api/groups

# Tạo nhóm mới
POST http://localhost:3000/api/groups
Body (JSON):
{
  "name": "Bạn bè",
  "description": "Những người bạn thân thiết"
}

# Sửa nhóm
PUT http://localhost:3000/api/groups/{id_cua_group}
Body (JSON):
{
  "name": "Bạn bè cấp 3"
}

# Xóa nhóm
DELETE http://localhost:3000/api/groups/{id_cua_group}


========================================
3. CONTACTS - CRUD (generic)
========================================

# Lấy tất cả contact của tôi (có tự động populate thông tin Group)
GET http://localhost:3000/api/contacts

# Lấy 1 contact theo ID
GET http://localhost:3000/api/contacts/{id_cua_contact}

# Tạo contact
POST http://localhost:3000/api/contacts
Body (JSON):
{
  "fullName": "Nguyễn Văn A",
  "phone": "0999999999",
  "email": "nva@gmail.com",
  "city": "Hà Nội",
  "company": "FPT",
  "group": "{id_cua_group_ban_be}",
  "isFavorite": true,
  "interactionCount": 5
}

# Cập nhật contact
PUT http://localhost:3000/api/contacts/{id_cua_contact}
Body (JSON):
{
  "city": "Đà Nẵng",
  "interactionCount": 6
}

# Xóa contact
DELETE http://localhost:3000/api/contacts/{id_cua_contact}


========================================
4. NHÓM FILTER / SEARCH / SORT (Dùng query params)
========================================

# Lấy tất cả liên hệ của user A (Đã tự động lấy theo token đăng nhập)
GET http://localhost:3000/api/contacts

# Lấy liên hệ theo nhóm (Dùng ID của Group)
GET http://localhost:3000/api/contacts?group={id_cua_group}

# Tìm theo tên (Ví dụ: tên có chữ Nguyễn)
GET http://localhost:3000/api/contacts?keyword=Nguyễn

# Lấy liên hệ yêu thích
GET http://localhost:3000/api/contacts?isFavorite=true

# Sắp xếp theo tên tăng dần
GET http://localhost:3000/api/contacts?sort=fullName

# Sắp xếp theo tên giảm dần
GET http://localhost:3000/api/contacts?sort=-fullName

# Lấy theo công ty FPT
GET http://localhost:3000/api/contacts?company=FPT

# Lọc kết hợp: Ở Hà Nội VÀ thuộc nhóm công việc
GET http://localhost:3000/api/contacts?city=Hà Nội&group={id_cua_group_cong_viec}


========================================
5. NHÓM AGGREGATION (Thống kê phức tạp)
========================================

# 1. Thống kê số liên hệ theo thành phố
GET http://localhost:3000/api/contacts/stats/city

# 2. Top 3 group có nhiều liên hệ nhất
GET http://localhost:3000/api/contacts/stats/top-group

# 3. Tìm số điện thoại bị trùng
GET http://localhost:3000/api/contacts/stats/duplicate-phone

# 4. Liên hệ chưa từng tương tác (interactionCount = 0)
GET http://localhost:3000/api/contacts/stats/no-interaction

# 5. Trung bình số lần tương tác
GET http://localhost:3000/api/contacts/stats/avg-interaction

# 6. Thống kê số liên hệ được tạo theo tháng
GET http://localhost:3000/api/contacts/stats/by-month