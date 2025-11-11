import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SellerRegistrationPageProps {
  onRegisterSuccess: (storeName: string) => void;
}

const SellerRegistrationPage: React.FC<SellerRegistrationPageProps> = ({ onRegisterSuccess }) => {
  const [storeName, setStoreName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [businessRegNo, setBusinessRegNo] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate registration and then call onSuccess
    console.log('Registering seller:', { storeName, ownerName, email, phone, websiteUrl, businessRegNo });
    onRegisterSuccess(storeName);
  };

  const inputClass = "w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none transition-all bg-white hover:border-slate-300";
  const labelClass = "block text-sm font-semibold text-slate-700 mb-2";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-xl shadow-blue-500/20 border border-blue-200/50"
    >
      <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent mb-2 text-center">Seller Registration</h2>
      <p className="text-slate-600 mb-8 text-center font-medium">Join VeriChain to verify your store and build customer trust.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="storeName" className={labelClass}>Store Name</label>
          <input
            type="text"
            id="storeName"
            className={inputClass}
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="ownerName" className={labelClass}>Owner Name</label>
          <input
            type="text"
            id="ownerName"
            className={inputClass}
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input
            type="email"
            id="email"
            className={inputClass}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone</label>
          <input
            type="tel"
            id="phone"
            className={inputClass}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="websiteUrl" className={labelClass}>Website URL</label>
          <input
            type="url"
            id="websiteUrl"
            className={inputClass}
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="businessRegNo" className={labelClass}>Business Registration Number</label>
          <input
            type="text"
            id="businessRegNo"
            className={inputClass}
            value={businessRegNo}
            onChange={(e) => setBusinessRegNo(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-3 px-4 rounded-full transition duration-300 shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-400/60 transform hover:-translate-y-0.5"
        >
          Verify with VeriChain
        </button>
      </form>
    </motion.div>
  );
};

export default SellerRegistrationPage;