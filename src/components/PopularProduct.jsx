import { addItemToCart } from '../utils/cart';
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Heart,
  Truck,
  PackageOpen,
  ArrowLeft,
  X,
  Sun,
} from 'lucide-react';
import Footer from './Footer';
import PromoteCode from './PromoteCode';

const FALLBACK_IMAGE =
  'https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-03/21225111487/STU_7901.jpg';

const PER_PAGE = 4;

/* ---------------- Helpers ---------------- */
const getImages = (p) => {
  if (Array.isArray(p?.images) && p.images.length > 0) return p.images.filter(Boolean);
  if (Array.isArray(p?.image) && p.image.length > 0) return p.image.filter(Boolean);
  if (p?.cardImage) return [p.cardImage];
  if (p?.image && typeof p.image === 'string') return [p.image];
  return [FALLBACK_IMAGE];
};

const getTwoImages = (p) => {
  const imgs = getImages(p);
  const primary = imgs[0];
  const secondary = imgs[1] || primary;
  return { primary, secondary, hasSecond: primary !== secondary };
};

const COLOR_MAP = {
  black: '#000000',
  white: '#ffffff',
  beige: '#e3c7b3',
  navy: '#000080',
  blue: '#1e3a8a',
  gray: '#6b7280',
  grey: '#6b7280',
  brown: '#6b4423',
  khaki: '#8b7355',
  green: '#166534',
  red: '#dc2626',
};

const Swatch = ({ color }) => {
  if (String(color).includes('bg-')) {
    return <div className={`w-3.5 h-3.5 rounded-sm ${color}`} />;
  }
  const bg = COLOR_MAP[String(color).toLowerCase()] || '#9ca3af';
  return (
    <div
      title={color}
      className="w-3.5 h-3.5 rounded-sm border border-gray-300"
      style={{ backgroundColor: bg }}
    />
  );
};

/* ---------------- Cards (carousel) ---------------- */
const ProductCards = ({ products = [], onProductClick }) => {
  const safeProducts = Array.isArray(products) ? products : [];
  const [page, setPage] = useState(0);

  const pages = [];
  for (let i = 0; i < safeProducts.length; i += PER_PAGE) {
    pages.push(safeProducts.slice(i, i + PER_PAGE));
  }
  const totalPages = Math.max(1, pages.length);
  const goTo = (p) => setPage(Math.min(Math.max(p, 0), totalPages - 1));

  return (
    <section className="w-full bg-white py-10 md:py-16 font-khmer">
      <div className="w-full px-4 lg:px-6 flex flex-col lg:flex-row gap-6 lg:gap-8">
        <div className="w-full lg:w-[30%] xl:w-[28%] flex-shrink-0">
          <div className="relative h-[500px] lg:h-auto w-full bg-gray-900 overflow-hidden group cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop"
              alt="Menswear Collection"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
            />
          </div>
        </div>

        <div className="w-full lg:w-[70%] xl:w-[72%] flex flex-col relative min-w-0">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <h2 className="text-2xl md:text-3xl font-bold text-black">
              ម៉ូដពេញនិយមសម្រាប់រដូវកាលនេះ
            </h2>
            <button className="bg-black text-white px-4 md:px-6 py-2 text-sm md:text-base font-bold hover:bg-gray-800 transition-colors whitespace-nowrap">
              មើលបន្ថែមទៀត
            </button>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${page * 100}%)` }}
              >
                {pages.map((group, pageIndex) => (
                  <div
                    key={pageIndex}
                    aria-hidden={pageIndex !== page}
                    className="min-w-full flex-shrink-0 grid grid-cols-2 md:grid-cols-4 gap-4"
                  >
                    {group.map((product) => {
                      const { primary, secondary, hasSecond } = getTwoImages(product);

                      return (
                        <div
                          key={product.id}
                          onClick={() => onProductClick && onProductClick(product)}
                          className="group/card cursor-pointer flex flex-col"
                        >
                          <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-100 mb-3">
                            <img
                              src={primary}
                              alt={product.name}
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
                              <div className="absolute top-0 left-0 bg-black text-white text-[11px] md:text-xs font-bold px-2 py-1 flex items-center gap-1 z-10">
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
                              onClick={(e) => e.stopPropagation()}
                              className="absolute bottom-2 right-2 z-10 p-1"
                            >
                              <Heart className="w-5 h-5 text-black stroke-[1.5] hover:fill-black transition-colors" />
                            </button>
                          </div>

                          <div className="flex flex-col flex-grow">
                            <span className="text-sm text-gray-600 mb-1">{product.brand}</span>
                            <h3 className="text-sm font-medium text-black leading-tight mb-1 line-clamp-1">
                              {product.name}
                            </h3>

                            <div className="flex items-center gap-2 mb-2">
                              <span
                                className={`text-sm font-bold ${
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
                              <div className="flex gap-1 mt-auto">
                                {product.colors.map((color, idx) => (
                                  <Swatch key={idx} color={color} />
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              aria-label="Previous"
              disabled={page === 0}
              onClick={() => goTo(page - 1)}
              className={`absolute top-[48%] -translate-y-1/2 left-2 md:left-3 w-11 h-11 md:w-[62px] md:h-[62px] rounded-md flex items-center justify-center text-white z-20 transition-colors ${
                page === 0 ? 'bg-gray-400/40 cursor-default' : 'bg-gray-600/80 hover:bg-black'
              }`}
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            <button
              type="button"
              aria-label="Next"
              disabled={page === totalPages - 1}
              onClick={() => goTo(page + 1)}
              className={`absolute top-[48%] -translate-y-1/2 right-2 md:right-3 w-11 h-11 md:w-[62px] md:h-[62px] rounded-md flex items-center justify-center text-white z-20 transition-colors ${
                page === totalPages - 1
                  ? 'bg-gray-400/40 cursor-default'
                  : 'bg-gray-600/80 hover:bg-black'
              }`}
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </button>
          </div>

          <div className="flex justify-center items-center gap-2 mt-8">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Page ${i + 1}`}
                onClick={() => goTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  i === page ? 'bg-black' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------------- Detail View ---------------- */
const ProductDetailView = ({ product, onBack }) => {
  const [mainImage, setMainImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [openAccordion, setOpenAccordion] = useState(1);
  const [isImageOpen, setIsImageOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const [imgAnimKey, setImgAnimKey] = useState(0);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const imagesList = getImages(product);
  const nextImageIndex =
    imagesList.length > 1 ? (mainImage + 1) % imagesList.length : mainImage;

  // Reset when product changes
  useEffect(() => {
    setMainImage(0);
    setSelectedSize('');
    setIsImageOpen(false);
    setAdded(false);
    setImgAnimKey(0);
  }, [product?.id]);

  // Listen for add-to-cart: advance image + trigger right-to-left slide
      useEffect(() => {
      const onAdded = () => {
        if (imagesList.length > 1) {
          setMainImage((prev) => (prev + 1) % imagesList.length);
        }
        setImgAnimKey((k) => k + 1);
      };
      window.addEventListener('cart-item-added', onAdded);
      return () => window.removeEventListener('cart-item-added', onAdded);
    }, [imagesList.length]);

  /* ---------------- Add to bag ---------------- */
  const handleAddToBag = () => {
    const sizes = product?.sizes || [];
    if (sizes.length > 0 && !selectedSize) {
      alert('Please select one size');
      return;
    }

    addItemToCart(product, {
      size: selectedSize || sizes[0] || null,
      color:
        product?.colors?.[0] && !String(product.colors[0]).includes('bg-')
          ? product.colors[0]
          : null,
      qty: 1,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="w-full bg-white font-khmer min-h-screen flex flex-col relative">
      {/* Toast sliding in from right */}
      {added && (
        <div key={`toast-${imgAnimKey}`} className="fixed top-24 right-4 z-[100000] bg-black text-white text-sm font-bold px-4 py-3 shadow-lg animate-slide-in">
          បានដាក់ក្នុងកាត ✓
        </div>
      )}

      <div className="flex-grow flex flex-col lg:flex-row">
        {/* LEFT - Gallery */}
        <div className="w-full lg:w-[58%] flex bg-white">
          <div className="hidden sm:flex flex-col gap-2.5 w-20 md:w-24 flex-shrink-0 pt-3 pl-2 md:pl-3">
            {imagesList.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setMainImage(idx);
                  setImgAnimKey((k) => k + 1);
                }}
                className={`w-full aspect-[3/4] cursor-pointer overflow-hidden border bg-white transition-all ${
                  mainImage === idx
                    ? 'border-black opacity-100'
                    : 'border-gray-200 opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover object-top"
                />
              </button>
            ))}
          </div>

          <div className="relative flex-grow h-[520px] sm:h-[600px] lg:h-[650px] bg-white overflow-hidden pt-3 px-2 md:px-3">
            <div
              className={`w-full h-full grid gap-2 ${
                imagesList.length > 1 ? 'grid-cols-1 sm:grid-cols-12' : 'grid-cols-1'
              }`}
            >
              {/* Main image slides right -> left */}
              <div
                key={`main-img-${mainImage}-${imgAnimKey}`}
                onClick={() => setIsImageOpen(true)}
                className={`${
                  imagesList.length > 1 ? 'sm:col-span-8' : 'col-span-1'
                } w-full h-full bg-gray-50 overflow-hidden cursor-zoom-in animate-slide-in`}
              >
                <img
                  src={imagesList[mainImage]}
                  alt={`${product.name} Active`}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {imagesList.length > 1 && (
                <div
                  key={`side-img-${mainImage}-${imgAnimKey}`}
                  onClick={() => {
                    setMainImage(nextImageIndex);
                    setImgAnimKey((k) => k + 1);
                  }}
                  className="hidden sm:block sm:col-span-4 w-full h-full bg-gray-50 overflow-hidden cursor-pointer group animate-slide-in"
                >
                  <img
                    src={imagesList[nextImageIndex]}
                    alt={`${product.name} Next`}
                    className="w-full h-full object-cover object-left opacity-95 group-hover:opacity-100 transition-all duration-200"
                  />
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onBack}
              className="absolute top-6 left-5 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100 transition-colors z-20"
            >
              <ArrowLeft className="w-4 h-4 text-black" />
            </button>

            <button
              type="button"
              onClick={() => {
                setMainImage((prev) =>
                  prev === 0 ? imagesList.length - 1 : prev - 1
                );
                setImgAnimKey((k) => k + 1);
              }}
              className="absolute top-1/2 left-5 -translate-y-1/2 w-9 h-9 bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors z-20"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMainImage((prev) =>
                  prev === imagesList.length - 1 ? 0 : prev + 1
                );
                setImgAnimKey((k) => k + 1);
              }}
              className="absolute top-1/2 right-5 -translate-y-1/2 w-9 h-9 bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors z-20"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* RIGHT - Info */}
        <div className="w-full lg:w-[42%] flex flex-col p-6 md:px-8 md:py-5 bg-white">
          <div className="text-xs text-gray-500 mb-4 flex flex-wrap items-center gap-1.5">
            <button type="button" onClick={onBack} className="hover:text-black">
              Home
            </button>
            <span>&gt;</span>
            <a href="#" className="hover:text-black">MEN</a>
            <span>&gt;</span>
            <a href="#" className="hover:text-black">Clothing</a>
            <span>&gt;</span>
            <a href="#" className="hover:text-black">T-Shirts</a>
            <span>&gt;</span>
            <span className="text-gray-400 uppercase">{product.name}</span>
          </div>

          {product.isNew && (
            <div className="mb-3">
              <span className="inline-flex items-center gap-1 bg-black text-white text-xs font-bold px-3 py-1 rounded-full">
                <span className="text-yellow-400 text-sm">☀</span> New In
              </span>
            </div>
          )}

          <h1 className="text-sm text-gray-600 mb-1">{product.brand}</h1>
          <h2 className="text-base md:text-lg font-medium text-black mb-2 leading-snug">
            {product.name}
          </h2>

          <div className="flex items-center gap-3 mb-5">
            <p className="text-lg font-medium text-black">{product.price}</p>
            {product.originalPrice && (
              <p className="text-sm text-gray-400 line-through">
                {product.originalPrice}
              </p>
            )}
          </div>

          <div className="mb-5">
            <p className="text-xs text-gray-700 mb-2">
              {product.colors?.length || 1} Colors available
            </p>
            <div className="flex gap-2">
              <div className="w-14 h-16 border border-black p-1 cursor-pointer bg-white flex items-center justify-center">
                <img
                  src={imagesList[0]}
                  alt="Color"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <p className="text-xs text-center w-14 mt-1 text-gray-600">
              {String(product.colors?.[0] || '').includes('bg-')
                ? ''
                : product.colors?.[0]}
            </p>
          </div>

          <div className="flex items-center justify-between bg-gray-100 px-4 py-3 mb-5">
            <span className="text-xs text-gray-700">
              Find the size that fits your measurements
            </span>
            <button
              type="button"
              className="text-xs font-semibold underline hover:text-black"
            >
              Open size guide
            </button>
          </div>

          <div className="mb-5">
            <p className="text-sm font-bold text-black mb-2.5">Please select one size</p>
            <div className="flex gap-2">
              {(product.sizes || ['S', 'M', 'L', 'XL']).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`w-14 py-2 border text-center text-sm font-medium transition-colors ${
                    selectedSize === size
                      ? 'border-black bg-black text-white'
                      : 'border-gray-300 text-gray-600 hover:border-gray-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <p className="text-xs text-gray-500 mb-2">Add to Bag</p>
            <div className="flex">
              <button
                type="button"
                onClick={handleAddToBag}
                className={`flex-grow text-white font-bold py-3.5 transition-colors text-sm ${
                  added ? 'bg-green-600' : 'bg-[#4b5563] hover:bg-black'
                }`}
              >
                {added ? 'Added to bag ✓' : 'Add to bag'}
              </button>
              <button
                type="button"
                className="w-12 bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <Heart className="w-5 h-5 text-black stroke-[1.5]" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-gray-200 pt-4 mb-4">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-gray-700 stroke-[1.5]" />
              <span className="text-xs text-gray-700">Global Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <PackageOpen className="w-5 h-5 text-gray-700 stroke-[1.5]" />
              <span className="text-xs text-gray-700">14-Day Return Policy</span>
            </div>
          </div>

          <div className="border-t border-gray-200">
            <div
              className="py-3.5 flex items-center justify-between cursor-pointer"
              onClick={() => toggleAccordion(1)}
            >
              <span className="font-bold text-sm text-black">អំពីផលិតផល</span>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  openAccordion === 1 ? 'rotate-180' : ''
                }`}
              />
            </div>
            {openAccordion === 1 && (
              <div className="pb-3.5 text-sm text-gray-600 leading-relaxed">
                {product.description || 'TEN11 Collection product.'}
              </div>
            )}
          </div>

          <div className="border-t border-gray-200">
            <div
              className="py-3.5 flex items-center justify-between cursor-pointer"
              onClick={() => toggleAccordion(2)}
            >
              <span className="font-bold text-sm text-black">
                ការដឹកជញ្ជូន និងការត្រឡប់មកវិញ
              </span>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  openAccordion === 2 ? 'rotate-180' : ''
                }`}
              />
            </div>
            {openAccordion === 2 && (
              <div className="pb-3.5 text-sm text-gray-600 leading-relaxed">
                Standard shipping takes 3-5 business days. Returns are accepted within
                14 days.
              </div>
            )}
          </div>

          <div className="border-t border-gray-200">
            <div
              className="py-3.5 flex items-center justify-between cursor-pointer"
              onClick={() => toggleAccordion(3)}
            >
              <span className="font-bold text-sm text-black">
                ព័ត៌មានលម្អិតអំពីផលិតផល
              </span>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  openAccordion === 3 ? 'rotate-180' : ''
                }`}
              />
            </div>
            {openAccordion === 3 && (
              <div className="pb-3.5 text-sm text-gray-600 leading-relaxed">
                <ul className="list-disc pl-5 space-y-1">
                  <li>100% Cotton</li>
                  <li>Machine wash cold</li>
                  <li>Imported</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="w-full border-t border-gray-200">
        <PromoteCode />
        <Footer />
      </div>

      {/* Lightbox */}
      {isImageOpen && (
        <div
          className="fixed inset-0 z-[99999] bg-white flex items-center justify-center"
          onClick={() => setIsImageOpen(false)}
        >
          <button
            type="button"
            className="absolute top-6 right-6 text-gray-500 hover:text-black transition-colors bg-gray-100 p-2 rounded-full z-[100]"
            onClick={() => setIsImageOpen(false)}
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            className="absolute left-0 top-0 bottom-0 w-16 md:w-24 flex items-center justify-center text-gray-400 hover:text-black hover:bg-gray-100 transition-all z-50 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setMainImage((prev) =>
                prev === 0 ? imagesList.length - 1 : prev - 1
              );
            }}
          >
            <ChevronLeft className="w-8 h-8 md:w-12 md:h-12" />
          </button>

          <div
            className="relative w-full h-full max-w-7xl max-h-screen flex items-center justify-center p-4 md:p-16"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={imagesList[mainImage]}
              alt={product.name}
              className="w-auto h-auto max-w-full max-h-full object-contain"
            />
          </div>

          <button
            type="button"
            className="absolute right-0 top-0 bottom-0 w-16 md:w-24 flex items-center justify-center text-gray-400 hover:text-black hover:bg-gray-100 transition-all z-50 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setMainImage((prev) =>
                prev === imagesList.length - 1 ? 0 : prev + 1
              );
            }}
          >
            <ChevronRight className="w-8 h-8 md:w-12 md:h-12" />
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- Main Export ---------------- */
const PopularProduct = ({ products = [], onProductClick, onBack }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const safeProducts = Array.isArray(products) ? products : [];

  const stateProduct = location.state?.product;

  if (id) {
    let product =
      stateProduct && String(stateProduct.id) === String(id)
        ? stateProduct
        : null;

    if (!product) {
      product = safeProducts.find((p) => String(p.id) === String(id));
    }

    if (!product) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center font-khmer">
          <h2 className="text-xl font-bold mb-4">Product not found</h2>
          <button
            onClick={() => navigate('/')}
            className="bg-black text-white px-6 py-2"
          >
            Go Home
          </button>
        </div>
      );
    }

    return (
      <ProductDetailView
        product={product}
        onBack={typeof onBack === 'function' ? onBack : () => navigate(-1)}
      />
    );
  }

  return (
    <ProductCards products={safeProducts} onProductClick={onProductClick} />
  );
};

export default PopularProduct;