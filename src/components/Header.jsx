import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, User, Bell, ShoppingBag, ChevronDown, X, Sun, Heart } from 'lucide-react';
import CartDrawer from './CartDrawer';

/* ------------------------------------------------------------------ */
/*  Dropdown menu data (image + text).                                 */
/* ------------------------------------------------------------------ */
const CDN = 'https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products';
const IMG = {
  a: `${CDN}/2026-03/21225111487/STU_7901.jpg`,
  b: `${CDN}/2026-09/11226051995/STU_4983.jpg`,
  c: `${CDN}/2026-08/21226061965/STU_1289.jpg`,
  d: `${CDN}/2026-03/21225041273/PTAK4596.jpg`,
  e: `${CDN}/2026-07-II/21226021787/STU_7752.jpg`,
  f: `${CDN}/2026-11/21226072066/STU_7210.jpg`,
  g: `${CDN}/2026-11/10112611032/CMI1160037%20(4).png`,
  shoe1: `${CDN}/2026-09/14142608010/74454-252-M%20(2).png`,
  shoe2: `${CDN}/2026-08/14192607007/FJ4151-003%20(1).png`,
  shoe3: `${CDN}/2026-08/14112607003/mizuno%20(3).jpg`,
  belt: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=200&auto=format&fit=crop',
  glasses: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=200&auto=format&fit=crop',
  hat: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=200&auto=format&fit=crop',
  skin: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=200&auto=format&fit=crop',
  bag: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=200&auto=format&fit=crop',
  shoe: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=200&auto=format&fit=crop',
};

const BRANDS = [
  '&VERY', '361° SPORT', 'ABJ SKINCARE', 'AYWA', 'BAYSIC', 'BURAN', 'ELYNE', 'ELYSIAN CARE',
  'GATONI', 'GEN.Z', 'HER PLACE', 'HORI', 'HUAA', 'JAVIN', 'KAYVI', 'KÉNZ', "KESAR L'AMORE",
  'LA CIEL', 'LININ', 'MARY BONDOL', 'MEAKI', 'MORE BRAND', 'OKORU', 'OMBRÉ', 'PALVIN',
  'PETER & MORÉ', 'ROUTINE', 'SNOW BLANC', 'SOORI', 'TAG SPACE', 'TEN11', 'TUOORI',
  'VOROTEY BY TEMPLE EST.2002', 'ZANDO',
];

const NEW_ITEMS = [
  { text: 'មើលទាំងអស់', image: IMG.g },
  { text: 'សម្រស់', image: IMG.skin },
  { text: 'សម្លៀកបំពាក់បែបប្រចាំថ្ងៃ', image: IMG.f },
  { text: 'សម្លៀកបំពាក់បែបសមរម្យ', image: IMG.a },
  { text: 'សម្លៀកបំពាក់កីឡាប្រចាំថ្ងៃ', image: IMG.e },
  { text: 'អាវចូលថ្មី', image: IMG.c },
  { text: 'ខោចូលថ្មី', image: IMG.b },
  { text: 'អាវក្រៅចូលថ្មី', image: IMG.d },
];

const CLOTHING_ITEMS = [
  { text: 'មើលទាំងអស់', image: IMG.g },
  { text: 'អាវស៊ីមី', image: IMG.a },
  { text: 'អាវយឺត', image: IMG.f },
  { text: 'អាវប៉ូឡូ', image: IMG.d },
  { text: 'អាវធំ និង អាវក្រៅ', image: IMG.a },
  { text: 'អាវកាក់ និង អាវសាច់ចាក់', image: IMG.e },
  { text: 'អាវរងា', image: IMG.e },
  { text: 'សម្លៀកបំពាក់កីឡា', image: IMG.c },
  { text: 'ខោជើងវែង និង ខោយឺត', image: IMG.b },
  { text: 'ខោសាច់ក្រណាត់', image: IMG.b },
  { text: 'ខោខ្លី', image: IMG.c },
  { text: 'ខោខូប៊យ', image: IMG.f },
  { text: 'ខោក្នុង Boxers', image: IMG.d },
  { text: 'សម្លៀកបំពាក់គេង', image: IMG.g },
];

const ACCESSORY_ITEMS = [
  { text: 'មើលទាំងអស់', image: IMG.hat },
  { text: 'កាបូប', image: IMG.bag },
  { text: 'ខ្សែក្រវាត់', image: IMG.belt },
  { text: 'មួក', image: IMG.hat },
  { text: 'វ៉ែនតា', image: IMG.glasses },
  { text: 'ទំនិញរបស់ម៉ាក', image: IMG.skin },
];

const SHOE_ITEMS = [
  { text: 'មើលទាំងអស់', image: IMG.shoe },
  { text: 'ស្បែកជើងកីឡា', image: IMG.shoe2 },
  { text: 'ស្បែកជើងសិក', image: IMG.shoe1 },
  { text: 'ស្បែកជើងប៉ាតា', image: IMG.shoe3 },
  { text: 'ស្រោមជើង', image: IMG.shoe },
];

const COLLECTION_ITEMS = [
  { text: 'មើលទាំងអស់', image: IMG.e },
  { text: 'Clock It', image: IMG.b },
  { text: 'Oxfit Atelier', image: IMG.c },
  { text: 'Through The Mist', image: IMG.a },
  { text: 'The Swagger Syndrome', image: IMG.d },
  { text: 'Retro Resort ’26', image: IMG.f },
  { text: "Resort'26", image: IMG.g },
  { text: 'Hello Kitty', image: IMG.c },
  { text: 'Buddy Club', image: IMG.e },
];

const SUB_MENUS = [
  { key: 'brand', label: 'Shop By Brand', type: 'text', items: BRANDS.map((text) => ({ text })) },
  { key: 'new', label: 'ទំនិញចូលថ្មី', type: 'image', items: NEW_ITEMS },
  { key: 'clothing', label: 'សម្លៀកបំពាក់', type: 'image', items: CLOTHING_ITEMS },
  { key: 'accessories', label: 'គ្រឿងតុបតែងលម្អ', type: 'image', items: ACCESSORY_ITEMS },
  { key: 'shoes', label: 'ស្បែកជើង', type: 'image', items: SHOE_ITEMS },
  { key: 'collections', label: 'ជ្រើសរើសទិញតាមខូលិកសិន', type: 'image', items: COLLECTION_ITEMS },
  {
    key: 'sale',
    label: 'Sale',
    red: true,
    type: 'mega',
    sections: ['new', 'clothing', 'accessories', 'shoes', 'collections'],
  },
];

/* One row in a dropdown */
const MenuItem = ({ item, type, red, truncate, onClick }) => (
  <a
    href="#"
    onClick={(e) => {
      e.preventDefault();
      onClick();
    }}
    className="group flex items-center gap-3 py-1 min-w-0"
  >
    {type === 'image' && (
      <span className="w-11 h-11 rounded-full overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-100">
        <img
          src={item.image}
          alt={item.text}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-300"
        />
      </span>
    )}
    <span
      className={`text-[15px] group-hover:underline ${red ? 'text-red-500' : 'text-gray-900'} ${
        truncate ? 'truncate' : ''
      } ${type === 'text' ? 'tracking-wide' : ''}`}
    >
      {item.text}
    </span>
  </a>
);

/* ------------------------------------------------------------------ */
/*  Search helpers                                                     */
/* ------------------------------------------------------------------ */
const SECTION_ROUTE = {
  PopularProduct: 'product',
  styleEveryday: 'styleEveryday',
  collection: 'collection',
  newBrand: 'newBrand',
};

// remembers keyword + picked card + page so "Back" returns to the same results
const SEARCH_RETURN_KEY = 'zando_search_return';

// Turn every product section of Products.json into one flat, searchable list
const buildIndex = (data) => {
  if (!data) return [];
  const sections = ['PopularProduct', 'styleEveryday', 'collection', 'newBrand'];
  const seen = new Set();
  const out = [];

  sections.forEach((section) => {
    (Array.isArray(data[section]) ? data[section] : []).forEach((p) => {
      const key = `${section}-${p.id}`;
      if (seen.has(key)) return;
      seen.add(key);

      // Only plain-text colour names are searchable (skip Tailwind "bg-..." classes)
      const colorNames = (p.colors || []).filter((c) => !String(c).includes('bg-'));
      const haystack = [p.brand, p.name, p.description, ...colorNames, ...(p.sizes || [])]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      out.push({
        key,
        section,
        id: p.id,
        brand: p.brand,
        name: p.name,
        price: p.price,
        originalPrice: p.originalPrice,
        discount: p.discount,
        isNew: p.isNew,
        colors: p.colors || [],
        images: p.images || [],
        image: p.images?.[0] || p.cardImage || p.image,
        product: p, // full product, passed to the detail page
        haystack,
      });
    });
  });
  return out;
};

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const Highlight = ({ text = '', terms }) => {
  if (!terms.length) return <>{text}</>;
  const parts = String(text).split(new RegExp(`(${terms.map(escapeRegExp).join('|')})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="bg-yellow-200 text-black rounded-sm px-0.5">{part}</mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
};

/* colour swatches (same idea as Popular Product) */
const SWATCH = {
  black: '#000', white: '#fff', beige: '#e3c7b3', navy: '#000080',
  blue: '#1e3a8a', gray: '#6b7280', grey: '#6b7280', brown: '#6b4423',
  khaki: '#8b7355', green: '#166534', red: '#dc2626',
};
const Swatch = ({ color }) =>
  String(color).includes('bg-') ? (
    <div className={`w-3.5 h-3.5 ${color}`} />
  ) : (
    <div
      title={color}
      className="w-3.5 h-3.5 border border-gray-300"
      style={{ backgroundColor: SWATCH[String(color).toLowerCase()] || '#9ca3af' }}
    />
  );

/* ------------------------------------------------------------------ */
/*  Header                                                             */
/* ------------------------------------------------------------------ */
const Header = ({ onNavigateHome, data }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [hideSubNav, setHideSubNav] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [pickedKey, setPickedKey] = useState(null);
  const [fetched, setFetched] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);

  const headerRef = useRef(null);
  const searchInputRef = useRef(null);
  const lastScrollRef = useRef(0);

  /* ----- live cart badge (reads zando_cart from localStorage) ----- */
  useEffect(() => {
    const updateCart = () => {
      try {
        const cart = JSON.parse(localStorage.getItem('zando_cart') || '[]');
        setCartCount(cart.reduce((sum, item) => sum + (item.qty || 1), 0));
      } catch {
        setCartCount(0);
      }
    };

    updateCart();
    window.addEventListener('cart-updated', updateCart);
    window.addEventListener('storage', updateCart);
    return () => {
      window.removeEventListener('cart-updated', updateCart);
      window.removeEventListener('storage', updateCart);
    };
  }, []);

  /* ----- data: use the prop if given, otherwise load Products.json ----- */
  useEffect(() => {
    if (data) return;
    fetch('/Products.json')
      .then((r) => r.json())
      .then(setFetched)
      .catch((err) => console.error('Header search load error:', err));
  }, [data]);

  const index = useMemo(() => buildIndex(data || fetched), [data, fetched]);

  /* ----- hide sub nav on scroll ----- */
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const last = lastScrollRef.current;
      if (y > last && y > 100) {
        setHideSubNav(true);
        setActiveMenu(null);
      } else if (y < last) {
        setHideSubNav(false);
      }
      lastScrollRef.current = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ----- close dropdown on outside click / Escape ----- */
  useEffect(() => {
    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setActiveMenu(null);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setSearchOpen(false);
        setCartOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  /* ----- lock page scroll + focus input while search is open ----- */
  useEffect(() => {
    if (!searchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => searchInputRef.current?.focus(), 350);
    return () => {
      document.body.style.overflow = prev;
      clearTimeout(t);
    };
  }, [searchOpen]);

  /* ----- coming back (Back button): reopen search with the same keyword + card ----- */
  useEffect(() => {
    const raw = sessionStorage.getItem(SEARCH_RETURN_KEY);
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      if (saved.key === location.key) {
        sessionStorage.removeItem(SEARCH_RETURN_KEY);
        setQuery(saved.query);
        setPickedKey(saved.pickedKey || null);
        setSearchOpen(true);
      }
    } catch {
      sessionStorage.removeItem(SEARCH_RETURN_KEY);
    }
  }, [location.key]);

  const openSearch = () => {
    setActiveMenu(null);
    setSearchOpen(true);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery('');
    setPickedKey(null);
  };

  // typing, clearing or choosing a brand resets the picked card
  const updateQuery = (v) => {
    setQuery(v);
    setPickedKey(null);
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    sessionStorage.removeItem(SEARCH_RETURN_KEY);
    closeSearch();
    if (typeof onNavigateHome === 'function') onNavigateHome();
    else navigate('/');
  };

  /* ----- search results ----- */
  const terms = useMemo(
    () => query.trim().toLowerCase().split(/\s+/).filter(Boolean),
    [query]
  );

  const results = useMemo(() => {
    if (!terms.length) return [];

    // a suggestion was clicked: show only that card
    if (pickedKey) return index.filter((i) => i.key === pickedKey);

    // the full product name was typed: show only exact matches
    const q = query.trim().toLowerCase();
    const exact = index.filter((i) => (i.name || '').toLowerCase() === q);
    if (exact.length) return exact;

    // otherwise normal keyword search
    return index.filter((item) => terms.every((t) => item.haystack.includes(t)));
  }, [terms, index, pickedKey, query]);

  // Product suggestions on the left (one per unique name + price)
  const suggestions = useMemo(() => {
    const seen = new Set();
    const list = [];
    results.forEach((r) => {
      const k = `${r.name}|${r.price}`;
      if (r.name && !seen.has(k)) {
        seen.add(k);
        list.push(r);
      }
    });
    return list.slice(0, 8);
  }, [results]);

  // Brands shown before the user types anything
  const brandChips = useMemo(
    () => [...new Set(index.map((i) => i.brand).filter(Boolean))].slice(0, 8),
    [index]
  );

  const handleResultClick = (item) => {
    const base = SECTION_ROUTE[item.section];
    if (!base) return;
    sessionStorage.setItem(
      SEARCH_RETURN_KEY,
      JSON.stringify({ query, pickedKey, key: location.key })
    );
    setSearchOpen(false); // hide search but keep the query
    navigate(`/${base}/${item.id}`, {
      state: { product: item.product, source: item.section },
    });
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const activeData = SUB_MENUS.find((m) => m.key === activeMenu);

  return (
    <header
      ref={headerRef}
      className="w-full font-khmer fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-none"
    >
      {/* 1. Promo Bar */}
      <div className="bg-black text-white text-[11px] md:text-[13px] font-medium py-2 px-4 text-center flex justify-center items-center gap-2 overflow-hidden">
        <span className="text-lg md:text-xl flex-shrink-0 leading-none">💸</span>
        <span className="truncate">
          សន្សំ $4 ប្រើកូដ "DEC40FF" ចំណាយអស់ $35 | សន្សំ $8 ប្រើកូដ "DEC80FF" ចំណាយអស់ $35
        </span>
        <span className="text-lg md:text-xl flex-shrink-0 leading-none">💸</span>
      </div>

      {/* 2. Main Nav */}
      <div className="bg-white border-b border-gray-100 w-full">
        <div className="w-full px-6 md:px-10 h-20 flex items-center justify-between gap-4">
          {/* Left: Categories */}
          <nav className="hidden lg:flex items-center gap-8 text-[15px] font-bold tracking-wide text-black">
            <a href="#" onClick={(e) => e.preventDefault()} className="border-b-2 border-black pb-0.5">បុរស</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gray-600 transition-colors">នារី</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-pink-500 hover:text-pink-600 transition-colors">BEAUTY</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gray-600 transition-colors">កុមារ</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gray-600 transition-colors">LIFESTYLE</a>
          </nav>

          {/* Center: Logo */}
          <div className="flex-shrink-0 absolute left-1/2 -translate-x-1/2">
            <a
              href="/"
              onClick={handleLogoClick}
              className="text-4xl font-black italic tracking-tighter text-black block font-sans"
            >
              ZANDO.
            </a>
          </div>

          {/* Right: Utilities */}
          <div className="flex items-center gap-3 md:gap-6 ml-auto">
            <div className="hidden md:block w-6 h-6 rounded-full overflow-hidden border border-gray-200 flex-shrink-0">
              <img src="https://flagcdn.com/w40/kh.png" alt="Cambodia" className="w-full h-full object-cover" />
            </div>

            {/* Search box (opens the full-screen search) */}
            <div className="hidden md:flex items-center relative">
              <Search className="absolute left-3 w-4 h-4 text-gray-400 pointer-events-none" />
              <input
                type="text"
                readOnly
                placeholder="ស្វែងរក"
                onClick={openSearch}
                onFocus={openSearch}
                className="pl-9 pr-4 py-2 w-48 lg:w-72 border border-gray-300 rounded-md text-sm cursor-text focus:outline-none focus:border-black transition-colors"
              />
            </div>
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search"
              className="p-1 hover:text-gray-600 md:hidden"
            >
              <Search className="w-6 h-6 text-black stroke-[1.5]" />
            </button>

            <button type="button" className="p-1 hover:text-gray-600"><User className="w-6 h-6 text-black stroke-[1.5]" /></button>
            <button type="button" className="p-1 hover:text-gray-600 hidden sm:block"><Bell className="w-6 h-6 text-black stroke-[1.5]" /></button>

            {/* Cart button with live badge: opens the drawer only when clicked */}
            <button
              type="button"
              aria-label="Cart"
              onClick={() => setCartOpen(true)}
              className="p-1 hover:text-gray-600 relative"
            >
              <ShoppingBag className="w-6 h-6 text-black stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-red-600 text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center leading-none">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Sub Nav (hides on scroll) */}
      <div
        className={`bg-white border-b border-gray-200 overflow-hidden transition-all duration-300 ease-in-out w-full ${
          hideSubNav ? 'h-0 opacity-0 border-transparent' : 'h-12 opacity-100'
        }`}
      >
        <div className="w-full px-6 md:px-10 h-12 flex items-center gap-8 overflow-x-auto no-scrollbar text-[14px] text-black whitespace-nowrap">
          {SUB_MENUS.map((menu) => {
            const isOpen = activeMenu === menu.key;
            return (
              <button
                key={menu.key}
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActiveMenu(isOpen ? null : menu.key)}
                className={`flex items-center gap-1 cursor-pointer hover:underline ${
                  menu.red ? 'text-red-500' : 'text-black'
                }`}
              >
                <span>{menu.label}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Dropdown panel */}
      {activeData && !hideSubNav && (
        <>
          {/* dim background, click to close */}
          <div
            className="absolute top-full left-0 right-0 h-screen bg-black/30"
            onClick={() => setActiveMenu(null)}
          />
          <div className="absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg max-h-[calc(100vh-170px)] overflow-y-auto">
            <div className="w-full px-6 md:px-10 py-6">
              {activeData.type === 'mega' ? (
                <div
                  className="grid gap-x-10 gap-y-8 overflow-x-auto no-scrollbar"
                  style={{ gridTemplateColumns: `repeat(${activeData.sections.length}, minmax(320px, 1fr))` }}
                >
                  {activeData.sections.map((k) => {
                    const sec = SUB_MENUS.find((m) => m.key === k);
                    if (!sec) return null;
                    return (
                      <div key={k} className="min-w-0">
                        <h4 className="text-[15px] text-gray-900 mb-4">{sec.label}</h4>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                          {sec.items.map((item) => (
                            <MenuItem
                              key={item.text}
                              item={item}
                              type="image"
                              red
                              truncate
                              onClick={() => setActiveMenu(null)}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div
                  className={`grid gap-x-8 w-fit max-w-full ${
                    activeData.type === 'text' ? 'gap-y-5' : 'gap-y-3'
                  }`}
                  style={{
                    gridTemplateColumns:
                      activeData.type === 'text'
                        ? 'repeat(2, minmax(240px, 300px))'
                        : 'repeat(2, minmax(220px, 280px))',
                  }}
                >
                  {activeData.items.map((item) => (
                    <MenuItem
                      key={item.text}
                      item={item}
                      type={activeData.type}
                      onClick={() => setActiveMenu(null)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* 5. Full-screen search (slides down from the top) */}
      <div
        aria-hidden={!searchOpen}
        className={`fixed inset-0 z-[100] bg-white flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          searchOpen ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
      >
        {/* top bar */}
        <div className="border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-20 flex items-center gap-4">
            <Search className="w-5 h-5 text-gray-500 flex-shrink-0" />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
              placeholder="ស្វែងរកផលិតផល ម៉ាក ឬពណ៌..."
              className="flex-1 min-w-0 text-lg md:text-2xl text-black placeholder-gray-400 bg-transparent focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  updateQuery('');
                  searchInputRef.current?.focus();
                }}
                className="text-sm text-gray-500 hover:text-black underline whitespace-nowrap"
              >
                សម្អាត
              </button>
            )}
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-black" />
            </button>
          </div>
        </div>

        {/* body */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8">
            {/* nothing typed yet */}
            {!terms.length && (
              <div>
                <p className="text-sm font-bold text-black mb-4">ម៉ាកពេញនិយម</p>
                <div className="flex flex-wrap gap-2">
                  {brandChips.map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => updateQuery(brand)}
                      className="px-4 py-2 border border-gray-300 text-sm text-black hover:border-black hover:bg-black hover:text-white transition-colors"
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* typed, but nothing matches */}
            {terms.length > 0 && results.length === 0 && (
              <div className="py-16 text-center">
                <p className="text-lg font-bold text-black mb-2">រកមិនឃើញលទ្ធផលសម្រាប់ "{query}"</p>
                <p className="text-sm text-gray-500">សូមសាកល្បងពាក្យផ្សេង ឬពិនិត្យការសរសេរម្តងទៀត។</p>
              </div>
            )}

            {/* matches */}
            {results.length > 0 && (
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                {/* product suggestions */}
                <div className="w-full lg:w-72 flex-shrink-0">
                  <p className="text-sm font-bold text-black mb-3">ការស្នើសុំ</p>
                  <ul className="space-y-1">
                    {suggestions.map((s) => (
                      <li key={s.key}>
                        <button
                          type="button"
                          onClick={() => {
                            setQuery(s.name);
                            setPickedKey(s.key);
                          }}
                          className="w-full text-left py-1.5 text-[15px] text-gray-800 hover:underline"
                        >
                          <Highlight text={s.name} terms={terms} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* product results (same card style as Popular / Style Everyday) */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-500 mb-4">
                    រកឃើញ <span className="font-bold text-black">{results.length}</span> ផលិតផល
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
                    {results.map((item) => {
                      const second = item.images?.[1];
                      const hasSecond = second && second !== item.image;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => handleResultClick(item)}
                          className="group/card text-left flex flex-col"
                        >
                          <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-50 mb-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              loading="lazy"
                              className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-out ${
                                hasSecond
                                  ? 'opacity-100 group-hover/card:opacity-0 group-hover/card:scale-110'
                                  : 'group-hover/card:scale-105'
                              }`}
                            />
                            {hasSecond && (
                              <img
                                src={second}
                                alt={`${item.name} alternate`}
                                loading="lazy"
                                className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-all duration-700 ease-out group-hover/card:opacity-100 group-hover/card:scale-110"
                              />
                            )}
                            {item.isNew && (
                              <div className="absolute top-0 left-0 bg-black/90 text-white text-[11px] font-bold px-2 py-1 flex items-center gap-1 z-10">
                                <Sun className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                New In
                              </div>
                            )}
                            {item.discount && (
                              <div className="absolute bottom-0 left-0 bg-[#e31e24] text-white text-[11px] md:text-xs font-bold px-2 py-0.5 z-10">
                                {item.discount}
                              </div>
                            )}
                            <span className="absolute bottom-2 right-2 z-10 p-1">
                              <Heart className="w-5 h-5 text-black stroke-[1.5]" />
                            </span>
                          </div>

                          <span className="text-xs md:text-sm text-gray-800 font-semibold mb-1 uppercase tracking-wide">
                            <Highlight text={item.brand} terms={terms} />
                          </span>
                          <span className="text-sm text-gray-700 leading-tight mb-2 line-clamp-1">
                            <Highlight text={item.name} terms={terms} />
                          </span>
                          <span className="flex items-center gap-2 mb-2">
                            <span
                              className={`text-[15px] font-bold ${
                                item.discount ? 'text-red-600' : 'text-black'
                              }`}
                            >
                              {item.price}
                            </span>
                            {item.originalPrice && (
                              <span className="text-xs text-gray-400 line-through">
                                {item.originalPrice}
                              </span>
                            )}
                          </span>
                          {item.colors.length > 0 && (
                            <span className="flex flex-wrap gap-1">
                              {item.colors.map((c, i) => (
                                <Swatch key={i} color={c} />
                              ))}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 6. Cart drawer (slides in right -> left, only when the bag icon is clicked) */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          sessionStorage.removeItem(SEARCH_RETURN_KEY);
          setCartOpen(false);
          navigate('/checkout');
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }}
      />
    </header>
  );
};

export default Header;