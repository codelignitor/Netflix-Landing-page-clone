
import Image from "next/image";
const Nav = () => {
  return (
    <>
        <div className="relative px-5 lg:px-8">
          <div className="container flex justify-between items-center ">
            <div className="text-4xl font-bold text-red-600">
              <figure>
                <Image
                    src="/images/icons8-netflix-logo.svg"
                    alt="Netflix Logo"
                    width={148}
                    height={20}
                    priority
                  />
              </figure>
            </div>
            <div className=" flex">
              <button className="bg-red-600 px-5 py-1 rounded-sm ">
              Sign In</button>
            </div>
          </div>


          <div className="py-10 md:py-30 px-4 flex flex-col items-center text-center">
            <div className="text-4xl lg:text-6xl font-bold max-w-3xl text-center ">
              Unlimited Movies, Tv shows and more
            </div>
            <div className="py-3 px-[3px] font-bold text-[18px]">
              Starts at Rs 250. Cancel at any time.
            </div>
            <p className="lg:text-base px-2">
              Ready to watch? Enter your email to create or restart your
              membership.
            </p>
            <div className="py-5 items-center  w-full max-w-xl gap-3">
                <input
                  className="border border-gray-400 bg-gray-900 pr-30 p-3 mr-4 w-full sm:w-auto "
                  type="email"
                  placeholder="Email Address"
                />
                <button className="bg-red-600  rounded p-3 px-5 lg:px-7 w-full sm:w-auto">
                  Get Started
                </button>
            </div>
          </div>
        </div>
    </>
  );
};

export default Nav;
