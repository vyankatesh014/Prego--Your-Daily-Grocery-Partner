import React, { useEffect, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const SellerLogin = () => {
  const { isSeller, setIsSeller, navigate, axios, t } = useAppContext();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (event) => {
    try {
      event.preventDefault();

      const { data } = await axios.post('/api/seller/login', {
        email,
        password,
      });

      if (data.success) {
        setIsSeller(true);
        navigate('/seller');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isSeller) {
      navigate('/seller');
    }
  }, [isSeller]);

  return (
    !isSeller && (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-emerald-50 px-4">
        <form
          onSubmit={onSubmitHandler}
          className="w-full max-w-md"
        >
          {/* Login Card */}
          <div className="bg-white shadow-2xl rounded-3xl border border-gray-100 p-8">
            {/* Header */}
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">
                <span className="text-primary">
                  {t('login.seller')}
                </span>{' '}
                {t('login.login')}
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Welcome back! Login to manage your store
              </p>
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700">
                {t('login.email')}
              </label>

              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                placeholder={t('seller.enterEmail')}
                className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                required
              />
            </div>

            {/* Password */}
            <div className="mb-5">
              <label className="text-sm font-medium text-gray-700">
                {t('login.password')}
              </label>

              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                placeholder={t('seller.enterPassword')}
                className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                required
              />
            </div>

            {/* Login Button */}
            <button className="w-full bg-primary hover:opacity-90 transition text-white font-medium py-3 rounded-xl shadow-md cursor-pointer">
              {t('login.login')}
            </button>
          </div>

          {/* Demo Credentials */}
          <div className="mt-5 rounded-2xl border border-emerald-100 bg-white shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500 to-green-600 px-4 py-3">
              <p className="text-white text-sm font-semibold flex items-center gap-2">
                🛍️ Demo Seller Credentials
              </p>

              <p className="text-emerald-50 text-xs mt-1">
                Use these credentials for interview/demo access
              </p>
            </div>

            <div className="p-4 space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between bg-gray-50 border border-gray-100 rounded-xl px-3 py-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-gray-500">
                    Email
                  </p>

                  <p className="text-sm font-medium text-gray-800">
                    seller@prego.com
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(
                      'seller@prego.com'
                    );
                    toast.success('Email copied!');
                  }}
                  className="text-xs px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition"
                >
                  Copy
                </button>
              </div>

              {/* Password */}
              <div className="flex items-center justify-between bg-gray-50 border border-gray-100 rounded-xl px-3 py-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-gray-500">
                    Password
                  </p>

                  <p className="text-sm font-medium text-gray-800">
                    prego123
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText('prego123');
                    toast.success('Password copied!');
                  }}
                  className="text-xs px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition"
                >
                  Copy
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    )
  );
};

export default SellerLogin;