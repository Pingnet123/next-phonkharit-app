"use client";
import React, { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    name: '',
    address: '',
    content: ''
  });

  return (
    <section className="min-h-screen py-10 pl-4 pr-4 md:pl-12 max-w-5xl">
      
      
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 antialiased">
          Contact <span className="text-[#FF6600]">Me</span>
        </h1>
        <p className="text-gray-400 text-lg">Let&apos;s get in touch!</p>
      </div>

      {/* 2. Form Section */}
      <form className="space-y-10">
        
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="relative border-b border-gray-700 focus-within:border-[#FF6600] transition-colors">
            <label className="block text-[#FF6600] text-sm mb-1">Email</label>
            <input 
              type="email" 
              className="w-full bg-transparent text-white py-2 outline-none placeholder:text-gray-600"
              
            />
          </div>
          <div className="relative border-b border-gray-700 focus-within:border-[#FF6600] transition-colors">
            <label className="block text-[#FF6600] text-sm mb-1">Phone</label>
            <input 
              type="text" 
              className="w-full bg-transparent text-white py-2 outline-none placeholder:text-gray-600"
              
            />
          </div>
        </div>

      
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="relative border-b border-gray-700 focus-within:border-[#FF6600] transition-colors">
            <label className="block text-[#FF6600] text-sm mb-1">Name</label>
            <input 
              type="text" 
              className="w-full bg-transparent text-white py-2 outline-none placeholder:text-gray-600"
              
            />
          </div>
          <div className="relative border-b border-gray-700 focus-within:border-[#FF6600] transition-colors">
            <label className="block text-[#FF6600] text-sm mb-1">Address</label>
            <input 
              type="text" 
              className="w-full bg-transparent text-white py-2 outline-none placeholder:text-gray-600"
              
            />
          </div>

       
        <div className="relative border-b border-gray-700 focus-within:border-[#FF6600] transition-colors">
          <label className="block text-[#FF6600] text-sm mb-1">Content</label>
          <textarea 
            rows={4}
            className="w-full bg-transparent text-white py-2 outline-none resize-none placeholder:text-gray-600"
            
          />
        </div>
        </div>

       
        <div className="flex items-center gap-3">
          <input 
            type="checkbox" 
          />
          <label htmlFor="newsletter" className="text-sm cursor-pointer select-none">
            I would like to receive the newsletter.
          </label>
        </div>

        
        <button 
          type="submit"
          className="w-full md:w-auto px-16 py-4 bg-[#FF6600] hover:bg-orange-600 text-white font-bold rounded-2xl transition-all shadow-lg shadow-orange-900/20 active:scale-95 uppercase tracking-wider"
        >
          Submit
        </button>

      </form>
    </section>
  );
}