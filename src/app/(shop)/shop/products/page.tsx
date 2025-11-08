import Shop from '@/features/shop/Shop'
import React from 'react'

export const metadata = {
  title: "Shop | Verano E-Commerce",
  description:
    "Browse the latest products at Verano E-Commerce. Discover great deals and add your favorite items to the cart easily.",
};

const ShopPage = () => {
  return (
    <div><Shop/></div>
  )
}

export default ShopPage