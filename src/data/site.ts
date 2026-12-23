// Datos de contacto y enlaces de NORDVERA. Cambiar aquí y se actualiza toda la web.
const phone = "34681050765";

export const SITE = {
  name: "NORDVERA",
  url: "https://www.nordvera.es",
  phone,
  phoneIntl: "+34 681 050 765",
  phoneShort: "681 050 765",
  email: "nordvera.info@gmail.com",
  instagram: "https://www.instagram.com/nordvera.home/",
  instagramHandle: "@nordvera.home",
  area: "Córdoba y provincia",
  slogan: "Transformamos espacios. Creamos hogares.",
  // Enlace corto para dejar reseña (Perfil de Empresa en Google > «Pedir reseñas»).
  // Mientras esté vacío, el botón de reseñas no aparece en la web publicada.
  googleReview: "https://g.page/r/Cf8gi0oECneFEBM/review",
};

// Datos legales de la sociedad. BORRADOR: rellenar con lo que diga la gestoría.
// Mientras «draft» sea true, las páginas legales salen marcadas como borrador y sin indexar.
export const LEGAL = {
  draft: true,
  titular: "[RAZÓN SOCIAL PENDIENTE]",
  nif: "[NIF PENDIENTE]",
  domicilio: "[DOMICILIO SOCIAL PENDIENTE]",
  registro: "[DATOS DEL REGISTRO MERCANTIL PENDIENTES]",
  actualizado: "diciembre de 2026",
};

// Todos los WhatsApp que salen de la web empiezan igual, para saber que el
// cliente viene de nordvera.es (Instagram y TikTok usan sus propios textos).
export const WEB_ORIGIN = "Hola, os escribo desde la web nordvera.es (web).";
export const waText = (text = "Quiero pedir presupuesto para una reforma.") => {
  const t = text.replace(/^hola,?\s*/i, "");
  return `${WEB_ORIGIN} ${t.charAt(0).toUpperCase()}${t.slice(1)}`;
};
export const whatsapp = (text?: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(waText(text))}`;

// Servicios: acordeón de la portada y una página propia por servicio (/servicios/<slug>).
export const SERVICES = [
  { slug: "reformas-integrales-cordoba", title: "Reformas integrales", text: "Renovamos la vivienda completa: nueva distribución, instalaciones, suelos, paredes y acabados. Un solo equipo y un solo presupuesto." },
  { slug: "reformas-parciales-cordoba", title: "Reformas parciales", text: "Una estancia, una zona o un arreglo concreto. También hacemos lo pequeño, con el mismo cuidado." },
  { slug: "reformas-de-banos-cordoba", title: "Baños", seo: "Reformas de baños", text: "Platos y duchas de obra, hornacinas, alicatados y fontanería nueva. Baños cómodos y fáciles de limpiar." },
  { slug: "reformas-de-cocinas-cordoba", title: "Cocinas", seo: "Reformas de cocinas", text: "Cocinas abiertas o cerradas, con isla o sin ella, pensadas para cómo cocinas y vives." },
  { slug: "pladur-y-techos-cordoba", title: "Pladur y techos", text: "Tabiques, trasdosados y falsos techos con aislamiento, bien anclados y sin huecos." },
  { slug: "suelos-y-revestimientos-cordoba", title: "Suelos y revestimientos", text: "Tarimas, porcelánicos y azulejos colocados a nivel, con juntas que cuadran." },
  { slug: "electricidad-e-iluminacion-cordoba", title: "Electricidad e iluminación", text: "Instalación nueva, luz indirecta y LED. Cada punto de luz y cada enchufe donde lo vas a necesitar." },
  { slug: "interiorismo-y-locales-cordoba", title: "Interiorismo y locales", text: "Diseño de espacios y adaptación de locales: hostelería, oficinas, estudios y comercios." },
];

// Obras reales con página propia (/obras/<slug>). Nunca nombres de clientes.
export const OBRAS = [
  { slug: "azotea-con-vistas-a-la-sierra", title: "Una azotea con vistas a la sierra", short: "Azotea con vistas a la sierra", summary: "Caseta técnica para esconder los conductos de extracción y enlucido del muro y del castillete.", cover: "/obras/azotea/despues-pergola.webp", og: "/og/obra-azotea.jpg" },
  { slug: "patio-convertido-en-comedor-con-lucernario", title: "Del patio olvidado al comedor con más luz", short: "Patio convertido en comedor con lucernario", summary: "Un patio interior unido al salón y cubierto con un lucernario de vidrio sobre vigas.", cover: "/obras/patio/resultado-comedor.webp", og: "/og/obra-patio.jpg" },
  { slug: "reforma-clinica-veterinaria-cordoba", title: "Una clínica veterinaria renovada por dentro", short: "Reforma de una clínica veterinaria", summary: "Suelo laminado en todo el local, puertas nuevas en acabado roble y baño con ducha.", cover: "/obras/clinica/despues-sala.webp", og: "/og/obra-clinica.jpg" },
];

// Preguntas frecuentes. Solo respuestas reales, confirmadas por NORDVERA.
export const FAQS = [
  { q: "¿Cuánto cuesta el presupuesto?", a: "Nada. Vamos a ver tu vivienda y te damos un presupuesto desglosado, gratis, para todo lo que hacemos con nuestro equipo. Solo si tu obra necesita un técnico o una empresa externa (arquitecto, ingeniero, estudio de estructura…), te decimos antes lo que cuesta ese informe y tú decides." },
  { q: "¿Qué pone en el presupuesto?", a: "Materiales y mano de obra por separado, cada material con su marca y modelo, y qué incluye y qué no. Nada de «similar» ni «a elegir»." },
  { q: "¿Cómo se pagan las obras?", a: "Por fases. Antes de empezar firmamos el calendario de obra y los pagos ligados a cada fase terminada, para que sepas qué se hace, cuándo y cuánto cuesta." },
  { q: "¿Puedo ver cómo quedará antes de empezar?", a: "Sí. Con el servicio de diseño te enseñamos imágenes realistas y un recorrido virtual en 3D de tu casa. Es un servicio aparte, con precio por m² y un mínimo (precios sin IVA): diseño 3D a 3,50 €/m² con mínimo de 150 € (181,50 € con IVA), y recorrido virtual hiperrealista a 7 €/m² con mínimo de 300 € (363 € con IVA). Por ejemplo, un diseño 3D de 60 m² son 210 € + IVA, 254,10 € con IVA. En viviendas de más de 130 m² o casas, a medida. Si haces la obra con nosotros, te descontamos el diseño 3D completo y la mitad del recorrido hiperrealista del presupuesto." },
  { q: "¿Quién se encarga de la obra?", a: "Somos una empresa familiar, padre e hijo. Tendrás un único interlocutor de principio a fin y nosotros coordinamos a todos los oficios: albañilería, pladur, fontanería, electricidad, iluminación, suelos, revestimientos y carpintería." },
  { q: "¿Hacéis obras pequeñas?", a: "Sí. Además de reformas integrales hacemos reformas parciales: una estancia, una zona o un arreglo concreto, con el mismo cuidado." },
  { q: "¿En qué zona trabajáis?", a: "En Córdoba capital y provincia." },
];

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const shareWhatsapp = (text: string, path: string) =>
  `https://wa.me/?text=${encodeURIComponent(`${text} ${new URL(path, SITE.url)}`)}`;

// Reels puestos a mano (portada en /public/reels). Si un reel del feed automático
// tiene aquí el mismo id, se usan este título, texto y portada.
const MANUAL_REELS: Reel[] = [
  { id: "DgvEfBuofuI", title: "Lo que esconde tu pladur", text: "5 chapuzas reales que encontramos al abrir tabiques.", cover: "/reels/pladur.webp" },
  { id: "DgnV98ZBd1K", title: "No firmes un presupuesto sin esto", text: "Las 4 cosas que tiene que poner por escrito.", cover: "/reels/presupuesto.webp" },
  { id: "DgiMa8cqNx1", title: "¿Tu reforma está mal hecha?", text: "5 señales para revisar tu casa mientras lo ves.", cover: "/reels/senales.webp" },
  { id: "Dgfnwc5Bwr6", title: "4 cosas que se olvidan al reformar", text: "Déjalas planeadas antes de empezar.", cover: "/reels/olvidos.webp" },
  { id: "Dgp66OVOzRc", title: "Esa mancha no viene de fuera", text: "3 pasos contra el moho por condensación.", cover: "/reels/moho.webp" },
  { id: "Dgkxl38BRjf", title: "Te has acostumbrado a esto", text: "Lo que ves cada día y te quita comodidad.", cover: "/reels/acostumbrado.webp" },
];

type Reel = { id: string; title: string; text: string; cover: string | null; date?: string };

// Reels nuevos que trae scripts/fetch-reels.mjs desde Instagram en cada construcción.
const generated = import.meta.glob<Reel[]>('./reels-auto.json', { eager: true, import: 'default' });
const AUTO_REELS: Reel[] = Object.values(generated)[0] ?? [];

const manualById = new Map(MANUAL_REELS.map((r) => [r.id, r]));
const autoIds = new Set(AUTO_REELS.map((r) => r.id));

// Primero los más recientes del feed; detrás, los manuales que no estén ya. Máximo 8.
export const REELS: Reel[] = [
  ...AUTO_REELS.map((r) => {
    const m = manualById.get(r.id);
    return m ? { ...r, ...m } : r;
  }),
  ...MANUAL_REELS.filter((r) => !autoIds.has(r.id)),
].slice(0, 8);
