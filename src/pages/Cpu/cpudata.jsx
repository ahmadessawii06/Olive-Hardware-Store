
const cpuProducts = [
  {
    "id": 1,
    "name": "AMD Athlon 3000G",
    "price": 160,
    "image":
      "https://m.media-amazon.com/images/I/61THc9DLMCL._AC_UF894,1000_QL80_.jpg",
  },
  {
    "id": 2,
    "name": "Intel Pentium Gold G6400",
    "price": 190,
    "image":
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSggU66YCTcUGFQ4XhBMFxAsdW9N-vWOzJ1YQ&s",
  },
  {
    "id": 3,
    "name": "Intel Pentium Gold G7400",
    "price": 220,
    "image":
      "https://m.media-amazon.com/images/I/41j8rqydUCL._AC_UF350,350_QL80_.jpg",
  },
  {
    "id": 4,
    "name": "AMD Ryzen 3 3100",
    "price": 260,
    "image": "https://tpucdn.com/review/amd-ryzen-3-3100/images/title.jpg",
  },
  {
    "id": 5,
    "name": "AMD Ryzen 3 3200G",
    "price": 290,
    "image": "https://tpucdn.com/review/amd-ryzen-3-3100/images/title.jpg",
  },
  {
    "id": 6,
    "name": "Intel Core i3-10100F",
    "price": 320,
    "image":
      "https://media.arvutitark.ee/7pVCy3BMx60GiIvGjcq65Pwh-pI=/trim/fit-in/800x800/filters:format(webp)/https%3A%2F%2Fcms.arvutitark.ee%2Fstorage%2Fmedia-hub-olev%2F2023%2F02%2F351958%2Fhpit-692_hpit_692_01.jpg",
  },
  {
    "id": 7,
    "name": "AMD Ryzen 3 4100",
    "price": 350,
    "image":
      "https://digitalpromo.co.uk/media/catalog/product/cache/1/image/1024x780/9df78eab33525d08d6e5fb8d27136e95/1/0/100-100000510box_0.jpg",
  },
  {
    "id": 8,
    "name": "Intel Core i3-12100F",
    "price": 390,
    "image":
      "https://media.arvutitark.ee/DteUfAo8_UhEt0Wk9dMzpT5SKwo=/trim/fit-in/800x800/https%3A%2F%2Fcms.arvutitark.ee%2Fstorage%2Fmedia-hub-olev%2F2023%2F02%2F353291%2Fhpit-759_hpit_759_01.jpg",
  },
  {
    "id": 9,
    "name": "Intel Core i3-13100F",
    "price": 420,
    "image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcdn3BZvHrqHCtm3w20Rx0oyEAEwOi8Uh4Zw&s"
  },
  {
    "id": 10,
    "name": "AMD Ryzen 3 5300G",
    "price": 450,
    "image":
      "https://m.media-amazon.com/images/I/61acCuEyDmL._AC_UF1000,1000_QL80_.jpg",
  },

  {
    "id": 11,
    "name": "AMD Ryzen 5 3500",
    "price": 480,
    "image":"https://th.bing.com/th/id/OIP.13jCx5LMBRo2FNPr5qXObAHaGW?w=182&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 12,
    "name": "Intel Core i5-10400F",
    "price": 520,
    image:
      "https://i.pcmag.com/imagery/reviews/02yNJwY2ZnqJ3MXc0UTDPmR-1..v1613599415.jpg",
  },
  {
    "id": 13,
    "name": "AMD Ryzen 5 3600",
    "price": 550,
    "image":
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRChrQEQirrudk2yBHBbO6XLKGTGD7LF0UJLQ&s",
  },
  {
    "id": 14,
    "name": "Intel Core i5-11400F",
    "price": 580,
    "image":"https://th.bing.com/th/id/OIP.pwe-gGoP7fNW4WDAT5jGWQHaFj?w=180&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 15,
    "name": "AMD Ryzen 5 5500",
    "price": 610,
    "image":
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9JGyKMEALm__-EAmbFF8D7EGF7lrYxlv_Ng&s",
  },
  {
    "id": 16,
    "name": "AMD Ryzen 5 5600",
    "price": 640,
    "image":"https://th.bing.com/th/id/OIP.6t61RC0OGqF80IvmPnlRxwHaEK?w=274&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 17,
    "name": "AMD Ryzen 5 5600X",
    "price": 680,
    "image":"https://th.bing.com/th/id/OIP.AiqsAVr-2gv2PVOVCsyGRwHaFj?w=89&h=90&c=1&rs=1&qlt=70&r=0&o=7&dpr=1.3&pid=InlineBlock&rm=3"
  },
  {
    "id": 18,
    "name": "Intel Core i5-12400F",
    "price": 710,
    "image":"https://th.bing.com/th/id/OIP.2JkykH2v1-I-fJZZgbPegwHaHa?w=204&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 19,
    "name": "Intel Core i5-12500",
    "price": 740,
    "image":"https://th.bing.com/th/id/OIP.0t3rSfXYV5lRd7Zg9ZLdHgHaH9?w=159&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 20,
    "name": "AMD Ryzen 5 7600",
    "price": 770,
    "image":"https://th.bing.com/th/id/OIP.Dgf54c77dIIzegRErt8lvAHaH_?w=153&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },

  {
    "id": 21,
    "name": "AMD Ryzen 5 7600X",
    "price": 840,
    "image":"https://th.bing.com/th/id/OIP.76OFy-sKSOHTPM9za4ZB4QHaE8?w=252&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 22,
    "name": "Intel Core i5-13400F",
    "price": 900,
    "image": "https://th.bing.com/th/id/OIP.TaQtAfEQAvm8kXkk1s9YaQHaHa?w=168&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
   {
    "id": 23,
    "name": "Intel Core i5-13600KF",
    "price": 970,
    "image": "https://th.bing.com/th/id/OIP.5U7fDHTtX_Dlu2R1Acz3XQHaHa?w=178&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 24,
    "name": "AMD Ryzen 5 7600X3D",
    "price": 1040,
    "image": "https://th.bing.com/th/id/OIP.fryMRpT-EpOETUuaxQc4swHaHa?w=175&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 25,
    "name": "Intel Core i5-14600K",
    "price": 1100,
    "image": "https://th.bing.com/th/id/OIP.gFYjMc2Li4LrccrhqfenXQHaFx?w=201&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 26,
    "name": "AMD Ryzen 7 5700X",
    "price": 1180,
    "image": "https://th.bing.com/th/id/OIP.iZjns0Kn5ErFAwELwVFK1QHaEK?w=248&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 27,
    "name": "AMD Ryzen 7 5800X",
    "price": 1250,
    "image": "https://th.bing.com/th/id/OIP.nbHFcCTNxDR9pfY7KS_m5wHaHa?w=161&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 28,
    "name": "Intel Core i7-12700F",
    "price": 1320,
    "image": "https://th.bing.com/th/id/OIP.04mdAEViUfYo-X1CrexoCAHaIV?w=161&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 29,
    "name": "AMD Ryzen 7 5800X3D",
    "price": 1400,
    "image": "https://th.bing.com/th/id/OIF.kzf5vKUCKqAAGLEQ1tRU8g?w=195&h=194&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 30,
    "name": "Intel Core i7-13700F",
    "price": 1480,
    "image": "https://th.bing.com/th/id/OIP.DLSgoZRTAyP4Ah3m3n-s0QHaFj?w=204&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 31,
    "name": "Ryzen 7 3700X",
    "price": 1560,
    "image": "https://th.bing.com/th/id/OIP.82XtUKP_ONYommZ7P0iVDQHaEK?w=254&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 32,
    "name": "AMD Ryzen 7 7700X",
    "price": 1640,
    "image": "https://th.bing.com/th/id/OIP.jVqIKODMHplZta2_hDb4egHaHa?w=162&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    "id": 33,
    "name": "Intel Core i7-13700K",
    "price": 1720,
    "image": "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400&h=400&fit=crop"
  },
  {
    "id": 34,
    "name": "AMD Ryzen 7 7800X3D",
    "price": 1800,
    "image": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop"
  },
  {
    "id": 35,
    "name": "Intel Core i7-14700K",
    "price": 1880,
    "image": "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400&h=400&fit=crop"
  },
  {
    "id": 36,
    "name": "AMD Ryzen 9 5900X",
    "price": 1960,
    "image": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop"
  },
  {
    "id": 37,
    "name": "AMD Ryzen 9 5950X",
    "price": 2040,
    "image": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop"
  },
  {
    "id": 38,
    "name": "Intel Core i9-12900K",
    "price": 2120,
    "image": "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400&h=400&fit=crop"
  },
  {
    "id": 39,
    "name": "AMD Ryzen 9 7900X",
    "price": 2200,
    "image": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop"
  },
  {
    "id": 40,
    "name": "AMD Ryzen 9 7900X3D",
    "price": 2280,
    "image": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop"
  },
  {
    "id": 41,
    "name": "Intel Core i9-13900F",
    "price": 2360,
    "image":
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400&h=400&fit=crop",
  },
  {
    "id": 42,
    "name": "Intel Core i9-13900K",
    "price": 2440,
    "image":
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400&h=400&fit=crop",
  },
  {
    "id": 43,
    "name": "AMD Ryzen 9 7950X",
    "price": 2520,
    "image":
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop",
  },
  {
    "id": 44,
    "name": "AMD Ryzen 9 7950X3D",
    "price": 2600,
    "image":
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop",
  },
  {
    "id": 45,
    "name": "Intel Core i9-14900F",
    "price": 2680,
    "image":
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400&h=400&fit=crop",
  },
  {
    "id": 46,
    "name": "Intel Core i9-14900K",
    "price": 2760,
    "image":
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400&h=400&fit=crop",
  },
  {
    "id": 47,
    "name": "AMD Ryzen 9 9900X",
    "price": 2840,
    "image":
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop",
  },
  {
    "id": 48,
    "name": "AMD Ryzen 9 9900X3D",
    "price": 2920,
    "image":
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop",
  },
  {
    "id": 49,
    "name": "AMD Ryzen 9 9950X",
    "price": 3000,
    "image":
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop",
  },
  {
    "id": 50,
    "name": "AMD Ryzen 9 9950X3D",
    "price": 3080,
    "image":
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop",
  },
];



export default cpuProducts;
