import { LanguageCode } from '../types';

export const TRANSLATIONS: Record<
  LanguageCode,
  {
    nav: {
      home: string;
      menu: string;
      reservations: string;
      offers: string;
      about: string;
      contact: string;
      tracking: string;
      profile: string;
      admin: string;
    };
    hero: {
      headline: string;
      subtitle: string;
      exploreMenu: string;
      reserveTable: string;
    };
    sections: {
      featured: string;
      story: string;
      categories: string;
      offers: string;
      reviews: string;
      newsletter: string;
    };
    actions: {
      addToCart: string;
      viewDetails: string;
      ourStory: string;
      subscribe: string;
      checkout: string;
    };
  }
> = {
  en: {
    nav: {
      home: 'Home',
      menu: 'Menu',
      reservations: 'Reservations',
      offers: 'Offers',
      about: 'About',
      contact: 'Contact',
      tracking: 'Track Order',
      profile: 'Account',
      admin: 'Admin',
    },
    hero: {
      headline: 'Good Food. Great Moments.',
      subtitle:
        'Seasonal wood-fired plates, fermented sourdough crusts, and coastal harvests crafted daily in our open hearth kitchen.',
      exploreMenu: 'Explore Menu',
      reserveTable: 'Reserve a Table',
    },
    sections: {
      featured: 'Signature Plates',
      story: 'Crafted Around the Hearth',
      categories: 'Browse by Course',
      offers: 'Seasonal Tables & Offers',
      reviews: 'Guest Notes',
      newsletter: 'Seasonal Dispatch',
    },
    actions: {
      addToCart: 'Add to Cart',
      viewDetails: 'View Details',
      ourStory: 'Our Story',
      subscribe: 'Subscribe',
      checkout: 'Proceed to Checkout',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      menu: 'Menú',
      reservations: 'Reservas',
      offers: 'Ofertas',
      about: 'Nosotros',
      contact: 'Contacto',
      tracking: 'Seguimiento',
      profile: 'Cuenta',
      admin: 'Admin',
    },
    hero: {
      headline: 'Buena Comida. Grandes Momentos.',
      subtitle:
        'Platos de temporada a la leña, masas madre fermentadas y cocina honesta elaborada cada día en nuestra cocina abierta.',
      exploreMenu: 'Explorar Menú',
      reserveTable: 'Reservar Mesa',
    },
    sections: {
      featured: 'Platos de Autor',
      story: 'Artesanía junto al Fuego',
      categories: 'Explorar Categorías',
      offers: 'Ofertas de Temporada',
      reviews: 'Opiniones',
      newsletter: 'Boletín de Temporada',
    },
    actions: {
      addToCart: 'Añadir',
      viewDetails: 'Ver Detalles',
      ourStory: 'Nuestra Historia',
      subscribe: 'Suscribirse',
      checkout: 'Finalizar Pedido',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      menu: 'Carte',
      reservations: 'Réserver',
      offers: 'Offres',
      about: 'À Propos',
      contact: 'Contact',
      tracking: 'Suivi',
      profile: 'Compte',
      admin: 'Admin',
    },
    hero: {
      headline: 'Bonne Cuisine. Grands Moments.',
      subtitle:
        'Assiettes saisonnières au feu de bois, pâtes au levain naturel et cuisine sincère préparée chaque jour dans notre cuisine ouverte.',
      exploreMenu: 'Voir la Carte',
      reserveTable: 'Réserver une Table',
    },
    sections: {
      featured: 'Plats Signatures',
      story: 'Autour du Foyer',
      categories: 'Par Catégorie',
      offers: 'Offres de Saison',
      reviews: 'Avis Clients',
      newsletter: 'Lettre Saisonnière',
    },
    actions: {
      addToCart: 'Ajouter',
      viewDetails: 'Voir Détails',
      ourStory: 'Notre Histoire',
      subscribe: "S'abonner",
      checkout: 'Passer Commande',
    },
  },
};
