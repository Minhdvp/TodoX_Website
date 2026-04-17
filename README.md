# Task Management App

**Ứng dụng Quản lý Nhiệm vụ Full-Stack**  
Ứng dụng quản lý công việc (todo/tasks) với backend RESTful API và frontend hiện đại.

---

## Cấu trúc chính

Dự án gồm **2 phần** tách biệt:

- **Backend**: Express + MongoDB/Mongoose
- **Frontend**: React + Vite + Tailwind CSS

---

## Các module quan trọng

### Backend
- `config/db.js` – Kết nối MongoDB
- `routes/tasksRouter.js` – Định nghĩa các route task
- `controllers/tasksControllers.js` – Logic xử lý request
- `models/Task.js` – Mongoose model cho Task

### Frontend
- `pages/HomePage.jsx` – Trang chính
- `components/TaskCard.jsx`
- `components/AddTask.jsx`
- `components/TaskList.jsx`
- `components/DateTimeFilter.jsx`
- `components/StartsAndFilters.jsx`
- `components/TaskListPagination.jsx`
- `lib/axios.js` – Cấu hình Axios (interceptors, baseURL…)

---

## Scripts có sẵn

### Root (monorepo)
- `build` – Build toàn bộ dự án
- `start` – Chạy production (backend + frontend)

### Frontend
- `dev` – Chạy development server (Vite)
- `build` – Build frontend
- `lint` – Kiểm tra lint code
- `preview` – Preview build production

### Backend
- `dev` – Chạy backend ở chế độ development
- `start` – Chạy backend production

---
