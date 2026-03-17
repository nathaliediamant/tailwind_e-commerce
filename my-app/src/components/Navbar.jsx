const Navbar = () => {
  return (
    <nav className="bg-black text-white flex justify-between py-4 px-16 gap-10 ">
      <div className="flex items-center space-x-4">
        <span className="text-xl font-bold">ShopEase</span>
        <span className="text-sm font-lg hover:underline cursor-pointer">Shop</span>
        <span className="text-sm font-lg hover:underline cursor-pointer">Best Sellers</span>
        <span className="text-sm font-lg hover:underline cursor-pointer">Deals</span>
      </div>
      <div className="md:flex items-center space-x-4 hidden">
        <div className="flex gap-1 items-center justify-center ">  
          <img src="/assets/cart-icon.jpg" alt="cart" className="w-6 h-6" />
          <span className="text-sm font-lg hover:underline cursor-pointer">Cart</span>
        </div>
        <span className="text-sm font-lg hover:underline cursor-pointer">Help</span>
        <span className="text-sm font-lg hover:underline cursor-pointer"> Login</span>
        <span className="text-sm font-lg bg-white px-2 py-1 rounded-full text-black cursor-pointer hover:bg-white/95">Sign up</span>
      </div>
    </nav>
  )
}

export default Navbar