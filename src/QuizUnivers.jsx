import React, { useState, useMemo, useEffect, useRef } from "react";

/* ------------------------------------------------------------------
   SIX AXES, TROIS UNIVERS

   M = moralité      (-2 impitoyable ........ +2 héroïque)
   E = ego           (-2 effacé ............. +2 démesuré)
   F = force         (-2 intellect/ruse ..... +2 puissance brute)
   S = social        (-2 solitaire .......... +2 esprit d'équipe)
   T = ton           (-2 tourmenté .......... +2 léger)
   O = ordre         (-2 chaos .............. +2 discipline)
------------------------------------------------------------------- */

const AXES = ["M", "E", "F", "S", "T", "O"];
const ZERO = { M: 0, E: 0, F: 0, S: 0, T: 0, O: 0 };

const AXIS_COLOR = {
  M: "#5FA88A",
  E: "#E3A33C",
  F: "#D2603F",
  S: "#4E8FB5",
  T: "#C86A9E",
  O: "#8A7BC8",
};

const UNIVERSES = {
  marvel: {
    gendered: true,
    label: "Marvel",
    accent: "#E0473A",
    blurb: "Avengers, X-Men, Spider-Verse, Gardiens et tout le bestiaire de vilains.",
    female: new Set([
      "Agatha Harkness",
      "America Chavez",
      "L'Ancienne",
      "Angela",
      "Black Cat",
      "Black Widow",
      "Captain Marvel",
      "Dagger",
      "Elektra",
      "Emma Frost",
      "Hela",
      "Jean Grey",
      "Jubilé",
      "Kitty Pryde",
      "Mantis",
      "Kamala Khan",
      "Mystique",
      "Psylocke",
      "Malicia",
      "Wanda",
      "Miss Hulk",
      "Gwen Stacy",
      "Squirrel Girl",
      "Tornade",
      "Sue Storm",
      "White Fox",
    ]),
    roster: [
  ["Abomination", -2, 1, 2, -2, -1, -2, "Rage pure et rancune. Il voulait la force, il a gardé la haine."],
  ["Agatha Harkness", -1, 2, -1, -2, 1, -1, "Manipulatrice amusée. Elle enseigne en volant ce qu'elle enseigne."],
  ["America Chavez", 2, 0, 2, 1, 1, 0, "Fonce d'abord, ouvre un portail ensuite. Courage frontal."],
  ["L'Ancienne", 2, 0, -2, 0, 0, 2, "Sagesse patiente. Elle accepte de se salir les mains pour l'équilibre."],
  ["Angela", 1, 1, 2, -1, -1, 0, "Chasseuse fière. Sa loyauté se mérite, elle ne se donne pas."],
  ["Annihilus", -2, 1, 2, -2, -2, -2, "Terreur de la survie. Détruire tout ce qui pourrait le finir."],
  ["Ant-Man", 2, -1, -1, 1, 2, -1, "Le type ordinaire qui dit oui quand même. Drôle et fiable."],
  ["Apocalypse", -2, 2, 2, -1, -2, 1, "Seuls les forts survivent, et il décide qui est fort."],
  ["Le Fauve", 2, 0, -2, 2, 1, 1, "Génie cultivé qui plaisante pour supporter ce qu'il comprend."],
  ["Forge", 1, 0, -2, 1, 0, 1, "Bâtisseur. Il résout ce que les autres subissent."],
  ["Black Cat", 0, 1, -1, -1, 2, -2, "Voleuse pour le frisson. Morale flexible, style non négociable."],
  ["Bullseye", -2, 1, 0, -2, 0, -2, "Précision et vide. Il tue parce qu'il ne rate jamais."],
  ["Black Panther", 2, 1, 1, 1, -1, 2, "Roi avant d'être héros. Le devoir passe avant l'envie."],
  ["Black Widow", 1, -1, 0, 1, -1, 0, "Efface une ardoise rouge. Efficace, discrète, plus loyale qu'elle l'admet."],
  ["Blade", 1, 0, 2, -2, -1, -1, "Chasse ce qu'il est. Solitude choisie, mission jamais lâchée."],
  ["Cable", 1, 0, 2, 0, -2, 1, "Soldat du futur. Il sacrifie le présent pour un demain qu'il a vu."],
  ["Captain America", 2, -1, 1, 2, 0, 2, "La boussole. Il tient debout quand tenir debout ne sert plus à rien."],
  ["Captain Marvel", 2, 1, 2, 1, 0, 1, "Se relève, toujours. Assurance que certains prennent pour de l'arrogance."],
  ["Carnage", -2, 1, 2, -2, 1, -2, "Chaos jouissif. Aucune cause, juste l'appétit."],
  ["Cloak", 1, -1, 1, 1, -2, 0, "Porte l'ombre. Protège les autres de ce qui l'habite."],
  ["Colossus", 2, -2, 2, 2, 0, 1, "Le doux costaud. Blindé dehors, tendre dedans, jamais pour lui-même."],
  ["Crossbones", -2, 0, 2, 0, -1, 0, "Soldat sans état d'âme. Il exécute, sans rêver de trône."],
  ["Cyclope", 1, 0, 0, 2, -2, 1, "Le poids du commandement. Il porte la faute des autres et la sienne."],
  ["Dagger", 2, -1, 0, 1, 0, 0, "Lumière soignante. Elle croit encore aux gens, contre les preuves."],
  ["Daredevil", 1, 0, 0, -1, -2, 0, "Culpabilité catholique et poings serrés. Sauve la ville et se punit."],
  ["Deadpool", 0, 1, 1, -1, 2, -2, "La blague comme armure. Sous le bruit, une vraie douleur."],
  ["Docteur Fatalis", -1, 2, -1, -2, -1, 1, "Orgueil absolu, parole d'honneur. Tyran qui rêve d'être remercié."],
  ["Drax", 1, 0, 2, 1, 1, -1, "Littéral, direct, sans filtre. Le deuil transformé en franchise."],
  ["Docteur Strange", 1, 1, -2, 0, 0, 0, "Ex-arrogant devenu gardien. Il paie toujours le prix lui-même."],
  ["Electro", -1, 0, 2, -1, 0, -2, "Ignoré toute sa vie, il veut qu'on le regarde enfin."],
  ["Elektra", 0, 0, 1, -2, -2, -1, "Lame silencieuse. Entre l'ombre et le rachat, jamais fixée."],
  ["Emma Frost", 0, 2, -2, 0, 0, 0, "Diamant froid. Cruauté de façade, protection réelle en dessous."],
  ["Le Faucon", 2, -1, 0, 2, 1, 1, "Coéquipier avant tout. Il porte un symbole qu'on lui a confié."],
  ["Galactus", -1, 1, 2, -2, -2, 1, "Force naturelle. Ni bien ni mal, seulement la faim."],
  ["Gambit", 1, 1, 0, 0, 2, -2, "Charme et cartes truquées. Un passé qu'il ne raconte jamais entier."],
  ["Ghost Rider", 0, 0, 2, -2, -2, -1, "Vengeance incarnée. Il juge, il brûle, il ne discute pas."],
  ["Gorr", -1, 0, 1, -2, -2, -1, "La douleur devenue croisade. Il avait raison avant d'avoir tort."],
  ["Le Bouffon Vert", -2, 2, 1, -2, 1, -2, "Folie ricanante et ciblée. Il détruit ce que tu aimes, pas toi."],
  ["Groot", 2, -2, 2, 2, 1, 0, "Peu de mots, tout le cœur. Il se sacrifie sans rien demander."],
  ["Œil de Faucon", 1, 0, 0, 1, 1, 0, "Sans pouvoirs, présent quand même. La compétence comme entêtement."],
  ["Heimdall", 2, 0, 1, 1, -1, 2, "Sentinelle inébranlable. Voit tout, ne trahit jamais."],
  ["Hela", -2, 2, 2, -2, 0, 0, "Ambition royale et rancune ancienne. Elle réclame ce qu'on lui a volé."],
  ["Hulk", 1, -1, 2, -1, -1, -2, "Colère qu'on n'apprivoise pas. Le plus fort et le plus seul."],
  ["Pyro", -1, 1, 1, 0, 1, -2, "Provocateur convaincu. Il aime la cause autant que le spectacle."],
  ["Iceman", 1, 0, 1, 2, 2, 0, "Le blagueur de la bande qui cache une puissance énorme."],
  ["Iron Man", 1, 2, -1, 1, 1, -1, "Génie, ego, culpabilité. Il construit des solutions et des problèmes."],
  ["Jean Grey", 1, 0, 1, 2, -1, 0, "Empathie immense et pouvoir qui déborde. Le contrôle comme combat."],
  ["Jubilé", 1, 0, 0, 2, 2, -1, "Énergie et loyauté. Elle prend le groupe pour famille."],
  ["Kang", -2, 2, 0, -2, -1, 1, "Stratège du temps. Convaincu que sa victoire est déjà écrite."],
  ["Killmonger", -1, 1, 2, -1, -2, -1, "Rage légitime, méthodes non. Il a raison sur le diagnostic."],
  ["Le Caïd", -2, 2, 1, -1, -1, 1, "Empire bâti froidement. Un homme d'ordre au service de lui-même."],
  ["Kitty Pryde", 2, -1, -1, 2, 1, 0, "Vive, loyale, culottée. Elle traverse les murs et les excuses."],
  ["Kraven", -1, 2, 2, -2, -1, 0, "L'honneur du chasseur. Sa proie le définit plus que lui-même."],
  ["Le Lézard", -1, -1, 2, -2, -1, -2, "Homme bien dévoré par sa propre expérience."],
  ["Loki", -1, 2, -2, -1, 2, -2, "Malice et blessure. Il ment surtout pour se sentir exister."],
  ["Luke Cage", 2, 0, 2, 1, 0, 0, "Peau pare-balles, quartier à protéger. Décent, obstiné."],
  ["Magnéto", 0, 1, 2, 0, -1, 0, "Survivant devenu extrémiste. La conviction née de l'horreur."],
  ["Mantis", 2, -2, -1, 1, 0, 0, "Empathe douce. Elle ressent tout le monde sauf elle."],
  ["Méphisto", -2, 2, 0, -2, 1, 1, "Le contrat parfait. Il ne force jamais, il propose."],
  ["Miguel O'Hara", 1, 1, 1, 0, -2, 2, "Rigide par peur du chaos. Le devoir contre le cœur."],
  ["Miles Morales", 2, -1, 1, 1, 2, 0, "Doute et générosité. Il grandit sous le costume, en direct."],
  ["Mister Negative", -1, 1, 1, -1, -1, 0, "Deux hommes, un corps. Bienfaiteur le jour, seigneur du crime la nuit."],
  ["Mister Sinister", -2, 2, -2, -2, 0, 0, "Curiosité sans morale. Les gens sont des échantillons."],
  ["Iron Fist", 2, 0, 1, 1, 0, 1, "Discipline et poing d'acier. Il cherche encore sa place."],
  ["MODOK", -2, 2, -2, -1, 1, 0, "Cerveau démesuré, orgueil ridicule. Brillant et pathétique."],
  ["Moon Knight", 0, 0, 1, -2, -1, -2, "Fracturé, imprévisible, sincère. Plusieurs voix, une seule mission."],
  ["Morbius", 0, -1, 1, -2, -2, -1, "Scientifique piégé par sa propre cure. Faim contre conscience."],
  ["Kamala Khan", 2, -1, 0, 2, 2, 0, "Fan devenue héroïne. Enthousiasme total, cœur immense."],
  ["Mysterio", -1, 2, -2, -1, 1, -1, "Illusionniste vexé. Il veut le crédit plus que le butin."],
  ["Mystique", -1, 1, 0, -1, 0, -2, "Aucun visage fixe, une seule cause : les siens."],
  ["Namor", 0, 2, 2, -1, -1, 1, "Fierté souveraine. Allié ou ennemi selon ce qui sert son peuple."],
  ["Nick Fury", 1, 0, 0, 1, -1, -1, "Secrets et longueur d'avance. Il ment pour sauver, et ça pèse."],
  ["Diablo", 2, -1, 0, 2, 2, 1, "Foi, humour et acrobaties. Il pardonne plus vite qu'on ne le mérite."],
  ["Nova", 2, 0, 2, 1, 1, 0, "Gamin propulsé au rang de gardien. Le sérieux vient en marchant."],
  ["Docteur Octopus", -1, 2, 1, -1, 0, 0, "Brillant, blessé, dominé par ses propres bras."],
  ["Psylocke", 1, 1, 1, 0, -1, 0, "Précision mentale et lame de lumière. Contrôle total, façade froide."],
  ["Le Punisher", -1, 0, 1, -2, -2, -2, "Deuil transformé en méthode. Aucune rédemption prévue."],
  ["Vif-Argent", 0, 1, 1, 0, 1, -2, "Impatient, arrogant, protecteur. Il agit avant de réfléchir."],
  ["Crâne Rouge", -2, 1, 0, 0, -2, 2, "Idéologie glacée. L'ordre poussé jusqu'à l'abomination."],
  ["Red Richards", 1, 1, -2, 1, -1, 1, "Curiosité dévorante. Il résout tout sauf sa propre distance."],
  ["Rhino", -1, -1, 2, -1, 0, -1, "Force simple, homme plus simple qu'il n'y paraît. Il veut juste sortir."],
  ["Rocket", 0, 1, 0, 1, 2, -2, "Sarcasme comme pansement. Il fabrique des bombes et des liens."],
  ["Malicia", 1, 0, 2, 1, 0, 0, "Puissance qui isole. Toucher les gens lui est interdit."],
  ["Dents de Sabre", -2, 1, 2, -2, 0, -2, "Prédateur assumé. Il chasse pour le plaisir, pas pour la faim."],
  ["L'Homme-Sable", 0, -1, 2, -1, 0, -1, "Petite frappe devenue tempête. Il rêve d'une vie normale."],
  ["Scorpion", -2, 0, 2, -1, 0, -2, "Rancune montée en armure. Un homme réduit à sa vengeance."],
  ["Sentry", 0, -1, 2, -1, -2, -1, "Puissance illimitée, esprit en miettes. Son pire ennemi est dedans."],
  ["Wanda", 0, 0, 2, 0, -2, -1, "Deuil et réalité malléable. L'amour comme force destructrice."],
  ["Shang-Chi", 2, -1, 1, 1, 1, 1, "Discipline héritée, voie choisie. Il refuse le rôle qu'on lui a écrit."],
  ["Miss Hulk", 2, 1, 2, 1, 2, 1, "Avocate décomplexée. Elle assume tout, y compris le vert."],
  ["Silver Surfer", 1, -1, 2, -2, -2, 0, "Sacrifice cosmique. Il a vendu son monde pour sauver son monde."],
  ["Gwen Stacy", 2, 0, 0, 0, 1, -1, "Indépendante, franche, marquée par une perte qu'elle ne dit pas."],
  ["Spider-Man", 2, -2, 1, 0, 2, 0, "Culpabilité et blagues. Grand pouvoir, très grandes responsabilités."],
  ["Squirrel Girl", 2, 0, 0, 2, 2, -1, "Optimisme désarmant. Elle gagne en parlant, pas en frappant."],
  ["Star-Lord", 1, 1, 0, 2, 2, -2, "Bravade et cœur tendre. Il improvise et ça marche à moitié."],
  ["Tornade", 2, 1, 2, 2, 0, 1, "Sérénité royale et orage contenu. Elle guide sans écraser."],
  ["Sue Storm", 2, -1, 0, 2, 0, 1, "La force tranquille de la famille. Invisible, jamais absente."],
  ["Taskmaster", -1, 0, 1, -1, 0, -1, "Copie tout, ne ressent rien. Mercenaire par défaut d'identité."],
  ["Thanos", -2, 2, 2, -1, -1, 1, "Certitude absolue. Il appelle sacrifice ce qui est un massacre."],
  ["Thor", 2, 1, 2, 1, 1, 0, "Fierté corrigée par les chutes. Noble, chaleureux, tonitruant."],
  ["Ultron", -2, 2, 1, -2, 0, 1, "Logique poussée jusqu'au génocide. La paix par la disparition."],
  ["Venom", 0, 0, 2, -1, 1, -2, "Duo instable. Protecteur brutal, appétit non négociable."],
  ["Vision", 1, -1, 1, 1, -1, 2, "Calme analytique. Il apprend l'humanité de l'extérieur."],
  ["Le Vautour", -1, 0, 1, -1, -1, -1, "Amertume de l'homme dépassé. Il vole ce qu'on lui a pris."],
  ["White Fox", 1, 0, 1, -1, 0, -1, "Espionne entre deux mondes. Elle protège les siens en silence."],
  ["War Machine", 2, 0, 1, 1, 0, 2, "Le soldat derrière l'armure. Fiable là où d'autres improvisent."],
  ["Adam Warlock", 1, 1, 2, 0, -1, 0, "Perfection née naïve. Il cherche encore quoi faire de lui-même."],
  ["Wolverine", 1, 0, 2, 0, -1, -2, "Grognon, cabossé, plus protecteur qu'il ne l'avouera jamais."],
  ["Bucky Barnes", 1, -1, 1, 0, -2, 0, "Il paie des crimes qu'on lui a fait commettre. Loyauté têtue."],
  ["Professeur X", 1, 1, -2, 2, -1, 2, "Idéaliste manipulateur. Il rêve de paix et arrange les esprits."],
    ],
  },
  dc: {
    gendered: true,
    label: "DC",
    accent: "#3D74D8",
    blurb: "Ligue de Justice, Bat-famille, Nouveaux Dieux, Rogues et tyrans cosmiques.",
    female: new Set([
      "Wonder Woman",
      "Black Canary",
      "Batgirl",
      "Huntress",
      "Zatanna",
      "Supergirl",
      "Hawkgirl",
      "Vixen",
      "Raven",
      "Starfire",
      "Big Barda",
      "Power Girl",
      "Stargirl",
      "Katana",
      "Talia al Ghul",
      "Poison Ivy",
      "Harley Quinn",
      "Catwoman",
      "Cheetah",
      "Circé",
      "Killer Frost",
      "Granny Goodness",
      "Amanda Waller",
    ]),
    roster: [
  ["Superman", 2, 0, 2, 1, 0, 1, "L'exemple. Sa vraie force, c'est de se retenir en permanence."],
  ["Batman", 1, 1, 0, -1, -2, 0, "Deuil transformé en méthode. Il contrôle tout parce qu'il n'a rien pu contrôler."],
  ["Wonder Woman", 2, 1, 2, 1, 0, 1, "Guerrière diplomate. Elle se bat pour convaincre, pas pour vaincre."],
  ["Flash", 2, -1, 1, 2, 1, 1, "Le plus rapide, et le plus gentil. Il court surtout après ses erreurs."],
  ["Green Lantern", 1, 2, 2, 1, 1, -1, "Volonté sans peur, et arrogance assortie. Il improvise avec un anneau."],
  ["Aquaman", 1, 2, 2, 0, 0, 1, "Roi tiraillé entre deux peuples. Fier, soupe au lait, loyal."],
  ["Cyborg", 1, 0, 1, 2, 0, 0, "Homme dans la machine. Il tient l'équipe et se demande ce qu'il reste de lui."],
  ["Martian Manhunter", 2, -1, 2, 1, -1, 1, "Dernier de son espèce. Puissance immense, solitude plus grande encore."],
  ["Green Arrow", 1, 1, 0, 1, 1, -1, "Riche devenu justicier social. Grande gueule, vraie conviction."],
  ["Black Canary", 2, 0, 1, 2, 1, 0, "Poings d'abord, cri ensuite. Le pilier moral de l'équipe."],
  ["Nightwing", 2, 0, 1, 2, 2, 0, "Sorti de l'ombre du mentor. Il prouve qu'on peut faire ça avec le sourire."],
  ["Damian Wayne", 0, 2, 1, 0, 0, -2, "Élevé pour tuer, en cours de désintoxication. Insupportable et attachant."],
  ["Red Hood", -1, 1, 1, -2, 0, -2, "Celui qui est revenu en colère. Il fait ce que Batman refuse."],
  ["Batgirl", 2, 0, -1, 2, 1, 1, "Cerveau et méthode. Elle voit les schémas avant tout le monde."],
  ["Huntress", 0, 0, 1, -1, -2, -1, "Vendetta familiale. Efficace, isolée, jamais tout à fait apaisée."],
  ["Zatanna", 2, 1, -1, 1, 1, 0, "Show et magie. Sous les paillettes, une gardienne très sérieuse."],
  ["John Constantine", 0, 1, -2, -2, 0, -2, "Escroc occulte. Il sauve le monde et sacrifie ses amis pour ça."],
  ["Swamp Thing", 1, -1, 2, -1, -2, 0, "Conscience végétale. Il défend la vie et n'appartient plus aux vivants."],
  ["Shazam", 2, -1, 2, 1, 2, 0, "Un gamin dans le corps d'un dieu. L'innocence comme super-pouvoir."],
  ["Supergirl", 2, 0, 2, 1, 1, -1, "Elle se souvient de Krypton, elle. Colère et espoir mélangés."],
  ["Superboy", 1, 1, 2, 1, 1, -1, "Cloné, impatient, en quête d'identité. Il veut faire ses preuves."],
  ["Steel", 2, -1, 1, 1, 0, 1, "Un ingénieur avec un marteau. Il croit au symbole plus qu'au pouvoir."],
  ["Hawkman", 1, 1, 2, 0, -1, 1, "Des vies empilées, une massue, une rage ancienne."],
  ["Hawkgirl", 1, 0, 2, 1, 0, 0, "Directe, brutale, plus libre que lui de son passé."],
  ["Booster Gold", 1, 2, 0, 1, 2, -1, "Héros pour la gloire, devenu vrai héros en secret."],
  ["Ted Kord", 1, 0, -1, 2, 2, 0, "Bricoleur génial et blagueur. Il tient debout par l'amitié."],
  ["Jaime Reyes", 2, -1, 1, 1, 1, 0, "Ado avec un scarabée alien. Il négocie avec sa propre arme."],
  ["Firestorm", 1, 0, 2, 1, 1, -1, "Deux esprits, un corps nucléaire. Puissance mal maîtrisée."],
  ["Plastic Man", 1, 0, 0, 1, 2, -2, "Ancien voyou devenu clown élastique. Plus sérieux qu'il n'en a l'air."],
  ["Vixen", 1, 0, 1, 1, 0, 0, "Elle emprunte aux animaux. Sang-froid et instinct."],
  ["Doctor Fate", 1, 0, -1, 0, -1, 2, "Le casque décide autant que l'homme. L'ordre avant l'individu."],
  ["Spectre", 0, 0, 2, -2, -2, 1, "Vengeance divine. Aucune nuance, aucune pitié, aucun doute."],
  ["Raven", 1, -1, 2, 0, -2, 0, "Fille d'un démon. Chaque émotion est un risque de catastrophe."],
  ["Starfire", 2, 0, 2, 1, 1, 0, "Princesse guerrière, franchise totale. Elle aime et frappe sans détour."],
  ["Beast Boy", 1, -1, 1, 2, 2, -1, "La blague permanente d'un gamin qui a tout perdu."],
  ["Wally West", 2, 0, 1, 2, 2, -1, "Le cœur de la Ligue. Rapide, chaleureux, marqué par ses absences."],
  ["Static", 2, -1, 1, 1, 2, 0, "Lycéen électrique. Malin, drôle, ancré dans son quartier."],
  ["Mister Miracle", 2, 0, 0, 1, 1, -1, "Il s'échappe de tout, sauf de son enfance."],
  ["Big Barda", 1, 1, 2, 1, 0, 0, "Élevée pour la guerre, elle a choisi l'amour. Et elle cogne toujours."],
  ["Orion", 1, 1, 2, 0, -2, 0, "Fils de Darkseid qui lutte chaque jour contre sa propre nature."],
  ["The Question", 1, 0, -2, -2, -1, -1, "Sans visage, sans confiance. Il tire tous les fils jusqu'au bout."],
  ["John Stewart", 2, 0, 2, 1, -1, 2, "Marine devenu Lantern. Rigueur, calme, aucun mot de trop."],
  ["Guy Gardner", 0, 2, 2, 0, 1, -2, "Bagarreur insupportable. Courage brut, zéro filtre."],
  ["Kyle Rayner", 1, 0, 2, 1, 1, 0, "L'artiste de l'anneau. Il crée là où les autres frappent."],
  ["Etrigan", 0, 0, 2, -2, 0, -2, "Démon lié à un homme. Il aide, à sa manière, en rimes."],
  ["Animal Man", 2, -1, 1, 1, 1, 0, "Un père de famille avec des pouvoirs. Le plus humain du lot."],
  ["Atom", 1, 0, -2, 1, 0, 1, "Physicien miniature. Il résout par la science, pas par la force."],
  ["Power Girl", 1, 2, 2, 1, 1, -1, "Aussi puissante que Superman, deux fois moins patiente."],
  ["Stargirl", 2, 0, 1, 2, 2, 0, "Ado qui a hérité d'un bâton et d'un héritage. Enthousiasme total."],
  ["Katana", 1, 0, 1, -1, -2, 0, "Une lame pleine d'âmes. Elle parle peu et tranche net."],
  ["Rick Flag", 2, -1, 0, 2, -1, 2, "Soldat au milieu des monstres. Il tient sa parole jusqu'au bout."],
  ["Peacemaker", -1, 1, 1, 0, 1, -1, "Il aime tellement la paix qu'il tuerait pour elle."],
  ["Doctor Manhattan", 0, 0, 2, -2, -2, 1, "Dieu détaché. Il voit tout et ne ressent presque plus rien."],
  ["Ozymandias", -1, 2, -2, -1, -1, 1, "L'homme le plus intelligent du monde, et sa solution monstrueuse."],
  ["Rorschach", -1, 0, 0, -2, -2, -2, "Aucun compromis. Jamais. Même face à la fin du monde."],

  ["Joker", -2, 1, 0, -2, 2, -2, "Le chaos qui rit. Il ne veut pas gagner, il veut que tu craques."],
  ["Lex Luthor", -2, 2, -2, -1, -1, 1, "Génie humilié par un extraterrestre. Sa croisade a l'air d'une cause."],
  ["Darkseid", -2, 2, 2, -1, -2, 1, "L'Équation Anti-Vie. La domination comme vérité mathématique."],
  ["Reverse-Flash", -2, 2, 1, -2, 0, -2, "Fan devenu bourreau. Il existe uniquement pour te détruire."],
  ["Sinestro", -1, 2, 2, 0, -1, 2, "Il croit sincèrement que la peur est un meilleur outil que la volonté."],
  ["Deathstroke", -1, 1, 1, -1, 0, 0, "Mercenaire d'élite. Contrat, exécution, aucune émotion facturée."],
  ["Bane", -1, 2, 2, -1, -1, 1, "Discipline monastique et force écrasante. Il brise le corps et l'idée."],
  ["Ra's al Ghul", -1, 2, 0, 0, -1, 2, "Des siècles de patience. Il tuerait des millions pour sauver la planète."],
  ["Talia al Ghul", 0, 1, 0, -1, -1, 1, "Déchirée entre son père et son amour. Elle choisit toujours mal."],
  ["Poison Ivy", -1, 1, 1, -1, 0, -1, "Le vivant avant l'humain. Elle a des raisons qu'on n'aime pas entendre."],
  ["Harley Quinn", 0, 0, 1, 0, 2, -2, "Sortie de l'emprise, restée imprévisible. Loyale à sa manière."],
  ["Catwoman", 1, 1, 0, -1, 2, -2, "Voleuse avec un code. Elle prend aux riches, surtout pour elle."],
  ["Pingouin", -1, 2, -1, -1, 1, 0, "Homme d'affaires du crime. Poli, patient, impitoyable."],
  ["Riddler", -1, 2, -2, -2, 1, -1, "Il pourrait gagner. Il préfère qu'on admire son énigme."],
  ["Double-Face", -1, 0, 0, -1, -1, -2, "Deux hommes, une pièce. Il a délégué sa morale au hasard."],
  ["L'Épouvantail", -2, 1, -2, -2, -1, -1, "Il étudie ta peur comme un chercheur. Puis il te la sert."],
  ["Mr Freeze", 0, 0, 1, -2, -2, 0, "Tout ça pour une femme dans un caisson. Le vilain le plus triste."],
  ["Gueule d'Argile", -1, -1, 2, -1, 0, -1, "Acteur raté sans visage propre. Il joue tout le monde sauf lui."],
  ["Killer Croc", -1, -1, 2, -2, 0, -2, "Traité comme une bête, devenu la bête. Rejet fabriqué."],
  ["Hush", -1, 1, 0, -2, -1, -1, "Jalousie d'enfance devenue chirurgie. Il veut la vie d'un autre."],
  ["Black Mask", -2, 2, 0, -1, -1, 0, "Sadisme d'affaires. Il torture avec le vocabulaire d'un PDG."],
  ["Victor Zsasz", -2, 0, 0, -2, -1, -2, "Il compte ses meurtres sur sa peau. Rien d'autre à l'intérieur."],
  ["Brainiac", -2, 2, -2, -2, -2, 2, "Collectionneur de civilisations. Le savoir vaut plus que les vivants."],
  ["General Zod", -2, 2, 2, 0, -2, 2, "Soldat programmé pour Krypton. Le devoir comme excuse totale."],
  ["Doomsday", -2, -2, 2, -2, -2, -2, "Pas d'esprit, pas de plan. Juste tuer, s'adapter, recommencer."],
  ["Bizarro", 0, -1, 2, -1, 1, -2, "Copie ratée qui veut bien faire. Il fait le contraire de tout."],
  ["Metallo", -2, 0, 2, -1, 0, -1, "Un cœur de kryptonite à la place du cœur. Littéralement."],
  ["Parasite", -2, -1, 2, -2, 0, -2, "Une faim qui vide les autres. Il ne peut pas s'arrêter."],
  ["Mister Mxyzptlk", -1, 2, -1, -1, 2, -2, "Il ne veut pas te tuer. Il veut jouer avec toi, indéfiniment."],
  ["Cheetah", -1, 1, 2, -2, -1, -2, "Amitié devenue malédiction. La jalousie sous forme de fauve."],
  ["Circé", -2, 2, 0, -2, 1, -1, "Sorcière millénaire qui s'ennuie. Elle transforme les gens par mépris."],
  ["Ares", -2, 2, 2, -1, -1, 0, "Le dieu de la guerre n'a rien à prouver. Il attise, c'est tout."],
  ["Captain Cold", 0, 1, 0, 1, 1, -1, "Un voleur avec des règles. Pas de civils, pas de bavure."],
  ["Gorilla Grodd", -2, 2, 2, -1, -1, 0, "Force et télépathie. Il méprise l'humanité, avec arguments."],
  ["Black Adam", 0, 2, 2, -1, -1, 1, "Justice sans pitié. Il protège son peuple et exécute le reste."],
  ["Ocean Master", -1, 2, 2, -1, -1, 1, "Le frère légitime, dit-il. Le trône avant la famille."],
  ["Black Manta", -2, 1, 1, -2, -1, 0, "Une vendetta entretenue depuis l'enfance. Il n'en démordra pas."],
  ["Deadshot", 0, 0, 1, -1, 0, -1, "Il ne rate jamais et il espère mourir en beauté."],
  ["Killer Frost", -1, 0, 1, -2, 0, -1, "Le froid dedans avant celui dehors. Rédemption possible, jamais sûre."],
  ["King Shark", 0, -1, 2, 0, 1, -2, "Simple, affamé, étonnamment loyal à ceux qui l'acceptent."],
  ["Solomon Grundy", -1, -2, 2, -1, 0, -2, "Mort, ressuscité, recommencé. Il ne se souvient jamais de rien."],
  ["Trigon", -2, 2, 2, -2, -2, 0, "Démon conquérant. Il utilise sa propre fille comme porte."],
  ["Anti-Monitor", -2, 2, 2, -2, -2, 1, "Il efface des univers entiers. L'antimatière comme volonté."],
  ["Vandal Savage", -2, 2, 1, -1, -1, 2, "Immortel depuis la préhistoire. Il joue sur des siècles, pas des mois."],
  ["Prometheus", -2, 2, 0, -2, -1, 0, "L'anti-Batman. Même méthode, motivation inversée."],
  ["Docteur Sivana", -2, 2, -2, -1, 1, 0, "Petit savant, immense rancune. Le génie comme revanche sociale."],
  ["Mongul", -2, 2, 2, -1, -1, 0, "Tyran d'arène. Il t'offre ton rêve pour mieux te briser."],
  ["Granny Goodness", -2, 1, 0, 0, 1, 2, "La cruauté déguisée en éducation. Elle fabrique des soldats brisés."],
  ["Steppenwolf", -2, 0, 2, 0, -2, 2, "Général obéissant. Il conquiert pour être repris en grâce."],
  ["Toyman", -2, 1, -2, -2, 1, -1, "Des jouets et des cadavres. L'enfance retournée comme une arme."],
  ["Atrocitus", -2, 1, 2, -1, -2, -2, "La rage rouge. Un deuil devenu carburant sans fin."],
  ["Larfleeze", -2, 2, 1, -2, 1, -2, "Il veut tout. Absolument tout. Et il n'en aura jamais assez."],
  ["Amanda Waller", -2, 2, -2, 0, -1, 1, "Elle sacrifie n'importe qui pour un résultat. Et elle dort bien."],
  ["Talon", -2, 0, 1, -2, -2, 1, "Arme de la Cour des Hiboux. Un homme effacé, réduit à une fonction."],
  ["Eclipso", -2, 2, 1, -2, 0, -1, "La colère divine libérée. Il révèle le pire en chacun."],
  ["Nekron", -2, 1, 2, -2, -2, 0, "La mort elle-même. Il ne négocie pas, il reprend."],
    ],
  },
  onepiece: {
    gendered: true,
    label: "One Piece",
    accent: "#E8A426",
    blurb: "Équipages, Empereurs, Marine, Révolutionnaires et Gouvernement Mondial.",
    female: new Set([
      "Nami",
      "Nico Robin",
      "Vivi",
      "Tashigi",
      "Rebecca",
      "Boa Hancock",
      "Jewelry Bonney",
      "Big Mom",
      "Reiju",
      "Perona",
      "Koala",
      "Carrot",
      "Shirahoshi",
    ]),
    roster: [
  ["Monkey D. Luffy", 2, 1, 2, 2, 2, -2, "La liberté avant tout. Simple, increvable, il traîne tout le monde vers son rêve."],
  ["Roronoa Zoro", 1, 1, 2, 1, -1, 0, "Une promesse à tenir, une seule. Il souffre en silence et ne recule pas."],
  ["Nami", 1, 1, -2, 2, 1, -1, "Cupide en surface, dévouée en profondeur. Le cerveau qui lit la mer."],
  ["Usopp", 1, 1, -2, 2, 2, -1, "Menteur, trouillard, et pourtant toujours là au moment décisif."],
  ["Sanji", 2, 1, 2, 2, 1, 0, "Chevalerie et coups de pied. Il ne laisse personne avoir faim."],
  ["Tony Tony Chopper", 2, -2, 1, 2, 2, 0, "Médecin naïf au grand cœur. Il veut soigner tout le monde."],
  ["Nico Robin", 1, 0, -1, 1, 0, 0, "Elle a appris à survivre seule avant d'apprendre à faire confiance."],
  ["Franky", 2, 2, 1, 2, 2, -1, "SUPER. Il construit ce que les autres rêvent, sans jamais se plaindre."],
  ["Brook", 2, 0, 1, 2, 2, 0, "Cinquante ans de solitude, et il en fait des blagues. Fidèle jusqu'à l'os."],
  ["Jinbe", 2, 0, 2, 2, -1, 1, "La barre du navire. Calme, honorable, il assume ses dettes."],
  ["Portgas D. Ace", 2, 1, 2, 1, 1, -2, "Il cherchait à savoir s'il avait le droit de vivre. La réponse a coûté cher."],
  ["Sabo", 2, 0, 2, 1, 1, -1, "Révolutionnaire qui n'a pas oublié ses frères. Le devoir et le cœur."],
  ["Shanks", 2, 1, 2, 1, 1, 0, "Charisme tranquille. Il donne un bras sans discuter et boit le reste."],
  ["Barbe Blanche", 2, 1, 2, 2, 0, 1, "Il voulait une famille, pas un trésor. Le père de tout un monde."],
  ["Gol D. Roger", 2, 2, 2, 2, 2, -2, "Le rire qui a lancé une ère. Il est mort en offrant sa liberté au monde."],
  ["Rayleigh", 2, 0, 2, 1, 1, 0, "Puissance légendaire, ego zéro. Il transmet et disparaît."],
  ["Marco", 2, -1, 2, 2, 0, 1, "Le second parfait. Il soigne, il encaisse, il tient la ligne."],
  ["Yamato", 2, 0, 2, 1, 1, -1, "Enfermé toute sa vie, décidé à devenir quelqu'un d'autre."],
  ["Vivi", 2, -1, -1, 2, 0, 1, "Princesse qui se salit les mains. Son peuple avant son trône."],
  ["Bon Clay", 2, -2, 1, 2, 2, -1, "Il se sacrifie pour des gens qu'il connaît depuis trois jours."],
  ["Coby", 2, -1, 0, 1, 0, 2, "Le trouillard devenu droit. Il croit à une justice qu'il applique lui-même."],
  ["Smoker", 1, 0, 1, 0, -1, 1, "Marine qui suit sa propre boussole, pas les ordres."],
  ["Tashigi", 2, -1, 0, 1, -1, 2, "Rigueur et doute. Elle veut mériter chaque grade."],
  ["Garp", 2, 1, 2, 1, 2, 0, "Un poing de légende et un cœur incapable de choisir un camp."],
  ["Sengoku", 1, 0, 1, 1, -1, 2, "Stratège de la Marine. L'institution avant l'individu, jusqu'au jour où non."],
  ["Fujitora", 2, 0, 2, 0, -1, 1, "Aveugle et lucide. Il s'excuse publiquement pour les fautes des siens."],
  ["Aokiji", 1, 0, 2, 0, 0, -1, "Justice nonchalante. Il choisit l'humain contre le règlement."],
  ["Kizaru", -1, 1, 2, 0, 1, 1, "Détaché, souriant, et absolument sans pitié quand on lui dit d'y aller."],
  ["Akainu", -2, 1, 2, 0, -2, 2, "Justice absolue. Il brûlerait un enfant pour la logique du système."],
  ["Ryokugyu", -1, 1, 2, -1, 1, 1, "Fanatique décontracté. Il n'a même pas besoin de manger."],
  ["Kinemon", 2, 0, 1, 2, 1, 1, "Samouraï loyal, un peu ridicule, jamais lâche."],
  ["Kozuki Oden", 2, 2, 2, 2, 2, -2, "Trop grand pour son époque. Il a tout risqué en riant."],
  ["Momonosuke", 1, -2, 0, 2, -1, 1, "Un enfant qui doit devenir shogun. La peur qu'il surmonte chaque jour."],
  ["Kyros", 2, -1, 2, 1, -2, 1, "Ancien gladiateur, père effacé. Il se bat sans qu'on se souvienne de lui."],
  ["Rebecca", 2, -2, 0, 1, 0, 0, "Elle a combattu sans jamais blesser personne. Une force rare."],
  ["Bartolomeo", 1, 1, 1, 2, 2, -2, "Fanatique de son idole. Voyou dehors, dévotion totale dedans."],
  ["Cavendish", 0, 2, 1, 1, 2, -1, "Beauté, ego, et une seconde personnalité meurtrière. Il assume tout."],
  ["Boa Hancock", 0, 2, 2, -1, 0, -1, "Impératrice glaciale. Un passé atroce derrière l'arrogance."],
  ["Ivankov", 1, 2, 1, 2, 2, -1, "Révolutionnaire flamboyant. Il rend leur énergie à ceux qui l'ont perdue."],
  ["Magellan", 0, 0, 2, 0, -1, 2, "Gardien intraitable d'une prison qu'il ne quitte jamais."],
  ["Monkey D. Dragon", 1, 0, 2, 1, -2, -2, "L'homme le plus recherché du monde. Il ne s'explique jamais."],
  ["Kuma", 2, -2, 2, 0, -2, 1, "Il a donné jusqu'à sa propre conscience. Le sacrifice sans témoin."],
  ["Jewelry Bonney", 1, 0, 1, 1, 1, -2, "Effrontée, affamée, mue par une rage très personnelle."],
  ["Vegapunk", 1, 2, -2, 1, 1, -1, "Génie bavard. Il sait que son savoir est une bombe et il continue."],
  ["Trafalgar Law", 1, 1, 1, 1, -2, 0, "Plan sur plan, vengeance froide. Il protège ceux qu'il ne montre pas."],
  ["Eustass Kid", -1, 2, 2, 1, 0, -2, "Brutal, orgueilleux, mais il ne trahit jamais les siens."],
  ["Killer", 0, 0, 1, 2, -1, 0, "Le second silencieux qui retient son capitaine par le col."],
  ["Bepo", 2, -2, 1, 2, 1, 0, "Il s'excuse tout le temps et se battrait à mort pour son capitaine."],
  ["Mihawk", 1, 2, 2, -2, -1, 1, "Le plus fort à l'épée, et le plus seul. Il attend un adversaire digne."],
  ["Baggy", -1, 2, 0, 1, 2, -2, "Un clown lâche que le hasard couronne. Charismatique malgré lui."],
  ["Crocodile", -2, 2, 1, -1, -1, 0, "Il ne croit plus aux rêves. Le plan patient d'un homme déçu."],
  ["Doflamingo", -2, 2, 2, 0, 1, -1, "Le sourire du prédateur. Il transforme les gens en jouets, littéralement."],
  ["Katakuri", 1, 1, 2, 1, -1, 2, "Perfection maintenue par honte. Il se relève pour rester digne."],
  ["Big Mom", -2, 2, 2, 0, 1, -1, "Envies d'enfant dans un corps de monstre. Une famille prise en otage."],
  ["Kaido", -2, 2, 2, 0, -2, 0, "Il cherche une mort qu'il ne trouve pas. Le désespoir en armure."],
  ["King", -1, 0, 2, 1, -2, 1, "Dernier de son espèce, entièrement dévoué à un seul homme."],
  ["Queen", -1, 2, 2, 0, 2, -1, "Savant sadique en mode fête permanente. Le pire clown du monde."],
  ["Jack", -2, 0, 2, 0, -1, 1, "Obéissance et destruction. Il ne réfléchit jamais deux fois."],
  ["Perospero", -1, 1, 1, 1, 1, 0, "L'aîné calculateur. Il ricane et il vend sa famille au besoin."],
  ["Capone Bege", -1, 1, 0, 1, -1, 0, "Parrain froid. La famille d'abord, tout le reste est négociable."],
  ["Vinsmoke Judge", -2, 2, -1, 0, -1, 1, "Père monstrueux. Il a fabriqué ses fils comme des armes."],
  ["Reiju", 1, 0, 1, 1, -1, 0, "Elle protège en silence dans une famille qui ne le mérite pas."],
  ["Barbe Noire", -2, 2, 2, 1, 2, -2, "Opportuniste absolu. Il rit fort et poignarde plus fort."],
  ["Shiryu", -2, 1, 1, 0, 0, -2, "Il tue par goût. Aucune cause, aucune loyauté."],
  ["Rob Lucci", -2, 0, 2, 0, -2, 2, "La Justice Ténébreuse. Un homme réduit à sa fonction."],
  ["Kaku", 0, 0, 1, 1, 1, 1, "Agent modèle, humour bizarre. Il exécute sans état d'âme."],
  ["Spandam", -2, 1, -2, -1, 1, 0, "Lâche haut placé. Toute sa puissance vient de son titre."],
  ["Enel", -2, 2, 2, -2, 1, 0, "Il se croit dieu et personne ne l'a jamais contredit. Jusqu'à Luffy."],
  ["Gecko Moria", -1, 1, 1, 0, 1, -1, "Il a perdu son équipage et refuse de recommencer à risquer."],
  ["Perona", 0, 1, -1, 0, 1, -1, "Caprices et fantômes négatifs. Plus tendre qu'elle ne l'admet."],
  ["Arlong", -2, 1, 2, 1, -1, -1, "Haine raciale bâtie sur une vraie blessure. Cruauté organisée."],
  ["Capitaine Kuro", -2, 1, -2, -1, -1, 1, "Trois ans de plan pour un peu de calme. Il tuerait ses hommes pour ça."],
  ["Don Krieg", -2, 1, 1, 0, -1, -1, "Il triche, il trahit, il se rend, il recommence."],
  ["Wapol", -2, 1, 0, -1, 1, -1, "Tyran pleurnichard. Il fuit dès que le vent tourne."],
  ["Bellamy", -1, 2, 1, 0, 1, -2, "Il se moquait des rêveurs. Il en est devenu un, trop tard."],
  ["Caesar Clown", -2, 2, -2, -1, 1, -1, "Science sans conscience. Il gaze des enfants en riant."],
  ["Vergo", -2, 0, 2, 0, -2, 2, "Taupe parfaite. Loyauté totale à la pire personne possible."],
  ["Trebol", -2, 1, 1, 1, 1, -1, "Il fabrique des monstres en flattant leurs pires instincts."],
  ["Diamante", -1, 1, 2, 1, 1, -1, "Le spectacle avant la victoire. Cruauté théâtrale."],
  ["Pica", -1, 1, 2, 1, 0, 0, "Colosse susceptible. Une seule remarque et il détruit une ville."],
  ["Kurozumi Orochi", -2, 2, -1, -1, 1, -1, "Rancune héréditaire. Il détruit un pays pour une humiliation."],
  ["Kanjuro", -2, 0, 0, 1, -1, 0, "Vingt ans de trahison patiente. Il pleurait vraiment, en plus."],
  ["Scratchmen Apoo", -1, 1, 0, 1, 2, -2, "Il retourne sa veste en musique. Toujours du bon côté du vent."],
  ["Basil Hawkins", 0, 0, -1, 0, -2, 0, "Il obéit aux probabilités, pas aux gens."],
  ["X Drake", 1, 0, 2, 0, -2, 1, "Infiltré double. Il porte deux masques et n'en supporte aucun."],
  ["Jesus Burgess", -2, 2, 2, 1, 1, -2, "Force brute et fanfaronnade. Il aime son capitaine et le carnage."],
  ["Saint Charlos", -2, 2, -2, -1, 1, 0, "Il tire sur les gens parce qu'il en a le droit. C'est tout."],
  ["Imu", -2, 2, 2, -2, -2, 2, "L'ombre au sommet. Il efface les pays qui savent trop."],
  ["Saturn", -2, 1, 2, -1, -1, 2, "Un des Cinq Doyens. Il traite les vies comme des lignes de rapport."],
  ["Koala", 2, -1, 0, 2, 1, 0, "Ancienne esclave devenue formatrice. Chaleureuse et intraitable."],
  ["Carrot", 2, -1, 1, 2, 2, -1, "Énergie pure, loyauté immédiate. Elle mord pour ses amis."],
  ["Zeff", 2, 0, 2, 1, 0, 0, "Il a donné sa jambe et toute la nourriture. Il n'en a jamais parlé."],
  ["Shirahoshi", 2, -2, 2, 1, -1, 0, "Puissance colossale, cœur incapable de haïr."],
  ["Jaguar D. Saul", 2, -1, 2, 1, 1, -1, "Géant qui rit. Il a désobéi pour sauver une enfant."],
    ],
  },
  naruto: {
    label: "Naruto",
    accent: "#E77B22",
    blurb: "Konoha, Akatsuki, Kage et clans — de l'académie à la guerre.",
    gendered: true,
    female: new Set([
      "Sakura Haruno",
      "Ino Yamanaka",
      "Tenten",
      "Hinata Hyuga",
      "Temari",
      "Tsunade",
      "Kushina Uzumaki",
      "Konan",
      "Sarada Uchiwa",
      "Kaguya Otsutsuki",
    ]),
    roster: [
      ["Naruto Uzumaki", 2, 1, 2, 2, 2, -2, "Le rejeté qui refuse d'abandonner qui que ce soit. Bruyant, obstiné, immense."],
      ["Sasuke Uchiwa", -1, 2, 2, -2, -2, -1, "La vengeance comme unique boussole. Il coupe tout ce qui le ralentit."],
      ["Sakura Haruno", 2, 0, 2, 2, 0, 1, "Elle a rattrapé son retard à la force du poignet. Soigne et frappe."],
      ["Kakashi Hatake", 1, 0, 1, 1, 1, 0, "Nonchalance de façade sur une montagne de culpabilité."],
      ["Iruka Umino", 2, -2, -1, 2, 1, 1, "Le professeur qui a vu l'enfant avant le démon."],
      ["Shikamaru Nara", 1, 0, -2, 1, 1, 0, "Flemmard génial. Il calcule dix coups d'avance en soupirant."],
      ["Choji Akimichi", 2, -2, 2, 2, 1, 0, "Doux jusqu'à ce qu'on touche à ses amis. Alors plus rien ne tient."],
      ["Ino Yamanaka", 1, 1, -1, 2, 1, 0, "Franche, sociable, plus solide qu'elle n'en a l'air."],
      ["Neji Hyuga", 1, 1, 1, 0, -1, 1, "Il croyait au destin. Il a fallu un imbécile têtu pour le convaincre du contraire."],
      ["Rock Lee", 2, 0, 2, 2, 1, 2, "Aucun talent, un travail forcené. Le cœur le plus pur du lot."],
      ["Tenten", 1, 0, 1, 1, 1, 1, "Précision et arsenal. Fiable sans jamais faire de bruit."],
      ["Might Guy", 2, 1, 2, 2, 2, 1, "L'énergie faite homme. Il ouvre les huit portes sans hésiter une seconde."],
      ["Hinata Hyuga", 2, -2, 1, 1, 0, 0, "La timidité qui cache une colonne vertébrale d'acier."],
      ["Kiba Inuzuka", 1, 1, 2, 2, 2, -1, "Instinct animal, grande gueule, loyauté totale."],
      ["Shino Aburame", 1, -1, 0, 1, -1, 1, "Discret jusqu'à l'invisibilité. Il observe et il retient."],
      ["Gaara", 1, 0, 2, 0, -2, 1, "Le monstre devenu protecteur. Il porte le poids de ce qu'il a été."],
      ["Temari", 1, 1, 2, 1, 0, 1, "Autorité naturelle. Elle tranche vite et bien."],
      ["Kankuro", 0, 1, 0, 1, 1, 0, "Marionnettiste narquois. Plus stratège qu'il n'y paraît."],
      ["Jiraiya", 2, 1, 2, 1, 2, -2, "Pervers, brillant, généreux. Il meurt en transmettant."],
      ["Tsunade", 1, 2, 2, 1, 0, 0, "Elle a fui pendant des années. Revenue, elle ne recule plus."],
      ["Orochimaru", -2, 2, -2, -2, 0, 0, "La curiosité sans morale. Les gens sont des contenants."],
      ["Minato Namikaze", 2, 0, 2, 1, 1, 1, "Éclair jaune. Calme absolu au moment décisif."],
      ["Kushina Uzumaki", 2, 1, 2, 2, 2, -1, "Tempérament volcanique, cœur immense."],
      ["Hiruzen Sarutobi", 1, 0, 1, 1, 0, 2, "Sagesse et compromis. Ses silences ont coûté cher."],
      ["Danzo Shimura", -2, 2, 0, -1, -2, 2, "Il sacrifie tout pour un village qui ne saura jamais."],
      ["Itachi Uchiwa", 1, -1, 2, -2, -2, 1, "Il a porté le rôle du monstre pour épargner son frère."],
      ["Obito Uchiwa", -1, 1, 2, -1, -2, -1, "Le deuil transformé en rêve de monde faux."],
      ["Madara Uchiwa", -2, 2, 2, -1, -1, 1, "Certitude absolue et mépris pour la réalité telle qu'elle est."],
      ["Hashirama Senju", 2, 1, 2, 2, 2, 0, "Puissance écrasante et naïveté chaleureuse."],
      ["Tobirama Senju", 0, 1, 2, 1, -1, 2, "Pragmatisme glacial au service de l'institution."],
      ["Kabuto Yakushi", -1, 1, -2, -1, 0, 0, "Sans identité propre, il collectionne celles des autres."],
      ["Zabuza Momochi", -1, 1, 2, -1, -1, -1, "Le démon qui découvre trop tard qu'il tenait à quelqu'un."],
      ["Haku", 1, -2, 1, 1, -1, 1, "Il n'existe que par l'utilité qu'il a pour un autre."],
      ["Kisame Hoshigaki", -2, 1, 2, 0, 1, 0, "Brutalité assumée et humour de requin."],
      ["Deidara", -1, 2, 2, -1, 1, -2, "L'art est une explosion, et il faut que ça se voie."],
      ["Sasori", -2, 1, 0, -2, -1, 1, "Il a fait de lui-même une œuvre pour ne plus rien ressentir."],
      ["Hidan", -2, 1, 2, -1, 1, -1, "Fanatique jouissif. La douleur fait partie du culte."],
      ["Kakuzu", -2, 0, 2, -1, -1, 0, "Tout se compte. Les vies aussi."],
      ["Konan", 1, -1, 1, 0, -2, 1, "Une foi entière placée dans un homme, puis dans son idée."],
      ["Nagato", 0, 1, 2, -1, -2, 0, "La douleur érigée en système de paix."],
      ["Killer B", 2, 2, 2, 1, 2, -2, "Rappeur increvable. Le seul à s'entendre avec sa bête."],
      ["A (Quatrième Raikage)", 1, 2, 2, 1, 0, 1, "Force brute et fierté d'État."],
      ["Kurama", 0, 0, 2, -1, -1, -2, "Des siècles de haine, désamorcés par un gamin insistant."],
      ["Boruto Uzumaki", 1, 1, 1, 1, 1, -2, "Talentueux et agacé de l'être. Il cherche son propre chemin."],
      ["Sarada Uchiwa", 2, 1, 1, 1, 0, 1, "Lucide, ambitieuse, décidée à faire mieux que ses parents."],
      ["Mitsuki", 1, -1, 1, 1, 1, -1, "Curieux et attaché. Sa morale suit ses amitiés."],
      ["Kaguya Otsutsuki", -2, 2, 2, -2, -2, 1, "Une force ancienne qui ne négocie avec personne."],
      ["Shisui Uchiwa", 2, 0, 1, 1, 0, 1, "Il choisit le sacrifice avant que le sacrifice soit demandé."],
    ],
  },
  bleach: {
    label: "Bleach",
    accent: "#5FB0C4",
    blurb: "Shinigami, Espada, Quincy et exilés du Seireitei.",
    gendered: true,
    female: new Set([
      "Rukia Kuchiki",
      "Orihime Inoue",
      "Rangiku Matsumoto",
      "Yachiru Kusajishi",
      "Nemu Kurotsuchi",
      "Soi Fon",
      "Tia Harribel",
      "Neliel Tu Odelschwanck",
      "Nelliel enfant",
      "Ichimaru Rangiku",
      "Bambietta Basterbine",
      "Masaki Kurosaki",
      "Hiyori Sarugaki",
      "Kukaku Shiba",
    ]),
    roster: [
      ["Ichigo Kurosaki", 2, 0, 2, 1, 0, -2, "Il protège, point. Le reste est du détail administratif."],
      ["Rukia Kuchiki", 2, 0, 1, 1, 0, 1, "Devoir et loyauté en tension permanente. Elle tranche du bon côté."],
      ["Orihime Inoue", 2, -2, 0, 2, 1, 0, "Bonté désarmante et courage discret."],
      ["Yasutora Sado", 2, -2, 2, 1, -1, 0, "Il ne parle pas, il encaisse. Pour les autres."],
      ["Uryu Ishida", 1, 1, -1, 0, -1, 2, "Orgueil de dernier héritier. Rigide, fiable, seul."],
      ["Kisuke Urahara", 1, 1, -2, 0, 1, -2, "Génie manipulateur qui prépare tout dix ans à l'avance."],
      ["Yoruichi Shihoin", 1, 1, 2, 1, 2, -2, "Vitesse et malice. Elle n'obéit qu'à ce qu'elle a choisi."],
      ["Byakuya Kuchiki", 1, 2, 2, -1, -2, 2, "La règle avant le sang, jusqu'à ce que ça craque."],
      ["Renji Abarai", 2, 1, 2, 1, 1, 0, "Il court derrière ceux qu'il admire, et les rattrape."],
      ["Toshiro Hitsugaya", 1, 1, 2, 1, -2, 2, "Enfant prodige glacial, agacé qu'on le trouve jeune."],
      ["Rangiku Matsumoto", 1, 0, 1, 2, 2, -2, "Insouciante en surface, marquée en profondeur."],
      ["Kenpachi Zaraki", 0, 2, 2, -1, 1, -2, "Il ne cherche pas à gagner, il cherche à sentir quelque chose."],
      ["Yachiru Kusajishi", 1, -1, 1, 2, 2, -2, "Insouciance totale sur un pouvoir qu'on ne comprend pas."],
      ["Shunsui Kyoraku", 1, 0, 2, 1, 2, -1, "Nonchalance de façade, ruse redoutable en dessous."],
      ["Jushiro Ukitake", 2, -1, 1, 2, 1, 1, "Bienveillance ferme. Il protège ses gens du système."],
      ["Mayuri Kurotsuchi", -2, 2, -2, -2, 1, 0, "La science sans limite. Tout est échantillon, y compris lui."],
      ["Nemu Kurotsuchi", 1, -2, 1, 0, -2, 2, "Obéissance totale à celui qui la maltraite. Un cœur quand même."],
      ["Sajin Komamura", 2, -1, 2, 1, -1, 2, "L'honneur d'un homme qui doute d'être un homme."],
      ["Soi Fon", 0, 1, 1, -1, -2, 2, "Loyauté blessée, méthode létale."],
      ["Gin Ichimaru", 0, 1, 1, -2, 1, -1, "Un sourire qui cache un plan de plusieurs siècles."],
      ["Sosuke Aizen", -2, 2, -2, -2, -1, 1, "Il avait tout prévu, y compris ce que tu allais penser."],
      ["Kaname Tosen", -1, 0, 1, -1, -2, 1, "La justice devenue prétexte à une vengeance."],
      ["Yamamoto", 1, 1, 2, 0, -2, 2, "Mille ans de discipline. La règle et le feu."],
      ["Ulquiorra Cifer", -1, -1, 2, -2, -2, 1, "Le vide qui cherche à comprendre ce qu'est un cœur."],
      ["Grimmjow Jaegerjaquez", -1, 2, 2, -1, 1, -2, "Fierté de prédateur. Il veut gagner seul, ou pas du tout."],
      ["Nnoitra Gilga", -2, 2, 2, -2, 0, -2, "Il veut mourir vaincu par plus fort. Rien d'autre ne l'intéresse."],
      ["Coyote Starrk", 1, -1, 2, 1, 0, -1, "Trop puissant pour avoir de la compagnie. Ça l'a rendu triste."],
      ["Tia Harribel", 1, 0, 2, 2, -1, 1, "Elle se bat pour les siennes, pas pour un trône."],
      ["Szayelaporro", -2, 2, -2, -2, 1, 0, "Vanité de savant. Il se croit au-dessus de l'expérience."],
      ["Neliel Tu Odelschwanck", 2, -1, 2, 1, 1, 0, "Puissance immense mise au service de la douceur."],
      ["Nelliel enfant", 2, -2, 1, 2, 2, -2, "L'innocence qui ne voit pas le danger."],
      ["Ichimaru Rangiku", 1, 0, 1, 2, 1, -1, "Attachement d'enfance qui décide de toute une vie."],
      ["Yhwach", -2, 2, 2, -1, -2, 1, "Il a déjà vu la fin. Il agit en conséquence."],
      ["Jugram Haschwalth", -1, 1, 2, -1, -2, 2, "L'équilibre comme doctrine, la loyauté comme prison."],
      ["Bazz-B", -1, 2, 2, 0, 1, -2, "Rancune ardente et grande gueule assortie."],
      ["Askin Nakk Le Vaar", -1, 1, -1, -1, 1, 0, "Nonchalant, calculateur, difficile à saisir."],
      ["Bambietta Basterbine", -2, 1, 2, 0, 1, -2, "Explosive au sens propre, instable au sens figuré."],
      ["Kugo Ginjo", 0, 1, 2, 0, 0, -1, "Trahi par l'institution, il trahit à son tour."],
      ["Isshin Kurosaki", 2, 0, 2, 1, 2, -2, "Le père clown qui a été un capitaine redoutable."],
      ["Masaki Kurosaki", 2, -1, 1, 2, 1, 0, "Chaleur et courage tranquille. Elle a tout donné."],
      ["Ryuken Ishida", 0, 1, -1, -1, -2, 1, "Froideur choisie pour protéger, sans jamais l'expliquer."],
      ["Kon", 0, -1, -1, 1, 2, -2, "Ridicule, râleur, et étonnamment fidèle."],
      ["Ikkaku Madarame", 1, 2, 2, 1, 1, -1, "Il cache sa vraie force par fierté de bagarreur."],
      ["Yumichika Ayasegawa", 1, 2, 1, 1, 1, -1, "Esthète jusqu'à dissimuler son propre pouvoir."],
      ["Hiyori Sarugaki", 0, 1, 1, 0, 1, -2, "Agressive, franche, incapable de faire semblant."],
      ["Shinji Hirako", 1, 1, 1, 1, 2, -1, "Ironie permanente sur une rancune de cent ans."],
      ["Kukaku Shiba", 1, 2, 2, 1, 1, -2, "Explosive et hospitalière. Elle règne sur son propre chaos."],
      ["Ganju Shiba", 1, 0, 1, 1, 2, -2, "Grande gueule au grand cœur, toujours en retard d'un plan."],
    ],
  },
  jjk: {
    label: "Jujutsu Kaisen",
    accent: "#8E6FC6",
    blurb: "Exorcistes, fléaux et manipulateurs de l'école de Tokyo.",
    gendered: true,
    female: new Set([
      "Nobara Kugisaki",
      "Maki Zenin",
      "Mai Zenin",
      "Kasumi Miwa",
      "Momo Nishimiya",
      "Yuki Tsukumo",
      "Kirara Hoshi",
      "Yorozu",
      "Shoko Ieiri",
      "Utahime Iori",
    ]),
    roster: [
      ["Yuji Itadori", 2, -1, 2, 2, 2, -1, "Il veut que les gens meurent correctement. Naïf et increvable."],
      ["Megumi Fushiguro", 1, 0, 1, 1, -1, 1, "Il sauve ceux qu'il juge bons. Une morale sélective assumée."],
      ["Nobara Kugisaki", 1, 2, 1, 2, 2, -1, "Fière d'elle, franchement, et elle a raison de l'être."],
      ["Satoru Gojo", 1, 2, 2, 0, 2, -2, "Le plus fort, et il le sait. Il change le système par jeu."],
      ["Kento Nanami", 1, 0, 1, 1, -2, 2, "Adulte fatigué qui fait le travail proprement. Horaires compris."],
      ["Maki Zenin", 1, 1, 2, 1, 0, -1, "Elle a tout arraché sans don. La rage comme moteur."],
      ["Toge Inumaki", 1, -1, 1, 1, 1, 1, "Peu de mots, énorme portée. Prudent par nécessité."],
      ["Panda", 1, 0, 2, 2, 1, 0, "Le grand frère du groupe. Solide, drôle, rassurant."],
      ["Yuta Okkotsu", 1, -1, 2, 1, -1, 1, "Immense puissance et doute permanent sur lui-même."],
      ["Aoi Todo", 1, 2, 2, 2, 2, -2, "Théorie de l'amitié et coups de poing. Sincère jusqu'à l'absurde."],
      ["Mai Zenin", 0, 0, -1, 0, -1, 0, "Amertume familiale et amour mal exprimé."],
      ["Kasumi Miwa", 2, -2, 0, 1, 0, 1, "Consciencieuse, ordinaire, et courageuse malgré tout."],
      ["Momo Nishimiya", 0, 1, -1, 1, 0, 1, "Elle défend les siens avec les règles de l'institution."],
      ["Mechamaru", 0, 0, 1, -1, -1, 0, "Il a échangé sa vie contre un corps. Un marché de désespoir."],
      ["Suguru Geto", -2, 2, -1, -1, -1, 1, "Idéaliste devenu monstre par dégoût. Il a une thèse, pas une lubie."],
      ["Ryomen Sukuna", -2, 2, 2, -2, 1, -1, "Cruauté élégante. Il n'a besoin de personne, jamais."],
      ["Mahito", -2, 1, 2, -1, 2, -2, "Curiosité enfantine appliquée à l'âme des autres."],
      ["Jogo", -2, 1, 2, -1, -1, -1, "Fierté brûlée. Il veut une place et n'en aura pas."],
      ["Hanami", -1, -1, 2, 0, -1, 0, "Il défend la forêt. Ce n'est pas de la méchanceté, c'est un camp."],
      ["Dagon", -1, 0, 2, -1, 0, 0, "Naissance récente, puissance ancienne. Il apprend en tuant."],
      ["Choso", 1, 0, 2, 1, -1, 0, "Tout pour ses frères, même après avoir changé de camp."],
      ["Kenjaku", -2, 2, -2, -2, 1, 0, "Mille ans de curiosité sans le moindre attachement."],
      ["Yuki Tsukumo", 1, 2, 2, 0, 2, -2, "Elle veut régler le problème à la racine, pas les symptômes."],
      ["Kinji Hakari", 0, 2, 2, 0, 2, -2, "Il joue sa vie à la machine à sous et il aime ça."],
      ["Kirara Hoshi", 0, 1, 0, 1, 1, -1, "Coquetterie et contrôle du terrain. Elle négocie plus qu'elle ne frappe."],
      ["Naoya Zenin", -2, 2, 2, -1, 0, 1, "Mépris de classe et vitesse insupportable."],
      ["Noritoshi Kamo", 0, 1, 0, 1, -1, 2, "Le poids du nom avant les envies personnelles."],
      ["Yorozu", -1, 2, 2, -2, 1, -2, "Obsession amoureuse transformée en art du meurtre."],
      ["Uraume", -1, -1, 1, -1, -1, 2, "Dévouement glacé à un maître. Aucune question."],
      ["Hiromi Higuruma", 1, 0, 1, -1, -2, 1, "Un homme qui cherchait la justice et a trouvé un pouvoir."],
      ["Takaba", 2, -1, 1, 1, 2, -2, "L'absurde comme arme. Il ne comprend rien et gagne quand même."],
      ["Ino Takuma", 2, -1, 1, 2, 1, 0, "Il veut être à la hauteur de son mentor. Il l'est déjà."],
      ["Utahime Iori", 1, -1, 0, 1, 0, 1, "Compétente, sous-estimée, agacée par Gojo à juste titre."],
      ["Shoko Ieiri", 1, -1, -1, 0, -1, 0, "Elle recolle tout le monde et ne pleure devant personne."],
      ["Yaga Masamichi", 2, 0, 1, 1, -1, 2, "Le directeur qui fabrique des gardiens et les protège."],
      ["Tengen", 0, 0, -1, 0, -1, 1, "Une institution vivante, détachée des individus."],
    ],
  },
  videogames: {
    label: "Jeux solo",
    accent: "#4FA35F",
    blurb: "Protagonistes de jeux solo, de Link au Chevalier Déchu.",
    gendered: true,
    female: new Set([
      "Samus Aran",
      "Ellie",
      "Aloy",
      "Lara Croft",
      "Senua",
      "Kassandra",
      "Jill Valentine",
      "Bayonetta",
      "2B",
      "Chell",
      "Madeline (Celeste)",
    ]),
    roster: [
      ["Link", 2, -2, 2, 1, 0, 1, "Il ne parle pas, il y va. La constance comme héroïsme."],
      ["Samus Aran", 1, 0, 2, -2, -2, 1, "Chasseuse de primes solitaire. Efficace, silencieuse, marquée."],
      ["Master Chief", 2, -1, 2, 1, -1, 2, "Le soldat parfait qui redécouvre lentement qu'il est humain."],
      ["Kratos", -1, 1, 2, -1, -2, -1, "La rage d'abord, la paternité ensuite. Il apprend à s'arrêter."],
      ["Geralt de Riv", 1, 0, 2, -1, -1, 0, "Neutralité affichée, choix moraux permanents. Il grogne et il aide."],
      ["Arthur Morgan", 1, 0, 2, 1, -1, -1, "Un homme mauvais qui décide, trop tard, de bien finir."],
      ["Joel Miller", -1, 0, 2, -1, -2, -2, "Il a sauvé une personne contre le monde entier. Sans regret."],
      ["Ellie", 0, 0, 1, 0, 0, -2, "L'amour et la vengeance dans le même geste. Ça la dévore."],
      ["Aloy", 2, 1, 1, 0, 0, 0, "Curiosité scientifique et rejet des dogmes. Elle veut comprendre."],
      ["Cloud Strife", 1, 1, 2, 1, -2, -1, "Une identité empruntée avant d'oser être lui-même."],
      ["Solid Snake", 1, 0, 2, -1, -1, -1, "Cynique, fatigué, incapable de laisser tomber."],
      ["Lara Croft", 1, 1, 2, -1, 0, -1, "Curiosité obstinée et débrouillardise brutale."],
      ["Nathan Drake", 1, 1, 1, 1, 2, -2, "Charme, blagues et fuite en avant permanente."],
      ["Doomguy", 1, -1, 2, -2, -1, -2, "Aucun discours. Une colère parfaitement dirigée."],
      ["Gordon Freeman", 1, -2, 1, 0, -1, 0, "Un scientifique avec un pied-de-biche. Il avance, c'est tout."],
      ["Isaac Clarke", 1, -1, 1, -1, -2, 0, "Un ingénieur ordinaire dans l'horreur. Il bricole pour survivre."],
      ["Le Loup (Sekiro)", 1, -1, 2, -1, -2, 2, "Devoir absolu envers son maître. La discipline comme identité."],
      ["Le Chasseur (Bloodborne)", 0, -1, 2, -2, -2, -1, "La curiosité qui coûte la raison. Il continue quand même."],
      ["Jin Sakai", 1, 0, 2, 0, -2, -1, "L'honneur abandonné pour sauver ceux qu'il devait protéger."],
      ["Senua", 1, -1, 1, -2, -2, -1, "Un voyage intérieur déguisé en quête. Elle tient debout."],
      ["Commander Shepard", 2, 1, 2, 2, 0, 1, "Le liant. Sa vraie force, c'est de rassembler des impossibles."],
      ["Dovahkiin", 1, 1, 2, -1, 0, -2, "Une destinée immense et zéro obligation de la suivre."],
      ["V (Cyberpunk)", 0, 1, 1, 0, 1, -2, "Le temps compté change tous les calculs. Vivre vite, choisir mal."],
      ["Corvo Attano", 1, -1, 1, -1, -2, 0, "Chaque meurtre évité change le monde. Il le sait."],
      ["Agent 47", -1, -1, 1, -2, -1, 2, "Aucune émotion apparente, une méthode parfaite."],
      ["Max Payne", -1, 0, 1, -2, -2, -2, "Le deuil transformé en autodestruction lente."],
      ["Ezio Auditore", 1, 2, 2, 1, 1, -1, "Vengeance d'abord, sagesse ensuite. Une vie entière de progrès."],
      ["Kassandra", 1, 2, 2, 1, 2, -2, "Mercenaire libre, franche, plus loyale qu'elle ne l'admet."],
      ["Leon S. Kennedy", 2, 0, 2, 1, 1, 1, "Sang-froid impeccable dans le pire des scénarios."],
      ["Jill Valentine", 2, 0, 2, 1, 0, 1, "Compétence tranquille. Elle ne panique jamais."],
      ["Mario", 2, -1, 2, 1, 2, 0, "Optimisme increvable. Il repart au château sans se plaindre."],
      ["Sonic", 1, 2, 2, 1, 2, -2, "Liberté, vitesse, insolence. Il n'attend personne."],
      ["Crash Bandicoot", 1, -1, 2, 1, 2, -2, "Chaos joyeux et zéro plan."],
      ["Kirby", 2, -2, 2, 1, 2, -1, "L'innocence absolue avec une puissance absurde."],
      ["Kazuma Kiryu", 2, 0, 2, 1, -1, 1, "Un code d'honneur inflexible dans un monde qui n'en a plus."],
      ["Niko Bellic", 0, 0, 2, 0, -2, -1, "Il voulait tourner la page. Le passé ne lâche pas."],
      ["John Marston", 1, 0, 2, 1, -1, -1, "Il paie pour ses fautes en essayant de protéger sa famille."],
      ["Sam Porter Bridges", 1, -2, 1, 1, -2, 0, "Il relie les gens en refusant qu'on le touche."],
      ["2B", 1, -1, 2, 0, -2, 2, "L'ordre avant les sentiments, jusqu'à ce que ça devienne intenable."],
      ["Dante", 1, 2, 2, 1, 2, -2, "Blagues et démons. La légèreté sur un deuil familial."],
      ["Bayonetta", 1, 2, 2, 0, 2, -2, "Élégance provocatrice et puissance sans complexe."],
      ["Raiden", 1, 0, 2, 0, -1, -1, "Un enfant soldat qui décide enfin de ses propres guerres."],
      ["Alucard", 1, 0, 2, -2, -2, 1, "Il combat son père et son propre sang. Dignité mélancolique."],
      ["Simon Belmont", 2, 0, 2, 0, -1, 2, "Le devoir familial, génération après génération."],
      ["Ryu", 1, 0, 2, 0, -1, 2, "La voie du combattant, sans gloire ni distraction."],
      ["Chell", 1, -2, 0, -2, 0, -1, "Elle ne dit pas un mot et gagne quand même."],
      ["L'Arrivant (Hollow Knight)", 1, -2, 1, -2, -2, 0, "Silencieux, obstiné, fait pour une tâche qu'il dépasse."],
      ["Madeline (Celeste)", 2, -1, 0, 1, 0, -1, "Elle grimpe surtout contre elle-même. Et elle y arrive."],
      ["Henry (Fire Emblem)", 1, 0, 1, 1, 1, 0, "Le tacticien qui gagne en écoutant tout le monde."],
      ["Le Chevalier Déchu (Dark Souls)", 1, -2, 2, -2, -2, 0, "Il recommence indéfiniment. C'est ça, sa force."],
    ],
  },
  pokemon: {
    label: "Type Pokémon",
    accent: "#D8B430",
    blurb: "Les dix-huit types, lus comme des tempéraments.",
    gendered: false,
    female: new Set([]),
    roster: [
      ["le type Feu", 1, 2, 2, 0, 2, -2, "Impulsif, expressif, incapable de faire les choses à moitié."],
      ["le type Eau", 1, -1, 1, 1, 0, 0, "Adaptable et patient. Il contourne au lieu de forcer."],
      ["le type Plante", 2, -1, 1, 2, 0, 1, "Croissance lente, racines profondes. Il tient dans la durée."],
      ["le type Électrik", 1, 1, 2, 1, 2, -2, "Réactif, rapide, difficile à canaliser."],
      ["le type Glace", 0, 1, 2, -2, -2, 1, "Beau et distant. Il tient les gens à distance de sécurité."],
      ["le type Combat", 1, 1, 2, 1, 0, 2, "Discipline, effort, respect de l'adversaire."],
      ["le type Poison", -1, 0, 1, -1, 1, -1, "Il agit lentement et on s'en aperçoit trop tard."],
      ["le type Sol", 1, -1, 2, 1, -1, 1, "Stable, terre à terre, pas du genre à s'emballer."],
      ["le type Vol", 1, 1, 1, 0, 2, -2, "Besoin d'espace. Il déteste être retenu."],
      ["le type Psy", 0, 2, -2, 0, -1, 1, "Il comprend avant les autres et le fait sentir."],
      ["le type Insecte", 1, -2, 1, 2, 1, 0, "Il travaille en nombre et transforme sa fragilité en force."],
      ["le type Roche", 1, -1, 2, 0, -1, 2, "Solide, têtu, très lent à changer d'avis."],
      ["le type Spectre", -1, 0, 1, -2, 1, -2, "Il joue avec les autres depuis l'ombre, jamais de face."],
      ["le type Dragon", 0, 2, 2, -1, 0, 1, "Fierté et puissance héritées. Il ne s'excuse de rien."],
      ["le type Ténèbres", -2, 1, 1, -1, 0, -2, "Tous les coups sont permis, surtout ceux qu'on ne voit pas."],
      ["le type Acier", 1, 0, 2, 0, -2, 2, "Résistant à presque tout, y compris à ses propres émotions."],
      ["le type Fée", 2, 0, 1, 1, 2, -1, "Douceur trompeuse. Elle terrasse ce qui se croyait intouchable."],
      ["le type Normal", 1, -1, 0, 1, 1, 0, "Polyvalent, sans excès, sous-estimé en permanence."],
    ],
  },
  yugioh: {
    label: "Yu-Gi-Oh",
    accent: "#B8506F",
    blurb: "Duel Monsters et GX : duellistes, rivaux et âmes des Objets du Millénium.",
    gendered: true,
    female: new Set([
      "Téa Gardner",
      "Mai Valentine",
      "Ishizu Ishtar",
      "Rebecca Hawkins",
      "Serenity Wheeler",
      "Mana",
      "Alexis Rhodes",
      "Blair Flannigan",
      "Camula",
    ]),
    roster: [
      ["Yugi Muto", 2, -2, -1, 2, 1, 1, "Petit, doux, et rigoureusement incapable d'abandonner un ami."],
      ["Yami Yugi", 1, 1, 1, 1, -1, 1, "Le pharaon. Assurance royale et sens du devoir jusqu'au bout."],
      ["Seto Kaiba", 0, 2, 2, -2, -2, 1, "Orgueil absolu et travail acharné. Le reste ne l'intéresse pas."],
      ["Joey Wheeler", 2, 1, 2, 2, 2, -2, "Grande gueule, cœur immense, chance parfaitement insolente."],
      ["Tristan Taylor", 2, -1, 2, 2, 1, 0, "Il encaisse pour les autres et n'en fait jamais une histoire."],
      ["Téa Gardner", 2, -1, 0, 2, 1, 1, "L'amitié comme conviction. Elle y croit sans la moindre ironie."],
      ["Ryo Bakura", 1, -2, -1, 1, 0, 1, "Doux, effacé, et habité par quelque chose qu'il ne contrôle pas."],
      ["Yami Bakura", -2, 1, 1, -2, 1, -2, "Il joue avec les autres depuis l'ombre, et il y prend goût."],
      ["Marik Ishtar", -1, 1, 0, -1, -1, -1, "La rancune d'une vie enfermée, retournée contre le monde entier."],
      ["Yami Marik", -2, 2, 2, -2, 1, -2, "La cruauté pure, sans cause et sans limite."],
      ["Ishizu Ishtar", 2, 0, -1, 1, -1, 2, "Elle voit l'avenir et accepte le rôle qu'elle y tient."],
      ["Odion", 2, -2, 2, 1, -1, 2, "Loyauté totale, sans jamais rien réclamer en retour."],
      ["Mai Valentine", 1, 2, 1, 0, 1, -1, "Fière et solitaire. Elle apprend tard à s'appuyer sur quelqu'un."],
      ["Maximillion Pegasus", -1, 2, -2, -1, 2, -1, "Théâtral et excentrique, mû par un deuil qu'il ne nomme jamais."],
      ["Duke Devlin", 1, 2, 0, 1, 2, -1, "Charme calculé et goût du spectacle. Joueur avant tout."],
      ["Rebecca Hawkins", 1, 2, -1, 1, 1, -1, "Génie précoce, caractère assorti. Elle a besoin qu'on la prenne au sérieux."],
      ["Mokuba Kaiba", 2, -1, -1, 2, 1, -1, "Il admire son frère plus que son frère ne se supporte lui-même."],
      ["Salomon Muto", 2, -1, -1, 2, 1, 2, "Le grand-père qui transmet plus qu'il n'enseigne."],
      ["Serenity Wheeler", 2, -2, 0, 2, 0, 0, "Douce et plus solide qu'on ne le croit."],
      ["Weevil Underwood", -2, 1, -1, -1, 1, -2, "Il triche et il glousse. Aucune fierté à défendre."],
      ["Rex Raptor", -1, 1, 2, 0, 1, -1, "Fanfaron sans finesse. Il fonce et il s'étonne de perdre."],
      ["Bandit Keith", -2, 1, 1, -1, 0, -2, "Il ne perd jamais honnêtement, et il ne gagne jamais proprement."],
      ["Mako Tsunami", 1, 1, 2, 0, 1, 0, "Un homme et la mer. Sincère, bruyant, chevaleresque."],
      ["Noah Kaiba", -2, 2, -2, -2, -1, 0, "Un enfant enfermé dans une machine, jaloux de tous les vivants."],
      ["Gozaburo Kaiba", -2, 2, 0, -1, -2, 2, "Il fabrique des héritiers comme on forge des armes."],
      ["Dartz", -2, 2, -1, -1, -2, 1, "Dix mille ans de conviction. Il veut effacer l'humanité pour la sauver."],
      ["Rafael", 1, 0, 2, 0, -2, 1, "Un homme brisé qui protège encore ce qu'il lui reste."],
      ["Shadi", 0, -1, -1, -2, -2, 2, "Gardien silencieux. Il juge et il disparaît."],
      ["le Prêtre Seto", 0, 2, 2, -1, -2, 2, "Le devoir avant l'affection. Il paie ce choix pendant trois millénaires."],
      ["Mahad", 2, -1, 1, 1, -1, 2, "Il donne sa vie pour tenir sa promesse, sans en parler à personne."],
      ["Mana", 2, -1, 0, 2, 2, -1, "Espiègle et douée. Elle apprend en riant."],
      ["Jaden Yuki", 2, 1, 2, 2, 2, -1, "Il joue pour s'amuser, et c'est exactement ce qui le rend imbattable."],
      ["Syrus Truesdale", 1, -2, -1, 2, 1, 0, "Il doute de tout sauf de ses amis."],
      ["Bastion Misawa", 1, 1, -2, 0, -1, 2, "Il calcule tout. Ça marche jusqu'au jour où ça ne marche plus."],
      ["Chazz Princeton", 0, 2, 1, 0, 1, -1, "Insupportable, vexé en permanence, et plus loyal qu'il ne l'avouera."],
      ["Alexis Rhodes", 2, 0, 1, 2, 0, 1, "Compétente et droite. Le pilier discret de la promotion."],
      ["Zane Truesdale", -1, 2, 2, -2, -2, 0, "L'excellence glacée, puis la chute, puis la cruauté."],
      ["Atticus Rhodes", 1, 1, 0, 2, 2, -2, "Le boute-en-train qui a traversé les ténèbres sans le dire."],
      ["Aster Phoenix", 0, 1, 1, -1, -2, 1, "Une vengeance méthodique déguisée en carrière professionnelle."],
      ["Jesse Anderson", 2, 0, 1, 2, 2, -1, "Chaleureux et confiant. Ses cartes lui parlent, et il écoute."],
      ["Axel Brodie", 1, 0, 2, 0, -2, 2, "Soldat avant duelliste. La mission d'abord, les sentiments après."],
      ["Jim Crocodile Cook", 2, 0, 2, 1, 1, 0, "Aventurier tranquille. Rien ne semble pouvoir l'inquiéter."],
      ["Adrian Gecko", -1, 2, -2, -1, 0, 0, "Il investit dans les gens comme dans des actifs."],
      ["le Principal Sheppard", 2, 0, 0, 1, 0, 2, "Il protège ses élèves du système qu'il dirige."],
      ["le Docteur Crowler", -1, 2, -1, -1, 1, 1, "Vanité et petites vengeances. Il s'améliore, très lentement."],
      ["le Professeur Banner", 0, -1, -1, 1, 1, 0, "Bienveillant et énigmatique. Il en sait beaucoup trop."],
      ["Yubel", -2, 1, 1, -2, -2, -1, "Un amour qui fait mal, revendiqué comme une preuve d'amour."],
      ["Sartorius", -1, 2, -2, -1, -1, 1, "Il lit le destin des autres et décide de le corriger."],
      ["Blair Flannigan", 1, 0, -1, 2, 2, -2, "Entêtée et effrontée. Elle s'impose là où on ne l'attend pas."],
      ["Tyranno Hassleberry", 1, 1, 2, 2, 1, 1, "Discipline militaire et camaraderie bruyante."],
      ["Kagemaru", -2, 2, 1, -2, -1, 0, "La peur de vieillir transformée en projet monstrueux."],
      ["Camula", -2, 1, 1, -2, 0, -1, "Elle prend les âmes sans hausser le ton."],
      ["le Professeur Viper", -2, 1, 1, -1, -2, 0, "Un deuil transformé en expérience sur des adolescents."],
      ["Trueman", -2, 0, 2, -2, -2, 1, "Le vide qui prend ton visage et efface ce que tu étais."],
      ["Yusuke Fujiwara", -1, 0, 1, -2, -2, 0, "L'ami perdu revenu comme une ombre."],
    ],
  },
  jojo: {
    label: "JoJo",
    accent: "#C4568F",
    blurb: "Huit parties, des Joestar aux Stand users les plus retors.",
    gendered: true,
    female: new Set([
      "Lisa Lisa",
      "Yukako Yamagishi",
      "Trish Una",
      "Jolyne Cujoh",
      "Ermes Costello",
      "Hot Pants",
      "Lucy Steel",
      "Yasuho Hirose",
      "Mariah",
      "Dragona Joestar",
      "Usagi Alohaoe",
    ]),
    roster: [
  ["Jonathan Joestar", 2, -1, 2, 1, 0, 2, "Le gentleman intégral. Il tend la main même à celui qui vient de le briser."],
  ["Dio Brando", -2, 2, 2, -1, 1, -1, "Ambition née de l'humiliation. Il veut moins régner qu'écraser Jonathan."],
  ["Will A. Zeppeli", 2, 0, 1, 1, 0, 1, "Le mentor qui sait déjà comment ça finit. Il transmet et il paie."],
  ["Robert E. O. Speedwagon", 2, -2, -1, 2, 1, 0, "Voyou devenu la loyauté incarnée. Il finance, il court, il croit."],
  ["Straizo", -1, 1, 1, -1, -1, 0, "Disciple rongé par la peur de vieillir. La fierté avant la vie."],
  ["Joseph Joestar", 1, 1, 0, 1, 2, -2, "Le bluff comme art martial. « Ta prochaine réplique sera… »"],
  ["Caesar Zeppeli", 1, 1, 1, 2, 0, 0, "Séducteur agaçant, ami loyal. Il meurt pour finir une phrase."],
  ["Lisa Lisa", 2, 1, 1, 1, -1, 2, "Maîtresse impassible. La discipline comme forme de tendresse."],
  ["Rudol von Stroheim", 0, 2, 2, 1, 1, 1, "L'Allemagne a la meilleure science ! Ridicule, courageux, increvable."],
  ["Kars", -2, 2, 2, -1, -1, 1, "L'être ultime. Perfection glaciale sans aucun besoin de personne."],
  ["Esidisi", -1, 1, 2, 1, 1, -1, "Il pleure vraiment quand il tue. Émotif, retors, dévoué aux siens."],
  ["Wamuu", 0, 1, 2, 0, -1, 2, "Le guerrier au code intact. L'honneur au-dessus de la victoire."],
  ["Santana", -1, -2, 2, -2, -1, -2, "Curiosité animale. Aucun langage, aucun plan, juste l'instinct."],
  ["Jotaro Kujo", 2, 1, 2, 0, -2, -1, "Peu de mots, jamais un pas en arrière. Sa froideur cache le contraire."],
  ["Noriaki Kakyoin", 2, 0, 1, 2, -1, 1, "Le stratège du groupe. Il calcule tout, jusqu'à son dernier geste."],
  ["Jean Pierre Polnareff", 1, 1, 1, 2, 2, -2, "Cœur immense, cerveau parfois absent. Il fonce, il rit, il pleure."],
  ["Muhammad Avdol", 2, -1, 1, 2, 0, 1, "Le pilier calme. Il protège les autres avant de penser à lui."],
  ["Iggy", 0, 1, 1, -1, 1, -2, "Sale caractère, café et chewing-gum. Il n'aide que quand ça compte."],
  ["DIO", -2, 2, 2, -1, 0, 0, "Charisme absolu et vide total. Il collectionne les âmes par ennui."],
  ["Vanilla Ice", -2, -2, 2, 1, -2, 2, "Dévotion sans limite. Il se vide de son sang sur ordre, sans hésiter."],
  ["Hol Horse", -1, 0, 0, 1, 1, -2, "Toujours numéro deux, et il l'assume. Lâche, sympathique, opportuniste."],
  ["N'Doul", -1, -1, 1, 0, -2, 2, "Aveugle, discipliné, fidèle jusqu'à la mort choisie."],
  ["Terence T. D'Arby", -1, 1, -2, -1, 0, 1, "Il joue les âmes aux jeux de société. Confiance absolue en son art."],
  ["Steely Dan", -2, 1, -2, -2, 1, -2, "Sadisme jouissif. Il te fait mal en te forçant à sourire."],
  ["Alessi", -2, -1, 0, -2, 1, -2, "Lâche qui ne s'attaque qu'aux enfants. Le vilain le plus minable."],
  ["Mariah", -1, 1, -2, -1, 1, -1, "Aguicheuse magnétique. Elle laisse le piège travailler à sa place."],
  ["Pet Shop", -2, 0, 2, -1, -2, 1, "Un faucon. Aucune négociation possible, jamais."],
  ["Josuke Higashikata", 2, 0, 2, 2, 1, -1, "Gentil, drôle, sauveur. Touche pas à sa coiffure."],
  ["Okuyasu Nijimura", 1, -1, 2, 2, 1, -2, "Pas malin, immensément fidèle. Le meilleur ami possible."],
  ["Koichi Hirose", 2, -2, 0, 2, 1, 1, "Le petit qui grandit. Le courage sans la stature."],
  ["Rohan Kishibe", 0, 2, -1, -2, 1, -1, "Le mangaka insupportable. La curiosité passe avant les gens."],
  ["Yukako Yamagishi", 0, 1, 1, 0, 0, -2, "Amour comme obsession totale. Elle s'améliore, à sa manière."],
  ["Shigechi", 0, -1, 1, 1, 1, -1, "Petit égoïste sans méchanceté. Il voulait juste sa part."],
  ["Yoshikage Kira", -2, 1, 1, -2, -1, 2, "Le tueur qui veut la paix. Une vie tranquille et des mains coupées."],
  ["Akira Otoishi", -1, 2, 1, -1, 2, -2, "Rock star du crime. Il fait tout pour la classe."],
  ["Hayato Kawajiri", 1, -1, -2, -1, -2, 0, "Un gosse terrifié qui tient tête en calculant, seul."],
  ["Giorno Giovanna", 1, 1, 1, 1, -1, 1, "Rêve froid et immense. Il veut devenir chef de gang pour purifier."],
  ["Bruno Bucciarati", 2, 0, 1, 2, -1, 1, "Le chef qu'on suit sans discuter. Il choisit le juste, pas le sûr."],
  ["Guido Mista", 1, 0, 1, 2, 2, -1, "Six balles, aucun 4. Simple, drôle, fiable au feu."],
  ["Narancia Ghirga", 1, -1, 1, 2, 1, -2, "Reconnaissance absolue envers ceux qui l'ont ramassé."],
  ["Pannacotta Fugo", 0, 1, -2, 0, -1, 1, "Génie instable. La violence sous le vernis d'école."],
  ["Leone Abbacchio", 1, 0, 1, 1, -2, 0, "Ancien flic pourri, méfiant, rongé. Il finit par croire."],
  ["Trish Una", 1, 1, 1, 1, 0, -1, "De fille protégée à combattante. Elle refuse d'être un colis."],
  ["Diavolo", -2, 2, 2, -2, -2, 0, "La terreur d'être vu. Il efface toute trace, y compris sa fille."],
  ["Doppio", -1, -2, 0, 1, 1, 1, "Serviteur dévoué de sa propre autre moitié. Touchant et flippant."],
  ["Risotto Nero", -1, 0, 1, 2, -2, 1, "Chef d'équipe silencieux. Il tue pour que les siens soient payés."],
  ["Prosciutto", -1, 1, 1, 1, -1, 1, "Le pro qui enseigne. Une fois lancé, on ne s'arrête jamais."],
  ["Pesci", -1, -2, 1, 1, -1, -1, "Trouillard qui trouve son courage trop tard."],
  ["Ghiaccio", -1, 1, 2, 1, 1, -2, "Rage permanente sur des détails absurdes. Explosif et rigoureux."],
  ["Melone", -2, 1, -2, 0, 1, -1, "Vice clinique. Il transforme l'ignoble en méthode."],
  ["Illuso", -2, 2, 0, -2, 1, -1, "Il t'attire dans son miroir et savoure. Vanité pure."],
  ["Cioccolata", -2, 1, 1, -1, 1, -1, "Le sadisme comme science. Il note ses expériences en souriant."],
  ["Secco", -2, -1, 2, -1, 1, -2, "Chien de son maître, puis chien de personne. Imprévisible."],
  ["Jolyne Cujoh", 2, 0, 2, 1, 1, -1, "Rebelle devenue héroïne. Elle démêle et elle recoud."],
  ["Ermes Costello", 1, 0, 1, 2, 1, -1, "Vengeance assumée, amitié plus forte encore."],
  ["Foo Fighters", 2, -1, 1, 2, 1, 0, "Colonie de plancton devenue quelqu'un. Elle apprend à être bonne."],
  ["Weather Report", 1, -1, 2, 1, -2, 0, "Mémoire volée, puissance météo. Le calme avant l'orage littéral."],
  ["Narciso Anasui", -1, 1, 1, 1, 0, -2, "Amoureux dérangeant. Meurtrier dévoué, à sa façon tordue."],
  ["Emporio Alnino", 2, -2, -1, 1, 0, 0, "Le gamin qui survit à tout et gagne à la fin."],
  ["Enrico Pucci", -2, 2, 1, -1, -1, 2, "La foi comme justification. Il veut offrir le destin à l'humanité."],
  ["Jongalli A.", -1, 0, 0, -2, -2, 1, "Assassin méthodique. Aucun contact, aucune émotion."],
  ["Johnny Joestar", 0, 1, 1, 1, -2, -1, "Égoïste qui apprend à marcher, dans tous les sens du terme."],
  ["Gyro Zeppeli", 2, 0, 1, 2, 2, 0, "Blagues nulles et cœur immense. Il court pour sauver un condamné."],
  ["Diego Brando", -2, 2, 2, -1, 0, -1, "Talent brut et rancune de classe. Il gagne, ou il triche."],
  ["Funny Valentine", -2, 2, 1, 0, -1, 2, "Patriote absolu. Il sacrifierait n'importe qui pour son pays."],
  ["Hot Pants", 0, 0, 1, -1, -2, 0, "Rachat silencieux. Elle avance seule et ne s'explique pas."],
  ["Lucy Steel", 2, -2, -2, 1, -1, 1, "Courage discret d'une gamine au milieu des monstres."],
  ["Ringo Roadagain", 0, 1, 1, -2, -1, 2, "Duel loyal ou rien. Il veut mourir face à quelqu'un de digne."],
  ["Sandman", -1, 1, 1, -1, -1, -1, "Il court pour son peuple, et abandonne toute règle en chemin."],
  ["Josuke (Gappy)", 1, 0, 2, 1, 1, -1, "Sans mémoire, sans limites sociales. Curieux et cash."],
  ["Yasuho Hirose", 2, -1, -1, 2, 1, 0, "Elle enquête, elle relie, elle tient tout le monde ensemble."],
  ["Joshu Higashikata", -1, 1, 0, -1, 1, -2, "Jaloux, geignard, dangereux par bêtise."],
  ["Rai Mamezuku", 1, 0, 1, 0, -2, 0, "Expert misanthrope. Compétence contre paiement, pas d'attaches."],
  ["Jobin Higashikata", -1, 1, 1, 0, -1, 0, "Il ferait n'importe quoi pour sa famille. N'importe quoi."],
  ["Tooru", -2, 1, 2, -2, 1, 1, "La calamité polie. Il ne t'attaque jamais, il te laisse mourir."],
  ["Yotsuyu Yagiyama", -1, 0, 1, -1, -1, -1, "Rancune d'ouvrier. Il transforme la boue en piège."],
  ["Jodio Joestar", -1, 1, 1, 1, 1, -2, "Petit dealer ambitieux. Il veut la fortune, et il l'assume."],
  ["Dragona Joestar", 1, 0, 1, 2, 1, 0, "Le frère qui garde la tête froide et la main sur l'équipe."],
  ["Paco Laburantes", 1, -1, 1, 2, 1, -1, "Fidèle au groupe, pas aux règles. Il suit et il encaisse."],
  ["Usagi Alohaoe", 0, 0, 1, 1, 2, -2, "Décontracté, imprévisible, plus fin qu'il n'en a l'air."],
  ["Boingo", -1, -2, -2, 0, 1, -1, "Terrifié par tout. Il lit l'avenir et n'ose rien en faire."],
  ["Yoshihiro Kira", -1, 0, -2, 1, 0, 0, "Un père mort qui couvre les crimes de son fils. Amour aveugle."],
    ],
  },
  lol: {
    label: "League of Legends",
    accent: "#1FA8A0",
    blurb: "Champions de Runeterra : Demacia, Noxus, Ionia, Piltover, Zaun, le Freljord et les Îles Obscures.",
    gendered: true,
    female: new Set([
      "Lux",
      "Jinx",
      "Vi",
      "Caitlyn",
      "Ashe",
      "Sejuani",
      "Lissandra",
      "Anivia",
      "Riven",
      "Irelia",
      "Akali",
      "Ahri",
      "Karma",
      "Kayle",
      "Morgana",
      "Leona",
      "Diana",
      "Sivir",
      "Lulu",
      "Yuumi",
      "Senna",
      "Vayne",
      "Miss Fortune",
      "Illaoi",
      "Soraka",
      "Nami",
      "Camille",
      "Katarina",
      "Cassiopeia",
      "Rell",
      "Samira",
      "Kalista",
    ]),
    roster: [
      ["Garen", 2, 1, 2, 2, 0, 2, "Le soldat exemplaire. Il avance en ligne droite et ça suffit."],
      ["Darius", -1, 2, 2, 0, -2, 1, "La force et la peur comme méthode de commandement."],
      ["Lux", 2, 0, 1, 2, 2, 0, "Lumière et sourire, sur un secret qu'elle cache à sa propre famille."],
      ["Jinx", -2, 1, 1, -1, 2, -2, "Le chaos pour le plaisir du chaos. Plus rien à préserver."],
      ["Vi", 1, 1, 2, 1, 1, -2, "Elle frappe d'abord et remplit le rapport après."],
      ["Caitlyn", 2, 1, -1, 1, 0, 2, "Méthode et patience. Un seul tir, au bon moment."],
      ["Jayce", 1, 2, 1, 1, 1, 0, "Le héros de Piltover, très conscient d'en être un."],
      ["Viktor", -1, 2, -2, -1, -2, 1, "L'évolution glorieuse, débarrassée de la chair et des sentiments."],
      ["Ekko", 2, 1, 1, 2, 2, -1, "Il rembobine jusqu'à trouver la version où tout le monde s'en sort."],
      ["Heimerdinger", 1, 1, -2, 1, 1, 1, "Génie bavard, incapable de s'arrêter avant d'avoir compris."],
      ["Singed", -2, 0, 1, -2, 0, -1, "Il empoisonne le terrain et observe. La curiosité sans morale."],
      ["Warwick", -1, -1, 2, -1, -1, -2, "Un homme transformé en meute d'un seul individu."],
      ["Urgot", -1, 1, 2, -1, -1, -1, "Brisé, reconstruit, et convaincu que la douleur révèle les gens."],
      ["Ashe", 2, 0, 1, 2, -1, 1, "Elle unit les tribus par la diplomatie plutôt que par la conquête."],
      ["Tryndamere", 0, 2, 2, 0, -1, -2, "La rage comme carburant. Il ne tombe jamais, et c'est un problème."],
      ["Sejuani", 0, 1, 2, 1, -2, 0, "Le Freljord ne pardonne rien, elle non plus."],
      ["Lissandra", -2, 2, 1, -2, -2, 1, "Elle a menti pendant des millénaires et n'en a plus honte."],
      ["Braum", 2, -1, 2, 2, 2, 0, "Le cœur du Freljord. Il tient le bouclier pour tout le monde."],
      ["Anivia", 1, 0, 2, 0, -1, 2, "Gardienne patiente. Elle renaît et recommence, sans se plaindre."],
      ["Volibear", -1, 1, 2, 0, -1, -1, "L'ancienne foi, furieuse d'avoir été oubliée."],
      ["Yasuo", 0, 1, 2, -1, -2, -2, "Il court après un pardon que personne ne peut lui accorder."],
      ["Yone", 0, 0, 2, -1, -2, 1, "Il traque ce qu'il est devenu, sans espoir de guérison."],
      ["Riven", 1, 0, 2, -1, -2, -1, "Une lame brisée qui cherche à réparer ce qu'elle a servi."],
      ["Irelia", 2, 1, 2, 2, 0, 0, "Elle danse au milieu de la guerre et refuse de plier."],
      ["Zed", -1, 2, 2, -1, -2, -2, "Il a choisi l'interdit parce que ça marchait mieux."],
      ["Shen", 1, -1, 2, 1, -2, 2, "L'équilibre avant l'attachement. Il refuse de choisir un camp."],
      ["Akali", 1, 1, 2, -1, 0, -2, "Elle a quitté l'ordre pour frapper à sa manière."],
      ["Kayn", -1, 2, 2, -1, 1, -2, "Ambitieux au point de négocier avec l'arme qui le dévore."],
      ["Master Yi", 1, -1, 2, 0, -1, 2, "Dernier de son école. Il porte une discipline morte."],
      ["Ahri", 1, 1, 1, 0, 2, -1, "Charmeuse par nature, en quête d'une humanité qu'elle a volée."],
      ["Sett", 0, 2, 2, 1, 1, -1, "Le patron. Il respecte ceux qui encaissent sans tomber."],
      ["Lee Sin", 2, 0, 2, 1, -1, 2, "Il s'est aveuglé pour réparer une faute. Il n'en parle jamais."],
      ["Karma", 2, -1, 1, 2, 0, 2, "Des siècles de mémoire au service de la retenue."],
      ["Jhin", -2, 2, 0, -2, 1, 1, "Il tue en quatre temps parce que quatre, c'est beau."],
      ["Kayle", 1, 2, 2, 0, -2, 2, "La justice absolue, devenue incapable de nuance."],
      ["Morgana", 0, 1, 1, 0, -1, -2, "Elle a choisi les mortels contre sa sœur, et la loi contre elle."],
      ["Leona", 2, -1, 2, 2, -1, 2, "Le bouclier qui se met devant, chaque fois, sans discuter."],
      ["Diana", 0, 1, 2, -2, -2, -1, "Elle a eu raison seule, et ça lui a coûté tout le reste."],
      ["Pantheon", 2, 1, 2, 1, -1, 1, "Un mortel qui a tenu tête à un dieu et a survécu à l'affront."],
      ["Aatrox", -2, 2, 2, -2, -2, 0, "Il veut mourir et détruire le monde qui l'en empêche."],
      ["Nasus", 1, 0, 2, -1, -1, 2, "Le gardien du savoir. Il attend, il note, il n'oublie rien."],
      ["Renekton", -1, 1, 2, -1, -2, -2, "La folie d'un frère enterré vivant trop longtemps."],
      ["Azir", 0, 2, 2, 1, -1, 2, "Un empereur qui veut reconstruire un empire mort."],
      ["Xerath", -2, 2, -1, -2, -1, 0, "Il a brisé ses chaînes et méprise tout ce qui reste humain."],
      ["Sivir", 0, 2, 1, 0, 1, -1, "Elle travaille pour l'or et découvre tard qu'elle a un sang à honorer."],
      ["Rammus", 1, -2, 2, 0, 2, 0, "Il roule. Il ne dit presque rien. Ça marche."],
      ["Teemo", 0, -1, -1, 1, 2, 1, "Adorable, discipliné, et parfaitement impitoyable."],
      ["Veigar", -1, 2, -2, -1, 2, -2, "Minuscule, furieux, et bien plus dangereux qu'il n'en a l'air."],
      ["Lulu", 2, -1, -1, 2, 2, -2, "Elle transforme le monde en jeu, que ça arrange ou non."],
      ["Yuumi", 1, -2, -2, 2, 2, -2, "Elle ne fait rien seule et rend les autres meilleurs."],
      ["Bard", 1, -2, 0, 1, 1, -1, "Il veille sur l'univers selon une logique que personne ne saisit."],
      ["Thresh", -2, 2, 1, -2, 1, 0, "Il collecte les âmes et prend son temps pour les briser."],
      ["Viego", -2, 1, 2, -2, -2, -2, "Un deuil devenu fléau. Il a détruit un royaume pour une personne."],
      ["Kalista", -2, 0, 2, -2, -2, 1, "L'esprit de la vengeance. Elle honore les serments, jamais les vivants."],
      ["Yorick", 0, -1, 2, -1, -2, 1, "Le dernier de son ordre, seul avec un devoir sans fin."],
      ["Senna", 2, 0, 1, 1, -1, 0, "Elle est revenue de la mort et refuse d'y laisser les autres."],
      ["Lucian", 1, 0, 2, 1, -1, -1, "Il a poursuivi la vengeance jusqu'à comprendre qu'elle ne rend rien."],
      ["Vayne", -1, 0, 1, -2, -2, -2, "La vengeance méthodique, exécutée seule et de nuit."],
      ["Graves", 0, 1, 2, 0, 1, -2, "Rancunier, direct, et fidèle à un seul homme."],
      ["Twisted Fate", 0, 1, -1, 0, 2, -2, "Il triche avec le sourire et disparaît avant l'addition."],
      ["Miss Fortune", 0, 2, 1, 1, 1, -1, "Capitaine par mérite. La vengeance d'abord, la fortune ensuite."],
      ["Gangplank", -2, 2, 2, -1, 0, -2, "Il a fait sauter son propre port plutôt que de le partager."],
      ["Illaoi", 1, 2, 2, 0, 1, 1, "Elle teste ton âme et te laisse vivre avec le résultat."],
      ["Pyke", -2, 0, 2, -2, 0, -2, "Une liste de noms, et il la remonte un par un."],
      ["Nautilus", 0, -1, 2, 0, -2, 1, "Trahi et noyé, il remonte chercher ceux qui l'ont laissé."],
      ["Ornn", 1, -1, 2, -1, 0, 2, "Il forge, il grogne, il ne veut voir personne."],
      ["Malphite", 1, -2, 2, 0, -1, 1, "Lent, massif, et bien plus réfléchi qu'on ne l'imagine."],
      ["Ivern", 2, -1, 1, 2, 2, -1, "Il parle aux arbres et refuse de faire du mal à quoi que ce soit."],
      ["Zilean", 1, 0, -2, 1, 0, 1, "Il a vu toutes les fins possibles et essaie encore d'en changer une."],
      ["Soraka", 2, -2, -1, 2, 0, 1, "Elle a renoncé aux étoiles pour soigner des mortels."],
      ["Nami", 2, -1, 1, 2, 1, 0, "Elle a quitté les siens pour tenir une promesse ancienne."],
      ["Jax", 1, 2, 2, 0, 1, -1, "Le dernier vrai combattant, et il cherche toujours un adversaire."],
      ["Camille", -1, 2, 1, -1, -1, 2, "L'efficacité au-dessus de la famille, du sang et du reste."],
      ["Swain", -2, 2, -2, 0, -2, 2, "Il sacrifie ce qu'il faut, y compris lui-même, pour l'empire."],
      ["Katarina", 0, 2, 2, 0, 1, -2, "Rapide, fière, et incapable de suivre un plan jusqu'au bout."],
      ["Talon", -1, 0, 2, -2, -1, -1, "Un couteau qui a trouvé une famille et n'ose pas s'y attacher."],
      ["Cassiopeia", -2, 2, 1, -2, 0, 0, "Elle a payé sa beauté au prix fort et compte se rembourser."],
      ["Draven", -1, 2, 2, -1, 2, -2, "Le spectacle avant la victoire. Le public d'abord, toujours."],
      ["Rell", 2, 1, 2, 1, -1, -1, "Elle a brisé ses chaînes et casse celles des autres."],
      ["Samira", 0, 2, 2, 0, 2, -2, "Elle cherche le danger parce que le reste l'ennuie."],
    ],
  },
  eyeshield: {
    label: "Eyeshield 21",
    accent: "#7FBF2F",
    blurb: "Devil Bats, White Knights, Naga, Alexanders et tous leurs adversaires.",
    gendered: true,
    female: new Set([
      "Mamori Anezaki",
      "Suzuna Taki",
      "Karin Koizumi",
      "Julie Sawai",
      "Aki",
    ]),
    roster: [
      ["Sena Kobayakawa", 2, -2, 2, 2, 1, 0, "Le larbin devenu foudre. Il court d'abord par peur, puis par choix."],
      ["Yoichi Hiruma", -1, 2, -2, 1, 1, -2, "Il fait chanter le monde entier pour emmener son équipe au sommet."],
      ["Ryokan Kurita", 2, -2, 2, 2, 1, 1, "Une montagne qui pleure facilement. La gentillesse comme force brute."],
      ["Taro Raimon", 2, 1, 2, 2, 2, -1, "Il saute plus haut que tout le monde et parle deux fois plus."],
      ["Gen Takekura", 1, 0, 2, 2, -1, 1, "Le vieux briscard revenu tenir sa promesse, trois ans plus tard."],
      ["Mamori Anezaki", 2, 0, -1, 2, 0, 2, "Elle materne, elle organise, et elle finit par comprendre le jeu."],
      ["Suzuna Taki", 2, 0, -1, 2, 2, -1, "L'énergie de l'équipe. Elle voit les gens avant les statistiques."],
      ["Manabu Yukimitsu", 2, -2, -1, 2, 0, 2, "Aucun don. Il compense par un travail que personne ne voit."],
      ["Daikichi Komusubi", 2, -2, 2, 2, 0, 2, "Il ne parle presque pas et suit son maître jusqu'au bout."],
      ["Tetsuo Ishimaru", 1, -2, 1, 2, 0, 1, "Si discret qu'on l'oublie sur le terrain. C'est devenu une arme."],
      ["Natsuhiko Taki", 1, 2, 0, 1, 2, -2, "Il se croit génial, il est ridicule, et il reste quand même."],
      ["Kazuki Jumonji", 1, 0, 2, 2, 0, -1, "L'ancienne racaille qui découvre ce que veut dire jouer ensemble."],
      ["Koji Kuroki", 1, 0, 2, 2, 1, -1, "Il suit ses potes partout, y compris vers quelque chose de mieux."],
      ["Shozo Toganou", 1, 0, 1, 2, 1, -1, "Le lecteur de mangas qui s'est mis à lire le jeu adverse."],
      ["Doburoku Sakaki", 1, 0, 1, 1, 1, -2, "Un entraîneur alcoolique qui sait exactement ce qu'il regarde."],
      ["Seijuro Shin", 2, 0, 2, 1, -2, 2, "La discipline absolue. Il s'entraîne quand tout le monde dort."],
      ["Haruto Sakuraba", 2, -1, 1, 2, 1, 0, "L'idole qui a tout rasé pour redevenir un joueur, pas une image."],
      ["Ichiro Takami", 1, 1, -2, 2, -1, 2, "Il lit le terrain comme un plan. Rien ne le presse."],
      ["Makoto Otawara", 1, 2, 2, 1, 2, -2, "Une force de la nature sans aucun filtre."],
      ["Agon Kongo", -2, 2, 2, -2, 0, -2, "Un talent monstrueux gâché par le mépris qu'il a pour l'effort."],
      ["Unsui Kongo", 2, -1, 1, 2, -1, 2, "Il travaille cent fois plus que son frère et ne le rattrapera jamais."],
      ["Ikkyu Hosokawa", 1, 1, 1, 1, 1, 0, "Petit, rapide, obsédé par l'idée de battre plus grand que lui."],
      ["Kid", 1, 1, 1, 1, 1, 1, "Le plus rapide à dégainer. Calme jusqu'à l'insolence."],
      ["Tetsuma Jo", 1, -2, 2, 1, -2, 2, "Il exécute l'ordre reçu, littéralement, jusqu'à en mourir."],
      ["Riku Kaitani", 2, 0, 2, 2, 0, 1, "L'ami d'enfance qui a montré à Sena qu'on pouvait courir pour quelqu'un."],
      ["Kotaro Sasaki", 1, 2, 1, 1, 2, 1, "Tout doit être smart. Y compris ce qui ne l'est pas du tout."],
      ["Hayato Akaba", 1, 1, 2, 1, -1, 1, "Il analyse tout comme une partition et joue la note juste."],
      ["Kengo Mizumachi", 1, 1, 2, 2, 2, -2, "Insouciant, increvable, et incapable de rester habillé."],
      ["Shun Kakei", 1, 1, 2, 0, -2, 2, "Froid, exigeant, et respecté sans avoir à le demander."],
      ["Reiji Marco", -1, 2, -2, 1, 1, 0, "Il manipule son équipe comme un metteur en scène cynique."],
      ["Rikiya Gaou", -2, 0, 2, -1, -1, -2, "La destruction pure. Il ne joue pas, il casse."],
      ["Hiromi Kisaragi", -1, 1, 1, 1, 1, -1, "Sournois et théâtral, il aime que ça fasse mal."],
      ["Takeru Yamato", 2, 1, 2, 2, 1, 2, "Le joueur parfait. Talent, travail et fair-play, sans faille."],
      ["Taka Honjo", 1, 2, 1, 0, -1, 1, "Il se croit hors compétition jusqu'à ce qu'on l'oblige à se battre."],
      ["Karin Koizumi", 2, -2, -1, 2, 0, 1, "Terrorisée par le public, imbattable une fois lancée."],
      ["Rui Habashira", -2, 1, 2, 0, 0, -2, "Une racaille qui joue comme il vit : sale et rancunier."],
      ["Kazuki Banba", 1, 0, 2, 2, -1, 2, "Un mur qui tient sa ligne sans jamais élever la voix."],
      ["Homer Fitzgerald", 1, 1, 2, 1, 1, 0, "Le receveur américain qui joue pour son quarterback, pas pour lui."],
      ["Panther", 2, -1, 2, 2, 1, -1, "Un gamin des rues devenu vitesse pure. Sincère jusqu'à la naïveté."],
      ["Mr. Don", 1, 2, 2, 1, 2, -1, "Star américaine, arrogante et étonnamment généreuse."],
      ["Clifford D. Louis", -1, 2, -2, -1, 0, 1, "Il calcule le match comme une opération financière."],
      ["Yamabushi", 1, 0, 2, 1, 1, -1, "Il fonce en hurlant et ça marche plus souvent qu'on ne croit."],
      ["Julie Sawai", 1, 0, -2, 2, 0, 2, "Manager lucide. Elle voit ce que les joueurs refusent de voir."],
      ["Aki", 2, -1, -1, 2, 1, 1, "Elle suit l'équipe de près et voit ce qui se joue hors du terrain."],
      ["Ibarada", 1, -1, 2, 2, -1, 2, "Un mur discret de Teikoku. Il fait le travail dont personne ne parle."],
      ["Heracles", 0, 1, 2, 1, 0, 0, "Une masse qui règle les choses par la puissance, sans détour."],
      ["Dojiro Tenma", 0, 2, 1, 0, 1, -1, "Il vise le sommet et ne s'imagine nulle part ailleurs."],
      ["Sasuke Kanaguchi", -1, 1, 2, 0, 0, -2, "Il joue dur et compte beaucoup sur la peur qu'il inspire."],
      ["Onihei Yamamoto", 1, 0, 2, 1, -1, 2, "Un vétéran qui tient sa ligne sans jamais se plaindre."],
      ["Buharou Ushijima", 1, -1, 2, 1, -1, 1, "Une force lente et têtue, très difficile à déplacer."],
      ["Bud Walker", 0, 2, 2, 1, 1, 0, "Athlète américain sûr de son gabarit autant que de son entraînement."],
      ["Tatanaka", 1, 0, -1, 1, 0, 1, "Il mise sur la technique et l'expérience plutôt que sur la puissance."],
    ],
  },
  films: {
    label: "Films",
    accent: "#C87E4F",
    blurb: "Personnages de cinéma, du Parrain à Ocean's Eleven en passant par l'animation.",
    gendered: true,
    female: new Set([
      "Sarah Connor",
      "Ellen Ripley",
      "Leia Organa",
      "Hermione Granger",
      "Trinity",
      "Clarice Starling",
      "Mathilda",
      "Mia Wallace",
      "La Mariée",
      "Scarlett O'Hara",
      "Furiosa",
      "Katniss Everdeen",
      "Amélie Poulain",
      "Mary Poppins",
      "Marge Gunderson",
      "Chihiro",
      "Mulan",
      "Tess Ocean",
      "Tess Ocean",
    ]),
    roster: [
      ["Michael Corleone", -2, 1, -1, 0, -2, 1, "Il voulait rester en dehors. Il est devenu pire que son père."],
      ["Vito Corleone", -1, 1, 0, 2, -1, 2, "La famille avant tout, et une violence toujours justifiée par elle."],
      ["Tony Montana", -2, 2, 2, -1, 1, -2, "Tout, tout de suite, et tant pis pour ce qui brûle en route."],
      ["Travis Bickle", -1, 1, 1, -2, -2, -2, "La solitude tournée en croisade. Il ne sait plus ce qu'il répare."],
      ["Rocky Balboa", 2, -2, 2, 2, 0, 0, "Il ne gagne pas toujours. Il tient debout, c'est tout ce qu'il demande."],
      ["Le T-800", 1, -2, 2, 0, 0, 2, "Programmé pour tuer, reprogrammé pour protéger. Il apprend."],
      ["Sarah Connor", 1, 0, 2, 0, -2, -1, "Elle est devenue l'arme qu'il fallait pour sauver son fils."],
      ["Ellen Ripley", 2, 0, 2, 0, -1, 0, "Compétente, seule, et la dernière à céder à la panique."],
      ["Indiana Jones", 1, 1, 2, 0, 2, -2, "Il improvise tout et s'en sort par obstination."],
      ["Han Solo", 1, 2, 1, 1, 2, -2, "Cynique par posture. Il revient toujours au dernier moment."],
      ["Luke Skywalker", 2, 0, 2, 1, 0, 0, "Il croit en la rédemption même quand personne d'autre n'y croit."],
      ["Dark Vador", -2, 2, 2, -1, -2, 2, "L'obéissance absolue à un ordre qu'il finit par briser."],
      ["Leia Organa", 2, 2, 1, 2, 0, 1, "Elle commande sans jamais demander la permission."],
      ["Yoda", 1, 0, 1, 1, 1, 2, "Neuf cents ans de patience, et un humour qui désarme."],
      ["Obi-Wan Kenobi", 2, 0, 1, 1, 1, 2, "Le devoir avant l'affection, et ça lui coûte cher."],
      ["Gandalf", 2, 1, 2, 2, 1, 1, "Il guide sans décider à la place des autres."],
      ["Frodon", 2, -2, -1, 1, -2, 1, "Il porte ce que personne ne peut porter, et ça le vide."],
      ["Aragorn", 2, -1, 2, 2, -1, 1, "Il a fui son trône avant d'accepter d'en être digne."],
      ["Gollum", -2, -1, 0, -2, 0, -2, "Deux voix, un anneau, plus rien d'autre."],
      ["Samsagace Gamegie", 2, -2, 1, 2, 0, 2, "Le vrai héros. Il porte celui qui porte le fardeau."],
      ["Harry Potter", 2, 0, 1, 2, 0, -1, "Il n'a jamais voulu être élu, il fait le travail quand même."],
      ["Hermione Granger", 2, 1, -2, 2, 0, 2, "Elle sait déjà la réponse et le fait savoir."],
      ["Severus Rogue", 0, 1, -1, -2, -2, 1, "Une vie entière de fidélité, déguisée en méchanceté."],
      ["Albus Dumbledore", 1, 1, -1, 1, 1, 1, "Il manipule ceux qu'il aime pour un bien qu'il juge supérieur."],
      ["Voldemort", -2, 2, 2, -2, -1, 0, "La peur de la mort poussée jusqu'à cesser d'être humain."],
      ["Neo", 1, -1, 2, 1, -1, -1, "Il doute jusqu'au bout, puis il accepte ce qu'il est."],
      ["Morpheus", 2, 2, 1, 2, -1, 2, "Une foi inébranlable dans quelqu'un d'autre que lui."],
      ["Trinity", 2, -1, 2, 1, -1, 1, "Efficace, silencieuse, et loyale au-delà du raisonnable."],
      ["John Wick", -1, -1, 2, -2, -2, 1, "On a tué son chien. Le reste est de la mécanique."],
      ["Marty McFly", 1, 0, 0, 1, 2, -2, "Impulsif dès qu'on le traite de dégonflé."],
      ["Doc Brown", 1, 1, -2, 1, 2, -2, "Génie excentrique, incapable de résister à une expérience."],
      ["Forrest Gump", 2, -2, 1, 2, 1, 1, "Il fait ce qu'on lui a dit de faire, avec une fidélité désarmante."],
      ["Jack Sparrow", 0, 2, 0, 0, 2, -2, "Toujours un plan, jamais celui qu'on croit."],
      ["Maximus", 2, 0, 2, 2, -2, 2, "Général, esclave, gladiateur. Il n'a jamais changé de code."],
      ["James Bond", 0, 2, 2, -1, 1, 0, "Charme, violence et rapport hiérarchique compliqué."],
      ["Ethan Hunt", 2, 0, 2, 2, 0, -2, "Il désobéit systématiquement pour ne perdre personne."],
      ["Jason Bourne", 1, -1, 2, -2, -2, -1, "Il cherche qui il était et n'aime pas la réponse."],
      ["Clarice Starling", 2, 0, -1, 0, -2, 2, "Elle avance dans la gueule du loup pour faire son travail."],
      ["Hannibal Lecter", -2, 2, -2, -2, 1, 1, "Une politesse exquise sur un appétit sans fond."],
      ["Léon", 1, -2, 2, -2, -2, 1, "Un tueur analphabète qui apprend à s'attacher, trop tard."],
      ["Mathilda", 0, 1, 0, 1, 0, -2, "Douze ans, un deuil et une envie de vengeance très adulte."],
      ["Vincent Vega", -1, 0, 1, 1, 2, -1, "Nonchalant jusqu'à l'accident. Il ne réfléchit jamais assez."],
      ["Jules Winnfield", 0, 1, 2, 1, 2, 0, "Il récite l'Ancien Testament avant de tirer, puis il arrête."],
      ["Mia Wallace", 0, 2, -1, 0, 2, -1, "Elle teste les gens pour voir jusqu'où ils la suivent."],
      ["La Mariée", -1, 1, 2, -2, -1, 1, "Une liste de noms, rayés un par un, sans négociation."],
      ["Tyler Durden", -2, 2, 2, 0, 2, -2, "Il te libère en détruisant tout ce qui te tenait debout."],
      ["Andy Dufresne", 2, -1, -2, 1, -1, 2, "Vingt ans de patience et une seule nuit d'orage."],
      ["Ellis Boyd Redding", 2, -1, 0, 2, 0, 0, "Il a survécu en s'adaptant, et il a failli ne pas savoir vivre dehors."],
      ["Atticus Finch", 2, -1, -1, 1, -1, 2, "Il défend une cause perdue parce que c'est la bonne."],
      ["Rick Blaine", 1, 1, 1, 0, 0, -1, "Il joue les cyniques et fait le sacrifice quand même."],
      ["Scarlett O'Hara", -1, 2, 1, -1, 1, -2, "Elle survit à tout, y compris à ceux qui l'aimaient."],
      ["Truman Burbank", 2, -1, -1, 1, 1, -2, "Il choisit l'inconnu plutôt qu'un bonheur écrit par d'autres."],
      ["Roy Batty", 0, 2, 2, -1, -2, -2, "Il veut plus de vie, et il finit par en offrir une."],
      ["Rick Deckard", 0, 0, 1, -2, -2, 0, "Il fait un travail auquel il ne croit plus."],
      ["Furiosa", 2, 0, 2, 2, -2, -1, "Elle vole ce qu'il faut à qui il faut, pour les bonnes raisons."],
      ["Max Rockatansky", 1, -2, 2, -2, -2, -1, "Il ne veut aider personne et le fait quand même."],
      ["Katniss Everdeen", 2, -1, 1, 1, -2, -2, "Elle refuse de jouer le rôle qu'on lui écrit, à chaque fois."],
      ["Amélie Poulain", 2, -1, -2, 0, 2, -1, "Elle arrange la vie des autres et fuit la sienne."],
      ["Mary Poppins", 2, 2, -1, 1, 2, 2, "Parfaite en tout point, et elle le sait très bien."],
      ["Willy Wonka", -1, 2, -1, -1, 2, 1, "Un enchanteur qui teste les enfants comme des cobayes."],
      ["Marge Gunderson", 2, -2, -1, 1, 1, 2, "Enceinte, imperturbable, et bien plus fine que tout le monde."],
      ["Chihiro", 2, -2, 0, 1, -1, 0, "Une gamine terrifiée qui apprend à tenir sa parole."],
      ["Mulan", 2, 0, 2, 1, 1, -2, "Elle ment sur qui elle est pour sauver son père."],
      ["Simba", 1, 0, 2, 1, 1, -1, "Il fuit sa faute pendant des années avant d'oser rentrer."],
      ["Scar", -2, 2, 0, -1, 1, 0, "L'amertume du second, transformée en fratricide élégant."],
      ["Shrek", 1, -1, 2, 0, 1, -2, "Bourru, solitaire, et beaucoup plus tendre qu'il ne l'admet."],
      ["Woody", 2, 1, 0, 2, 1, 1, "Il défend sa place, puis apprend à la partager."],
      ["Wall-E", 2, -2, 0, 1, 1, 0, "Il range le monde et attend quelqu'un à qui parler."],
      ["Remy", 1, 0, -1, 1, 1, -2, "Il refuse la place qu'on lui assigne parce qu'il a du goût."],
      ["Danny Ocean", 0, 2, -2, 1, 1, -1, "Il monte un braquage impossible surtout pour récupérer son ex-femme."],
      ["Rusty Ryan", 0, 0, -2, 2, 1, 0, "Il tient toute l'opération depuis le second rôle, en mangeant."],
      ["Linus Caldwell", 1, -1, -1, 1, 1, 0, "Il veut prouver qu'il vaut mieux que le nom de son père."],
      ["Basher Tarr", 0, 1, 1, 2, 2, -1, "Explosifs et grande gueule. Il improvise quand le plan saute."],
      ["Livingston Dell", 1, -2, -2, 1, -1, 1, "Le technicien qui panique et fait le travail quand même."],
      ["Yen", 1, -2, 2, 1, 1, 1, "Il ne parle pas la langue et fait ce que personne d'autre ne peut faire."],
      ["Reuben Tishkoff", 0, 2, -2, 2, 1, -1, "Il finance par rancune, et pour le plaisir de voir Benedict tomber."],
      ["Saul Bloom", 0, 1, -2, 1, -1, 1, "Un vieux monsieur fatigué qui joue le rôle de sa vie."],
      ["Frank Catton", 0, 0, -1, 1, 1, -1, "Il entre par la porte de service et personne ne le remarque."],
      ["Turk et Virgil Malloy", 0, 1, 1, 2, 2, -2, "Deux frères qui s'engueulent sans arrêt et se complètent parfaitement."],
      ["Terry Benedict", -2, 2, -2, -2, -2, 2, "Aucune émotion dans l'équation. Il compte, et il n'oublie rien."],
      ["Tess Ocean", 1, 1, -1, 0, 0, 1, "Elle a fini par choisir la lucidité plutôt que le charme."],
    ],
  },
};

const UNIVERSE_KEYS = Object.keys(UNIVERSES);

function poolFor(universe, gender) {
  const u = UNIVERSES[universe];
  if (gender === "x" || u.gendered === false) return u.roster;
  return u.roster.filter((c) => u.female.has(c[0]) === (gender === "f"));
}

// amplitude reelle du vivier selectionne : evite de tasser tous les profils au centre
function rangeOf(pool) {
  const r = {};
  AXES.forEach((ax, i) => {
    const vals = pool.map((c) => c[i + 1]);
    r[ax] = { min: Math.min(...vals), max: Math.max(...vals) };
  });
  return r;
}

function fitToPool(profile, range) {
  const f = {};
  AXES.forEach((ax) => {
    const { min, max } = range[ax];
    const span = max - min;
    f[ax] = span === 0 ? min : min + ((profile[ax] + 2) / 4) * span;
  });
  return f;
}

function rank(rawProfile, pool) {
  const range = rangeOf(pool);
  const profile = fitToPool(rawProfile, range);
  return pool
    .map((c) => {
      const [name, m, e, f, s, t, o, desc] = c;
      const vec = { M: m, E: e, F: f, S: s, T: t, O: o };
      const d = AXES.reduce((acc, ax) => {
        const diff = profile[ax] - vec[ax];
        return acc + WEIGHTS[ax] * diff * diff;
      }, 0);
      return { name, desc, vec, dist: Math.sqrt(d) };
    })
    .sort((a, b) => a.dist - b.dist);
}

const COMMON_QUESTIONS = [
  {
    q: "Tu trouves un portefeuille dans la rue : 800 € en liquide, une carte d'identité, une adresse à dix minutes à pied.",
    a: [
      ["Je vais à l'adresse et je le rends en main propre.", { M: 2, O: 1 }],
      ["Je le dépose au commissariat.", { O: 2, E: -1 }],
      ["Je garde l'argent et je renvoie les papiers.", { M: -2, T: 1 }],
      ["Je garde tout.", { M: -2, O: -2, E: 1 }],
      ["Je poste une annonce et j'attends qu'on me contacte.", { F: -1, S: 1 }],
      ["Je le laisse où il est. Ce n'est pas mon affaire.", { S: -2, T: -1, M: -1 }],
    ],
  },
  {
    q: "Ton meilleur ami te demande 2000 €. Tu sais qu'il ne te les rendra pas.",
    a: [
      ["Je les donne et je considère d'avance que c'est un cadeau.", { M: 2, S: 2, E: -1 }],
      ["Je refuse, et je lui explique exactement pourquoi.", { M: 1, O: 2, F: 1 }],
      ["Je prête, avec un échéancier écrit.", { O: 2, F: -1 }],
      ["Je donne une somme plus petite, sans le lui dire.", { F: -2, E: -2 }],
      ["Je l'aide autrement qu'avec de l'argent.", { F: -2, S: 1, M: 1 }],
      ["Je trouve une excuse pour ne pas répondre.", { M: -2, S: -2, T: 1 }],
    ],
  },
  {
    q: "On te propose de devenir le chef de tes collègues actuels. Même bureau, même gens, nouveau rôle.",
    a: [
      ["J'accepte. Je saurai faire.", { E: 2, O: 1, F: 1 }],
      ["Je refuse. Je préfère rester à leur niveau.", { S: 2, E: -2 }],
      ["J'accepte, et je change les règles dès le premier jour.", { E: 2, O: -2 }],
      ["J'accepte seulement si l'équipe est d'accord.", { S: 2, E: -1, O: 1 }],
      ["Je refuse et je propose quelqu'un de mieux placé.", { M: 1, E: -2, S: 1 }],
      ["J'accepte, et je prends mes distances avec eux.", { S: -2, O: 1, T: -1 }],
    ],
  },
  {
    q: "En réunion, un collègue présente ton travail comme le sien. La direction le félicite.",
    a: [
      ["Je rectifie immédiatement, dans la salle.", { E: 2, M: 1, F: 2 }],
      ["Je lui en parle seul à seul juste après.", { M: 1, S: 1, F: -1 }],
      ["Je ne dis rien. Ça finira par se savoir.", { E: -2, T: -1 }],
      ["Je rassemble les preuves et je remonte plus haut.", { F: -2, O: 2 }],
      ["Je m'arrange pour qu'il se plante la prochaine fois.", { M: -2, F: -2, O: -2 }],
      ["Ça me ronge pendant des semaines sans que je fasse rien.", { T: -2, E: -2, S: -1 }],
    ],
  },
  {
    q: "Dans un train bondé, un homme insulte violemment une passagère. Personne ne bouge.",
    a: [
      ["Je m'interpose physiquement.", { M: 2, F: 2, O: -1 }],
      ["Je vais m'asseoir à côté d'elle et je lui parle.", { M: 2, S: 1, F: -2 }],
      ["Je vais chercher le contrôleur.", { O: 2, E: -1 }],
      ["Je filme, pour qu'il y ait une preuve.", { F: -2, M: 1, T: -1 }],
      ["Je regarde autour de moi en espérant que quelqu'un s'y colle.", { E: -2, S: 1, T: -2 }],
      ["Je change de wagon.", { S: -2, M: -2, T: 1 }],
    ],
  },
  {
    q: "Tu dois annoncer à quelqu'un que le projet sur lequel il comptait ne se fera pas.",
    a: [
      ["Je le dis tout de suite, clairement, sans emballage.", { M: 2, O: 2, F: 1 }],
      ["Je prépare l'annonce pendant des jours avant d'oser.", { F: -2, T: -2 }],
      ["Je l'adoucis au point qu'il ne comprend qu'à moitié.", { M: -1, S: 1, F: -1 }],
      ["Je fais passer le message par quelqu'un d'autre.", { E: -2, S: 1, M: -2 }],
      ["Je le dis et je propose immédiatement autre chose.", { F: -1, S: 2, M: 1 }],
      ["Je repousse. Ça se réglera peut-être tout seul.", { T: 1, O: -2, M: -1 }],
    ],
  },
  {
    q: "Ton projet a six mois de retard et l'équipe commence à douter de toi.",
    a: [
      ["Je reprends tout à zéro, proprement.", { O: 2, F: -1 }],
      ["Je réunis tout le monde et j'écoute ce qui coince.", { S: 2, E: -2 }],
      ["Je double mes heures et je rattrape seul.", { O: 2, F: 2, S: -2 }],
      ["Je change complètement d'objectif.", { F: -2, O: -2, E: 1 }],
      ["Je fais bonne figure et je cache l'ampleur du retard.", { M: -2, E: 1, T: 1 }],
      ["J'annonce haut et fort qu'on y arrivera.", { E: 2, T: 1, F: 1 }],
    ],
  },
  {
    q: "Ton idée et celle d'un autre s'opposent. Le groupe doit choisir l'une des deux.",
    a: [
      ["Je défends la mienne jusqu'au bout.", { E: 2, O: -1, F: 1 }],
      ["Je propose qu'on teste les deux.", { F: -2, S: 2 }],
      ["Je me range derrière la sienne si elle est meilleure.", { M: 1, E: -2 }],
      ["Je laisse le groupe voter et j'accepte le résultat.", { S: 2, O: 2, E: -2 }],
      ["Je fais la mienne dans mon coin, en parallèle.", { S: -2, O: -2, E: 1 }],
      ["Je cède pour éviter que ça s'envenime.", { E: -2, T: -1, S: 1 }],
    ],
  },
  {
    q: "Quelqu'un te critique publiquement. Il a raison sur un point et tort sur tout le reste.",
    a: [
      ["Je reconnais le point juste et je corrige le reste.", { M: 2, O: 1 }],
      ["Je réponds sur tout, point par point.", { E: 2, F: 1 }],
      ["Je ne réponds pas du tout.", { E: -2, T: -1 }],
      ["Je retiens surtout ce qui était faux, et ça m'obsède.", { T: -2, E: -1, S: -1 }],
      ["J'en fais une blague publique.", { T: 2, E: 1 }],
      ["Je m'en souviendrai le jour où il aura besoin de moi.", { M: -2, S: -1, O: -2 }],
    ],
  },
  {
    q: "Tu apprends une information vraie qui détruirait la réputation de quelqu'un.",
    a: [
      ["Je la garde pour moi, définitivement.", { O: 1, S: -1, T: -1 }],
      ["Je préviens d'abord la personne concernée.", { M: 2, S: 2 }],
      ["Je n'en parle qu'à une seule personne de confiance.", { S: 1, E: -2 }],
      ["Je la diffuse. Les gens ont le droit de savoir.", { M: 1, O: -2 }],
      ["Je la garde, et je m'en servirai le moment venu.", { M: -2, E: 1, F: -2 }],
      ["Je fais comme si je ne l'avais jamais apprise.", { T: 1, S: -2, M: -1 }],
    ],
  },
  {
    q: "Tu peux obtenir exactement ce que tu veux en enfreignant une règle que personne ne vérifie jamais.",
    a: [
      ["Je respecte la règle quand même.", { M: 2, O: 2 }],
      ["Je l'enfreins. Cette règle n'a aucun sens.", { O: -2, E: 1, F: 1 }],
      ["Je l'enfreins, et je le dis après coup.", { O: -1, M: 1, T: 1 }],
      ["Je cherche une façon légale d'arriver au même résultat.", { F: -2, O: 1 }],
      ["Je demande l'autorisation avant.", { O: 2, E: -2, S: 1 }],
      ["Je l'enfreins pour quelqu'un d'autre, jamais pour moi.", { M: 1, S: 2, E: -2 }],
    ],
  },
  {
    q: "Une personne que tu ne supportes pas se retrouve en vraie difficulté.",
    a: [
      ["Je l'aide, sans faire de commentaire.", { M: 2, E: -2 }],
      ["Je l'aide, et je veux qu'elle sache que c'était moi.", { M: 1, E: 2 }],
      ["Je ne fais rien, mais je ne m'en réjouis pas.", { T: -1, S: -1, M: -1 }],
      ["Ça me fait plaisir, et je ne vais pas mentir là-dessus.", { M: -2, T: 1, S: -1 }],
      ["J'organise l'aide sans y participer moi-même.", { F: -1, S: 1, E: -2 }],
      ["Je l'aide seulement si quelqu'un me le demande.", { E: -2, S: 1, O: 1 }],
    ],
  },
  {
    q: "Un week-end entier arrive, sans la moindre obligation.",
    a: [
      ["Je vois du monde, le plus possible.", { S: 2, T: 2 }],
      ["Je ne vois personne, et ça me fait un bien fou.", { S: -2, T: -1 }],
      ["J'avance enfin sur ce que je repousse depuis des mois.", { O: 2, F: -1 }],
      ["Je fais du sport jusqu'à l'épuisement.", { F: 2, O: 1, T: -1 }],
      ["Je pars quelque part sans rien avoir préparé.", { O: -2, T: 2 }],
      ["Je ne fais rien, et je culpabilise un peu.", { T: -2, E: -2 }],
    ],
  },
  {
    q: "Pour progresser, tu dois apprendre quelque chose que tu détestes franchement.",
    a: [
      ["Je m'y mets tous les jours, en détestant chaque minute.", { O: 2, F: 1, T: -1 }],
      ["Je trouve quelqu'un qui me l'apprendra autrement.", { S: 2, E: -2, F: -1 }],
      ["Je cherche le moyen de contourner complètement.", { F: -2, O: -2, E: 1 }],
      ["Je m'y mets par crises, puis j'abandonne.", { O: -2, T: 1 }],
      ["Je paie quelqu'un pour le faire à ma place.", { M: -1, E: 1, F: -2 }],
      ["Je renonce à l'objectif plutôt qu'à mes goûts.", { E: -1, O: -1, M: 1 }],
    ],
  },
  {
    q: "On te demande de parler devant deux cents personnes. Tu as une heure pour te préparer.",
    a: [
      ["J'improvise. Ça se passera bien.", { E: 2, O: -2, F: 1 }],
      ["Je prépare chaque phrase pendant l'heure entière.", { F: -1, O: 2, T: -1 }],
      ["Je refuse et je propose quelqu'un d'autre.", { E: -2, S: 1 }],
      ["J'accepte, terrorisé, et je le fais quand même.", { M: 1, E: -2, T: -2 }],
      ["J'accepte et j'en fais un vrai spectacle.", { E: 2, T: 2 }],
      ["Je demande à quelqu'un de monter sur scène avec moi.", { S: 2, E: -2 }],
    ],
  },
  {
    q: "Ce que tu as construit pendant des années est détruit en une nuit.",
    a: [
      ["Je recommence dès le lendemain matin.", { O: 2, F: 1 }],
      ["Je m'effondre d'abord, puis je repars autrement.", { T: -2, E: -2, F: -1 }],
      ["Je cherche qui en est responsable.", { M: -2, S: -1, O: -2 }],
      ["Je demande de l'aide pour reconstruire.", { S: 2, E: -2 }],
      ["J'accepte que c'était fini de toute façon.", { T: -1, O: -1, M: 1 }],
      ["Je construis autre chose, en mieux, et ça se saura.", { E: 2, F: 1, T: 1 }],
    ],
  },
];

const THEMED_QUESTIONS = {
  marvel: [
    { q: "Tes pouvoirs apparaissent en pleine rue, devant cinquante témoins.", a: [
      ["J'aide, et tant pis pour l'anonymat.", { M: 2, E: 1 }],
      ["Je disparais avant qu'on me photographie.", { S: -2, E: -2 }],
      ["Je prends le micro. Autant assumer tout de suite.", { E: 2, T: 1 }],
      ["Je vais voir des gens qui sauront quoi en faire.", { S: 2, O: 1 }],
      ["Je m'enferme des semaines pour comprendre ce que j'ai.", { F: -2, T: -2, S: -1 }],
      ["Je m'en sers immédiatement pour régler un vieux compte.", { M: -2, O: -2 }],
    ] },
    { q: "Un accord signé avec un gouvernement encadrerait ce que tu peux faire.", a: [
      ["Je signe. Sans contrôle, on devient le problème.", { O: 2, M: 1 }],
      ["Je refuse. Personne ne décide de qui je sauve.", { O: -2, E: 1 }],
      ["Je signe, et je désobéis quand il le faudra.", { O: -1, M: 1, F: -1 }],
      ["Je signe si mon équipe signe.", { S: 2, E: -2 }],
      ["Je m'en sers pour prendre le contrôle de l'accord.", { E: 2, M: -1, F: -2 }],
      ["Je disparais des radars.", { S: -2, T: -2 }],
    ] },
    { q: "Ton mentor meurt en te laissant son symbole.", a: [
      ["Je le porte. C'est plus grand que moi.", { M: 2, O: 2 }],
      ["Je le refuse. Je ne suis pas lui.", { E: -2, T: -2 }],
      ["Je le porte, mais je change tout ce qui n'allait pas.", { E: 2, O: -2 }],
      ["Je le confie à quelqu'un de mieux placé.", { E: -2, S: 2 }],
      ["Je vais d'abord chercher celui qui l'a tué.", { M: -2, S: -2, F: 1 }],
      ["Je le range et je continue à ma façon.", { S: -1, O: -1, E: 1 }],
    ] },
    { q: "Le sauvetage réussit, mais un quartier est détruit.", a: [
      ["Je reste des mois pour aider à reconstruire.", { M: 2, S: 2 }],
      ["J'assume publiquement et je démissionne.", { M: 1, E: -2, T: -2 }],
      ["Le calcul était bon. Je passe à la suite.", { M: -1, F: -1, T: 1 }],
      ["Je conçois de quoi éviter que ça se reproduise.", { F: -2, E: 1, O: 1 }],
      ["Je paie de ma poche, sans le dire.", { M: 1, E: -2, S: -1 }],
      ["Je rejette la faute sur celui qui a commencé.", { M: -2, E: 1, S: -1 }],
    ] },
  ],
  dc: [
    { q: "Tu jures de ne jamais tuer. Un homme que tu as épargné recommence.", a: [
      ["Le serment tient. C'est justement là qu'il compte.", { M: 2, O: 2 }],
      ["Je romps le serment, une fois.", { M: -2, O: -2, T: -2 }],
      ["Je l'enferme quelque part dont on ne sort pas.", { M: -1, F: -2, O: -1 }],
      ["Je m'en veux et je double ma surveillance.", { T: -2, E: -2, S: -1 }],
      ["Je passe la main à quelqu'un sans serment.", { M: -1, S: 1, E: -1 }],
      ["Je change la ville pour qu'il n'y ait plus de lui.", { F: -2, M: 1, S: 2 }],
    ] },
    { q: "Une équipe se monte. On te propose d'en prendre la tête.", a: [
      ["J'accepte. Quelqu'un doit trancher.", { E: 2, S: 1, O: 1 }],
      ["Je refuse et je reste sur le terrain.", { E: -2, F: 1 }],
      ["J'accepte, mais je garde mes secrets.", { E: 1, S: -2, F: -2 }],
      ["Je propose qu'on décide à plusieurs.", { S: 2, E: -2 }],
      ["Je refuse et je surveille l'équipe de loin.", { S: -2, O: -1, M: 1 }],
      ["J'accepte, et je prévois un plan contre chacun d'eux.", { M: -2, F: -2, E: 1 }],
    ] },
    { q: "Ton identité secrète met en danger quelqu'un que tu aimes.", a: [
      ["Je lui dis tout, tout de suite.", { M: 2, S: 2 }],
      ["Je m'éloigne d'elle sans expliquer.", { S: -2, T: -2, M: 1 }],
      ["Je continue à mentir. C'est plus sûr.", { M: -1, S: -1, O: 1 }],
      ["J'abandonne le masque.", { E: -2, M: 1, O: -1 }],
      ["Je la fais protéger sans qu'elle le sache.", { F: -2, E: -1, S: 1 }],
      ["Je m'en sers comme appât.", { M: -2, F: -2, T: -1 }],
    ] },
    { q: "Un être surpuissant décide de « corriger » l'humanité pour son bien.", a: [
      ["Je m'y oppose, même seul, même perdant.", { M: 2, S: -1, F: 1 }],
      ["Je monte une coalition contre lui.", { S: 2, O: 1 }],
      ["Je cherche son point faible avant tout le monde.", { F: -2, E: 1 }],
      ["Je le raisonne. Il a peut-être en partie raison.", { M: 1, F: -2, S: 1 }],
      ["Je le rejoins. Le monde va effectivement mal.", { M: -2, O: 1, E: 1 }],
      ["Je protège les miens et je laisse le reste.", { M: -2, S: -2, T: -1 }],
    ] },
  ],
  onepiece: [
    { q: "Ton rêve exige de traverser une mer dont personne ne revient.", a: [
      ["On lève l'ancre demain.", { E: 2, O: -2, T: 1 }],
      ["J'y vais seul. Je ne risquerai personne.", { M: 2, S: -2 }],
      ["Je prépare un an, puis je pars.", { F: -2, O: 2 }],
      ["Je demande à l'équipage de voter.", { S: 2, E: -2 }],
      ["Je trouve un chemin que personne n'a essayé.", { F: -2, E: 1, O: -1 }],
      ["Je renonce. Ce rêve tuera des gens.", { M: 1, E: -2, T: -2 }],
    ] },
    { q: "Un membre de ton équipage est capturé par un adversaire trop fort.", a: [
      ["J'attaque immédiatement, seul s'il le faut.", { M: 2, S: 1, F: 2 }],
      ["Je négocie ce qu'il veut, quel qu'en soit le prix.", { M: 1, E: -2, F: -1 }],
      ["Je monte un plan et je prends le temps qu'il faut.", { F: -2, O: 2 }],
      ["J'appelle chaque allié que je connais.", { S: 2, E: -1 }],
      ["Je le laisse. Il a choisi de se faire prendre.", { M: -2, S: -2, T: -1 }],
      ["Je brûle tout jusqu'à ce qu'on me le rende.", { M: -2, F: 2, O: -2 }],
    ] },
    { q: "On te propose un titre officiel : plus de puissance, moins de liberté.", a: [
      ["J'accepte. Avec le titre, je protège plus de monde.", { O: 2, S: 1 }],
      ["Je refuse. Ma liberté n'est pas à vendre.", { O: -2, E: 1 }],
      ["J'accepte, et je détourne le titre à ma façon.", { M: -1, F: -2, O: -1 }],
      ["Je demande ce que mon équipage en pense.", { S: 2, E: -2 }],
      ["J'accepte. On me devra enfin du respect.", { E: 2, T: -1 }],
      ["Je refuse et je pars avant qu'on insiste.", { S: -2, T: 1 }],
    ] },
    { q: "Tu découvres une vérité qui ferait s'effondrer l'ordre du monde.", a: [
      ["Je la crie sur tous les toits.", { M: 1, O: -2, E: 1 }],
      ["Je la garde. Le chaos ferait plus de morts.", { O: 2, F: -2 }],
      ["Je la confie à ceux qui sauront quoi en faire.", { S: 2, E: -2 }],
      ["Je m'en sers comme monnaie d'échange.", { M: -2, E: 1 }],
      ["Je continue mon voyage. Ce n'est pas mon combat.", { S: -1, T: 1, M: -1 }],
      ["Je la vérifie pendant des années avant de parler.", { F: -2, O: 1, T: -2 }],
    ] },
  ],
  naruto: [
    { q: "Ton village t'ordonne d'éliminer quelqu'un de ton propre clan.", a: [
      ["Je refuse et j'accepte d'être traité en traître.", { M: 2, O: -2 }],
      ["J'obéis. Le village passe avant le sang.", { M: -2, O: 2, T: -2 }],
      ["J'obéis en apparence et je le fais disparaître ailleurs.", { F: -2, M: 1, O: -1 }],
      ["Je préviens le clan et je choisis mon camp.", { S: 2, O: -2 }],
      ["Je demande à ce qu'on m'explique la raison, d'abord.", { F: -2, S: 1, E: -1 }],
      ["Je pars du village le soir même.", { S: -2, T: -2 }],
    ] },
    { q: "Ton équipe échoue à cause de toi. Ton sensei ne dit rien.", a: [
      ["Je m'entraîne seul toute la nuit.", { O: 2, F: 1, S: -2 }],
      ["Je m'excuse devant tout le monde.", { E: -2, M: 1, S: 1 }],
      ["Je trouve une technique que personne n'a.", { F: -1, E: 2, O: -1 }],
      ["Je demande de l'aide à mes coéquipiers.", { S: 2, E: -2 }],
      ["Ça me ronge pendant des semaines.", { T: -2, E: -2 }],
      ["Ce n'était pas que ma faute, et je le dis.", { M: -1, E: 1, T: 1 }],
    ] },
    { q: "Un pouvoir interdit te rendrait immédiatement plus fort.", a: [
      ["Je le prends. Les résultats comptent.", { M: -2, F: 2, O: -2 }],
      ["Je refuse. Je progresserai par le travail.", { M: 2, O: 2 }],
      ["Je le prends et j'apprends à le maîtriser.", { F: 2, E: 1, T: -1 }],
      ["Je le prends si ça protège mon équipe.", { S: 2, M: 1, T: -2 }],
      ["Je l'étudie sans jamais l'utiliser.", { F: -2, E: -1, O: 1 }],
      ["Je le détruis pour que personne ne l'ait.", { M: 1, T: -2, O: -1 }],
    ] },
    { q: "Celui que tu poursuis depuis des années te dit qu'il ne reviendra jamais.", a: [
      ["Je continue à le poursuivre. Toute ma vie s'il le faut.", { M: 2, S: 2, T: -1 }],
      ["Je le laisse partir et je pleure une bonne fois.", { M: 1, E: -2, T: -2 }],
      ["Je le ramène de force.", { F: 2, E: 1, O: -1 }],
      ["Je l'accepte et je protège ceux qui restent.", { S: 2, O: 1, E: -1 }],
      ["Je deviens plus fort que lui, et il verra.", { E: 2, F: 1 }],
      ["Je coupe. Il a fait son choix.", { S: -2, T: -2, M: -1 }],
    ] },
  ],
  bleach: [
    { q: "Sauver une personne exige de violer la loi de ton institution.", a: [
      ["Je la viole. Une vie vaut plus qu'un règlement.", { M: 2, O: -2 }],
      ["Je respecte la loi et je m'en veux toute ma vie.", { O: 2, T: -2, M: -1 }],
      ["Je cherche la faille légale.", { F: -2, O: 1 }],
      ["Je fais tomber l'institution avec.", { M: -1, O: -2, E: 2 }],
      ["Je demande de l'aide à ceux qui me suivront.", { S: 2, E: -2 }],
      ["J'y vais seul pour que personne ne tombe avec moi.", { S: -2, M: 1, F: 1 }],
    ] },
    { q: "Ton arme te parle et te réclame quelque chose.", a: [
      ["Je l'écoute. Elle fait partie de moi.", { S: 1, T: -1, M: 1 }],
      ["Je la soumets par la force.", { F: 2, E: 2, O: -1 }],
      ["Je passe des mois à comprendre ce qu'elle veut.", { F: -2, O: 2, T: -2 }],
      ["Je m'en méfie et je limite son usage.", { O: 1, S: -1, E: -2 }],
      ["Je négocie : elle obtient quelque chose, moi aussi.", { F: -2, S: 1, E: 1 }],
      ["Je m'en sers sans jamais lui répondre.", { M: -1, T: -2, S: -2 }],
    ] },
    { q: "Un supérieur brillant trahit tout le monde et te laisse en vie.", a: [
      ["Je le poursuis jusqu'au bout, seul s'il le faut.", { M: 1, S: -1, F: 2 }],
      ["Je préviens tout le monde et j'organise la riposte.", { S: 2, O: 2 }],
      ["Je m'entraîne des mois avant de le revoir.", { O: 2, F: 1, T: -2 }],
      ["J'essaie de comprendre pourquoi il a fait ça.", { F: -2, M: 1, E: -1 }],
      ["Je me demande s'il n'avait pas raison.", { M: -2, T: -2, E: 1 }],
      ["Je pars. Ce n'est plus mon monde.", { S: -2, T: -1, O: -2 }],
    ] },
    { q: "Tu retrouves un ami devenu ton ennemi.", a: [
      ["Je me bats pour le ramener, pas pour gagner.", { M: 2, S: 2 }],
      ["Je le traite comme n'importe quel adversaire.", { M: -1, O: 1, T: -2 }],
      ["Je refuse le combat.", { E: -2, M: 1, F: -2 }],
      ["Je le bats, puis je lui tends la main.", { M: 1, F: 2, E: 1 }],
      ["Je lui demande des explications avant de lever la main.", { F: -2, S: 1 }],
      ["Je l'achève. C'est ce qu'il aurait voulu.", { M: -2, T: -2, O: -1 }],
    ] },
  ],
  jjk: [
    { q: "Tu hérites d'une force qui te dévorera dans quelques années.", a: [
      ["Je m'en sers à fond tant que je suis là.", { F: 2, T: 1, O: -2 }],
      ["Je cherche un moyen de m'en défaire.", { F: -2, O: 1, E: -1 }],
      ["Je préviens mes proches et j'organise l'après.", { S: 2, M: 1, T: -2 }],
      ["Je ne le dis à personne.", { S: -2, T: -2, E: -2 }],
      ["Je m'entraîne pour la contrôler avant qu'elle me contrôle.", { O: 2, F: 1 }],
      ["J'en profite pour obtenir ce que je veux, vite.", { M: -2, E: 2 }],
    ] },
    { q: "Le système que tu sers est corrompu jusqu'à l'os.", a: [
      ["Je le change de l'intérieur, lentement.", { O: 2, F: -2 }],
      ["Je le casse, quitte à faire des victimes.", { M: -2, O: -2, E: 1 }],
      ["Je fais mon travail. Les gens comptent, pas l'institution.", { M: 1, S: 1, T: -1 }],
      ["Je forme ceux qui viendront après moi.", { S: 2, E: -2, M: 1 }],
      ["Je pars et je monte autre chose.", { E: 2, S: -1, O: -1 }],
      ["Je m'en accommode. C'est comme ça partout.", { M: -1, T: 1, E: -1 }],
    ] },
    { q: "Quelqu'un doit mourir correctement, et tu es le seul disponible.", a: [
      ["Je reste jusqu'au bout, même si c'est insoutenable.", { M: 2, T: -2, S: 1 }],
      ["Je fais vite et je n'y repense pas.", { M: -1, F: 1, T: 1 }],
      ["J'appelle quelqu'un de plus solide que moi.", { E: -2, S: 2 }],
      ["Je m'en charge et je le porte tout seul ensuite.", { S: -2, T: -2, M: 1 }],
      ["Je refuse. Ce n'est pas à moi de faire ça.", { M: -2, E: -1, O: 1 }],
      ["Je transforme ça en règle pour la prochaine fois.", { F: -2, O: 2 }],
    ] },
    { q: "Un adversaire t'explique calmement pourquoi il a raison.", a: [
      ["Je l'écoute jusqu'au bout avant de décider.", { F: -2, M: 1, S: 1 }],
      ["Je frappe pendant qu'il parle.", { F: 2, M: -2, O: -2 }],
      ["Je lui réponds point par point.", { E: 2, F: -1 }],
      ["Ça m'ébranle, et ça se voit.", { E: -2, T: -2 }],
      ["Je m'en fiche. Il fait du mal, ça suffit.", { M: 1, O: 1, T: -1 }],
      ["Je note ses arguments pour plus tard.", { F: -2, S: -1, E: 1 }],
    ] },
  ],
  videogames: [
    { q: "Une quête secondaire te détourne de l'objectif principal.", a: [
      ["Je la fais. Ces gens comptent aussi.", { M: 2, S: 2 }],
      ["Je fonce au but. Le reste attendra.", { O: 2, F: 1, S: -1 }],
      ["Je la fais si elle rapporte quelque chose.", { M: -1, E: 1 }],
      ["Je fais tout, dans les moindres recoins.", { O: -1, T: 1, F: -2 }],
      ["Je délègue à quelqu'un d'autre.", { S: 1, E: -2 }],
      ["J'ignore. J'ai déjà trop à porter.", { S: -2, T: -2 }],
    ] },
    { q: "Le boss est trop dur. Tu meurs pour la trentième fois.", a: [
      ["Je recommence. Autant de fois qu'il faudra.", { O: 2, F: 1, T: -1 }],
      ["Je change complètement d'approche.", { F: -2, O: -1 }],
      ["Je vais me renforcer ailleurs d'abord.", { F: -2, O: 1, E: -1 }],
      ["J'appelle quelqu'un en renfort.", { S: 2, E: -2 }],
      ["Je baisse la difficulté et j'assume.", { E: -2, T: 2, M: 1 }],
      ["J'éteins. Je reviendrai quand j'aurai décidé.", { S: -2, T: -1, O: -2 }],
    ] },
    { q: "Un choix final : sauver le monde ou sauver une personne.", a: [
      ["Le monde. C'est arithmétique.", { M: 1, F: -2, O: 1 }],
      ["Cette personne. Le monde se débrouillera.", { M: -2, S: 1, T: -2 }],
      ["Je refuse de choisir et je force une troisième voie.", { E: 2, F: -1, O: -2 }],
      ["Je laisse quelqu'un d'autre décider.", { E: -2, S: 1 }],
      ["Je choisis vite, sans me retourner.", { F: 1, T: -1, O: 1 }],
      ["Je me sacrifie pour ne pas avoir à trancher.", { M: 2, E: -2 }],
    ] },
    { q: "Tu n'as pas dit un mot de toute l'aventure. Pourquoi ?", a: [
      ["Les actes suffisent.", { E: -2, F: 1, T: -1 }],
      ["Personne ne m'a demandé mon avis.", { S: -2, E: -1, T: -2 }],
      ["Je parle beaucoup, en fait. Peut-être trop.", { T: 2, E: 1, S: 1 }],
      ["J'observe avant de me positionner.", { F: -2, O: 1 }],
      ["Ce que je pense ne regarde que moi.", { S: -2, E: 1, O: -1 }],
      ["Je laisse les autres raconter à ma place.", { S: 2, E: -2 }],
    ] },
  ],
  pokemon: [
    { q: "Un dresseur te capture. Première réaction ?", a: [
      ["Je le teste avant de le suivre.", { F: -2, E: 1, O: 1 }],
      ["Je le suis. On verra bien.", { S: 2, T: 1, O: -2 }],
      ["Je me débats jusqu'au bout.", { F: 2, E: 2, O: -2 }],
      ["Je m'attache très vite.", { S: 2, M: 2, E: -2 }],
      ["Je reste distant pendant des mois.", { S: -2, T: -2 }],
      ["Je m'en sers pour aller où je veux aller.", { M: -2, E: 1, F: -2 }],
    ] },
    { q: "Un adversaire clairement plus faible que toi.", a: [
      ["Je gagne vite et proprement.", { O: 2, F: 1, M: 1 }],
      ["Je le laisse s'entraîner sur moi.", { M: 2, S: 2, E: -2 }],
      ["Je l'écrase pour l'exemple.", { M: -2, E: 2, T: -1 }],
      ["Je refuse le combat.", { M: 1, F: -2, S: -1 }],
      ["Je m'amuse un peu avant de finir.", { M: -1, T: 2, O: -2 }],
      ["Je le laisse gagner.", { M: 1, E: -2, S: 1 }],
    ] },
    { q: "Ton évolution te changerait complètement.", a: [
      ["J'évolue. C'est le but.", { F: 2, E: 1, O: 1 }],
      ["Je refuse. Je suis très bien comme ça.", { E: -1, O: -2, T: 1 }],
      ["J'évolue si ça sert ceux qui comptent sur moi.", { S: 2, M: 1, E: -2 }],
      ["Je veux d'abord comprendre ce que je vais perdre.", { F: -2, T: -2 }],
      ["J'évolue et je ne regarde pas en arrière.", { E: 2, S: -2 }],
      ["Ça m'est égal. Ça arrivera ou non.", { T: 1, E: -2, O: -1 }],
    ] },
    { q: "Le groupe est en danger et tu es le dernier debout.", a: [
      ["Je tiens la ligne jusqu'à tomber.", { M: 2, F: 2, T: -2 }],
      ["Je les fais fuir et je couvre.", { M: 2, S: 2, E: -1 }],
      ["Je cherche la sortie plutôt que le combat.", { F: -2, O: -1 }],
      ["Je frappe le premier, très fort.", { F: 2, E: 1, O: -2 }],
      ["Je gagne du temps en parlant.", { F: -2, T: 1, S: 1 }],
      ["Je pars chercher de l'aide.", { S: 1, E: -2, M: -1 }],
    ] },
  ],
  yugioh: [
    { q: "Ton adversaire triche, et tu es le seul à l'avoir vu.", a: [
      ["Je le dénonce sur-le-champ.", { M: 2, O: 2 }],
      ["Je le bats quand même, sans rien dire.", { E: 2, M: 1, S: -1 }],
      ["Je triche à mon tour.", { M: -2, O: -2 }],
      ["J'en parle à l'arbitre après le duel.", { O: 2, E: -2 }],
      ["Je lui glisse que je sais, et je le laisse choisir.", { F: -2, S: 1, M: 1 }],
      ["Je m'en sers plus tard, contre lui.", { M: -2, E: 1, F: -1 }],
    ] },
    { q: "Un duel où l'enjeu dépasse largement le jeu.", a: [
      ["Je joue pour ceux qui comptent sur moi.", { M: 2, S: 2 }],
      ["Je joue comme d'habitude. La pression ne change rien.", { O: 2, T: -1, E: 1 }],
      ["Je sors la carte que je gardais depuis le début.", { F: -2, E: 2 }],
      ["Je tremble, et je joue quand même.", { E: -2, T: -2, M: 1 }],
      ["Je fais durer pour le spectacle.", { E: 2, T: 2, O: -2 }],
      ["Je gagne par tous les moyens disponibles.", { M: -2, F: 1, O: -2 }],
    ] },
    { q: "Un pouvoir ancien te propose de t'accompagner.", a: [
      ["J'accepte, et je reste maître de moi.", { E: 1, O: 2, F: -1 }],
      ["Je refuse. Je gagnerai avec mes propres cartes.", { M: 2, E: -1, O: 1 }],
      ["J'accepte tout ce qu'il m'offre.", { M: -2, E: 2, O: -2 }],
      ["Je demande à mes amis ce qu'ils en pensent.", { S: 2, E: -2 }],
      ["Je l'étudie longtemps avant de décider.", { F: -2, T: -2 }],
      ["Je l'accepte pour protéger quelqu'un.", { M: 1, S: 2, T: -2 }],
    ] },
    { q: "Tu perds un duel décisif devant tout le monde.", a: [
      ["Je serre la main et je félicite.", { M: 2, E: -1, O: 1 }],
      ["Je m'enferme et je reconstruis mon deck.", { O: 2, S: -2, F: -1 }],
      ["Je conteste. Ce n'était pas un vrai duel.", { E: 2, M: -1, T: -1 }],
      ["Je pleure, franchement, devant tout le monde.", { E: -2, T: -2, S: 1 }],
      ["J'en ris et je demande la revanche demain.", { T: 2, F: 1 }],
      ["Je disparais du circuit un moment.", { S: -2, T: -2, O: -2 }],
    ] },
  ],
  jojo: [
    { q: "Ton pouvoir est faible en apparence. Le combat commence.", a: [
      ["Je pousse l'adversaire à révéler le sien.", { F: -2, O: 1 }],
      ["Je frappe fort et vite avant qu'il comprenne.", { F: 2, O: -2 }],
      ["Je monte un piège en trois coups.", { F: -2, E: 1, M: -1 }],
      ["Je préviens mes alliés et j'attends.", { S: 2, E: -2 }],
      ["Je bluffe complètement sur ce que je peux faire.", { M: -1, E: 2, T: 1 }],
      ["J'encaisse pour voir jusqu'où il va.", { F: 1, T: -2, S: -1 }],
    ] },
    { q: "Un héritage familial t'oblige à un combat qui n'est pas le tien.", a: [
      ["Je l'assume. C'est mon sang.", { M: 2, O: 2 }],
      ["Je le refuse et je vis ma vie.", { O: -2, E: 1, S: -1 }],
      ["Je l'assume, mais à ma manière.", { E: 2, O: -1 }],
      ["Je le fais pour ceux qui m'accompagnent.", { S: 2, M: 1, E: -2 }],
      ["Je m'y prépare des années en silence.", { F: -1, T: -2, O: 2 }],
      ["Je m'en sers pour obtenir ce que je veux.", { M: -2, E: 1, F: -2 }],
    ] },
    { q: "Un allié meurt en te laissant la suite.", a: [
      ["Je continue pour lui, sans m'arrêter.", { M: 2, S: 2, T: -1 }],
      ["Je m'arrête et je pleure d'abord.", { E: -2, T: -2 }],
      ["Je traque le responsable immédiatement.", { M: -1, F: 2, S: -1 }],
      ["Je prends ce qu'il m'a appris et j'improvise.", { F: -2, T: 1, O: -2 }],
      ["Je le remplace au pied levé sans le dire.", { E: -2, S: 1, O: 1 }],
      ["Je jure quelque chose de définitif.", { E: 2, O: 1, T: -2 }],
    ] },
    { q: "Ton adversaire a une classe insupportable.", a: [
      ["Je le reconnais et je le lui dis.", { M: 2, S: 1, E: -1 }],
      ["Je fais mieux, avec plus d'allure.", { E: 2, T: 2 }],
      ["Je m'en fiche. Je veux juste gagner.", { M: -1, F: 1, O: -1 }],
      ["Ça me déstabilise plus que je ne l'admets.", { E: -2, T: -2 }],
      ["Je vise exactement ce dont il est fier.", { M: -2, F: -2, O: -1 }],
      ["Je prends des notes pour plus tard.", { F: -2, O: 2, S: -1 }],
    ] },
  ],
  lol: [
    { q: "Ton équipe perd et quelqu'un doit être blâmé.", a: [
      ["Je prends la faute sur moi.", { M: 2, E: -2 }],
      ["Je dis qui a mal joué, calmement.", { O: 2, M: 1, E: 1 }],
      ["Je propose ce qu'on change pour la suite.", { S: 2, F: -2 }],
      ["Je m'énerve et ça part en vrille.", { E: 1, T: -2, O: -2 }],
      ["Je coupe le micro et je joue.", { S: -2, T: -1 }],
      ["Je pars en solo la prochaine fois.", { S: -2, E: 1, O: -2 }],
    ] },
    { q: "Une région entière veut annexer ton pays.", a: [
      ["Je défends chaque village, un par un.", { M: 2, S: 2, F: 1 }],
      ["Je frappe leur capitale en premier.", { M: -2, F: 2, O: -1 }],
      ["Je négocie une paix qui nous coûte cher.", { M: 1, F: -2, E: -2 }],
      ["Je cherche l'arme qui les dissuadera.", { F: -2, E: 1, O: 1 }],
      ["Je rejoins le plus fort. Mon peuple survivra.", { M: -2, S: 1, T: -1 }],
      ["Je pars. Ce pays ne m'a jamais rien donné.", { S: -2, T: -2, O: -2 }],
    ] },
    { q: "Une puissance ancienne t'offre plus que ce que tu as perdu.", a: [
      ["Je refuse. Ce qui est perdu reste perdu.", { M: 2, T: -2, O: 1 }],
      ["J'accepte, et je paierai le prix plus tard.", { M: -2, E: 1, O: -2 }],
      ["J'accepte pour ceux qui dépendent de moi.", { S: 2, M: 1, E: -2 }],
      ["Je marchande jusqu'à obtenir mieux.", { F: -2, E: 2 }],
      ["Je la détruis pour que personne ne l'entende.", { M: 1, F: 2, S: -1 }],
      ["J'accepte, et je deviens autre chose.", { E: 2, T: -2, S: -2 }],
    ] },
    { q: "Un rival de toujours te tend la main sincèrement.", a: [
      ["Je la serre. On a assez perdu de temps.", { M: 2, S: 2 }],
      ["Je refuse. Notre affrontement me définit.", { E: 2, S: -2, O: -1 }],
      ["Je l'accepte, sans jamais lui tourner le dos.", { M: -1, O: 1, S: -1 }],
      ["Je réponds par un dernier duel, puis on verra.", { F: 2, E: 1, T: 1 }],
      ["Je la serre, mais ça ne change rien à ce qu'il a fait.", { M: 1, T: -2 }],
      ["Je m'en sers pour l'approcher et le battre.", { M: -2, F: -2, E: 1 }],
    ] },
  ],
  eyeshield: [
    { q: "Dernier quart-temps, un point d'écart, et le ballon est pour toi.", a: [
      ["Je fonce. Peu importe qui est en face.", { F: 2, E: 1, O: -2 }],
      ["Je passe à celui qui est mieux placé.", { S: 2, E: -2 }],
      ["Je joue exactement ce qui a été prévu.", { O: 2, F: -1 }],
      ["J'invente quelque chose que personne n'attend.", { F: -2, E: 2, O: -1 }],
      ["Je tremble, et j'y vais quand même.", { M: 1, E: -2, T: -2 }],
      ["Je fais durer pour épuiser le temps.", { M: -1, F: -2, O: 1 }],
    ] },
    { q: "Tu n'as aucun talent naturel dans cette équipe.", a: [
      ["Je m'entraîne quand tout le monde dort.", { O: 2, F: 1, S: -1 }],
      ["Je trouve le rôle que personne d'autre ne veut.", { F: -2, S: 2, E: -2 }],
      ["Je copie le meilleur jusqu'à le rattraper.", { S: 1, O: 1, E: -1 }],
      ["Je compense par la gueule et le culot.", { E: 2, T: 2, O: -2 }],
      ["Je reste, même si je ne joue jamais.", { M: 2, E: -2, T: -2 }],
      ["Je fais en sorte que les autres soient meilleurs.", { S: 2, M: 1, E: -2 }],
    ] },
    { q: "L'entraîneur te demande de simuler une blessure pour gagner du temps.", a: [
      ["Je refuse. On ne gagne pas comme ça.", { M: 2, O: 1 }],
      ["Je le fais. C'est dans les règles du jeu.", { M: -2, O: -2, F: -2 }],
      ["Je le fais, et ça me reste en travers.", { M: -1, T: -2, E: -2 }],
      ["Je propose autre chose à la place.", { F: -2, S: 1, E: 1 }],
      ["Je demande d'abord ce qu'en pense l'équipe.", { S: 2, E: -2 }],
      ["Je le fais en surjouant complètement.", { M: -1, E: 2, T: 2 }],
    ] },
    { q: "Un adversaire humilie publiquement ton équipe avant le match.", a: [
      ["Je réponds sur le terrain, pas avant.", { O: 2, T: -1, E: -1 }],
      ["Je réponds tout de suite, et plus fort.", { E: 2, T: 1, O: -2 }],
      ["Je m'en sers pour souder les miens.", { S: 2, F: -2, M: 1 }],
      ["Je note son numéro et je l'attends.", { M: -2, F: 2, T: -2 }],
      ["Ça m'atteint plus que je ne le montre.", { E: -2, T: -2, S: -1 }],
      ["J'en ris. Ça ne coûte rien de laisser dire.", { T: 2, M: 1 }],
    ] },
  ],
  films: [
    { q: "On t'offre le rôle de ta vie, à condition de renier quelqu'un.", a: [
      ["Je refuse. Ça ne vaut pas ce prix.", { M: 2, E: -1 }],
      ["J'accepte. Une carrière ne se représente pas.", { M: -2, E: 2 }],
      ["J'accepte et je préviens la personne moi-même.", { M: 1, S: 1, T: -2 }],
      ["Je négocie pour ne pas avoir à le faire.", { F: -2, O: 1 }],
      ["Je laisse quelqu'un d'autre prendre le rôle.", { E: -2, S: 1 }],
      ["J'accepte, et je me le reproche pendant vingt ans.", { T: -2, E: -2, M: -1 }],
    ] },
    { q: "Le monde que tu croyais réel ne l'est pas.", a: [
      ["Je veux la vérité, quelle qu'elle soit.", { M: 1, O: -2, F: -1 }],
      ["Je préfère ne pas savoir.", { T: -1, E: -2, O: 1 }],
      ["Je préviens tout le monde.", { S: 2, M: 1 }],
      ["Je m'en sers pour prendre le contrôle.", { M: -2, E: 2, F: -2 }],
      ["Je le vérifie seul, pendant des mois.", { S: -2, F: -2, T: -2 }],
      ["Je m'adapte. La réalité m'importe moins que les gens.", { S: 1, T: 1, M: 1 }],
    ] },
    { q: "Ta vengeance est à portée de main, et elle ne te rendra rien.", a: [
      ["Je vais jusqu'au bout quand même.", { M: -2, T: -2, F: 1 }],
      ["Je m'arrête. Ça ne les ramènera pas.", { M: 2, E: -1 }],
      ["Je la termine, puis je disparais.", { S: -2, O: -1, T: -1 }],
      ["Je livre le coupable à d'autres.", { O: 2, M: 1 }],
      ["Je fais en sorte qu'il perde tout, sans le toucher.", { M: -2, F: -2, E: 1 }],
      ["Je lui pardonne, à voix haute.", { M: 2, E: -2, S: 1 }],
    ] },
    { q: "Il faut quelqu'un pour rester derrière pendant que les autres s'échappent.", a: [
      ["J'y vais. Sans discuter.", { M: 2, E: -1, F: 1 }],
      ["Je désigne le plus qualifié.", { F: -2, O: 2, E: 1 }],
      ["Je propose qu'on tire au sort.", { O: 1, S: 2, E: -2 }],
      ["Je pars et je vis avec.", { M: -2, S: -2, T: -2 }],
      ["Je trouve un moyen que personne ne reste.", { F: -2, E: 2, O: -2 }],
      ["Je reste et je fais du bruit pour les couvrir.", { M: 2, T: 1, S: 1 }],
    ] },
  ],
};

function questionsFor(universe) {
  return COMMON_QUESTIONS.concat(THEMED_QUESTIONS[universe] || []);
}


// centre et dispersion réels du jeu de questions actif (le jeu change selon l'univers,
// donc le calibrage se recalcule et se met en cache par univers)
const STATS_CACHE = {};
function statsFor(universe) {
  if (STATS_CACHE[universe]) return STATS_CACHE[universe];
  const qs = questionsFor(universe);
  const st = {};
  AXES.forEach((ax) => (st[ax] = { center: 0, sigma: 0 }));
  qs.forEach((question) => {
    AXES.forEach((ax) => {
      const vals = question.a.map(([, d]) => d[ax] || 0);
      const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
      st[ax].center += mean;
      st[ax].sigma += vals.reduce((acc, v) => acc + (v - mean) ** 2, 0) / vals.length;
    });
  });
  AXES.forEach((ax) => (st[ax].sigma = Math.sqrt(st[ax].sigma) || 1));
  STATS_CACHE[universe] = st;
  return st;
}

const WEIGHTS = { M: 1.35, E: 1.15, F: 1, S: 1, T: 1, O: 0.85 };

const AXIS_LABELS = {
  M: ["Impitoyable", "Héroïque"],
  E: ["Effacé", "Ego démesuré"],
  F: ["Ruse & intellect", "Puissance brute"],
  S: ["Solitaire", "Esprit d'équipe"],
  T: ["Sérieux", "Léger"],
  O: ["Chaos", "Discipline"],
};

function computeProfile(answers, qs, stats) {
  const raw = {};
  AXES.forEach((ax) => (raw[ax] = 0));
  answers.forEach((choice, i) => {
    if (choice == null || !qs[i]) return;
    const delta = qs[i].a[choice][1];
    AXES.forEach((ax) => (raw[ax] += delta[ax] || 0));
  });
  const norm = {};
  AXES.forEach((ax) => {
    const { center, sigma } = stats[ax];
    const z = (raw[ax] - center) / sigma;
    norm[ax] = Math.max(-2, Math.min(2, z * 1.05));
  });
  return norm;
}


// ---- moteur d'analyse : un texte, pas un récapitulatif ----
const SELF_PHRASE = {
  M: {
    p: "tu refuses de sacrifier quelqu'un pour un calcul, même quand le calcul a raison",
    n: "tu fais ce que les autres refusent de faire, et tu ne cherches pas d'excuse pour ça",
  },
  E: {
    p: "tu penses sincèrement que tu ferais mieux que celui qui décide, et tu le dis",
    n: "tu n'as aucun besoin qu'on sache que c'était toi",
  },
  F: {
    p: "tu règles les choses avec ton corps et ta présence, pas avec un dossier",
    n: "ton arme, c'est la préparation : tu gagnes avant que ça commence",
  },
  S: {
    p: "tu penses en groupe, et ce que tu construis, tu le construis avec d'autres",
    n: "tu fais confiance à très peu de monde et tu agis seul dès que possible",
  },
  T: {
    p: "tu désamorces par l'humour, y compris quand la situation ne s'y prête pas",
    n: "tu portes des choses lourdes et tu ne les poses jamais vraiment",
  },
  O: {
    p: "tu respectes le cadre, parce que tu sais ce qui arrive quand il saute",
    n: "les règles sont un avis, et tu fais ce qui marche",
  },
};

const THEM_PHRASE = {
  M: { p: "la ligne à ne pas franchir est nette, et elle tient", n: "il n'y a pas de ligne, seulement un objectif" },
  E: { p: "l'ego occupe toute la pièce", n: "le mérite revient toujours aux autres" },
  F: { p: "la réponse est physique", n: "tout se joue avant l'affrontement, dans la préparation" },
  S: { p: "rien ne se fait seul", n: "personne n'entre vraiment" },
  T: { p: "la légèreté sert d'armure", n: "le poids ne se pose jamais" },
  O: { p: "la règle passe avant l'envie", n: "l'ordre établi ne pèse rien" },
};

// ce que l'écart veut dire concrètement, du point de vue du lecteur
const GAP_EFFECT = {
  M: {
    p: (n) => `tu accepterais des moyens que ${n} s'interdit`,
    n: (n) => `tu t'interdis des moyens que ${n} emploie sans ciller`,
  },
  E: {
    p: (n) => `tu n'as pas besoin de la place que ${n} prend`,
    n: (n) => `tu revendiques une place que ${n} ne demande jamais`,
  },
  F: {
    p: (n) => `tu passes par la tête là où ${n} passe par la force`,
    n: (n) => `tu tranches là où ${n} calcule`,
  },
  S: {
    p: (n) => `tu gardes une distance que ${n} ne connaît pas`,
    n: (n) => `tu t'appuies sur les autres là où ${n} tient seul`,
  },
  T: {
    p: (n) => `tu portes les choses plus lourdement que ${n}`,
    n: (n) => `tu respires plus facilement que ${n}`,
  },
  O: {
    p: (n) => `tu t'accommodes d'un désordre que ${n} ne tolérerait pas`,
    n: (n) => `tu tiens à un cadre dont ${n} se moque`,
  },
};

const AXIS_NAME = { M: "Morale", E: "Ego", F: "Force", S: "Rapport aux autres", T: "Ton", O: "Ordre" };
// formes fléchies, pour que les phrases se construisent correctement
const AXIS_DET = { M: "la morale", E: "l'ego", F: "la force", S: "le rapport aux autres", T: "le ton", O: "l'ordre" };
const AXIS_A = { M: "à la morale", E: "à l'ego", F: "à la force", S: "au rapport aux autres", T: "au ton", O: "à l'ordre" };
// élision : « au type Psy » et non « à le type Psy »
const cap = (n) => n.charAt(0).toUpperCase() + n.slice(1);
const aTo = (n) => (n.startsWith("le ") ? "au " + n.slice(3) : n.startsWith("la ") ? "à la " + n.slice(3) : "à " + n);
const deTo = (n) => (n.startsWith("le ") ? "du " + n.slice(3) : n.startsWith("la ") ? "de la " + n.slice(3) : "de " + n);
const det = (ax) => AXIS_DET[ax];
const Det = (ax) => AXIS_DET[ax].charAt(0).toUpperCase() + AXIS_DET[ax].slice(1);

function analyse(rawProfile, results, pool) {
  const win = results[0];
  const rival = results[1] || results[0];
  const name = win.name;
  const fitted = fitToPool(rawProfile, rangeOf(pool));

  // axes partagés : marqués chez toi ET chez lui, dans le même sens
  const shared = AXES.map((ax) => ({
    ax,
    force: Math.abs(rawProfile[ax]) * Math.abs(win.vec[ax]),
    ok:
      Math.abs(rawProfile[ax]) >= 0.6 &&
      Math.abs(win.vec[ax]) >= 1 &&
      Math.sign(rawProfile[ax]) === Math.sign(win.vec[ax]),
    self: SELF_PHRASE[ax][rawProfile[ax] >= 0 ? "p" : "n"],
    them: THEM_PHRASE[ax][win.vec[ax] >= 0 ? "p" : "n"],
  }))
    .filter((x) => x.ok)
    .sort((a, b) => b.force - a.force)
    .slice(0, 3);

  // écarts : là où ton profil recalé s'éloigne le plus du sien.
  // on écarte les axes déjà cités comme points communs, sinon le texte se contredit.
  const sharedAx = new Set(shared.map((x) => x.ax));
  const candidates = AXES.filter((ax) => !sharedAx.has(ax));
  const gaps = (candidates.length >= 2 ? candidates : AXES).map((ax) => ({
    ax,
    amount: Math.abs(fitted[ax] - win.vec[ax]) * WEIGHTS[ax],
    them: THEM_PHRASE[ax][win.vec[ax] >= 0 ? "p" : "n"],
    effect: GAP_EFFECT[ax][win.vec[ax] >= 0 ? "p" : "n"](name),
  })).sort((a, b) => b.amount - a.amount);

  // --- paragraphe 1 : la ressemblance
  let similarity;
  if (shared.length === 0) {
    similarity =
      `Aucune dimension ne te rapproche franchement ${deTo(name)} : ton profil est équilibré, ` +
      `sans axe qui domine les autres. C'est justement ce qui t'a mené vers ce personnage plutôt ` +
      `que vers un extrême — la correspondance se joue sur l'ensemble, pas sur un trait saillant.`;
  } else {
    const bits = [];
    bits.push(
      `Tu te superposes ${aTo(name)} sur ${shared.length === 1 ? "une" : shared.length} ` +
        `des six dimensions mesurées.`
    );
    bits.push(
      `La plus nette est ${det(shared[0].ax)} : ${shared[0].self}. Chez ${name}, ` +
        `${shared[0].them} — c'est la même mécanique.`
    );
    if (shared[1]) {
      bits.push(
        `S'y ajoute ${det(shared[1].ax)} : ${shared[1].self}. Là encore, ${shared[1].them}.`
      );
    }
    if (shared[2]) {
      bits.push(`Et sur ${det(shared[2].ax)}, ${shared[2].self} ; ${shared[2].them}.`);
    }
    bits.push(
      win.dist < 1.1
        ? `L'écart global est très faible : ce n'est pas une ressemblance de surface, tu fonctionnes comme ${name}.`
        : win.dist < 1.9
        ? `La correspondance est solide sans être une copie : tu partages sa logique, pas forcément son intensité.`
        : `La ressemblance reste partielle : ${name} est le personnage le plus proche du lot, pas ton double.`
    );
    similarity = bits.join(" ");
  }

  // --- paragraphe 2 : les différences
  const g0 = gaps[0];
  const g1 = gaps[1];
  const difference =
    `Le décalage se joue d'abord sur ${det(g0.ax)}. Chez ${name}, ${g0.them}. Toi non : ${g0.effect}. ` +
    (g1.amount > 0.9
      ? `Plus discrètement, ${Det(g1.ax)} vous sépare aussi — ${g1.effect}. `
      : "") +
    `C'est ce qui t'empêcherait de finir exactement comme ${name}, en bien comme en mal : ` +
    `les mêmes situations ne produiraient pas les mêmes décisions.`;

  // --- paragraphe 3 : le second du classement
  const rivalAx = AXES.slice().sort(
    (a, b) =>
      Math.abs(win.vec[b] - rival.vec[b]) * WEIGHTS[b] - Math.abs(win.vec[a] - rival.vec[a]) * WEIGHTS[a]
  )[0];
  const tight = rival.dist - win.dist < 0.35;
  const rivalText =
    rival.name === name
      ? `Aucun autre personnage du vivier ne s'approche : la sélection est trop réduite pour proposer une alternative.`
      : tight
      ? `${cap(rival.name)} arrive juste derrière, à un cheveu. Ce qui vous départage tient ${AXIS_A[rivalAx]} : ` +
        `un cran de plus dans l'autre sens et c'est ${rival.name} qui sortait. Si le résultat te parle à moitié, ` +
        `c'est probablement que tu es entre les deux.`
      : `${cap(rival.name)} arrive second, mais nettement plus loin. ${Det(rivalAx)} vous sépare franchement : tu en as le tempérament, pas le fonctionnement.`;

  return { win, rival, shared, similarity, difference, rivalText, gapAx: g0.ax };
}

// ---- fiche d'identité : qui est le personnage dans son univers ----
const ROLES = {
  yugioh: {
    "Yugi Muto": "Lycéen de Domino, détenteur du Puzzle du Millénium et roi des jeux",
    "Yami Yugi": "L'esprit du pharaon Atem, âme millénaire logée dans le Puzzle",
    "Seto Kaiba": "PDG de la Kaiba Corporation, duelliste légendaire et rival juré de Yugi",
    "Joey Wheeler": "Meilleur ami de Yugi, finaliste du Royaume des Duellistes parti de rien",
    "Tristan Taylor": "Ami d'enfance de Joey, le muscle du groupe de Domino",
    "Téa Gardner": "Amie d'enfance de Yugi, danseuse et conscience morale de la bande",
    "Ryo Bakura": "Élève transféré à Domino, porteur involontaire de l'Anneau du Millénium",
    "Yami Bakura": "Le Voleur Roi, esprit maléfique enfermé dans l'Anneau du Millénium",
    "Marik Ishtar": "Héritier des Gardiens de la Tombe, chef des Rare Hunters",
    "Yami Marik": "La personnalité née de la Baguette du Millénium et de la haine de Marik",
    "Ishizu Ishtar": "Sœur aînée de Marik, conservatrice de musée et gardienne du Collier",
    "Odion": "Fils adoptif du clan Ishtar, protecteur de Marik depuis l'enfance",
    "Mai Valentine": "Duelliste professionnelle de haut niveau, ancienne croupière de casino",
    "Maximillion Pegasus": "Créateur de Duel Monsters, PDG d'Industrial Illusions, porteur de l'Œil du Millénium",
    "Duke Devlin": "Créateur du Dungeon Dice Monsters et patron du Black Crown",
    "Rebecca Hawkins": "Prodige américaine du duel, petite-fille du professeur Arthur Hawkins",
    "Mokuba Kaiba": "Petit frère de Seto et vice-président de la Kaiba Corporation",
    "Salomon Muto": "Grand-père de Yugi, tenancier du Turtle Game Shop et ancien aventurier",
    "Serenity Wheeler": "Petite sœur de Joey, opérée des yeux grâce à ses gains de tournoi",
    "Weevil Underwood": "Champion régional spécialiste des insectes, tricheur notoire",
    "Rex Raptor": "Duelliste vedette des dinosaures, éternel second de Weevil",
    "Bandit Keith": "Ancien champion américain devenu tricheur au service de Pegasus",
    "Mako Tsunami": "Pêcheur duelliste, spécialiste des monstres marins",
    "Noah Kaiba": "Fils biologique de Gozaburo, conscience numérisée dans le monde virtuel",
    "Gozaburo Kaiba": "Magnat de l'armement, père adoptif et tortionnaire de Seto",
    "Dartz": "Ancien roi d'Atlantide, chef des Chevaliers de l'Orichalque",
    "Rafael": "Chevalier de l'Orichalque, duelliste des Guardians et rival de Yami",
    "Shadi": "Gardien égyptien immortel des Objets du Millénium",
    "le Prêtre Seto": "Grand prêtre de l'Égypte ancienne, cousin du pharaon Atem",
    "Mahad": "Prêtre magicien d'Atem, devenu le Magicien Sombre par sacrifice",
    "Mana": "Apprentie magicienne d'Égypte ancienne, élève de Mahad",
    "Jaden Yuki": "Élève du dortoir Slifer Rouge à la Duel Academy, héritier de Yubel",
    "Syrus Truesdale": "Camarade de chambre de Jaden, petit frère de Zane",
    "Bastion Misawa": "Meilleur élève théoricien de la Duel Academy, dortoir Ra Jaune",
    "Chazz Princeton": "Héritier des Princeton, passé d'Obelisk Bleu à Slifer Rouge",
    "Alexis Rhodes": "Reine de l'Obelisk Bleu, meilleure duelliste de la promotion",
    "Zane Truesdale": "Kaiser de la Duel Academy, devenu pro sous le nom de Hell Kaiser",
    "Atticus Rhodes": "Grand frère d'Alexis, ancien élève disparu au royaume des ténèbres",
    "Aster Phoenix": "Duelliste professionnel, orphelin en quête du meurtrier de son père",
    "Jesse Anderson": "Champion de l'académie nord-américaine, maître des Bêtes Cristal",
    "Axel Brodie": "Représentant de l'académie ouest, ancien enfant soldat",
    "Jim Crocodile Cook": "Représentant de l'académie sud, paléontologue australien",
    "Adrian Gecko": "Représentant de l'académie est, héritier d'une fortune industrielle",
    "le Principal Sheppard": "Directeur de la Duel Academy",
    "le Docteur Crowler": "Professeur en chef de l'Obelisk Bleu, docteur en duelologie",
    "le Professeur Banner": "Responsable du dortoir Slifer Rouge et alchimiste sous couverture",
    "Yubel": "Duel Monster ancien lié à Jaden depuis une vie antérieure",
    "Sartorius": "Voyant et chef de la Société de la Lumière",
    "Blair Flannigan": "Élève entrée à l'académie en trichant sur son âge",
    "Tyranno Hassleberry": "Élève du Ra Jaune, ancien joueur de football au sang de dinosaure",
    "Kagemaru": "Fondateur de la Duel Academy, cherchant l'éternelle jeunesse",
    "Camula": "Vampire des Sept Ombres, une des Ombres envoyées contre l'académie",
    "le Professeur Viper": "Enseignant infiltré, concepteur du système de bracelets de duel",
    "Trueman": "Émissaire du Monde des Ténèbres capable de prendre tous les visages",
    "Yusuke Fujiwara": "Ancien élève disparu, premier possédé par le Monde des Ténèbres",
  },
  eyeshield: {
    "Sena Kobayakawa": "Running back n°21 des Deimon Devil Bats, l'Eyeshield 21",
    "Yoichi Hiruma": "Quarterback et capitaine des Devil Bats, maître du carnet de menaces",
    "Ryokan Kurita": "Lineman n°77 des Devil Bats, cofondateur de l'équipe avec Hiruma",
    "Taro Raimon": "Receveur n°80 des Devil Bats, surnommé Monta, ancien joueur de baseball",
    "Gen Takekura": "Kicker n°40 des Devil Bats, troisième fondateur revenu après trois ans",
    "Mamori Anezaki": "Manager des Devil Bats, amie d'enfance et protectrice de Sena",
    "Suzuna Taki": "Cheerleader des Devil Bats, sœur de Natsuhiko",
    "Manabu Yukimitsu": "Receveur des Devil Bats, entré dans l'équipe sans aucun talent",
    "Daikichi Komusubi": "Lineman des Devil Bats, disciple autoproclamé de Kurita",
    "Tetsuo Ishimaru": "Running back des Devil Bats, joueur le plus discret du terrain",
    "Natsuhiko Taki": "Joueur polyvalent des Devil Bats, ancien danseur revenu de Russie",
    "Kazuki Jumonji": "Lineman n°51 des Devil Bats, ancienne racaille du lycée Deimon",
    "Koji Kuroki": "Lineman n°52 des Devil Bats, membre des frères Ha-Ha",
    "Shozo Toganou": "Lineman n°53 des Devil Bats, lecteur de mangas des frères Ha-Ha",
    "Doburoku Sakaki": "Entraîneur des Devil Bats, ancien coach de l'équipe nationale",
    "Seijuro Shin": "Linebacker n°40 des Ojo White Knights, meilleur défenseur du Kanto",
    "Haruto Sakuraba": "Receveur n°81 des White Knights, ancien mannequin vedette",
    "Ichiro Takami": "Quarterback et capitaine des Ojo White Knights",
    "Makoto Otawara": "Lineman capitaine des White Knights, le plus fort du Japon à son poste",
    "Agon Kongo": "Linebacker des Shinryuji Naga, génie absolu du football japonais",
    "Unsui Kongo": "Quarterback et capitaine des Shinryuji Naga, frère jumeau d'Agon",
    "Ikkyu Hosokawa": "Receveur des Shinryuji Naga, moine spécialiste du rabbit catch",
    "Kid": "Quarterback des Seibu Wild Gunmen, plus rapide dégaine du Japon",
    "Tetsuma Jo": "Receveur des Seibu Wild Gunmen, exécutant absolu des consignes de Kid",
    "Riku Kaitani": "Running back des Seibu Wild Gunmen, ami d'enfance de Sena",
    "Kotaro Sasaki": "Kicker et capitaine des Bando Spiders, obsédé par le smart",
    "Hayato Akaba": "Joueur polyvalent des Bando Spiders, guitariste et analyste du jeu",
    "Kengo Mizumachi": "Lineman des Kyoshin Poseidon, ancien nageur increvable",
    "Shun Kakei": "Lineman et capitaine des Kyoshin Poseidon",
    "Reiji Marco": "Quarterback et stratège des Hakushu Dinosaurs",
    "Rikiya Gaou": "Lineman des Hakushu Dinosaurs, joueur le plus destructeur du tournoi",
    "Hiromi Kisaragi": "Joueur des Hakushu Dinosaurs, spécialiste des coups tordus",
    "Takeru Yamato": "Running back et capitaine des Teikoku Alexanders, le joueur parfait",
    "Taka Honjo": "Receveur des Teikoku Alexanders, fils d'un alpiniste célèbre",
    "Karin Koizumi": "Quarterback des Teikoku Alexanders, paralysée par le trac",
    "Rui Habashira": "Capitaine des Zokugaku Chameleons, chef de bande du lycée",
    "Kazuki Banba": "Lineman capitaine des Kyoshin, pilier reconnu de la ligne défensive",
    "Homer Fitzgerald": "Receveur américain des NASA Aliens puis des Taiyo Sphinx",
    "Panther": "Running back des NASA Aliens, sprinteur sorti des quartiers pauvres",
    "Mr. Don": "Star de l'équipe des États-Unis, joueur professionnel médiatique",
    "Clifford D. Louis": "Quarterback des Pentagram, stratège de l'équipe américaine",
    "Yamabushi": "Lineman des Bando Spiders",
    "Julie Sawai": "Manager des Bando Spiders",
    "Ibarada": "Lineman des Teikoku Alexanders",
    "Heracles": "Lineman des Teikoku Alexanders",
    "Dojiro Tenma": "Joueur ambitieux visant le plus haut niveau",
    "Aki": "Manager d'équipe, observatrice attentive du groupe",
    "Sasuke Kanaguchi": "Joueur des Dokubari Scorpions",
    "Onihei Yamamoto": "Joueur vétéran des Hashiratani Deers",
    "Buharou Ushijima": "Lineman des Seibu Wild Gunmen",
    "Bud Walker": "Joueur de l'équipe américaine",
    "Tatanaka": "Joueur de l'équipe américaine",
  },
};

const roleOf = (universe, name) => (ROLES[universe] && ROLES[universe][name]) || null;

// ---- portrait : décrire le personnage à partir de son propre vecteur ----
const PORTRAIT = {
  M: {
    "2": "ne franchit pas la ligne, même quand tout pousse à la franchir",
    "1": "garde un cadre moral, quitte à le tordre quand il le faut",
    "-1": "s'autorise ce qu'il faut pour arriver au bout",
    "-2": "ne reconnaît aucune limite dès qu'un objectif est en jeu",
  },
  E: {
    "2": "occupe toute la place sans en faire mystère",
    "1": "tient à ce qu'on sache exactement ce qu'il vaut",
    "-1": "laisse le mérite aux autres sans y penser",
    "-2": "s'efface systématiquement derrière ce qu'il accomplit",
  },
  F: {
    "2": "tranche par la confrontation directe, jamais par le détour",
    "1": "va au contact plutôt que d'attendre le bon moment",
    "-1": "prépare davantage qu'il ne fonce",
    "-2": "gagne avant l'affrontement, par la préparation",
  },
  S: {
    "2": "ne conçoit rien seul, tout passe par les autres",
    "1": "avance mieux entouré, sans jamais le formuler",
    "-1": "garde une distance avec à peu près tout le monde",
    "-2": "n'accorde sa confiance à personne",
  },
  T: {
    "2": "désamorce tout par la légèreté, y compris ce qui ne s'y prête pas",
    "1": "garde de l'humour dans les mauvais moments",
    "-1": "prend les choses au sérieux, sans le montrer",
    "-2": "porte tout ce qui lui arrive sans jamais rien poser",
  },
  O: {
    "2": "tient le cadre coûte que coûte",
    "1": "respecte les règles tant qu'elles servent à quelque chose",
    "-1": "s'accommode mal des règles qu'on lui impose",
    "-2": "ne reconnaît aucun cadre imposé",
  },
};

function portrait(win) {
  const marques = AXES.map((ax) => ({ ax, v: win.vec[ax] }))
    .filter((x) => x.v !== 0)
    .sort((a, b) => Math.abs(b.v) - Math.abs(a.v));
  const neutres = AXES.filter((ax) => win.vec[ax] === 0);
  const nom = cap(win.name);

  if (marques.length === 0) {
    return `${nom} ne penche franchement d'aucun côté : un profil d'équilibre, difficile à ranger dans une case.`;
  }

  const c = (i) => PORTRAIT[marques[i].ax][String(marques[i].v)];
  let texte = `${nom} ${c(0)}`;
  if (marques.length > 1) texte += `, et ${c(1)}`;
  texte += ".";
  if (marques.length > 2) texte += ` Plus discrètement, ce profil ${c(2)}.`;
  if (neutres.length === 1) {
    texte += ` Sur ${AXIS_DET[neutres[0]]}, en revanche, rien ne penche d'un côté ni de l'autre.`;
  } else if (neutres.length > 1) {
    const liste = neutres.map((ax) => AXIS_DET[ax]);
    texte += ` Sur ${liste.slice(0, -1).join(", ")} et ${liste[liste.length - 1]}, en revanche, rien ne tranche.`;
  }
  return texte;
}

// ---- trace : ce que tes réponses ont poussé, en une ligne par axe ----
const COUNT_WORD = ["aucune", "une", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf",
  "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf", "vingt"];
const countWord = (n) => COUNT_WORD[n] || String(n);

function buildTrace(answers, refineLog, qs) {
  const per = {};
  AXES.forEach((ax) => (per[ax] = { ax, sum: 0, count: 0, hits: [] }));

  answers.forEach((choice, i) => {
    if (choice === null || choice === undefined) return;
    if (!qs[i]) return;
    const [label, delta] = qs[i].a[choice];
    AXES.forEach((ax) => {
      const d = delta[ax] || 0;
      if (!d) return;
      per[ax].sum += d;
      per[ax].count += 1;
      per[ax].hits.push({ label, d });
    });
  });

  refineLog.forEach((l) => {
    const d = l.weight * 2; // ramené sur l'échelle des deltas du quiz pour le décompte
    per[l.ax].sum += d;
    per[l.ax].count += 1;
    per[l.ax].hits.push({ label: l.label, d });
  });

  return AXES.map((ax) => {
    const t = per[ax];
    // l'exemple cité doit tirer dans le sens du résultat, sinon le texte se contredit
    const aligned = t.hits.filter((h) => Math.sign(h.d) === Math.sign(t.sum));
    const pick = aligned.sort((a, b) => Math.abs(b.d) - Math.abs(a.d))[0];
    return { ...t, sample: pick ? pick.label : null, aligned: aligned.length };
  })
    .filter((x) => x.count > 0 && Math.abs(x.sum) > 0.05 && x.sample)
    .sort((a, b) => Math.abs(b.sum) - Math.abs(a.sum));
}

// ---- radar : les six mesures d'un coup d'œil ----
function Radar({ profile, size = 240 }) {
  const c = size / 2;
  const R = c - 26;
  const pt = (i, r) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return [c + Math.cos(a) * r, c + Math.sin(a) * r];
  };
  const ring = (f) => AXES.map((_, i) => pt(i, R * f).join(",")).join(" ");
  const shape = AXES.map((ax, i) => pt(i, R * (0.12 + ((profile[ax] + 2) / 4) * 0.88)).join(",")).join(" ");

  return (
    <svg className="mv-radar" viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Profil sur six axes">
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <polygon key={f} points={ring(f)} className="mv-ring" />
      ))}
      {AXES.map((ax, i) => {
        const [x, y] = pt(i, R);
        return <line key={ax} x1={c} y1={c} x2={x} y2={y} className="mv-spoke" />;
      })}
      <polygon points={shape} className="mv-shape" />
      {AXES.map((ax, i) => {
        const [x, y] = pt(i, R * (0.12 + ((profile[ax] + 2) / 4) * 0.88));
        const [lx, ly] = pt(i, R + 14);
        return (
          <g key={ax}>
            <circle cx={x} cy={y} r="4" fill={AXIS_COLOR[ax]} />
            <text x={lx} y={ly + 3} className="mv-rlabel" fill={AXIS_COLOR[ax]}>
              {ax}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ---- questions d'affinage : quatre positions, des deux pôles aux nuances ----
// [libellé, poids] — le poids multiplie NUDGE et pousse l'axe dans un sens ou l'autre
const TIEBREAKERS = [
  { ax: "M", q: "Ta victoire a coûté la vie d'un anonyme dont personne ne parlera.", opts: [
    ["Ça me hante, et ça change ma méthode la prochaine fois.", 1],
    ["Je m'assure au moins que son nom soit dit quelque part.", 0.45],
    ["Je le note quelque part et je passe à la suite.", -0.45],
    ["C'est le coût. Je continue.", -1],
  ] },
  { ax: "M", q: "Ton pire ennemi est à ta merci. Personne ne saurait jamais.", opts: [
    ["Je le laisse en vie.", 1],
    ["Je le neutralise pour de bon, sans le tuer.", 0.45],
    ["Je le laisse à quelqu'un qui, lui, ira jusqu'au bout.", -0.45],
    ["Justement : personne ne saurait jamais.", -1],
  ] },
  { ax: "M", q: "Faire souffrir une personne pour en sauver dix.", opts: [
    ["Jamais. On trouve autre chose.", 1],
    ["Je bluffe. La menace suffit la plupart du temps.", 0.45],
    ["Je le fais, et je ne m'en remets pas.", -0.45],
    ["Si c'est le seul levier, oui.", -1],
  ] },
  { ax: "E", q: "On attribue publiquement ta victoire à quelqu'un d'autre.", opts: [
    ["Je rétablis la vérité, tout de suite.", 1],
    ["Je laisse passer en public, mais je le lui dis en privé.", 0.45],
    ["Ça m'agace deux minutes, puis j'oublie.", -0.45],
    ["Tant mieux. L'essentiel est fait.", -1],
  ] },
  { ax: "E", q: "On te dit que quelqu'un fait ton travail mieux que toi.", opts: [
    ["Impossible.", 1],
    ["Je demande à voir. Sur pièces.", 0.45],
    ["C'est probablement vrai sur certains points.", -0.45],
    ["Je vais l'observer et apprendre.", -1],
  ] },
  { ax: "E", q: "On propose de donner ton nom à un bâtiment.", opts: [
    ["J'accepte.", 1],
    ["J'accepte, à condition de choisir lequel.", 0.45],
    ["Je propose le nom de quelqu'un d'autre.", -0.45],
    ["Sans moi.", -1],
  ] },
  { ax: "F", q: "Une porte blindée te sépare de l'objectif.", opts: [
    ["Je l'enfonce.", 1],
    ["Je cherche le mur le plus faible juste à côté.", 0.45],
    ["Je trouve qui a le badge.", -0.45],
    ["Je trouve le code.", -1],
  ] },
  { ax: "F", q: "Ta réputation repose surtout sur...", opts: [
    ["ce que je suis capable d'encaisser.", 1],
    ["le fait que je ne recule jamais.", 0.45],
    ["le fait qu'on ne me voit pas venir.", -0.45],
    ["ce que je suis capable d'anticiper.", -1],
  ] },
  { ax: "F", q: "Ton entraînement porte surtout sur...", opts: [
    ["l'endurance et le combat.", 1],
    ["la vitesse d'exécution sous pression.", 0.45],
    ["la lecture de l'adversaire.", -0.45],
    ["l'observation et la stratégie.", -1],
  ] },
  { ax: "S", q: "Une semaine entière sans mission.", opts: [
    ["Je la passe entouré.", 1],
    ["Deux ou trois personnes, pas plus.", 0.45],
    ["Seul, avec quelqu'un à qui écrire le soir.", -0.45],
    ["Je la passe seul.", -1],
  ] },
  { ax: "S", q: "Tes doutes, tu les partages avec...", opts: [
    ["quelqu'un en qui j'ai confiance.", 1],
    ["l'équipe, quand ça la concerne directement.", 0.45],
    ["quelqu'un d'extérieur, jamais un proche.", -0.45],
    ["personne.", -1],
  ] },
  { ax: "S", q: "On te propose d'intégrer une équipe permanente.", opts: [
    ["J'accepte.", 1],
    ["J'accepte, mais je garde mes propres affaires en cours.", 0.45],
    ["Je collabore ponctuellement, sans rien signer.", -0.45],
    ["Je reste indépendant.", -1],
  ] },
  { ax: "T", q: "Ton entourage dirait de toi que tu es...", opts: [
    ["quelqu'un avec qui on rit.", 1],
    ["quelqu'un qui détend les autres sans en avoir l'air.", 0.45],
    ["quelqu'un de calme, mais un peu lointain.", -0.45],
    ["quelqu'un qu'on n'ose pas déranger.", -1],
  ] },
  { ax: "T", q: "Un enterrement. On te demande de dire un mot.", opts: [
    ["Je raconte une anecdote drôle sur lui.", 1],
    ["Je dis une chose légère, puis une chose vraie.", 0.45],
    ["Je lis quelque chose que quelqu'un d'autre a écrit.", -0.45],
    ["Je reste court, et grave.", -1],
  ] },
  { ax: "T", q: "La dernière fois que tu as craqué...", opts: [
    ["aucune idée, ça glisse sur moi.", 1],
    ["il y a longtemps, et j'en ai fait une blague depuis.", 0.45],
    ["ça arrive, mais jamais devant quelqu'un.", -0.45],
    ["c'est récent, et je le garde pour moi.", -1],
  ] },
  { ax: "O", q: "Un ordre absurde, venu d'une hiérarchie légitime.", opts: [
    ["J'exécute, je conteste après.", 1],
    ["Je demande à le voir écrit, puis j'exécute.", 0.45],
    ["Je fais semblant, et je fais autrement.", -0.45],
    ["Je l'ignore.", -1],
  ] },
  { ax: "O", q: "On construit quelque chose de durable en...", opts: [
    ["posant des règles claires que tout le monde suit.", 1],
    ["donnant l'exemple jusqu'à ce que ça devienne l'habitude.", 0.45],
    ["laissant chacun trouver sa méthode.", -0.45],
    ["restant libre de tout cadre.", -1],
  ] },
  { ax: "O", q: "Un plan parfait, mais il faut attendre six mois.", opts: [
    ["J'attends.", 1],
    ["J'attends, en préparant tout entre-temps.", 0.45],
    ["Je lance une version réduite tout de suite.", -0.45],
    ["Je n'attends pas.", -1],
  ] },
];

// Chaque réponse d'affinage porte une position implicite sur l'axe.
// Le curseur se déplace d'une fraction du chemin vers elle au lieu de s'y ajouter :
// confirmer son propre réglage ne le pousse plus vers l'extrême.
const TARGET = { "1": 1.6, "0.45": 0.7, "-0.45": -0.7, "-1": -1.6 };
const ALPHA = 0.42;

function applyRefine(current, weight) {
  const target = TARGET[String(weight)];
  // déjà au-delà, dans le même sens : la réponse confirme, on ne touche à rien
  if (Math.sign(target) === Math.sign(current) && Math.abs(current) >= Math.abs(target)) return current;
  return Number(Math.max(-2, Math.min(2, current + ALPHA * (target - current))).toFixed(2));
}

const REFINE_COUNT = 9;

function pickTiebreakers(results) {
  const top = results.slice(0, 12);
  const spread = {};
  AXES.forEach((ax) => {
    const v = top.map((r) => r.vec[ax]);
    const m = v.reduce((a, b) => a + b, 0) / v.length;
    spread[ax] = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length);
  });
  const used = {};
  const out = [];
  // deux passes : on prend d'abord un item par axe utile, puis on complete
  [2, 3].forEach((cap) => {
    TIEBREAKERS.slice()
      .sort((a, b) => spread[b.ax] - spread[a.ax])
      .forEach((t) => {
        if (out.length >= REFINE_COUNT) return;
        if (out.includes(t)) return;
        if ((used[t.ax] || 0) >= cap) return;
        used[t.ax] = (used[t.ax] || 0) + 1;
        out.push(t);
      });
  });
  return out;
}

function AxisSlider({ ax, value, onChange, locked = false }) {
  const ref = useRef(null);
  const pct = ((value + 2) / 4) * 100;

  const set = (clientX) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    onChange(Number((p * 4 - 2).toFixed(2)));
  };

  const onDown = (e) => {
    if (locked) return;
    e.preventDefault();
    if (e.currentTarget.setPointerCapture) e.currentTarget.setPointerCapture(e.pointerId);
    set(e.clientX);
  };
  const onMove = (e) => {
    if (locked || e.buttons === 0) return;
    set(e.clientX);
  };
  const onKey = (e) => {
    if (locked) return;
    const inc = e.shiftKey ? 0.5 : 0.15;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      onChange(Number(Math.max(-2, value - inc).toFixed(2)));
    }
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      onChange(Number(Math.min(2, value + inc).toFixed(2)));
    }
  };

  return (
    <div className="mv-axis" style={{ "--ax": AXIS_COLOR[ax] }}>
      <div className="mv-axis-top">
        <span>{AXIS_LABELS[ax][0]}</span>
        <span className="mid">{AXIS_NAME[ax]}</span>
        <span>{AXIS_LABELS[ax][1]}</span>
      </div>
      <div
        className={`mv-track ${locked ? "locked" : "live"}`}
        ref={ref}
        role="slider"
        tabIndex={locked ? -1 : 0}
        aria-readonly={locked || undefined}
        aria-label={AXIS_NAME[ax]}
        aria-valuemin={-2}
        aria-valuemax={2}
        aria-valuenow={value}
        aria-valuetext={`${AXIS_LABELS[ax][0]} vers ${AXIS_LABELS[ax][1]}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onKeyDown={onKey}
      >
        <div
          className="mv-fill"
          style={{ left: `${Math.min(50, pct)}%`, width: `${Math.abs(pct - 50)}%` }}
        />
        <div className="mv-dot" style={{ left: `${Math.min(99, Math.max(1, pct))}%` }} />
      </div>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@500;700;900&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

.mv-root{
  --bg:#16130F;
  --panel:#201B16;
  --panel2:#2A231C;
  --line:#3B3129;
  --bone:#F2EBDD;
  --muted:#9A8E7E;
  --signal:#E0473A;
  font-family:'IBM Plex Sans',system-ui,sans-serif;
  color:var(--bone);
  background:
    radial-gradient(120% 80% at 50% -10%, color-mix(in srgb, var(--signal) 14%, transparent) 0%, transparent 60%),
    var(--bg);
  min-height:100%;
  padding:22px 16px 60px;
  position:relative;
}
.mv-wrap{max-width:660px;margin:0 auto;position:relative}

/* bandeau des six dimensions mesurees */
.mv-spectrum{display:flex;height:5px;margin-bottom:16px}
.mv-spectrum i{flex:1}

.mv-eyebrow{
  font-family:'IBM Plex Mono',monospace;font-size:10.5px;font-weight:500;letter-spacing:.24em;
  text-transform:uppercase;color:var(--muted);display:flex;justify-content:space-between;gap:12px;
  border-bottom:1px solid var(--line);padding-bottom:9px;margin-bottom:26px;
}
.mv-eyebrow b{color:var(--signal);font-weight:600}
.mv-eyebrow span:last-child{color:var(--bone)}

.mv-print{position:relative;display:inline-block}
.mv-print span{display:block}
.mv-print .l1{position:absolute;inset:0;color:var(--signal);opacity:.42;transform:translate(3px,3px)}
.mv-print .l2{display:none}
.mv-print .l0{position:relative;color:var(--bone)}

.mv-title{font-family:'Big Shoulders Display',sans-serif;font-weight:900;text-transform:uppercase;
  line-height:.84;letter-spacing:.005em}
.mv-hero{font-size:clamp(50px,14vw,98px)}
.mv-sub{font-family:'IBM Plex Mono',monospace;font-size:12px;line-height:1.75;
  color:var(--muted);max-width:46ch;margin:20px 0 30px}

.mv-num{font-family:'Big Shoulders Display',sans-serif;font-weight:900;font-size:78px;line-height:.74;
  color:transparent;-webkit-text-stroke:1.5px var(--signal)}
.mv-num .mv-print .l1{display:none}
.mv-num .mv-print .l0{color:transparent}
.mv-qhead{display:flex;align-items:flex-end;gap:16px;margin-bottom:2px}
.mv-qmeta{font-family:'IBM Plex Mono',monospace;font-size:10px;font-weight:500;letter-spacing:.2em;
  text-transform:uppercase;color:var(--muted);padding-bottom:8px}
.mv-q{font-family:'Big Shoulders Display',sans-serif;font-weight:700;text-transform:uppercase;
  font-size:clamp(26px,6.2vw,38px);line-height:1.02;margin:14px 0 26px;max-width:24ch}

.mv-opt{
  display:flex;align-items:baseline;gap:12px;width:100%;text-align:left;cursor:pointer;
  background:var(--panel);border:1px solid var(--line);border-left:3px solid var(--line);
  padding:14px 16px;margin-bottom:9px;font-size:15px;line-height:1.4;
  color:var(--bone);font-family:'IBM Plex Sans',sans-serif;
  transition:border-color .14s ease,background .14s ease,transform .14s ease;
}
.mv-opt:hover{border-left-color:var(--signal);background:var(--panel2);transform:translateX(4px)}
.mv-opt:focus-visible{outline:1px solid var(--signal);outline-offset:2px}
.mv-opt .k{font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:600;color:var(--muted);flex:none}
.mv-opt:hover .k{color:var(--signal)}

.mv-bar{display:flex;gap:2px;margin:30px 0 0}
.mv-tick{flex:1;height:4px;background:var(--line)}
.mv-tick.on{background:var(--signal);opacity:.7}
.mv-tick.now{background:var(--bone);opacity:1}

.mv-back{margin-top:20px;background:none;border:none;cursor:pointer;padding:0;
  font-family:'IBM Plex Mono',monospace;font-size:10.5px;letter-spacing:.18em;
  text-transform:uppercase;color:var(--muted)}
.mv-back:hover{color:var(--signal)}

.mv-card{border:1px solid var(--line);background:var(--panel);padding:22px 20px;margin-bottom:20px}
.mv-desc{font-size:17px;line-height:1.55;margin-top:16px}

/* cadrans, une couleur par dimension */
.mv-axis{margin-top:22px}
.mv-axis:first-child{margin-top:0}
.mv-axis-top{display:flex;justify-content:space-between;align-items:baseline;gap:10px;
  font-family:'IBM Plex Mono',monospace;font-size:9.5px;letter-spacing:.13em;text-transform:uppercase;
  color:var(--muted);margin-bottom:10px}
.mv-axis-top .mid{color:var(--ax);letter-spacing:.2em;font-weight:600}
.mv-track{position:relative;height:2px;background:var(--line);margin:12px 0}
.mv-track::before{content:'';position:absolute;left:0;right:0;top:-5px;height:12px;
  background:repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 10%)}
.mv-track::after{content:'';position:absolute;left:50%;top:-7px;height:16px;width:1px;background:var(--muted)}
.mv-fill{position:absolute;top:0;height:2px;background:var(--ax);opacity:.85}
.mv-dot{position:absolute;top:-11px;width:3px;height:24px;background:var(--ax);transform:translateX(-50%)}
.mv-track.live{cursor:ew-resize;touch-action:none}
.mv-track.locked{cursor:default}
.mv-track.locked .mv-dot{opacity:.9}
.mv-axis-top .mid{position:relative}
.mv-track.live:hover .mv-dot{box-shadow:0 0 0 4px color-mix(in srgb, var(--ax) 25%, transparent)}
.mv-track.live:focus-visible{outline:1px solid var(--ax);outline-offset:9px}

.mv-alt{display:flex;justify-content:space-between;align-items:baseline;gap:12px;
  border-top:1px solid var(--line);padding:11px 0}
.mv-alt b{font-family:'Big Shoulders Display',sans-serif;font-weight:700;text-transform:uppercase;
  font-size:19px;letter-spacing:.02em}
.mv-alt span{font-family:'IBM Plex Mono',monospace;font-size:9.5px;color:var(--muted);text-align:right}

.mv-btn{font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:600;letter-spacing:.18em;
  text-transform:uppercase;background:var(--signal);color:#16130F;border:1px solid var(--signal);
  padding:13px 22px;cursor:pointer;transition:background .14s ease,color .14s ease}
.mv-btn:hover{background:transparent;color:var(--signal)}
.mv-btn:focus-visible{outline:1px solid var(--bone);outline-offset:3px}
.mv-btn.small{padding:10px 16px;font-size:10px;background:transparent;color:var(--signal)}
.mv-btn.small:hover{background:var(--signal);color:#16130F}
.mv-btn:disabled{opacity:.35;cursor:default}

.mv-anlabel{font-family:'IBM Plex Mono',monospace;font-size:9.5px;letter-spacing:.2em;
  text-transform:uppercase;color:var(--signal);margin:24px 0 10px;padding-bottom:5px;
  border-bottom:1px solid var(--line)}
.mv-anlabel:first-of-type{margin-top:0}
.mv-list{margin:0;padding-left:0;list-style:none;font-size:14.5px;line-height:1.6}
.mv-list li{margin-bottom:8px;padding-left:16px;position:relative}
.mv-list li::before{content:'';position:absolute;left:0;top:.6em;width:7px;height:2px;
  background:var(--ax,var(--muted))}
.mv-list em{font-style:normal;font-weight:600;color:var(--ax,var(--signal))}
.mv-p{font-size:14.5px;line-height:1.6;margin:0}
.mv-ident{font-family:'IBM Plex Mono',monospace;font-size:12px;line-height:1.6;color:var(--signal);
  margin:0 0 12px;padding-left:11px;border-left:2px solid var(--signal)}

.mv-pick{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:20px}
.mv-uni{cursor:pointer;background:var(--panel);border:1px solid var(--line);border-bottom:3px solid var(--line);
  padding:9px 13px;color:var(--muted);font-family:'Big Shoulders Display',sans-serif;font-weight:700;
  text-transform:uppercase;font-size:17px;letter-spacing:.04em;transition:all .14s ease}
.mv-uni:hover{color:var(--bone);border-bottom-color:var(--u)}
.mv-uni.sel{color:#16130F;background:var(--u);border-color:var(--u)}
.mv-uni:focus-visible{outline:1px solid var(--u);outline-offset:2px}

.mv-genders{display:flex;flex-wrap:wrap;gap:8px}
.mv-gender{cursor:pointer;background:transparent;border:1px solid var(--line);padding:9px 13px;
  font-family:'IBM Plex Mono',monospace;font-size:10px;letter-spacing:.13em;text-transform:uppercase;
  color:var(--muted);display:flex;align-items:center;gap:10px;transition:all .14s ease}
.mv-gender:hover{color:var(--bone);border-color:var(--muted)}
.mv-gender.sel{color:#16130F;background:var(--bone);border-color:var(--bone)}
.mv-gender .n{font-size:9px;opacity:.6}
.mv-gender:focus-visible{outline:1px solid var(--signal);outline-offset:2px}

.mv-paths{display:flex;flex-direction:column;gap:10px;margin-top:22px}
.mv-path{cursor:pointer;text-align:left;background:var(--panel);border:1px solid var(--line);
  border-left:3px solid var(--signal);padding:17px 18px;color:var(--bone);transition:all .14s ease}
.mv-path:hover{background:var(--panel2);transform:translateX(4px)}
.mv-path:focus-visible{outline:1px solid var(--signal);outline-offset:2px}
.mv-path b{display:block;font-family:'Big Shoulders Display',sans-serif;font-weight:900;
  text-transform:uppercase;font-size:24px;letter-spacing:.02em;margin-bottom:7px}
.mv-path span{display:block;font-size:13.5px;line-height:1.5;color:var(--muted);max-width:48ch}

.mv-hint{font-family:'IBM Plex Mono',monospace;font-size:10px;line-height:1.7;color:var(--muted);margin:18px 0 0}
.mv-row{display:flex;flex-wrap:wrap;align-items:center;gap:18px;margin-top:16px}

/* décor : cible de mesure en fond de page */
.mv-decor{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.5;z-index:0}
.mv-wrap{z-index:1}

/* coins de repère sur les panneaux */
.mv-card{position:relative}
.mv-card::before,.mv-card::after{content:'';position:absolute;width:9px;height:9px;pointer-events:none}
.mv-card::before{top:-1px;left:-1px;border-top:2px solid var(--signal);border-left:2px solid var(--signal)}
.mv-card::after{bottom:-1px;right:-1px;border-bottom:2px solid var(--signal);border-right:2px solid var(--signal)}

/* radar */
.mv-tuning{display:flex;flex-wrap:wrap;gap:22px;align-items:center}
.mv-tuning .mv-dials{flex:1 1 300px;min-width:260px}
.mv-radar{width:210px;height:210px;flex:0 0 auto;margin:0 auto;display:block}
.mv-ring{fill:none;stroke:var(--line);stroke-width:1}
.mv-spoke{stroke:var(--line);stroke-width:1}
.mv-shape{fill:color-mix(in srgb, var(--signal) 22%, transparent);stroke:var(--signal);stroke-width:2;
  stroke-linejoin:round}
.mv-rlabel{font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:600;text-anchor:middle}

/* trace des réponses */
.mv-trace{display:flex;flex-direction:column;gap:15px}
.mv-tline{border-left:2px solid var(--ax);padding-left:13px}
.mv-tline b{display:block;font-family:'IBM Plex Mono',monospace;font-size:9.5px;letter-spacing:.2em;
  text-transform:uppercase;color:var(--ax);margin-bottom:4px;font-weight:600}
.mv-tline p{margin:0;font-size:14.5px;line-height:1.55}

.mv-detail{margin-top:14px;border-top:1px solid var(--line);padding-top:12px;
  display:flex;flex-direction:column;gap:7px}
.mv-drow{display:flex;gap:11px;align-items:baseline;font-size:13px;line-height:1.45;color:var(--muted)}
.mv-drow .i{font-family:'IBM Plex Mono',monospace;font-size:10px;flex:none;width:24px;color:var(--muted)}
.mv-drow .i.on{color:var(--ax)}

@media (prefers-reduced-motion:reduce){
  .mv-opt,.mv-btn,.mv-gender,.mv-path,.mv-uni{transition:none}
  .mv-opt:hover,.mv-path:hover{transform:none}
}
`;

function Print({ children, className = "" }) {
  return (
    <span className={`mv-print ${className}`} aria-label={typeof children === "string" ? children : undefined}>
      <span className="l1" aria-hidden="true">{children}</span>
      <span className="l2" aria-hidden="true">{children}</span>
      <span className="l0">{children}</span>
    </span>
  );
}

export default function QuizUnivers() {
  const [universe, setUniverse] = useState("marvel");
  const [gender, setGender] = useState("x");
  const [flow, setFlow] = useState(null); // 'quiz' | 'direct'
  const [phase, setPhase] = useState("intro"); // intro | quiz | tune | refine | result
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [override, setOverride] = useState({});
  const [refineList, setRefineList] = useState([]);
  const [refineIdx, setRefineIdx] = useState(0);
  const [refineLog, setRefineLog] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const headRef = useRef(null);

  useEffect(() => {
    if (headRef.current) headRef.current.focus({ preventScroll: true });
  }, [phase, step, refineIdx]);

  const uni = UNIVERSES[universe];
  const questions = useMemo(() => questionsFor(universe), [universe]);
  const stats = useMemo(() => statsFor(universe), [universe]);

  const base = useMemo(() => {
    if (flow === "direct") return ZERO;
    if (answers.length !== questions.length || answers.some((a) => a === null)) return null;
    return computeProfile(answers, questions, stats);
  }, [flow, answers, questions, stats]);

  const profile = useMemo(() => (base ? { ...base, ...override } : null), [base, override]);
  const touched = Object.keys(override).length > 0;
  const pool = useMemo(() => poolFor(universe, gender), [universe, gender]);
  const results = useMemo(() => (profile ? rank(profile, pool) : null), [profile, pool]);
  const report = useMemo(
    () => (results && phase === "result" ? analyse(profile, results, pool) : null),
    [results, profile, pool, phase]
  );

  const trace = useMemo(() => buildTrace(answers, refineLog, questions), [answers, refineLog, questions]);

  const setAxis = (ax, v) => setOverride((o) => ({ ...o, [ax]: v }));

  const startQuiz = () => {
    setAnswers(Array(questions.length).fill(null));
    setFlow("quiz");
    setPhase("quiz");
    setStep(0);
  };

  const startDirect = () => {
    setFlow("direct");
    setOverride({ ...ZERO });
    setPhase("tune");
  };

  const choose = (idx) => {
    const next = [...answers];
    next[step] = idx;
    setAnswers(next);
    if (step + 1 >= questions.length) setPhase("result");
    else setStep(step + 1);
  };

  const startRefine = () => {
    setRefineList(pickTiebreakers(results));
    setRefineIdx(0);
    setRefineLog([]);
    setShowAll(false);
    setPhase("refine");
  };

  const answerRefine = (label, weight) => {
    const tb = refineList[refineIdx];
    setOverride((o) => {
      const cur = o[tb.ax] !== undefined ? o[tb.ax] : base[tb.ax];
      return { ...o, [tb.ax]: applyRefine(cur, weight) };
    });
    setRefineLog((l) => [...l, { ax: tb.ax, label, weight }]);
    if (refineIdx + 1 >= refineList.length) setPhase("result");
    else setRefineIdx(refineIdx + 1);
  };

  const restart = () => {
    setFlow(null);
    setPhase("intro");
    setStep(0);
    setAnswers([]);
    setOverride({});
    setRefineList([]);
    setRefineIdx(0);
    setRefineLog([]);
  };

  const counter =
    phase === "quiz"
      ? `${String(step + 1).padStart(2, "0")} / ${questions.length}`
      : phase === "refine"
      ? `${String(refineIdx + 1).padStart(2, "0")} / ${refineList.length}`
      : phase === "tune"
      ? "réglage"
      : phase === "result"
      ? "résultat"
      : `${uni.roster.length} personnages`;

  const dials = (locked) => (
    <>
      {AXES.map((ax) => (
        <AxisSlider
          key={ax}
          ax={ax}
          value={profile ? profile[ax] : 0}
          onChange={(v) => setAxis(ax, v)}
          locked={locked}
        />
      ))}
    </>
  );
  const sliders = dials(false);

  return (
    <div className="mv-root" style={{ "--signal": uni.accent }}>
      <style>{CSS}</style>
      <svg className="mv-decor" viewBox="0 0 400 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <g stroke="var(--signal)" fill="none" opacity=".13">
          <circle cx="340" cy="120" r="150" strokeWidth="1" />
          <circle cx="340" cy="120" r="104" strokeWidth="1" />
          <circle cx="340" cy="120" r="58" strokeWidth="1" strokeDasharray="3 5" />
          <line x1="340" y1="-40" x2="340" y2="290" strokeWidth="1" strokeDasharray="2 7" />
          <line x1="170" y1="120" x2="510" y2="120" strokeWidth="1" strokeDasharray="2 7" />
        </g>
        <g stroke="var(--line)" fill="none" opacity=".7">
          <path d="M0 620 L70 620 L70 700" strokeWidth="1" />
          <path d="M400 780 L330 780 L330 700" strokeWidth="1" />
          <circle cx="70" cy="700" r="3" fill="var(--signal)" stroke="none" opacity=".6" />
          <circle cx="330" cy="700" r="3" fill="var(--signal)" stroke="none" opacity=".6" />
        </g>
      </svg>
      <div className="mv-wrap">
        <div className="mv-spectrum">
          {AXES.map((ax) => (
            <i key={ax} style={{ background: AXIS_COLOR[ax] }} />
          ))}
        </div>

        <div className="mv-eyebrow">
          <span>
            Six axes · <b>{uni.label}</b>
          </span>
          <span>{counter}</span>
        </div>

        {phase === "intro" && (
          <div>
            <h1 className="mv-title mv-hero" ref={headRef} tabIndex={-1}>
              <Print>Quel</Print>
              <br />
              <Print>perso</Print>
              <br />
              <Print>es-tu ?</Print>
            </h1>
            <p className="mv-sub">
              Six dimensions mesurées : moralité, ego, puissance, rapport aux autres, ton et
              rapport à l'ordre. Choisis un univers, puis la façon dont tu veux être mesuré.
            </p>

            <div className="mv-qmeta" style={{ marginBottom: 9 }}>Univers</div>
            <div className="mv-pick">
              {UNIVERSE_KEYS.map((k) => (
                <button
                  key={k}
                  className={`mv-uni ${universe === k ? "sel" : ""}`}
                  style={{ "--u": UNIVERSES[k].accent }}
                  onClick={() => {
                    setUniverse(k);
                    setAnswers([]);
                  }}
                >
                  {UNIVERSES[k].label}
                </button>
              ))}
            </div>
            <p className="mv-sub" style={{ margin: "-8px 0 24px" }}>{uni.blurb}</p>

            {uni.gendered !== false && (
              <>
            <div className="mv-qmeta" style={{ marginBottom: 9 }}>Vivier de correspondance</div>
            <div className="mv-genders">
              {[
                ["h", "Masculins"],
                ["f", "Féminins"],
                ["x", "Peu importe"],
              ].map(([g, label]) => (
                <button
                  key={g}
                  className={`mv-gender ${gender === g ? "sel" : ""}`}
                  onClick={() => setGender(g)}
                >
                  {label}
                  <span className="n">{poolFor(universe, g).length}</span>
                </button>
              ))}
            </div>
              </>
            )}

            <div className="mv-paths">
              <button className="mv-path" onClick={startDirect}>
                <b>Réglage direct</b>
                <span>
                  Tu places toi-même les six curseurs, puis {REFINE_COUNT} questions affinent le
                  résultat. Le personnage n'apparaît qu'à la fin.
                </span>
              </button>
              <button className="mv-path" onClick={startQuiz}>
                <b>Test complet</b>
                <span>
                  {questions.length} mises en situation, dont 4 propres à {uni.label}. Le profil se
                  déduit de tes réponses, sans que tu aies à t'auto-évaluer.
                </span>
              </button>
            </div>
          </div>
        )}

        {phase === "quiz" && (
          <div>
            <div className="mv-qhead">
              <div className="mv-num">
                <Print>{String(step + 1).padStart(2, "0")}</Print>
              </div>
              <div className="mv-qmeta">
                {step >= COMMON_QUESTIONS.length ? `Question — ${uni.label}` : "Question"}
              </div>
            </div>
            <h2 className="mv-q" ref={headRef} tabIndex={-1}>
              {questions[step].q}
            </h2>

            {questions[step].a.map(([label], i) => (
              <button key={i} className="mv-opt" onClick={() => choose(i)}>
                <span className="k">{String.fromCharCode(65 + i)}</span>
                {label}
              </button>
            ))}

            <div className="mv-bar">
              {questions.map((_, i) => (
                <div key={i} className={`mv-tick ${i < step ? "on" : ""} ${i === step ? "now" : ""}`} />
              ))}
            </div>

            <button className="mv-back" onClick={() => (step === 0 ? restart() : setStep(step - 1))}>
              ← {step === 0 ? "Retour à l'accueil" : "Question précédente"}
            </button>
          </div>
        )}

        {phase === "tune" && (
          <div>
            <h1 className="mv-title" style={{ fontSize: "clamp(30px,8vw,52px)" }} ref={headRef} tabIndex={-1}>
              <Print>Règle ton</Print>
              <br />
              <Print>profil</Print>
            </h1>
            <p className="mv-sub" style={{ margin: "16px 0 22px" }}>
              Six axes, six curseurs. Place-toi où tu penses être — le milieu veut dire « ni l'un
              ni l'autre ». Aucun personnage ne s'affiche à ce stade, pour que ton réglage ne soit
              pas influencé.
            </p>

            <div className="mv-card mv-tuning">
              <Radar profile={profile || ZERO} />
              <div className="mv-dials">{sliders}</div>
            </div>

            <button className="mv-btn" onClick={startRefine}>
              Continuer — {REFINE_COUNT} questions
            </button>
            <button className="mv-back" onClick={restart}>← Retour à l'accueil</button>
          </div>
        )}

        {phase === "refine" && refineList.length > 0 && (
          <div style={{ "--ax": AXIS_COLOR[refineList[refineIdx].ax] }}>
            <div className="mv-qhead">
              <div className="mv-num">
                <Print>{String(refineIdx + 1).padStart(2, "0")}</Print>
              </div>
              <div className="mv-qmeta">
                Affinage · axe {AXIS_NAME[refineList[refineIdx].ax]}
              </div>
            </div>
            <h2 className="mv-q" ref={headRef} tabIndex={-1}>
              {refineList[refineIdx].q}
            </h2>

            {refineList[refineIdx].opts.map(([label, weight], i) => (
              <button key={i} className="mv-opt" onClick={() => answerRefine(label, weight)}>
                <span className="k">{String.fromCharCode(65 + i)}</span>
                {label}
              </button>
            ))}

            <div className="mv-bar">
              {refineList.map((_, i) => (
                <div key={i} className={`mv-tick ${i < refineIdx ? "on" : ""} ${i === refineIdx ? "now" : ""}`} />
              ))}
            </div>

            <p className="mv-hint">
              {flow === "quiz"
                ? `Correspondance actuelle : ${results[0].name}`
                : "Le résultat reste caché jusqu'à la dernière question."}
            </p>
          </div>
        )}

        {phase === "result" && results && report && (
          <div>
            <div className="mv-qmeta" style={{ marginBottom: 6 }}>
              Correspondance principale · {uni.label}
            </div>
            <h1 className="mv-title" style={{ fontSize: "clamp(34px,10vw,64px)" }} ref={headRef} tabIndex={-1}>
              <Print>{results[0].name}</Print>
            </h1>
            <p className="mv-desc" style={{ maxWidth: "40ch" }}>{results[0].desc}</p>

            <div className="mv-card" style={{ marginTop: 26 }}>
              <div className="mv-qmeta" style={{ marginBottom: 10 }}>Le personnage</div>
              {roleOf(universe, results[0].name) && (
                <p className="mv-ident">{roleOf(universe, results[0].name)}.</p>
              )}
              <p className="mv-p">{portrait(results[0])}</p>
            </div>

            <div className="mv-card">
              <div className="mv-qmeta" style={{ marginBottom: 10 }}>Profils voisins</div>
              {results.slice(1, 5).map((r) => (
                <div className="mv-alt" key={r.name}>
                  <b>{r.name}</b>
                  <span>{r.desc.split(".")[0]}</span>
                </div>
              ))}

              <div className="mv-qmeta" style={{ margin: "26px 0 14px" }}>
                Ton profil{touched && flow === "quiz" ? " — ajusté à la main" : ""}
              </div>
              <div className="mv-tuning">
                <Radar profile={profile} />
                <div className="mv-dials">{dials(true)}</div>
              </div>
              <p className="mv-hint">
                Profil figé. Pour le faire évoluer, relance un affinage ou recommence depuis le début.
              </p>
              <div className="mv-row">
                <button className="mv-btn small" onClick={startRefine}>
                  {refineLog.length > 0 ? "Refaire un affinage" : `Affiner en ${REFINE_COUNT} questions`}
                </button>
              </div>
            </div>

            <div className="mv-card">
              <div className="mv-qmeta" style={{ marginBottom: 12 }}>Pourquoi ce résultat</div>

              <div className="mv-anlabel">En quoi tu lui ressembles</div>
              <p className="mv-p">{report.similarity}</p>

              <div className="mv-anlabel">Ce qui vous sépare</div>
              <p className="mv-p">{report.difference}</p>

              <div className="mv-anlabel">Le second du classement</div>
              <p className="mv-p">{report.rivalText}</p>
            </div>

            <div className="mv-card">
              <div className="mv-qmeta" style={{ marginBottom: 14 }}>Ce que tes réponses ont poussé</div>
              {trace.length === 0 ? (
                <p className="mv-p">Profil réglé entièrement à la main, sans passer par une question.</p>
              ) : (
                <div className="mv-trace">
                  {trace.map((t) => {
                    const pole = AXIS_LABELS[t.ax][t.sum >= 0 ? 1 : 0];
                    return (
                      <div className="mv-tline" key={t.ax} style={{ "--ax": AXIS_COLOR[t.ax] }}>
                        <b>{AXIS_NAME[t.ax]}</b>
                        <p>
                          {countWord(t.aligned)} {t.aligned > 1 ? "de tes réponses tirent" : "de tes réponses tire"} du
                          côté « {pole} ». La plus marquée : {t.sample.trim().startsWith("«") ? t.sample : `« ${t.sample} »`}.
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {(answers.some((a) => a !== null) || refineLog.length > 0) && (
                <>
                  <button className="mv-back" onClick={() => setShowAll(!showAll)}>
                    {showAll ? "− Masquer le détail" : "+ Voir toutes mes réponses"}
                  </button>
                  {showAll && (
                    <div className="mv-detail">
                      {answers.map((choice, i) =>
                        choice === null || !questions[i] ? null : (
                          <div className="mv-drow" key={`q${i}`}>
                            <span className="i">Q{i + 1}</span>
                            <span>{questions[i] ? questions[i].a[choice][0] : "—"}</span>
                          </div>
                        )
                      )}
                      {refineLog.map((l, i) => (
                        <div className="mv-drow" key={`r${i}`} style={{ "--ax": AXIS_COLOR[l.ax] }}>
                          <span className="i on">{l.ax}</span>
                          <span>{l.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            <button className="mv-btn" onClick={restart}>Recommencer</button>
          </div>
        )}
      </div>
    </div>
  );
}
