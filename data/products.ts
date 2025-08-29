export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  color: string;
};

// New Category type definition
export type Category = {
  name: string;
  slug: string;
  color: string;
  description: string;
};

export const productsList: Product[] = [
  // Smartphones
  {
    id: "product001",
    name: "Smartphone Pro X",
    price: 999,
    description:
      "A high-end smartphone with advanced camera and display technology.",
    image: "/product001.png",
    category: "smartphones",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product002",
    name: "Smartphone Mini 12",
    price: 699,
    description: "Compact and powerful smartphone with a sleek design.",
    image: "/product002.png",
    category: "smartphones",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product003",
    name: "Smartphone Z",
    price: 1299,
    description: "Next-gen foldable phone with a stunning AMOLED display.",
    image: "/product003.png",
    category: "smartphones",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },

  // TVs
  {
    id: "product004",
    name: "Ultra HD 4K TV",
    price: 1299,
    description:
      "A stunning 4K UHD television with an immersive viewing experience.",
    image: "/product004.png",
    category: "televisions",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product005",
    name: "Smart OLED TV",
    price: 1599,
    description:
      "An OLED TV with perfect blacks and vibrant colors for the best experience.",
    image: "/product005.png",
    category: "televisions",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product006",
    name: "Curved 8K Smart TV",
    price: 2999,
    description:
      "A revolutionary 8K curved TV with AI-enhanced picture quality.",
    image: "/product006.png",
    category: "televisions",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },

  // Headphones
  {
    id: "product007",
    name: "Wireless Noise-Canceling Headphones",
    price: 299,
    description:
      "Premium headphones with active noise cancellation and superior sound quality.",
    image: "/product007.png",
    category: "headphones",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product008",
    name: "Gaming Headset X1",
    price: 199,
    description: "A high-performance gaming headset with 7.1 surround sound.",
    image: "/product008.png",
    category: "headphones",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product009",
    name: "Sports Earbuds Pro",
    price: 149,
    description: "Water-resistant wireless earbuds designed for active users.",
    image: "/product009.png",
    category: "headphones",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },

  // Laptops
  {
    id: "product010",
    name: "Gaming Laptop Ultra",
    price: 1899,
    description:
      "A high-end gaming laptop with an RTX 4090 GPU and 240Hz display.",
    image: "/product010.png",
    category: "laptops",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product011",
    name: "Business Laptop Pro",
    price: 1299,
    description:
      "A sleek and powerful laptop designed for productivity and business users.",
    image: "/product011.png",
    category: "laptops",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product012",
    name: "2-in-1 Convertible Laptop",
    price: 1099,
    description: "A flexible 2-in-1 touchscreen laptop with a stylus pen.",
    image: "/product012.png",
    category: "laptops",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },

  // Smartwatches
  {
    id: "product013",
    name: "Smartwatch Series 7",
    price: 399,
    description:
      "A sleek and stylish smartwatch with health tracking features.",
    image: "/product013.png",
    category: "smartwatches",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product014",
    name: "Rugged Adventure Smartwatch",
    price: 499,
    description:
      "Built for durability and extreme conditions with GPS tracking.",
    image: "/product014.png",
    category: "smartwatches",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product015",
    name: "Luxury Titanium Smartwatch",
    price: 899,
    description:
      "A premium smartwatch with a titanium build and sapphire crystal display.",
    image: "/product015.png",
    category: "smartwatches",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },

  // Cameras
  {
    id: "product016",
    name: "Professional DSLR Camera",
    price: 1499,
    description:
      "High-resolution DSLR camera with advanced shooting features for professionals.",
    image: "/product016.png",
    category: "cameras",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product017",
    name: "Mirrorless 4K Camera",
    price: 1199,
    description:
      "Compact mirrorless camera with 4K video recording and interchangeable lenses.",
    image: "/product017.png",
    category: "cameras",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product018",
    name: "Action Camera Pro",
    price: 349,
    description:
      "Waterproof action camera for capturing your adventures in stunning detail.",
    image: "/product018.png",
    category: "cameras",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },

  // Tablets
  {
    id: "product019",
    name: "Premium Tablet Pro",
    price: 899,
    description:
      "High-performance tablet with a stunning display and powerful processor.",
    image: "/product019.png",
    category: "tablets",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product020",
    name: "Drawing Tablet",
    price: 649,
    description:
      "Specialized tablet for digital artists with pressure sensitivity.",
    image: "/product020.png",
    category: "tablets",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product021",
    name: "Compact Tablet Mini",
    price: 399,
    description:
      "Portable tablet that fits in your pocket with all-day battery life.",
    image: "/product021.png",
    category: "tablets",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },

  // Speakers
  {
    id: "product022",
    name: "Smart Home Speaker",
    price: 199,
    description: "Voice-controlled speaker with integrated AI assistant.",
    image: "/product022.png",
    category: "speakers",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product023",
    name: "Portable Bluetooth Speaker",
    price: 129,
    description:
      "Waterproof portable speaker with up to 20 hours of battery life.",
    image: "/product023.png",
    category: "speakers",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
  {
    id: "product024",
    name: "Premium Soundbar",
    price: 499,
    description:
      "High-fidelity soundbar with wireless subwoofer for immersive home theater audio.",
    image: "/product024.png",
    category: "speakers",
    color: "bg-gradient-to-r from-emerald-500 to-teal-700",
  },
];

// Add categories array
export const categories: Category[] = [
  {
    name: "Smartphones",
    slug: "smartphones",
    color: "#d1495b",
    description: "Latest mobile devices with cutting-edge features",
  },
  {
    name: "Smart TVs",
    slug: "televisions",
    color: "#00798c",
    description: "High-definition displays for immersive viewing",
  },
  {
    name: "Headphones",
    slug: "headphones",
    color: "#edae49",
    description: "Premium audio gear for music enthusiasts",
  },
  {
    name: "Laptops",
    slug: "laptops",
    color: "#30638e",
    description: "Powerful computers for work and entertainment",
  },
  {
    name: "Smart Watches",
    slug: "smartwatches",
    color: "#003d5b",
    description: "Wearable tech to track fitness and stay connected",
  },
  {
    name: "Cameras",
    slug: "cameras",
    color: "#d1495b",
    description: "Capture memories with high-quality photography",
  },
  {
    name: "Tablets",
    slug: "tablets",
    color: "#edae49",
    description: "Versatile devices for work and entertainment",
  },
  {
    name: "Speakers",
    slug: "speakers",
    color: "#00798c",
    description: "Premium sound systems for your home",
  },
];
