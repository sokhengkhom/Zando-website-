import React from 'react';

const Partner = ({ data }) => {
  const partners = data || [];

  if (partners.length === 0) return null;

  return (
    <div className="w-full bg-white border-t border-gray-200 py-6 md:py-8">
      <div className="w-full px-6 md:px-16 flex items-center justify-between gap-4 md:gap-10 overflow-x-auto no-scrollbar">
        {partners.map((partner, index) => (
          <div key={index} className="flex-shrink-0 flex items-center justify-center">
            <img
              src={partner.src}
              alt={partner.alt}
              className="w-full max-w-[1440px] h-10 md:h-16 lg:h-20 object-contain px-4"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Partner;