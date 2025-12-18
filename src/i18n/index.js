import { createI18n } from 'vue-i18n'

const messages = {
  it: {
    seo: {
      home: {
        title: 'Magnolia Apartment – Appartamento a Pistoia',
        description:
          'Magnolia Apartment è un appartamento elegante e confortevole nel cuore di Pistoia, ideale per soggiorni brevi e lunghi.',
      },
      gallery: {
        title: 'Galleria – Magnolia Apartment',
        description:
          'Scopri le foto di Magnolia Apartment e degli spazi a disposizione durante il tuo soggiorno a Pistoia.',
      },
      info: {
        title: 'Informazioni - Magnolia Apartment',
        description:
          'Magnolia Apartment è un appartamento elegante e confortevole nel cuore di Pistoia, ideale per soggiorni brevi e lunghi.',
      },
      location: {
        title: 'Dove Siamo - Magnolia Apartment',
        description:
          'Magnolia Apartment è un appartamento elegante e confortevole nel cuore di Pistoia, ideale per soggiorni brevi e lunghi.',
      },
      book: {
        title: 'Prenota - Magnolia Apartment',
        description:
          'Magnolia Apartment è un appartamento elegante e confortevole nel cuore di Pistoia, ideale per soggiorni brevi e lunghi.',
      },
    },
    nav: {
      home: 'Home',
      gallery: 'Foto',
      info: 'Informazioni',
      location: 'Dove siamo',
      book: 'Prenota',
    },

    home: {
      title: 'Magnolia Apartment',
      subtitle:
        'Appartamento elegante e luminoso, ideale per vivere Pistoia con calma e comfort.',
      cta: 'Prenota su Airbnb',
      features: {
        location: {
          title: 'Posizione centrale',
          text: 'A pochi minuti dai principali monumenti e dalle zone più vivaci della città.',
        },
        comfort: {
          title: 'Comfort moderno',
          text: 'Spazi curati, Wi-Fi veloce, aria condizionata e tutto il necessario per il tuo soggiorno.',
        },
        welcome: {
          title: 'Accoglienza',
          text: 'Check-in semplice e assistenza disponibile durante tutta la permanenza.',
        },
      },
    },

    info: {
      title: 'Informazioni sull’appartamento',
      intro:
        'Magnolia Apartment è pensata per offrire un soggiorno rilassante, funzionale e senza pensieri.',
      checkin: 'Check-in flessibile',
      checkout: 'Check-out semplice',
      rules: 'Regole della casa chiare e trasparenti',
    },

    gallery: {
      title: 'Galleria',
      text:
        'Scopri le foto di Magnolia Apartment e degli spazi a disposizione durante il tuo soggiorno a Pistoia.',
    },

    location: {
      title: 'Dove siamo',
      text:
        'L’appartamento si trova in una zona tranquilla e ben collegata, perfetta per visitare Pistoia a piedi o con i mezzi pubblici.',
    },
  },

  en: {
    seo: {
      home: {
        title: 'Magnolia Apartment – Apartment in Pistoia',
        description:
          'Magnolia Apartment is a bright and elegant apartment in the heart of Pistoia, perfect for short and long stays.',
      },
      gallery: {
        title: 'Gallery  – Magnolia Apartment',
        description:
          'Scopri le foto di Magnolia Apartment e degli spazi a disposizione durante il tuo soggiorno a Pistoia.',
      },
      info: {
        title: 'Info - Magnolia Apartment',
        description:
          'Magnolia Apartment is a bright and elegant apartment in the heart of Pistoia, perfect for short and long stays.',
      },
      location: {
        title: 'Location - Magnolia Apartment',
        description:
          'Magnolia Apartment is a bright and elegant apartment in the heart of Pistoia, perfect for short and long stays.',
      },
      book: {
        title: 'Book - Magnolia Apartment',
        description:
          'Magnolia Apartment is a bright and elegant apartment in the heart of Pistoia, perfect for short and long stays.',
      },
    },
    nav: {
      home: 'Home',
      gallery: 'Gallery',
      info: 'Information',
      location: 'Location',
      book: 'Book',
    },

    home: {
      title: 'Magnolia Apartment',
      subtitle:
        'Bright and elegant apartment, perfect for enjoying Florence with comfort and ease.',
      cta: 'Book on Airbnb',
      features: {
        location: {
          title: 'Central location',
          text: 'Just minutes away from Florence’s main attractions and lively areas.',
        },
        comfort: {
          title: 'Modern comfort',
          text: 'Carefully designed spaces, fast Wi-Fi, air conditioning, and all essentials.',
        },
        welcome: {
          title: 'Warm welcome',
          text: 'Easy check-in and support available throughout your stay.',
        },
      },
    },

    info: {
      title: 'Apartment information',
      intro:
        'Magnolia Apartment is designed to offer a comfortable, relaxing, and worry-free stay.',
      checkin: 'Flexible check-in',
      checkout: 'Easy check-out',
      rules: 'Clear and transparent house rules',
    },

    gallery: {
      title: 'Gallery',
      text:
        'Discover photos of Magnolia Apartment and the spaces available during your stay in Pistoia.',
    },
    location: {
      title: 'Where we are',
      text:
        'The apartment is located in a quiet, well-connected area, ideal for exploring Florence on foot or by public transport.',
    },
  },
}

export default createI18n({
  legacy: false,
  locale: 'it',
  fallbackLocale: 'it',
  messages,
})
