import type { LocalizedLongFormSection } from './deBetAnalyzerPilot';

interface FrenchGuide {
  title: string;
  description: string;
  h1: string;
  intro: string;
  modules: Array<{ heading: string; body: string }>;
  sections: LocalizedLongFormSection[];
  faqs: Array<{ question: string; answer: string }>;
}

export const frenchGuides: Record<string, FrenchGuide> = {
  'free-ai-predictions': {
    title: 'Pronostics IA gratuits : matchs et cotes | ThinkBetAI',
    description: 'Consultez les matchs disponibles, découvrez les aperçus gratuits et apprenez à lire un pronostic IA : cotes, probabilités et risques. Aucun gain garanti.',
    h1: 'Pronostics sportifs IA gratuits',
    intro: 'Quels pronostics IA pouvez-vous consulter maintenant ? Ouvrez les matchs disponibles pour retrouver les rencontres de football et les autres sports proposés par le flux en direct. Des aperçus gratuits sont proposés ; certaines données et analyses nécessitent une connexion, puis un abonnement pour l’accès complet. Aucun résultat n’est garanti.',
    modules: [
      { heading: 'Quels matchs et pronostics voir maintenant ?', body: 'Ouvrez la page Matchs, choisissez votre sport et vérifiez l’horaire de chaque rencontre. La liste dépend des données disponibles en direct : elle ne garantit pas la présence de toutes les compétitions ni d’un pronostic pour chaque match.' },
      { heading: 'Ce qui est gratuit, ce qui demande un compte', body: 'Les aperçus identifiés comme gratuits permettent de découvrir certaines sélections. Une connexion peut être nécessaire pour afficher leurs données ou leur analyse. Les contenus verrouillés demandent un plan payant : consultez les tarifs avant de souscrire. Les outils et les matchs restent en anglais.' },
      { heading: 'Comprendre le signal avant la cote', body: 'Une cote basse ne suffit pas à faire un bon pronostic. Comparez la probabilité suggérée par le prix avec l’estimation présentée, puis lisez les raisons de l’analyse et ses incertitudes.' },
    ],
    sections: [
      { heading: 'Comment lire un pronostic de football généré par IA', body: [
        'Pour un match de football, commencez par identifier le marché exact. Une victoire à domicile, un pari avec remboursement en cas de nul et un total de buts ne portent pas sur le même événement. Un raisonnement convaincant sur le vainqueur ne valide donc pas automatiquement un pari sur les buts. Vérifiez l’équipe sélectionnée, la ligne éventuelle et la cote au moment de votre lecture.',
        'La forme récente peut donner du contexte, mais une série de résultats ne raconte pas tout. Le niveau des adversaires, le calendrier et les absences peuvent modifier l’interprétation. Les compositions annoncées tardivement sont une source d’incertitude importante : lorsque cette information manque, une estimation doit être traitée avec plus de prudence, pas comme une certitude cachée.',
      ] },
      { heading: 'Cote, probabilité et marge du bookmaker', body: [
        'Avec une cote décimale de 2,00, la probabilité implicite brute est de 50 % : on divise 1 par la cote. Cette traduction aide à comprendre le prix proposé, mais elle ne prédit pas le résultat. Les probabilités des issues d’un marché incluent généralement une marge ; leur somme peut dépasser 100 %.',
        'Une équipe favorite peut être susceptible de gagner tout en étant proposée à un prix peu intéressant. À l’inverse, une sélection peut présenter un avantage théorique et perdre ce soir. La valeur dépend du rapport entre prix et probabilité, tandis que le résultat d’un match dépend aussi de la variance. Ne confondez pas ces deux questions.',
      ] },
      { heading: 'Vérifier les informations avant de retenir une sélection', body: [
        'Les rencontres visibles dépendent des données réellement disponibles. Les horaires et les cotes peuvent évoluer ; une analyse lue plus tôt peut ne plus correspondre au prix actuel. Si un détail essentiel manque, attendre une mise à jour ou ne pas retenir le match est une décision raisonnable.',
        'Pour évaluer une méthode, consultez l’historique et sa méthodologie plutôt qu’une seule journée gagnante. La taille de l’échantillon, les cotes et les pertes comptent autant que le pourcentage de réussite. Les performances passées ne garantissent ni le prochain résultat ni un bénéfice futur.',
      ], bullets: ['Vérifiez le marché, la ligne et la date de la rencontre.', 'Lisez les raisons du signal et les données manquantes.', 'Recomparez la cote si le prix a changé.', 'Fixez vos limites et acceptez de ne pas parier.'] },
    ],
    faqs: [
      { question: 'Où trouver les pronostics IA pour aujourd’hui ou demain ?', answer: 'Ouvrez la page Matchs et vérifiez la date et l’horaire des rencontres proposées. Les matchs de demain ne sont visibles que s’ils sont disponibles dans le flux et dans la période affichée ; aucune sélection n’est inventée pour compléter la liste.' },
      { question: 'Où consulter les pronostics IA gratuits ?', answer: 'Ouvrez la page Matchs pour voir les rencontres disponibles et les aperçus gratuits. Les analyses détaillées peuvent nécessiter une connexion ou un abonnement.' },
      { question: 'Pourquoi ne vois-je pas tous les matchs de football ?', answer: 'La liste dépend des rencontres renvoyées par les sources en direct et des filtres actifs. ThinkBetAI n’ajoute pas de faux matchs pour remplir une liste.' },
      { question: 'Un pronostic gratuit garantit-il un gain ?', answer: 'Non. Une estimation peut être erronée, même avec un score de confiance élevé. ThinkBetAI ne garantit aucun résultat et ne place pas de paris.' },
      { question: 'Les outils sont-ils tous disponibles en français ?', answer: 'Ces guides sont en français. Les pages de matchs, les outils et certaines analyses restent en anglais.' },
    ],
  },
  'ai-sports-betting': {
    title: 'Paris sportifs et IA : analyser les cotes | ThinkBetAI',
    description: 'Comprenez les paris sportifs avec IA : probabilités, cotes, qualité des données et risques. Découvrez les matchs et outils ThinkBetAI, sans gain garanti.',
    h1: 'Paris sportifs avec intelligence artificielle',
    intro: 'L’intelligence artificielle peut organiser les données d’un match et aider à comparer une estimation au prix du marché. Elle ne transforme pas un événement incertain en pari sûr. ThinkBetAI réunit des rencontres, des signaux et des outils d’analyse pour examiner ce raisonnement.',
    modules: [
      { heading: 'Partir d’une rencontre réelle', body: 'Consultez les matchs disponibles, sélectionnez le marché concerné et vérifiez la cote. Le football, le basket et les autres sports exigent des contextes différents ; une même statistique ne se transpose pas automatiquement d’une compétition à l’autre.' },
      { heading: 'Comparer le prix et l’estimation', body: 'Le prix indique une probabilité implicite. L’analyse doit expliquer pourquoi son estimation peut différer du marché et quelles informations pourraient remettre cette différence en cause.' },
      { heading: 'Séparer recherche et prise de pari', body: 'ThinkBetAI est un outil d’analyse, pas un bookmaker. Il n’accepte pas les mises et ne place pas les paris. La consultation d’un signal ne constitue ni un conseil financier ni une garantie de rendement.' },
    ],
    sections: [
      { heading: 'Ce que l’IA peut apporter à une analyse sportive', body: ['Une analyse utile met en relation plusieurs informations : résultats récents, contexte de la rencontre, disponibilité des joueurs et prix proposé. Son intérêt est de structurer ces éléments et de rendre les hypothèses visibles. Une simple sélection accompagnée d’un pourcentage ne suffit pas à expliquer une décision.', 'Il faut aussi examiner les limites. Des données anciennes, un joueur mal identifié ou une information d’effectif absente peuvent fausser un raisonnement. Plus l’information disponible est incomplète, plus la prudence est nécessaire. Le fait qu’un texte soit détaillé ne prouve pas que toutes ses hypothèses sont exactes.'] },
      { heading: 'Pourquoi une forte probabilité ne suffit pas', body: ['Une sélection peut avoir de bonnes chances de réussir et rester trop chère. La cote de rentabilité dépend de la probabilité estimée ; il faut comparer les deux plutôt que rechercher seulement le favori. La marge du bookmaker rend également la probabilité implicite brute différente d’une estimation neutre du marché.', 'Le taux de réussite seul ne mesure pas la rentabilité. Les cotes moyennes, les mises et les pertes influencent le résultat financier. Consultez le suivi des résultats et sa méthodologie, et n’extrapolez pas une courte série à une saison entière. Un avantage estimé ne supprime jamais le risque de perte.'] },
      { heading: 'Choisir le bon outil pour votre question', body: ['Les aperçus de matchs servent de point de départ. L’analyseur de pari aide à examiner une sélection précise, tandis que le créateur de combinés aborde plusieurs sélections ensemble. Ces usages sont différents : le raisonnement sur un match isolé ne décrit pas automatiquement le risque d’un ticket complet.', 'Les guides français expliquent ces notions ; les outils et le tableau des matchs restent en anglais. Certaines analyses demandent une connexion et un abonnement. Vérifiez les accès sur la page Tarifs avant de choisir un plan, et utilisez les aperçus pour découvrir l’expérience sans supposer que tous les outils sont ouverts gratuitement.'] },
    ],
    faqs: [
      { question: 'L’IA peut-elle prédire tous les résultats sportifs ?', answer: 'Non. Elle produit des estimations à partir des informations disponibles. Les imprévus, les données manquantes et la variance restent importants.' },
      { question: 'ThinkBetAI est-il un site de prise de paris ?', answer: 'Non. ThinkBetAI fournit de l’analyse sportive et du contenu éducatif, sans accepter de mises ni placer de paris.' },
      { question: 'Par où commencer ?', answer: 'Consultez les aperçus de la page Matchs, puis les guides français sur les pronostics gratuits, l’analyse de pari et les combinés.' },
    ],
  },
  'soccer-ai-predictions': {
    title: 'Pronostics football IA : marchés et risques | ThinkBetAI',
    description: 'Analysez un pronostic football IA : victoire, total de buts, forme, absences et cotes. Consultez les matchs disponibles, sans promesse de résultat.',
    h1: 'Pronostics football avec IA',
    intro: 'Vous cherchez les pronostics IA des matchs de football disponibles maintenant ? Ouvrez la page Matchs et sélectionnez le filtre football, puis vérifiez la date, le marché et la cote de la rencontre. Des aperçus gratuits sont proposés ; certaines analyses nécessitent une connexion ou un abonnement. Les matchs et outils restent en anglais.',
    modules: [
      { heading: 'Retrouver les matchs de football', body: 'Sur la page Matchs, sélectionnez le filtre football et consultez les rencontres disponibles. Vérifiez le coup d’envoi avant de lire une sélection : la couverture dépend du flux en direct, pas d’une liste garantie de championnats.' },
      { heading: 'Identifier les aperçus gratuits', body: 'Repérez les aperçus gratuits proposés dans la liste. Certaines données demandent une connexion, et les analyses verrouillées nécessitent un abonnement. Un aperçu gratuit ne donne pas accès à tous les pronostics de football.' },
      { heading: 'Lire le bon marché avant de retenir un pronostic', body: 'Victoire, nul ou défaite, total de buts et handicap sont des marchés différents. Vérifiez la sélection, la ligne et la cote ; une estimation sur le vainqueur ne valide pas automatiquement un total de buts. Aucun pronostic ne garantit un gain.' },
    ],
    sections: [
      { heading: 'Interpréter la forme récente sans surévaluer une série', body: ['Les derniers résultats sont faciles à lire, mais leur contexte compte. Trois victoires contre des adversaires faibles ne disent pas la même chose que trois rencontres difficiles. Le domicile, le repos et le calendrier peuvent aussi peser sur la lecture. Une série courte ne doit pas être traitée comme une loi statistique.', 'Les statistiques offensives ne suffisent pas non plus à valider un total de buts. Le style de l’adversaire, les joueurs disponibles et l’état du match peuvent modifier le rythme. Une explication sérieuse distingue les observations des hypothèses et signale les informations absentes.'] },
      { heading: 'Lire la cote avec le bon marché', body: ['Pour comparer un pronostic à une cote, l’événement doit être identique. Une victoire dans le temps réglementaire n’est pas forcément une qualification ; un marché avec remboursement en cas de nul n’est pas une victoire simple. Les règles de règlement et la ligne éventuelle changent la probabilité à examiner.', 'La cote décimale permet de calculer la probabilité implicite brute avec 1 divisé par la cote. Sur un marché à trois issues, la somme des probabilités inclut généralement la marge. Cette opération décrit le prix, pas une vérité sur la rencontre. Une variation de cote peut changer l’intérêt d’une sélection sans changer l’équipe choisie.'] },
      { heading: 'Quand il vaut mieux attendre', body: ['Une composition incertaine ou une absence majeure non confirmée peut justifier d’attendre. Une analyse produite avant l’annonce des titulaires doit être relue à la lumière de ces informations. Ne supposez pas qu’un texte ancien intègre les nouvelles du jour.', 'Ouvrez la page Matchs pour les rencontres réellement disponibles et utilisez les aperçus comme point de départ. Les analyses plus détaillées peuvent nécessiter un compte et un plan payant. Quel que soit l’accès, ne pas retenir une rencontre reste une option : aucun match ne doit être joué uniquement parce qu’il apparaît dans une liste.'] },
    ],
    faqs: [
      { question: 'Où voir les matchs de football disponibles ?', answer: 'Ouvrez la page Matchs et sélectionnez le filtre football. La liste dépend des sources en direct et des rencontres disponibles.' },
      { question: 'Les pronostics football IA sont-ils tous gratuits ?', answer: 'Non. Des aperçus gratuits sont proposés, mais certaines données nécessitent une connexion et les analyses verrouillées demandent un plan payant. Consultez les tarifs pour comparer les accès.' },
      { question: 'Où trouver les matchs de football d’aujourd’hui ou de demain ?', answer: 'Consultez les dates et horaires sur la page Matchs. La présence des rencontres dépend du flux et de la période affichée ; si un match de demain n’apparaît pas, aucun pronostic fictif ne le remplace.' },
      { question: 'Un pronostic de victoire suffit-il pour un total de buts ?', answer: 'Non. Le vainqueur et le total de buts sont des marchés différents, qui nécessitent des raisonnements distincts.' },
      { question: 'Peut-on perdre avec un favori ?', answer: 'Oui. Une probabilité élevée n’est pas une certitude et une cote faible n’élimine pas le risque.' },
    ],
  },
  'ai-parlay-builder': {
    title: 'Combinés IA : cotes, probabilités et risque | ThinkBetAI',
    description: 'Comprenez les paris combinés avec IA : cote totale, chances de réussite et corrélation entre sélections. Découvrez le créateur ThinkBetAI sans gain garanti.',
    h1: 'Créateur de combinés avec IA',
    intro: 'Un combiné rassemble plusieurs sélections sur un même ticket. La cote augmente, mais chaque sélection supplémentaire peut réduire les chances de réussite. Examinez le ticket dans son ensemble plutôt que d’additionner des favoris.',
    modules: [
      { heading: 'Évaluer chaque sélection', body: 'Identifiez le match, le marché, la ligne et la cote de chaque choix. Une sélection mal définie rend le risque global difficile à interpréter.' },
      { heading: 'Examiner le ticket complet', body: 'La probabilité du combiné dépend des chances de chaque sélection et des relations entre elles. Le score d’un choix individuel ne décrit pas la fiabilité du ticket.' },
      { heading: 'Ouvrir le créateur de combinés', body: 'ThinkBetAI propose une page de combinés et des analyses associées. Les outils restent en anglais et certaines fonctionnalités nécessitent une connexion ou un abonnement.' },
    ],
    sections: [
      { heading: 'La cote totale ne dit pas tout', body: ['Dans un exemple simplifié, deux sélections indépendantes ayant chacune 60 % de chances donnent une probabilité commune de 36 %. Ce calcul pédagogique ne décrit pas un ticket réel : il suppose que les deux événements sont indépendants et que les estimations sont exactes.', 'Une cote élevée peut être attrayante tout en correspondant à une très faible probabilité. Comparez le prix total au raisonnement sur le ticket, et gardez à l’esprit que plusieurs estimations imparfaites peuvent amplifier l’incertitude. Ajouter une sélection uniquement pour augmenter le gain potentiel ne démontre pas une meilleure valeur.'] },
      { heading: 'Repérer les sélections corrélées', body: ['Deux événements d’un même match peuvent dépendre l’un de l’autre. Une victoire d’équipe et une performance offensive élevée peuvent être liées au même scénario. Multiplier leurs probabilités comme s’ils étaient indépendants peut donc produire une estimation trompeuse.', 'Même sur des matchs différents, des hypothèses communes peuvent fragiliser plusieurs choix : même information d’effectif, même méthode trop optimiste ou même type de marché. Cherchez les dépendances et les raisons qui pourraient invalider plusieurs sélections à la fois plutôt que de supposer une diversification automatique.'] },
      { heading: 'Comparer le combiné à des paris simples', body: ['Un combiné oblige généralement plusieurs sélections à réussir pour que le ticket soit gagnant. Des paris simples permettent d’observer chaque résultat séparément. Aucun format n’est automatiquement supérieur : le choix dépend du prix, des règles de règlement et de votre limite de risque.', 'Consultez les règles concernant les sélections annulées ou remboursées ; elles peuvent modifier la cote finale. L’analyse du ticket reste informative, pas une instruction de mise. Examinez l’historique et n’interprétez jamais une note élevée comme une garantie de réussite.'] },
    ],
    faqs: [
      { question: 'Ajouter des favoris rend-il un combiné plus sûr ?', answer: 'Non. Chaque sélection ajoute une condition à remplir. La probabilité globale peut diminuer même si tous les choix sont favoris.' },
      { question: 'Peut-on multiplier toutes les probabilités ?', answer: 'Seulement sous une hypothèse d’indépendance. Des sélections liées nécessitent de tenir compte de leur corrélation.' },
      { question: 'Où consulter les combinés ThinkBetAI ?', answer: 'La page Combinés présente les tickets disponibles. Les outils sont en anglais et certaines analyses nécessitent un compte et un abonnement.' },
    ],
  },
  'ai-bet-analyzer': {
    title: 'Analyseur de pari IA : cote et valeur | ThinkBetAI',
    description: 'Examinez un pari avec IA : marché, cote, probabilité implicite, valeur estimée et données manquantes. Découvrez ThinkBetAI, sans conseil financier.',
    h1: 'Analyseur de pari avec IA',
    intro: 'Analyser un pari consiste à vérifier une sélection précise au prix proposé. Le nom d’une équipe ne suffit pas : le marché, la ligne, la cote et la qualité des informations sont essentiels pour comprendre l’estimation.',
    modules: [
      { heading: 'Définir la sélection', body: 'Commencez par le sport, le match, le marché et la cote. Pour un handicap, un total ou une statistique de joueur, notez également la ligne exacte.' },
      { heading: 'Comprendre le prix', body: 'La probabilité implicite brute est le résultat de 1 divisé par la cote décimale. Elle inclut généralement la marge et ne doit pas être confondue avec une probabilité indépendante.' },
      { heading: 'Lire les limites de l’analyse', body: 'Une estimation dépend des données disponibles. Une blessure non confirmée, une petite série statistique ou une cote ancienne peut modifier la conclusion.' },
    ],
    sections: [
      { heading: 'De la cote à la probabilité implicite', body: ['Une cote décimale de 2,00 correspond à une probabilité implicite brute de 50 %. Ce calcul fournit un repère pour le prix, pas une prévision. Pour interpréter un marché entier, il faut également examiner les autres issues et la marge intégrée par le bookmaker.', 'Deux cotes ne sont comparables que si elles concernent exactement la même sélection et les mêmes règles. Un handicap différent, une durée de match différente ou une clause de remboursement change l’événement évalué. Vérifiez ces détails avant de conclure qu’un prix est meilleur.'] },
      { heading: 'Interpréter la valeur estimée sans promettre un gain', body: ['Une analyse de valeur compare une probabilité estimée au prix proposé. Si les hypothèses sont justes, un écart favorable peut indiquer un avantage théorique. Mais la qualité du résultat dépend de l’estimation : des données incomplètes peuvent créer un faux avantage.', 'La valeur attendue décrit une moyenne théorique sur des situations répétées, pas le résultat du prochain pari. Un choix peut perdre même avec un raisonnement cohérent. Il faut donc lire les contre-arguments, vérifier la fraîcheur du prix et accepter qu’une conclusion prudente puisse être de ne rien retenir.'] },
      { heading: 'Ce qu’il faut vérifier dans une explication', body: ['Cherchez une raison concrète à la différence entre modèle et marché. Une répétition des cotes ou des résultats récents n’explique pas à elle seule un avantage. L’analyse doit distinguer les informations observées, les hypothèses et ce qui manque.', 'Consultez les rencontres disponibles pour partir de données réelles, puis examinez les outils d’analyse accessibles à votre compte. Les guides sont en français, mais les outils restent en anglais ; certaines analyses demandent un abonnement. ThinkBetAI ne place pas de paris et ne fournit pas de conseil financier.'] },
    ],
    faqs: [
      { question: 'Quelles informations faut-il pour analyser un pari ?', answer: 'Le sport, le match, le marché, la sélection et la cote. Ajoutez la ligne pour les handicaps, les totaux et les statistiques de joueur.' },
      { question: 'Une valeur positive garantit-elle un gain ?', answer: 'Non. Elle dépend d’une estimation et décrit un avantage théorique, pas le résultat certain d’une rencontre.' },
      { question: 'Pourquoi l’analyse change-t-elle quand la cote bouge ?', answer: 'Le prix modifie la probabilité nécessaire pour atteindre l’équilibre. La même sélection peut donc devenir moins intéressante à une cote plus basse.' },
    ],
  },
};