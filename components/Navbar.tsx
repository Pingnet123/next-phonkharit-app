"use client"; 
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, Briefcase, GraduationCap, Code2, Mail, LayoutGrid } from 'lucide-react';

const Navbar = () => {
  const pathname = usePathname();

  const menuItems = [
    { icon: Home, href: '/', label: 'Home' },
    { icon: User, href: '/about', label: 'About' },
    { icon: GraduationCap, href: '/education', label: 'Education' },
    { icon: LayoutGrid, href: '/myspecializations', label: 'Spec' },
    { icon: Briefcase, href: '/featured', label: 'Work' },
    { icon: Code2, href: '/myskills', label: 'Skills' },
    { icon: Mail, href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="">
      <div className=" flex flex-col  lg:gap-4 ">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              title={item.label}
              className={`p-3 rounded-full transition-all group relative ${
                isActive ? 'text-orange-400' : 'text-gray-500 hover:text-orange-700'
              }`}
            >
              <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              
              {/* Tooltip สำหรับ Desktop */}
              <span className="absolute right-14 bg-[#1E1E1E] text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity hidden lg:block border border-white/10 whitespace-nowrap">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;