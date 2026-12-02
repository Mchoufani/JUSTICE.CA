// Contenu du panneau (genere depuis l'ancien panneau.pyw).
const DATA = {
 "PROV": {
  "Canada — fédéral": [
   "CA",
   "https://laws-lois.justice.gc.ca/fra/lois/"
  ],
  "Hansard — débats fédéraux": [
   "",
   "https://www.noscommunes.ca/fr"
  ],
  "Cour suprême du Canada": [
   "",
   "https://decisions.scc-csc.ca/scc-csc/fr/nav.do"
  ],
  "Québec": [
   "QC",
   "https://www.legisquebec.gouv.qc.ca/fr"
  ],
  "Ontario": [
   "ON",
   "https://www.ontario.ca/fr/lois"
  ],
  "Colombie-Britannique": [
   "BC",
   "https://www.bclaws.gov.bc.ca/"
  ],
  "Alberta": [
   "AB",
   "https://kings-printer.alberta.ca/"
  ],
  "Saskatchewan": [
   "SK",
   "https://publications.saskatchewan.ca/"
  ],
  "Manitoba": [
   "MB",
   "https://web2.gov.mb.ca/laws/"
  ],
  "Nouveau-Brunswick": [
   "NB",
   "https://laws.gnb.ca/fr/"
  ],
  "Nouvelle-Écosse": [
   "NS",
   "https://nslegislature.ca/legislative-business/bills-statutes"
  ],
  "Île-du-Prince-Édouard": [
   "PE",
   "https://www.princeedwardisland.ca/en/legislation"
  ],
  "Terre-Neuve-et-Labrador": [
   "NL",
   "https://www.assembly.nl.ca/legislation/"
  ],
  "Yukon": [
   "YT",
   "https://laws.yukon.ca/"
  ],
  "Territoires du Nord-Ouest": [
   "NT",
   "https://www.justice.gov.nt.ca/en/legislation/"
  ],
  "Nunavut": [
   "NU",
   "https://www.nunavutlegislation.ca/fr"
  ]
 },
 "GROUPES": [
  [
   "",
   "#3ddc84",
   [
    "Canada — fédéral"
   ]
  ],
  [
   "QUÉBEC — DROIT CIVIL (Code civil du Québec)",
   "#f5c518",
   [
    "Québec"
   ]
  ],
  [
   "COMMON LAW — COUR D'APPEL PROPRE",
   "#4cc9f0",
   [
    "Ontario",
    "Saskatchewan",
    "Manitoba",
    "Nouveau-Brunswick",
    "Nouvelle-Écosse",
    "Île-du-Prince-Édouard",
    "Terre-Neuve-et-Labrador"
   ]
  ],
  [
   "COMMON LAW — MÊMES JUGES D'APPEL QUE LA C.-B.",
   "#4cc9f0",
   [
    "Colombie-Britannique",
    "Yukon"
   ]
  ],
  [
   "COMMON LAW — MÊMES JUGES D'APPEL QUE L'ALBERTA",
   "#4cc9f0",
   [
    "Alberta",
    "Territoires du Nord-Ouest",
    "Nunavut"
   ]
  ]
 ],
 "REFERENCES": [
  [
   "Lois du Canada",
   "#3ddc84",
   "https://laws-lois.justice.gc.ca/fra/",
   "https://laws-lois.justice.gc.ca/Recherche/Recherche.aspx?txtS3archA11={q}&ddC0nt3ntTyp3=Lois",
   "Lois du Canada\n• Lois fédérales, écrites par le Parlement du Canada.\n• S'appliquent partout au Canada.\n• Texte officiel, à jour (Justice Canada)."
  ],
  [
   "LégisQuébec",
   "#f5c518",
   "https://www.legisquebec.gouv.qc.ca/fr",
   "https://www.legisquebec.gouv.qc.ca/fr/resultat?commande=recherche&typerecherche=tout&typerecherchetitre=tous&corpus=tout&corpusType=c&langCont=fr&fragment={q}&titrecourt=&base=base",
   "LégisQuébec\n• Lois et règlements du Québec, écrits par l'Assemblée nationale.\n• S'appliquent au Québec.\n• Texte officiel, à jour (Publications du Québec)."
  ],
  [
   "Cour suprême du Canada",
   "#4cc9f0",
   "https://decisions.scc-csc.ca/scc-csc/fr/nav.do",
   "https://decisions.scc-csc.ca/scc-csc/fr/d/s/index.do?cont={q}&ref=&d1=&d2=&p=&j=&typ=&d=&col=&su=&or=",
   "Cour suprême du Canada\n• Plus haut tribunal du Canada.\n• N'écrit pas les lois.\n• Interprète les lois.\n• Décide quelle interprétation doit être appliquée.\n• Ses décisions lient généralement tous les tribunaux canadiens."
  ]
 ],
 "MOTS": {
  "Code criminel": "crime criminel vol voler fraude fraudeur arnaque escroquerie agression voies de fait menace harcelement arrestation arrete casier accusation accuse plainte police",
  "Justice pénale pour adolescents": "adolescent jeune mineur enfant ado",
  "Drogues et substances": "drogue cannabis cocaine stupefiant possession trafic",
  "Divorce": "divorce divorcer separation separe garde enfant pension alimentaire couple conjoint",
  "Citoyenneté": "citoyen citoyennete passeport naturalisation",
  "Banques": "banque bancaire compte virement interac fraude carte credit debit pret hypotheque cheque argent remboursement transfert",
  "Faillite et insolvabilité": "faillite dette dettes creancier insolvabilite proposition syndic",
  "Assurance-emploi": "chomage assurance emploi travail perdu congedie renvoye mise a pied maternite maladie",
  "Impôt sur le revenu": "impot impots taxe revenu declaration arc remboursement",
  "Brevets": "brevet invention inventer",
  "Droit d'auteur": "droit auteur copie musique livre photo plagiat",
  "Pensions : RPC": "pension retraite rpc",
  "Pensions : RRQ": "pension retraite rrq rentes",
  "Sécurité de la vieillesse": "vieillesse retraite aine aines vieux",
  "Immigration (fédéral)": "immigration immigrant refugie visa residence permanente permis travail etude",
  "Immigration au Québec": "immigration immigrant csq selection",
  "Agriculture": "agriculture agricole cultivateur",
  "Constitution 1867": "constitution competence federal provincial",
  "Propriété et droits civils": "contrat propriete maison bail loyer locataire proprietaire vente achat voisin dommage responsabilite remboursement argent",
  "Tribunaux, procédure civile": "tribunal cour poursuite poursuivre petites creances juge procedure reclamation norwich",
  "Amendes des lois provinciales": "amende contravention ticket constat infraction",
  "Municipalités": "ville municipalite municipal cour municipale taxe fonciere",
  "Hôpitaux": "hopital sante soins medecin",
  "Prisons provinciales": "prison detention detenu",
  "Compagnies provinciales": "compagnie entreprise societe incorporation dissolution dissoute registraire",
  "Célébration du mariage": "mariage marier",
  "Ressources naturelles": "mine mines foret energie",
  "Éducation": "ecole education etudiant",
  "Charte des droits (Québec)": "droits liberte discrimination charte",
  "Charte canadienne": "droits liberte charte",
  "Droits de la personne (fédéral)": "discrimination droits",
  "Déontologie des avocats": "avocat avocats",
  "Loi sur le Barreau": "avocat barreau",
  "Code des professions": "professionnel ordre professionnel",
  "Déontologie des policiers": "police policier policiere comportement",
  "Déontologie des juges": "juge",
  "Droit d'accès aux documents (Québec)": "acces document documents dossier information renseignements personnels demande copie organisme ville police nom",
  "Droit d'accès à l'information (fédéral)": "acces information document federal",
  "Droit à la divulgation de la preuve": "preuve preuves divulgation accuse",
  "Droits de la personne | CDPDJ, Québec": "plainte discrimination harcelement droits",
  "Droits de la personne | CCDP, fédéral": "plainte discrimination droits federal",
  "Un avocat": "plainte avocat",
  "Un policier": "plainte police policier ferme fermer fermeture dossier enquete deontologie",
  "Un juge (Québec)": "plainte juge",
  "Un juge (fédéral)": "plainte juge federal",
  "Accès refusé (Québec)": "acces refuse refus document dossier reponse delai depasse cai revision commission plainte plaintes plaindre porter",
  "Accès refusé (fédéral)": "acces refuse refus federal plainte plaintes plaindre porter",
  "Services publics": "plainte ministere gouvernement service public",
  "Preuve devant les tribunaux (fédéral)": "preuve preuves temoin temoignage document documents enregistrement video photo expertise tribunal",
  "Sécurité routière (Québec)": "route routiere auto voiture conduite conduire permis vitesse saaq vehicule infraction points demerite",
  "Constats d'infraction (Québec)": "constat constats contravention ticket amende infraction plaidoyer contester penal penale",
  "Interprétation des lois (Québec)": "interpretation interpreter sens texte intention legislateur ambiguite",
  "Interprétation des lois (fédéral)": "interpretation interpreter sens texte intention legislateur ambiguite",
  "Charte des Nations Unies": "onu nations unies international",
  "Déclaration universelle des droits de l'homme": "international droits humains homme universelle onu",
  "Pacte international, droits civils et politiques": "international pacte droits civils politiques onu",
  "Traités signés par le Canada": "traite traites international accord convention",
  "Cour internationale de Justice": "international cour haye etats",
  "ACEUM (Canada–États-Unis–Mexique)": "commerce economique accord libre echange alena usa etats unis mexique tarif douane",
  "AECG (Canada–Union européenne)": "commerce economique accord libre echange europe europeenne",
  "PTPGP (Asie-Pacifique)": "commerce economique accord libre echange asie pacifique",
  "Accords commerciaux (Québec)": "commerce economique accord quebec",
  "Renseignements, entreprises (Québec)": "vie privee renseignements personnels donnees protection loi 25 entreprise consentement",
  "Renseignements, entreprises (fédéral)": "vie privee renseignements personnels donnees protection lprpde pipeda entreprise",
  "Renseignements, gouvernement (fédéral)": "vie privee renseignements personnels donnees protection gouvernement",
  "RGPD (Union européenne)": "vie privee donnees protection europe gdpr rgpd",
  "Vie privée : porter plainte (fédéral)": "plainte vie privee renseignements donnees fuite"
 },
 "VIDES": [
  "a",
  "ai",
  "as",
  "au",
  "aux",
  "avec",
  "avoir",
  "ce",
  "ces",
  "cet",
  "cette",
  "comment",
  "d",
  "dans",
  "de",
  "des",
  "dois",
  "doit",
  "du",
  "elle",
  "elles",
  "en",
  "est",
  "est-ce",
  "et",
  "etre",
  "faire",
  "fait",
  "il",
  "ils",
  "j",
  "je",
  "l",
  "la",
  "le",
  "les",
  "leur",
  "leurs",
  "lui",
  "m",
  "ma",
  "me",
  "mes",
  "moi",
  "mon",
  "n",
  "ne",
  "nos",
  "notre",
  "nous",
  "on",
  "ou",
  "par",
  "pas",
  "peut",
  "peux",
  "plus",
  "pour",
  "pourquoi",
  "qu",
  "quand",
  "que",
  "quel",
  "quelle",
  "quelles",
  "quels",
  "qui",
  "quoi",
  "s",
  "sa",
  "sans",
  "se",
  "ses",
  "son",
  "sont",
  "sur",
  "t",
  "ta",
  "te",
  "tes",
  "ton",
  "tres",
  "tu",
  "un",
  "une",
  "veut",
  "veux",
  "vos",
  "votre",
  "vous",
  "y"
 ],
 "RANGEES": [
  [
   [
    "SOURCES OFFICIELLES — CANADA, 10 PROVINCES ET 3 TERRITOIRES",
    null
   ],
   [
    "1 · MÊME LOI PARTOUT AU CANADA — FÉDÉRAL (art. 91)",
    [
     [
      "DROIT CRIMINEL (fédéral)",
      "#3ddc84",
      [
       [
        "o",
        "Code criminel",
        "91(27)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/c-46/"
        }
       ],
       [
        "o",
        "Justice pénale pour adolescents",
        "91(27)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/y-1.5/"
        }
       ],
       [
        "o",
        "Drogues et substances",
        "91(27)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/c-38.8/"
        }
       ]
      ]
     ],
     [
      "FAMILLE & CITOYENNETÉ",
      "#ff5c8a",
      [
       [
        "o",
        "Divorce",
        "91(26)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/d-3.4/"
        }
       ],
       [
        "o",
        "Citoyenneté",
        "91(25)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/c-29/"
        }
       ]
      ]
     ],
     [
      "ARGENT & COMMERCE",
      "#ff9f1c",
      [
       [
        "o",
        "Banques",
        "91(15)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/b-1.01/"
        }
       ],
       [
        "o",
        "Faillite et insolvabilité",
        "91(21)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/b-3/"
        }
       ],
       [
        "o",
        "Assurance-emploi",
        "91(2A)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/e-5.6/"
        }
       ],
       [
        "o",
        "Impôt sur le revenu",
        "91(3)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/i-3.3/"
        }
       ],
       [
        "o",
        "Brevets",
        "91(22)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/p-4/"
        }
       ],
       [
        "o",
        "Droit d'auteur",
        "91(23)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/c-42/"
        }
       ]
      ]
     ]
    ]
   ],
   [
    "3 · PARTAGÉ — FÉDÉRAL + PROVINCES (art. 94A, 95)",
    [
     [
      "MÊMES RÈGLES ENSEMBLE",
      "#ff5c8a",
      [
       [
        "o",
        "Pensions : RPC",
        "les 12 autres",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/c-8/"
        }
       ],
       [
        "o",
        "Pensions : RRQ",
        "Québec",
        {
         "url": "https://www.legisquebec.gouv.qc.ca/fr/document/lc/R-9"
        }
       ],
       [
        "o",
        "Sécurité de la vieillesse",
        "les 13",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/o-9/"
        }
       ],
       [
        "o",
        "Immigration (fédéral)",
        "les 13",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/i-2.5/"
        }
       ],
       [
        "o",
        "Immigration au Québec",
        "Québec",
        {
         "url": "https://www.legisquebec.gouv.qc.ca/fr/document/lc/I-0.2.1"
        }
       ],
       [
        "o",
        "Agriculture",
        "art. 95",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/const/page-3.html"
        }
       ],
       [
        "o",
        "Constitution 1867",
        "art. 91 à 95",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/const/page-3.html"
        }
       ]
      ]
     ]
    ]
   ]
  ],
  [
   [
    "2 · CHAQUE PROVINCE SA LOI (art. 92, 92A, 93)",
    [
     [
      "SUJETS PROVINCIAUX",
      "#f5c518",
      [
       [
        "o",
        "Propriété et droits civils",
        "92(13)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/const/page-3.html"
        }
       ],
       [
        "o",
        "Tribunaux, procédure civile",
        "92(14)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/const/page-3.html"
        }
       ],
       [
        "o",
        "Amendes des lois provinciales",
        "92(15)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/const/page-3.html"
        }
       ],
       [
        "o",
        "Municipalités",
        "92(8)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/const/page-3.html"
        }
       ],
       [
        "o",
        "Hôpitaux",
        "92(7)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/const/page-3.html"
        }
       ],
       [
        "o",
        "Prisons provinciales",
        "92(6)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/const/page-3.html"
        }
       ],
       [
        "o",
        "Compagnies provinciales",
        "92(11)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/const/page-3.html"
        }
       ],
       [
        "o",
        "Célébration du mariage",
        "92(12)",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/const/page-3.html"
        }
       ],
       [
        "o",
        "Ressources naturelles",
        "92A",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/const/page-3.html"
        }
       ],
       [
        "o",
        "Éducation",
        "93",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/const/page-3.html"
        }
       ]
      ]
     ]
    ]
   ],
   [
    "DROITS",
    [
     [
      "DROITS",
      "#3ddc84",
      [
       [
        "o",
        "Charte des droits (Québec)",
        "C-12",
        {
         "url": "https://www.legisquebec.gouv.qc.ca/fr/document/lc/C-12"
        }
       ],
       [
        "o",
        "Charte canadienne",
        "1982",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/const/page-12.html"
        }
       ],
       [
        "o",
        "Droits de la personne (fédéral)",
        "H-6",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/h-6/"
        }
       ],
       [
        "o",
        "Déontologie des avocats",
        "B-1, r. 3.1",
        {
         "url": "https://www.legisquebec.gouv.qc.ca/fr/document/rc/B-1,%20r.%203.1"
        }
       ],
       [
        "o",
        "Loi sur le Barreau",
        "B-1",
        {
         "url": "https://www.legisquebec.gouv.qc.ca/fr/document/lc/B-1"
        }
       ],
       [
        "o",
        "Code des professions",
        "C-26",
        {
         "url": "https://www.legisquebec.gouv.qc.ca/fr/document/lc/C-26"
        }
       ],
       [
        "o",
        "Déontologie des policiers",
        "P-13.1, r. 1",
        {
         "url": "https://www.legisquebec.gouv.qc.ca/fr/document/rc/P-13.1,%20r.%201"
        }
       ],
       [
        "o",
        "Déontologie des juges",
        "T-16, r. 1",
        {
         "url": "https://www.legisquebec.gouv.qc.ca/fr/document/rc/T-16,%20r.%201"
        }
       ]
      ]
     ],
     [
      "DROIT À L'INFORMATION & À LA PREUVE",
      "#ff9f1c",
      [
       [
        "o",
        "Droit d'accès aux documents (Québec)",
        "A-2.1",
        {
         "url": "https://www.legisquebec.gouv.qc.ca/fr/document/lc/A-2.1"
        }
       ],
       [
        "o",
        "Droit d'accès à l'information (fédéral)",
        "A-1",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/a-1/"
        }
       ],
       [
        "o",
        "Droit à la divulgation de la preuve",
        "R. c. Stinchcombe, [1991] 3 RCS 326",
        {
         "url": "https://decisions.scc-csc.ca/scc-csc/scc-csc/fr/item/808/index.do"
        }
       ],
       [
        "o",
        "Preuve devant les tribunaux (fédéral)",
        "Loi sur la preuve au Canada, C-5",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/c-5/"
        }
       ]
      ]
     ],
     [
      "ROUTE, CONSTATS & INTERPRÉTATION",
      "#4cc9f0",
      [
       [
        "o",
        "Sécurité routière (Québec)",
        "Code de la sécurité routière, C-24.2",
        {
         "url": "https://www.legisquebec.gouv.qc.ca/fr/document/lc/C-24.2"
        }
       ],
       [
        "o",
        "Constats d'infraction (Québec)",
        "Code de procédure pénale, C-25.1",
        {
         "url": "https://www.legisquebec.gouv.qc.ca/fr/document/lc/C-25.1"
        }
       ],
       [
        "o",
        "Interprétation des lois (Québec)",
        "Loi d'interprétation, I-16",
        {
         "url": "https://www.legisquebec.gouv.qc.ca/fr/document/lc/I-16"
        }
       ],
       [
        "o",
        "Interprétation des lois (fédéral)",
        "Loi d'interprétation, I-21",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/i-21/"
        }
       ]
      ]
     ]
    ]
   ],
   [
    "PLAINTES",
    [
     [
      "PORTER PLAINTE",
      "#ff5c8a",
      [
       [
        "o",
        "Droits de la personne",
        "CDPDJ, Québec",
        {
         "url": "https://www.cdpdj.qc.ca/fr"
        }
       ],
       [
        "o",
        "Droits de la personne",
        "CCDP, fédéral",
        {
         "url": "https://www.chrc-ccdp.gc.ca/fr"
        }
       ],
       [
        "o",
        "Un avocat",
        "Barreau du Québec",
        {
         "url": "https://www.barreau.qc.ca/fr/"
        }
       ],
       [
        "o",
        "Un policier",
        "Déontologie policière",
        {
         "url": "https://www.deontologie-policiere.gouv.qc.ca/"
        }
       ],
       [
        "o",
        "Un juge (Québec)",
        "Conseil de la magistrature",
        {
         "url": "https://conseildelamagistrature.qc.ca/"
        }
       ],
       [
        "o",
        "Un juge (fédéral)",
        "Conseil canadien de la magistrature",
        {
         "url": "https://cjc-ccm.ca/fr"
        }
       ],
       [
        "o",
        "Accès refusé (Québec)",
        "Commission d'accès",
        {
         "url": "https://www.cai.gouv.qc.ca/"
        }
       ],
       [
        "o",
        "Accès refusé (fédéral)",
        "Commissariat à l'information",
        {
         "url": "https://www.oic-ci.gc.ca/fr"
        }
       ],
       [
        "o",
        "Services publics",
        "Protecteur du citoyen",
        {
         "url": "https://protecteurducitoyen.qc.ca/fr"
        }
       ]
      ]
     ]
    ]
   ]
  ],
  [
   [
    "4 · INTERNATIONAL & PROTECTION DES RENSEIGNEMENTS",
    [
     [
      "TRAITÉS & DROITS HUMAINS",
      "#4cc9f0",
      [
       [
        "o",
        "Charte des Nations Unies",
        "ONU, 1945",
        {
         "url": "https://www.un.org/fr/about-us/un-charter/full-text"
        }
       ],
       [
        "o",
        "Déclaration universelle des droits de l'homme",
        "ONU, 1948",
        {
         "url": "https://www.un.org/fr/universal-declaration-human-rights/"
        }
       ],
       [
        "o",
        "Pacte international, droits civils et politiques",
        "ONU, 1966",
        {
         "url": "https://www.ohchr.org/fr/instruments-mechanisms/instruments/international-covenant-civil-and-political-rights"
        }
       ],
       [
        "o",
        "Traités signés par le Canada",
        "Recueil des traités",
        {
         "url": "https://www.treaty-accord.gc.ca/cts-rtc.aspx"
        }
       ],
       [
        "o",
        "Cour internationale de Justice",
        "La Haye",
        {
         "url": "https://www.icj-cij.org/fr"
        }
       ]
      ]
     ],
     [
      "ACCORDS ÉCONOMIQUES",
      "#3ddc84",
      [
       [
        "o",
        "ACEUM (Canada–États-Unis–Mexique)",
        "remplace l'ALENA",
        {
         "url": "https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/cusma-aceum/index.aspx?lang=fra"
        }
       ],
       [
        "o",
        "AECG (Canada–Union européenne)",
        "2017",
        {
         "url": "https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/ceta-aecg/overview-apercu.aspx?lang=fra"
        }
       ],
       [
        "o",
        "PTPGP (Asie-Pacifique)",
        "2018",
        {
         "url": "https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/cptpp-ptpgp/overview-apercu.aspx?lang=fra"
        }
       ],
       [
        "o",
        "Accords commerciaux (Québec)",
        "Québec.ca",
        {
         "url": "https://www.quebec.ca/entreprises-et-travailleurs-autonomes/commerce/accords-commerciaux"
        }
       ]
      ]
     ],
     [
      "PROTECTION DES RENSEIGNEMENTS",
      "#ff9f1c",
      [
       [
        "o",
        "Renseignements, entreprises (Québec)",
        "Loi 25, P-39.1",
        {
         "url": "https://www.legisquebec.gouv.qc.ca/fr/document/lc/P-39.1"
        }
       ],
       [
        "o",
        "Renseignements, entreprises (fédéral)",
        "LPRPDE, P-8.6",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/p-8.6/"
        }
       ],
       [
        "o",
        "Renseignements, gouvernement (fédéral)",
        "P-21",
        {
         "url": "https://laws-lois.justice.gc.ca/fra/lois/p-21/"
        }
       ],
       [
        "o",
        "RGPD (Union européenne)",
        "2016/679",
        {
         "url": "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679"
        }
       ],
       [
        "o",
        "Vie privée : porter plainte (fédéral)",
        "Commissariat à la vie privée",
        {
         "url": "https://www.priv.gc.ca/fr/"
        }
       ]
      ]
     ]
    ]
   ]
  ]
 ]
};
