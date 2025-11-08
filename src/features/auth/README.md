# 🛍️ Verano E-Commerce Auth Module

This module provides **user authentication** features for the Verano E-Commerce app, including **Login** and **Register** pages built with **Next.js**, **React Hook Form**, and **Zod** for validation.

---

## 📁 Project Structure

features/
├── auth/
│ ├── components/
│ │ ├── Login.tsx
│ │ └── Register.tsx
│ ├── hooks/
│ │ ├── useLogin.ts
│ │ └── useRegister.ts
  └── layout/
    └── AuthNavbar.tsx
│ ├── schemas/
│ │ ├── logInSchema.ts
│ │ └── registerSchema.ts
│ └── index.ts



---

## ⚙️ Features

### 🔐 Login
- Validates user email and password using Zod.
- Toggles password visibility.
- Displays validation and error messages.
- Checks stored cookie for saved user data.
- Redirects user to the dashboard on successful login.

### 📝 Register
- Allows user registration with name, email, and password.
- Validates inputs with Zod schema.
- Stores user credentials in cookies.
- Redirects to login page after successful registration.

---

## 🧠 Technologies Used

- **Next.js 14** – for page routing and rendering  
- **React Hook Form** – for form handling and validation  
- **Zod** – for schema-based form validation  
- **cookies-next** – for saving and reading user data in cookies  
- **shadcn/ui** – for modern UI components  
- **Lucide-react** – for password visibility icons  
- **Sonner** – for toast notifications  

---

