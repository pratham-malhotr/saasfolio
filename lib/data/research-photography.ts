export type PhotoCredit = {
  author: string;
  sourceUrl: string;
  licenseUrl: string;
};

export type ResearchPhoto = {
  src: string;
  alt: string;
  credit: PhotoCredit;
};

function unsplash(file: string, alt: string, author: string, sourceSlug: string): ResearchPhoto {
  return {
    src: `/images/research/${file}.webp`,
    alt,
    credit: { author, sourceUrl: `https://unsplash.com/photos/${sourceSlug}`, licenseUrl: "https://unsplash.com/license" },
  };
}

export const hostingHeroPhoto = unsplash(
  "hosting-aisle", "A data center with black and white server cabinets beneath overhead cabling",
  "Taylor Vick", "server-room-with-network-cabinets-aWslrFhs1w4",
);

export const comparisonHeroPhoto = unsplash(
  "software-workshop", "Overhead view of people working at a shared table with several laptops and notebooks",
  "Marvin Meyer", "people-sitting-down-near-table-with-assorted-laptop-computers-SYTO3xs06fU",
);
