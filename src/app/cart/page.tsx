import Cart from "@/features/cart/Cart";

export const metadata = {
  title: "Cart | Verano E-Commerce",
  description:
    "View and manage the items in your shopping cart on Verano E-Commerce. Update quantities, remove products, and proceed to checkout easily.",
};


export default function CartPage(){
    return (
   <Cart/>
    );
}