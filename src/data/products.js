// src/data/products.js
// ملف يحتوي على بيانات المنتجات - يمكن استبداله بـ API لاحقاً

export const categories = [
  { id: "processors", name: "PROCESSORS", nameAr: "المعالجات" },
  { id: "graphics", name: "GRAPHICS CARDS", nameAr: "كروت الشاشة" },
  { id: "motherboards", name: "MOTHERBOARDS", nameAr: "اللوحات الأم" },
  { id: "memory", name: "MEMORY", nameAr: "الذاكرة" },
  { id: "storage", name: "STORAGE", nameAr: "التخزين" },
  { id: "cooling", name: "COOLING", nameAr: "التبريد" },
];

export const products = [
  // PROCESSORS
  {
    id: "proc-001",
    name: "Fosle Fits",
    brand: "Fonis Band",
    category: "PROCESSORS",
    categoryId: "processors",
    price: 11.9,
    oldPrice: null,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtvXfQisRHQORr_ag2nCd_ZMJKx-kiJ83Iew&s",
    rating: 4.5,
    reviewCount: 234,
    inStock: true,
    badge: { type: "new", text: "جديد" },
    specs: {
      cores: "8 Cores",
      threads: "16 Threads",
      speed: "3.6 GHz",
    },
  },
  {
    id: "proc-002",
    name: "Staplis Cards",
    brand: "Slrals Band",
    category: "PROCESSORS",
    categoryId: "processors",
    price: 13.9,
    oldPrice: null,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsIJY1JaM1xGweQdOOA8GFgljnTDbY3i5t6A&s",
    rating: 4.8,
    reviewCount: 567,
    inStock: true,
    badge: { type: "hot", text: "الأكثر مبيعاً" },
  },

  // GRAPHICS CARDS
  {
    id: "gpu-001",
    name: "Grarics Cards",
    brand: "Fonic Band",
    category: "GRAPHICS CARDS",
    categoryId: "graphics",
    price: 13.9,
    oldPrice: 16.9,
    image:
      "https://media.hswstatic.com/eyJidWNrZXQiOiJjb250ZW50Lmhzd3N0YXRpYy5jb20iLCJrZXkiOiJnaWZcL2dyYXBoaWNzLWNhcmQtdXBkYXRlMS5qcGciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjgyOH19fQ==",
    rating: 4.7,
    reviewCount: 892,
    inStock: true,
    badge: { type: "sale", text: "تخفيض" },
    specs: {
      memory: "8GB GDDR6",
      power: "220W",
      ports: "HDMI, DP",
    },
  },
  {
    id: "gpu-002",
    name: "Graphics",
    brand: "Fonis Band",
    category: "GRAPHICS CARDS",
    categoryId: "graphics",
    price: 15.9,
    oldPrice: null,
    image: "https://via.placeholder.com/400x400/2D2D2D/D4AF37?text=GPU+2",
    rating: 4.9,
    reviewCount: 1245,
    inStock: true,
    badge: { type: "hot", text: "الأكثر مبيعاً" },
  },

  // MOTHERBOARDS
  {
    id: "mb-001",
    name: "Fead Widenit",
    brand: "Slrals Band",
    category: "MOTHERBOARDS",
    categoryId: "motherboards",
    price: 14.9,
    oldPrice: null,
    image: "https://via.placeholder.com/400x400/2D2D2D/D4AF37?text=Motherboard",
    rating: 4.6,
    reviewCount: 456,
    inStock: true,
    badge: null,
    specs: {
      socket: "AM4",
      chipset: "B550",
      memory: "DDR4",
    },
  },
  {
    id: "mb-002",
    name: "Sleted Cards",
    brand: "Fonic Band",
    category: "MOTHERBOARDS",
    categoryId: "motherboards",
    price: 11.9,
    oldPrice: null,
    image:
      "https://via.placeholder.com/400x400/2D2D2D/D4AF37?text=Motherboard+2",
    rating: 4.4,
    reviewCount: 321,
    inStock: false,
    badge: null,
  },

  // MEMORY
  {
    id: "mem-001",
    name: "RGB Performance RAM",
    brand: "Corsair",
    category: "MEMORY",
    categoryId: "memory",
    price: 89.9,
    oldPrice: 99.9,
    image: "https://via.placeholder.com/400x400/2D2D2D/D4AF37?text=RAM",
    rating: 4.8,
    reviewCount: 678,
    inStock: true,
    badge: { type: "sale", text: "تخفيض" },
    specs: {
      capacity: "16GB (2x8GB)",
      speed: "3200MHz",
      type: "DDR4",
    },
  },

  // STORAGE
  {
    id: "stor-001",
    name: "NVMe SSD Pro",
    brand: "Samsung",
    category: "STORAGE",
    categoryId: "storage",
    price: 129.9,
    oldPrice: null,
    image: "https://via.placeholder.com/400x400/2D2D2D/D4AF37?text=SSD",
    rating: 4.9,
    reviewCount: 1523,
    inStock: true,
    badge: { type: "hot", text: "الأكثر مبيعاً" },
    specs: {
      capacity: "1TB",
      speed: "7000 MB/s",
      type: "NVMe Gen4",
    },
  },

  // COOLING
  {
    id: "cool-001",
    name: "RGB CPU Cooler",
    brand: "Cooler Master",
    category: "COOLING",
    categoryId: "cooling",
    price: 79.9,
    oldPrice: null,
    image: "https://via.placeholder.com/400x400/2D2D2D/D4AF37?text=Cooler",
    rating: 4.7,
    reviewCount: 445,
    inStock: true,
    badge: { type: "new", text: "جديد" },
    specs: {
      type: "AIO Liquid",
      fans: "3x120mm",
      tdp: "250W",
    },
  },
];

// Helper functions
export const getProductsByCategory = (categoryId) => {
  return products.filter((product) => product.categoryId === categoryId);
};

export const getFeaturedProducts = () => {
  return products.filter((product) => product.badge?.type === "hot");
};

export const getProductById = (productId) => {
  return products.find((product) => product.id === productId);
};
