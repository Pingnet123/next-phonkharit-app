"use client"; // ใส่ไว้ถ้าไฟล์นี้อยู่ใน Next.js App Router และมีการใช้ Hover/State
import React from 'react';
import { IconType } from 'react-icons'; // เพิ่ม IconType
import { SiReact, SiFigma, SiHtml5, SiCss, SiNextdotjs, SiJavascript, SiGithub } from 'react-icons/si';

// 1. ระบุ Interface ให้ชัดเจนเพื่อแก้ปัญหา Render 'Icon' ไม่ได้
interface Skill {
  id: number;
  name: string;
  percentage: number;
  Icon: IconType | null; 
  iconColor: string;
}

const skillsData: Skill[] = [
  { id: 1, name: "React", percentage: 60, Icon: SiReact, iconColor: "text-[#61DAFB]" },
  { id: 2, name: "Figma", percentage: 85, Icon: SiFigma, iconColor: "text-white" },
  { id: 3, name: "HTML/CSS", percentage: 80, Icon: null, iconColor: "text-white" },
  { id: 4, name: "Next.js", percentage: 80, Icon: SiNextdotjs, iconColor: "text-white" },
  { id: 5, name: "Java Script", percentage: 60, Icon: SiJavascript, iconColor: "text-[#F7DF1E]" },
  { id: 6, name: "GitHub", percentage: 90, Icon: SiGithub, iconColor: "text-white" },
];

export default function MySkillsPage() {
  return (
    <section className="min-h-screen py-10 pl-4 pr-4 md:pl-12 bg-[#121212]">
      
      <h1 className="text-4xl md:text-5xl font-bold mb-12 flex gap-3 antialiased">
        <span className="text-white">My</span>
        <span className="text-[#FF6600]">Skills</span>
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 gap-y-12 max-w-5xl">
        {skillsData.map(({ id, name, percentage, Icon, iconColor }) => {
          const hasOrangeBorder = name === "React"; 

          return (
            <div key={id} className="flex flex-col items-center group">
              
              {/* Skill Pill Container */}
              <div className={`w-[130px] h-[190px]  rounded-full flex flex-col items-center justify-between p-8 pt-10 border transition-all duration-500 group-hover:border-[#FF6600]/50 group-hover:-translate-y-2 ${hasOrangeBorder ? 'border-[#FF6600]' : 'border-white/5'}`}>
                
                {/* Icon Section */}
                <div className="flex flex-col items-center">
                  {name === "HTML/CSS" ? (
                      <div className="flex gap-1">
                        <SiHtml5 size={40} className="text-[#E34F26]" />
                        <SiCss size={40} className="text-[#1572B6]" />
                      </div>
                  ) : (
                      // ใช้ Icon ที่ถูกระบุเป็น IconType จะไม่ Error แล้วครับ
                      Icon && <Icon size={80} className={`${iconColor} transition-transform duration-300 group-hover:scale-110`} />
                  )}
                </div>

                {/* Percentage Section */}
                <span className={`text-xl font-medium antialiased ${hasOrangeBorder ? 'text-white' : 'text-[#FF6600]'}`}>
                  {percentage}<span className="text-sm ml-0.5">%</span>
                </span>
                
              </div>

              {/* Skill Name */}
              <p className="text-white text-sm mt-5 antialiased font-light tracking-wide">
                {name}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}