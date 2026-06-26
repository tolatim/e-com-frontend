import { useRef, useState } from "react";
import ProductCard from "./ProductCard";

function ProductSlider({ products, title = "Featured products", subtitle = "Handpicked for you" }) {
  const [idx, setIdx] = useState(0);
  const containerRef = useRef(null);
  const visible = 3; // cards visible at once
  const cardWidth = 264; // card width + gap (250 + 14)
  const maxIdx = Math.max(0, products.length - visible);

  const go = (next) => {
    const clamped = Math.max(0, Math.min(next, maxIdx));
    setIdx(clamped);
    containerRef.current.style.transform = `translateX(-${clamped * cardWidth}px)`;
  };

  return (
    <section className="py-10">
      <div className="container mx-auto px-4">

        {/* Header */}
        <div className="flex items-end justify-between mb-5">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{subtitle}</p>
            <h2 className="text-2xl font-medium">{title}</h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm text-blue-600 hover:underline">View all →</button>
            <div className="flex gap-2">
              <button
                onClick={() => go(idx - 1)}
                disabled={idx === 0}
                className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 disabled:cursor-default transition"
                aria-label="Previous"
              >
                ←
              </button>
              <button
                onClick={() => go(idx + 1)}
                disabled={idx >= maxIdx}
                className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 disabled:cursor-default transition"
                aria-label="Next"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Slider */}
        <div className="overflow-hidden rounded-xl">
          <div
            ref={containerRef}
            className="flex gap-3.5 transition-transform duration-300 ease-in-out"
          >
            {products.map((product) => (
              <div key={product.id} className="flex-shrink-0 w-[250px]">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-1.5 mt-4">
          {Array.from({ length: maxIdx + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                i === idx ? "w-4 bg-gray-900" : "w-1.5 bg-gray-300"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default ProductSlider;