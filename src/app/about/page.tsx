// pages/about.js

import React from 'react';
import Link from 'next/link';

const About = () => {
  return (
    <div className="min-h-screen bg-white p-6 flex flex-col items-center">
      <img
        src="/about.jpg"
        alt="About"
        className="w-full max-w-4xl rounded shadow-lg mb-6"
      />
      <h1 className="text-3xl font-bold text-blue-800 mb-4">About PAIB</h1>
      <p className="text-green-700 leading-relaxed max-w-3xl text-center">
        The Pakistan Artificial Intelligence Board (PAIB) is a government-backed initiative to promote
        AI education, research, and development in Pakistan. We aim to equip future generations with AI skills and
        support industries in adopting intelligent systems to boost productivity and innovation.
      </p>
      <Link href="/">
        <button className="mt-6 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300">
        
        </button>
      </Link>
    </div>
  );
};

export default About;
