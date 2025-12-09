import Swal from "sweetalert2";

export async function addToCart(product) {
  const { _id, name, description, price, image, ownerId, ownerType } = product || {};
  try {
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: _id, name, description, price, image, ownerId, ownerType }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || "Failed");

    window.dispatchEvent(new Event("cart-updated"))

    Swal.fire({
      icon: "success",
      title: "Added to cart",
      timer: 1200,
      showConfirmButton: false,
    });

  } catch (err) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: err.message
    });
  }
}