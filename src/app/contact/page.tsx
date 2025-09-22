// pages/contact.js

import React from 'react';
import Link from 'next/link';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      <img
        src="/contact.jpg"
        alt="Contact"
        className="w-full max-w-md rounded shadow-lg mb-6"
      />
      <h1 className="text-3xl font-bold text-blue-800 mb-4">Contact Us</h1>
      <p className="text-gray-700 text-center max-w-2xl mb-4">
        Have questions or want to get involved? Reach out to the PAIB team using the details below.
      </p>
      <div className="bg-red p-6 rounded shadow-md w-full max-w-md">
        <p><strong>Email:</strong> saniashafqat49@gmail.com</p>
        <p><strong>Phone:</strong> 0316-3949678</p>
        <p><strong>Address:</strong> Islamabad, Pakistan</p>
      </div>
      <Link href="/">
        <button className="mt-6 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300">

        </button>
      </Link>
    </div>
  );
};

export default Contact;
