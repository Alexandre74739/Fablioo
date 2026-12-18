import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient } from "../src/generated/prisma/client";

const projects: Prisma.ProjectUncheckedCreateInput[] = [
  {
    id: 1,
    slug: "recolteo",
    title: "Récoltéo",
    tag: "Application web de dons",
    description:
      "Récoltéo est une plateforme web qui connecte commerçants et associations pour transformer le gaspillage en solidarité pour une gestion simple, légale et durable des invendus.",
    details:
      "Récoltéo est né d'une idée simple : faciliter la rencontre entre celles et ceux qui ont besoin de dons, et celles et ceux qui veulent optimisé leur invendus. Développée durant une mission au sein de l'agence Phoenix pour Lucie Curtatone et ses associés, cette plateforme devait avant tout inspirer confiance grâce à un design aussi propre que sécurisé. Le travail a couvert l'ensemble du parcours : un système de paiement fiable avec Stripe, une base de données solide avec Supabase, et un accompagnement de bout en bout, en binôme avec un développeur junior, jusqu'à la remise des clés aux associés afin qu'ils puissent gérer et faire évoluer le projet.",
    tech: ["Next.js", "Tailwind CSS", "Supabase", "Stripe"],
    image: "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/recolteo/cover.png",
    siteUrl: "https://recolteo.vercel.app/",
    createdAt: new Date("2026-06-14T22:00:00.000Z"),
  },
  {
    id: 2,
    slug: "echiquier-martinerois",
    title: "Échiquier Martinerois",
    tag: "Site vitrine club sportif",
    description:
      "Le site d'un club d'échecs qui ne se contente pas de se présenter : il permet à chacun de rejouer et comprendre ses parties, comme avec un vrai coach, gratuitement et sans rien installer.",
    details:
      "Échiquier Martinerois est le nouveau site du club d'échecs de Saint-Martin-d'Hères. Le site devait avant tout donner envie de pousser la porte du club : présenter les cours, les tournois, la communauté... bref, donner envie. Mais il fallait aussi un vrai élément distinctif : la possibilité d'analyser ses parties en ligne, comme le ferait un moteur d'échecs, sans que le club n'ait à payer le moindre serveur pour ça. Le site s'appuie sur un CMS Sanity pour que le club garde la main sur son contenu, et embarque directement dans le navigateur des visiteurs un vrai moteur d'analyse (Stockfish).",
    tech: ["Next.js", "Tailwind CSS", "Sanity CMS", "Stockfish", "Framer Motion"],
    image:
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/echiquier-martinerois/cover.png",
    siteUrl: "https://echiquier-martinerois.com/",
    createdAt: new Date("2026-07-14T22:00:00.000Z"),
  },
  {
    id: 3,
    slug: "ticawa",
    title: "Ticawa",
    tag: "Application mobile (PWA)",
    description:
      "Ticawa conserve vos preuves d'achat, indique quelles garanties et assurances couvrent chaque produit et jusqu'à quand, puis vous prévient avant leur expiration. Perdez votre ticket, jamais vos droits.",
    details:
      "Ticawa part d'un constat tout bête : un ticket de caisse se perd bien avant la fin de la garantie, et sans preuve d'achat, la demande au SAV s'arrête là. L'application se glisse dans la poche, s'installe en un clic depuis le navigateur sur iPhone comme sur Android, et numérise chaque ticket ou facture directement sur le téléphone. Elle calcule ensuite les garanties qui couvrent le produit et envoie une notification avant l'échéance. Le tout pensé RGPD-frendly dès la conception : données hébergées en Europe, prestataires français en priorité, aucune ressource tierce chargée par les pages, et un coût de fonctionnement de 0 €. Une mascotte, Tico, accompagne l'utilisateur et réagit même aux gestes de la souris sur la page d'accueil.",
    tech: ["Nuxt", "Tailwind CSS", "PostgreSQL", "PWA", "Figma", "Tesseract.js"],
    image: "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/ticawa/cover.png",
    siteUrl: "https://ticawa.vercel.app/",
    createdAt: new Date("2026-09-30T22:00:00.000Z"),
  },
  {
    id: 4,
    slug: "cat-phishing",
    title: "Cat-phishing",
    tag: "Jeu de cartes et application web",
    description:
      "Un jeu de cartes d'ambiance sur la cybersécurité, où des chats se refilent un virus autour de la table, et une application avec 100 puzzles de code pour s'initier à l'algorithmique en guidant un chat en cubes.",
    details:
      "Cat-phishing est né d'un défi d'école : inventer un jeu entièrement en anglais pour l'English Game de My Digital School. À trois, on voulait un jeu dont on ressort avec une seule envie, rejouer : des parties de cartes nerveuses où des chats se refilent un virus, et une application posée au centre de la table qui fait office de maître du jeu. Lina Fil a dessiné les cartes et toute la direction artistique, Sabry Cheribet a porté le marketing et écrit les règles avec moi, et je me suis chargé du site, de l'application, de la vidéo de présentation et des deux affiches. Pour la présentation du concours, j'ai même glissé dans l'application un moyen de « pirater » l'écran en direct, comme dans la vidéo. C'est tout fiers qu'on a terminé dans le top 5 national du concours.",
    tech: ["Next.js", "Tailwind CSS", "React Three Fiber", "Motion", "MongoDB", "PWA"],
    image: "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/cat-phishing/cover-static.png",
    cardImage: "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/cat-phishing/cover.webp",
    siteUrl: "https://cat-phishing.vercel.app/",
    createdAt: new Date("2026-11-25T23:00:00.000Z"),
  },
  {
    id: 5,
    slug: "brain-twist-jam",
    title: "Brain Twist Jam",
    tag: "Site d'une game jam inter-écoles",
    description:
      "La game jam inter-écoles de Grenoble : deux semaines pour créer un jeu vidéo, seul ou à quatre, avec un thème révélé au lancement et trois twists qui viennent bousculer les projets en cours de route.",
    details:
      "Brain Twist Jam, c'est la game jam que j'organise avec Sabry Cheribet, avec le soutien de My Digital School Grenoble, pour réunir les écoles de l'agglomération autour d'un même défi : créer un jeu vidéo en deux semaines. J'en ai conçu toute l'identité, du logo en spirale dessiné à la main jusqu'à une charte graphique complète, puis le site qui fait vivre l'événement : préinscriptions seul ou en équipe, planning, actus, pages équipes, vitrine des jeux rendus sur itch.io et palmarès, avec un espace d'administration pour l'équipe d'organisation et le jury. Pour lancer la communication, j'ai aussi réalisé le teaser vidéo, filmé directement à partir des pages du site.",
    tech: ["Symfony", "Twig", "Tailwind CSS", "Stimulus", "PostgreSQL", "Vercel"],
    image: "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/brain-twist-jam/hero.png",
    siteUrl: "https://brain-twist-jam.vercel.app/",
    createdAt: new Date("2026-12-17T23:00:00.000Z"),
  },
];

const specifiqueProjects: Prisma.SpecifiqueProjectUncheckedCreateInput[] = [
  {
    id: 1,
    projectId: 1,
    contexte:
      "Les 4 associés avaient une idée de départ forte, mais pas encore de direction claire pour la concrétiser : ils savaient qu'ils voulaient créer une plateforme pour relier les commerçants et associations en générant des Cerfas, mais ne savaient pas par où commencer ni quelle forme lui donner. C'est en partant de cette intuition que Récoltéo a pris vie, durant une mission réalisée au sein de l'agence Phoenix. Mon rôle a été de transformer cette idée encore floue en une plateforme concrète, fiable et sécurisée, en les accompagnant à chaque étape jusqu'à une solution qu'ils peuvent gérer en autonomie.",
    objectifs:
      "Au-delà du code, l'enjeu était humain : donner confiance à un commerçant qui s'apprête à faire un geste qu'il n'a pas l'habitude de faire, pour des associations qu'il ne connaît peut-être pas encore. La mission s'est donc construite autour de quatre objectifs clairs, définis dès la note de cadrage : digitaliser le don d'invendus pour qu'un commerçant puisse le déclarer en quelques clics ; automatiser toute la valorisation fiscale, c'est-à-dire le calcul de la réduction d'impôt et la génération des documents officiels (Cerfa et reçu fiscal), sans aucune saisie manuelle ; coordonner les collectes en temps réel entre commerçants et associations en intégrant au passage Stripe pour les paiements ; et donner aux admin un véritable outil de pilotage de la plateforme. ",
    cibles:
      "Des particuliers qui ont envie de donner, et des porteurs de projets qui cherchent un coup de pouce pour avancer — mis en relation simplement, sans barrière technique entre les deux.",
    contraintes:
      "Manipuler de l'argent réel ne pardonne pas l'à-peu-près : chaque paiement devait être irréprochable, tout comme la génération des documents. Il fallait aussi transmettre un projet vivant à une équipe qui allait continuer de leur coté, et donc ne pas seulement livrer du code, mais m'assurer qu'il soit compris, documenté, et que les clients repartent avec les clés en main pour pouvoir le faire évoluer rapidement et sans souci.",
    resultats:
      "Récoltéo est fonctionnel et prêt à tourner : les dons passent, la base de données tient la route, et la génération des documents fiscaux fait le travail. Le projet n'est pas encore ouvert au public : il reste à l'équipe cliente à renseigner ses informations Stripe, et la liaison avec le nom de domaine reste à finaliser. Mais l'essentiel est là : un code solide et une passation pensée pour que chaque associé puisse reprendre la main en autonomie. C'est cette transmission, plus que les lignes de code, dont je suis le plus fier.",
    avant: [
      "Une belle idée, mais aucun outil pour la concrétiser.",
      "Aucun moyen sécurisé de récolter un don en ligne.",
      "Pas de mémoire technique des dons et des projets soutenus.",
    ],
    apres: [
      "Une plateforme vivante qui relie les commerçants et associations facilement.",
      "Des paiements fiables et sécurisés, grâce à Stripe.",
      "Une base de données Supabase solide, prête à grandir avec l'activité.",
      "Une équipe totalement ravie, en plus d'être autonome.",
    ],
    illustrations: [
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/recolteo/illustration1.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/recolteo/illustration4.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/recolteo/illustration3.png",
    ],
  },
  {
    id: 2,
    projectId: 2,
    contexte:
      "Le club d'échecs Échiquier Martinerois, à Saint-Martin-d'Hères, réunit des joueurs de tous âges et de tous niveaux, de Grenoble et de ses environs. Il ne lui manquait plus qu'une vitrine à la hauteur de cette communauté, pour remplacer l'ancien site conçu sur Blogspot, devenu inutile, peu référencé et au design vieillot. Le site devait aussi pouvoir être géré facilement par le président et le trésorier du club, sans compétences techniques particulières. Un projet qui me tenait particulièrement à cœur, puisque je joue moi aussi des échecs.",
    objectifs:
      "Le projet reposait sur quatre objectifs. D'abord, un meilleur référencement (SEO), pour que le club soit vraiment visible sur les moteurs de recherche, contrairement à l'ancien site, resté quasiment invisible. Ensuite, une direction artistique avec un design moderne qui donne réellement envie de pousser la porte (inspirée de la série Le Jeu de la Dame). Il fallait aussi offrir au président et au trésorier un moyen simple de modifier eux-mêmes les informations du site, sans dépendre d'un développeur pour la moindre mise à jour. Enfin, une partie blog et ateliers pensée pour être vraiment utile et convaincante.",
    cibles:
      "Les membres du club, qu'ils soient enfants, adolescents ou adultes, ainsi que toute personne à la recherche d'un club d'échecs sérieux et accueillant à Saint-Martin-d'Hères ou à Grenoble.",
    contraintes:
      "Faire tourner un moteur d'échecs professionnel dans le navigateur, sans aucun serveur, n'est pas simple. Il faut activer des réglages de sécurité avancés pour que le moteur calcule plus vite. Peu de sites vitrines osent mettre en place une configuration aussi pointue.",
    resultats:
      "Le club dispose désormais d'un site qu'il peut faire vivre seul, et d'un outil d'analyse de parties que beaucoup de clubs bien plus grands n'ont pas. Une vitrine à la hauteur de sa communauté, à Saint-Martin-d'Hères comme à Grenoble, portée par un meilleur référencement. Cerise sur le gâteau : le site attire aujourd'hui davantage de nouveaux visiteurs.",
    avant: [
      "Un ancien site sur Blogspot, peu référencé et au design vieillot.",
      "Un site sans réelle utilité et impossible à faire évoluer.",
      "Aucun moyen d'analyser ses parties d'échecs sans installer un logiciel dédié.",
      "Une communication limitée aux réseaux sociaux, sans espace propre au club pour les articles et les ateliers.",
    ],
    apres: [
      "Un site moderne et bien référencé, à la direction artistique soignée, inspirée du Jeu de la Dame.",
      "Un CMS Sanity qui permet au président et au trésorier de gérer le contenu seuls, sans compétences techniques.",
      "Un moteur d'analyse professionnel (Stockfish)  gartuit directement dans le navigateur.",
      "Une partie blog et ateliers pensée pour être vraiment utile aux membres du club.",
    ],
    illustrations: [
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/echiquier-martinerois/illustration1.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/echiquier-martinerois/illustration2.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/echiquier-martinerois/illustration3.png",
    ],
  },
  {
    id: 3,
    projectId: 3,
    contexte:
      "Qui garde encore ses tickets de caisse ? Et parmi ceux qui les gardent, qui sait que la garantie légale de conformité couvre deux ans, ou qu'une assurance casse souscrite le jour de l'achat court toujours ? Les droits existent, mais on les oublie, et je parle même pas de la preuve d'achat. Ticawa est né pour réunir tout cela au même endroit : les justificatifs, les garanties qui en découlent, et un rappel au bon moment.",
    objectifs:
      "Le projet reposait sur quatre objectifs. D'abord, numériser un ticket ou une facture PDF en une photo, avec une lecture automatique de la date, du prix et du magasin. Ensuite, afficher pour chaque produit les garanties et assurances qui le couvrent et leur date de fin, sans jargon juridique. Puis prévenir avant l'échéance, par notification sur le téléphone ou par e-mail. Enfin, une ligne rouge : informer et alerter, sans jamais faire de démarche à la place de l'utilisateur ni inventer un droit qui n'existe pas.",
    cibles:
      "Les 25-34 ans qui achètent régulièrement de l'électroménager, de l'électronique ou du mobilier, et qui veulent faire valoir leurs droits sans passer des heures à chercher une facture ou un article de loi.",
    contraintes:
      "Un cahier des charges exigeant : souveraineté et RGPD dès la conception (données dans l'UE, polices auto-hébergées, aucun appel externe qui ferait fuiter l'IP des visiteurs, export et suppression du compte à tout moment), un coût de 0 € en outils gratuits et open source, et une application mobile d'abord, prête à être empaquetée plus tard pour les stores avec Capacitor. La lecture des tickets devait donc tourner sur le téléphone lui-même (OCR en WebAssembly), et la sécurité être solide : protection CSRF, limitation de débit, sessions révocables, mots de passe hachés.",
    resultats:
      "Ticawa est une application complète, installable sur iPhone et Android directement depuis le navigateur donc venez vite la découvrir : scan des tickets sur l'appareil, suivi des garanties, notifications push, connexion par e-mail ou Google, et un espace compte qui respecte pleinement vos droits RGPD. Le tout pour un coût de fonctionnement nul, avec une identité visuelle douce et ludique portée par Tico, la mascotte créer entièrement sur Figma.",
    avant: [
      "Des preuves d'achats qui se perdent en quelques mois, bien avant la fin de la garantie.",
      "Des garanties légales et des assurances méconnues, donc rarement utilisées.",
      "Des factures éparpillées entre différents supports.",
    ],
    apres: [
      "Chaque preuve d'achat numérisée en une photo, lue directement sur le téléphone.",
      "Les garanties et assurances de chaque produit affichées avec leur date de fin.",
      "Une notification avant l'échéance, pour ne plus jamais laisser filer un droit.",
      "Des données hébergées en Europe, exportables et supprimables à tout moment.",
    ],
    illustrations: [
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/ticawa/illustration1.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/ticawa/illustration2.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/ticawa/illustration3.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/ticawa/illustration4.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/ticawa/illustration5.png",
    ],
  },
  {
    id: 4,
    projectId: 4,
    contexte:
      "Tout a commencé avec l'English Game, le concours national de My Digital School : un jeu à créer de A à Z, en anglais du premier mot de la règle au dernier bouton de l'application. Avec Lina et Sabry, on a choisi deux sujets qu'on croise sans toujours les comprendre. Pour le jeu de cartes, la cybersécurité : plutôt qu'un quiz de plus, on a caché le phishing et les cybermenaces dans des chats. Pour l'application, l'algorithmique : la logique qui se cache derrière chaque programme. Chaque famille de chats fait un clin d'œil à un hacker célèbre, comme Meownymous pour Anonymous, et chaque carte action porte le nom d'une attaque ou d'une défense, comme le Furr-wall pour le pare-feu ou le Paws-word pour le mot de passe.",
    objectifs:
      "Un seul objectif, mais exigeant : rendre le jeu de cartes comme l'application les plus fun et les plus addictifs possible. Autour de la table, des parties de 15 minutes, de 3 à 6 joueurs : on appelle une famille de chats, le plus rapide pose sa carte, et pendant ce temps la bombe Cat-ware passe de joueur en joueur sur l'application, jusqu'à exploser sur l'un d'eux. Sur l'écran, une deuxième aventure pour s'initier à l'algorithmique : 100 puzzles de code répartis en 10 parcours, où l'on assemble des blocs façon Scratch (avancer, tourner, répéter, vérifier) pour guider un chat en cubes jusqu'au trésor, en sautant par-dessus la lave et en esquivant les virus. Chaque étoile gagnée débloque des tenues pour personnaliser son chat dans l'espace Cosplay. En cours de route, on a aussi fait des choix pour rendre le jeu accessible au plus grand nombre : il s'ouvre d'un simple QR code et s'installe depuis le navigateur, sans passer par un store.",
    cibles:
      "Les joueurs dès 12 ans, en famille, entre amis ou en classe, sans avoir besoin de s'y connaître en cybersécurité ni de savoir coder. Et tous ceux qui cherchent un support pour aborder ces sujets autrement : animateurs, enseignants ou parents.",
    contraintes:
      "La vraie contrainte était humaine : le jeu devait être accessible et surtout réellement utilisable par des personnes TDAH. Il a été testé par deux d'entre elles, qui n'aimaient pourtant ni le développement ni l'algorithmique, et qui l'ont validé. Autre défi : le jeu physique et l'application devaient former un seul et même jeu. L'application ne remplace pas les cartes, elle arbitre la partie (qui tient la bombe, qui joue, qui saute) sur un unique téléphone partagé par toute la table. Enfin, pensé à 100 % en anglais pour le concours, le jeu a ensuite été traduit en français pour pouvoir le faire jouer partout.",
    resultats:
      "Cat-phishing a terminé dans le top 5 national de l'English Game. Avant même son lancement, une première version a été testée le 21 novembre 2026 à la maison de quartier Paul Bert, à Saint-Martin-d'Hères : les parents ont parlé d'un jeu très addictif, qui fait travailler la mémoire. À l'école, les testeurs ont été conquis, autant par les parties de cartes que par le mode code, jugé aussi éducatif qu'addictif. Mon responsable pédagogique a même passé la semaine, de son plein gré, à venir à bout des niveaux. Et l'histoire continue : après le concours, j'ai ajouté l'impression des cartes directement depuis l'application, et le jeu va devenir le support de mes animations jeux vidéo à la maison de quartier Paul Bert, et Sabry et moi préparons notre candidature au concours national de prototypes de jeux de société du réseau des Crous.",
    avant: [
      "La cybersécurité, un sujet qu'on évite parce qu'il fait peur ou qu'il ennuie.",
      "Des notions comme le pare-feu ou le logiciel espion, abstraites pour la plupart des gens.",
      "L'algorithmique, souvent réservée à ceux qui osent déjà se lancer dans le code.",
    ],
    apres: [
      "Un jeu de cartes de 15 minutes où chaque chat incarne une vraie cybermenace.",
      "Une application qui arbitre la partie sur un seul téléphone, à ouvrir d'un QR code.",
      "100 puzzles en 3D pour s'initier à l'algorithmique : séquences, boucles et conditions.",
      "Un top 5 national à l'English Game, et des testeurs qui en redemandent.",
    ],
    illustrations: [
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/cat-phishing/illustration1.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/cat-phishing/illustration2.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/cat-phishing/home-hero.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/cat-phishing/home-virus.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/cat-phishing/home-cards.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/cat-phishing/cosplay-unlocked.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/cat-phishing/flyer.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/cat-phishing/poster.png",
    ],
    video: "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/cat-phishing/hack.mp4",
  },
  {
    id: 5,
    projectId: 5,
    contexte:
      "Tout est parti d'une déception. En B2, My Digital School a organisé une game jam entre ses 17 campus, et notre équipe n'a pas été qualifiée. Plutôt que d'en rester là, avec Sabry Cheribet, on a eu envie de prolonger l'aventure à notre façon, en approfondissant tout ce qu'on avait appris pendant ce concours. À Grenoble, les écoles du numérique forment chacune des développeurs, des designers ou des profils marketing, mais leurs étudiants ont rarement l'occasion de créer ensemble. La Brain Twist Jam veut leur offrir ce terrain de jeu, ouvert aussi à ceux qui ne sont pas étudiants. My Digital School Grenoble nous soutient et accueille sur place ceux qui préfèrent ne pas travailler de chez eux, et cinq écoles se sont jointes à l'aventure : My Digital School, Studio M, Pigier, MBway et IPAC Bachelor Factory. Le nom résume le concept : « Brain » pour les idées, « Twist » pour le retournement de situation, puisque les règles changent pendant que les équipes créent.",
    objectifs:
      "On voulait monter un projet utile à tout le monde : les étudiants repartent avec un vrai projet concret à montrer, les entreprises partenaires se font connaître et repèrent leurs futures recrues, et tout ça dans la bonne humeur. Le site, lui, devait d'abord donner envie de s'inscrire, puis accompagner chaque participant du premier clic jusqu'au podium. On s'y inscrit seul, à plusieurs ou en cherchant encore son équipe, et un simple code d'invitation suffit pour rejoindre ses coéquipiers. Le jour J, le thème apparaît tout seul, puis les trois twists tombent au fil de la jam, en même temps sur le site et sur le Discord. Pendant ces deux semaines, chacun suit le planning, lit les actus et découvre les autres équipes. Une fois déposés sur itch.io, les jeux arrivent directement dans une vitrine où tout le monde peut jouer, commenter et réagir, avant que le jury ne désigne le podium et ses cinq badges. Côté coulisses, un espace d'administration nous permet de gérer les inscrits, les équipes, le jury, les partenaires et les dates de chaque édition, pour que le site revienne chaque année.",
    cibles:
      "Les étudiants de l'agglomération grenobloise, de 18 à 25 ans pour la plupart, mais aussi les salariés, freelances, autodidactes ou simples curieux : la jam est ouverte à tous. Trois profils y sont attendus au même niveau, le développement, le design et le marketing, et un débutant doit s'y sentir aussi bienvenu qu'un développeur confirmé.",
    contraintes:
      "Le budget était nul : tout le site tourne sur des offres gratuites, de l'hébergement Vercel à la base de données Neon, avec un stockage des documents d'équipe dimensionné pour tenir jusqu'à 400 équipes sans payer. L'identité devait aussi rester une variation de la charte My Digital School sans la remplacer : j'ai repris ses couleurs de filières, qui tombent pile sur les trois profils de la jam, et vérifié chaque association de couleurs selon les règles d'accessibilité WCAG. Comme la date officielle n'est pas encore fixée, chaque phase de la jam se règle depuis l'administration plutôt que d'être écrite en dur. Enfin, un site ne suffit pas à remplir une game jam : il a fallu tout un travail de communication autour du projet pour convaincre des écoles et des entreprises de nous soutenir, et pour donner envie aux participants de nous rejoindre.",
    resultats:
      "Le site est en ligne et les préinscriptions sont ouvertes pour l'édition 2027. Ce qu'il change surtout, c'est que des étudiants de cinq écoles qui se croisent rarement ont enfin un endroit pour se rencontrer et créer ensemble, quel que soit leur profil. Les débutants y trouvent une équipe et un cadre rassurant, les plus aguerris un vrai défi, et les entreprises une occasion de voir des talents à l'œuvre. Et pour nous, toute l'organisation tient dans un seul outil, prêt à resservir l'année prochaine. Rendez-vous au printemps 2027 pour découvrir le thème.",
    avant: [
      "Des écoles grenobloises qui forment aux métiers du jeu vidéo, chacune de son côté.",
      "Des étudiants dev, design et marketing qui ont rarement l'occasion de créer ensemble.",
      "Aucune identité, aucun site, aucun outil pour organiser un événement de cette taille.",
    ],
    apres: [
      "Une game jam inter-écoles soutenue par cinq écoles grenobloises.",
      "Des étudiants dev, design et marketing réunis dans les mêmes équipes.",
      "Un site qui accompagne chaque participant, de la préinscription au podium.",
      "Des entreprises partenaires qui repèrent des talents en pleine création.",
    ],
    illustrations: [
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/brain-twist-jam/hero.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/brain-twist-jam/logos.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/brain-twist-jam/profils.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/brain-twist-jam/deroule.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/brain-twist-jam/ecoles.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/brain-twist-jam/compte-a-rebours.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/brain-twist-jam/podium.png",
      "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/brain-twist-jam/badges.png",
    ],
    video: "https://pdwdmf7lgeoiai9c.public.blob.vercel-storage.com/brain-twist-jam/teaser.mp4",
  },
];

async function seed(databaseUrl: string) {
  const adapter = new PrismaPg({ connectionString: databaseUrl });
  const prisma = new PrismaClient({ adapter });

  for (const project of projects) {
    await prisma.project.upsert({
      where: { id: project.id },
      update: project,
      create: project,
    });
  }

  for (const specifique of specifiqueProjects) {
    await prisma.specifiqueProject.upsert({
      where: { id: specifique.id },
      update: specifique,
      create: specifique,
    });
  }

  await prisma.$executeRaw`SELECT setval(pg_get_serial_sequence('"Projects"', 'id'), (SELECT COALESCE(MAX(id), 1) FROM "Projects"))`;
  await prisma.$executeRaw`SELECT setval(pg_get_serial_sequence('"SpecifiqueProject"', 'id'), (SELECT COALESCE(MAX(id), 1) FROM "SpecifiqueProject"))`;

  await prisma.$disconnect();
}

async function main() {
  await seed(process.env.DATABASE_URL!);
  console.log("Base mise à jour.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
