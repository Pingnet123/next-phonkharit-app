import React from 'react';
import {FaFacebook, FaTwitter, FaInstagram,FaLinkedin, FaGoogle, } from "react-icons/fa6";
import myImg from "@/assets/87514.jpg"
import Image from "next/image";

const Sidebar = () => {
  return (
    <div className="border border-white/5 rounded-[40px] p-8 flex flex-col    ">
     
      <h2 className="text-2xl font-bold mb-8 tracking-tight">
        <span className="text-[#FF6600]">P</span>hongkharit
      </h2>

     
      <div className="w-full aspect-square bg-white rounded-[32px] overflow-hidden mb-6 relative">
  <Image 
    src={myImg} 
    alt="myImg" 
    fill 
    className="object-cover" 
    priority 
  />
</div>

    
      <div className="text-center mb-8">
        <p className="text-white font-medium mb-1 uppercase tracking-widest text-sm">STU ID: 6652c10024</p>
        <p className="text-gray-500 text-sm">Fullstack Web Developer</p>
      </div>

      
      <div className="flex gap-4 mb-10">
        {[FaFacebook, ].map((Icon, index) => (
          <a key={index} href="https://www.facebook.com/" target="_blank" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:border-[#FF6600] hover:text-[#FF6600] transition-all">
            <Icon size={18} />
          </a>
        ))}
      
      
        {[FaTwitter, ].map((Icon, index) => (
          <a key={index} href="https://x.com/?lang=th" target="_blank" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:border-[#FF6600] hover:text-[#FF6600] transition-all">
            <Icon size={18} />
          </a>
        ))}
        
        
        {[FaInstagram, ].map((Icon, index) => (
          <a key={index} href="https://www.instagram.com/" target="_blank" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:border-[#FF6600] hover:text-[#FF6600] transition-all">
            <Icon size={18} />
          </a>
        ))}
        
        
        {[FaLinkedin, ].map((Icon, index) => (
          <a key={index} href="https://www.linkedin.com/home?originalSubdomain=th" target="_blank" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:border-[#FF6600] hover:text-[#FF6600] transition-all">
            <Icon size={18} />
          </a>
        ))}
     
       
        {[FaGoogle, ].map((Icon, index) => (
          <a key={index} href="https://www.google.com/?hl=th" target="_blank" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:border-[#FF6600] hover:text-[#FF6600] transition-all">
            <Icon size={18} />
          </a>
        ))}
      </div>

      <button className="w-full bg-[#FF6600] hover:bg-[#e65c00] text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-orange-900/20 active:scale-95">
        HIRE ME !
      </button>
    </div>
  );
};

export default Sidebar;