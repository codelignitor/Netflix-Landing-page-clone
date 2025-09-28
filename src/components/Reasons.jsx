import Image from "next/image";

function Reasons() {
  const reasons = [
    {
      title: "Enjoy on your TV",
      detail:
        "Watch on smart TVs, PlayStation, Xbox, Chrome cast, Apple TV, Blu-ray players and more.",
    },
    {
      title: "Download your series to watch offline",
      detail:
        "Save your favorites and always have something to watch without using data.",
    },
    {
      title: "Watch everywhere",
      detail:
        "Stream unlimited content on your phone, tablet, laptop, and TV without extra cost.",
    },
    {
      title: "Create profiles for children",
      detail:
        "Send kids on adventures with their favorite characters in a space made just for them.",
    },
  ];

  return (
    <div className="mt-10 px-4 lg:px-25">
      <h2 className="font-bold sm:text-2xl text-xl text-left  mb-8 text-white">
        More Reasons to Join
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {reasons.map((reason, index) => (
          <div
            key={index}
            className="rounded-2xl p-5 bg-gradient-to-b from-blue-950 to-gray-900 text-white flex flex-col justify-between shadow-md hover:shadow-lg transition-all"
          >
            <h3 className="font-bold text-xl sm:text-2xl mb-3">
              {reason.title}
            </h3>
            <p className="text-gray-300 text-sm sm:text-base flex-1">
              {reason.detail}
            </p>

            <div className="mt-4 flex items-center justify-center sm:justify-start">
              <Image
                className="dark:invert"
                src="/globe.svg"
                alt="Globe icon"
                width={24}
                height={24}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reasons;
