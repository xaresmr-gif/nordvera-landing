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
};

export const whatsapp = (text = "Hola, quiero pedir presupuesto para una reforma") =>
  `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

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
