import React from 'react';
// Import ไอคอนที่ตรงตามดีไซน์
import { Code2, PenTool, Globe } from 'lucide-react';


const specializations = [
  {
    id: 1,
    title: "Front end-developer",
    description: "Front-end is where I weave code and creativity to shape captivating and user-centric digital experiences.",
    Icon: Code2, // ใช้ไอคอน Code </>
  },
  {
    id: 2,
    title: "UI/UX Designer",
    description: "UI/UX design is my palette for blending art and user psychology into seamless and delightful interactions.",
    Icon: Globe, // ใช้ไอคอน Globe (แทน Web ในรูป)
  },
  {
    id: 3,
    title: "Graphic designer",
    description: "As a graphic designer, I transform ideas into visually striking and impactful designs.",
    Icon: PenTool, // ใช้ไอคอน ปากกา/พู่กัน
  },
];

export default function MySpecializationPage() {
  return (
    <section className=" py-10 pl-4 pr-4 md:pl-10 md:pr-10">
      
      {/* 1. ส่วนหัว (Heading) */}
      <h1 className="text-4xl md:text-5xl font-bold mb-12 flex gap-3 ">
        <span className="text-white">My</span>
        {/* สีส้มตามดีไซน์ */}
        <span className="text-[#FF6600]">Specializations</span>
      </h1>

     
      <div className="space-y-6"> 
        {specializations.map(({ id, title, description, Icon }) => (
          <div 
            key={id} 
            className=" border border-white/5 rounded-[32px] p-8 md:p-10 flex items-start gap-8 relative hover:border-[#FF6600]/30 transition-all duration-300 shadow-xl"
          >
            {/* กล่องข้อความ (Text Content) */}
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-white mb-3">
                {title}
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed max-w-3xl">
                {description}
              </p>
            </div>

           
            <div className="">
               <Icon size={20} className="text-[#FF6600]" strokeWidth={2} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}