import React from 'react';

export default function HomePage() {
  return (
    <section className="flex flex-col justify-center  h-full min-h-[60vh] lg:pl-12">
     
      <h2 className="text-5xl md:text-4xl font-bold leading-tight mb-8">
        LETS WORK <span className="text-[#FF6600]">TOGETHER !</span>
      </h2>

    
      <h2 className="text-5xl md:text-4xl font-bold leading-tight mb-8">
        Hi From <span className="text-[#FF6600]">Phongkharit</span>, <br />
        Interactive Designer & 
        Fullstack <br /> Web Developer
      </h2>


      <p className="text-gray-400 text-lg max-w-xl mb-12 leading-relaxed">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto maxime tempora at neque a adipisci nulla voluptatem? Mollitia, officiis, architecto earum voluptates obcaecati corrupti voluptatem .
      </p>

    
      <div className="flex gap-12 md:gap-20">
        <div>
          <h3 className="text-5xl text-[#FF6600] font-bold mb-2">3+</h3>
          <p className="text-gray-500 text-sm uppercase tracking-widest">Years of<br/>Experience</p>
        </div>
        <div>
          <h3 className="text-5xl text-[#FF6600] font-bold mb-2">10+</h3>
          <p className="text-gray-500 text-sm uppercase tracking-widest">Projects<br/>Completed</p>
        </div>
      </div>
    </section>
  );
}