import { useSelector, useDispatch } from "react-redux";
import { Heart } from "lucide-react";
import type { RootState, AppDispatch } from "../app/store";
import {
  addFavorite,
  removeFavorite,
  addToOrder,
} from "./inventory/inventorySlice";
import { formatCurrency } from "./utilities";

export default function CarDetails({ car }) {
  const { favorites, orderDetails } = useSelector(
    (s: RootState) => s.inventory
  );
  const dispatch = useDispatch<AppDispatch>();
  const isFavorite = favorites?.includes(car);
  const isReserved = orderDetails?.includes(car);

  const handleSaveClick = () => {
    if (isFavorite) {
      dispatch(removeFavorite(car));
    } else {
      dispatch(addFavorite(car));
    }
  };

  const handleReserveClick = () => {
    dispatch(addToOrder(car));
  };

  return (
    <>
      <button
        onClick={handleSaveClick}
        className="[all:unset] !cursor-pointer !flex !items-center !ml-auto"
      >
        <Heart
          className={`mr-[5px] h-[20px] ${
            isFavorite ? "text-[#fc236f]" : "text-white"
          }`}
        />
        <div className="text-[14px]">{isFavorite ? "Saved" : "Save"}</div>
      </button>
      <div className="text-[20px] font-[700]">
        {car.year} {car.make} {car.model}
      </div>
      <div>MSRP: {formatCurrency(car.msrp)}</div>
      <div>Exterior color: {car.exteriorColor}</div>
      <button
        className={[
          "cursor-pointer text-[14px] my-[20px] border rounded-[4px] px-[15px] h-[32px] tracking-[1px] transition bg-transparent focus:bg-transparent active:bg-transparent",
          isReserved
            ? "text-[#b98c5c] border-[#b98c5c]  hover:bg-[#b98c5c]/10"
            : "text-white border-white hover:bg-white/20",
        ].join(" ")}
        onClick={handleReserveClick}
      >
        {isReserved ? "Reserved" : "Make Reservation"}
      </button>
    </>
  );
}
