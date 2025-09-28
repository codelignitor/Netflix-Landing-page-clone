import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="w-full h-screen  text-white">

        {/* Hero Content */}
        <div className="flex-2 flex flex-col justify-center items-center text-center space-y-5 max-w-2xl mx-auto">
          <h1 className="text-4xl lg:text-5xl md:text-6xl font-bold leading-tight">
            Unlimited Movies, TV shows, and more
          </h1>

          <h4 className="text-base sm:text-lg">
            Starts at Rs 250. Cancel anytime.
          </h4>

          <p className="text-sm sm:text-base px-2">
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          {/* Email field */}
          <form action="" className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-[70%_auto] gap-3 sm:gap-4 px-2 sm:px-0">
            <input
              type="email"
              className="w-full border border-white bg-transparent px-4 py-2 text-white placeholder-white text-sm sm:text-base focus:outline-none"
              placeholder="Email address"
            />
            <button className="w-full sm:w-auto bg-red-700 py-2 px-4 text-white font-semibold hover:bg-red-800 transition text-sm sm:text-base">
              Get Started &gt;
            </button>
          </form>
        </div>
    </section>
  );
}
