import React from 'react';

export default function HomePage() {
  return (
    <section className="flex flex-col justify-center  h-full min-h-[60vh] lg:pl-12">
      <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-8">
        Education & <span className="text-[#FF6600]">Experience</span>
      </h2>
      <h3 className="text-1xl  mb-8">
        <span className="text-[#FF6600]">2026 - Present</span>
      <br/>UI/UX Designer
      <span className="text-gray-400 text-lg max-w-xl leading-relaxed">
        <br/>Freelance
      </span>
      <br/>Fullstack Web Developer
      <span className="text-gray-400 text-lg max-w-xl leading-relaxed">
        <br/>Freelance
      </span>
      <br/>
      <span className="text-gray-400 text-lg max-w-xl leading-relaxed">
        <br/>2022-2026 
      </span>
      <br/>Studying for a Bachelor's degree in Digital Technology and Innovation.
      <span className="text-gray-400 text-lg max-w-xl leading-relaxed">
        <br/>Southeast Asia University
      </span> 
        <br/>
        <span className="text-gray-400 text-lg max-w-xl leading-relaxed">
        <br/>2013-2019
      </span>
      <br/>High school
       <span className="text-gray-400 text-lg max-w-xl leading-relaxed">
        <br/>Taweethapisek School
      </span>
      </h3>
       
    </section>
  );
}