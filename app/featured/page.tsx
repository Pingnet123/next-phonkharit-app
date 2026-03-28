import React from 'react';
import Image from 'next/image';
import myImg from "@/assets/PH.png"
export default function FeaturedPage() {
  return (
    <section className="min-h-screen py-10 pl-4 pr-4 md:pl-12">
      
      {/* 1. Header: Featured Projects */}
      <h1 className="text-4xl md:text-5xl font-bold mb-10 antialiased">
        Featured <span className="text-[#FF6600]">Projects</span>
      </h1>

      {/* 2. Project Title & Subtitle */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-white mb-2">
          Manage Task App - <span className="text-gray-400 font-normal text-lg">fullstack web development</span>
        </h2>
        <p className="text-gray-500 text-sm max-w-2xl leading-relaxed">
          Here&apos;s my latest project built with Next.js and Laravel, using TailwindCSS on the front-end. 
          Watch the video to see the responsive landing page in action!
        </p>
      </div>

      
<div className="flex justify-center"> 
  <div className="relative w-full max-w-3xl aspect-video bg-[#1E1E1E] rounded-[32px] border border-white/5 overflow-hidden group shadow-2xl">
    
    
    <div className="absolute inset-0 p-6 flex items-center justify-center">
        <div className="relative w-full h-full bg-white rounded-xl overflow-hidden shadow-lg transition-transform duration-500 group-hover:scale-[1.02]">
            
            {/* --- ใส่รูปตรงนี้ครับ --- */}
            <Image 
              src={myImg}
              alt="myImg"
              fill 
              className="object-cover" 
              priority
            />
            
            
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-12 bg-[#FF6600] rounded-2xl flex items-center justify-center cursor-pointer hover:bg-orange-600 transition-colors shadow-xl">
                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
                </div>
            </div>
        </div>
    </div>

  </div>
</div>

      {/* 4. Pagination Dots (จุดด้านล่าง) */}
      <div className="flex justify-center gap-3 mt-10">
        <div className="w-8 h-2 bg-[#FF6600] rounded-full"></div> {/* Active dot */}
        <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
      </div>

    </section>
  );
}