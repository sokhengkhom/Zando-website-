import React, { useState } from 'react';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';

const FALLBACK_IMAGE =
  'https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-03/21225111487/STU_7901.jpg';

const NewBrand = ({ data = [], onProductClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const ITEMS_PER_PAGE = 5;
  const totalPages = Math.max(1, Math.ceil(data.length / ITEMS_PER_PAGE));

  const products = data.slice(
    currentIndex * ITEMS_PER_PAGE,
    (currentIndex + 1) * ITEMS_PER_PAGE
  );

  const getImages = (product) => {
    if (Array.isArray(product.images) && product.images.length) {
      return product.images.filter(Boolean);
    }

    if (product.cardImage) return [product.cardImage];

    if (typeof product.image === 'string') {
      return [product.image];
    }

    if (Array.isArray(product.image) && product.image.length) {
      return product.image.filter(Boolean);
    }

    return [FALLBACK_IMAGE];
  };

  const getColors = (product) => {
    const colors = product.colors || product.colorOptions || [];

    return colors
      .map((color) => {
        if (typeof color === 'string') return color;
        return color.hex || color.color || color.value;
      })
      .filter(Boolean);
  };

  const normalizeProduct = (product) => {
    const images = getImages(product);

    return {
      ...product,
      images,
      cardImage: product.cardImage || images[0],
      description: product.description || `${product.brand || ''} product.`,
      sizes: product.sizes || [],
    };
  };

  const handleClick = (product) => {
    onProductClick?.(normalizeProduct(product), 'newBrand');
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, totalPages - 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  if (!data.length) return null;

  return (
    <section className="w-full bg-white py-6 font-khmer md:py-10">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-black md:text-3xl">
            ប្រេនថ្មីៗមាននៅទីនេះ
          </h2>

          <button
            type="button"
            className="bg-[#17191f] px-4 py-2.5 font-bold text-white transition hover:bg-black md:px-6"
          >
            មើលបន្ថែមទៀត
          </button>
        </div>

        {/* Product carousel */}
        <div className="relative">
          <button
            type="button"
            onClick={prevSlide}
            disabled={currentIndex === 0}
            aria-label="Previous"
            className="absolute left-0 top-[30%] z-20 flex h-14 w-11 items-center justify-center bg-[#69717f]/80 text-white transition hover:bg-[#545b67] disabled:cursor-not-allowed disabled:opacity-40 md:-left-3"
          >
            <ChevronLeft size={28} />
          </button>

          <div
            key={currentIndex}
            className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 md:gap-x-4 lg:grid-cols-5"
          >
            {products.map((product) => {
              const images = getImages(product);
              const primaryImage = images[0] || FALLBACK_IMAGE;
              const secondaryImage = images[1] || primaryImage;
              const hasSecondImage = secondaryImage !== primaryImage;
              const colors = getColors(product);

              return (
                <article
                  key={product.id}
                  onClick={() => handleClick(product)}
                  className="group/card min-w-0 cursor-pointer"
                >
                  {/* Image with animated hover swap */}
                  <div className="group/image relative aspect-[3/4] overflow-hidden bg-[#f2f2f2]">
                    <img
                      src={primaryImage}
                      alt={product.name || 'Product'}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                      className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-500 ease-in-out ${
                        hasSecondImage
                          ? 'opacity-100 group-hover/image:scale-105 group-hover/image:opacity-0'
                          : 'group-hover/image:scale-105'
                      }`}
                    />

                    {hasSecondImage && (
                      <img
                        src={secondaryImage}
                        alt={`${product.name || 'Product'} alternate view`}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-all duration-500 ease-in-out group-hover/image:scale-105 group-hover/image:opacity-100"
                      />
                    )}

                    {product.discount && (
                      <span className="absolute bottom-0 left-0 z-10 bg-[#e31e24] px-2 py-1 text-xs font-bold text-white">
                        {product.discount}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={(e) => e.stopPropagation()}
                      aria-label="Add to wishlist"
                      className="absolute bottom-2 right-2 z-10 text-black transition hover:text-red-600"
                    >
                      <Heart className="h-5 w-5 fill-white/70 stroke-[1.7]" />
                    </button>
                  </div>

                  {/* Product details */}
                  <div className="pt-3">
                    <div className="truncate text-sm font-medium uppercase text-[#20242b]">
                      {product.brand}
                    </div>

                    <h3 className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-[#555]">
                      {product.name}
                    </h3>

                    <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
                      <span
                        className={`text-sm font-bold ${
                          product.discount ? 'text-[#d71920]' : 'text-black'
                        }`}
                      >
                        {product.price}
                      </span>

                      {product.originalPrice && (
                        <span className="text-xs text-gray-400 line-through">
                          {product.originalPrice}
                        </span>
                      )}
                    </div>

                    {colors.length > 0 && (
                      <div className="mt-3 flex items-center gap-1">
                        {colors.slice(0, 6).map((color, index) => (
                          <span
                            key={`${color}-${index}`}
                            className="h-4 w-4 border border-gray-300"
                            style={{ backgroundColor: color }}
                            aria-label={`Color ${index + 1}`}
                            title={`Color ${index + 1}`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            disabled={currentIndex >= totalPages - 1}
            aria-label="Next"
            className="absolute right-0 top-[30%] z-20 flex h-14 w-11 items-center justify-center bg-[#69717f]/80 text-white transition hover:bg-[#545b67] disabled:cursor-not-allowed disabled:opacity-40 md:-right-3"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        {/* Pagination dots */}
        <div className="mt-7 flex justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Page ${index + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                currentIndex === index ? 'bg-black' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewBrand;
