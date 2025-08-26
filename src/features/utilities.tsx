import * as currencyFormatter from "currency-formatter";

const currencyFormat = { code: "USD", decimalDigits: 0, precision: 0 };
export function formatCurrency(amount: number): string {
  const num = typeof amount === "string" ? Number(amount) : amount;
  if (!Number.isFinite(num)) throw new Error("amount must be numeric");

  const rounded = Math.ceil(num);
  return currencyFormatter.format(rounded, currencyFormat);
}

export const inventory = [
  {
    id: 10,
    make: "Audi",
    model: "TT RS",
    exteriorColor: "yellow",
    year: 2018,
    imageUrl:
      "https://images.pexels.com/photos/1149831/pexels-photo-1149831.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    bodyStyle: "Coupe",
    msrp: 67600,
  },
  {
    id: 1,
    make: "Lamborghini",
    model: "Aventador LP700-4",
    exteriorColor: "orange",
    year: 2017,
    imageUrl:
      "https://images.pexels.com/photos/39501/lamborghini-brno-racing-car-automobiles-39501.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    bodyStyle: "Coupe",
    msrp: 399500,
  },
  {
    id: 2,
    make: "Lamborghini",
    model: "Huracan LP 640-4 EVO",
    exteriorColor: "green",
    year: 2020,
    imageUrl:
      "https://images.pexels.com/photos/2127733/pexels-photo-2127733.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    bodyStyle: "Coupe",
    msrp: 265951,
  },
  {
    id: 3,
    make: "Mazerati",
    model: "Gran Turismo Sport",
    exteriorColor: "black",
    year: 2019,
    imageUrl:
      "https://images.pexels.com/photos/977003/pexels-photo-977003.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    bodyStyle: "Convertible",
    msrp: 154590,
  },
  {
    id: 8,
    make: "BMW",
    model: "M4",
    exteriorColor: "white",
    year: 2020,
    imageUrl:
      "https://images.pexels.com/photos/794435/pexels-photo-794435.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    msrp: 78799,
  },
  {
    id: 9,
    make: "Audi",
    model: "A5",
    exteriorColor: "blue",
    year: 2019,
    imageUrl:
      "https://images.pexels.com/photos/244212/pexels-photo-244212.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    msrp: 52240,
  },
  {
    id: 4,
    make: "Alpha Romeo",
    model: "4C Spider",
    year: 2019,
    exteriorColor: "red",
    imageUrl:
      "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    msrp: 67150,
  },
  {
    id: 5,
    make: "Land Rover",
    model: "Range Rover",
    exteriorColor: "white",
    year: 2020,
    imageUrl:
      "https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    msrp: 90900,
  },
  {
    id: 6,
    make: "Mercedes-Benz",
    model: "GT R",
    exteriorColor: "gray",
    year: 2020,
    imageUrl:
      "https://images.pexels.com/photos/241316/pexels-photo-241316.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    msrp: 193940,
  },
  {
    id: 7,
    make: "Mercedes",
    model: "GT C",
    exteriorColor: "yellow",
    year: 2020,
    imageUrl:
      "https://images.pexels.com/photos/2365572/pexels-photo-2365572.jpeg?auto=compress&cs=tinysrgb&dpr=3&h=750&w=1260",
    msrp: 150900,
    bodyStyle: "Coupe",
  },
];
