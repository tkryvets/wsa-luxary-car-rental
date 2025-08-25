import { Mail, Pin, Phone } from "lucide-react";

export default function Header() {
  return (
    <div className="grid grid-cols-4 items-center fixed w-full h-[12vh] top-0 left-0 z-[3] pt-[30px] pr-[20%] pb-0 pl-[20%] bg-black/50 text-[13px] text-[#d2d2d2]">
      <div className="w-[80px] my-auto mx-0">
        <img src="./assets/wsa.svg" className="w-[100%] block" alt="logo" />
      </div>

      <div className="flex items-center">
        <Mail className="w-[18px] mr-[5px] text-[#b98c5c]"/>
        <div>wsa@wsa.com</div>
      </div>

      <div className="flex items-center">
        <Pin className="w-[18px] mr-[5px] text-[#b98c5c]"/>
        <div>Dallas, TX, 75215</div>
      </div>

      <div className="flex items-center">
        <Phone className="w-[18px] mr-[5px] text-[#b98c5c]"/>
        <div>972-347-5584</div>
      </div>
    </div>
  );
}
