export const DICTIONARY = {
  MX: {
    country: "México",
    welcomeTitle: "Bienvenida a tu Protocolo",
    welcomeDesc: "El melasma no empieza en la piel. Este método trabaja desde adentro. La constancia es lo que hace la diferencia.",
    dashboardGreeting: "Hola, es momento de cuidar tu piel hoy.",
    takeTea: "Tomar tu té",
    phase1Desc: "Limpieza interna. Evitar azúcar y procesados.",
    phase2Desc: "Soporte interno. Beber 2L de agua diarios.",
    phase3Desc: "Equilibrio. Priorizar el sueño profundo.",
    alertAccept: "Entiendo y quiero continuar",
    progressNote: "No es magia, es proceso.",
    communityPost1: "¡Voy en el día 12 y ya veo cambios!",
    communityPost2: "Estoy siguiendo el protocolo y me siento mejor. Cuidar la piel de verdad funciona.",
    motivational: "¡Sigue así! Cada día cuenta para tu piel."
  },
  CO: {
    country: "Colombia",
    welcomeTitle: "Bienvenida a tu Protocolo",
    welcomeDesc: "El melasma no empieza en la piel, hermosa. Este método trabaja desde adentro. La constancia es lo que hace la diferencia.",
    dashboardGreeting: "Hola, vas a notar cambios, poquito a poco.",
    takeTea: "Tomar el tesito",
    phase1Desc: "Vamos a limpiar tu cuerpo. Evita el azúcar y los procesados.",
    phase2Desc: "Apoyo interno. Toma mucha agüita (2L diarios).",
    phase3Desc: "Equilibrio total. Trata de descansar y dormir muy bien.",
    alertAccept: "Entiendo y quiero continuar",
    progressNote: "No es magia, es un proceso hermoso.",
    communityPost1: "¡Voy en el día 12 y ya veo cambios súper lindos!",
    communityPost2: "Estoy siguiendo el protocolo juiciosa y me siento mucho mejor.",
    motivational: "¡Vas súper bien! Poquito a poco, sin prisa."
  },
  PE: {
    country: "Perú",
    welcomeTitle: "Bienvenida a su Protocolo",
    welcomeDesc: "El melasma debe tratarse desde adentro. Este método busca el equilibrio interno. La constancia hace la diferencia.",
    dashboardGreeting: "Hola, continuemos trabajando en el cuidado de su piel.",
    takeTea: "Tomar la infusión",
    phase1Desc: "Limpieza interna. Es importante evitar azúcar y alimentos procesados.",
    phase2Desc: "Soporte interno. Recuerde beber 2 litros de agua.",
    phase3Desc: "Equilibrio. Por favor, priorice sus horas de sueño.",
    alertAccept: "He leído y deseo continuar",
    progressNote: "Este es un proceso progresivo, no inmediato.",
    communityPost1: "Me encuentro en el día 12 y ya estoy notando resultados.",
    communityPost2: "Sigo el protocolo diariamente y me siento con más bienestar.",
    motivational: "Siga adelante, la constancia es su mejor aliada."
  }
};

export function getLang(countryCode, key) {
  return DICTIONARY[countryCode]?.[key] || DICTIONARY['MX'][key];
}
