import birthdayCake from "@/assets/birthday-cake.jpg";
import customCake from "@/assets/custom-cake.jpg";
import slicedCake from "@/assets/sliced-cake.jpg";
import bread from "@/assets/bread.jpg";
import pastries from "@/assets/pastries.jpg";
import tiramisu from "@/assets/tiramisu.jpg";
import chocolates from "@/assets/chocolates.jpg";
import drinks from "@/assets/drinks.jpg";

export type CategoryId =
  | "birthday-cakes"
  | "custom-cakes"
  | "sliced-cakes"
  | "bread"
  | "pastries"
  | "desserts"
  | "chocolates"
  | "drinks";

export type Product = {
  id: string;
  name: string;
  nameAm: string;
  description: string;
  descriptionAm: string;
  price: string;
  priceValue: number;
  category: CategoryId;
  image: string;
};

export const categories: {
  id: CategoryId;
  group: string;
  label: string;
  labelAm: string;
  image: string;
}[] = [
  {
    id: "birthday-cakes",
    group: "Cakes",
    label: "Birthday Cakes",
    labelAm: "የልደት ኬኮች",
    image: birthdayCake,
  },
  {
    id: "custom-cakes",
    group: "Cakes",
    label: "Custom Celebration Cakes",
    labelAm: "ልዩ ትዕዛዝ ኬኮች",
    image: customCake,
  },
  {
    id: "sliced-cakes",
    group: "Cakes",
    label: "Sliced Cakes",
    labelAm: "የተቆራረጡ ኬኮች",
    image: slicedCake,
  },
  { id: "bread", group: "Bakery", label: "Fresh Bread", labelAm: "ትኩስ ዳቦ", image: bread },
  { id: "pastries", group: "Bakery", label: "Pastries", labelAm: "ፓስትሪዎች", image: pastries },
  {
    id: "desserts",
    group: "Desserts",
    label: "Tiramisu Cups",
    labelAm: "ቲራሚሱ ኩባያ",
    image: tiramisu,
  },
  { id: "chocolates", group: "Snacks", label: "Chocolates", labelAm: "ቸኮሌቶች", image: chocolates },
  { id: "drinks", group: "Snacks", label: "Soft Drinks", labelAm: "ለስላሳ መጠጦች", image: drinks },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Classic Birthday Cake",
    nameAm: "ባህላዊ የልደት ኬክ",
    description: "Vanilla sponge with buttercream, sprinkles and candles.",
    descriptionAm: "በቅቤ ክሬም የተሠራ ቫኒላ ስፖንጅ ከሻማዎች ጋር።",
    price: "From 600 ETB",
    priceValue: 600,
    category: "birthday-cakes",
    image: birthdayCake,
  },
  {
    id: "p2",
    name: "Chocolate Drip Birthday Cake",
    nameAm: "የቸኮሌት ልደት ኬክ",
    description: "Rich cocoa layers finished with a glossy chocolate drip.",
    descriptionAm: "በቸኮሌት የተሸፈነ ጣፋጭ የኮኮዋ ኬክ።",
    price: "From 750 ETB",
    priceValue: 750,
    category: "birthday-cakes",
    image: customCake,
  },
  {
    id: "p3",
    name: "Custom Celebration Cake",
    nameAm: "ልዩ ትዕዛዝ ኬክ",
    description: "Designed around your theme, colors and written message.",
    descriptionAm: "እንደ ፍላጎትዎ ቀለምና መልዕክት የሚዘጋጅ ኬክ።",
    price: "From 800 ETB",
    priceValue: 800,
    category: "custom-cakes",
    image: customCake,
  },
  {
    id: "p4",
    name: "Graduation Cake",
    nameAm: "የምረቃ ኬክ",
    description: "Two-tier celebration cake with gold lettering.",
    descriptionAm: "በወርቃማ ጽሑፍ የተሠራ ባለ ሁለት ደረጃ ኬክ።",
    price: "From 1,200 ETB",
    priceValue: 1200,
    category: "custom-cakes",
    image: birthdayCake,
  },
  {
    id: "p5",
    name: "Sliced Chocolate Cake",
    nameAm: "የተቆራረጠ የቸኮሌት ኬክ",
    description: "Single generous slice, perfect for a quick treat.",
    descriptionAm: "ለፈጣን ጣዕም የሚሆን አንድ ቁራጭ።",
    price: "120 ETB",
    priceValue: 120,
    category: "sliced-cakes",
    image: slicedCake,
  },
  {
    id: "p6",
    name: "Sliced Vanilla Cake",
    nameAm: "የተቆራረጠ ቫኒላ ኬክ",
    description: "Light vanilla sponge with cream filling.",
    descriptionAm: "ቀላል ቫኒላ ስፖንጅ ከክሬም ጋር።",
    price: "130 ETB",
    priceValue: 130,
    category: "sliced-cakes",
    image: slicedCake,
  },
  {
    id: "p7",
    name: "Daily Fresh Bread",
    nameAm: "የዕለቱ ትኩስ ዳቦ",
    description: "Baked every morning, soft inside with a golden crust.",
    descriptionAm: "በየጠዋቱ የሚጋገር ለስላሳ ዳቦ።",
    price: "10 ETB",
    priceValue: 10,
    category: "bread",
    image: bread,
  },
  {
    id: "p8",
    name: "Milk Bread Loaf",
    nameAm: "የወተት ዳቦ",
    description: "Enriched loaf, great for breakfast and shai.",
    descriptionAm: "ለቁርስና ለሻይ የሚሆን የወተት ዳቦ።",
    price: "15 ETB",
    priceValue: 15,
    category: "bread",
    image: bread,
  },
  {
    id: "p9",
    name: "Butter Croissant",
    nameAm: "የቅቤ ክሮሳን",
    description: "Flaky layers baked fresh through the day.",
    descriptionAm: "በቀኑ ውስጥ ትኩስ የሚጋገር ፓስትሪ።",
    price: "From 30 ETB",
    priceValue: 30,
    category: "pastries",
    image: pastries,
  },
  {
    id: "p10",
    name: "Sweet Bun",
    nameAm: "ጣፋጭ ቡን",
    description: "Soft sweet bun topped with sugar pearls.",
    descriptionAm: "በስኳር የተሸፈነ ለስላሳ ቡን።",
    price: "From 35 ETB",
    priceValue: 35,
    category: "pastries",
    image: pastries,
  },
  {
    id: "p11",
    name: "Tiramisu Cup",
    nameAm: "ቲራሚሱ ኩባያ",
    description: "Layered dessert in a disposable cup, ready to take away.",
    descriptionAm: "ለመውሰድ ዝግጁ የሆነ ቲራሚሱ ኩባያ።",
    price: "From 100 ETB",
    priceValue: 100,
    category: "desserts",
    image: tiramisu,
  },
  {
    id: "p12",
    name: "Assorted Chocolates",
    nameAm: "የተለያዩ ቸኮሌቶች",
    description: "Wrapped chocolate bars and pralines by the piece.",
    descriptionAm: "በቁራጭ የሚሸጡ ቸኮሌቶች።",
    price: "From 50 ETB",
    priceValue: 50,
    category: "chocolates",
    image: chocolates,
  },
  {
    id: "p13",
    name: "Soft Drink Can",
    nameAm: "ለስላሳ መጠጥ",
    description: "Chilled cans to go with any order.",
    descriptionAm: "ከትዕዛዝዎ ጋር የሚቀርብ ቀዝቃዛ መጠጥ።",
    price: "From 90 ETB",
    priceValue: 90,
    category: "drinks",
    image: drinks,
  },
];
