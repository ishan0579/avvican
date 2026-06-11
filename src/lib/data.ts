import { unsplash } from "./utils";

/* ── Brand & contact (language-independent; from avvican.com) ────── */
export const brand = {
  name: "AVVICAN",
  location: "Gran Canaria · Islas Canarias",
  email: "info@avvican.com",
  phone: "(+34) 681 105 548",
  phoneHref: "tel:+34681105548",
  emailHref: "mailto:info@avvican.com",
  instagram: "https://instagram.com/avvican/",
  facebook: "https://facebook.com/avvican.scp",
} as const;

/* ── Gallery images (dual marquee rows; no text to translate) ────── */
export const galleryTop = [
  unsplash("1566073771259-6a8506099945", 1000),
  unsplash("1582719508461-905c673771fd", 1000),
  unsplash("1520250497591-112f2f40a3f4", 1000),
  unsplash("1455587734955-081b22074882", 1000),
  unsplash("1551882547-ff40c63fe5fa", 1000),
  unsplash("1542314831-068cd1dbfeeb", 1000),
];
export const galleryBottom = [
  unsplash("1414235077428-338989a2e8c0", 1000),
  unsplash("1540541338287-41700207dee6", 1000),
  unsplash("1571896349842-33c89424de2d", 1000),
  unsplash("1564501049412-61c2a3083791", 1000),
  unsplash("1540555700478-4be289fbecef", 1000),
  unsplash("1571003123894-1f0594d2b5d9", 1000),
];

/* ── Destination film (Gran Canaria 4K drone — YouTube) ──────────── */
export const media = {
  filmId: "Toon9VARRIU",
  filmPoster: "https://i.ytimg.com/vi/Toon9VARRIU/maxresdefault.jpg",
} as const;

/* ── Real vacation rentals (the 27 live on avvican.com via Avaibook) ─
   Photos are served from Avaibook's CDN; each card books on the real
   bookonline.pro engine. Names/towns are proper nouns (no translation);
   guests/beds/baths/size are optional where the listing omits them.    */
export type Property = {
  id: string;
  name: string;
  town: string;
  guests?: number;
  beds?: number;
  baths?: number;
  size?: number; // m²
  image: string; // card thumbnail (first gallery photo)
  images: string[]; // full gallery
  url: string; // live booking engine (kept for reference)
};

const av = (p: string) =>
  `https://static.avaibook.com/uploads/fotos_alojs/alojamiento_w1280/${p}`;
const book = (id: string) => `https://bookonline.pro/es/property/${id}`;

// Three listings render their photos client-side only, so their real CDN URLs
// can't be scraped — those use a tasteful Gran Canaria fallback gallery.
const raw: Omit<Property, "image">[] = [
  { id: "392551", name: "Nueva Suecia 716", town: "San Agustín", beds: 1, baths: 1, url: book("392551"), images: [av("1/392551_3a14f7bab4_37.jpg"), av("1/392551_8da2b231bf_24.jpg"), av("1/392551_b6d2b3d584_25.jpg"), av("1/392551_4b75839be8_4.jpg")] },
  { id: "361016", name: "Villa Sofía Maspalomas", town: "Maspalomas", guests: 6, beds: 3, baths: 4, size: 225, url: book("361016"), images: [av("6/361016_640ef7591dfe2_1.jpg"), av("6/361016_640ef7591eebf_2.jpg"), av("6/361016_640ef7591f600_3.jpg"), av("6/361016_640ef7592008f_4.jpg")] },
  { id: "381805", name: "House Viñol 24", town: "Las Palmas de Gran Canaria", guests: 4, beds: 2, baths: 2, size: 70, url: book("381805"), images: [av("5/381805_667b19ff47561_1.jpg"), av("5/381805_667b19ff48e28_2.jpg"), av("5/381805_667b19ff49ec1_3.jpg"), av("5/381805_667b19ff4acf5_4.jpg")] },
  { id: "401645", name: "Guanarteme Vista Surf", town: "Las Palmas de Gran Canaria", beds: 2, baths: 1, size: 75, url: book("401645"), images: [av("5/401645_60a93d02db_2.jpg"), av("5/401645_0593516fd2_13.jpg"), av("5/401645_4bf8d402bb_3.jpg"), av("5/401645_b5a1a68d2c_6.jpg")] },
  { id: "401492", name: "Luján Pérez 44", town: "Las Palmas de Gran Canaria", guests: 4, beds: 2, baths: 2, size: 80, url: book("401492"), images: [av("2/401492_bdf44c80bc_1.jpg"), av("2/401492_186d7a5bb3_22.jpg"), av("2/401492_73485439b4_23.jpg"), av("2/401492_6e7a09a45d_21.jpg")] },
  { id: "387862", name: "Mirador Sunrise", town: "San Agustín", guests: 2, beds: 1, baths: 1, size: 35, url: book("387862"), images: [av("2/387862_bce511e000_1.jpg"), av("2/387862_7e31741de1_9.jpg"), av("2/387862_177d3832c0_3.jpg"), av("2/387862_9dfa13bf35_16.jpg")] },
  { id: "392524", name: "Caideros Sunset", town: "Los Caideros", guests: 5, beds: 3, baths: 2, size: 85, url: book("392524"), images: [av("4/392524_628571fa97_1.jpg"), av("4/392524_993207222a_2.jpg"), av("4/392524_80a7c1558a_46.jpg"), av("4/392524_59c93c8316_3.jpg")] },
  { id: "393267", name: "Sagasta Canteras Apartment", town: "Las Palmas de Gran Canaria", guests: 6, beds: 3, baths: 2, size: 100, url: book("393267"), images: [av("7/393267_2620f6c192_1.jpg"), av("7/393267_17e8951b7a_2.jpg"), av("7/393267_89af873e39_3.jpg"), av("7/393267_b19ab3e32e_4.jpg")] },
  { id: "384031", name: "Ramblas Dreams", town: "Las Palmas de Gran Canaria", guests: 2, beds: 1, baths: 1, size: 55, url: book("384031"), images: [av("1/384031_66ec0984c1da3_1.jpg"), av("1/384031_66ec0984c37a8_2.jpg"), av("1/384031_66ec0984c486e_3.jpg"), av("1/384031_66ec0984c551a_4.jpg")] },
  { id: "361044", name: "Sunset Bungalow", town: "Playa del Inglés", guests: 6, beds: 3, baths: 3, size: 95, url: book("361044"), images: [av("4/361044_640f2e1e0b3b8_1.jpg"), av("4/361044_640f2e1e0d46a_2.jpg"), av("4/361044_640f2e1e10ebf_8.jpg"), av("4/361044_640f2e1e12e05_11.jpg")] },
  { id: "368575", name: "Arrecife Canteras Apartment", town: "Las Palmas de Gran Canaria", guests: 4, beds: 2, baths: 1, size: 65, url: book("368575"), images: [av("5/368575_64ca3a92625b8_1.jpg"), av("5/368575_64ca3a926347f_2.jpg"), av("5/368575_64ca3a9263da1_3.jpg"), av("5/368575_64ca3a92646ca_4.jpg")] },
  { id: "393029", name: "Caserón de Teror", town: "Teror", guests: 5, beds: 2, baths: 2, size: 100, url: book("393029"), images: [av("9/393029_422de10f14_33.jpg"), av("9/393029_3ff17b1c62_35.jpg"), av("9/393029_d2cb9fa123_25.jpg"), av("9/393029_a6d7a7c4bc_1.jpg")] },
  { id: "378159", name: "Enamórate de Gáldar", town: "Gáldar", guests: 5, beds: 2, baths: 1, size: 70, url: book("378159"), images: [av("9/378159_809aa6a630_1.jpg"), av("9/378159_c1369fb036_2.jpg"), av("9/378159_8fc69db605_3.jpg"), av("9/378159_a73d8b3bb9_4.jpg")] },
  { id: "384459", name: "Casa Guaiza", town: "El Carrizal, Ingenio", guests: 4, beds: 2, baths: 1, size: 65, url: book("384459"), images: [unsplash("1602002418816-5c0aeef426aa", 1280), unsplash("1582719478250-c89cae4dc85b", 1280), unsplash("1540555700478-4be289fbecef", 1280), unsplash("1455587734955-081b22074882", 1280)] },
  { id: "400414", name: "Lamar Suites", town: "Arinaga", guests: 4, beds: 3, baths: 1, size: 85, url: book("400414"), images: [av("4/400414_6964ea1f626e0_1.jpg"), av("4/400414_6964ea1f637b0_2.jpg"), av("4/400414_6964ea1f641eb_3.jpg"), av("4/400414_6964ea1f650be_4.jpg")] },
  { id: "373819", name: "AD&C House", town: "Las Palmas de Gran Canaria", guests: 4, beds: 2, baths: 1, size: 65, url: book("373819"), images: [av("9/373819_46faf64a6c_1.jpg"), av("9/373819_95898698db_2.jpg"), av("9/373819_4483a59905_3.jpg"), av("9/373819_f7468f260f_4.jpg")] },
  { id: "370910", name: "Oli Coral Canteras", town: "Las Palmas de Gran Canaria", guests: 2, beds: 1, baths: 1, size: 60, url: book("370910"), images: [av("0/370910_65377fd478a55_3.jpg"), av("0/370910_65377fd477eab_2.jpg"), av("0/370910_65377fd476513_1.jpg"), av("0/370910_65377fd4795a3_4.jpg")] },
  { id: "384955", name: "Loft de Clara", town: "Las Palmas de Gran Canaria", guests: 2, beds: 1, baths: 1, size: 40, url: book("384955"), images: [unsplash("1631049307264-da0ec9d70304", 1280), unsplash("1611892440504-42a792e24d32", 1280), unsplash("1520250497591-112f2f40a3f4", 1280), unsplash("1551882547-ff40c63fe5fa", 1280)] },
  { id: "392693", name: "Villa Barranco de los Cernícalos", town: "Valsequillo", guests: 8, url: book("392693"), images: [av("3/392693_1bda3f7a97_1.jpg"), av("3/392693_4c835dc943_2.jpg"), av("3/392693_174e4f106e_3.jpg"), av("3/392693_bab418c96f_4.jpg")] },
  { id: "371861", name: "Sunny Vacations", town: "Gran Canaria", url: book("371861"), images: [unsplash("1564501049412-61c2a3083791", 1280), unsplash("1571003123894-1f0594d2b5d9", 1280), unsplash("1582719508461-905c673771fd", 1280), unsplash("1542314831-068cd1dbfeeb", 1280)] },
  { id: "361012", name: "Villa Mar", town: "Castillo del Romeral", guests: 6, beds: 3, baths: 2, size: 150, url: book("361012"), images: [av("2/361012_640ef6ac02c58_1.jpg"), av("2/361012_640ef6ac04ad7_2.jpg"), av("2/361012_640ef6ac0538d_3.jpg"), av("2/361012_640ef6ac06951_4.jpg")] },
  { id: "361024", name: "La Cícer Beach II", town: "Las Palmas de Gran Canaria", guests: 2, beds: 1, baths: 2, size: 35, url: book("361024"), images: [av("4/361024_640ef857ec25b_2.jpg"), av("4/361024_640ef857ee12f_5.jpg"), av("4/361024_640ef857efd41_8.jpg"), av("4/361024_640ef857f077a_9.jpg")] },
  { id: "361017", name: "Atamanja Beach Apartment", town: "Las Palmas de Gran Canaria", guests: 4, beds: 2, baths: 1, size: 65, url: book("361017"), images: [av("7/361017_640ef788cfd1b_1.jpg"), av("7/361017_640ef788d1cb0_3.jpg"), av("7/361017_640ef788d28f9_4.jpg"), av("7/361017_640ef788d5e03_7.jpg")] },
  { id: "361021", name: "Sun and Beach Apartment", town: "Las Palmas de Gran Canaria", guests: 3, beds: 1, baths: 1, size: 65, url: book("361021"), images: [av("1/361021_640ef817c1789_1.jpg"), av("1/361021_640ef817c3017_2.jpg"), av("1/361021_640ef817c3ba4_3.jpg"), av("1/361021_640ef817c47a4_4.jpg")] },
  { id: "361014", name: "Ocean Front Apartment", town: "San Agustín", guests: 2, beds: 1, baths: 1, size: 50, url: book("361014"), images: [av("4/361014_640ef6d056a82_1.jpg"), av("4/361014_640ef6d05acd0_4.jpg"), av("4/361014_640ef6d059143_2.jpg"), av("4/361014_640ef6d059efe_3.jpg")] },
  { id: "361018", name: "Canteras Beach View Apartment", town: "Las Palmas de Gran Canaria", guests: 2, beds: 1, baths: 1, size: 65, url: book("361018"), images: [av("8/361018_e79b1bced6_1.jpg"), av("8/361018_640ef7b6d1a88_29.jpg"), av("8/361018_640ef7b6bb36a_4.jpg"), av("8/361018_640ef7b6bc953_5.jpg")] },
  { id: "361025", name: "Sunrise View Apartment", town: "Maspalomas", guests: 2, beds: 1, baths: 1, size: 60, url: book("361025"), images: [av("5/361025_640ef880b1e74_1.jpg"), av("5/361025_640ef880b3a98_2.jpg"), av("5/361025_640ef880b4379_3.jpg"), av("5/361025_640ef880b4bf1_4.jpg")] },
];

export const properties: Property[] = raw.map((p) => ({ ...p, image: p.images[0] }));
