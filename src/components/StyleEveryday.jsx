import { addItemToCart } from '../utils/cart';
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  ChevronLeft, ChevronRight, ChevronDown, Heart, Truck, PackageOpen, ArrowLeft, X
} from 'lucide-react';
import Footer from './Footer';
import PromoteCode from './PromoteCode';

const FALLBACK_IMAGE =
  'https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-03/21225111487/STU_7901.jpg';

const PER_PAGE = 5;

/* ---------------- Helpers ---------------- */
const getImages = (p) => {
  const imgs =
    Array.isArray(p?.images) && p.images.length > 0
      ? p.images.filter(Boolean)
      : p?.cardImage
        ? [p.cardImage]
        : p?.image
          ? [p.image]
          : [];
  return imgs.length > 0 ? imgs : [FALLBACK_IMAGE];
};

const getTwoImages = (p) => {
  const imgs = getImages(p);
  const primary = imgs[0];
  const secondary = imgs[1] || primary;
  return { primary, secondary, hasSecond: primary !== secondary };
};

/* ---------------- Grid (carousel) ---------------- */
const StyleEverydayGrid = ({ products, onProductClick }) => {
  const [page, setPage] = useState(0);

  const pages = [];
  for (let i = 0; i < products.length; i += PER_PAGE) {
    pages.push(products.slice(i, i + PER_PAGE));
  }
  const totalPages = Math.max(1, pages.length);
  const goTo = (p) => setPage(Math.min(Math.max(p, 0), totalPages - 1));

  const atStart = page === 0;
  const atEnd = page === totalPages - 1;

  return (
    <section className="w-full bg-white py-10 md:py-14 font-khmer">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black">
            ម៉ូដសម្រាប់ប្រើប្រាស់ប្រចាំថ្ងៃ
          </h2>
          <button className="bg-[#1a1c23] text-white px-4 md:px-6 py-2 text-sm md:text-base font-bold hover:bg-black transition-colors whitespace-nowrap">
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
                  className="min-w-full flex-shrink-0 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 content-start"
                >
                  {group.map((product) => {
                    const { primary, secondary, hasSecond } = getTwoImages(product);

                    return (
                      <div
                        key={product.id}
                        onClick={() => onProductClick(product, 'styleEveryday')}
                        className="group/card cursor-pointer flex flex-col"
                      >
                        <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-50 mb-3">
                          <img
                            src={primary}
                            alt={product.name}
                            loading={pageIndex === 0 ? 'eager' : 'lazy'}
                            onError={(e) => {
                              if (e.currentTarget.src !== FALLBACK_IMAGE)
                                e.currentTarget.src = FALLBACK_IMAGE;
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
                              loading="lazy"
                              onError={(e) => {
                                if (e.currentTarget.src !== FALLBACK_IMAGE)
                                  e.currentTarget.src = FALLBACK_IMAGE;
                              }}
                              className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-all duration-700 ease-out group-hover/card:opacity-100 group-hover/card:scale-110"
                            />
                          )}

                          {product.discount && (
                            <div className="absolute bottom-0 left-0 bg-[#e31e24] text-white text-[11px] md:text-xs font-bold px-2 py-0.5 z-10">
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
                          <span className="text-xs md:text-sm text-gray-800 font-semibold mb-1 uppercase tracking-wide">
                            {product.brand}
                          </span>
                          <h3 className="text-sm font-normal text-gray-700 leading-tight mb-2 line-clamp-1">
                            {product.name}
                          </h3>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-[15px] font-bold text-red-600">
                              {product.price}
                            </span>
                            {product.originalPrice && (
                              <span className="text-xs text-gray-400 line-through">
                                {product.originalPrice}
                              </span>
                            )}
                          </div>
                          {product.colors?.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-auto">
                              {product.colors.map((colorClass, idx) => (
                                <div key={idx} className={`w-3.5 h-3.5 ${colorClass}`}></div>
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
            disabled={atStart}
            onClick={() => goTo(page - 1)}
            className={`absolute top-[32%] left-2 md:left-3 w-11 h-11 md:w-[62px] md:h-[62px] flex items-center justify-center text-white z-20 transition-colors ${
              atStart ? 'bg-gray-400/40 cursor-default' : 'bg-gray-700/80 hover:bg-black'
            }`}
          >
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
          </button>

          <button
            type="button"
            aria-label="Next"
            disabled={atEnd}
            onClick={() => goTo(page + 1)}
            className={`absolute top-[32%] right-2 md:right-3 w-11 h-11 md:w-[62px] md:h-[62px] flex items-center justify-center text-white z-20 transition-colors ${
              atEnd ? 'bg-gray-400/40 cursor-default' : 'bg-gray-700/80 hover:bg-black'
            }`}
          >
            <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
          </button>
        </div>

        <div className="flex justify-center items-center gap-2 mt-6">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Page ${i + 1}`}
              onClick={() => goTo(i)}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                i === page ? 'bg-black' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------------- Detail View ---------------- */
const StyleEverydayDetailView = ({ product, onBack }) => {
  const [mainImage, setMainImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [openAccordion, setOpenAccordion] = useState(1);
  const [isImageOpen, setIsImageOpen] = useState(false);
  const [added, setAdded] = useState(false);

  const toggleAccordion = (i) => setOpenAccordion(openAccordion === i ? null : i);
  const imagesList = getImages(product);
  const nextImageIndex =
    imagesList.length > 1 ? (mainImage + 1) % imagesList.length : mainImage;

  useEffect(() => {
    setMainImage(0);
    setSelectedSize('');
    setIsImageOpen(false);
    setAdded(false);
  }, [product?.id]);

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
    <div className="w-full bg-white font-khmer min-h-screen flex flex-col">
      <div className="flex-grow flex flex-col lg:flex-row">
        {/* LEFT: GALLERY */}
        <div className="w-full lg:w-[58%] flex bg-white">
          <div className="hidden sm:flex flex-col gap-2.5 w-20 md:w-24 flex-shrink-0 pt-3 pl-2 md:pl-3">
            {imagesList.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setMainImage(idx)}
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
              <div
                onClick={() => setIsImageOpen(true)}
                className={`${
                  imagesList.length > 1 ? 'sm:col-span-8' : 'col-span-1'
                } w-full h-full bg-gray-50 overflow-hidden cursor-zoom-in`}
              >
                <img
                  src={imagesList[mainImage]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center transition-all duration-200"
                />
              </div>

              {imagesList.length > 1 && (
                <div
                  onClick={() => setMainImage(nextImageIndex)}
                  className="hidden sm:block sm:col-span-4 w-full h-full bg-gray-50 overflow-hidden cursor-pointer group"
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
              className="absolute top-6 left-5 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100 z-20"
            >
              <ArrowLeft className="w-4 h-4 text-black" />
            </button>

            <button
              type="button"
              onClick={() =>
                setMainImage((p) => (p === 0 ? imagesList.length - 1 : p - 1))
              }
              className="absolute top-1/2 left-5 -translate-y-1/2 w-9 h-9 bg-black text-white flex items-center justify-center hover:bg-gray-800 z-20"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setMainImage((p) => (p === imagesList.length - 1 ? 0 : p + 1))
              }
              className="absolute top-1/2 right-5 -translate-y-1/2 w-9 h-9 bg-black text-white flex items-center justify-center hover:bg-gray-800 z-20"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* RIGHT: INFO */}
        <div className="w-full lg:w-[42%] flex flex-col p-6 md:px-8 md:py-5 bg-white">
          <div className="text-xs text-gray-500 mb-4 flex flex-wrap items-center gap-1.5">
            <button type="button" onClick={onBack} className="hover:text-black">
              Home
            </button>
            <span>&gt;</span>
            <a href="#" className="hover:text-black">MEN</a>
            <span>&gt;</span>
            <a href="#" className="hover:text-black">Style Everyday</a>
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
            <p className="text-sm font-bold text-black mb-2.5">
              Please select one size
            </p>
            <div className="flex gap-2">
              {product.sizes?.map((size) => (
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
                {product.description || 'Stylish everyday wear from ZANDO ESSENTIAL.'}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="w-full border-t border-gray-200">
        <PromoteCode />
        <Footer />
      </div>

      {isImageOpen && (
        <div
          className="fixed inset-0 z-[99999] bg-white flex items-center justify-center"
          onClick={() => setIsImageOpen(false)}
        >
          <button
            type="button"
            className="absolute top-6 right-6 text-gray-500 hover:text-black bg-gray-100 p-2 rounded-full z-[100]"
            onClick={() => setIsImageOpen(false)}
          >
            <X className="w-6 h-6" />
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
        </div>
      )}
    </div>
  );
};

/* ---------------- Main Export ---------------- */
const StyleEveryday = ({ onProductClick, data: propData }) => {
  const [products, setProducts] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const stateProduct = location.state?.product;

  const getList = (raw) => {
    if (!raw) return [];
    if (Array.isArray(raw?.styleEveryday)) return raw.styleEveryday;
    if (Array.isArray(raw)) return raw;
    return [];
  };

  useEffect(() => {
    const fromProp = getList(propData);
    if (fromProp.length > 0) {
      setProducts(fromProp);
      return;
    }

    fetch('/Products.json')
      .then((res) => res.json())
      .then((json) => setProducts(getList(json)))
      .catch((err) => console.error('StyleEveryday load error:', err));
  }, [propData]);

  if (id) {
    // 1. Prefer exact product from router state
    let product =
      stateProduct && String(stateProduct.id) === String(id)
        ? stateProduct
        : null;

    // 2. Fallback: look up in StyleEveryday list
    if (!product) {
      product = products.find((p) => String(p.id) === String(id));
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
      <StyleEverydayDetailView
        product={product}
        onBack={() => navigate(-1)}
      />
    );
  }

  if (products.length === 0) {
    return (
      <section className="w-full bg-white py-10 md:py-14 font-khmer">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <p className="text-sm text-gray-500">Loading StyleEveryday...</p>
        </div>
      </section>
    );
  }

  return (
    <StyleEverydayGrid products={products} onProductClick={onProductClick} />
  );
};

export default StyleEveryday;