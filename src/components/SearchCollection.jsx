import React from 'react';

const SearchCollection = ({ data }) => {
  const collections = data || [];

  if (collections.length === 0) return null;

  return (
    <section className="w-full bg-white py-10 md:py-14 font-khmer">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black tracking-wide">
            ស្វែងរកតាមខុលីកសិនផ្សេងៗ
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {collections.map((item) => (
            <div
              key={item.id}
              className="group relative w-full aspect-[4/3] md:aspect-[1.3] overflow-hidden rounded-lg cursor-pointer bg-gray-900"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 pointer-events-none"></div>

              <div className="absolute bottom-0 left-0 p-6 md:p-8 flex flex-col justify-end w-full">
                <h3 className="text-white font-bold text-xl md:text-2xl uppercase tracking-wider mb-1">
                  {item.brand}
                </h3>
                <p className="text-white/90 text-xs md:text-sm font-medium tracking-wide">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SearchCollection;