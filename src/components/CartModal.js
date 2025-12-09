import Image from "next/image";

export default function CartModal({ cartItems = [], currentOwnerId: ownerId }) {
  const handleDelete = async (productId) => {
    await fetch("/api/cart", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, ownerId }),
    });
    window.dispatchEvent(new Event("cart-updated"));
  };

  const handleIncrease = async (productId) => {
    await fetch("/api/cart", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, ownerId }),
    });
    window.dispatchEvent(new Event("cart-updated"));
  };

  const handleDecrease = async (productId) => {
    await fetch("/api/cart", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, ownerId }),
    });
    window.dispatchEvent(new Event("cart-updated"));
  };

  return (
    <div className="absolute top-21 right-1 sm:right-5 z-9999 bg-zinc-700 backdrop-blur-lg border-t border-zinc-700 w-full max-w-[340px] mx-auto px-2 sm:px-4 py-4 text-white rounded-2xl">
      <h4 className="font-clash-display text-center font-medium text-lg mb-4">My Cart</h4>
      <div>
        {cartItems.length > 0 ? (
          cartItems.map((item) => (
            <div key={item._id} className="flex items-center justify-between py-4 border-t border-zinc-600">
              <div className="flex items-center">
                <div>
                  <Image src={item.image} alt={item.name} width={48} height={48} className="w-12 h-12 object-cover mr-4 rounded-md border-1 border-zinc-900" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-sm font-medium">{item.name}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-zinc-300">${item.price}</span>
                    <button onClick={() => handleDelete(item.productId)} className="cursor-pointer text-red-400 hover:text-red-500 p-1">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash2-icon lucide-trash-2 "><path d="M10 11v6" /><path d="M14 11v6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                    </button>
                  </div>
                </div>
              </div>
              <div className="space-y-0.5 min-w-19 font-medium">
                <div className="flex flex-row items-center justify-between text-xl font-clash-display">
                  <button onClick={() => handleDecrease(item.productId)} className="px-2 bg-black rounded-md cursor-pointer">-</button>
                  {
                    item.qty > 1 ? (
                      <span className="text-sm text-green-500 font-medium">{item.qty}</span>
                    ) : (
                      <span className="text-sm">{item.qty}</span>
                    )
                  }
                  <button onClick={() => handleIncrease(item.productId)} className="px-[7px] bg-black rounded-md cursor-pointer">+</button>
                </div>
                <p className="text-base text-right mr-1"><span className="text-gray-300">$ </span>{Number(item.price * item.qty || 0).toFixed(2)}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center py-4 font-clash-display">Your cart is empty.</p>
        )}
      </div>
    </div>
  );
}
