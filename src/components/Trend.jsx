import trend1 from "../images/Money-heist.jpg";
import trend2 from "../images/The-great-show.jpg";
import trend3 from "../images/the old guard.jpg";
import trend4 from "../images/Money-heist.jpg";
import trend5 from "../images/raid.jpg";
import trend6 from "../images/The Royals.jpg";
import trend7 from "../images/Money-heist.jpg";
import Image from "next/image";
function Trend() {
  const movies = [
    {
      id: 1,
      url: trend1,
    },
    {
      id: 2,
      url: trend2,
    },
    {
      id: 3,
      url: trend3,
    },
    {
      id: 4,
      url: trend4,
    },
    {
      id: 5,
      url: trend5,
    },
    {
      id: 6,
      url: trend6,
    },
    {
      id: 7,
      url: trend7,
    },
]
  return (
    <div className=" lg:py-20 px-5 lg:px-30">
      <div className="font-bold text-xl sm:text-2xl mb-6"> Trending Now </div>
      <div className="flex gap-10 overflow-x-auto pb-4 scrollbar-hide">
    
      {movies.map((movie, index) => {
            return (
              <div key={index} className="pt-4 relative">
                <img className="rounded-2xl lg:min-w-[160px] min-w-[150px]" src={movie.url} alt="" />
                  <div className="text-9xl font-bold absolute bottom-0 left-[-25px] text-stroke">
                      {movie.id}
                  </div>
                  <div className="flex gap-4 items-center flex-col sm:flex-row ">
                      <Image
                        src={movie.url}
                        alt={`Movie ${movie.id}`}
                        className="w-full h-auto object-cover rounded-2xl"
                        width={220}
                        height={330}
                        priority={index === 0}
                      />
                                      
                  </div>    
              </div>
              
            );
          })}
        </div>
    </div>
  )
}

export default Trend
{/* Scroll box*/}
{/* <div className="max-w-[100%] bg-black  border-t-[2px] border-t-[#ccc] border-[150px]"></div> */}