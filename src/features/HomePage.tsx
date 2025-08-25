export default function HomePage() {
  return (
    <div className="relative overflow-y-auto">
      <div className="w-full h-[85vh]">
        <img
          src="/assets/hero.jpg"
          className="w-full h-full object-cover object-center"
          alt="car"
        />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-[5px] lg:border-[8px] border-[#b98c5c] p-[25px] lg:p-[50px] xl:p-[20px]">
        <div
          className="relative text-[30px] uppercase whitespace-nowrap
    font-bold text-[#d2d2d2] leading-[50px] lg:leading-[70px] xl:leading-[60px] tracking-[1px] lg:tracking-[2px] text-center
    after:absolute after:content-[''] after:w-[110%] after:h-[90%]
    after:top-0 after:left-[-5%] after:bg-black/50 after:-z-10"
        >
          Premium
        </div>
        <div
          className="relative text-[30px] uppercase whitespace-nowrap
    font-bold text-[#d2d2d2] leading-[50px] lg:leading-[70px] xl:leading-[60px] tracking-[1px] lg:tracking-[2px] text-center
    after:absolute after:content-[''] after:w-[130%] after:h-[90%]
    after:top-0 after:left-[-15%] after:bg-black/50 after:-z-10"
        >
          Car Rental
        </div>
        <div
          className="relative text-[30px] uppercase whitespace-nowrap
    font-bold text-[#d2d2d2] leading-[50px] lg:leading-[70px] xl:leading-[60px] tracking-[1px] lg:tracking-[2px] text-center
    after:absolute after:content-[''] after:w-[110%] after:h-[90%]
    after:top-0 after:left-[-5%] after:bg-black/50 after:-z-10"
        >
          In Dallas
        </div>
      </div>
      <div className="home__search-wrap">
        <div className="home__search-title">Find your next match</div>
      </div>
    </div>
  );
}
