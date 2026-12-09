/* Eco Cabañas Le Vieux · datos que se editan a mano. Fuentes y dudas en ../investigacion.md */
window.LEVIEUX_CONFIG = {
  // Número que recibe las reservas. POR AHORA es el de Jerson (para probar), como en las demás webs.
  // El número del negocio, publicado en la bio de TikTok y en sus videos, es 313 150 5104 (México, +52).
  // Cuando el dueño contrate: whatsapp: "523131505104"
  whatsapp: "51906080756",
  telefono: null, // ej. "313 150 5104": solo se muestra cuando esté confirmado
  demo: false, // true = arma el mensaje pero no abre WhatsApp

  nombre: "Eco Cabañas Le Vieux",       // SUPUESTO: nombre principal (usan 4 nombres)
  bar: "El Bar del Viejo",
  // Bio de TikTok: "LUNES A DOMINGO abierto desde las 8:00AM". Falta la hora de cierre.
  horario: "Lunes a domingo, desde las 8:00 a. m.",
  abre: 8, cierra: null,
  zonaHoraria: "America/Mexico_City",
  direccion: "Playa de Faro de Bucerías, Aquila, Michoacán, México",
  plusCode: "8FWR+76 El Faro de Bucerías",
  lat: 18.3456298, lng: -103.5093843,
  mapa: "https://maps.app.goo.gl/dYnBcVXnoXTd62Pv5",
  mapaEmbed: "https://maps.google.com/maps?q=18.3456298,-103.5093843&z=15&output=embed",
  redes: {
    tiktok: "https://www.tiktok.com/@el.bar.del.viejo",
    instagram: "https://www.instagram.com/le_vieuxbar/"
    // OJO: no enlazar cabanasfarodebucerias.com, el dominio ya no es del negocio.
  },

  // Tipos de cabaña. Vacío = se muestra "tipos y tarifas por WhatsApp".
  // Ejemplo: { nombre: "Cabaña frente al mar", capacidad: "Hasta 4 personas", detalles: ["1 cama matrimonial", "Baño propio"], precio: null }
  cabanas: [],

  // Foto real de las cabañas. null = ilustración con "Fotos de las cabañas: próximamente".
  // Las fotos de albercas, bar y atardecer vienen del Instagram oficial (scripts/preparar_fotos.py).
  fotos: { cabanas: null },

  vendedor: { nombre: "Jerson", whatsapp: "51906080756", plan: "$35.90 al mes", webUrl: "https://levieux.roxanjer.com/", mostrar: true }
};
