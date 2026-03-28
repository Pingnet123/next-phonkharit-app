import React from 'react';

export default function HomePage() {
  return (
    <section className="flex flex-col justify-center  h-full min-h-[60vh] lg:pl-12">
     
      <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-8">
        About<span className="text-[#FF6600]"> Me</span>
      </h2>

    
      <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-8">
        I find fulfillment in blending visual design with the power of coding to create meaningful experiences.
      </h2>


      <p className="text-gray-400 text-lg max-w-xl mb-12 leading-relaxed">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto maxime tempora at neque a adipisci nulla voluptatem? Mollitia, officiis, architecto earum voluptates obcaecati corrupti voluptatem . Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto maxime tempora at neque a adipisci nulla voluptatem? Mollitia, officiis, architecto earum voluptates obcaecati corrupti voluptatem .
      </p>

    
    </section>
  );
}