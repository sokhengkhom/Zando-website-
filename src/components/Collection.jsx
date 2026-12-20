import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Sun, ShoppingBag } from 'lucide-react';
import { addItemToCart } from '../utils/cart';

const PAGE_SIZE = 5;

const FALLBACK_IMAGE =
  'https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-03/21225111487/STU_7901.jpg';

const Collection = ({ onProductClick, products = [] }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [likedIds, setLikedIds] = useState([]);
  const [addedIds, setAddedIds] = useState([]);
  const [slideKey, setSlideKey] = useState(0);

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages - 1);

  const visibleProducts = showAll
    ? products
    : products.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  const goTo = (page) => {
    setCurrentPage(page);
    setSlideKey((k) => k + 1);
  };

  const handlePrev = () => goTo(safePage === 0 ? totalPages - 1 : safePage - 1);
  const handleNext = () => goTo(safePage === totalPages - 1 ? 0 : safePage + 1);

  const toggleLike = (id) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const getImages = (product) => {
    if (Array.isArray(product.images) && product.images.length > 0) {
      return product.images.filter(Boolean);
    }
    if (Array.isArray(product.image) && product.image.length > 0) {
      return product.image.filter(Boolean);
    }
    if (product.cardImage) return [product.cardImage];
    if (product.image && typeof product.image === 'string') return [product.image];
    return [FALLBACK_IMAGE];
  };

  const getTwoImages = (product) => {
    const imgs = getImages(product);
    const primary = imgs[0];
    const secondary = imgs[1] || primary;
    return { primary, secondary, hasSecond: primary !== secondary };
  };

  const normalizeProduct = (product) => {
    const images = getImages(product);
    return {
      ...product,
      images,
      cardImage: product.cardImage || images[0],
      description: product.description || 'TEN11 Collection product.',
      sizes: product.sizes || ['S', 'M', 'L', 'XL'],
    };
  };

  const handleClick = (product) => {
    if (!onProductClick) return;
    onProductClick(normalizeProduct(product), 'collection');
  };

  /* Add to cart: no drawer, only the button turns green for a moment */
  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    const normalized = normalizeProduct(product);
    addItemToCart(normalized, { size: normalized.sizes?.[0] || null, qty: 1 });

    setAddedIds((prev) => [...prev, product.id]);
    setTimeout(() => {
      setAddedIds((prev) => prev.filter((id) => id !== product.id));
    }, 1200);
  };

  if (!products || products.length === 0) return null;

  return (
    <section className="w-full bg-white py-10 md:py-14 font-khmer relative">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-5xl font-bold text-black tracking-tight">
            ខុលីកសិន 7th Year
          </h2>
          <button
            type="button"
            onClick={() => {
              setShowAll((prev) => !prev);
              goTo(0);
            }}
            className="bg-black text-white px-4 md:px-6 py-2 text-sm md:text-base font-bold hover:bg-gray-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            {showAll ? 'បង្ហាញតិចជាងមុន' : 'មើលបន្ថែមទៀត'}
          </button>
        </div>

        <div className="relative overflow-hidden">
          {!showAll && totalPages > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous products"
                className="absolute left-2 top-[38%] -translate-y-1/2 z-20 w-10 h-10 bg-black/45 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next products"
                className="absolute right-2 top-[38%] -translate-y-1/2 z-20 w-10 h-10 bg-black/45 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            key={`${safePage}-${slideKey}`}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 animate-slide-in"
          >
            {visibleProducts.map((product) => {
              const isLiked = likedIds.includes(product.id);
              const isAdded = addedIds.includes(product.id);
              const { primary, secondary, hasSecond } = getTwoImages(product);

              return (
                <div
                  key={product.id}
                  onClick={() => handleClick(product)}
                  className="group/card cursor-pointer flex flex-col"
                >
                  <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-100 mb-3">
                    <img
                      src={primary}
                      alt={product.name || 'Product'}
                      onError={(e) => {
                        if (e.currentTarget.src !== FALLBACK_IMAGE) {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }
                      }}
                      className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-out ${
                        hasSecond
                          ? 'opacity-100 group-hover/card:opacity-0 group-hover/card:scale-110'
                          : 'group-hover/card:scale-105'
                      }`}
                    />

                    {hasSecond && (
                      <img
                        src={secondary}
                        alt={`${product.name} alternate`}
                        onError={(e) => {
                          if (e.currentTarget.src !== FALLBACK_IMAGE) {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }
                        }}
                        className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-all duration-700 ease-out group-hover/card:opacity-100 group-hover/card:scale-110"
                      />
                    )}

                    {product.isNew && (
                      <div className="absolute top-0 left-0 bg-black/90 text-white text-[11px] font-bold px-2 py-1 flex items-center gap-1 z-10">
                        <Sun className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        New In
                      </div>
                    )}

                    {product.discount && (
                      <div className="absolute bottom-0 left-0 bg-red-600 text-white text-xs font-bold px-2 py-0.5 z-10">
                        {product.discount}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={(e) => handleAddToCart(e, product)}
                      aria-label="Add to cart"
                      className={`absolute bottom-2 right-2 z-20 flex items-center gap-1.5 px-3 py-1.5 text-[11px] md:text-xs font-bold transition-all duration-200 ${
                        isAdded ? 'bg-green-600 text-white' : 'bg-black text-white hover:bg-gray-800'
                      } md:opacity-0 md:translate-y-2 md:group-hover/card:opacity-100 md:group-hover/card:translate-y-0`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      {isAdded ? 'បានបញ្ចូល ✓' : 'ដាក់ក្នុងកាត'}
                    </button>
                  </div>

                  <div className="flex flex-col flex-grow">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600">{product.brand}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleLike(product.id);
                        }}
                        aria-label="Toggle wishlist"
                        className="p-1 cursor-pointer"
                      >
                        <Heart
                          className={`w-5 h-5 stroke-[1.5] transition-colors ${
                            isLiked ? 'fill-red-600 text-red-600' : 'text-black hover:fill-black'
                          }`}
                        />
                      </button>
                    </div>

                    <h3 className="text-sm font-medium text-black leading-tight mb-1 line-clamp-1">
                      {product.name}
                    </h3>

                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`text-[15px] font-bold ${
                          product.discount ? 'text-red-600' : 'text-black'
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

                    {product.colors?.length > 0 && (
                      <div className="flex gap-1.5 mt-auto">
                        {product.colors.map((colorClass, idx) => (
                          <div key={idx} className={`w-3 h-3 ${colorClass}`} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {!showAll && totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-10">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Page ${idx + 1}`}
                onClick={() => goTo(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                  idx === safePage ? 'bg-black' : 'bg-gray-300 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Collection;