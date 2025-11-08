# 🛒 Checkout Page Module

A **Next.js**-based checkout flow that allows users to enter their billing details, review their cart summary, and place an order securely.  
It includes form validation, user authentication via cookies, and feedback toasts for a smooth user experience.

---

## 🚀 Features

- **React Hook Form** for efficient form handling and validation  
- **Cookie-based user authentication** (ensures only logged-in users can checkout)  
- **Real-time cart summary** showing product details, quantity, and total  
- **Client-side routing** using `next/navigation`  
- **UI components** (Buttons, Inputs) powered by the local `@/components/ui` library  
- **Notifications** using the `sonner` toast system  

---

## 📁 Project Structure

📦 features/checkouts
┣ 📜 CheckoutFormUI.tsx → Left side of the checkout page (form for user info & billing)
┣ 📜 CheckoutSummary.tsx → Right side (order summary of cart items)
┣ 📜 useCheckout.ts → Custom hook that handles checkout logic, form submission, cookies, and redirects
┣ 📜 checkoutTypes.ts → TypeScript type definitions for checkout form fields
┗ 📜 CheckOut.tsx → Main Checkout Page that combines both form & summary views

yaml
Copy code

---

## 🧩 Component Breakdown

### 1. **CheckoutFormUI**
Handles all customer inputs — email, billing address, and payment instructions.

**Key features:**
- Uses `react-hook-form` for managing inputs and validation.  
- Submits data through the `useCheckout` hook.  
- Displays a "Place Order" button that triggers form validation and submission.  

**Code Highlights:**
```tsx
const { register, handleSubmit, onSubmit } = useCheckout();

<form onSubmit={handleSubmit(onSubmit)}>
  <Input {...register("email")} type="email" required />
  ...
  <Button type="submit"><LockKeyhole /> Place Order</Button>
</form>
2. CheckoutSummary
Displays the user's order summary, including:

Product name and quantity

Subtotal per product

Total price and shipping details

It uses the useCart() hook to access cart data.

Code Highlights:

tsx
Copy code
const { items, totalPrice } = useCart();

{items.map((item) => (
  <div key={item.product.id}>
    {item.product.title} x {item.quantity} — ${item.product.price * item.quantity}
  </div>
))}
3. useCheckout (Custom Hook)
Handles all logic behind form submission:

Validates if a user is logged in (via cookies)

Verifies that the entered email matches the logged-in user

Saves order data to localStorage

Displays success/error messages via toast

Redirects to /dashboard/products-overview upon successful order placement

Code Highlights:

tsx
Copy code
const userData = getCookie("userData");
if (!userData) router.push("/auth/login");

if (parsedUser.email !== data.email) {
  toast("The email you entered does not match your logged-in account.");
  return;
}

localStorage.setItem("checkoutData", JSON.stringify(data));
toast("Order placed successfully!");
router.push("/dashboard/products-overview");
4. checkoutTypes
Defines a TypeScript type for the checkout form data.

ts
Copy code
export type checkoutTypes = {
  email: string;
  firstName: string;
  lastName: string;
  country: string;
  address: string;
  city: string;
  phone: string;
  notes?: string;
};
5. CheckOut Page
The main page that brings everything together.

Layout:

Left side → <CheckoutFormUI />

Right side → <CheckoutSummary />

Responsive Design:

Stacks vertically on small screens

Displays side-by-side on large screens

Code Highlights:

tsx
Copy code
<section className="flex flex-col lg:flex-row gap-10">
  <CheckoutFormUI />
  <CheckoutSummary />
</section>
