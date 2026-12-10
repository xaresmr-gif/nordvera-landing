// Datos de contacto y enlaces de NORDVERA. Cambiar aquí y se actualiza toda la web.
const phone = "34681050765";

export const SITE = {
  name: "NORDVERA",
  url: "https://www.nordvera.es",
  phone,
  phoneIntl: "+34 681 050 765",
  email: "nordvera.info@gmail.com",
  instagram: "https://www.instagram.com/nordvera.home/",
  instagramHandle: "@nordvera.home",
  area: "Córdoba y alrededores",
};

export const whatsapp = (text = "Hola, quiero solicitar una visita para mi proyecto de reforma") =>
  `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
