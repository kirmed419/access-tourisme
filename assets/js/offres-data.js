/* ==========================================================================
   ACCESS TOURISME — CATALOGUE DES OFFRES (VOYAGES)
   ========================================================================== */

const OFFRES = [

  /* ----------------------------- TUNISIE ----------------------------- */
  {
    id: 'tunisie-sousse-novembre-2026',
    destination: 'Tunisie — Sousse & Hammamet (Par Bus)',
    pays: 'Tunisie',
    categorie: 'International',
    image: 'assets/img/destinations/tunisie.jpg',
    duree: '7 jours / 5 nuits',
    depart: '4 départs en novembre / décembre 2026 — Départs d’Alger et Sétif',
    prix: 26000,
    pricing: [
      { label: 'Sol Palmeras 3★ (Demi-pension)', prix: 26000 },
      { label: 'Tree House Resort 3★ (Demi-pension)', prix: 29000 },
      { label: 'Soviva Resort 3★ (Demi-pension)', prix: 30000 },
      { label: 'Hôtel Marabout 3★ (Piscine couverte)', prix: 33000 },
      { label: 'Hannibal Palace 4★ (Piscine couverte)', prix: 34000 },
      { label: 'Hôtel Kanta Resort 4★ (Piscine couverte)', prix: 36000 },
      { label: 'Golf Résidence 4★ (Piscine couverte)', prix: 38000 }
    ],
    departures: [
      { date: 'Départ 01 : Du 06 au 12 novembre 2026', duree: '7 jours / 5 nuits', statut: 'Disponible', prix: 26000 },
      { date: 'Départ 02 : Du 13 au 19 novembre 2026', duree: '7 jours / 5 nuits', statut: 'Disponible', prix: 26000 },
      { date: 'Départ 03 : Du 20 au 26 novembre 2026', duree: '7 jours / 5 nuits', statut: 'Disponible', prix: 26000 },
      { date: 'Départ 04 : Du 27 novembre au 03 décembre 2026', duree: '7 jours / 5 nuits', statut: 'Disponible', prix: 26000 }
    ],
    pricingGroups: [
      {
        title: 'Hôtel Sol Palmeras ★★★',
        note: 'Demi-pension · Hôtel économique et familial · Emplacement idéal',
        periods: [
          {
            label: 'Tarifs par personne',
            tarifs: [
              { label: 'Adulte par personne', prix: 26000 },
              { label: 'Chambre individuelle', prix: 32000 },
              { label: '1er enfant < 12 ans sans siège', texte: 'Gratuit' },
              { label: '2ème enfant < 12 ans', prix: 18000 }
            ]
          }
        ]
      },
      {
        title: 'Hôtel Tree House Resort ★★★',
        note: 'Demi-pension · Cadre agréable et économique',
        periods: [
          {
            label: 'Tarifs par personne',
            tarifs: [
              { label: 'Adulte par personne', prix: 29000 },
              { label: 'Chambre individuelle', prix: 40000 },
              { label: '1er enfant < 12 ans sans siège', texte: 'Gratuit' },
              { label: '2ème enfant < 12 ans', prix: 18000 }
            ]
          }
        ]
      },
      {
        title: 'Hôtel Soviva Resort ★★★',
        note: 'Demi-pension · Cadre agréable et économique',
        periods: [
          {
            label: 'Tarifs par personne',
            tarifs: [
              { label: 'Adulte par personne', prix: 30000 },
              { label: 'Chambre individuelle', prix: 45000 },
              { label: '1er enfant < 12 ans sans siège', texte: 'Gratuit' },
              { label: '2ème enfant < 12 ans', prix: 20000 }
            ]
          }
        ]
      },
      {
        title: 'Hôtel Marabout ★★★',
        note: 'Demi-pension · Piscine intérieure chauffée · Familial, emplacement idéal',
        periods: [
          {
            label: 'Tarifs par personne',
            tarifs: [
              { label: 'Adulte par personne', prix: 33000 },
              { label: 'Chambre individuelle', prix: 45000 },
              { label: '1er enfant < 12 ans sans siège', texte: 'Gratuit' },
              { label: '2ème enfant < 12 ans', prix: 20000 }
            ]
          }
        ]
      },
      {
        title: 'Hôtel Hannibal Palace ★★★★',
        note: 'Demi-pension · Piscine intérieure chauffée · Emplacement exceptionnel à Port El Kantaoui',
        periods: [
          {
            label: 'Tarifs par personne',
            tarifs: [
              { label: 'Adulte par personne', prix: 34000 },
              { label: 'Chambre individuelle', prix: 44000 },
              { label: '1er enfant < 4 ans sans siège', texte: 'Gratuit' },
              { label: '2ème enfant 4 à 12 ans', prix: 22000 }
            ]
          }
        ]
      },
      {
        title: 'Hôtel Kanta Resort ★★★★',
        note: 'Demi-pension · Piscine intérieure chauffée · Familial, emplacement idéal',
        periods: [
          {
            label: 'Tarifs par personne',
            tarifs: [
              { label: 'Adulte par personne', prix: 36000 },
              { label: 'Chambre individuelle', prix: 48000 },
              { label: '1er enfant < 6 ans sans siège', texte: 'Gratuit' },
              { label: '2ème enfant < 12 ans', prix: 25000 }
            ]
          }
        ]
      },
      {
        title: 'Hôtel Golf Résidence ★★★★',
        note: 'Demi-pension · Piscine intérieure chauffée · Familial, emplacement idéal',
        periods: [
          {
            label: 'Tarifs par personne',
            tarifs: [
              { label: 'Adulte par personne', prix: 38000 },
              { label: 'Chambre individuelle', prix: 53000 },
              { label: '1er enfant < 6 ans sans siège', texte: 'Gratuit' },
              { label: '2ème enfant < 12 ans', prix: 25000 }
            ]
          }
        ]
      }
    ],
    hotels: [
      {
        nom: 'Sol Palmeras',
        ville: 'Sousse',
        etoiles: 3,
        formule: 'Demi-pension',
        images: ['assets/img/hotels/sol-palmeras-1.jpg', 'assets/img/hotels/sol-palmeras-2.jpg']
      },
      {
        nom: 'Tree House Resort',
        ville: 'Sousse',
        etoiles: 3,
        formule: 'Demi-pension',
        images: ['assets/img/hotels/tree-house-1.jpg', 'assets/img/hotels/tree-house-2.jpg', 'assets/img/hotels/tree-house-3.jpg']
      },
      {
        nom: 'Soviva Resort',
        ville: 'Sousse / Port El Kantaoui',
        etoiles: 3,
        formule: 'Demi-pension',
        images: ['assets/img/hotels/soviva-1.jpg']
      },
      {
        nom: 'Hôtel Marabout',
        ville: 'Sousse',
        etoiles: 3,
        formule: 'Demi-pension · Piscine couverte',
        images: ['assets/img/hotels/marabout-2.jpg', 'assets/img/hotels/marabout-3.jpg', 'assets/img/hotels/marabout-4.jpg']
      },
      {
        nom: 'Hannibal Palace',
        ville: 'Port El Kantaoui',
        etoiles: 4,
        formule: 'Demi-pension · Piscine couverte',
        images: ['assets/img/hotels/hannibal-palace.jpg']
      },
      {
        nom: 'Hôtel Kanta Resort',
        ville: 'Port El Kantaoui',
        etoiles: 4,
        formule: 'Demi-pension · Piscine couverte',
        images: ['assets/img/hotels/kanta-resort-1.jpg', 'assets/img/hotels/kanta-resort-2.jpg', 'assets/img/hotels/kanta-resort-3.jpg']
      },
      {
        nom: 'Golf Résidence',
        ville: 'Port El Kantaoui',
        etoiles: 4,
        formule: 'Demi-pension · Piscine couverte',
        images: ['assets/img/hotels/golf-residence-1.jpg', 'assets/img/hotels/golf-residence-2.jpg']
      }
    ],
    voyageurs: 'Voyage organisé par bus tout confort',
    resume: 'Séjour de 5 nuits / 7 jours en Tunisie avec choix parmi 7 hôtels 3★ et 4★, demi-pension, excursions et départs d’Alger et Sétif.',
    description: "Voyage organisé en Tunisie — Sousse et Hammamet pour une durée de 5 nuits / 7 jours complets. Séjour confortable dans des hôtels 3 et 4 étoiles en formule demi-pension avec piscines couvertes chauffées, transport aller-retour en autocars modernes tout confort et climatisés, accompagnateur représentant notre agence durant tout le voyage.\n\nDéparts d’Alger et de Sétif en passant par Bouira, Bordj Bou Arreridj, Constantine, Skikda, Annaba et El Tarf.\nPossibilité de verser un acompte de 10 000 DA pour confirmer votre réservation, le solde le jour du départ.",
    inclus: [
      'Hébergement 5 nuits / 7 jours complets dans l’hôtel sélectionné',
      'Demi-pension (petit-déjeuner et dîner) selon l’hôtel choisi',
      'Transport aller-retour en autocar grand tourisme moderne et climatisé',
      'Accompagnateur et guide représentant Access Tourisme durant tout le séjour',
      'Excursions et sorties touristiques gratuites incluses au programme :',
      '• Visite de la ville artisanale de Nabeul (poterie et marchés traditionnels)',
      '• Promenade dans la médina historique de Sousse (Blad El Arabi)',
      '• Découverte de la marina et de la station balnéaire de Yasmine Hammamet'
    ],
    nonInclus: [
      'Balade en mer à bord du bateau pirate (en option)',
      'Entrée au parc d’attractions Carthage Land Hammamet (en option)',
      'Excursion à Sidi Bou Saïd et Tunis capitale (en option)',
      'Dépenses personnelles et boissons'
    ],
    programme: [
      {
        jour: 'Jour 1',
        titre: 'Départ vers la Tunisie',
        detail: 'Départ d’Alger et de Sétif avec ramassage le long de l’axe autoroutier est-ouest (Bouira, Bordj Bou Arreridj, Constantine, Skikda, Annaba, El Tarf). Passage des formalités frontalières dans une ambiance conviviale avec l’assistance de notre représentant.'
      },
      {
        jour: 'Jours 2 à 6',
        titre: 'Séjour détente, hôtel & excursions',
        detail: 'Arrivée à Sousse, installation dans vos chambres selon l’hôtel retenu. Profitez de la formule demi-pension et des piscines couvertes chauffées. Sorties gratuites incluses pour visiter Nabeul, la vieille ville de Sousse (Blad El Arabi) et Yasmine Hammamet, avec possibilité de participer aux activités optionnelles (croisière bateau pirate, Carthage Land, Sidi Bou Saïd).'
      },
      {
        jour: 'Jour 7',
        titre: 'Retour en Algérie',
        detail: 'Check-out de l’hôtel et prise en charge pour le trajet retour vers l’Algérie dans nos autocars climatisés avec plein de magnifiques souvenirs.'
      }
    ],
    infos: {
      visa: 'Sans visa pour les ressortissants algériens (passeport en cours de validité).',
      aPrevoir: 'Inscriptions faciles par WhatsApp : acompte de 10 000 DA par CCP ou BaridiMob sans besoin de vous déplacer. Réservations : +213 561 63 26 26.'
    },
    populaire: true
  },

  /* ------------------------------ DJERBA ------------------------------ */
  {
    id: 'djerba-bus-decembre-2026',
    destination: 'Djerba — Séjour en Décembre (Par Bus)',
    pays: 'Tunisie',
    categorie: 'International',
    image: 'assets/img/destinations/djerba.jpg',
    duree: '7 jours / 6 nuits',
    depart: '3 départs en décembre 2026 : 21/12, 27/12 et 28/12 — Par bus confortable',
    prix: 39900,
    pricing: [
      { label: 'Hôtel Diar Yassine 3★ — à partir de (ch. triple)', prix: 39900 },
      { label: 'Hôtel Sidi Mansour 4★ — à partir de (ch. triple)', prix: 51600 },
      { label: 'Enfant moins de 4 ans', texte: 'Gratuit' },
      { label: 'Supplément siège', prix: 12000 }
    ],
    departures: [
      { date: 'Du 21/12/2026 au 28/12/2026', duree: '7 jours / 6 nuits', statut: 'Disponible', prix: 40900 },
      { date: 'Du 27/12/2026 au 03/01/2027', duree: '7 jours / 6 nuits (Nouvel An)', statut: 'Disponible', prix: 47500 },
      { date: 'Du 28/12/2026 au 04/01/2027', duree: '7 jours / 6 nuits (Nouvel An)', statut: 'Disponible', prix: 39900 }
    ],
    pricingGroups: [
      {
        title: 'Hôtel Diar Yassine 3★',
        note: 'Djerba · Formule demi-pension',
        periods: [
          {
            label: 'Départ du 21/12 au 28/12/2026',
            tarifs: [
              { label: 'Par personne en chambre triple', prix: 40900 },
              { label: 'Par personne en chambre double', prix: 43500 },
              { label: 'Chambre single', prix: 50900 },
              { label: '1er enfant (de 4 à 12 ans)', prix: 30900 },
              { label: 'Enfant moins de 4 ans', texte: 'Gratuit' },
              { label: 'Supplément siège', prix: 12000 }
            ]
          },
          {
            label: 'Départ du 27/12/2026 au 03/01/2027',
            tarifs: [
              { label: 'Par personne en chambre triple', prix: 47500 },
              { label: 'Par personne en chambre double', prix: 49900 },
              { label: 'Chambre single', prix: 57900 },
              { label: '1er enfant (de 4 à 12 ans)', prix: 33900 },
              { label: 'Enfant moins de 4 ans', texte: 'Gratuit' },
              { label: 'Supplément siège', prix: 12000 }
            ]
          },
          {
            label: 'Départ du 28/12/2026 au 04/01/2027',
            tarifs: [
              { label: 'Par personne en chambre triple', prix: 39900 },
              { label: 'Par personne en chambre double', prix: 41500 },
              { label: 'Chambre single', prix: 47500 },
              { label: '1er enfant (de 4 à 12 ans)', prix: 29900 },
              { label: 'Enfant moins de 4 ans', texte: 'Gratuit' },
              { label: 'Supplément siège', prix: 12000 }
            ]
          }
        ]
      },
      {
        title: 'Hôtel Sidi Mansour 4★',
        note: 'Djerba · Formule demi-pension',
        periods: [
          {
            label: 'Départ du 21/12 au 28/12/2026',
            tarifs: [
              { label: 'Par personne en chambre triple', prix: 51600 },
              { label: 'Par personne en chambre double', prix: 54000 },
              { label: 'Chambre single', prix: 66000 },
              { label: '1er enfant (de 4 à 12 ans)', prix: 36000 },
              { label: 'Enfant moins de 4 ans', texte: 'Gratuit' },
              { label: 'Supplément siège', prix: 12000 }
            ]
          },
          {
            label: 'Départ du 27/12/2026 au 03/01/2027',
            tarifs: [
              { label: 'Par personne en chambre triple', prix: 63900 },
              { label: 'Par personne en chambre double', prix: 67900 },
              { label: 'Chambre single', prix: 79900 },
              { label: '1er enfant (de 4 à 12 ans)', prix: 42000 },
              { label: 'Enfant moins de 4 ans', texte: 'Gratuit' },
              { label: 'Supplément siège', prix: 12000 }
            ]
          },
          {
            label: 'Départ du 28/12/2026 au 04/01/2027',
            tarifs: [
              { label: 'Par personne en chambre triple', prix: 53000 },
              { label: 'Par personne en chambre double', prix: 54800 },
              { label: 'Chambre single', prix: 62800 },
              { label: '1er enfant (de 4 à 12 ans)', prix: 36400 },
              { label: 'Enfant moins de 4 ans', texte: 'Gratuit' },
              { label: 'Supplément siège', prix: 12000 }
            ]
          }
        ]
      }
    ],
    hotels: [
      {
        nom: 'Hôtel Diar Yassine',
        ville: 'Djerba',
        etoiles: 3,
        formule: 'Demi-pension',
        images: []
      },
      {
        nom: 'Hôtel Sidi Mansour',
        ville: 'Djerba',
        etoiles: 4,
        formule: 'Demi-pension',
        images: []
      }
    ],
    voyageurs: 'Voyage organisé par bus confortable',
    resume: 'Djerba en décembre par bus : 7 jours / 6 nuits en demi-pension à l’hôtel Diar Yassine 3★ ou Sidi Mansour 4★, excursions incluses.',
    description: "Partez passer les fêtes de fin d’année sur l’île de Djerba avec Access Tourisme ! Un séjour de 7 jours / 6 nuitées en formule demi-pension avec choix entre l’Hôtel Diar Yassine 3★ et l’Hôtel Sidi Mansour 4★, transport aller-retour en bus confortable, guide et assistance tout au long du séjour, ainsi que des excursions gratuites à Houmet Souk et Djerba Hood.",
    inclus: [
      'Hébergement 7 jours / 6 nuitées à Djerba dans l’hôtel choisi',
      'Formule demi-pension (petit-déjeuner et dîner)',
      'Transport aller-retour par bus confortable',
      'Guide, assistance et encadrement durant tout le séjour',
      'Excursion gratuite : Visite de Houmet Souk',
      'Excursion gratuite : Visite de Djerba Hood'
    ],
    nonInclus: [
      'Parc des Crocodiles (en extra)',
      'Sortie en bateau pirate et île des Flamants Roses (en extra)',
      'Dépenses personnelles et boissons'
    ],
    programme: [
      {
        jour: 'Jour 1',
        titre: 'Départ vers Djerba',
        detail: 'Départ en bus confortable vers l’île de Djerba avec l’accompagnement de notre guide.'
      },
      {
        jour: 'Jours 2 à 6',
        titre: 'Séjour en demi-pension & Excursions à Djerba',
        detail: 'Installation à l’hôtel Diar Yassine 3★ ou Sidi Mansour 4★ en demi-pension. Visites gratuites de Houmet Souk et du célèbre village artistique Djerba Hood. Activités optionnelles en extra : Parc des Crocodiles et sortie en bateau pirate vers l’île des Flamants Roses.'
      },
      {
        jour: 'Jour 7',
        titre: 'Retour en Algérie',
        detail: 'Check-out de l’hôtel et trajet retour en bus vers l’Algérie.'
      }
    ],
    infos: {
      visa: 'Sans visa pour les ressortissants algériens (passeport en cours de validité).',
      aPrevoir: 'Passeport valide. Réservations par téléphone / WhatsApp : +213 561 63 26 26.'
    },
    populaire: true
  },

  /* ------------------------ ISTANBUL DÉCEMBRE ------------------------- */
  {
    id: 'istanbul-decembre-2026',
    destination: 'Istanbul — Décembre & Nouvel An',
    pays: 'Turquie',
    categorie: 'Europe',
    image: 'assets/img/destinations/istanbul.jpg',
    duree: '8 jours / 7 nuits',
    depart: '3 départs fin décembre 2026 : 26/12, 28/12 et 29/12 — Turkish Airlines',
    prix: 142000,
    pricing: [
      { label: 'Hôtel NL Amsterdam 3★ (ch. triple)', prix: 142000 },
      { label: 'Hôtel Tilia 4★ (ch. triple / double)', prix: 159000 },
      { label: 'Hôtel Graziella Gold 4★ (ch. double / triple)', prix: 165000 },
      { label: 'Hôtel Trend Old City / Zagreb 4★ (ch. double / triple)', prix: 169000 }
    ],
    departures: [
      { date: 'Du 26/12/2026 au 02/01/2027', duree: '8 jours / 7 nuits', compagnie: 'Turkish Airlines', statut: 'Disponible', prix: 142000 },
      { date: 'Du 28/12/2026 au 04/01/2027', duree: '8 jours / 7 nuits', compagnie: 'Turkish Airlines', statut: 'Disponible', prix: 142000 },
      { date: 'Du 29/12/2026 au 05/01/2027', duree: '8 jours / 7 nuits', compagnie: 'Turkish Airlines', statut: 'Disponible', prix: 142000 }
    ],
    pricingGroups: [
      {
        title: 'Hôtel NL Amsterdam 3★',
        note: 'Istanbul · Petit-déjeuner inclus',
        periods: [
          {
            label: 'Tarifs par personne',
            tarifs: [
              { label: 'Par personne en chambre triple', prix: 142000 },
              { label: 'Par personne en chambre double', prix: 144000 },
              { label: 'Chambre single', prix: 182000 },
              { label: 'Enfant de 2 à 6 ans sans lit', prix: 90000 },
              { label: 'Enfant de 6 à 12 ans avec lit', prix: 114000 },
              { label: 'Bébé (< 2 ans)', prix: 30000 }
            ]
          }
        ]
      },
      {
        title: 'Hôtel Tilia 4★',
        note: 'Istanbul · Petit-déjeuner inclus',
        periods: [
          {
            label: 'Tarifs par personne',
            tarifs: [
              { label: 'Par personne en chambre triple', prix: 159000 },
              { label: 'Par personne en chambre double', prix: 159000 },
              { label: 'Chambre single', prix: 207000 },
              { label: 'Enfant de 2 à 6 ans sans lit', prix: 90000 },
              { label: 'Enfant de 6 à 12 ans avec lit', prix: 123000 },
              { label: 'Bébé (< 2 ans)', prix: 30000 }
            ]
          }
        ]
      },
      {
        title: 'Hôtel Graziella Gold 4★',
        note: 'Istanbul · Petit-déjeuner inclus',
        periods: [
          {
            label: 'Tarifs par personne',
            tarifs: [
              { label: 'Par personne en chambre double / triple', prix: 165000 },
              { label: 'Chambre single', prix: 206000 },
              { label: 'Enfant de 2 à 6 ans sans lit', prix: 90000 },
              { label: 'Enfant de 6 à 12 ans avec lit', prix: 125000 },
              { label: 'Bébé (< 2 ans)', prix: 30000 }
            ]
          }
        ]
      },
      {
        title: 'Hôtel Trend Old City / Hôtel Zagreb 4★',
        note: 'Istanbul · Petit-déjeuner inclus',
        periods: [
          {
            label: 'Tarifs par personne',
            tarifs: [
              { label: 'Par personne en chambre double / triple', prix: 169000 },
              { label: 'Chambre single', prix: 223000 },
              { label: 'Enfant de 2 à 6 ans sans lit', prix: 95000 },
              { label: 'Enfant de 6 à 12 ans avec lit', prix: 126000 },
              { label: 'Bébé (< 2 ans)', prix: 30000 }
            ]
          }
        ]
      }
    ],
    hotels: [
      { nom: 'Hôtel NL Amsterdam', ville: 'Istanbul', etoiles: 3, formule: 'Petit-déjeuner inclus', images: [] },
      { nom: 'Hôtel Tilia', ville: 'Istanbul', etoiles: 4, formule: 'Petit-déjeuner inclus', images: [] },
      { nom: 'Hôtel Graziella Gold', ville: 'Istanbul', etoiles: 4, formule: 'Petit-déjeuner inclus', images: [] },
      { nom: 'Hôtel Trend Old City / Zagreb', ville: 'Istanbul', etoiles: 4, formule: 'Petit-déjeuner inclus', images: [] }
    ],
    voyageurs: 'Voyage organisé — Spécial Décembre',
    resume: 'Istanbul en décembre à partir de 142 000 DA : 8 jours / 7 nuits avec Turkish Airlines, 4 hôtels au choix et 4 jours d’excursions.',
    description: "Célébrez la fin d’année à Istanbul avec Access Tourisme ! Un séjour de 8 jours / 7 nuitées avec vols aller-retour Alger–Istanbul–Alger sur Turkish Airlines, choix parmi 4 hôtels 3★ et 4★ avec petit-déjeuner, transferts aéroport–hôtel–aéroport, 4 jours d’excursions et visites guidées avec un guide professionnel.",
    inclus: [
      'Billet d’avion Alger – Istanbul – Alger avec Turkish Airlines',
      'Hébergement 7 nuits dans l’hôtel choisi (3★ ou 4★) avec petit-déjeuner',
      'Transferts Aéroport – Hôtel – Aéroport',
      'Visites guidées avec un guide professionnel arabophone',
      '4 jours d’excursions incluses au programme'
    ],
    nonInclus: [
      'Frais de visa',
      'Déjeuners et dîners non mentionnés',
      'Dépenses personnelles'
    ],
    programme: [
      {
        jour: 'Jour 1',
        titre: 'Arrivée à Istanbul',
        detail: 'Accueil à l’aéroport d’Istanbul, transfert vers l’hôtel choisi et installation.'
      },
      {
        jour: 'Jours 2 à 5',
        titre: '4 jours d’excursions guidées',
        detail: 'Découverte des sites incontournables d’Istanbul avec notre guide professionnel durant 4 journées d’excursions organisées.'
      },
      {
        jour: 'Jours 6 & 7',
        titre: 'Journées libres & Shopping',
        detail: 'Temps libre pour profiter d’Istanbul, faire du shopping et célébrer la fin d’année à votre rythme.'
      },
      {
        jour: 'Jour 8',
        titre: 'Retour à Alger',
        detail: 'Transfert vers l’aéroport d’Istanbul et vol retour vers Alger avec Turkish Airlines.'
      }
    ],
    infos: {
      visa: 'Conditions de visa selon la réglementation en vigueur. Renseignements auprès de l’agence.',
      aPrevoir: 'Passeport valide au moins 6 mois. Réservations par téléphone / WhatsApp : +213 561 63 26 26.'
    },
    populaire: true
  },

  /* --------------------------- OMRA DÉCEMBRE -------------------------- */
  {
    id: 'omra-decembre-2026',
    destination: 'Omra — Décembre 2026',
    pays: 'Arabie Saoudite',
    categorie: 'Omra / Hajj',
    image: 'assets/img/destinations/omra.jpg',
    duree: '16 jours / 14 nuits',
    depart: 'Du 22 décembre 2026 au 06 janvier 2027 — Vol direct Air Algérie (Entrée Médine / Sortie Djeddah)',
    prix: 329000,
    pricing: [
      { label: 'Chambre quintuple (familles uniquement)', prix: 329000 },
      { label: 'Chambre quadruple', prix: 359000 },
      { label: 'Chambre triple', prix: 415000 },
      { label: 'Chambre double', prix: 525000 },
      { label: 'Enfant de 2 à 11 ans sans lit', prix: 185000 },
      { label: 'Enfant moins de 2 ans (bébé)', prix: 95000 }
    ],
    departures: [
      {
        date: 'Du 22 décembre 2026 au 06 janvier 2027',
        duree: '16 jours / 14 nuits',
        compagnie: 'Air Algérie (Vol direct · Entrée Médine / Sortie Djeddah)',
        statut: 'Disponible',
        prix: 329000
      }
    ],
    hotels: [
      {
        nom: 'Hôtel Groupe Diyar',
        ville: 'Médine',
        etoiles: 4,
        formule: '5 nuits',
        images: []
      },
      {
        nom: 'Hôtel Al Massa Grand',
        ville: 'La Mecque (à 450 m du Haram)',
        etoiles: 4,
        formule: '9 nuits · Option demi-pension +50 000 DA',
        images: []
      }
    ],
    voyageurs: 'Omra accompagnée',
    resume: 'Omra de décembre du 22/12/2026 au 06/01/2027 en vol direct Air Algérie : 5 nuits à Médine et 9 nuits à La Mecque à 450 m du Haram.',
    description: "Saisissez l’opportunité d’accomplir les rites de la Omra dans une atmosphère spirituelle et confortable en compagnie d’Access Tourisme, du 22 décembre 2026 au 06 janvier 2027. Vol direct depuis l’aéroport d’Alger avec Air Algérie (entrée Médine / sortie Djeddah), 5 nuits à Médine à l’Hôtel Groupe Diyar et 9 nuits à La Mecque à l’Hôtel Al Massa Grand situé à seulement 450 mètres du Haram.",
    inclus: [
      'Vol direct aller-retour depuis l’aéroport d’Alger avec Air Algérie (Entrée Médine / Sortie Djeddah)',
      '5 nuits d’hébergement à Médine à l’Hôtel Groupe Diyar',
      '9 nuits d’hébergement à La Mecque à l’Hôtel Al Massa Grand (à seulement 450 m du Haram)',
      'Transferts et accompagnement tout au long du séjour',
      'Assistance pour les démarches de visa Omra'
    ],
    nonInclus: [
      'Option restauration à La Mecque (petit-déjeuner et dîner) : +50 000 DA',
      'Dépenses personnelles'
    ],
    programme: [
      {
        jour: 'Jours 1 à 6',
        titre: 'Séjour à Médine (5 nuits)',
        detail: 'Vol direct Alger – Médine sur Air Algérie. Installation à l’Hôtel Groupe Diyar pour 5 nuits de recueillement et de prières à la Mosquée du Prophète.'
      },
      {
        jour: 'Jours 6 à 15',
        titre: 'Séjour à La Mecque (9 nuits)',
        detail: 'Départ vers La Mecque et installation à l’Hôtel Al Massa Grand (à 450 m du Haram) pour 9 nuits afin d’accomplir la Omra dans les meilleures conditions. Possibilité d’ajouter le petit-déjeuner et le dîner pour 50 000 DA.'
      },
      {
        jour: 'Jour 16',
        titre: 'Retour vers Alger',
        detail: 'Transfert vers l’aéroport de Djeddah et vol retour direct vers Alger le 06 janvier 2027.'
      }
    ],
    infos: {
      visa: 'Formalités de visa Omra prises en charge par l’agence.',
      aPrevoir: 'Chambre quintuple réservée uniquement aux familles. Option petit-déjeuner et dîner à La Mecque : 50 000 DA. Réservations : +213 561 63 26 26.'
    },
    populaire: true
  },

  /* ------------------------------- CHINE ------------------------------ */
  {
    id: 'chine-circuit-decembre-2026',
    destination: 'Chine — Circuit Impérial & Moderne',
    pays: 'Chine',
    categorie: 'Asie',
    image: 'assets/img/destinations/chine.jpg',
    duree: '12 jours / 10 nuits',
    depart: 'Du 23/12/2026 au 03/01/2027 — Pékin, Hangzhou, Suzhou & Shanghai',
    prix: 449000,
    pricing: [
      { label: 'Adulte en chambre double (par personne)', prix: 449000 },
      { label: 'Chambre individuelle (single)', prix: 519000 },
      { label: 'Enfant de 6 à 12 ans avec lit', prix: 429000 },
      { label: 'Enfant de 2 à 6 ans sans lit', prix: 405000 },
      { label: 'Bébé (< 2 ans)', prix: 50000 }
    ],
    departures: [
      {
        date: 'Du 23/12/2026 au 03/01/2027',
        duree: '12 jours / 10 nuits',
        compagnie: 'Qatar Airways',
        statut: 'Spécial Réveillon',
        prix: 449000
      }
    ],
    hotels: [
      {
        nom: 'Beijing Novotel Chinese',
        ville: 'Pékin (3 nuits)',
        etoiles: 4,
        formule: 'Petit-déjeuner inclus',
        images: []
      },
      {
        nom: 'SSAW Boutique Hotel East Railway Station',
        ville: 'Hangzhou (2 nuits)',
        etoiles: 4,
        formule: 'Petit-déjeuner inclus',
        images: []
      },
      {
        nom: 'Rosso Holiday Hotel',
        ville: 'Suzhou (1 nuit)',
        etoiles: 4,
        formule: 'Petit-déjeuner inclus',
        images: []
      },
      {
        nom: 'Xinjinqiao Holiday Inn Express',
        ville: 'Shanghai (4 nuits)',
        etoiles: 4,
        formule: 'Petit-déjeuner inclus',
        images: []
      }
    ],
    voyageurs: 'Grand circuit touristique accompagné',
    resume: 'Un circuit exceptionnel de 12 jours entre patrimoine historique millénaire, traditions chinoises et gratte-ciel futuristes.',
    description: "Access Tourisme vous propose un voyage d’exception au cœur de l’Empire du Milieu du 23 décembre 2026 au 03 janvier 2027. Un itinéraire inoubliable reliant les quatre joyaux incontournables de la Chine : Pékin (3 nuits), Hangzhou (2 nuits), Suzhou (1 nuit) et Shanghai (4 nuits).\n\nVols avec Qatar Airways, hébergement en hôtels de qualité avec petits-déjeuners, déplacements intérieurs en TGV rapide et autocars climatisés, frais d'invitation de visa inclus, ainsi qu'un double accompagnement assuré par un guide local et un assistant algérien. Plusieurs déjeuners et dîners halal sont également inclus au fil des étapes !",
    inclus: [
      'Billet d’avion aller-retour avec la prestigieuse compagnie Qatar Airways',
      '10 nuits d’hébergement en hôtels 4★ sélectionnés :',
      '• Pékin (3 nuits) : Hôtel Beijing Novotel Chinese',
      '• Hangzhou (2 nuits) : SSAW Boutique Hotel East Railway Station',
      '• Suzhou (1 nuit) : ROSSO Holiday Hotel',
      '• Shanghai (4 nuits) : Xinjinqiao Holiday Inn Express',
      'Formule petit-déjeuner quotidien + plusieurs déjeuners et dîners halal inclus',
      'Tous les transferts Aéroport ⇄ Hôtel ⇄ Aéroport',
      'Déplacements inter-villes confortables en train à grande vitesse (TGV) et autocars modernes',
      'Frais d’invitation pour le dossier de visa inclus',
      'Double accompagnement : guide professionnel local et assistant algérien dédié',
      'Pékin : Place Tian’anmen, Cité Interdite, Grande Muraille de Chine et shopping à Wangfujing',
      'Hangzhou : Découverte du lac de l’Ouest, croisière en bateau, rue historique Hefang et tradition du thé chinois',
      'Suzhou : Jardins traditionnels chinois, quartiers historiques et visite d’une fabrique de soie',
      'Shanghai : Découverte du Bund et de ses gratte-ciel, shopping sur Nanjing Road et village d’eau traditionnel de Zhujiajiao'
    ],
    nonInclus: [
      'Frais consulaires de visa pour la Chine',
      'Repas non mentionnés au programme',
      'Dépenses personnelles et pourboires'
    ],
    programme: [
      {
        jour: 'Pékin (3 nuits)',
        titre: 'La Cité Impériale & La Grande Muraille',
        detail: 'Arrivée dans la capitale historique. Visite de la grandiose place Tian’anmen et exploration de la légendaire Cité Interdite. Excursion inoubliable sur l’une des sept merveilles du monde : la Grande Muraille de Chine. Soirée animée et shopping sur la célèbre avenue piétonne de Wangfujing.'
      },
      {
        jour: 'Hangzhou (2 nuits)',
        titre: 'Le Lac de l’Ouest & Les Collines de Thé',
        detail: 'Départ en TGV vers Hangzhou, surnommée le paradis terrestre. Découverte panoramique du magnifique Lac de l’Ouest et promenade relaxante en bateau sur ses eaux calmes. Balade immersive dans la rue historique et animée de Hefang et initiation à l’art du thé traditionnel chinois.'
      },
      {
        jour: 'Suzhou (1 nuit)',
        titre: 'La Venise d’Orient & L’Art de la Soie',
        detail: 'Trajet vers Suzhou, réputée pour ses canaux et ses chefs-d’œuvre d’architecture paysagère. Visite des fameux jardins traditionnels classés au patrimoine mondial de l’UNESCO, promenade dans les vieux quartiers au bord de l’eau et visite guidée d’une fabrique artisanale de soie.'
      },
      {
        jour: 'Shanghai (4 nuits)',
        titre: 'Mégalopole du Futur & Village Flottant de Zhujiajiao',
        detail: 'Installation à Shanghai pour célébrer la fin d’année. Promenade spectaculaire sur le Bund face à la skyline futuriste de Pudong. Shopping frénétique sur la prestigieuse Nanjing Road. Excursion pittoresque dans le village aquatique traditionnel de Zhujiajiao avec ses ponts en pierre et ses canaux séculaires. Transfert aéroport et vol retour avec Qatar Airways.'
      }
    ],
    infos: {
      visa: 'Frais d’invitation inclus par l’agence. Dossier de visa : scan du passeport, photo fichier source, attestation de travail ou registre de commerce, extrait de casier judiciaire récent, relevé bancaire (minimum 3 000 €).',
      aPrevoir: 'Passeport valide au moins 6 mois. Réservations par téléphone et WhatsApp : +213 561 63 26 26.'
    },
    populaire: true
  },

  /* ------------------------------- QATAR ------------------------------ */
  {
    id: 'doha-qatar-2026',
    destination: 'Doha — Qatar',
    pays: 'Qatar',
    categorie: 'International',
    image: 'assets/img/destinations/doha.jpg',
    duree: '8 jours / 7 nuits',
    depart: 'Novembre & Décembre 2026 — 4 départs (Hôtel Al Najada 5★ by Tivoli)',
    prix: 259000,
    pricing: [
      { label: 'Novembre — Adulte en chambre double (par personne)', prix: 259000 },
      { label: 'Novembre — Chambre single', prix: 334000 },
      { label: 'Décembre — Adulte en chambre double (par personne)', prix: 275000 },
      { label: 'Décembre — Chambre single', prix: 370000 },
      { label: 'Enfant de 2 à 11 ans sans lit (Nov / Déc)', prix: 162000 },
      { label: 'Enfant de 2 à 11 ans avec lit (Novembre)', prix: 239000 },
      { label: 'Enfant de 2 à 11 ans avec lit (Décembre)', prix: 245000 },
      { label: 'Bébé (< 2 ans)', prix: 45000 }
    ],
    departures: [
      { date: 'Du 20/11 au 28/11/2026', duree: '8 jours / 7 nuits', compagnie: 'Qatar Airways', hotel: 'Al Najada by Tivoli 5★', prix: 259000 },
      { date: 'Du 20/12 au 28/12/2026', duree: '8 jours / 7 nuits', compagnie: 'Qatar Airways', hotel: 'Al Najada by Tivoli 5★', prix: 275000 },
      { date: 'Du 27/12/2026 au 04/01/2027', duree: '8 jours / 7 nuits (Nouvel An)', compagnie: 'Qatar Airways', hotel: 'Al Najada by Tivoli 5★', prix: 275000 },
      { date: 'Du 27/12/2026 au 05/01/2027', duree: '9 jours / 8 nuits (Nouvel An)', compagnie: 'Qatar Airways', hotel: 'Al Najada by Tivoli 5★', prix: 275000 }
    ],
    pricingGroups: [
      {
        title: 'Tarifs Package — Novembre 2026',
        note: 'Hôtel Al Najada Doha by Tivoli 5★ · Petit-déjeuner inclus',
        periods: [
          {
            label: 'Départ Novembre (20/11 au 28/11)',
            tarifs: [
              { label: 'Par personne en chambre double', prix: 259000 },
              { label: 'Chambre single (individuelle)', prix: 334000 },
              { label: 'Enfant de 2 à 11 ans sans lit', prix: 162000 },
              { label: 'Enfant de 2 à 11 ans avec lit', prix: 239000 },
              { label: 'Bébé (< 2 ans)', prix: 45000 }
            ]
          }
        ]
      },
      {
        title: 'Tarifs Package — Décembre 2026',
        note: 'Hôtel Al Najada Doha by Tivoli 5★ · Petit-déjeuner inclus',
        periods: [
          {
            label: 'Départs Décembre & Nouvel An',
            tarifs: [
              { label: 'Par personne en chambre double', prix: 275000 },
              { label: 'Chambre single (individuelle)', prix: 370000 },
              { label: 'Enfant de 2 à 11 ans sans lit', prix: 162000 },
              { label: 'Enfant de 2 à 11 ans avec lit', prix: 245000 },
              { label: 'Bébé (< 2 ans)', prix: 45000 }
            ]
          }
        ]
      }
    ],
    hotels: [
      {
        nom: 'Al Najada Doha Hotel by Tivoli',
        ville: 'Doha centre (près de Souq Waqif)',
        etoiles: 5,
        formule: '7 nuits · Petit-déjeuner buffet inclus',
        images: []
      }
    ],
    voyageurs: 'Séjour organisé de luxe en hôtel 5★',
    resume: '8 jours / 7 nuits à Doha avec Qatar Airways, hébergement au prestigieux Al Najada by Tivoli 5★, visa et assurance inclus.',
    description: "Access Tourisme vous invite à découvrir la modernité et l’élégance de Doha lors d'un séjour organisé de 8 jours / 7 nuits dans le somptueux hôtel Al Najada Doha by Tivoli 5★. Vols aller-retour Alger–Doha–Alger avec Qatar Airways, transferts privés aéroport-hôtel-aéroport, petits-déjeuners gourmands, visa d'entrée au Qatar et assurance voyage inclus, complétés par un fabuleux programme d'excursions.",
    inclus: [
      'Billet d’avion aller-retour Alger–Doha–Alger avec Qatar Airways',
      'Séjour de 8 jours / 7 nuits à Doha',
      'Hébergement en chambre de luxe à l’Hôtel Al Najada Doha by Tivoli 5★',
      'Petits-déjeuners buffets inclus pendant tout le séjour',
      'Tous les transferts Aéroport ⇄ Hôtel ⇄ Aéroport',
      'Visa d’entrée pour le Qatar inclus',
      'Assurance de voyage internationale incluse',
      'Jour 1 : Visite de Souq Waqif, la corniche de Doha, le Musée d’Art Islamique, le vieux port et West Bay avec ses tours illuminées',
      'Jour 2 : Visite du village culturel de Katara, The Pearl, Lusail City et Villaggio Mall',
      'Jour 3 : Safari dans le désert avec sandboarding sur les dunes'
    ],
    nonInclus: [
      'Quad et dîner barbecue dans le désert (en extra facultatif)',
      'Journée complète au parc aquatique Meryal Waterpark (en extra facultatif)',
      'Journée détente et activités nautiques à l’île Al Safliya (en extra facultatif)',
      'Déjeuners et dîners non mentionnés',
      'Dépenses personnelles'
    ],
    programme: [
      {
        jour: 'Jour 1',
        titre: 'Arrivée à Doha & Immersion traditionnelle',
        detail: 'Accueil à l’aéroport par notre équipe et transfert à l’hôtel Al Najada by Tivoli 5★. Visite animée de Souq Waqif avec ses ruelles parfumées, balade sur la splendide Corniche de Doha, découverte architecturale du Musée d’Art Islamique, du Vieux Port de Doha et de la skyline spectaculaire de West Bay.'
      },
      {
        jour: 'Jour 2',
        titre: 'Katara, The Pearl, Lusail City & Villaggio',
        detail: 'Découverte du village culturel de Katara avec ses galeries et son amphithéâtre, traversée de l’île artificielle The Pearl, exploration de la ville ultramoderne de Lusail et session shopping et divertissement au prestigieux Villaggio Mall inspiré de Venise.'
      },
      {
        jour: 'Jour 3',
        titre: 'Aventure Safari dans le désert & Sandboarding',
        detail: 'Excursion palpitante dans les dunes dorées du désert qatari. Descente des dunes en sandboarding. Possibilité de faire du quad et de savourer un dîner oriental dans le camp du désert (en extra).'
      },
      {
        jour: 'Jour 4',
        titre: 'Sensations au parc aquatique Meryal',
        detail: 'Journée complète de détente et de sensations fortes au parc aquatique géant Meryal Waterpark (activité en extra).'
      },
      {
        jour: 'Jour 5',
        titre: 'Journée libre',
        detail: 'Journée libre pour vos découvertes personnelles, vos achats au Souq Waqif ou vos moments de détente au bord de la piscine de l’hôtel 5★.'
      },
      {
        jour: 'Jour 6',
        titre: 'Détente à l’Île Al Safliya',
        detail: 'Journée farniente, baignade et activités marines sur la superbe île Al Safliya face aux gratte-ciel de Doha (activité en extra).'
      },
      {
        jour: 'Jours 7 & 8',
        titre: 'Derniers instants & Vol retour',
        detail: 'Dernières emplettes, check-out de l’hôtel, transfert privé vers l’aéroport international Hamad et vol retour vers Alger avec Qatar Airways.'
      }
    ],
    infos: {
      visa: 'Visa d’entrée pour le Qatar et assurance de voyage inclus dans le forfait. Documents requis : scan du passeport valide et photo d’identité numérisée au scanner.',
      aPrevoir: 'Passeport valide au moins 6 mois. Réservations par téléphone et WhatsApp : +213 561 63 26 26.'
    },
    populaire: true
  },

  /* ---------------------- TRABZON & ISTANBUL ---------------------- */
  {
    id: 'trabzon-istanbul-novembre-2026',
    destination: 'Trabzon & Istanbul',
    pays: 'Turquie',
    categorie: 'Europe',
    image: 'assets/img/destinations/trabzon.jpg',
    duree: '8 jours / 7 nuits',
    depart: 'Novembre 2026 — 8 jours / 7 nuits (4 nuits Istanbul + 3 nuits Trabzon)',
    prix: 175000,
    pricing: [
      { label: 'Tarif par personne (à partir de)', prix: 175000 }
    ],
    departures: [
      { date: 'Novembre 2026', duree: '8 jours / 7 nuits', compagnie: 'Turkish Airlines', prix: 175000 }
    ],
    hotels: [
      {
        nom: 'Hôtel Martinenz',
        ville: 'Istanbul centre-ville',
        etoiles: 4,
        formule: '4 nuits · Petit-déjeuner inclus',
        images: ['assets/img/hotels/martinenz-istanbul-1.jpg']
      },
      {
        nom: 'Best Western Plus',
        ville: 'Trabzon',
        etoiles: 4,
        formule: '3 nuits · Petit-déjeuner inclus',
        images: []
      }
    ],
    voyageurs: 'Circuit combiné ville & nature',
    resume: 'Un combiné de rêve entre le charme et l’élégance d’Istanbul et les paysages naturels grandioses de Trabzon.',
    description: "Partez à la découverte de deux magnifiques destinations turques : l’effervescence culturelle et historique d’Istanbul combinée à la beauté verdoyante de Trabzon, entre mer Noire et montagnes. 4 nuits à Istanbul à l’Hôtel Martinenz 4★ au centre-ville et 3 nuits à Trabzon au Best Western Plus 4★ avec petits-déjeuners inclus, vols Turkish Airlines, transferts et un programme riche en excursions inoubliables.",
    inclus: [
      'Billet d’avion aller-retour avec Turkish Airlines',
      'Hébergement en hôtels 4 étoiles (4 nuits Istanbul + 3 nuits Trabzon)',
      'Petits-déjeuners inclus durant tout le séjour',
      'Guide touristique accompagnateur',
      'Tous les transferts et déplacements prévus au programme',
      'Istanbul : Croisière aux îles des Princes avec déjeuner',
      'Istanbul : Découverte de l’aquarium d’Istanbul',
      'Istanbul : Shopping en centre commercial, balade à Ortaköy face au Bosphore, tour de Galata et place Taksim',
      'Trabzon : Panorama exceptionnel depuis Boztepe et marchés historiques',
      'Trabzon : Visite d’une fabrique de thé et d’une fabrique de couteaux',
      'Trabzon : Évasion au célèbre lac d’Uzungöl',
      'Trabzon : Excursion dans les hauteurs d’Ayder, découverte de Rize, cascades, rivière et pont historique'
    ],
    nonInclus: [
      'Frais de visa',
      'Déjeuners et dîners non mentionnés',
      'Dépenses personnelles et pourboires'
    ],
    programme: [
      {
        jour: 'Istanbul (4 nuits)',
        titre: 'Entre Culture, Histoire et Élégance',
        detail: 'Installation à l’Hôtel Martinenz 4★ au centre-ville. Au programme : croisière complète aux îles des Princes avec déjeuner, découverte de l’aquarium d’Istanbul, shopping dans les plus beaux centres commerciaux, balade à Ortaköy sur les rives du Bosphore, exploration du quartier historique de la tour de Galata et découverte de la place Taksim.'
      },
      {
        jour: 'Trabzon (3 nuits)',
        titre: 'Au Cœur de la Nature Verdoyante',
        detail: 'Séjour au Best Western Plus 4★ à Trabzon. Panorama exceptionnel sur la mer Noire depuis Boztepe, découverte des marchés et quartiers traditionnels, visite d’une fabrique de thé et d’une fabrique artisanale de couteaux, journée d’évasion au mythique lac d’Uzungöl, excursion dans les hauteurs majestueuses d’Ayder et découverte de Rize avec ses cascades, sa rivière et son pont historique en pierre.'
      }
    ],
    infos: {
      visa: 'Conditions de visa selon réglementation en vigueur. Renseignements et assistance auprès de l’agence.',
      aPrevoir: 'Passeport valide au moins 6 mois. Prix à partir de 175 000 DA, disponibilités et dates exactes à confirmer auprès de l’agence. Réservations WhatsApp : +213 561 63 26 26.'
    },
    populaire: true
  },

  /* ----------------------------- ISTANBUL ----------------------------- */
  {
    id: 'istanbul-novembre-2026',
    destination: 'Istanbul — Séjour & Excursions',
    pays: 'Turquie',
    categorie: 'Europe',
    image: 'assets/img/destinations/istanbul.jpg',
    duree: '8 jours / 7 nuits',
    depart: '4 départs programmés en novembre / décembre 2026',
    prix: 139900,
    pricing: [
      { label: 'Adulte en chambre double (Hôtel Martinenz)', prix: 139900 },
      { label: 'Adulte en chambre double (Sorriso Hotel 4★)', prix: 145000 },
      { label: 'Chambre individuelle (à partir de)', prix: 193000 },
      { label: 'Enfant de 6 à 12 ans', prix: 118000 },
      { label: 'Enfant de 2 à 5 ans', prix: 85000 },
      { label: 'Enfant de moins de 2 ans (bébé)', prix: 25000 }
    ],
    departures: [
      { date: 'Du 05 au 12 novembre 2026', duree: '8 jours / 7 nuits', compagnie: 'Turkish Airlines', prix: 139900 },
      { date: 'Du 16 au 23 novembre 2026', duree: '8 jours / 7 nuits', compagnie: 'Turkish Airlines', prix: 139900 },
      { date: 'Du 25 novembre au 02 décembre 2026', duree: '8 jours / 7 nuits', compagnie: 'Turkish Airlines', prix: 139900 },
      { date: 'Du 29 novembre au 06 décembre 2026', duree: '8 jours / 7 nuits', compagnie: 'Turkish Airlines', prix: 139900 }
    ],
    pricingGroups: [
      {
        title: 'Option 1 : Hôtel Martinenz Istanbul',
        note: 'Centre-ville · petit-déjeuner inclus',
        periods: [
          {
            label: 'Tarifs par personne',
            tarifs: [
              { label: 'Adulte en chambre double', prix: 139900 },
              { label: 'Chambre individuelle', prix: 193000 },
              { label: 'Enfant de 6 à 12 ans', prix: 118000 },
              { label: 'Enfant de 2 à 5 ans', prix: 85000 },
              { label: 'Bébé (< 2 ans)', prix: 25000 }
            ]
          }
        ]
      },
      {
        title: 'Option 2 : Sorriso Hotel Istanbul ⭐⭐⭐⭐',
        note: 'Hôtel 4 étoiles au centre-ville · buffet petit-déjeuner inclus',
        periods: [
          {
            label: 'Tarifs par personne',
            tarifs: [
              { label: 'Adulte en chambre double', prix: 145000 },
              { label: 'Chambre individuelle', prix: 199000 },
              { label: 'Enfant de 6 à 12 ans', prix: 118000 },
              { label: 'Enfant de 2 à 5 ans', prix: 85000 },
              { label: 'Bébé (< 2 ans)', prix: 25000 }
            ]
          }
        ]
      }
    ],
    hotels: [
      {
        nom: 'Hotel Martinenz Istanbul',
        ville: 'Istanbul centre-ville',
        etoiles: 4,
        formule: 'Petit-déjeuner inclus',
        images: ['assets/img/hotels/martinenz-istanbul-1.jpg']
      },
      {
        nom: 'Sorriso Hotel Istanbul',
        ville: 'Istanbul centre-ville',
        etoiles: 4,
        formule: 'Petit-déjeuner buffet inclus',
        images: []
      }
    ],
    voyageurs: 'Voyage organisé en groupe',
    resume: '8 jours / 7 nuits à Istanbul avec Turkish Airlines, hôtel au choix, +22 excursions et 2 cadeaux exclusifs offerts !',
    description: "Offrez-vous une escapade inoubliable au cœur de la Turquie avec Access Tourisme ! Découvrez les trésors historiques d’Istanbul, ses quartiers emblématiques, ses paysages magnifiques et profitez d’un programme exceptionnel de plus de 22 excursions et visites touristiques, avec hébergement au choix (Hôtel Martinenz ou Sorriso Hotel 4★).\n\n🎁 2 CADEAUX OFFERTS PAR L’AGENCE :\n• Excursion nature à Maşukiye & Sapanca\n• Soirée dîner-spectacle Layali Chamia avec dîner inclus !",
    inclus: [
      'Billet d’avion aller-retour avec Turkish Airlines',
      'Hébergement pendant 7 nuits dans l’hôtel de votre choix',
      'Petits-déjeuners (buffet au Sorriso Hotel)',
      'Transferts et déplacements prévus au programme en autocar moderne',
      'Plus de 22 excursions et visites touristiques guidées',
      'Guides touristiques professionnels',
      'Traitement du dossier de visa offert par l’agence',
      'Prise de rendez-vous pour le visa offerte par l’agence',
      '🎁 CADEAU 1 : Excursion offerte à Maşukiye & Sapanca',
      '🎁 CADEAU 2 : Soirée Layali Chamia avec dîner inclus',
      'Journée complète aux îles des Princes avec bateau privé et déjeuner inclus',
      'Visites culturelles : Mosquée Bleue, quartier coloré de Balat, principaux monuments',
      'Shopping au centre commercial Olivium'
    ],
    nonInclus: [
      'Frais de visa (non inclus ; exemption selon âge et passeport)',
      'Billets d’entrée à Sainte-Sophie et à l’Aquarium de Florya',
      'Déjeuners et dîners non mentionnés',
      'Dépenses personnelles'
    ],
    programme: [
      { jour: 'Jour 1', titre: 'Arrivée à Istanbul', detail: 'Accueil chaleureux à l’aéroport par notre équipe, transfert vers votre hôtel, installation dans les chambres et temps libre pour une première immersion.' },
      { jour: 'Jour 2', titre: 'Monuments historiques & Mosquée Bleue', detail: 'Découverte des principaux joyaux architecturaux de la cité impériale, visite de la célèbre Mosquée Bleue et découverte extérieure de Sainte-Sophie.' },
      { jour: 'Jour 3', titre: 'Quartier coloré de Balat & Bosphore', detail: 'Balade pittoresque dans les ruelles pavées et maisons colorées de Balat, visite des quartiers historiques et temps libre au bord du Bosphore.' },
      { jour: 'Jour 4', titre: 'Îles des Princes en bateau privé avec déjeuner', detail: 'Journée d’évasion en mer de Marmara sur les îles des Princes avec traversée en bateau privé et délicieux déjeuner inclus.' },
      { jour: 'Jour 5', titre: '🎁 Excursion offerte à Maşukiye & Lac Sapanca', detail: 'Magnifique journée au vert offerte par Access Tourisme : paysages de montagne à Maşukiye, cascades rafraîchissantes et rives paisibles du lac de Sapanca.' },
      { jour: 'Jour 6', titre: 'Aquarium de Florya & Shopping Olivium', detail: 'Visite du spectaculaire aquarium de Florya en bord de mer, suivie d’une après-midi shopping au centre commercial réputé Olivium Outlet.' },
      { jour: 'Jour 7', titre: 'Journée libre & 🎁 Soirée Layali Chamia avec dîner', detail: 'Temps libre pour vos derniers achats au Grand Bazar ou sur l’avenue Istiklal. En soirée, profitez de notre second cadeau : une grandiose soirée spectacle Layali Chamia avec dîner offert.' },
      { jour: 'Jour 8', titre: 'Retour en Algérie', detail: 'Transfert organisé de l’hôtel vers l’aéroport d’Istanbul et vol retour avec Turkish Airlines.' }
    ],
    infos: {
      visa: 'Traitement du dossier et prise de rendez-vous offerts. Frais consulaires de visa non inclus (conditions d’exemption selon l’âge et la nationalité).',
      aPrevoir: 'Passeport valide au moins 6 mois. Téléphone / WhatsApp réservations : +213 561 63 26 26.'
    },
    populaire: true
  },

  /* ---------------------------- AZERBAÏDJAN --------------------------- */
  {
    id: 'azerbaidjan-decembre-2026',
    destination: 'Bakou, Gabala & Sheki',
    pays: 'Azerbaïdjan',
    categorie: 'Asie',
    image: 'assets/img/destinations/azerbaidjan.jpg',
    duree: '8 jours / 7 nuits',
    depart: 'Du 19 au 26 décembre 2026 — Vol Turkish Airlines & Visa inclus',
    prix: 218000,
    pricing: [
      { label: 'Tarif par personne (à partir de)', prix: 218000 }
    ],
    departures: [
      { date: 'Du 19 au 26 décembre 2026', duree: '8 jours / 7 nuits', compagnie: 'Turkish Airlines', statut: 'Confirmé', prix: 218000 }
    ],
    hotels: [
      {
        nom: 'Parkside Hotel',
        ville: 'Bakou',
        etoiles: 4,
        formule: '5 nuits · Petit-déjeuner inclus',
        images: ['assets/img/hotels/parkside-baku-1.jpg']
      },
      {
        nom: 'Karvansaray Spa Hotel',
        ville: 'Gabala',
        etoiles: 4,
        formule: '2 nuits · Petit-déjeuner inclus',
        images: ['assets/img/hotels/karvansaray-gabala-1.jpg']
      }
    ],
    voyageurs: 'Circuit organisé tout confort',
    resume: '8 jours / 7 nuits entre la capitale futuriste Bakou et les sommets de Gabala et Sheki. Vol Turkish Airlines et visa électronique inclus !',
    description: "Access Tourisme vous invite à découvrir le charme de l’Azerbaïdjan entre modernité, histoire et paysages naturels à couper le souffle ! Du 19 au 26 décembre 2026, profitez d’un séjour de 8 jours / 7 nuits avec hébergement 4 étoiles (5 nuits à Bakou au Parkside Hotel et 2 nuits à Gabala au Karvansaray Spa Hotel) avec petits-déjeuners inclus, vols Turkish Airlines, visa électronique et transferts.",
    inclus: [
      'Vol international assuré par Turkish Airlines',
      'Visa électronique pour l’Azerbaïdjan inclus dans le tarif',
      '7 nuits d’hébergement en hôtels 4 étoiles avec petit-déjeuner :',
      '• 5 nuits à Bakou : Parkside Hotel 4⭐',
      '• 2 nuits à Gabala : Karvansaray Spa Hotel 4⭐',
      'Accueil personnalisé à l’aéroport et tous les transferts prévus',
      'Excursions à Bakou : Place des Martyrs, Flame Towers, Musée du Tapis, boulevard maritime de la mer Caspienne, Petite Venise et centre commercial Deniz Mall',
      'Visite historique de la vieille ville d’Icherisheher et promenade sur la rue animée Nizami',
      'Excursion à Gabala : visite de la mosquée historique Juma de Chamakhi (fondée en 743)',
      'Découverte de la ville impériale de Sheki, visite de son célèbre palais historique et des cascades féeriques de Khal-Khal',
      'Excursion au site préhistorique de Gobustan, gravures rupestres et volcans de boue',
      'Visite du Centre culturel emblématique Heydar Aliyev, musée de l’automobile et shopping au Ganjlik Mall'
    ],
    nonInclus: [
      'Remontées mécaniques et téléphérique au complexe touristique de Tufandag (activité facultative)',
      'Activités sportives à Sheki (tir sportif, ski, balades à vélo en forêt)',
      'Visites facultatives : montagne de feu Yanar Dag et temple du feu Ateshgah',
      'Déjeuners et dîners non inclus au programme',
      'Dépenses personnelles et pourboires'
    ],
    programme: [
      {
        jour: 'Jour 1',
        titre: 'Arrivée à Bakou',
        detail: 'Accueil chaleureux à l’aéroport international Heydar Aliyev par notre équipe locale. Transfert privé vers votre hôtel 4★ Parkside Hotel, installation dans les chambres et première nuit de repos.'
      },
      {
        jour: 'Jour 2',
        titre: 'Découverte de Bakou la majestueuse',
        detail: 'Visite de la Place des Martyrs offrant une vue imprenable sur la baie. Découverte du parc paysager et des célèbres Flame Towers (Tours de Flammes). Visite guidée du Musée national du Tapis, agréable promenade sur la corniche bordant la mer Caspienne, visite du centre commercial ultramoderne Deniz Mall et découverte de la féerique Petite Venise.'
      },
      {
        jour: 'Jour 3',
        titre: 'Gabala – Nature, Histoire et Détente',
        detail: 'Départ en direction de Gabala au pied du Grand Caucase. En route, visite de la majestueuse mosquée Juma de Chamakhi, l’une des plus anciennes du monde musulman (fondée en 743). Arrivée à Gabala, possibilité de monter en téléphérique au complexe touristique de Tufandag (facultatif). Installation au somptueux Karvansaray Spa Hotel 4★.'
      },
      {
        jour: 'Jour 4',
        titre: 'Découverte de Sheki, cascades et palais des Khans',
        detail: 'Excursion vers la ville historique de Sheki au pied des montagnes. Découverte du splendide Palais d’été des Khans de Sheki aux vitraux chatoyants. Promenade dans le centre historique et route vers les magnifiques cascades naturelles de Khal-Khal. Activités récréatives facultatives (tir, balades en forêt).'
      },
      {
        jour: 'Jour 5',
        titre: 'Retour vers Bakou & La vieille ville (Icherisheher)',
        detail: 'Retour vers la capitale Bakou. Exploration pédestre au cœur de la vieille ville fortifiée (Icherisheher), classée au patrimoine mondial de l’UNESCO, avec ses ruelles pittoresques et ses artisans. Soirée animée sur la prestigieuse rue piétonne Nizami.'
      },
      {
        jour: 'Jour 6',
        titre: 'Merveilles de Gobustan & Volcans de boue',
        detail: 'Visite du site archéologique de Gobustan abritant de millénaires gravures rupestres préhistoriques. Découverte du phénomène géologique exceptionnel des volcans de boue bouillonnante.'
      },
      {
        jour: 'Jour 7',
        titre: 'Les incontournables de Bakou & Shopping',
        detail: 'Visite du chef-d’œuvre d’architecture contemporaine signé Zaha Hadid : le Centre culturel Heydar Aliyev et son musée de l’automobile. Découverte facultative de la montagne éternellement enflammée de Yanar Dag et du temple du feu zoroastrien Ateshgah. Promenade dans les bazars traditionnels et shopping au grand centre commercial Ganjlik Mall.'
      },
      {
        jour: 'Jour 8',
        titre: 'Départ et vol retour',
        detail: 'Petit-déjeuner à l’hôtel, transfert organisé vers l’aéroport de Bakou et vol retour vers l’Algérie avec Turkish Airlines.'
      }
    ],
    infos: {
      visa: 'Visa électronique inclus dans le tarif du voyage (obtenu directement par notre agence).',
      aPrevoir: 'Passeport valide au moins 6 mois. Prévoir vêtements chauds d’hiver pour les soirées et le Caucase. Réservations WhatsApp : +213 561 63 26 26.'
    },
    populaire: true
  },

  /* ----------------------------- MALAISIE ----------------------------- */
  {
    id: 'malaisie-kl-langkawi-2026',
    destination: 'Kuala Lumpur & Langkawi',
    pays: 'Malaisie',
    categorie: 'Asie',
    image: 'assets/img/destinations/malaisie.jpg',
    duree: '9 jours / 8 nuits',
    depart: 'Novembre & Décembre 2026 — Vols directs Air Algérie',
    prix: 230000,
    pricing: [
      { label: 'Tarif par personne (à partir de)', prix: 230000 }
    ],
    departures: [
      { date: 'Du 25/11/2026 au 03/12/2026', duree: '9 jours / 8 nuits', compagnie: 'Air Algérie (Vol direct)', prix: 230000 },
      { date: 'Du 18/12/2026 au 26/12/2026', duree: '9 jours / 8 nuits', compagnie: 'Air Algérie (Vol direct)', prix: 230000 },
      { date: 'Du 25/12/2026 au 04/01/2027', duree: '11 jours / 10 nuits (Nouvel An)', compagnie: 'Air Algérie (Vol direct)', prix: 230000 }
    ],
    hotels: [
      {
        nom: 'Hôtels de standing 4★ et 5★',
        ville: 'Kuala Lumpur & Langkawi',
        etoiles: 5,
        formule: 'Petit-déjeuner buffet inclus',
        images: ['assets/img/hotels/wyndham-suites-klcc-1.jpg', 'assets/img/hotels/pelangi-beach-1.jpg']
      }
    ],
    voyageurs: 'Séjour combiné ville moderne & paradis tropical',
    resume: 'Entre gratte-ciels spectaculaires et plages paradisiaques : Kuala Lumpur & Langkawi avec vols Air Algérie et hôtels 4★/5★.',
    description: "Access Tourisme vous invite en Malaisie pour un voyage inoubliable combinant l’énergie palpitante de la capitale Kuala Lumpur et la quiétude des plages de rêve de l’île de Langkawi. Vols assurés avec Air Algérie, hébergement en hôtels 4 et 5 étoiles avec petit-déjeuner inclus, tous transferts aéroport-hôtel-aéroport, excursions incontournables et assistance d’un guide sur place.",
    inclus: [
      'Vol international aller-retour avec la compagnie nationale Air Algérie',
      'Hébergement en hôtels 4★ et 5★ à Kuala Lumpur et à Langkawi',
      'Petits-déjeuners inclus durant tout le séjour',
      'Tous les transferts (Aéroport / Hôtel / Aéroport et transferts inter-îles)',
      'Programme d’excursions et de visites incluses',
      'Guides touristiques et assistance continue sur place'
    ],
    nonInclus: [
      'Repas de midi et dîners non mentionnés',
      'Activités nautiques ou excursions optionnelles',
      'Dépenses personnelles et pourboires'
    ],
    programme: [
      {
        jour: 'Kuala Lumpur',
        titre: 'Ville moderne et dynamique',
        detail: 'Immersion au cœur de la capitale malaise : découverte des célèbres Tours jumelles Petronas, de la tour KL Menara, shopping dans les gigantesques galeries de Bukit Bintang et visite culturelle des grottes de Batu (Batu Caves).'
      },
      {
        jour: 'Langkawi',
        titre: 'Plages paradisiaques et nature luxuriante',
        detail: 'Séjour balnéaire sur l’archipel enchanteur de Langkawi : détente sur le sable blanc, traversée en téléphérique SkyCab avec vue panoramique sur la mer d’Andaman, découverte des mangroves et croisières vers les îlots voisins.'
      }
    ],
    infos: {
      visa: 'Exemption de visa pour les ressortissants algériens (séjour touristique jusqu’à 90 jours avec passeport valide).',
      aPrevoir: 'Passeport en cours de validité d’au moins 6 mois. Réservations par téléphone ou WhatsApp au +213 561 63 26 26.'
    },
    populaire: true
  }

];

/* Ne rien modifier en dessous de cette ligne. */
window.OFFRES = OFFRES;
