export type Project = {
  id: number;
  nameKey: string;
  sold: number;

  priceBefore: number;
  discount: number;

  units: number;
  area: string;
  bathrooms: number;
  rooms: number;

  image: string;
  images: string[];

  map: string;
  phone: string;
  isSoldOut?: boolean;
};

export const projects: Project[] = [
  {
    id: 1,
    sold: 95,
    nameKey: "maz44",
    priceBefore: 548000,
    discount: 45000,

    units: 20,
    area: "116 - 216 م²",
    bathrooms: 3,
    rooms: 4,

    image: "/images/maz44.jpg",

    images: [
      "/images/maz44-1.jpg",
      "/images/maz44-2.jpg",
      "/images/maz44-3.jpg",
      "/images/maz44-4.jpg",
      "/images/maz44-5.jpg",
      "/images/maz44-6.jpg",
      "/images/maz44-7.jpg",
      "/images/maz44-8.jpg",
    ],

    map: "https://maps.app.goo.gl/pJwDJZAm3ac5VfEb9?g_st=ic",
    phone: "https://wa.me/966550500407",
  },

  {
    id: 2,
    nameKey: "maz45",
    sold: 100,
    isSoldOut: true,
    priceBefore: 620000,
    discount: 50000,

    units: 18,
    area: "140 - 210 م²",
    bathrooms: 3,
    rooms: 4,

    image: "/images/maz45.jpeg",

    images: [],

    map: "https://maps.app.goo.gl/example",
    phone: "https://wa.me/966550500407",
  },

  {
    id: 4,
    nameKey: "maz46_47",
    sold: 80,

    priceBefore: 558000,
    discount: 45000,

    units: 28,
    area: "155 - 225 م²",
    bathrooms: 3,
    rooms: 4,

    image: "/images/maz46.jpg",

    images: [
      "/images/maz46.jpg",
      "/images/maz46-1.jpg",
      "/images/maz46-2.jpg",
      "/images/maz46-3.jpg",
      "/images/maz46-4.jpg",
      "/images/maz46-5.jpg",
      "/images/maz46-6.jpg",
      "/images/maz46-7.jpg",
    ],

    map: "https://maps.app.goo.gl/sFdjh9ABfa4YPPJ29",
    phone: "https://wa.me/966550500407",
  },

  {
    id: 3,
    nameKey: "alnoud7",
    sold: 5,

    priceBefore: 500000,
    discount: 0,

    units: 13,
    area: "132 - 240 م²",
    bathrooms: 3,
    rooms: 4,

    image: "/images/residence.jpg",

    images: [
      "/images/residence1.jpg",
      "/images/residence2.jpg",
      "/images/residence3.jpg",
      "/images/residence4.jpg",
      "/images/residence5.jpg",
      "/images/residence6.jpg",
      "/images/residence7.jpg",
      "/images/residence8.jpg",
    ],

    map: "https://maps.app.goo.gl/Z9gBm8pjFrVeNqnp8?g_st=ic",
    phone: "https://wa.me/966580548145",
  },
];
