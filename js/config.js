/* Eco Cabañas Le Vieux · datos que se editan a mano. Fuentes y dudas en ../investigacion.md */
window.LEVIEUX_CONFIG = {
  // Número del negocio que recibe las reservas (cliente desde el 2026-12-10). Formato wa.me de México: 52 + 10 dígitos.
  whatsapp: "523131505104",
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
    instagram: "https://www.instagram.com/le_vieuxbar/",
    facebook: "https://www.facebook.com/groups/3836983093026535/"
    // OJO: no enlazar cabanasfarodebucerias.com, el dominio ya no es del negocio.
  },

  // Tipos de cabaña. Vacío = se muestra "tipos y tarifas por WhatsApp".
  // Ejemplo: { nombre: "Cabaña frente al mar", capacidad: "Hasta 4 personas", detalles: ["1 cama matrimonial", "Baño propio"], precio: null }
  cabanas: [],

  // Foto real de las cabañas. null = ilustración con "Fotos de las cabañas: próximamente".
  // Las fotos de albercas, bar y atardecer vienen del Instagram oficial (scripts/preparar_fotos.py).
  fotos: { cabanas: null },

  // mostrar = botón "¿Eres el dueño?" (apagado: ya contrató). credito = "Web hecha por Jerson" en el pie.
  vendedor: { nombre: "Jerson", whatsapp: "51906080756", plan: "$35.90 al mes", webUrl: "https://ecocabanaslevieux.roxanjer.com/", mostrar: false, credito: true }
};
