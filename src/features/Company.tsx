export default function Company() {
  return (
    <div className="relative h-[85vh]">
      <div className="fixed left-[5%] md:left-[10%] w-[90%] md:w-[80%] h-[85vh] z-[1]">
        <img
          src="./assets/interior.jpg"
          className="w-full h-full object-cover object-center"
          alt="car"
        />
      </div>
      <div className="fixed left-[5%] md:left-[10%] mx-[5vw] md:mx-[10vw] pt-[20px] w-[80vw] md:w-[60vw] h-[70vh] overflow-y-auto top-[8vh] md:top-[20vh] grid grid-cols-2 z-[2]">
        <div className="text-center text-[#d2d2d2] text-[16px] tracking-[1px] py-[1vh] px-[1vw]">
          <div className="py-[20px]">Daniel Carter</div>
          <div className="pb-[10px]">CEO</div>I started this company because
          renting a car should feel as exciting as driving one. For me, it’s not
          just about the vehicles — it’s about the freedom and experience they
          unlock.
        </div>
        <div className="w-full h-[400px] md:h-[510px] py-[1vh] px-[1vw] md:p-[20px]">
          <img
            src="./assets/employee-1.jpg"
            className="w-full h-full object-cover"
            alt="employee"
          />
        </div>
        <div className="w-full h-[400px] md:h-[510px] py-[1vh] px-[1vw] md:p-[20px]">
          <img
            src="./assets/employee-2.jpg"
            className="w-full h-full object-cover"
            alt="employee"
          />
        </div>
        <div className="text-center text-[#d2d2d2] text-[16px] tracking-[1px] py-[1vh] px-[1vw]">
          <div className="py-[20px]">Marcus Nguyen</div>
          <div className="pb-[10px]">Head of Operations</div>
          Every car in our fleet has to meet one standard: I’d drive it myself.
          I take pride in making sure your ride is safe, spotless, and
          road-ready every single time.
        </div>
        <div className="text-center text-[#d2d2d2] text-[16px] tracking-[1px] py-[1vh] px-[1vw]">
          <div className="py-[20px]">Sophia Bennett</div>
          <div className="pb-[10px]">Marketing Director</div>
          For me, it’s all about telling stories that connect. When you see our
          brand, I want you to imagine the adventures waiting at the turn of a
          key.
        </div>
        <div className="w-full h-[400px] md:h-[510px] py-[1vh] px-[1vw] md:p-[20px]">
          <img
            src="./assets/employee-3.jpg"
            className="w-full h-full object-cover"
            alt="employee"
          />
        </div>
        <div className="text-center text-[#d2d2d2] text-[16px] tracking-[1px] py-[1vh] px-[1vw]">
          <div className="py-[20px]">Javier Morales</div>
          <div className="pb-[10px]">Customer Experience Manager</div>I love
          hearing a customer say, ‘that was easier than I expected.’ My goal is
          to make your rental smooth, simple, and memorable from start to
          finish.
        </div>
        <div className="w-full h-[400px] md:h-[510px] py-[1vh] px-[1vw] md:p-[20px]">
          <img
            src="./assets/employee-4.jpg"
            className="w-full h-full object-cover"
            alt="employee"
          />
        </div>
      </div>
    </div>
  );
}
