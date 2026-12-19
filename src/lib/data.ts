import biryani from "@/assets/biryani.jpg";
import pizza from "@/assets/pizza.jpg";
import noodles from "@/assets/noodles.jpg";
import burger from "@/assets/burger.jpg";
import apples from "@/assets/apples.jpg";
import bananas from "@/assets/bananas.jpg";
import tomatoes from "@/assets/tomatoes.jpg";
import broccoli from "@/assets/broccoli.jpg";
import milk from "@/assets/milk.jpg";
import paneer from "@/assets/paneer.jpg";
import yogurt from "@/assets/yogurt.jpg";
import cheese from "@/assets/cheese.jpg";
import dishwash from "@/assets/dishwash.jpg";
import tissues from "@/assets/tissues.jpg";
import charger from "@/assets/charger.jpg";
import facewash from "@/assets/facewash.jpg";
import night_shift from "@/assets/night-shift.jpg";
import monsoon_letters from "@/assets/monsoon-letters.jpg";
import orbit_nine from "@/assets/orbit-nine.jpg";
import last_train from "@/assets/last-train.jpg";
import thali from "@/assets/thali.jpg";
import basket from "@/assets/basket.jpg";
import poster1 from "@/assets/poster1.jpg";
import poster2 from "@/assets/poster2.jpg";

export type Service = "food" | "shop" | "courier" | "movie";

export const serviceMeta: Record<Service, { label: string; color: string; bg: string; text: string }> = {
  food: { label: "Food", color: "food", bg: "bg-food", text: "text-food" },
  shop: { label: "Groceries", color: "grocery", bg: "bg-grocery", text: "text-grocery" },
  courier: { label: "Courier", color: "courier", bg: "bg-courier", text: "text-courier" },
  movie: { label: "Movies", color: "cinema", bg: "bg-cinema", text: "text-cinema" },
};

export type Dish = { id: string; name: string; price: number; veg: boolean; desc: string };
export type Restaurant = {
  id: string; name: string; cuisine: string; rating: number; eta: number; forTwo: number; image: string; menu: Dish[];
};

export const restaurants: Restaurant[] = [
  {
    id: "mylapore", name: "Mylapore Mess", cuisine: "South Indian", rating: 4.6, eta: 24, forTwo: 280, image: thali,
    menu: [
      { id: "d1", name: "Ghee Roast Dosa", price: 149, veg: true, desc: "Crisp dosa roasted in ghee, sambar & 3 chutneys" },
      { id: "d2", name: "Mini Tiffin", price: 199, veg: true, desc: "Idli, vada, mini dosa, kesari" },
      { id: "d3", name: "Filter Coffee", price: 49, veg: true, desc: "Strong decoction, frothy milk" },
      { id: "d10", name: "Podi Idli", price: 119, veg: true, desc: "Steamed idlis tossed in fragrant lentil spice" },
      { id: "d11", name: "Medu Vada", price: 89, veg: true, desc: "Crisp lentil fritters with coconut chutney" },
      { id: "d12", name: "South Indian Meals", price: 249, veg: true, desc: "Rice, sambar, rasam, vegetables and curd" },
    ],
  },
  {
    id: "nizam", name: "Nizam's Kitchen", cuisine: "Hyderabadi · Biryani", rating: 4.4, eta: 32, forTwo: 450, image: biryani,
    menu: [
      { id: "d4", name: "Hyderabadi Dum Biryani", price: 259, veg: false, desc: "Slow-cooked chicken biryani with mirchi ka salan" },
      { id: "d5", name: "Veg Dum Biryani", price: 219, veg: true, desc: "Seasonal vegetables, saffron rice" },
      { id: "d6", name: "Double ka Meetha", price: 99, veg: true, desc: "Bread pudding, dry fruits" },
      { id: "d13", name: "Chicken 65", price: 199, veg: false, desc: "Spiced crispy chicken with curry leaves" },
      { id: "d14", name: "Mutton Dum Biryani", price: 349, veg: false, desc: "Tender mutton layered with aromatic basmati" },
      { id: "d15", name: "Khubani ka Meetha", price: 129, veg: true, desc: "Apricot dessert with cream" },
    ],
  },
  {
    id: "punjab", name: "Punjab Grill House", cuisine: "North Indian", rating: 4.7, eta: 28, forTwo: 500, image: thali,
    menu: [
      { id: "d7", name: "Paneer Butter Masala", price: 189, veg: true, desc: "Cottage cheese in tomato-butter gravy" },
      { id: "d8", name: "Butter Naan", price: 45, veg: true, desc: "Tandoor-baked, brushed with butter" },
      { id: "d9", name: "Dal Makhani", price: 169, veg: true, desc: "Black lentils simmered overnight" },
      { id: "d16", name: "Tandoori Chicken", price: 299, veg: false, desc: "Yogurt-marinated chicken from the clay oven" },
      { id: "d17", name: "Jeera Rice", price: 129, veg: true, desc: "Fluffy basmati tempered with cumin" },
      { id: "d18", name: "Gulab Jamun", price: 79, veg: true, desc: "Two warm milk dumplings in cardamom syrup" },
    ],
  },
  { id: "oven", name: "The Woodfire Oven", cuisine: "Italian \u00b7 Pizza", rating: 4.5, eta: 30, forTwo: 650, image: pizza, menu: [
    { id: "d19", name: "Margherita Pizza", price: 299, veg: true, desc: "San Marzano tomato, mozzarella and basil" },
    { id: "d20", name: "Farmhouse Pizza", price: 349, veg: true, desc: "Peppers, mushrooms, olives and mozzarella" },
    { id: "d21", name: "Pepperoni Pizza", price: 399, veg: false, desc: "Smoked pepperoni and melted cheese" },
    { id: "d22", name: "Garlic Bread", price: 129, veg: true, desc: "Toasted sourdough with garlic butter" },
    { id: "d23", name: "Penne Arrabbiata", price: 269, veg: true, desc: "Penne in a spicy tomato sauce" },
    { id: "d24", name: "Tiramisu", price: 179, veg: true, desc: "Coffee-soaked layers with mascarpone" },
  ] },
  { id: "wok", name: "Wok & Roll", cuisine: "Asian \u00b7 Chinese", rating: 4.3, eta: 27, forTwo: 450, image: noodles, menu: [
    { id: "d25", name: "Veg Hakka Noodles", price: 179, veg: true, desc: "Wok-tossed noodles with crunchy vegetables" },
    { id: "d26", name: "Chicken Fried Rice", price: 219, veg: false, desc: "Fragrant rice with egg and chicken" },
    { id: "d27", name: "Steamed Veg Momos", price: 149, veg: true, desc: "Six dumplings with spicy dipping sauce" },
    { id: "d28", name: "Chilli Paneer", price: 229, veg: true, desc: "Crispy paneer in a tangy chilli glaze" },
    { id: "d29", name: "Chicken Manchurian", price: 249, veg: false, desc: "Chicken with garlic and soy gravy" },
    { id: "d30", name: "Spring Rolls", price: 139, veg: true, desc: "Crispy rolls stuffed with vegetables" },
  ] },
  { id: "burger-lab", name: "Burger Lab", cuisine: "Burgers \u00b7 American", rating: 4.6, eta: 22, forTwo: 500, image: burger, menu: [
    { id: "d31", name: "Classic Chicken Burger", price: 229, veg: false, desc: "Grilled chicken, cheddar and house sauce" },
    { id: "d32", name: "Crispy Veg Burger", price: 179, veg: true, desc: "Vegetable patty with fresh lettuce" },
    { id: "d33", name: "Double Cheese Burger", price: 299, veg: false, desc: "Two chicken patties and double cheddar" },
    { id: "d34", name: "Peri Peri Fries", price: 119, veg: true, desc: "Crispy fries with peri peri seasoning" },
    { id: "d35", name: "Chocolate Shake", price: 149, veg: true, desc: "Rich cocoa blended with vanilla ice cream" },
    { id: "d36", name: "Onion Rings", price: 129, veg: true, desc: "Golden battered onion rings" },
  ] },
];

export type Product = { id: string; name: string; category: string; price: number; unit: string; stock: number; image: string };
export const productCategories = ["All", "Fresh", "Dairy", "Household", "Electronics", "Personal care"];
export const products: Product[] = [
  { id: "p1", name: "Weekly Fresh Basket", category: "Fresh", price: 649, unit: "24 items", stock: 12, image: basket },
  { id: "p2", name: "Toned Milk", category: "Dairy", price: 30, unit: "500 ml", stock: 80, image: milk },
  { id: "p3", name: "Paneer Block", category: "Dairy", price: 95, unit: "200 g", stock: 25, image: paneer },
  { id: "p4", name: "Alphonso Mangoes", category: "Fresh", price: 399, unit: "6 pcs", stock: 0, image: basket },
  { id: "p5", name: "Dishwash Gel", category: "Household", price: 189, unit: "750 ml", stock: 40, image: dishwash },
  { id: "p6", name: "USB-C Fast Charger", category: "Electronics", price: 899, unit: "25W", stock: 9, image: charger },
  { id: "p7", name: "Neem Face Wash", category: "Personal care", price: 149, unit: "100 ml", stock: 33, image: facewash },
  { id: "p8", name: "Basmati Rice", category: "Fresh", price: 245, unit: "1 kg", stock: 50, image: basket },
  { id: "p9", name: "Royal Gala Apples", category: "Fresh", price: 179, unit: "4 pcs", stock: 35, image: apples },
  { id: "p10", name: "Robusta Bananas", category: "Fresh", price: 49, unit: "6 pcs", stock: 42, image: bananas },
  { id: "p11", name: "Farm Tomatoes", category: "Fresh", price: 39, unit: "500 g", stock: 60, image: tomatoes },
  { id: "p12", name: "Fresh Broccoli", category: "Fresh", price: 89, unit: "1 pc", stock: 20, image: broccoli },
  { id: "p13", name: "Natural Yogurt", category: "Dairy", price: 65, unit: "400 g", stock: 28, image: yogurt },
  { id: "p14", name: "Cheddar Cheese", category: "Dairy", price: 149, unit: "200 g", stock: 21, image: cheese },
  { id: "p15", name: "Full Cream Milk", category: "Dairy", price: 38, unit: "500 ml", stock: 54, image: milk },
  { id: "p16", name: "Kitchen Tissues", category: "Household", price: 79, unit: "100 sheets", stock: 45, image: tissues },
  { id: "p17", name: "Hand Wash", category: "Household", price: 99, unit: "250 ml", stock: 34, image: dishwash },
  { id: "p18", name: "Laundry Liquid", category: "Household", price: 229, unit: "1 litre", stock: 30, image: dishwash },
  { id: "p19", name: "Multi-surface Cleaner", category: "Household", price: 159, unit: "500 ml", stock: 26, image: dishwash },
  { id: "p20", name: "20W Wall Adapter", category: "Electronics", price: 699, unit: "20W", stock: 16, image: charger },
  { id: "p21", name: "Dual USB Charger", category: "Electronics", price: 499, unit: "2 ports", stock: 20, image: charger },
  { id: "p22", name: "Travel Charging Adapter", category: "Electronics", price: 999, unit: "Universal", stock: 14, image: charger },
  { id: "p23", name: "Gentle Face Cleanser", category: "Personal care", price: 199, unit: "150 ml", stock: 30, image: facewash },
  { id: "p24", name: "Aloe Vera Gel", category: "Personal care", price: 129, unit: "100 ml", stock: 24, image: facewash },
  { id: "p25", name: "Moisturizing Cream", category: "Personal care", price: 249, unit: "100 ml", stock: 18, image: facewash },
  { id: "p26", name: "Daily Sunscreen", category: "Personal care", price: 349, unit: "50 ml", stock: 22, image: facewash },
];

export type Movie = { id: string; title: string; genre: string; language: string; duration: string; cert: string; rating: number; poster: string; synopsis: string };
export const movies: Movie[] = [
  { id: "kanda-kothi", title: "Kanda Kothi", genre: "Thriller", language: "Tamil", duration: "2h 14m", cert: "U/A", rating: 8.4, poster: poster1, synopsis: "A night-shift cabbie in rain-soaked Madurai becomes the only witness to a crime nobody wants solved." },
  { id: "onam-house", title: "Onam House", genre: "Comedy", language: "Malayalam", duration: "2h 02m", cert: "U", rating: 7.9, poster: poster2, synopsis: "One festival, one ancestral home, eleven relatives and a dog who knows every secret." },
  { id: "night-shift", title: "Night Shift", genre: "Action", language: "Hindi", duration: "2h 18m", cert: "U/A", rating: 8.2, poster: night_shift, synopsis: "A motorcycle courier races through Bengaluru to deliver a package that could change the city forever." },
  { id: "monsoon-letters", title: "Monsoon Letters", genre: "Romance", language: "Kannada", duration: "2h 06m", cert: "U", rating: 8.0, poster: monsoon_letters, synopsis: "Two strangers exchange forgotten letters during a monsoon, discovering a love story that mirrors their own." },
  { id: "orbit-nine", title: "Orbit Nine", genre: "Sci-fi", language: "English", duration: "2h 28m", cert: "U/A", rating: 8.7, poster: orbit_nine, synopsis: "An astronaut stranded on a distant planet receives a mysterious signal from a place that should not exist." },
  { id: "last-train", title: "The Last Train", genre: "Comedy", language: "Telugu", duration: "2h 10m", cert: "U", rating: 7.8, poster: last_train, synopsis: "Five friends miss their train and turn a chaotic weekend journey into an adventure they will never forget." },
];

export const cinemas = [
  { id: "pvr-forum", name: "PVR Forum Mall", area: "Koramangala", shows: ["10:15 AM", "1:40 PM", "6:15 PM", "9:30 PM"], price: 300 },
  { id: "inox-garuda", name: "INOX Garuda", area: "MG Road", shows: ["11:00 AM", "3:20 PM", "7:45 PM"], price: 340 },
  { id: "cinepolis", name: "Cinépolis Royal Meenakshi", area: "Bannerghatta Road", shows: ["10:30 AM", "2:00 PM", "6:30 PM", "10:00 PM"], price: 280 },
  { id: "pvr-orion", name: "PVR Orion", area: "Rajajinagar", shows: ["11:15 AM", "3:00 PM", "7:00 PM", "10:15 PM"], price: 320 },
];

export const orderSteps: Record<Service, string[]> = {
  food: ["Placed", "Accepted", "Preparing", "Out for delivery", "Delivered"],
  shop: ["Placed", "Packed", "Picked up", "In transit", "Delivered"],
  courier: ["Requested", "Accepted", "Picked up", "In transit", "Delivered"],
  movie: ["Confirmed"],
};

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
