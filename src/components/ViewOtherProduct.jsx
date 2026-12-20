import React from 'react';

const ViewOtherProduct = ({ data }) => {
  const categories = data || [];

  if (categories.length === 0) return null;

  return (
    <section className="w-full bg-white py-10 md:py-14 font-khmer">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-black">
            មើលប្រភេទទំនិញផ្សេងៗទៀត
          </h2>
        </div>

        <hr className="border-t border-gray-200 mb-8" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {categories.map((category) => (
            <div key={category.id} className="group cursor-pointer flex flex-col items-center">
              <div className="w-full aspect-square overflow-hidden bg-gray-100 mb-3">
                <img
                  src={category.image}
                  alt={category.alt}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-center text-lg md:text-xl font-medium text-black mt-1">
                {category.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ViewOtherProduct;