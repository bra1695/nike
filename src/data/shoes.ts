import shoeRed from "@/assets/shoe-red.png";
import shoeBlue from "@/assets/shoe-blue.png";
import shoeBlack from "@/assets/shoe-black.png";
import shoeGreen from "@/assets/shoe-green.png";
import type { Shoe } from "@/types/typeShoes";



export const shoes: Shoe[] = [
  {
    id: "air-max",
    name: "AIR MAX 90",
    subtitle: "Infrared Edition",
    price: "$130",
    image: shoeRed,
    bgColor: "hsl(4, 70%, 22%)",
    accentColor: "hsl(4, 80%, 52%)",
    thumbnailBorder: "hsl(4, 80%, 52%)",
  },
  {
    id: "air-force",
    name: "AIR FORCE 1",
    subtitle: "University Blue",
    price: "$110",
    image: shoeBlue,
    bgColor: "hsl(210, 60%, 20%)",
    accentColor: "hsl(210, 70%, 55%)",
    thumbnailBorder: "hsl(210, 70%, 55%)",
  },
  {
    id: "jordan-1",
    name: "JORDAN 1 LOW",
    subtitle: "Black & Gold",
    price: "$150",
    image: shoeBlack,
    bgColor: "hsl(45, 30%, 12%)",
    accentColor: "hsl(45, 80%, 50%)",
    thumbnailBorder: "hsl(45, 80%, 50%)",
  },
  {
    id: "dunk-low",
    name: "DUNK LOW",
    subtitle: "Stadium Green",
    price: "$120",
    image: shoeGreen,
    bgColor: "hsl(145, 45%, 16%)",
    accentColor: "hsl(145, 55%, 42%)",
    thumbnailBorder: "hsl(145, 55%, 42%)",
  },
];
