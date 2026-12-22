export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const PHOTOS: readonly Photo[] = [
  {
    src: "/photos/couple-1.png",
    alt: "Ananya and Parth, a close portrait",
    width: 650,
    height: 620,
  },
  {
    src: "/photos/couple-2.png",
    alt: "Ananya and Parth seated together",
    width: 714,
    height: 619,
  },
  {
    src: "/photos/couple-3.png",
    alt: "Ananya and Parth standing together",
    width: 585,
    height: 619,
  },
];
