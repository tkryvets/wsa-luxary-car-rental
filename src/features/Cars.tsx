import CarDetails from "./CarDetails";
import { inventory } from "./utilities";

export default function Cars() {
  return (
    <div className="relative h-[85vh]">
      <div className="fixed left-[5%] md:left-[10%] w-[90%] md:w-[80%] h-[85vh] z-[1]">
        <img
          src="./assets/interior.jpg"
          className="w-full h-full object-cover object-center"
          alt="car"
        />
      </div>
      <div className="fixed left-[5%] md:left-[10%] pt-[20px] w-full md:w-[80vw] h-[70vh] top-[8vh] md:top-[20vh] grid grid-cols-1 md:grid-cols-[25%_1fr] z-[2]">
        <div className="overflow-y-auto">Filters</div>
        <div className="overflow-y-auto">
          {inventory?.map((car) => (
              <li key={car.id} className="flex flex-col md:flex-row odd:md:flex-row-reverse gap-4">
                <div className="text-[#d2d2d2] text-[16px] tracking-[1px] py-[1vh] px-[1vw] md:w-1/2">
                  <CarDetails car={car}/>
                </div>
                <div className="w-full h-[200px] md:h-[300px] py-[1vh] px-[1vw] md:p-[20px] mb-20 md:mb-[50px] md:w-1/2">
                  <img
                    src={car.imageUrl}
                    className="w-full h-full object-cover"
                    alt="car"
                  />
                </div>
              </li>
            ))}
        </div>
      </div>
    </div>
  );
}
