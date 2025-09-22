// pages/index.js

import React from 'react';
import Link from 'next/link';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <img
        src="/home.jpg"
        alt="Home"
        className="w-full max-w-md rounded shadow-lg mb-6"
      />
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Welcome to PAIB</h1>
      <p className="text-lg text-gray-700 mb-6 text-center max-w-2xl">
        Pakistan Artificial Intelligence Board (PAIB) is building a smart future through AI innovation.
      </p>
      <div className="flex gap-4">
        <Link href="/about">
          <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          about
          </button>
        </Link>
        <Link href="/contact">
          <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
            contact
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
