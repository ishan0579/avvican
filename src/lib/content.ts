"use client";

import { unsplash } from "./utils";
import { useLang, setLang, type Lang } from "./i18n";

/* ── Shared, language-independent data (ids, prices, images) ─────── */

const navMeta = [
  { key: "viviendas", href: "#viviendas" },
  { key: "experiencias", href: "#experiencias" },
  { key: "galeria", href: "#galeria" },
  { key: "inmobiliaria", href: "#inmobiliaria" },
  { key: "contacto", href: "#reservar" },
] as const;

const roomMeta = [
  { id: "villa-sofia", name: "Villa Sofía Maspalomas", location: "Maspalomas", price: 390, size: "180 m²", image: unsplash("1582719478250-c89cae4dc85b", 1400) },
  { id: "ocean-front", name: "Ocean Front Apartment", location: "Las Canteras, Las Palmas", price: 155, size: "70 m²", image: unsplash("1611892440504-42a792e24d32", 1400) },
  { id: "lamar-suites", name: "Lamar Suites", location: "Las Palmas de G.C.", price: 170, size: "55 m²", image: unsplash("1631049307264-da0ec9d70304", 1400) },
  { id: "casa-guaiza", name: "Casa Guaiza", location: "Teror", price: 195, size: "120 m²", image: unsplash("1602002418816-5c0aeef426aa", 1400) },
  { id: "canteras-view", name: "Canteras Beach View", location: "Las Canteras, Las Palmas", price: 135, size: "60 m²", image: unsplash("1520250497591-112f2f40a3f4", 1400) },
  { id: "villa-mar", name: "Villa Mar", location: "Puerto de Mogán", price: 440, size: "220 m²", image: unsplash("1582719508461-905c673771fd", 1400) },
] as const;

// Real AVVICAN property photos (Avaibook CDN), matched to each scene's theme.
const avimg = (p: string) =>
  `https://static.avaibook.com/uploads/fotos_alojs/alojamiento_w1280/${p}`;

const sceneMeta = [
  { id: "llegada", index: "01", image: avimg("6/361016_640ef7591dfe2_1.jpg") }, // Villa Sofía Maspalomas
  { id: "canteras", index: "02", image: avimg("1/392551_3a14f7bab4_37.jpg") }, // Nueva Suecia 716 (sea view)
  { id: "vivienda", index: "03", image: avimg("5/401645_60a93d02db_2.jpg") }, // Guanarteme Vista Surf
  { id: "maspalomas", index: "04", image: avimg("4/361044_640f2e1e0b3b8_1.jpg") }, // Sunset Bungalow
  { id: "sabores", index: "05", image: avimg("4/392524_628571fa97_1.jpg") }, // Caideros Sunset (terrace)
  { id: "interior", index: "06", image: avimg("9/393029_422de10f14_33.jpg") }, // Caserón de Teror
] as const;

const amenityMeta = [
  { id: "playa", kind: "ripple", image: unsplash("1571003123894-1f0594d2b5d9", 1400) },
  { id: "bienestar", kind: "breathe", image: unsplash("1540555700478-4be289fbecef", 1400) },
  { id: "gastronomia", kind: "reveal", image: unsplash("1414235077428-338989a2e8c0", 1400) },
  { id: "aventura", kind: "energy", image: unsplash("1534438327276-14e5300c3a48", 1400) },
  { id: "conserjeria", kind: "float", image: unsplash("1445019980597-93fa8acb246c", 1400) },
] as const;

const statMeta = [
  { id: "homes", value: 27, suffix: "", decimals: 0 },
  { id: "guests", value: 4800, suffix: "+", decimals: 0 },
  { id: "places", value: 8, suffix: "", decimals: 0 },
  { id: "langs", value: 5, suffix: "", decimals: 0 },
  { id: "rating", value: 4.9, suffix: "", decimals: 1 },
] as const;

const testimonialMeta = [
  { id: "va", name: "VA Creative Studio", avatar: unsplash("1500648767791-00dcc994a43e", 200) },
  { id: "marta", name: "Marta & Jonas", avatar: unsplash("1494790108377-be9c29b29330", 200) },
  { id: "henrik", name: "Henrik Lindqvist", avatar: unsplash("1507003211169-0a1dd7228f2d", 200) },
  { id: "naomi", name: "Naomi Sterling", avatar: unsplash("1438761681033-6461ffad8d80", 200) },
] as const;

/* ── Spanish (canonical) ─────────────────────────────────────────── */

const es = {
  nav: {
    viviendas: "Viviendas",
    experiencias: "Experiencias",
    galeria: "Galería",
    inmobiliaria: "Inmobiliaria",
    contacto: "Contacto",
  } as Record<string, string>,
  mega: {
    viviendas: [
      { title: "Villas & Casas", desc: "Espacios privados con jardín y piscina", href: "#viviendas" },
      { title: "Apartamentos frente al mar", desc: "Despierta con Las Canteras", href: "#viviendas" },
      { title: "Suites & Lofts", desc: "Diseño en el corazón de la ciudad", href: "#viviendas" },
    ],
    experiencias: [
      { title: "Playas de ensueño", desc: "Las Canteras, Maspalomas y más", href: "#experiencias" },
      { title: "El interior de la isla", desc: "Teror, Gáldar y los barrancos", href: "#experiencias" },
      { title: "Sabores canarios", desc: "Gastronomía local y mercados", href: "#experiencias" },
    ],
    inmobiliaria: [
      { title: "Comprar", desc: "Propiedades seleccionadas en la isla", href: "#inmobiliaria" },
      { title: "Vender", desc: "Gestión transparente y profesional", href: "#inmobiliaria" },
      { title: "Gestión vacacional", desc: "Rentabiliza tu vivienda con nosotros", href: "#inmobiliaria" },
    ],
  } as Record<string, { title: string; desc: string; href: string }[]>,
  roomText: {
    "villa-sofia": { tagline: "Villa privada junto a las dunas", guests: "6 Huéspedes", bed: "3 Dormitorios", amenities: ["Piscina privada", "Jardín & terraza", "Cocina completa", "Parking"] },
    "ocean-front": { tagline: "Despierta frente al Atlántico", guests: "4 Huéspedes", bed: "2 Dormitorios", amenities: ["Primera línea de playa", "Balcón al mar", "WiFi 600 Mb", "A/A"] },
    "lamar-suites": { tagline: "Diseño en el corazón de la ciudad", guests: "2 Huéspedes", bed: "Suite", amenities: ["Terraza chill-out", "Cocina de autor", "Smart TV", "Llegada exprés"] },
    "casa-guaiza": { tagline: "Casa canaria con encanto rural", guests: "5 Huéspedes", bed: "2 Dormitorios", amenities: ["Patio interior", "Chimenea", "Vistas a la montaña", "Mascotas"] },
    "canteras-view": { tagline: "La playa, desde tu salón", guests: "3 Huéspedes", bed: "1 Dormitorio", amenities: ["Vistas panorámicas", "Reformado 2024", "Ascensor", "WiFi"] },
    "villa-mar": { tagline: "Lujo discreto sobre el océano", guests: "8 Huéspedes", bed: "4 Dormitorios", amenities: ["Piscina infinita", "Acceso a cala", "Barbacoa", "Conserjería"] },
  } as Record<string, { tagline: string; guests: string; bed: string; amenities: string[] }>,
  sceneText: {
    llegada: { kicker: "La Llegada", title: "Gran Canaria te recibe", body: "Un continente en miniatura suspendido en el Atlántico — donde la luz, el mar y el volcán se encuentran." },
    canteras: { kicker: "Las Canteras", title: "Tres kilómetros de oro", body: "La playa urbana más bella de Europa, a un paso de tu puerta. Surf al amanecer, paseo al atardecer." },
    vivienda: { kicker: "Tu Vivienda", title: "Un hogar, no un hotel", body: "Espacios diseñados para vivir la isla como un local: cocina propia, terraza al mar y silencio de verdad." },
    maspalomas: { kicker: "Maspalomas", title: "Donde nace el desierto", body: "Dunas infinitas que caen sobre el océano. Al atardecer, la frontera entre arena y mar simplemente desaparece." },
    sabores: { kicker: "Sabores Canarios", title: "El alma de la isla", body: "Papas arrugadas, mojo, pescado fresco y vino volcánico. La gastronomía local, en mercados y terrazas con vistas." },
    interior: { kicker: "El Interior", title: "Teror, Gáldar y los barrancos", body: "Pueblos blancos, montañas sagradas y senderos de leyenda. La Gran Canaria que pocos llegan a conocer." },
  } as Record<string, { kicker: string; title: string; body: string }>,
  amenityText: {
    playa: { name: "Playas de ensueño", desc: "Las Canteras, Maspalomas, Amadores — el mejor clima del mundo durante todo el año." },
    bienestar: { name: "Bienestar & Calma", desc: "Viviendas pensadas para descansar de verdad: terrazas, silencio y luz atlántica." },
    gastronomia: { name: "Gastronomía Canaria", desc: "Mojo, papas arrugadas, pescado fresco y vino volcánico en mercados y guachinches." },
    aventura: { name: "Aventura & Deporte", desc: "Surf, senderismo, buceo y ciclismo. Una isla entera como tu campo de juego." },
    conserjeria: { name: "Conserjería 24h", desc: "Asesoramiento cercano, transparente y profesional. Estamos para lo que necesites." },
  } as Record<string, { name: string; desc: string }>,
  statLabels: {
    homes: "Viviendas Vacacionales",
    guests: "Huéspedes Felices",
    places: "Localidades en la Isla",
    langs: "Idiomas de Atención",
    rating: "Valoración Media",
  } as Record<string, string>,
  testimonialText: {
    va: { quote: "Fantástico. Realicé la reserva de un alojamiento por la página web y he quedado encantado tanto con el trato como con la calidad.", title: "Huésped verificado" },
    marta: { quote: "El apartamento estaba a un paso de Las Canteras y exactamente como en las fotos. Trato impecable de principio a fin.", title: "Estocolmo, Suecia" },
    henrik: { quote: "Llevamos años volviendo a Gran Canaria y AVVICAN es la única gestora a la que confiamos nuestras vacaciones.", title: "Arquitecto, Múnich" },
    naomi: { quote: "Reserva sencilla, llegada flexible y una vivienda con todo cuidado al detalle. Volveremos sin duda.", title: "Londres, Reino Unido" },
  } as Record<string, { quote: string; title: string }>,
  destinations: [
    "Las Palmas — Playa de Las Canteras",
    "Maspalomas & Playa del Inglés",
    "Puerto de Mogán",
    "Teror",
    "Gáldar",
  ],
  s: {
    reserve: "Reservar",
    reserveStay: "Reservar Ahora",
    hero: { kicker: "Gran Canaria · Islas Canarias", l1: "Tu hogar en", l2a: "Gran", l2b: "Canaria", sub: "Villas, casas y apartamentos seleccionados frente al mar. La mejor manera de vivir la isla — como en casa, pero en el paraíso.", cta1: "Reservar Ahora", cta2: "Descubre la Isla" },
    manifesto: { label: "Nuestra Filosofía", lines: ["No alquilamos apartamentos.", "Creamos un hogar —", "donde el mar, la luz y la calma", "conspiran para que el tiempo se detenga."], goldWord: "hogar" },
    story: { journey: "La Isla", chapters: "Escenas" },
    rooms: { label: "Viviendas Vacacionales", h1: "Seis viviendas", h2: "con alma", intro: "Cada vivienda es un mundo en sí misma — frente al mar o entre montañas, seleccionada al detalle y cuidada por un equipo que se anticipa a lo que necesitas.", cta: "Ver todas las viviendas", from: "Desde", perNight: "/ noche" },
    gallery: { label: "Galería", h1: "Momentos,", h2: "no fotografías" },
    film: { label: "El Destino", h1: "Gran Canaria,", h2: "a vista de pájaro" },
    homes: { label: "Viviendas", h1: "Veintisiete viviendas,", h2: "una sola isla", intro: "Nuestro catálogo completo en Gran Canaria — apartamentos frente al mar, villas con piscina y casas con encanto. Elige tu vivienda y reserva al instante.", tag: "Vivienda Vacacional", book: "Reservar" },
    detail: { back: "Volver a las viviendas", gallery: "Galería", details: "Detalles", location: "Ubicación", guests: "Huéspedes", bedrooms: "Dormitorios", bathrooms: "Baños", size: "Superficie", book: "Reservar ahora", contact: "¿Dudas? Escríbenos", overview: "La vivienda", overviewLead: "Disfruta de esta vivienda vacacional en", overviewTail: "Una selección de AVVICAN: reserva directa, atención cercana y las mejores condiciones para vivir Gran Canaria como en casa.", includedLabel: "Incluido", included: ["WiFi de alta velocidad", "Cocina totalmente equipada", "Ropa de cama y toallas", "Atención AVVICAN 24/7"], ref: "Referencia" },
    amenities: { label: "La Experiencia", h1: "Más que", h2: "un alojamiento", ripple: "Mueve el cursor — toca el agua" },
    testimonials: { label: "Opiniones", h: "Lo que dicen", hGold: "nuestros huéspedes" },
    booking: {
      steps: ["Tu Estancia", "Tu Vivienda", "Confirmación"],
      label: "Reservas", h: "Comienza tu", hGold: "reserva",
      intro: "Tres pasos sencillos hasta tu vivienda. Tu anfitrión te contactará en menos de una hora para cuidar cada detalle de tu estancia.",
      benefits: [["Mejor precio garantizado", "Ventajas exclusivas por reserva directa"], ["Cancelación flexible", "Hasta 72 horas antes de la entrada"], ["Atención cercana", "Tu anfitrión, desde el primer momento"]],
      destination: "Destino", arrival: "Entrada", departure: "Salida", guests: "Huéspedes", guestSingular: "Huésped", guestPlural: "Huéspedes", perNight: "/ noche",
      fullName: "Nombre completo", namePh: "Nombre y apellidos", email: "Email", emailPh: "tu@email.com",
      cleaning: "Gastos de limpieza", tax: "IGIC (7%)", total: "Total", pickDates: "Elige tus fechas", back: "Atrás", cont: "Continuar", confirm: "Confirmar Reserva", nightSingular: "noche", nightPlural: "noches", approx: "aprox.",
    },
    widget: { destination: "Destino", checkin: "Entrada", checkout: "Salida", guests: "Huéspedes", addDate: "Añadir fecha", adults: "2 Adultos", search: "Buscar" },
    footer: {
      ctaA: "Tu hogar en la isla", ctaB: "te espera.",
      newsletter: "Únete a nuestra lista privada para novedades de temporada y viviendas exclusivas en Gran Canaria.",
      join: "Unirme", emailPh: "Tu email", tagline: "Tu vivienda vacacional en Gran Canaria",
      colDiscover: "Descubre", colBrand: "AVVICAN", colContact: "Contacto", langs: "Atención en 5 idiomas",
      rights: "Vivienda vacacional e inmobiliaria en Gran Canaria.",
      discoverLinks: [{ label: "Viviendas Vacacionales", href: "#viviendas" }, { label: "Experiencias", href: "#experiencias" }, { label: "Inmobiliaria", href: "#inmobiliaria" }, { label: "Galería", href: "#galeria" }, { label: "Contacto", href: "#reservar" }],
      brandLinks: [{ label: "Quiénes somos", href: "#" }, { label: "Gestión vacacional", href: "#inmobiliaria" }, { label: "Trabaja con nosotros", href: "#" }, { label: "Aviso legal", href: "#" }, { label: "Privacidad", href: "#" }],
    },
    preloader: { top: "Gran Canaria · Islas Canarias", tagline: "Tu vivienda vacacional" },
  },
};

/* ── English ─────────────────────────────────────────────────────── */

const en: typeof es = {
  nav: { viviendas: "Homes", experiencias: "Experiences", galeria: "Gallery", inmobiliaria: "Real Estate", contacto: "Contact" },
  mega: {
    viviendas: [
      { title: "Villas & Houses", desc: "Private spaces with garden and pool", href: "#viviendas" },
      { title: "Beachfront apartments", desc: "Wake up to Las Canteras", href: "#viviendas" },
      { title: "Suites & Lofts", desc: "Design in the heart of the city", href: "#viviendas" },
    ],
    experiencias: [
      { title: "Dream beaches", desc: "Las Canteras, Maspalomas & more", href: "#experiencias" },
      { title: "The island interior", desc: "Teror, Gáldar and the ravines", href: "#experiencias" },
      { title: "Canarian flavours", desc: "Local cuisine and markets", href: "#experiencias" },
    ],
    inmobiliaria: [
      { title: "Buy", desc: "Hand-picked properties on the island", href: "#inmobiliaria" },
      { title: "Sell", desc: "Transparent, professional management", href: "#inmobiliaria" },
      { title: "Property management", desc: "Make your home work for you", href: "#inmobiliaria" },
    ],
  },
  roomText: {
    "villa-sofia": { tagline: "Private villa beside the dunes", guests: "6 Guests", bed: "3 Bedrooms", amenities: ["Private pool", "Garden & terrace", "Full kitchen", "Parking"] },
    "ocean-front": { tagline: "Wake up to the Atlantic", guests: "4 Guests", bed: "2 Bedrooms", amenities: ["Beachfront", "Sea-view balcony", "600 Mb WiFi", "A/C"] },
    "lamar-suites": { tagline: "Design in the heart of the city", guests: "2 Guests", bed: "Suite", amenities: ["Chill-out terrace", "Designer kitchen", "Smart TV", "Express check-in"] },
    "casa-guaiza": { tagline: "Canarian house with rural charm", guests: "5 Guests", bed: "2 Bedrooms", amenities: ["Inner courtyard", "Fireplace", "Mountain views", "Pet-friendly"] },
    "canteras-view": { tagline: "The beach, from your living room", guests: "3 Guests", bed: "1 Bedroom", amenities: ["Panoramic views", "Renovated 2024", "Elevator", "WiFi"] },
    "villa-mar": { tagline: "Quiet luxury over the ocean", guests: "8 Guests", bed: "4 Bedrooms", amenities: ["Infinity pool", "Cove access", "Barbecue", "Concierge"] },
  },
  sceneText: {
    llegada: { kicker: "The Arrival", title: "Gran Canaria welcomes you", body: "A continent in miniature suspended in the Atlantic — where light, sea and volcano meet." },
    canteras: { kicker: "Las Canteras", title: "Three kilometres of gold", body: "Europe's most beautiful urban beach, steps from your door. Surf at dawn, a stroll at dusk." },
    vivienda: { kicker: "Your Home", title: "A home, not a hotel", body: "Spaces designed to live the island like a local: your own kitchen, a sea-view terrace and real silence." },
    maspalomas: { kicker: "Maspalomas", title: "Where the desert begins", body: "Endless dunes spilling into the ocean. At sunset, the line between sand and sea simply disappears." },
    sabores: { kicker: "Canarian Flavours", title: "The soul of the island", body: "Wrinkled potatoes, mojo, fresh fish and volcanic wine. Local cuisine, in markets and terraces with a view." },
    interior: { kicker: "The Interior", title: "Teror, Gáldar and the ravines", body: "White villages, sacred mountains and legendary trails. The Gran Canaria few ever discover." },
  },
  amenityText: {
    playa: { name: "Dream Beaches", desc: "Las Canteras, Maspalomas, Amadores — the best climate in the world, all year round." },
    bienestar: { name: "Wellbeing & Calm", desc: "Homes made for true rest: terraces, silence and Atlantic light." },
    gastronomia: { name: "Canarian Cuisine", desc: "Mojo, wrinkled potatoes, fresh fish and volcanic wine in markets and guachinches." },
    aventura: { name: "Adventure & Sport", desc: "Surf, hiking, diving and cycling. An entire island as your playground." },
    conserjeria: { name: "24h Concierge", desc: "Close, transparent and professional service. We're here for whatever you need." },
  },
  statLabels: {
    homes: "Vacation Homes",
    guests: "Happy Guests",
    places: "Island Locations",
    langs: "Languages Spoken",
    rating: "Average Rating",
  },
  testimonialText: {
    va: { quote: "Fantastic. I booked an apartment through the website and I was delighted with both the service and the quality.", title: "Verified guest" },
    marta: { quote: "The apartment was steps from Las Canteras and exactly like the photos. Impeccable service from start to finish.", title: "Stockholm, Sweden" },
    henrik: { quote: "We've returned to Gran Canaria for years, and AVVICAN is the only agency we trust with our holidays.", title: "Architect, Munich" },
    naomi: { quote: "Easy booking, flexible check-in and a home cared for in every detail. We'll be back for sure.", title: "London, United Kingdom" },
  },
  destinations: [
    "Las Palmas — Las Canteras Beach",
    "Maspalomas & Playa del Inglés",
    "Puerto de Mogán",
    "Teror",
    "Gáldar",
  ],
  s: {
    reserve: "Book",
    reserveStay: "Book Now",
    hero: { kicker: "Gran Canaria · Canary Islands", l1: "Your home in", l2a: "Gran", l2b: "Canaria", sub: "Hand-picked villas, houses and apartments by the sea. The finest way to live the island — like home, but in paradise.", cta1: "Book Now", cta2: "Discover the Island" },
    manifesto: { label: "Our Philosophy", lines: ["We don't rent apartments.", "We create a home —", "where the sea, the light and the calm", "conspire to make time stand still."], goldWord: "home" },
    story: { journey: "The Island", chapters: "Scenes" },
    rooms: { label: "Vacation Homes", h1: "Six homes", h2: "with soul", intro: "Each home is a world of its own — by the sea or among the mountains, hand-picked in every detail and tended by a team that anticipates what you need.", cta: "View all homes", from: "From", perNight: "/ night" },
    gallery: { label: "Gallery", h1: "Moments,", h2: "not photographs" },
    film: { label: "The Destination", h1: "Gran Canaria,", h2: "from above" },
    homes: { label: "Homes", h1: "Twenty-seven homes,", h2: "one island", intro: "Our full collection across Gran Canaria — beachfront apartments, villas with pools and houses full of charm. Choose your home and book instantly.", tag: "Vacation Rental", book: "Book" },
    detail: { back: "Back to homes", gallery: "Gallery", details: "Details", location: "Location", guests: "Guests", bedrooms: "Bedrooms", bathrooms: "Bathrooms", size: "Size", book: "Book now", contact: "Questions? Get in touch", overview: "The home", overviewLead: "Enjoy this vacation home in", overviewTail: "Hand-picked by AVVICAN: direct booking, personal service and the finest way to live Gran Canaria — like home.", includedLabel: "What's included", included: ["High-speed WiFi", "Fully-equipped kitchen", "Bed linen & towels", "24/7 AVVICAN support"], ref: "Reference" },
    amenities: { label: "The Experience", h1: "More than", h2: "a place to stay", ripple: "Move your cursor — touch the water" },
    testimonials: { label: "Reviews", h: "What our", hGold: "guests say" },
    booking: {
      steps: ["Your Stay", "Your Home", "Confirmation"],
      label: "Booking", h: "Begin your", hGold: "arrival",
      intro: "Three simple steps to your home. Your host will be in touch within the hour to take care of every detail of your stay.",
      benefits: [["Best price guaranteed", "Exclusive direct-booking perks"], ["Flexible cancellation", "Up to 72 hours before check-in"], ["Personal service", "Your host, from the very first moment"]],
      destination: "Destination", arrival: "Check-in", departure: "Check-out", guests: "Guests", guestSingular: "Guest", guestPlural: "Guests", perNight: "/ night",
      fullName: "Full name", namePh: "First and last name", email: "Email", emailPh: "you@email.com",
      cleaning: "Cleaning fee", tax: "IGIC (7%)", total: "Total", pickDates: "Choose your dates", back: "Back", cont: "Continue", confirm: "Confirm Booking", nightSingular: "night", nightPlural: "nights", approx: "approx.",
    },
    widget: { destination: "Destination", checkin: "Check-in", checkout: "Check-out", guests: "Guests", addDate: "Add date", adults: "2 Adults", search: "Search" },
    footer: {
      ctaA: "Your home on the island", ctaB: "awaits.",
      newsletter: "Join our private list for seasonal openings and exclusive homes in Gran Canaria.",
      join: "Join", emailPh: "Your email", tagline: "Your vacation home in Gran Canaria",
      colDiscover: "Discover", colBrand: "AVVICAN", colContact: "Contact", langs: "Service in 5 languages",
      rights: "Vacation rentals & real estate in Gran Canaria.",
      discoverLinks: [{ label: "Vacation Homes", href: "#viviendas" }, { label: "Experiences", href: "#experiencias" }, { label: "Real Estate", href: "#inmobiliaria" }, { label: "Gallery", href: "#galeria" }, { label: "Contact", href: "#reservar" }],
      brandLinks: [{ label: "About us", href: "#" }, { label: "Property management", href: "#inmobiliaria" }, { label: "Work with us", href: "#" }, { label: "Legal notice", href: "#" }, { label: "Privacy", href: "#" }],
    },
    preloader: { top: "Gran Canaria · Canary Islands", tagline: "Your vacation home" },
  },
};

/* ── French ──────────────────────────────────────────────────────── */

const fr: typeof es = {
  nav: { viviendas: "Logements", experiencias: "Expériences", galeria: "Galerie", inmobiliaria: "Immobilier", contacto: "Contact" },
  mega: {
    viviendas: [
      { title: "Villas & Maisons", desc: "Espaces privés avec jardin et piscine", href: "#viviendas" },
      { title: "Appartements en bord de mer", desc: "Réveillez-vous face à Las Canteras", href: "#viviendas" },
      { title: "Suites & Lofts", desc: "Design au cœur de la ville", href: "#viviendas" },
    ],
    experiencias: [
      { title: "Plages de rêve", desc: "Las Canteras, Maspalomas et plus", href: "#experiencias" },
      { title: "L'intérieur de l'île", desc: "Teror, Gáldar et les ravins", href: "#experiencias" },
      { title: "Saveurs canariennes", desc: "Cuisine locale et marchés", href: "#experiencias" },
    ],
    inmobiliaria: [
      { title: "Acheter", desc: "Des biens sélectionnés sur l'île", href: "#inmobiliaria" },
      { title: "Vendre", desc: "Gestion transparente et professionnelle", href: "#inmobiliaria" },
      { title: "Gestion locative", desc: "Rentabilisez votre logement avec nous", href: "#inmobiliaria" },
    ],
  },
  roomText: {
    "villa-sofia": { tagline: "Villa privée près des dunes", guests: "6 Personnes", bed: "3 Chambres", amenities: ["Piscine privée", "Jardin & terrasse", "Cuisine équipée", "Parking"] },
    "ocean-front": { tagline: "Réveillez-vous face à l'Atlantique", guests: "4 Personnes", bed: "2 Chambres", amenities: ["Front de mer", "Balcon vue mer", "WiFi 600 Mb", "Climatisation"] },
    "lamar-suites": { tagline: "Design au cœur de la ville", guests: "2 Personnes", bed: "Suite", amenities: ["Terrasse lounge", "Cuisine de chef", "Smart TV", "Arrivée express"] },
    "casa-guaiza": { tagline: "Maison canarienne de charme", guests: "5 Personnes", bed: "2 Chambres", amenities: ["Patio intérieur", "Cheminée", "Vue montagne", "Animaux admis"] },
    "canteras-view": { tagline: "La plage, depuis votre salon", guests: "3 Personnes", bed: "1 Chambre", amenities: ["Vue panoramique", "Rénové 2024", "Ascenseur", "WiFi"] },
    "villa-mar": { tagline: "Luxe discret face à l'océan", guests: "8 Personnes", bed: "4 Chambres", amenities: ["Piscine à débordement", "Accès crique", "Barbecue", "Conciergerie"] },
  },
  sceneText: {
    llegada: { kicker: "L'Arrivée", title: "Gran Canaria vous accueille", body: "Un continent en miniature suspendu dans l'Atlantique — où la lumière, la mer et le volcan se rencontrent." },
    canteras: { kicker: "Las Canteras", title: "Trois kilomètres d'or", body: "La plus belle plage urbaine d'Europe, à deux pas de votre porte. Surf à l'aube, promenade au crépuscule." },
    vivienda: { kicker: "Votre Logement", title: "Une maison, pas un hôtel", body: "Des espaces conçus pour vivre l'île comme un local : cuisine privée, terrasse sur la mer et vrai silence." },
    maspalomas: { kicker: "Maspalomas", title: "Là où naît le désert", body: "Des dunes infinies qui plongent dans l'océan. Au coucher du soleil, la frontière entre sable et mer disparaît." },
    sabores: { kicker: "Saveurs Canariennes", title: "L'âme de l'île", body: "Papas arrugadas, mojo, poisson frais et vin volcanique. La cuisine locale, sur les marchés et terrasses avec vue." },
    interior: { kicker: "L'Intérieur", title: "Teror, Gáldar et les ravins", body: "Villages blancs, montagnes sacrées et sentiers de légende. La Gran Canaria que peu connaissent." },
  },
  amenityText: {
    playa: { name: "Plages de rêve", desc: "Las Canteras, Maspalomas, Amadores — le meilleur climat du monde toute l'année." },
    bienestar: { name: "Bien-être & Calme", desc: "Des logements pensés pour un vrai repos : terrasses, silence et lumière atlantique." },
    gastronomia: { name: "Gastronomie Canarienne", desc: "Mojo, papas arrugadas, poisson frais et vin volcanique sur les marchés et guachinches." },
    aventura: { name: "Aventure & Sport", desc: "Surf, randonnée, plongée et vélo. Une île entière comme terrain de jeu." },
    conserjeria: { name: "Conciergerie 24h", desc: "Un accompagnement proche, transparent et professionnel. Nous sommes là pour vous." },
  },
  statLabels: { homes: "Logements de Vacances", guests: "Clients Satisfaits", places: "Localités sur l'Île", langs: "Langues Parlées", rating: "Note Moyenne" },
  testimonialText: {
    va: { quote: "Fantastique. J'ai réservé un logement via le site web et j'ai été ravi du service comme de la qualité.", title: "Client vérifié" },
    marta: { quote: "L'appartement était à deux pas de Las Canteras et exactement comme sur les photos. Service impeccable du début à la fin.", title: "Stockholm, Suède" },
    henrik: { quote: "Nous revenons à Gran Canaria depuis des années, et AVVICAN est la seule agence à qui nous confions nos vacances.", title: "Architecte, Munich" },
    naomi: { quote: "Réservation simple, arrivée flexible et un logement soigné dans chaque détail. Nous reviendrons sans hésiter.", title: "Londres, Royaume-Uni" },
  },
  destinations: ["Las Palmas — Plage de Las Canteras", "Maspalomas & Playa del Inglés", "Puerto de Mogán", "Teror", "Gáldar"],
  s: {
    reserve: "Réserver",
    reserveStay: "Réserver",
    hero: { kicker: "Gran Canaria · Îles Canaries", l1: "Votre maison à", l2a: "Gran", l2b: "Canaria", sub: "Villas, maisons et appartements sélectionnés en bord de mer. La plus belle façon de vivre l'île — comme à la maison, mais au paradis.", cta1: "Réserver", cta2: "Découvrir l'île" },
    manifesto: { label: "Notre Philosophie", lines: ["Nous ne louons pas d'appartements.", "Nous créons une maison —", "où la mer, la lumière et le calme", "conspirent pour suspendre le temps."], goldWord: "maison" },
    story: { journey: "L'Île", chapters: "Scènes" },
    rooms: { label: "Logements de Vacances", h1: "Six logements", h2: "avec une âme", intro: "Chaque logement est un monde à part — face à la mer ou en montagne, sélectionné dans le moindre détail et confié à une équipe qui anticipe vos besoins.", cta: "Voir tous les logements", from: "Dès", perNight: "/ nuit" },
    gallery: { label: "Galerie", h1: "Des instants,", h2: "pas des photos" },
    film: { label: "La Destination", h1: "Gran Canaria,", h2: "vue du ciel" },
    homes: { label: "Logements", h1: "Vingt-sept logements,", h2: "une seule île", intro: "Toute notre collection à Gran Canaria — appartements en bord de mer, villas avec piscine et maisons de charme. Choisissez votre logement et réservez en un instant.", tag: "Location de Vacances", book: "Réserver" },
    detail: { back: "Retour aux logements", gallery: "Galerie", details: "Détails", location: "Emplacement", guests: "Personnes", bedrooms: "Chambres", bathrooms: "Salles de bain", size: "Surface", book: "Réserver", contact: "Des questions ? Contactez-nous", overview: "Le logement", overviewLead: "Profitez de ce logement de vacances à", overviewTail: "Une sélection AVVICAN : réservation directe, service personnalisé et les meilleures conditions pour vivre Gran Canaria comme à la maison.", includedLabel: "Inclus", included: ["WiFi haut débit", "Cuisine entièrement équipée", "Linge de lit & serviettes", "Assistance AVVICAN 24/7"], ref: "Référence" },
    amenities: { label: "L'Expérience", h1: "Plus qu'un", h2: "simple séjour", ripple: "Bougez le curseur — touchez l'eau" },
    testimonials: { label: "Avis", h: "Ce que disent", hGold: "nos clients" },
    booking: {
      steps: ["Votre Séjour", "Votre Logement", "Confirmation"],
      label: "Réservations", h: "Commencez votre", hGold: "réservation",
      intro: "Trois étapes simples vers votre logement. Votre hôte vous contactera dans l'heure pour soigner chaque détail de votre séjour.",
      benefits: [["Meilleur prix garanti", "Avantages exclusifs en réservation directe"], ["Annulation flexible", "Jusqu'à 72 heures avant l'arrivée"], ["Service personnalisé", "Votre hôte, dès le premier instant"]],
      destination: "Destination", arrival: "Arrivée", departure: "Départ", guests: "Personnes", guestSingular: "Personne", guestPlural: "Personnes", perNight: "/ nuit",
      fullName: "Nom complet", namePh: "Nom et prénom", email: "E-mail", emailPh: "vous@email.com",
      cleaning: "Frais de ménage", tax: "IGIC (7%)", total: "Total", pickDates: "Choisissez vos dates", back: "Retour", cont: "Continuer", confirm: "Confirmer la réservation", nightSingular: "nuit", nightPlural: "nuits", approx: "env.",
    },
    widget: { destination: "Destination", checkin: "Arrivée", checkout: "Départ", guests: "Personnes", addDate: "Ajouter une date", adults: "2 Adultes", search: "Rechercher" },
    footer: {
      ctaA: "Votre maison sur l'île", ctaB: "vous attend.",
      newsletter: "Rejoignez notre liste privée pour les nouveautés de saison et les logements exclusifs à Gran Canaria.",
      join: "Rejoindre", emailPh: "Votre e-mail", tagline: "Votre logement de vacances à Gran Canaria",
      colDiscover: "Découvrir", colBrand: "AVVICAN", colContact: "Contact", langs: "Service en 5 langues",
      rights: "Location de vacances et immobilier à Gran Canaria.",
      discoverLinks: [{ label: "Logements de Vacances", href: "#viviendas" }, { label: "Expériences", href: "#experiencias" }, { label: "Immobilier", href: "#inmobiliaria" }, { label: "Galerie", href: "#galeria" }, { label: "Contact", href: "#reservar" }],
      brandLinks: [{ label: "À propos", href: "#" }, { label: "Gestion locative", href: "#inmobiliaria" }, { label: "Nous rejoindre", href: "#" }, { label: "Mentions légales", href: "#" }, { label: "Confidentialité", href: "#" }],
    },
    preloader: { top: "Gran Canaria · Îles Canaries", tagline: "Votre logement de vacances" },
  },
};

/* ── German ──────────────────────────────────────────────────────── */

const de: typeof es = {
  nav: { viviendas: "Unterkünfte", experiencias: "Erlebnisse", galeria: "Galerie", inmobiliaria: "Immobilien", contacto: "Kontakt" },
  mega: {
    viviendas: [
      { title: "Villen & Häuser", desc: "Private Räume mit Garten und Pool", href: "#viviendas" },
      { title: "Apartments am Meer", desc: "Aufwachen an der Las Canteras", href: "#viviendas" },
      { title: "Suiten & Lofts", desc: "Design im Herzen der Stadt", href: "#viviendas" },
    ],
    experiencias: [
      { title: "Traumstrände", desc: "Las Canteras, Maspalomas und mehr", href: "#experiencias" },
      { title: "Das Inselinnere", desc: "Teror, Gáldar und die Schluchten", href: "#experiencias" },
      { title: "Kanarische Aromen", desc: "Lokale Küche und Märkte", href: "#experiencias" },
    ],
    inmobiliaria: [
      { title: "Kaufen", desc: "Ausgewählte Immobilien auf der Insel", href: "#inmobiliaria" },
      { title: "Verkaufen", desc: "Transparente, professionelle Verwaltung", href: "#inmobiliaria" },
      { title: "Ferienvermietung", desc: "Machen Sie Ihre Immobilie rentabel", href: "#inmobiliaria" },
    ],
  },
  roomText: {
    "villa-sofia": { tagline: "Private Villa an den Dünen", guests: "6 Gäste", bed: "3 Schlafzimmer", amenities: ["Privatpool", "Garten & Terrasse", "Voll ausgestattete Küche", "Parkplatz"] },
    "ocean-front": { tagline: "Aufwachen am Atlantik", guests: "4 Gäste", bed: "2 Schlafzimmer", amenities: ["Strandlage", "Balkon mit Meerblick", "WLAN 600 Mb", "Klimaanlage"] },
    "lamar-suites": { tagline: "Design im Herzen der Stadt", guests: "2 Gäste", bed: "Suite", amenities: ["Lounge-Terrasse", "Designerküche", "Smart TV", "Express-Check-in"] },
    "casa-guaiza": { tagline: "Kanarisches Haus mit Charme", guests: "5 Gäste", bed: "2 Schlafzimmer", amenities: ["Innenhof", "Kamin", "Bergblick", "Haustiere willkommen"] },
    "canteras-view": { tagline: "Der Strand, von Ihrem Wohnzimmer", guests: "3 Gäste", bed: "1 Schlafzimmer", amenities: ["Panoramablick", "Renoviert 2024", "Aufzug", "WLAN"] },
    "villa-mar": { tagline: "Stiller Luxus über dem Ozean", guests: "8 Gäste", bed: "4 Schlafzimmer", amenities: ["Infinity-Pool", "Buchtzugang", "Grill", "Concierge"] },
  },
  sceneText: {
    llegada: { kicker: "Die Ankunft", title: "Gran Canaria empfängt Sie", body: "Ein Kontinent im Kleinen, schwebend im Atlantik — wo Licht, Meer und Vulkan sich begegnen." },
    canteras: { kicker: "Las Canteras", title: "Drei Kilometer Gold", body: "Europas schönster Stadtstrand, nur wenige Schritte von Ihrer Tür. Surfen bei Sonnenaufgang, Spaziergang bei Sonnenuntergang." },
    vivienda: { kicker: "Ihre Unterkunft", title: "Ein Zuhause, kein Hotel", body: "Räume, um die Insel wie ein Einheimischer zu erleben: eigene Küche, Terrasse am Meer und echte Stille." },
    maspalomas: { kicker: "Maspalomas", title: "Wo die Wüste beginnt", body: "Endlose Dünen, die ins Meer stürzen. Bei Sonnenuntergang verschwindet die Grenze zwischen Sand und Meer." },
    sabores: { kicker: "Kanarische Aromen", title: "Die Seele der Insel", body: "Papas arrugadas, Mojo, frischer Fisch und Vulkanwein. Lokale Küche auf Märkten und Terrassen mit Aussicht." },
    interior: { kicker: "Das Inselinnere", title: "Teror, Gáldar und die Schluchten", body: "Weiße Dörfer, heilige Berge und legendäre Wege. Das Gran Canaria, das nur wenige kennen." },
  },
  amenityText: {
    playa: { name: "Traumstrände", desc: "Las Canteras, Maspalomas, Amadores — das beste Klima der Welt, das ganze Jahr." },
    bienestar: { name: "Wohlbefinden & Ruhe", desc: "Unterkünfte für echte Erholung: Terrassen, Stille und atlantisches Licht." },
    gastronomia: { name: "Kanarische Küche", desc: "Mojo, Papas arrugadas, frischer Fisch und Vulkanwein auf Märkten und in Guachinches." },
    aventura: { name: "Abenteuer & Sport", desc: "Surfen, Wandern, Tauchen und Radfahren. Eine ganze Insel als Spielplatz." },
    conserjeria: { name: "24h Concierge", desc: "Nahe, transparente und professionelle Betreuung. Wir sind für Sie da." },
  },
  statLabels: { homes: "Ferienunterkünfte", guests: "Zufriedene Gäste", places: "Orte auf der Insel", langs: "Gesprochene Sprachen", rating: "Durchschnittsbewertung" },
  testimonialText: {
    va: { quote: "Fantastisch. Ich habe eine Unterkunft über die Website gebucht und war von Service und Qualität begeistert.", title: "Verifizierter Gast" },
    marta: { quote: "Das Apartment lag nur wenige Schritte von Las Canteras und war genau wie auf den Fotos. Tadelloser Service von Anfang bis Ende.", title: "Stockholm, Schweden" },
    henrik: { quote: "Wir kommen seit Jahren nach Gran Canaria, und AVVICAN ist die einzige Agentur, der wir unseren Urlaub anvertrauen.", title: "Architekt, München" },
    naomi: { quote: "Einfache Buchung, flexible Anreise und eine bis ins Detail gepflegte Unterkunft. Wir kommen sicher wieder.", title: "London, Vereinigtes Königreich" },
  },
  destinations: ["Las Palmas — Strand Las Canteras", "Maspalomas & Playa del Inglés", "Puerto de Mogán", "Teror", "Gáldar"],
  s: {
    reserve: "Buchen",
    reserveStay: "Jetzt buchen",
    hero: { kicker: "Gran Canaria · Kanarische Inseln", l1: "Ihr Zuhause auf", l2a: "Gran", l2b: "Canaria", sub: "Handverlesene Villen, Häuser und Apartments am Meer. Die schönste Art, die Insel zu erleben — wie zu Hause, nur im Paradies.", cta1: "Jetzt buchen", cta2: "Insel entdecken" },
    manifesto: { label: "Unsere Philosophie", lines: ["Wir vermieten keine Apartments.", "Wir schaffen ein Zuhause —", "wo Meer, Licht und Stille", "sich verschwören, die Zeit anzuhalten."], goldWord: "Zuhause" },
    story: { journey: "Die Insel", chapters: "Szenen" },
    rooms: { label: "Ferienunterkünfte", h1: "Sechs Unterkünfte", h2: "mit Seele", intro: "Jede Unterkunft ist eine Welt für sich — am Meer oder in den Bergen, bis ins Detail ausgewählt und von einem Team betreut, das Ihre Wünsche vorausahnt.", cta: "Alle Unterkünfte ansehen", from: "Ab", perNight: "/ Nacht" },
    gallery: { label: "Galerie", h1: "Momente,", h2: "keine Fotos" },
    film: { label: "Das Reiseziel", h1: "Gran Canaria,", h2: "aus der Vogelperspektive" },
    homes: { label: "Unterkünfte", h1: "Siebenundzwanzig Unterkünfte,", h2: "eine Insel", intro: "Unsere gesamte Auswahl auf Gran Canaria — Apartments am Meer, Villen mit Pool und Häuser voller Charme. Wählen Sie Ihre Unterkunft und buchen Sie sofort.", tag: "Ferienunterkunft", book: "Buchen" },
    detail: { back: "Zurück zu den Unterkünften", gallery: "Galerie", details: "Details", location: "Lage", guests: "Gäste", bedrooms: "Schlafzimmer", bathrooms: "Badezimmer", size: "Fläche", book: "Jetzt buchen", contact: "Fragen? Kontaktieren Sie uns", overview: "Die Unterkunft", overviewLead: "Genießen Sie diese Ferienunterkunft in", overviewTail: "Eine AVVICAN-Auswahl: Direktbuchung, persönlicher Service und die besten Bedingungen, um Gran Canaria wie zu Hause zu erleben.", includedLabel: "Inklusive", included: ["Highspeed-WLAN", "Voll ausgestattete Küche", "Bettwäsche & Handtücher", "AVVICAN Betreuung rund um die Uhr"], ref: "Referenz" },
    amenities: { label: "Das Erlebnis", h1: "Mehr als nur", h2: "ein Aufenthalt", ripple: "Bewegen Sie den Cursor — berühren Sie das Wasser" },
    testimonials: { label: "Bewertungen", h: "Was unsere", hGold: "Gäste sagen" },
    booking: {
      steps: ["Ihr Aufenthalt", "Ihre Unterkunft", "Bestätigung"],
      label: "Buchung", h: "Beginnen Sie Ihre", hGold: "Reise",
      intro: "Drei einfache Schritte zu Ihrer Unterkunft. Ihr Gastgeber meldet sich innerhalb einer Stunde, um jedes Detail Ihres Aufenthalts zu planen.",
      benefits: [["Bestpreisgarantie", "Exklusive Vorteile bei Direktbuchung"], ["Flexible Stornierung", "Bis 72 Stunden vor Anreise"], ["Persönlicher Service", "Ihr Gastgeber, vom ersten Moment an"]],
      destination: "Reiseziel", arrival: "Anreise", departure: "Abreise", guests: "Gäste", guestSingular: "Gast", guestPlural: "Gäste", perNight: "/ Nacht",
      fullName: "Vollständiger Name", namePh: "Vor- und Nachname", email: "E-Mail", emailPh: "sie@email.com",
      cleaning: "Reinigungsgebühr", tax: "IGIC (7%)", total: "Gesamt", pickDates: "Daten wählen", back: "Zurück", cont: "Weiter", confirm: "Buchung bestätigen", nightSingular: "Nacht", nightPlural: "Nächte", approx: "ca.",
    },
    widget: { destination: "Reiseziel", checkin: "Anreise", checkout: "Abreise", guests: "Gäste", addDate: "Datum hinzufügen", adults: "2 Erwachsene", search: "Suchen" },
    footer: {
      ctaA: "Ihr Zuhause auf der Insel", ctaB: "wartet.",
      newsletter: "Treten Sie unserer privaten Liste bei für saisonale Neuheiten und exklusive Unterkünfte auf Gran Canaria.",
      join: "Beitreten", emailPh: "Ihre E-Mail", tagline: "Ihre Ferienunterkunft auf Gran Canaria",
      colDiscover: "Entdecken", colBrand: "AVVICAN", colContact: "Kontakt", langs: "Service in 5 Sprachen",
      rights: "Ferienvermietung & Immobilien auf Gran Canaria.",
      discoverLinks: [{ label: "Ferienunterkünfte", href: "#viviendas" }, { label: "Erlebnisse", href: "#experiencias" }, { label: "Immobilien", href: "#inmobiliaria" }, { label: "Galerie", href: "#galeria" }, { label: "Kontakt", href: "#reservar" }],
      brandLinks: [{ label: "Über uns", href: "#" }, { label: "Ferienvermietung", href: "#inmobiliaria" }, { label: "Karriere", href: "#" }, { label: "Impressum", href: "#" }, { label: "Datenschutz", href: "#" }],
    },
    preloader: { top: "Gran Canaria · Kanarische Inseln", tagline: "Ihre Ferienunterkunft" },
  },
};

/* ── Italian ─────────────────────────────────────────────────────── */

const it: typeof es = {
  nav: { viviendas: "Alloggi", experiencias: "Esperienze", galeria: "Galleria", inmobiliaria: "Immobiliare", contacto: "Contatto" },
  mega: {
    viviendas: [
      { title: "Ville & Case", desc: "Spazi privati con giardino e piscina", href: "#viviendas" },
      { title: "Appartamenti fronte mare", desc: "Risvegliati a Las Canteras", href: "#viviendas" },
      { title: "Suite & Loft", desc: "Design nel cuore della città", href: "#viviendas" },
    ],
    experiencias: [
      { title: "Spiagge da sogno", desc: "Las Canteras, Maspalomas e altro", href: "#experiencias" },
      { title: "L'interno dell'isola", desc: "Teror, Gáldar e i burroni", href: "#experiencias" },
      { title: "Sapori canari", desc: "Cucina locale e mercati", href: "#experiencias" },
    ],
    inmobiliaria: [
      { title: "Comprare", desc: "Proprietà selezionate sull'isola", href: "#inmobiliaria" },
      { title: "Vendere", desc: "Gestione trasparente e professionale", href: "#inmobiliaria" },
      { title: "Gestione vacanze", desc: "Rendi redditizia la tua casa con noi", href: "#inmobiliaria" },
    ],
  },
  roomText: {
    "villa-sofia": { tagline: "Villa privata vicino alle dune", guests: "6 Ospiti", bed: "3 Camere", amenities: ["Piscina privata", "Giardino & terrazza", "Cucina completa", "Parcheggio"] },
    "ocean-front": { tagline: "Risvegliati di fronte all'Atlantico", guests: "4 Ospiti", bed: "2 Camere", amenities: ["Fronte spiaggia", "Balcone vista mare", "WiFi 600 Mb", "Aria condizionata"] },
    "lamar-suites": { tagline: "Design nel cuore della città", guests: "2 Ospiti", bed: "Suite", amenities: ["Terrazza lounge", "Cucina d'autore", "Smart TV", "Check-in express"] },
    "casa-guaiza": { tagline: "Casa canaria di charme", guests: "5 Ospiti", bed: "2 Camere", amenities: ["Patio interno", "Camino", "Vista montagna", "Animali ammessi"] },
    "canteras-view": { tagline: "La spiaggia, dal tuo salotto", guests: "3 Ospiti", bed: "1 Camera", amenities: ["Vista panoramica", "Ristrutturato 2024", "Ascensore", "WiFi"] },
    "villa-mar": { tagline: "Lusso discreto sull'oceano", guests: "8 Ospiti", bed: "4 Camere", amenities: ["Piscina a sfioro", "Accesso alla cala", "Barbecue", "Concierge"] },
  },
  sceneText: {
    llegada: { kicker: "L'Arrivo", title: "Gran Canaria ti accoglie", body: "Un continente in miniatura sospeso nell'Atlantico — dove luce, mare e vulcano si incontrano." },
    canteras: { kicker: "Las Canteras", title: "Tre chilometri d'oro", body: "La spiaggia urbana più bella d'Europa, a due passi dalla tua porta. Surf all'alba, passeggiata al tramonto." },
    vivienda: { kicker: "Il Tuo Alloggio", title: "Una casa, non un hotel", body: "Spazi pensati per vivere l'isola come un local: cucina propria, terrazza sul mare e vero silenzio." },
    maspalomas: { kicker: "Maspalomas", title: "Dove nasce il deserto", body: "Dune infinite che scendono sull'oceano. Al tramonto, il confine tra sabbia e mare scompare." },
    sabores: { kicker: "Sapori Canari", title: "L'anima dell'isola", body: "Papas arrugadas, mojo, pesce fresco e vino vulcanico. La cucina locale, nei mercati e nelle terrazze con vista." },
    interior: { kicker: "L'Interno", title: "Teror, Gáldar e i burroni", body: "Paesi bianchi, montagne sacre e sentieri leggendari. La Gran Canaria che in pochi conoscono." },
  },
  amenityText: {
    playa: { name: "Spiagge da sogno", desc: "Las Canteras, Maspalomas, Amadores — il miglior clima del mondo tutto l'anno." },
    bienestar: { name: "Benessere & Calma", desc: "Alloggi pensati per riposare davvero: terrazze, silenzio e luce atlantica." },
    gastronomia: { name: "Gastronomia Canaria", desc: "Mojo, papas arrugadas, pesce fresco e vino vulcanico nei mercati e nei guachinches." },
    aventura: { name: "Avventura & Sport", desc: "Surf, trekking, immersioni e ciclismo. Un'intera isola come campo da gioco." },
    conserjeria: { name: "Concierge 24h", desc: "Assistenza vicina, trasparente e professionale. Ci siamo per ogni tua esigenza." },
  },
  statLabels: { homes: "Case Vacanza", guests: "Ospiti Felici", places: "Località sull'Isola", langs: "Lingue Parlate", rating: "Valutazione Media" },
  testimonialText: {
    va: { quote: "Fantastico. Ho prenotato un alloggio dal sito web e sono rimasto entusiasta sia del servizio che della qualità.", title: "Ospite verificato" },
    marta: { quote: "L'appartamento era a due passi da Las Canteras ed esattamente come nelle foto. Servizio impeccabile dall'inizio alla fine.", title: "Stoccolma, Svezia" },
    henrik: { quote: "Torniamo a Gran Canaria da anni, e AVVICAN è l'unica agenzia a cui affidiamo le nostre vacanze.", title: "Architetto, Monaco" },
    naomi: { quote: "Prenotazione semplice, check-in flessibile e un alloggio curato in ogni dettaglio. Torneremo senza dubbio.", title: "Londra, Regno Unito" },
  },
  destinations: ["Las Palmas — Spiaggia di Las Canteras", "Maspalomas & Playa del Inglés", "Puerto de Mogán", "Teror", "Gáldar"],
  s: {
    reserve: "Prenota",
    reserveStay: "Prenota ora",
    hero: { kicker: "Gran Canaria · Isole Canarie", l1: "La tua casa a", l2a: "Gran", l2b: "Canaria", sub: "Ville, case e appartamenti selezionati fronte mare. Il modo più bello di vivere l'isola — come a casa, ma in paradiso.", cta1: "Prenota ora", cta2: "Scopri l'isola" },
    manifesto: { label: "La Nostra Filosofia", lines: ["Non affittiamo appartamenti.", "Creiamo una casa —", "dove mare, luce e calma", "cospirano per fermare il tempo."], goldWord: "casa" },
    story: { journey: "L'Isola", chapters: "Scene" },
    rooms: { label: "Case Vacanza", h1: "Sei alloggi", h2: "con un'anima", intro: "Ogni alloggio è un mondo a sé — sul mare o tra le montagne, selezionato in ogni dettaglio e curato da un team che anticipa ciò di cui hai bisogno.", cta: "Vedi tutti gli alloggi", from: "Da", perNight: "/ notte" },
    gallery: { label: "Galleria", h1: "Momenti,", h2: "non fotografie" },
    film: { label: "La Destinazione", h1: "Gran Canaria,", h2: "vista dall'alto" },
    homes: { label: "Alloggi", h1: "Ventisette alloggi,", h2: "una sola isola", intro: "L'intera nostra collezione a Gran Canaria — appartamenti fronte mare, ville con piscina e case piene di fascino. Scegli il tuo alloggio e prenota subito.", tag: "Casa Vacanze", book: "Prenota" },
    detail: { back: "Torna agli alloggi", gallery: "Galleria", details: "Dettagli", location: "Posizione", guests: "Ospiti", bedrooms: "Camere", bathrooms: "Bagni", size: "Superficie", book: "Prenota ora", contact: "Domande? Scrivici", overview: "L'alloggio", overviewLead: "Goditi questo alloggio per vacanze a", overviewTail: "Una selezione AVVICAN: prenotazione diretta, servizio personale e le migliori condizioni per vivere Gran Canaria come a casa.", includedLabel: "Incluso", included: ["WiFi ad alta velocità", "Cucina completamente attrezzata", "Biancheria e asciugamani", "Assistenza AVVICAN 24/7"], ref: "Riferimento" },
    amenities: { label: "L'Esperienza", h1: "Più di un", h2: "semplice soggiorno", ripple: "Muovi il cursore — tocca l'acqua" },
    testimonials: { label: "Recensioni", h: "Cosa dicono i", hGold: "nostri ospiti" },
    booking: {
      steps: ["Il Tuo Soggiorno", "Il Tuo Alloggio", "Conferma"],
      label: "Prenotazioni", h: "Inizia la tua", hGold: "prenotazione",
      intro: "Tre semplici passi verso il tuo alloggio. Il tuo host ti contatterà entro un'ora per curare ogni dettaglio del soggiorno.",
      benefits: [["Miglior prezzo garantito", "Vantaggi esclusivi con prenotazione diretta"], ["Cancellazione flessibile", "Fino a 72 ore prima dell'arrivo"], ["Servizio personale", "Il tuo host, fin dal primo momento"]],
      destination: "Destinazione", arrival: "Arrivo", departure: "Partenza", guests: "Ospiti", guestSingular: "Ospite", guestPlural: "Ospiti", perNight: "/ notte",
      fullName: "Nome completo", namePh: "Nome e cognome", email: "Email", emailPh: "tu@email.com",
      cleaning: "Spese di pulizia", tax: "IGIC (7%)", total: "Totale", pickDates: "Scegli le date", back: "Indietro", cont: "Continua", confirm: "Conferma prenotazione", nightSingular: "notte", nightPlural: "notti", approx: "circa",
    },
    widget: { destination: "Destinazione", checkin: "Arrivo", checkout: "Partenza", guests: "Ospiti", addDate: "Aggiungi data", adults: "2 Adulti", search: "Cerca" },
    footer: {
      ctaA: "La tua casa sull'isola", ctaB: "ti aspetta.",
      newsletter: "Iscriviti alla nostra lista privata per le novità di stagione e gli alloggi esclusivi a Gran Canaria.",
      join: "Iscriviti", emailPh: "La tua email", tagline: "La tua casa vacanza a Gran Canaria",
      colDiscover: "Scopri", colBrand: "AVVICAN", colContact: "Contatto", langs: "Servizio in 5 lingue",
      rights: "Case vacanza e immobiliare a Gran Canaria.",
      discoverLinks: [{ label: "Case Vacanza", href: "#viviendas" }, { label: "Esperienze", href: "#experiencias" }, { label: "Immobiliare", href: "#inmobiliaria" }, { label: "Galleria", href: "#galeria" }, { label: "Contatto", href: "#reservar" }],
      brandLinks: [{ label: "Chi siamo", href: "#" }, { label: "Gestione vacanze", href: "#inmobiliaria" }, { label: "Lavora con noi", href: "#" }, { label: "Note legali", href: "#" }, { label: "Privacy", href: "#" }],
    },
    preloader: { top: "Gran Canaria · Isole Canarie", tagline: "La tua casa vacanza" },
  },
};

const dict = { es, en, fr, de, it };

/** BCP-47 locale for each language (date/number formatting). */
const LOCALES: Record<Lang, string> = {
  es: "es-ES",
  en: "en-US",
  fr: "fr-FR",
  de: "de-DE",
  it: "it-IT",
};
export const localeOf = (lang: Lang) => LOCALES[lang];

function buildContent(lang: Lang) {
  const u = dict[lang];
  return {
    nav: navMeta.map((m) => ({ ...m, label: u.nav[m.key] })),
    mega: u.mega,
    rooms: roomMeta.map((m) => ({ ...m, ...u.roomText[m.id] })),
    scenes: sceneMeta.map((m) => ({ ...m, ...u.sceneText[m.id] })),
    amenities: amenityMeta.map((m) => ({ ...m, ...u.amenityText[m.id] })),
    stats: statMeta.map((m) => ({ ...m, label: u.statLabels[m.id] })),
    testimonials: testimonialMeta.map((m) => ({ ...m, ...u.testimonialText[m.id] })),
    destinations: u.destinations,
    s: u.s,
  };
}

export type Content = ReturnType<typeof buildContent>;

/** Active language + setter + fully-merged, render-ready content. */
export function useI18n() {
  const lang = useLang();
  return { lang, setLang, t: buildContent(lang) };
}
