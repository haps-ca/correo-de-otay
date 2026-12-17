export type Lang = "es" | "en";
export type BillingTerm = "3m" | "6m" | "12m";

export const BUSINESS = {
  name: "Correo de Otay",
  street: "2455 Otay Center Dr, Suite 117",
  cityStateZip: "San Diego, CA 92154",
  fullAddress: "2455 Otay Center Dr, Suite 117, San Diego, CA 92154",
  phoneDisplay: "(619) 661-5954",
  phoneHref: "tel:+16196615954",
  faxDisplay: "(619) 330-4806",
  whatsappDisplay: "(619) 977-7092",
  whatsappNumber: "16199777092",
  email: "info@correodeotay.com",
  laRosaUrl: "https://www.larosainsurance.com",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=2455+Otay+Center+Dr+Suite+117+San+Diego+CA+92154",
  googleMapsEmbed:
    "https://maps.google.com/maps?q=2455%20Otay%20Center%20Dr%20Suite%20117%2C%20San%20Diego%2C%20CA%2092154&t=&z=15&ie=UTF8&iwloc=&output=embed",
  since: "2015",
};

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface PlanItem {
  id: "small" | "medium" | "large";
  name: string;
  tagline: string;
  popular?: boolean;
  usersSummary: string;
  commercialNote?: string;
  prices: Record<BillingTerm, number>;
  features: string[];
  whatsappLabel: string;
}

export interface CopyBundle {
  topBar: {
    location: string;
    hours: string;
  };
  nav: {
    services: string;
    pricing: string;
    requirements: string;
    insurance: string;
    faq: string;
    location: string;
    cta: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    whatsappDefaultMsg: string;
    trustStats: { value: string; label: string }[];
    addressCard: {
      eyebrow: string;
      sampleName: string;
      sampleBox: string;
      pills: string[];
      footnote: string;
    };
    carriersLabel: string;
  };
  audiences: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      icon: "shopping" | "truck" | "shield" | "home";
      badge: string;
      title: string;
      description: string;
      highlights: string[];
    }[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    terms: { id: BillingTerm; label: string; saveTag?: string }[];
    perMonthSuffix: string;
    totalLabel: string;
    popularBadge: string;
    ctaPrefix: string;
    plans: PlanItem[];
    setupNote: string;
    extrasTitle: string;
    extrasSubtitle: string;
    extras: { title: string; price: string; detail: string }[];
    transparencyBox: {
      title: string;
      body: string;
    };
  };
  digitalMailbox: {
    badge: string;
    title: string;
    subtitle: string;
    features: { title: string; description: string }[];
    cta: string;
    whatsappMessage: string;
    note: string;
  };
  steps: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { number: string; title: string; description: string }[];
    idsTitle: string;
    idsSubtitle: string;
    validIds: string[];
    additionalUsersNote: string;
  };
  insurance: {
    eyebrow: string;
    title: string;
    subtitle: string;
    mexicoCard: {
      badge: string;
      title: string;
      provider: string;
      description: string;
      bullets: string[];
    };
    usaCard: {
      badge: string;
      title: string;
      providers: string;
      description: string;
      bullets: string[];
      linkText: string;
    };
    quoter: {
      title: string;
      subtitle: string;
      destinationLabel: string;
      destMexico: string;
      destUsa: string;
      coverageLabel: string;
      mexicoZones: string[];
      durationLabel: string;
      mexicoDurations: string[];
      usaDurationNote: string;
      vehicleLabel: string;
      vehiclePlaceholder: string;
      valueLabel: string;
      valuePlaceholder: string;
      cta: string;
      disclaimer: string;
    };
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    hoursLabel: string;
    hoursLines: string[];
    phoneLabel: string;
    whatsappLabel: string;
    emailLabel: string;
    directionsCta: string;
    whatsappCta: string;
    photoCaption: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    contactTitle: string;
    legalNote: string;
    rights: string;
    sisterSite: string;
  };
  floatingWa: {
    label: string;
    message: string;
  };
}

export const CONTENT: Record<Lang, CopyBundle> = {
  es: {
    topBar: {
      location: "A 3 min de la Garita de Otay · 2455 Otay Center Dr, Ste 117",
      hours: "Lun–Vie 9am–6pm · Sáb 10am–2pm",
    },
    nav: {
      services: "Servicios",
      pricing: "Precios",
      requirements: "Requisitos",
      insurance: "Seguros",
      faq: "Preguntas",
      location: "Ubicación",
      cta: "WhatsApp",
    },
    hero: {
      badge: "Desde 2015 en Otay Mesa · Atención en Español e Inglés",
      titleStart: "Tu Dirección Física en ",
      titleHighlight: "San Diego",
      titleEnd: ", a 3 minutos de la Garita de Otay",
      subtitle:
        "Recibe paquetes de Amazon, eBay, UPS, FedEx, autopartes, pallets y correspondencia oficial sin que aparezca \"PO Box\". Planes desde $10.50/mes y hasta 10 usuarios por caja.",
      primaryCta: "Apartar mi Buzón por WhatsApp",
      secondaryCta: "Ver Precios y Tamaños",
      whatsappDefaultMsg:
        "Hola Correo de Otay, me gustaría información para abrir un apartado postal.",
      trustStats: [
        { value: "$10.50", label: "desde / mes (plan anual)" },
        { value: "Hasta 10", label: "usuarios por buzón" },
        { value: "3 min", label: "de la Garita de Otay" },
      ],
      addressCard: {
        eyebrow: "Así luce tu dirección real en EE.UU.",
        sampleName: "Tu Nombre o Empresa",
        sampleBox: "#204",
        pills: [
          "Sin \"PO Box\" ni \"PMB\"",
          "Aceptada por Amazon, UPS, FedEx y DHL",
          "Válida para SENTRI, Bancos y DMV",
        ],
        footnote:
          "Dirección postal física para correspondencia, paquetería y trámites. No constituye domicilio habitacional.",
      },
      carriersLabel: "Recibimos envíos certificados de todas las paqueterías y tiendas:",
    },
    audiences: {
      eyebrow: "Diseñado para la vida fronteriza",
      title: "Un buzón seguro para compras, negocios y correspondencia",
      subtitle:
        "Atendemos tanto a residentes y emprendedores de Tijuana (60%) como a residentes del sur de San Diego (40%) que buscan privacidad y trato directo.",
      items: [
        {
          icon: "shopping",
          badge: "Compras en Línea",
          title: "Compradores de Tijuana y Frontera",
          description:
            "Compra en Amazon, eBay, Shein, Temu o cualquier tienda de EE.UU. sin depender de terceros ni arriesgarte a paquetes robados.",
          highlights: [
            "Comparte tu caja con familiares o compañeros",
            "Recoge a 3 minutos de cruzar por Otay",
            "Trato personalizado en mostrador",
          ],
        },
        {
          icon: "truck",
          badge: "Alto Volumen y Carga",
          title: "Autopartes, Pallets y Negocios",
          description:
            "¿Compras defensas, llantas, rines, espejos o insumos para tu negocio o cafetería? Recibimos cajas grandes y pallets completos.",
          highlights: [
            "Recepción de cajas extragrandes y pallets",
            "Planes comerciales con empresas y socios",
            "Resguardo seguro hasta tu recolección",
          ],
        },
        {
          icon: "shield",
          badge: "Trámites Oficiales",
          title: "SENTRI, Bancos y Correspondencia",
          description:
            "Al ser una dirección física real (sin las siglas PO Box), puedes recibir tarjetas bancarias, documentos del DMV y tu tarjeta SENTRI.",
          highlights: [
            "Formato de dirección física comercial real",
            "Operación regulada ante USPS (Forma 1583)",
            "Control estricto solo a personas registradas",
          ],
        },
        {
          icon: "home",
          badge: "Privacidad en EE.UU.",
          title: "Residentes de San Diego",
          description:
            "Ideal si rentas habitación, te mudas con frecuencia o trabajas entre semana en San Diego y necesitas un lugar fijo para tus cartas.",
          highlights: [
            "Privacidad total para tus estados de cuenta",
            "Tu propia llave física de buzón",
            "Sin contratos complicados (desde 3 meses)",
          ],
        },
      ],
    },
    pricing: {
      eyebrow: "Precios claros y sin letras chiquitas",
      title: "Elige el tamaño y plazo de tu apartado",
      subtitle:
        "Más económico que las franquicias de la zona y con múltiples usuarios incluidos desde el primer día.",
      terms: [
        { id: "3m", label: "3 Meses" },
        { id: "6m", label: "6 Meses", saveTag: "Ahorra" },
        { id: "12m", label: "12 Meses", saveTag: "Mejor precio" },
      ],
      perMonthSuffix: "/mes",
      totalLabel: "pago único del periodo",
      popularBadge: "Más Popular",
      ctaPrefix: "Solicitar",
      plans: [
        {
          id: "small",
          name: "Caja Chica",
          tagline: "Ideal para uso personal, pareja o compras frecuentes.",
          usersSummary: "Personal · Hasta 3 usuarios",
          prices: { "3m": 54, "6m": 84, "12m": 126 },
          features: [
            "Dirección física real en San Diego, CA",
            "Hasta 3 personas autorizadas incluidas",
            "Recepción de cartas y paquetería (USPS, UPS, FedEx, Amazon)",
            "Llave física de buzón incluida",
          ],
          whatsappLabel: "Caja Chica",
        },
        {
          id: "medium",
          name: "Caja Mediana",
          tagline: "Perfecta para familias, socios o pequeños negocios.",
          popular: true,
          usersSummary: "Personal (6 usuarios)",
          commercialNote: "Comercial: 1 compañía + 5 usuarios",
          prices: { "3m": 69, "6m": 114, "12m": 150 },
          features: [
            "Todo lo incluido en Caja Chica",
            "Hasta 6 usuarios personales o 1 empresa + 5 usuarios",
            "Mayor espacio interno para correspondencia",
            "Ideal para vendedores de autopartes y emprendedores",
          ],
          whatsappLabel: "Caja Mediana",
        },
        {
          id: "large",
          name: "Caja Grande",
          tagline: "Máxima capacidad para empresas, equipos y alto volumen.",
          usersSummary: "Personal (10 usuarios)",
          commercialNote: "Comercial: 2 compañías + 8 usuarios",
          prices: { "3m": 87, "6m": 150, "12m": 198 },
          features: [
            "Todo lo incluido en Caja Mediana",
            "Hasta 10 usuarios personales o 2 empresas + 8 usuarios",
            "Excelente para importación constante y pallets",
            "El menor costo por usuario de toda la zona",
          ],
          whatsappLabel: "Caja Grande",
        },
      ],
      setupNote:
        "Apertura de contrato única: $15.00 USD · Renta mínima de 3 meses por adelantado · Cargo por pago tardío (Late Fee): $10.00 USD.",
      extrasTitle: "Servicios Adicionales y Tarifas de Paquetería",
      extrasSubtitle:
        "Transparencia total desde antes de firmar para que sepas exactamente cómo funciona tu buzón.",
      extras: [
        {
          title: "Recepción de paquetería con número de rastreo",
          price: "$1.00 chico · $2.00 grande / día",
          detail:
            "Aplica para paquetes de USPS, UPS, FedEx, DHL, Amazon, OnTrac, etc. El costo varía según tamaño; cotiza pallets directo en mostrador o WhatsApp.",
        },
        {
          title: "Verificación de buzón a distancia",
          price: "$1.00 por revisión",
          detail:
            "Si prefieres que revisemos por teléfono, WhatsApp o correo si ya llegó tu carta o paquete antes de cruzar.",
        },
        {
          title: "Abrir buzón sin llave",
          price: "$1.00",
          detail: "Si olvidas tu llave al venir a recoger tu correspondencia.",
        },
        {
          title: "Entrega a persona no registrada",
          price: "$5.00",
          detail:
            "Cargo adicional excepcional previa autorización. Para evitarlo, da de alta a tus usuarios gratis los primeros 30 días.",
        },
        {
          title: "Duplicado o reposición de llave",
          price: "$5.00 con llave · $10.00 sin llave",
          detail: "En caso de pérdida total de llaves se realiza cambio de chapa.",
        },
        {
          title: "Alta de usuario después de 30 días",
          price: "$10.00 por usuario",
          detail:
            "Durante los primeros 30 días de apertura, registrar a las personas incluidas en tu plan es sin costo adicional.",
        },
      ],
      transparencyBox: {
        title: "Política clara de rastreo y entregas",
        body: "No enviamos notificaciones automáticas cuando llega un paquete: es responsabilidad del inquilino rastrear sus envíos con su número de guía y especificar nuestro horario de oficina a sus vendedores (no nos hacemos responsables por paquetes dejados fuera de horario o fuera del local).",
      },
    },
    digitalMailbox: {
      badge: "Sucursal Oficial Asociada · iPostal1",
      title: "¿Vives lejos o prefieres gestionar tu correo desde tu celular?",
      subtitle:
        "Además de nuestros apartados físicos directos en sucursal, Correo de Otay es ubicación autorizada de Buzón Digital con iPostal1: administra tu correo de San Diego desde cualquier parte del mundo.",
      features: [
        {
          title: "Fotos de tu correo en la app",
          description:
            "Ve desde tu celular o computadora los sobres y paquetes que llegan a tu dirección en Otay Mesa.",
        },
        {
          title: "Escaneo en PDF a distancia",
          description:
            "Solicita que abramos y escaneemos documentos importantes sin tener que cruzar ni viajar.",
        },
        {
          title: "Reenvío o recolección en tienda",
          description:
            "Pide reenvío (mail forwarding) a cualquier dirección, destrucción segura o pasa a recoger en Suite 117.",
        },
      ],
      cta: "Preguntar por Buzón Digital (iPostal1)",
      whatsappMessage:
        "Hola Correo de Otay, me interesa información sobre el servicio de Buzón Digital (iPostal1) en su sucursal de Otay Mesa.",
      note: "¿Recoges frecuentemente en Otay Mesa? Nuestros apartados directos de arriba suelen ser la opción más económica.",
    },
    steps: {
      eyebrow: "Trámite rápido en menos de 10 minutos",
      title: "Cómo abrir tu buzón hoy mismo",
      subtitle:
        "Cumplimos con la normativa federal de USPS para garantizar la seguridad legal de toda tu correspondencia.",
      items: [
        {
          number: "01",
          title: "Escríbenos o visítanos",
          description:
            "Elige tu tamaño de caja (Chica, Mediana o Grande) y plazo (3, 6 o 12 meses). Te atendemos directo en Suite 117 o por WhatsApp.",
        },
        {
          number: "02",
          title: "Presenta 2 identificaciones y firma",
          description:
            "Llenamos tu contrato y la Forma 1583 de USPS en el local. Escaneamos tus 2 identificaciones vigentes en minutos.",
        },
        {
          number: "03",
          title: "Recibe tu llave y dirección real",
          description:
            "Sales el mismo día con tu llave y tu dirección física de San Diego lista para compras, bancos, SENTRI y paquetería.",
        },
      ],
      idsTitle: "Identificaciones oficiales aceptadas (trae 2 vigentes)",
      idsSubtitle:
        "Requisito obligatorio de USPS para cada persona que vaya a recibir correspondencia en el buzón:",
      validIds: [
        "Licencia de Conducir",
        "Pasaporte vigente",
        "Identificación de California (ID)",
        "Visa de Turista",
        "Matrícula Consular",
        "Credencial de Elector (INE / IFE)",
        "Registro de Vehículo",
        "Certificado de Naturalización",
      ],
      additionalUsersNote:
        "¿Compartes caja? Tus usuarios adicionales tienen hasta 30 días para presentarse con sus 2 identificaciones y firmar la Forma 1583 sin costo extra.",
    },
    insurance: {
      eyebrow: "Todo en el mismo lugar · Junto a La Rosa Insurance",
      title: "Seguros de Auto para México y Estados Unidos",
      subtitle:
        "¿Ya vas a recoger tus paquetes o cruzar la frontera? Tramita tu póliza en minutos antes de salir, directo con nosotros.",
      mexicoCard: {
        badge: "Viajes a México",
        title: "Seguro Turista para Viajar a México",
        provider: "Con Amigos Mexican Insurance",
        description:
          "Pólizas flexibles pensadas para que pagues exactamente los días y la zona que vas a visitar — sin pagar de más.",
        bullets: [
          "Desde 24 horas (1 a 30 días exactos) o plazos de 30, 60, 90, 180 y 365 días",
          "Cobertura a tu medida: Franja Fronteriza, Las Bajas (hasta Los Cabos) o Todo México",
          "Tarifa calculada al valor actual real de tu vehículo",
        ],
      },
      usaCard: {
        badge: "Cobertura en EE.UU.",
        title: "Seguro de Auto en Estados Unidos",
        providers: "Progressive · National General (Allstate) · Kemper Auto",
        description:
          "A través de nuestra agencia hermana La Rosa Insurance (Suite 118), te cotizamos opciones competitivas con aseguradoras reconocidas.",
        bullets: [
          "Pólizas semestrales (6 meses) claras y sin sorpresas",
          "Atención bilingüe personalizada en tu idioma",
          "Misma plaza comercial: Suite 117 y Suite 118",
        ],
        linkText: "Visitar La Rosa Insurance",
      },
      quoter: {
        title: "Pre-cotiza tu seguro por WhatsApp en 30 segundos",
        subtitle:
          "Cuéntanos tu viaje o vehículo y te enviamos tu cotización directa sin compromiso.",
        destinationLabel: "¿Dónde necesitas cobertura?",
        destMexico: "Viaje a México",
        destUsa: "Estados Unidos (6 meses)",
        coverageLabel: "Zona que visitarás en México",
        mexicoZones: [
          "Franja Fronteriza (BC, Sonora, etc.)",
          "Las Bajas (hasta La Paz / Los Cabos)",
          "Todo México",
        ],
        durationLabel: "Duración aproximada",
        mexicoDurations: [
          "1 a 3 días (Fin de semana)",
          "4 a 15 días",
          "16 a 30 días",
          "60 a 180 días",
          "Anual (365 días)",
        ],
        usaDurationNote:
          "Las pólizas en EE.UU. se cotizan por periodo de 6 meses con Progressive, National General o Kemper Auto.",
        vehicleLabel: "Año, marca y modelo del auto",
        vehiclePlaceholder: "Ej. 2021 Toyota Tacoma",
        valueLabel: "Valor actual estimado (USD)",
        valuePlaceholder: "Ej. $25,000",
        cta: "Enviar Pre-cotización por WhatsApp",
        disclaimer:
          "Cotización informativa sujeta a licencia del conductor, cobertura elegida y datos del vehículo.",
      },
    },
    faq: {
      eyebrow: "Resolvemos tus dudas",
      title: "Preguntas Frecuentes",
      subtitle:
        "Las respuestas exactas que más nos preguntan antes de abrir un apartado en Correo de Otay.",
      items: [
        {
          q: "¿Mi dirección aparecerá como \"PO Box\"?",
          a: "No. Tu dirección se escribe como una dirección física real: 2455 Otay Center Dr, Suite 117 #[tu número], San Diego, CA 92154. No incluye las siglas PO Box ni PMB, por lo que es aceptada por tiendas en línea, paqueterías privadas (UPS, FedEx, DHL, Amazon) y trámites oficiales.",
        },
        {
          q: "¿Puedo recibir mi tarjeta SENTRI, correo del banco o del DMV?",
          a: "Sí, muchos de nuestros clientes reciben su tarjeta SENTRI, estados de cuenta bancarios y correspondencia del DMV aquí. Lo único que no está permitido es declarar la dirección del buzón como domicilio de residencia habitacional (donde vives).",
        },
        {
          q: "¿Reciben paquetes grandes, autopartes (defensas, llantas, rines) o pallets?",
          a: "Sí. Recibimos paquetes de todos los tamaños, incluyendo autopartes voluminosas y pallets comerciales. Los paquetes con número de rastreo tienen un cargo diario según tamaño ($1 chico / $2 grande) y los pallets se cotizan según volumen.",
        },
        {
          q: "¿Ustedes me avisan por WhatsApp cuando llega mi paquete?",
          a: "No enviamos avisos automáticos; te recomendamos dar seguimiento con tu número de rastreo de Amazon, UPS, FedEx o USPS. Si deseas confirmar antes de cruzar si tu envío ya está en mostrador, podemos revisarlo por WhatsApp o teléfono por solo $1.00 USD.",
        },
        {
          q: "¿Cuántas personas pueden usar el mismo buzón?",
          a: "Depende del tamaño: la Caja Chica incluye hasta 3 usuarios, la Mediana hasta 6 usuarios (o 1 compañía + 5 usuarios) y la Grande hasta 10 usuarios (o 2 compañías + 8 usuarios). Cada usuario debe presentar 2 identificaciones oficiales y firmar la Forma 1583 dentro de los primeros 30 días.",
        },
        {
          q: "¿Qué pasa si una paquetería intenta entregar fuera de horario?",
          a: "Es muy importante indicar nuestro horario de oficina (Lun–Vie 9am–6pm, Sáb 10am–2pm) en tus compras en línea. Por seguridad, no nos hacemos responsables de paquetes dejados fuera de horario o afuera del local.",
        },
      ],
    },
    location: {
      eyebrow: "Visítanos hoy",
      title: "Ubicación estratégica a 3 minutos de la Garita de Otay",
      subtitle:
        "Fácil acceso y estacionamiento en plaza comercial, sin el tráfico pesado de San Ysidro.",
      addressLabel: "Dirección",
      hoursLabel: "Horario de Atención",
      hoursLines: [
        "Lunes a Viernes: 9:00 AM – 6:00 PM",
        "Sábado: 10:00 AM – 2:00 PM",
        "Domingo: Cerrado",
      ],
      phoneLabel: "Teléfono Oficina",
      whatsappLabel: "WhatsApp Directo",
      emailLabel: "Correo Electrónico",
      directionsCta: "Abrir en Google Maps",
      whatsappCta: "Escribir por WhatsApp",
      photoCaption: "Mostrador y apartados postales · Suite 117, Otay Mesa",
    },
    footer: {
      tagline:
        "Tu dirección física en San Diego desde 2015. Recepción segura de paquetería, autopartes, pallets y seguros de auto fronterizos.",
      quickLinks: "Navegación",
      contactTitle: "Contacto",
      legalNote:
        "Agente Comercial Receptor de Correo (CMRA) autorizado conforme a requisitos USPS Forma 1583. Todos los precios en dólares estadounidenses (USD) sujetos a confirmación en sucursal.",
      rights: "Todos los derechos reservados.",
      sisterSite: "Agencia hermana de seguros:",
    },
    floatingWa: {
      label: "WhatsApp",
      message: "Hola Correo de Otay, quiero información sobre sus apartados postales.",
    },
  },
  en: {
    topBar: {
      location: "3 min from Otay Mesa Port of Entry · 2455 Otay Center Dr, Ste 117",
      hours: "Mon–Fri 9am–6pm · Sat 10am–2pm",
    },
    nav: {
      services: "Services",
      pricing: "Pricing",
      requirements: "Requirements",
      insurance: "Insurance",
      faq: "FAQ",
      location: "Location",
      cta: "WhatsApp",
    },
    hero: {
      badge: "Serving Otay Mesa Since 2015 · Bilingual Staff (EN / ES)",
      titleStart: "Your Real ",
      titleHighlight: "San Diego",
      titleEnd: " Street Address, 3 Minutes from the Otay Border",
      subtitle:
        "Receive Amazon, eBay, UPS, FedEx, auto parts, pallets, and important mail—without \"PO Box\" on your address. Plans starting at $10.50/mo with up to 10 users per box.",
      primaryCta: "Reserve My Mailbox on WhatsApp",
      secondaryCta: "View Pricing & Box Sizes",
      whatsappDefaultMsg:
        "Hi Correo de Otay, I would like information about opening a private mailbox.",
      trustStats: [
        { value: "$10.50", label: "starting / mo (annual plan)" },
        { value: "Up to 10", label: "users per mailbox" },
        { value: "3 min", label: "from Otay Mesa border" },
      ],
      addressCard: {
        eyebrow: "What your real U.S. street address looks like",
        sampleName: "Your Name or Business",
        sampleBox: "#204",
        pills: [
          "No \"PO Box\" or \"PMB\" label",
          "Accepted by Amazon, UPS, FedEx & DHL",
          "Works for SENTRI, Banks & DMV mail",
        ],
        footnote:
          "Commercial mail receiving street address for mail & packages. Not valid as a residential proof of living address.",
      },
      carriersLabel: "We accept tracked deliveries from all major carriers and online stores:",
    },
    audiences: {
      eyebrow: "Built for Cross-Border & Local Life",
      title: "One secure address for online shopping, business freight, and privacy",
      subtitle:
        "Trusted by Tijuana shoppers and businesses (60%) as well as South San Diego residents (40%) who want reliable, bilingual service.",
      items: [
        {
          icon: "shopping",
          badge: "Online Shopping",
          title: "Cross-Border Online Shoppers",
          description:
            "Order from Amazon, eBay, Shein, Temu, and any U.S. store without porch piracy or relying on friends' addresses.",
          highlights: [
            "Share one box with family or coworkers",
            "Easy pickup 3 min past Otay Mesa crossing",
            "Friendly, bilingual counter service",
          ],
        },
        {
          icon: "truck",
          badge: "Oversized & Freight",
          title: "Auto Parts, Pallets & Businesses",
          description:
            "Importing bumpers, wheels, tires, mirrors, or café/business supplies? We handle large parcels and commercial pallets.",
          highlights: [
            "Oversized boxes and pallet receiving",
            "Commercial tiers for companies & partners",
            "Safe storage until you pick up",
          ],
        },
        {
          icon: "shield",
          badge: "Official Mail",
          title: "SENTRI, Banking & DMV Mail",
          description:
            "Because it formats as a real street address (no \"PO Box\"), clients smoothly receive bank cards, DMV letters, and SENTRI cards.",
          highlights: [
            "Real commercial street address format",
            "USPS Form 1583 compliant operation",
            "Released only to registered box holders",
          ],
        },
        {
          icon: "home",
          badge: "U.S. Privacy",
          title: "San Diego Residents & Commuters",
          description:
            "Ideal if you rent a room, move often, or split your week across the border and want a permanent, private mailing address.",
          highlights: [
            "Keep your financial statements private",
            "Your own physical mailbox key",
            "Simple 3, 6, or 12-month terms",
          ],
        },
      ],
    },
    pricing: {
      eyebrow: "Transparent Rates · No Hidden Surprises",
      title: "Choose your mailbox size and term",
      subtitle:
        "Far more affordable than national franchise stores nearby—with multiple authorized users included.",
      terms: [
        { id: "3m", label: "3 Months" },
        { id: "6m", label: "6 Months", saveTag: "Save" },
        { id: "12m", label: "12 Months", saveTag: "Best Value" },
      ],
      perMonthSuffix: "/mo",
      totalLabel: "total for selected term",
      popularBadge: "Most Popular",
      ctaPrefix: "Request",
      plans: [
        {
          id: "small",
          name: "Small Box",
          tagline: "Ideal for personal use, couples, or regular online orders.",
          usersSummary: "Personal · Up to 3 users",
          prices: { "3m": 54, "6m": 84, "12m": 126 },
          features: [
            "Real San Diego, CA street address",
            "Up to 3 authorized individuals included",
            "Mail & tracked parcel receiving (USPS, UPS, FedEx, Amazon)",
            "Physical mailbox key included",
          ],
          whatsappLabel: "Small Box",
        },
        {
          id: "medium",
          name: "Medium Box",
          tagline: "Best choice for families, business partners, or small shops.",
          popular: true,
          usersSummary: "Personal (6 users)",
          commercialNote: "Commercial: 1 company + 5 users",
          prices: { "3m": 69, "6m": 114, "12m": 150 },
          features: [
            "Everything included in Small Box",
            "Up to 6 personal users or 1 company + 5 users",
            "Extra interior mailbox space for higher mail volume",
            "Great for auto parts buyers & entrepreneurs",
          ],
          whatsappLabel: "Medium Box",
        },
        {
          id: "large",
          name: "Large Box",
          tagline: "Maximum capacity for companies, teams, and frequent shipments.",
          usersSummary: "Personal (10 users)",
          commercialNote: "Commercial: 2 companies + 8 users",
          prices: { "3m": 87, "6m": 150, "12m": 198 },
          features: [
            "Everything included in Medium Box",
            "Up to 10 personal users or 2 companies + 8 users",
            "Built for high-volume shipping and pallet receiving",
            "Lowest cost per user in Otay Mesa",
          ],
          whatsappLabel: "Large Box",
        },
      ],
      setupNote:
        "One-time setup fee: $15.00 USD · 3-month minimum prepaid rental · Late renewal fee: $10.00 USD.",
      extrasTitle: "Additional Services & Package Handling Rates",
      extrasSubtitle:
        "Everything clearly stated upfront so you always know how your mailbox works.",
      extras: [
        {
          title: "Tracked package receiving",
          price: "$1.00 small · $2.00 large / day",
          detail:
            "Applies to tracked parcels from USPS, UPS, FedEx, DHL, Amazon, OnTrac, etc. Price may vary by size; ask for pallet rates.",
        },
        {
          title: "Remote mail/package check",
          price: "$1.00 per check",
          detail:
            "Want us to verify by phone, WhatsApp, or email whether your letter or parcel has arrived before you drive over?",
        },
        {
          title: "Keyless mailbox access",
          price: "$1.00",
          detail: "If you forget your key when coming in to check your mailbox.",
        },
        {
          title: "Pickup by unregistered person",
          price: "$5.00",
          detail:
            "Exception fee for unregistered pickups. Register your included users free within your first 30 days.",
        },
        {
          title: "Key duplication or replacement",
          price: "$5.00 with key · $10.00 without key",
          detail: "Lock replacement applies in the event of total key loss.",
        },
        {
          title: "Adding users after 30 days",
          price: "$10.00 per user",
          detail:
            "Adding your plan's included users is free during the first 30 days of your contract.",
        },
      ],
      transparencyBox: {
        title: "Clear tracking & delivery policy",
        body: "We do not send automatic arrival notifications—renters are responsible for tracking their own shipments and listing our business hours with sellers/carriers. We are not responsible for packages left outside business hours or outside the office.",
      },
    },
    digitalMailbox: {
      badge: "Official Partner Location · iPostal1",
      title: "Live far away or prefer managing your mail from your phone?",
      subtitle:
        "In addition to our direct in-store mailboxes, Correo de Otay is an authorized iPostal1 Digital Mailbox location—view and manage your San Diego mail from anywhere in the world.",
      features: [
        {
          title: "Envelope & package photos in-app",
          description:
            "See incoming mail and parcels arriving at your Otay Mesa street address right from your phone.",
        },
        {
          title: "Remote PDF document scanning",
          description:
            "Request mail opening and secure PDF scanning without having to cross the border or drive in.",
        },
        {
          title: "Forwarding, shredding, or local pickup",
          description:
            "Forward packages anywhere, shred junk mail securely, or pick up locally at Suite 117.",
        },
      ],
      cta: "Ask About Digital Mailbox (iPostal1)",
      whatsappMessage:
        "Hi Correo de Otay, I would like information about your iPostal1 Digital Mailbox service at your Otay Mesa location.",
      note: "Picking up regularly in Otay Mesa? Our direct in-store mailbox plans above are usually the best value.",
    },
    steps: {
      eyebrow: "Open in under 10 minutes",
      title: "How to get your mailbox today",
      subtitle:
        "Fully compliant with federal USPS regulations so your mail and deliveries stay protected.",
      items: [
        {
          number: "01",
          title: "Message us or walk in",
          description:
            "Pick your box size (Small, Medium, or Large) and rental term (3, 6, or 12 months). Reach us on WhatsApp or visit Suite 117.",
        },
        {
          number: "02",
          title: "Bring 2 valid IDs & sign Form 1583",
          description:
            "We complete your rental agreement and USPS Form 1583 right at the counter in just a few minutes.",
        },
        {
          number: "03",
          title: "Start receiving mail immediately",
          description:
            "Walk out with your physical key and your real San Diego street address ready for online orders and official mail.",
        },
      ],
      idsTitle: "Accepted Official IDs (bring 2 valid forms)",
      idsSubtitle:
        "Required by USPS for every individual authorized to receive mail at your box:",
      validIds: [
        "Driver's License",
        "Valid Passport",
        "California State ID",
        "Tourist Visa (BCC)",
        "Consular ID (Matrícula Consular)",
        "Mexican Voter ID (INE / IFE)",
        "Vehicle Registration",
        "Certificate of Naturalization",
      ],
      additionalUsersNote:
        "Sharing a box? Additional users have up to 30 days to visit with their 2 valid IDs and sign USPS Form 1583 at no extra fee.",
    },
    insurance: {
      eyebrow: "One-Stop Convenience · Next to La Rosa Insurance",
      title: "Auto Insurance for Mexico & the U.S.",
      subtitle:
        "Picking up packages before crossing the border? Get covered in minutes right at our plaza.",
      mexicoCard: {
        badge: "Mexico Travel",
        title: "Mexican Tourist Auto Insurance",
        provider: "Powered by Amigos Mexican Insurance",
        description:
          "Tailored coverage so you only pay for the exact days and region you plan to visit—never overpaying.",
        bullets: [
          "From 24 hours (1 to 30 exact days) up to 60, 90, 180, or 365-day policies",
          "Choose your region: Border Zone, Baja California (to Los Cabos), or All of Mexico",
          "Rated on your vehicle's current estimated market value",
        ],
      },
      usaCard: {
        badge: "U.S. Coverage",
        title: "United States Auto Insurance",
        providers: "Progressive · National General (Allstate) · Kemper Auto",
        description:
          "Through our sister agency La Rosa Insurance (Suite 118), compare competitive 6-month policies from trusted carriers.",
        bullets: [
          "Clear 6-month policy terms with major national insurers",
          "Bilingual guidance in English and Spanish",
          "Right next door: Suite 117 & Suite 118",
        ],
        linkText: "Visit La Rosa Insurance",
      },
      quoter: {
        title: "Quick WhatsApp Insurance Pre-Quote",
        subtitle:
          "Share your trip or vehicle details and get a fast, no-obligation quote directly on WhatsApp.",
        destinationLabel: "Where do you need coverage?",
        destMexico: "Driving to Mexico",
        destUsa: "United States (6 months)",
        coverageLabel: "Mexico coverage area",
        mexicoZones: [
          "Border Zone (Baja, Sonora, etc.)",
          "Baja Peninsula (to La Paz / Los Cabos)",
          "All of Mexico",
        ],
        durationLabel: "Trip duration",
        mexicoDurations: [
          "1–3 days (Weekend)",
          "4–15 days",
          "16–30 days",
          "60–180 days",
          "Annual (365 days)",
        ],
        usaDurationNote:
          "U.S. auto policies are quoted in 6-month terms through Progressive, National General, or Kemper Auto.",
        vehicleLabel: "Vehicle year, make & model",
        vehiclePlaceholder: "e.g., 2021 Toyota Tacoma",
        valueLabel: "Estimated current value (USD)",
        valuePlaceholder: "e.g., $25,000",
        cta: "Send Pre-Quote via WhatsApp",
        disclaimer:
          "Informational estimate subject to driver's license, selected coverage, and vehicle verification.",
      },
    },
    faq: {
      eyebrow: "Clear Answers",
      title: "Frequently Asked Questions",
      subtitle:
        "Everything new renters ask before opening a private mailbox at Correo de Otay.",
      items: [
        {
          q: "Will my address show up as a \"PO Box\"?",
          a: "No. Your address is formatted as a real street address: 2455 Otay Center Dr, Suite 117 #[your box], San Diego, CA 92154. It never says \"PO Box\" or \"PMB\", so online stores, private couriers (UPS, FedEx, DHL, Amazon), and institutions accept it smoothly.",
        },
        {
          q: "Can I receive my SENTRI card, bank mail, or DMV letters here?",
          a: "Yes—many clients receive SENTRI cards, bank statements, and DMV mail here. The only restricted use is claiming the mailbox as a residential living address.",
        },
        {
          q: "Do you accept large boxes, auto parts (bumpers, tires, wheels), or pallets?",
          a: "Yes! We regularly receive oversized auto parts, business supplies, and pallets. Tracked packages carry a small daily receiving fee ($1 small / $2 large), and pallets are priced by size.",
        },
        {
          q: "Do you notify me by WhatsApp when a package arrives?",
          a: "We do not send automatic notifications—renters track deliveries directly with their carrier tracking number. If you want us to verify by WhatsApp or phone before driving over, we offer mailbox checks for $1.00 USD.",
        },
        {
          q: "How many people can share one mailbox?",
          a: "Small boxes allow up to 3 users, Medium boxes allow up to 6 personal users (or 1 company + 5 users), and Large boxes allow up to 10 personal users (or 2 companies + 8 users). Each user must provide 2 valid IDs and sign USPS Form 1583 within 30 days.",
        },
        {
          q: "What happens if a courier delivers after business hours?",
          a: "Please list our office hours (Mon–Fri 9am–6pm, Sat 10am–2pm) in your delivery instructions. For security reasons, we cannot be responsible for packages left outside office hours or outside the suite.",
        },
      ],
    },
    location: {
      eyebrow: "Visit Us Today",
      title: "Conveniently located 3 minutes from the Otay Mesa Port of Entry",
      subtitle:
        "Easy plaza access and parking—without the heavy San Ysidro border congestion.",
      addressLabel: "Address",
      hoursLabel: "Business Hours",
      hoursLines: [
        "Monday – Friday: 9:00 AM – 6:00 PM",
        "Saturday: 10:00 AM – 2:00 PM",
        "Sunday: Closed",
      ],
      phoneLabel: "Office Phone",
      whatsappLabel: "Direct WhatsApp",
      emailLabel: "Email",
      directionsCta: "Open in Google Maps",
      whatsappCta: "Chat on WhatsApp",
      photoCaption: "Front counter & private mailboxes · Suite 117, Otay Mesa",
    },
    footer: {
      tagline:
        "Your real San Diego street address since 2015. Secure package receiving, auto parts, pallets, and cross-border auto insurance.",
      quickLinks: "Quick Links",
      contactTitle: "Contact",
      legalNote:
        "Authorized Commercial Mail Receiving Agency (CMRA) operating under USPS Form 1583 guidelines. All rates in USD and subject to confirmation in-store.",
      rights: "All rights reserved.",
      sisterSite: "Sister insurance agency:",
    },
    floatingWa: {
      label: "WhatsApp",
      message: "Hi Correo de Otay, I would like information about your mailbox rentals.",
    },
  },
};
