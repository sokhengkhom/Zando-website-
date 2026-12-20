import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#111111] text-white font-khmer py-12 md:py-16">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">

        {/* 5-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">

          {/* Column 1: ZANDO App */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold mb-2">ZANDO App</h3>
            <div className="flex items-center gap-3">
              {/* QR Code Placeholder */}
              <div className="bg-white p-1 w-24 h-24 flex-shrink-0">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://zando.asia"
                  alt="QR Code"
                  className="w-full h-full object-contain"
                />
              </div>
              {/* App Store Buttons */}
              <div className="flex flex-col gap-2">
                {/* Google Play Button */}
                <a
                  href="https://play.google.com/store/apps/details?id=com.zando"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-black border border-gray-600 rounded-md px-2 py-1 flex items-center gap-2 hover:bg-gray-900 transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                  <div className="flex flex-col leading-none">
                    <span className="text-[8px] text-gray-400">GET IT ON</span>
                    <span className="text-xs font-semibold">Google Play</span>
                  </div>
                </a>
                {/* App Store Button */}
                <a
                  href="https://apps.apple.com/kh/app/zando/id000000000"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-black border border-gray-600 rounded-md px-2 py-1 flex items-center gap-2 hover:bg-gray-900 transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.4 12.36,4.26 13,3.5Z" />
                  </svg>
                  <div className="flex flex-col leading-none">
                    <span className="text-[8px] text-gray-400">Download on the</span>
                    <span className="text-xs font-semibold">App Store</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Customer Service */}
          <div className="flex flex-col gap-3">
            <h4 className="text-base font-bold mb-2">សេវាកម្មអតិថិជន</h4>
            <button
              type="button"
              className="text-left text-sm text-gray-300 hover:text-white transition-colors"
            >
              ផ្នែកទំនិញ
            </button>
            <button
              type="button"
              className="text-left text-sm text-gray-300 hover:text-white transition-colors"
            >
              សៀវភៅណែនាំទំហំសម្លៀកបំពាក់
            </button>
            <button
              type="button"
              className="text-left text-sm text-gray-300 hover:text-white transition-colors"
            >
              គោលការណ៍ដោះដូរទំនិញ
            </button>
            <button
              type="button"
              className="text-left text-sm text-gray-300 hover:text-white transition-colors"
            >
              គោលការណ៍ដឹកជញ្ជូន
            </button>
            <button
              type="button"
              className="text-left text-sm text-gray-300 hover:text-white transition-colors"
            >
              របៀបបង់ប្រាក់
            </button>
          </div>

          {/* Column 3: Contact Us */}
          <div className="flex flex-col gap-3">
            <h4 className="text-base font-bold mb-2">ទំនាក់ទំនងយើងខ្ញុំ</h4>
            <p className="text-sm text-gray-300">+855 81 999 716 (Smart)</p>
            <p className="text-sm text-gray-300">+855 61 330 330 (Cellcard)</p>
            <p className="text-sm text-gray-300">customer.care@zandokh.com</p>
            <p className="text-sm text-gray-300">ជំនួយការតាម Telegram</p>
            <p className="text-sm text-gray-300">ZANDO Career (Telegram)</p>
          </div>

          {/* Column 4: Follow Us */}
          <div className="flex flex-col gap-3">
            <h4 className="text-base font-bold mb-2">តាមដានយើងខ្ញុំ</h4>
            <a
              href="https://facebook.com/zandokh"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              Facebook
            </a>
            <a
              href="https://instagram.com/zandokh"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://tiktok.com/@zandokh"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              TikTok
            </a>
            <a
              href="https://youtube.com/@zandokh"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              Youtube
            </a>
          </div>

          {/* Column 5: Payment Methods */}
          <div className="flex flex-col gap-4">
            <h4 className="text-base font-bold mb-2">មធ្យោបាយទូទាត់ប្រាក់</h4>

            {/* Payment Logos Grid (Using generic placeholders - replace with real images if needed) */}
            <div className="flex flex-wrap gap-2 items-center">
              {/* ABA Logo Placeholder */}
              <div className="bg-[#00529c] text-white text-[10px] font-bold px-2 py-1 rounded-sm">ABA</div>
              {/* KHQR Logo Placeholder */}
              <div className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm">KHQR</div>
              {/* VISA Logo Placeholder */}
              <div className="bg-white text-blue-800 text-[10px] font-bold px-2 py-1 rounded-sm italic">VISA</div>
              {/* Mastercard Placeholder */}
              <div className="bg-white text-red-600 text-[10px] font-bold px-2 py-1 rounded-sm">MC</div>
              {/* UnionPay Placeholder */}
              <div className="bg-white text-blue-600 text-[10px] font-bold px-2 py-1 rounded-sm">UP</div>
              {/* JCB Placeholder */}
              <div className="bg-white text-blue-700 text-[10px] font-bold px-2 py-1 rounded-sm">JCB</div>

              {/* Second row for payment */}
              <div className="bg-[#e31e24] text-white text-[10px] font-bold px-2 py-1 rounded-sm">Wing</div>
              <div className="bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-sm">Pi Pay</div>
              <div className="bg-white text-black text-[9px] px-2 py-1 rounded-sm flex items-center">🚚 Cash on Delivery</div>
              <div className="bg-white text-black text-[9px] px-2 py-1 rounded-sm flex items-center">🏦 Bank Transfer</div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;