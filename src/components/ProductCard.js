import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
  const { _id, name, description, price, image } = product || {};

  return (
    <div
      className="bg-zinc-800 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 @container/card"
    >
      <div className="h-48 overflow-hidden relative">
        <Image
          src={image || "/placeholder.png"}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{name}</h3>

        <div className="flex flex-col h-full">
          <p className="text-zinc-400 mb-4">{description}</p>

          <div className="flex justify-between items-center gap-3 flex-col @[395px]/card:flex-row text-sm">
            {/* row 1 */}
            <div className="flex items-center justify-between gap-4 w-full">
              {/* Price */}
              <span className="text-xl font-bold text-indigo-300">
                ${Number(price || 0).toFixed(2)}
              </span>

              {/* Add to Cart */}
              <button className="px-3 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap">
                <Link href="https://fonts.google.com/specimen/Urbanist">
                  Add to cart
                </Link>
              </button>
            </div>

            {/* row-2 | View Details */}
            <Link
              href={`/products/${_id}`}
              className="w-full @[395px]/card:w-fit text-center px-3 py-2 bg-zinc-600 hover:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap"
            >
              View Details
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}