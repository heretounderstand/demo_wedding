/* =====================================================================
   Mariage Armelle & Leonel — DONNÉES DU SITE
   ---------------------------------------------------------------------
   Tout le contenu modifiable est ici : textes, programme, lieux,
   dress code, FAQ, histoire, photos, contacts, envoi des RSVP.
   ===================================================================== */

window.MARIAGE = {
  couple: {
    marie: "Leonel",
    mariee: "Armelle",
    initiales: "A&L",
    // Ordre d'affichage des prénoms partout sur le site
    affiche: "Armelle & Leonel",
  },

  theme: "Amour & Sincérité",

  // Date et heure de la première cérémonie (heure du Cameroun, GMT+1)
  compteARebours: "2027-02-27T10:00:00+01:00",
  datesTexte: "27 février 2027",

  // Date limite de confirmation. Laissez vide pour afficher « dès que possible ».
  rsvpDateLimite: "",          // ex. "2027-02-13T23:59:59+01:00"
  rsvpDateLimiteTexte: "",     // ex. "13 février 2027"

  /* -------------------------------------------------------------------
     TEXTE DE L'INVITATION
     ------------------------------------------------------------------- */
  invitation: [
    "C'est avec une immense joie et beaucoup d'amour que nous vous invitons à partager avec nous l'un des plus beaux jours de notre vie.",
    "Votre présence à nos côtés rendra cette journée encore plus belle.",
    "Ensemble, célébrons l'amour, l'union et le début d'une nouvelle aventure.",
  ],
  devise: "Armelle & Leonel – Amour et sincérité.",

  /* -------------------------------------------------------------------
     CONTACTS — À COMPLÉTER
     Numéro WhatsApp au format international, sans espaces ni « + ».
     Ex. : "2376XXXXXXXX". Tant qu'il est vide, WhatsApp demandera à
     l'invité de choisir lui-même le destinataire.
     ------------------------------------------------------------------- */
  contact: {
    whatsapp: "",
    whatsappAffiche: "",
  },

  /* -------------------------------------------------------------------
     ENVOI DES CONFIRMATIONS (RSVP)
     Vide : la réponse s'ouvre dans WhatsApp, déjà rédigée.
     ------------------------------------------------------------------- */
  rsvp: {
    endpoint: "",
  },

  // Musique d'ambiance : « Clair de lune » de Claude Debussy
  // (domaine public, Wikimedia Commons). Démarre à l'ouverture de l'enveloppe.
  musique: "assets/audio/clair-de-lune-debussy.mp3",

  /* -------------------------------------------------------------------
     LIEUX
     `lienMaps` : lien du bouton « Ouvrir dans Google Maps ».
     `rechercheCarte` : ce que la carte intégrée recherche.
     Remplacez par les liens exacts (bouton « Partager » de Google Maps)
     si vous les avez.
     ------------------------------------------------------------------- */
  lieux: [
    {
      id: "mairie",
      titre: "Cérémonie civile",
      nom: "Mairie de New Bell",
      adresse: "Mairie de Douala 2e, avenue de l'Indépendance, New Bell — Douala",
      lienMaps: "https://www.google.com/maps/search/?api=1&query=Mairie%20de%20Douala%202e%20New%20Bell",
      rechercheCarte: "Mairie de Douala 2e, New Bell, Douala, Cameroun",
      noteCarte: "",
    },
    {
      id: "reception",
      titre: "Réception",
      nom: "Salle des fêtes ENEO",
      adresse: "Ndokoti — Douala",
      lienMaps: "https://www.google.com/maps/search/?api=1&query=Salle%20de%20f%C3%AAtes%20ENEO%20Ndokoti%20Douala",
      rechercheCarte: "Salle des fêtes ENEO Ndokoti, Douala, Cameroun",
      noteCarte: "",
    },
  ],

  /* -------------------------------------------------------------------
     PROGRAMME
     `lieu` renvoie à l'`id` d'un des lieux ci-dessus.
     `duree` (minutes) sert seulement pour l'ajout à l'agenda.
     ------------------------------------------------------------------- */
  programme: [
    {
      id: "civil",
      jour: "Samedi 27 février 2027",
      date: "2027-02-27",
      heure: "10:00",
      precision: "Précises",
      duree: 120,
      lieu: "mairie",
      icone: "ic-rings",
      titre: "Cérémonie civile",
      description:
        "Célébration officielle de notre union devant l'officier d'état civil, entourés de nos témoins et de nos familles.",
    },
    {
      id: "reception",
      jour: "Samedi 27 février 2027",
      date: "2027-02-27",
      heure: "19:00",
      precision: "Précises",
      duree: 360,
      lieu: "reception",
      icone: "ic-glasses",
      titre: "Grande réception",
      description:
        "Dîner, musique et danse : venez célébrer l'amour avec nous tout au long de la soirée.",
    },
  ],

  // Message mis en avant sous le programme
  programmeNote:
    "Important : la réception débutera à 19h précises. Nous insistons particulièrement sur le respect de l'heure afin que tous les invités soient présents à temps et puissent profiter pleinement de la célébration. Merci de prendre vos dispositions pour arriver avant 19h.",

  /* -------------------------------------------------------------------
     DRESS CODE
     ------------------------------------------------------------------- */
  dressCode: {
    titre: "Blanc, Or & Vert forêt",
    intro:
      "Pour célébrer ce jour avec élégance, nous vous invitons à porter les couleurs de notre mariage.",
    couleurs: [
      { nom: "Blanc", hex: "#FFFFFF" },
      { nom: "Or", hex: "#C9A24A" },
      { nom: "Vert forêt", hex: "#1F4A33" },
    ],
    conseils: [
      "Une tenue en blanc, en or ou en vert forêt, ou une association des trois.",
      "Les accessoires dorés sont les bienvenus pour sublimer votre tenue.",
      "Chic et élégant : la soirée est une grande réception.",
    ],
  },

  /* -------------------------------------------------------------------
     FOIRE AUX QUESTIONS
     ------------------------------------------------------------------- */
  faq: [
    {
      q: "Je viens accompagné(e) : quelle option choisir ?",
      r: "Choisissez l'option « Deux places » dans le formulaire de confirmation. Si vous venez seul(e), choisissez « Une place ».",
    },
    {
      q: "À quelle heure dois-je arriver ?",
      r: "La cérémonie civile débute à 10h précises à la mairie de New Bell, et la réception à 19h précises à la salle des fêtes ENEO de Ndokoti. Merci d'arriver avant 19h pour la réception.",
    },
    {
      q: "Quelles couleurs porter ?",
      r: "Le dress code est blanc, or et vert forêt. Vous pouvez porter l'une de ces couleurs ou les associer.",
    },
    {
      q: "Comment trouver les lieux ?",
      r: "Dans la rubrique « Les Lieux », chaque adresse a sa carte et un bouton « Ouvrir dans Google Maps » pour vous y guider.",
    },
    {
      q: "Dois-je imprimer mon invitation ?",
      r: "Non, votre invitation est 100 % numérique : gardez simplement ce lien sur votre téléphone.",
    },
    {
      q: "Comment partager mes photos de la journée ?",
      r: "Rendez-vous dans la rubrique « Album photo » de ce site : un lien vous permettra d'y déposer vos plus beaux clichés.",
    },
  ],

  /* -------------------------------------------------------------------
     LOVE STORY (texte provisoire, à personnaliser)
     ------------------------------------------------------------------- */
  citation: "Amour et sincérité.",
  histoire: [
    "Notre histoire a commencé simplement, par une rencontre qui ne devait rien au hasard. Très vite, les conversations se sont prolongées et les rires sont devenus une habitude.",
    "Au fil du temps, nous avons appris à nous connaître, à nous comprendre et à nous soutenir, dans les beaux jours comme dans les moments plus difficiles.",
    "C'est dans la sincérité de chaque instant partagé que notre amour a grandi, jusqu'à devenir une évidence.",
    "Aujourd'hui, nous choisissons de nous dire oui pour la vie. Et nous serions heureux que vous soyez à nos côtés pour ce nouveau chapitre.",
  ],

  /* -------------------------------------------------------------------
     PHOTOS
     - `collage` : 3 photos pour les polaroïds de l'invitation
     - `couverture` : photo d'en-tête de la page « Les Détails »
     - `enveloppe` : photo qui sort de l'enveloppe de la Love Story
     - `galerie` : photos de la Love Story ({ src, titre, legende })
     ⚠ PROVISOIRE : photos libres de droits (Unsplash, via picsum.photos)
     en attendant celles du couple. Un "" dans `collage` garde
     l'illustration (le 2e polaroïd affiche ainsi la carte « Thème »).
     ------------------------------------------------------------------- */
  photos: {
    collage: [
      "assets/images/photos/couple-banc.jpg",
      "",
      "assets/images/photos/fleurs-portrait.jpg",
    ],
    couverture: "assets/images/photos/couverture.jpg",
    enveloppe: "assets/images/photos/enveloppe.jpg",
    galerie: [
      { src: "assets/images/photos/cafe.jpg", titre: "Les débuts", legende: "Les premières conversations, qui ne voulaient jamais finir." },
      { src: "assets/images/photos/guirlandes.jpg", titre: "Nos soirées", legende: "Les balades, les fous rires et les souvenirs partagés." },
      { src: "assets/images/photos/couverture.jpg", titre: "Ensemble", legende: "Chaque jour un peu plus proches, un peu plus sûrs." },
      { src: "assets/images/photos/couple-banc.jpg", titre: "Pour la vie", legende: "Et un jour, nous avons su que c'était pour toujours." },
    ],
  },

  // Lien de partage des photos des invités (dossier Google Drive en
  // « Tous les utilisateurs disposant du lien peuvent modifier »).
  lienPhotos: "",
};
