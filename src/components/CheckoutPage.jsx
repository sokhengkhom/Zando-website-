import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ChevronDown } from 'lucide-react';

const PROVINCES = [
  'Phnom Penh', 'Banteay Meanchey', 'Battambang', 'Kampong Cham', 'Kampong Chhnang',
  'Kampong Speu', 'Kampong Thom', 'Kampot', 'Kandal', 'Kep', 'Koh Kong', 'Kratie',
  'Mondulkiri', 'Oddar Meanchey', 'Pailin', 'Preah Sihanouk', 'Preah Vihear', 'Prey Veng',
  'Pursat', 'Ratanakiri', 'Siem Reap', 'Stung Treng', 'Svay Rieng', 'Takeo', 'Tboung Khmum',
];

const inputCls =
  'w-full border border-gray-200 rounded-md px-4 py-3 text-[15px] text-black placeholder-gray-400 focus:outline-none focus:border-black transition-colors';
const labelCls = 'block text-sm text-gray-500 mb-2';

const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" className="w-6 h-6">
    <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7">
    <circle cx="12" cy="12" r="12" fill="#1877F2" />
    <path fill="#fff" d="M16.7 15.5l.5-3.5h-3.3V9.8c0-1 .5-1.9 2-1.9h1.5V4.9s-1.4-.2-2.7-.2c-2.7 0-4.5 1.7-4.5 4.7V12H7.2v3.5h3V24h3.7v-8.5h2.8z" />
  </svg>
);

const PhoneField = ({ value, onChange, placeholder = 'Enter mobile phone' }) => (
  <div className="flex gap-3">
    <div className="relative w-[150px] shrink-0">
      <img
        src="https://flagcdn.com/w40/kh.png"
        alt="Cambodia"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-4 object-cover pointer-events-none"
      />
      <select className={`${inputCls} appearance-none pl-12 pr-8 cursor-pointer`} defaultValue="+855">
        <option>+855</option>
        <option>+66</option>
        <option>+84</option>
        <option>+1</option>
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
    </div>
    <input
      type="tel"
      inputMode="numeric"
      value={value}
      onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, ''))}
      placeholder={placeholder}
      className={inputCls}
    />
  </div>
);

const PasswordField = ({ value, onChange }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        type={show ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter password"
        className={`${inputCls} pr-12`}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? 'Hide password' : 'Show password'}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-black"
      >
        {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
      </button>
    </div>
  );
};

const CheckoutPage = ({ onGuest, onLoggedIn }) => {
  const navigate = useNavigate();
  const [tab, setTab] = useState('login'); // 'login' | 'register'
  const [error, setError] = useState('');

  // login
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  // register
  const [gender, setGender] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [city, setCity] = useState('');
  const [agree, setAgree] = useState(false);

  const switchTab = (t) => {
    setTab(t);
    setError('');
  };

  const submitLogin = (e) => {
    e.preventDefault();
    if (!phone || !password) return setError('Please enter your phone number and password.');
    setError('');
    onLoggedIn?.({ phone });
  };

  const submitRegister = (e) => {
    e.preventDefault();
    if (!gender || !firstName || !lastName || !regPhone || !regPassword || !city)
      return setError('Please fill in all fields.');
    if (!agree) return setError('Please agree to the Terms and Conditions.');
    setError('');
    onLoggedIn?.({ phone: regPhone, firstName, lastName });
  };

  const openTerms = () => {
    // TODO: navigate to /terms or open a Terms modal
    navigate('/terms');
  };

  return (
    <div className="min-h-screen bg-white font-khmer">
      {/* logo */}
      <div className="border-t border-gray-200 pt-1 pb-4 text-center">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="inline-block text-4xl font-black italic tracking-tighter text-black font-sans"
        >
          ZANDO.
        </a>
      </div>

      <div className="max-w-[1460px] mx-auto px-4 md:px-8">
        {/* title bar */}
        <div className="bg-[#f8f9fa] py-8 text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Proceed to checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 mt-10 pb-16">
          {/* LEFT: guest */}
          <div className="lg:pr-12 lg:border-r border-gray-200 pb-10 lg:pb-0">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">Guest Checkout</h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              You can checkout without creating an account by choosing the "continue as guest"
              option. You will still be able to track your order.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Remark: Choosing "Continue as guest" will not be eligible for $5 FREE Voucher and
              loyalty points. If you are an existing ZANDO Member please register to earn more
              points when shopping online.
            </p>
            <button
              type="button"
              onClick={() => onGuest?.()}
              className="w-full bg-[#202328] text-white font-bold py-4 hover:bg-black transition-colors"
            >
              Continue as guest
            </button>
          </div>

          {/* RIGHT: login / register */}
          <div className="lg:pl-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Already have an account? Login
            </h2>

            {/* tabs */}
            <div className="flex border-b border-gray-200 mb-6">
              {['login', 'register'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => switchTab(t)}
                  className={`px-5 pb-3 text-[15px] font-medium tracking-wide uppercase border-b-2 -mb-px transition-colors ${
                    tab === t
                      ? 'border-gray-400 text-black'
                      : 'border-transparent text-gray-500 hover:text-black'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {error && (
              <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded px-4 py-2">
                {error}
              </p>
            )}

            {/* LOGIN */}
            {tab === 'login' && (
              <form onSubmit={submitLogin} className="space-y-5">
                <div>
                  <label className={labelCls}>Mobile phone</label>
                  <PhoneField value={phone} onChange={setPhone} />
                </div>
                <div>
                  <label className={labelCls}>Password</label>
                  <PasswordField value={password} onChange={setPassword} />
                </div>
                <div className="text-right">
                  <button type="button" className="text-sm text-red-700 hover:underline">
                    Forgot password?
                  </button>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#202328] text-white font-bold py-3.5 hover:bg-black transition-colors"
                >
                  LOGIN
                </button>

                <Divider />
                <div className="flex justify-center gap-5">
                  <SocialButton><GoogleIcon /></SocialButton>
                  <SocialButton><FacebookIcon /></SocialButton>
                </div>
                <p className="text-center text-sm text-gray-800">
                  New to ZANDO?{' '}
                  <button type="button" onClick={() => switchTab('register')} className="hover:underline">
                    Register
                  </button>
                </p>
              </form>
            )}

            {/* REGISTER */}
            {tab === 'register' && (
              <form onSubmit={submitRegister} className="space-y-5">
                <div>
                  <label className={labelCls}>Gender</label>
                  <div className="flex items-center gap-6">
                    {['Male', 'Female'].map((g) => (
                      <label key={g} className="flex items-center gap-2 cursor-pointer text-[15px]">
                        <input
                          type="radio"
                          name="gender"
                          checked={gender === g}
                          onChange={() => setGender(g)}
                          className="w-5 h-5 accent-black"
                        />
                        {g}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>First Name</label>
                    <input
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Enter first name"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Last Name</label>
                    <input
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Enter last name"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Telephone</label>
                  <PhoneField value={regPhone} onChange={setRegPhone} />
                </div>

                <div>
                  <label className={labelCls}>Password</label>
                  <PasswordField value={regPassword} onChange={setRegPassword} />
                </div>

                <div>
                  <label className={labelCls}>City/Province (Cambodia)</label>
                  <div className="relative">
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={`${inputCls} appearance-none pr-10 cursor-pointer`}
                    >
                      <option value=""></option>
                      {PROVINCES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                </div>

                {/* Terms checkbox: text in a <label>, link as a sibling <button> */}
                <div className="flex items-start gap-3 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    id="agree-terms"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="mt-0.5 w-5 h-5 accent-black cursor-pointer"
                  />
                  <div>
                    <label htmlFor="agree-terms" className="cursor-pointer">
                      I have read and agree to the{' '}
                    </label>
                    <button
                      type="button"
                      onClick={openTerms}
                      className="text-blue-700 underline hover:text-blue-900"
                    >
                      Terms and Conditions
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#202328] text-white font-bold py-3.5 hover:bg-black transition-colors"
                >
                  REGISTER
                </button>

                <Divider />
                <div className="flex justify-center">
                  <SocialButton><GoogleIcon /></SocialButton>
                </div>
                <p className="text-center text-sm text-gray-800">
                  Already have an account?{' '}
                  <button type="button" onClick={() => switchTab('login')} className="hover:underline">
                    Login
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Divider = () => (
  <div className="flex items-center gap-4 text-sm text-gray-500">
    <span className="flex-1 h-px bg-gray-300" />
    OR
    <span className="flex-1 h-px bg-gray-300" />
  </div>
);

const SocialButton = ({ children }) => (
  <button
    type="button"
    className="w-[70px] h-[70px] flex items-center justify-center bg-white rounded-md shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
  >
    {children}
  </button>
);

export default CheckoutPage;