import type { Metadata } from "next";
import { Libre_Franklin } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar"
import Navbar from  "@/components/Navbar"

const Franklin = Libre_Franklin({
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"],

});
export const metadata: Metadata = {
  title: "Phonkharit | Portfolio",
  description: "Fullstack Web Developer Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
    
    <html lang="en">
      <body className="bg-[#121212] text-white antialiased font-sans">
        <div className="flex items-center justify-center p-4 mx:auto md:p-8">
          <div className=" w-full flex flex-col lg:flex-row gap-8 relative">
            
            {/* 1. ด้านซ้าย: Profile Card (Static) */}
            <aside className="w-full lg:w-[380px] shrink-0">
               {/* ใส่ Component Sidebar ที่นี่ */}
               <Sidebar/>
               <div className="sticky top-8">
                  
                     {/* คัดลอก Code Profile Card จากแชทก่อนหน้ามาใส่ตรงนี้ได้เลย */}
                  
               </div>
            </aside>

            {/* 2. ตรงกลาง: เนื้อหาแต่ละหน้า (Dynamic) */}
            <main className="flex-1 pb-20 lg:pb-0">
              {children}
            </main>

            {/* 3. ด้านขวา: แถบเมนู (Floating) */}
            <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:static lg:flex items-center">
               <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-4 rounded-full flex lg:flex-col gap-6">
                  {/* ใส่ Link ไปหน้าต่างๆ */}
                  <Navbar/>
               </div>
            </nav>

          </div>
        </div>
      </body>
    </html>
  </>
  );
}