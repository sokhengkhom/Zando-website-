import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CategoryProduct = () => {
  // 1. Added state to handle pagination (just for visual feedback)
  const [currentPage, setCurrentPage] = useState(0);

  // 2. Total 8 categories (4 for Page 1, 4 for Page 2)
  const allCategories = [
    // --- PAGE 1 (Matches your screenshot) ---
    {
      title: 'បែបសម័យ', // Casual (Matches screenshot text)
      src: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop', 
      alt: 'Casual Wear'
    },
    {
      title: 'រដូវរងា', // Winter (Matches screenshot text)
      src: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=800&auto=format&fit=crop', 
      alt: 'Winter Wear'
    },
    {
      title: 'កីឡា', // Sports (Matches screenshot text)
      src: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=800&auto=format&fit=crop', 
      alt: 'Sports Wear'
    },
    {
      title: 'ហ្លូលីកស៊ីន', // Classic (Matches screenshot text)
      src: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop', 
      alt: 'Classic Formal'
    },
    
    // --- PAGE 2 (The 4 NEW images you requested) ---
    {
      title: 'សម្លៀកបំពាក់បុរស', // Men's Apparel
      src: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=800&auto=format&fit=crop', 
      alt: 'Men Apparel'
    },
    {
      title: 'ស្ទីតវ៉ែរ', // Streetwear
      src: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=800&auto=format&fit=crop', 
      alt: 'Streetwear'
    },
    {
      title: 'ស្បែកជើង', // Sneakers / Shoes
      src: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop', 
      alt: 'Sneakers'
    },
    {
      title: 'គ្រឿងបន្លាស់', // Accessories (Bags/Watches)
      src: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop', 
      alt: 'Accessories'
    }
  ];

  // 3. Logic to switch between Page 1 and Page 2
  const itemsPerPage = 4;
  const displayedCategories = allCategories.slice(
    currentPage * itemsPerPage, 
    (currentPage + 1) * itemsPerPage
  );

  // Handlers for arrows
  const nextPage = () => setCurrentPage(1);
  const prevPage = () => setCurrentPage(0);

  return (
    <section className="w-full bg-white py-8 md:py-12 font-khmer">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        
        {/* Header Section with Title and Arrows */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <h2 className="text-2xl md:text-4xl font-bold text-black">
            ទិញទំនិញតាមប្រភេទ
          </h2>
          
          {/* Navigation Arrows */}
          <div className="flex items-center gap-1">
            <button 
              onClick={prevPage}
              disabled={currentPage === 0}
              className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center transition-colors ${currentPage === 0 ? 'bg-gray-200 cursor-not-allowed' : 'bg-black hover:bg-gray-800'}`}
            >
              <ChevronLeft className={`w-5 h-5 ${currentPage === 0 ? 'text-gray-400' : 'text-white'}`} strokeWidth={3} />
            </button>
            <button 
              onClick={nextPage}
              disabled={currentPage === 1}
              className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center transition-colors ${currentPage === 1 ? 'bg-gray-200 cursor-not-allowed' : 'bg-black hover:bg-gray-800'}`}
            >
              <ChevronRight className={`w-5 h-5 ${currentPage === 1 ? 'text-gray-400' : 'text-white'}`} strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* Divider Line */}
        <hr className="border-t border-gray-200 mb-8" />

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {displayedCategories.map((category, index) => (
            <div key={index} className="group cursor-pointer">
              {/* Image Container */}
              <div className="overflow-hidden aspect-[3/4] bg-gray-100 mb-4">
                <img
                  src={category.src}
                  alt={category.alt}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              {/* Category Title */}
              <h3 className="text-center text-lg md:text-xl font-medium text-black">
                {category.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Pagination Dots (Now clickable) */}
        <div className="flex justify-center items-center gap-2 mt-10">
          <button 
            onClick={() => setCurrentPage(0)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${currentPage === 0 ? 'bg-black' : 'bg-gray-300'}`}
            aria-label="Page 1"
          ></button>
          <button 
            onClick={() => setCurrentPage(1)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${currentPage === 1 ? 'bg-black' : 'bg-gray-300'}`}
            aria-label="Page 2"
          ></button>
        </div>

      </div>
    </section>
  );
};

export default CategoryProduct;