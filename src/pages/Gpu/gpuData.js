const gpuProducts = [
  {
    image: "/images/gpu/g2.png",
    name: "AMD RADEON RX9070 OC 16GB BLACK",
    price: 2900,
  },
  {
    image: "/images/gpu/g1.png",
    name: "GPU GIGABYTE GEFORCE RTX3050 WINDFORCE OC V2 6GB",
    price: 700,
  },
  {
    image: "/images/gpu/g3.png",
    name: "GPU ASUS DUAL RTX4060TI-O8G-GAMING WHITE",
    price: 2000,
  },
  {
    image: "/images/gpu/g4.png",
    name: "GPU ASUS ROG ASTRAL RTX5080-O16G-GAMING-WHITE",
    price: 7000,
  },
  {
    image: "/images/gpu/g5.png",
    name: "GPU MSI GEFORCE RTX5060 INSPIRE 2X OC 8G BLACK",
    price: 1600,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/10/GPU-ASUS-5070TI-16.png",
    name: "GPU ASUS ROG STRIX GAMING RTX5070TI OC 16GB BLACK",
    price: 4900,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/05/GPU-GB-5060TI-OC.png",
    name: "GPU GIGABYTE GEFORCE RTX5060TI",
    price: 2300,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/05/GPU-GB-5060TI-ERO.png",
    name: "GPU GIGABYTE GEFORCE RTX5060TI",
    price: 2400,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/10/GPU-GB-5060-AERO.png",
    name: "GPU GIGABYTE GEFORCE RTX5060-AERO-OC-8G",
    price: 1624,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/05/GPU-GB-5060-OC.png",
    name: "GPU GIGABYTE GEFORCE RTX5060 GAMING OC 8G",
    price: 1563,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/06/GPU-MSI-5060VENTUS.png",
    name: "GPU MSI GEFORCE RTX5060 8GB VENTUS 2X OC BLACK",
    price: 1550,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/06/GPU-MSI-5060-SHADOW.png",
    name: "GPU MSI GEFORCE RTX5060 8GB SHADOW 2X OC BLACK",
    price: 1420,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/07/GPU-MSI-5060-TRIO.png",
    name: "GPU MSI GEFORCE RTX5060 8GB GAMING TRIO OC BLACK",
    price: 1650,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/06/GPU-MSI-3050VENTUS.png",
    name: "GPU MSI GEFORCE RTX3050 6GB VENTUS 2X OC BLACK",
    price: 766,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/10/GPU-MSI-5060TI-V3X.png",
    name: "GPU MSI GEFORCE RTX5060TI VENTUS 3X OC 16GB",
    price: 2135,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/05/GPU-MSI-5060TI-TRIOC.png",
    name: "GPU MSI GEFORCE RTX5060TI GAMING TRIO OC 16GB",
    price: 2450,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/07/GPU-MSI-5060VENTUS-W.png",
    name: "GPU MSI GEFORCE RTX5060 8GB VENTUS 2X OC WHITE",
    price: 1550,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/04/GPU-MSI-5070-VENTUS.png",
    name: "GPU MSI GEFORCE RTX5070 VENTUS 2X OC 12GB",
    price: 2650,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/06/GPU-MSI-5070VANG.png",
    name: "GPU MSI GEFORCE RTX5070 VANGUARD SOC 12GB",
    price: 3000,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/07/GPU-MSI-5070-SHADOW.png",
    name: "GPU MSI GEFORCE RTX5070 12GB SHADOW 3X OC BLACK",
    price: 2655,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/06/GPU-MSI-5070-TRIO.png",
    name: "GPU MSI GEFORCE RTX5070 12GB GAMING TRIO OC BLACK",
    price: 2850,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/04/GPU-MSI5080-TRIO.png",
    name: "GPU MSI GEFORCE RTX5080 16GB GAMING TRIO OC BLACK",
    price: 5700,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/05/GPU-MSI-5070TI-SHADOW.png",
    name: "GPU MSI GEFORCE RTX5070TI 16GB SHADOW 3X OC BLACK",
    price: 3600,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/10/GPU-MSI-5070TI-TOC-W.png",
    name: "GPU MSI GEFORCE RTX5070TI 16GB GAMING TRIO OC WHITE",
    price: 4080,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/04/GPU-MSI-5070VENTUS-W.png",
    name: "GPU MSI GEFORCE RTX5070 VENTUS 2X OC 12GB WHITE",
    price: 3250,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/10/GPU-ZOTAC-5070AMP.png",
    name: "GPU ZOTAC GEFORCE RTX5070 AMP 12GB WHITE",
    price: 2646,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/08/GPU-5090-TRIO-B.png",
    name: "GPU MSI GEFORCE RTX5090 32GB GAMING TRIO OC BLACK",
    price: 11200,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2025/03/GPU-MSI-5080-SHADOW.png",
    name: "GPU MSI GEFORCE RTX5080 16GB SHADOW 3X OC BLACK",
    price: 5500,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2021/03/GPU-PHOE-1050TI.png",
    name: "GPU ASUS PHOENIX GTX 1050 TI 4GB",
    price: 500,
  },
  {
    image:
      "https://watanimall.com/wp-content/uploads/2020/12/GPU-ASUS-ROG-STRIX-RTX2060S-8G-GAMING.png",
    name: "GPU ASUS ROG STRIX RTX2060S-8G-GAMING",
    price: 1300,
  },
];

export default gpuProducts;

