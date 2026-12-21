import React, { useState, useEffect, useLayoutEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import UserLogin from './components/UserLogin';
import Header from './components/Header';
import PopularProduct from './components/PopularProduct';
import SlideShow from './components/SlideShow';
import Banner from './components/Banner';
import CategoryProduct from './components/CategoryProduct';
import Collection from './components/Collection';
import Partner from './components/Partner';
import StyleEveryday from './components/StyleEveryday';
import NewBrand from './components/NewBrand';
import ViewOtherProduct from './components/ViewOtherProduct';
import SearchCollection from './components/SearchCollection';
import PromoteCode from './components/PromoteCode';
import Footer from './components/Footer';
import CheckoutPage from './components/CheckoutPage';

const HOME_SCROLL_KEY = 'homeScrollPosition';

// each card opens a detail page under its own route
const SOURCE_ROUTE = {
  PopularProduct: 'product',
  product: 'product',
  styleEveryday: 'styleEveryday',
  collection: 'collection',
  newBrand: 'newBrand',
};

const HomePage = ({ handleProductClick, jsonData }) => {
  useLayoutEffect(() => {
    const savedScrollY = sessionStorage.getItem(HOME_SCROLL_KEY);
    if (savedScrollY !== null) {
      const targetY = parseInt(savedScrollY, 10);
      const htmlEl = document.documentElement;
      const prevBehavior = htmlEl.style.scrollBehavior;

      htmlEl.style.scrollBehavior = 'auto';
      window.scrollTo({ top: targetY, left: 0, behavior: 'instant' });

      requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, left: 0, behavior: 'instant' });
        htmlEl.style.scrollBehavior = prevBehavior;
        sessionStorage.removeItem(HOME_SCROLL_KEY);
      });
    }
  }, []);

  const popularProducts = Array.isArray(jsonData?.PopularProduct)
    ? jsonData.PopularProduct
    : [];

  const collectionProducts = Array.isArray(jsonData?.collection)
    ? jsonData.collection
    : [];

  return (
    <>
      <div className="w-full pt-[160px] lg:pt-[150px]">
        <SlideShow />
      </div>
      <Partner data={jsonData?.partners} />
      <Banner />
      <CategoryProduct />
      <PopularProduct
        products={popularProducts}
        onProductClick={(p) => handleProductClick(p, 'product')}
      />
      <StyleEveryday
        data={jsonData?.styleEveryday}
        onProductClick={handleProductClick}
      />
      <Collection
        onProductClick={handleProductClick}
        products={collectionProducts}
      />
      <NewBrand data={jsonData?.newBrand} onProductClick={handleProductClick} />
      <ViewOtherProduct data={jsonData?.categories} />
      <SearchCollection data={jsonData?.collections} />
      <PromoteCode />
      <Footer />
    </>
  );
};

const AppContent = ({ jsonData }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isCheckout = location.pathname.startsWith('/checkout');

  const handleProductClick = (product, source) => {
    const productId = typeof product === 'object' ? product?.id : product;
    if (!productId) return;

    sessionStorage.setItem(HOME_SCROLL_KEY, String(window.scrollY));

    const base = SOURCE_ROUTE[source] || 'product';
    navigate(`/${base}/${productId}`, {
      state: { product, source: source || 'product' },
    });

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const handleBackToHome = () => {
    navigate(-1);
  };

  const allProducts = Array.isArray(jsonData?.PopularProduct)
    ? jsonData.PopularProduct
    : [];

  const newBrandProducts = Array.isArray(jsonData?.newBrand)
    ? jsonData.newBrand
    : [];

  const collectionProducts = Array.isArray(jsonData?.collection)
    ? jsonData.collection
    : [];

  return (
    <div className="min-h-screen bg-white relative">
      {!isCheckout && <Header data={jsonData} />}
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                handleProductClick={handleProductClick}
                jsonData={jsonData}
              />
            }
          />

          <Route
            path="/product/:id"
            element={
              <div className="w-full pt-[160px] lg:pt-[150px]">
                <PopularProduct
                  products={allProducts}
                  onProductClick={handleProductClick}
                  onBack={handleBackToHome}
                />
              </div>
            }
          />

          <Route
            path="/newBrand/:id"
            element={
              <div className="w-full pt-[160px] lg:pt-[150px]">
                <PopularProduct
                  products={newBrandProducts}
                  onProductClick={handleProductClick}
                  onBack={handleBackToHome}
                />
              </div>
            }
          />

          <Route
            path="/collection/:id"
            element={
              <div className="w-full pt-[160px] lg:pt-[150px]">
                <PopularProduct
                  products={collectionProducts}
                  onProductClick={handleProductClick}
                  onBack={handleBackToHome}
                />
              </div>
            }
          />

          <Route
            path="/styleEveryday"
            element={
              <div className="w-full pt-[160px] lg:pt-[150px]">
                <StyleEveryday
                  data={jsonData}
                  onProductClick={handleProductClick}
                />
              </div>
            }
          />

          <Route
            path="/styleEveryday/:id"
            element={
              <div className="w-full pt-[160px] lg:pt-[150px]">
                <StyleEveryday
                  data={jsonData}
                  onProductClick={handleProductClick}
                />
              </div>
            }
          />

          <Route
            path="/checkout"
            element={
              <CheckoutPage
                onGuest={() => console.log('guest checkout')}
                onLoggedIn={(user) => console.log('logged in', user)}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  const [showHomepage, setShowHomepage] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [jsonData, setJsonData] = useState(null);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    fetch('/Products.json')
      .then((res) => res.json())
      .then((data) => {
        setJsonData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load products:', err);
        setIsLoading(false);
      });

    const hasVisited = localStorage.getItem('has_selected_locale');
    if (hasVisited === 'true') {
      setShowHomepage(true);
    }
  }, []);

  const handleContinue = () => {
    localStorage.setItem('has_selected_locale', 'true');
    setShowHomepage(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center font-khmer">
        <h2 className="text-xl font-bold">Loading...</h2>
      </div>
    );
  }

  if (!showHomepage) {
    return <UserLogin onContinue={handleContinue} />;
  }

  return (
    <Router>
      <AppContent jsonData={jsonData} />
    </Router>
  );
}

export default App;