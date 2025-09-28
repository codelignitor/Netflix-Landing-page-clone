import React from "react";

function Subscription() {
  return (
    <div className="flex flex-col items-center gap-6 py-20 px-4 text-white text-center">
      <p className="text-base  max-w-xl">
        Ready to watch? Enter your email to create or restart your membership.
      </p>

      <form className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-[70%_auto] gap-4">
        <input
          type="email"
          placeholder="Email Address"
          className="border border-gray-500 bg-transparent text-white p-3 w-full placeholder-gray-400 focus:outline-none"
        />
        <button className="bg-red-600 text-white text-base sm:text-lg py-3 px-4 rounded hover:bg-red-700 transition">
          Get Started &gt;
        </button>
      </form>
    </div>
  );
}

export default Subscription;
