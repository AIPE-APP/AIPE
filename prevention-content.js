// =========================================================================
// CATALOGUE ÉDITORIAL PRÉVENTION & ÉCO-CITOYENNETÉ (V17)
// 6 pages thématiques complètes · Double lecture 3-6 ans / 6-11 ans · 48 questions de mini-quiz
// =========================================================================

const PREVENTION_THEMES_CATALOG = [
  {
    id: "corps",
    universe: "u-rose",
    icon: "🌸",
    badge: "Thème #1 · EVAR & Protection",
    title: "Mon corps m'appartient",
    sheetThemeName: "Mon corps m'appartient",
    matchKeywords: ["corps", "intimité", "intimite", "consentement", "maillot"],
    tagline: "Intimité, consentement, bons/mauvais secrets et droit de dire non.",
    images: {
      mat: "./assets/prevention/corps-mat.jpg",
      elem: "./assets/prevention/corps-elem.jpg"
    },
    heroLead: "Ton corps est à toi. Il est unique, précieux et mérite d'être respecté. Tu n'as jamais besoin d'être « gentil » si quelque chose te met mal à l'aise.",
    mantra: "Mon corps m'appartient. Je peux dire non. Même si je n'ai pas réussi à dire non, ce n'est jamais ma faute.",
    childByAge: {
      mat: {
        imagePrompt: "👀 Regardez l'image ensemble : vois-tu la jolie bulle protectrice autour de l'enfant ? C'est son espace à lui, son cœur et son bouclier pour dire STOP quand il veut !",
        heading: "🧸 Mes 6 petits trésors à savoir (3-6 ans)",
        tiles: [
          { ico: "🫧", text: "Mon corps est à moi tout seul, de la tête aux pieds." },
          { ico: "✋", text: "Je peux dire NON si je n'ai pas envie d'un bisou, d'un câlin ou de chatouilles." },
          { ico: "👙", text: "Règle du maillot de bain : les parties cachées sous mon maillot sont privées." },
          { ico: "🚫", text: "Personne ne doit regarder, toucher ou photographier mes parties intimes pour jouer." },
          { ico: "🤫", text: "Un secret qui me fait peur ou me gêne doit toujours être raconté à un adulte." },
          { ico: "💛", text: "Même si je n'ai pas réussi à dire non, ce n'est jamais ma faute." }
        ],
        quiz: [
          {
            q: "1. Mamie te demande un bisou, mais aujourd'hui tu n'as pas envie. Tu peux faire quoi ?",
            opts: [
              { ico: "👋", t: "Dire gentiment « Non merci » et faire un grand coucou de la main !", good: true, fb: "🌟 Bravo ! Tu respectes ton corps tout en restant poli." },
              { ico: "😕", t: "Te forcer à faire le bisou même si tu ne te sens pas bien.", good: false, fb: "💛 Tu n'as jamais besoin de te forcer pour faire plaisir !" }
            ]
          },
          {
            q: "2. Quelle partie du corps est strictement privée (la règle du maillot de bain) ?",
            opts: [
              { ico: "👙", t: "Toutes les parties cachées sous mon maillot de bain !", good: true, fb: "🌟 Exactement ! Personne n'a le droit d'y toucher pour jouer." },
              { ico: "👟", t: "Seulement mes chaussures et mes chaussettes.", good: false, fb: "💛 La règle du maillot de bain protège toutes tes parties intimes cachées sous le maillot !" }
            ]
          },
          {
            q: "3. Quelqu'un te dit : « C'est un secret, ne le dis surtout pas à papa et maman » et ça te serre le ventre.",
            opts: [
              { ico: "🗣️", t: "Je casse ce mauvais secret et je le raconte tout de suite à un adulte de confiance.", good: true, fb: "🌟 Super réflexe ! Les mauvais secrets qui font peur doivent toujours être racontés." },
              { ico: "🤐", t: "Je le garde pour moi tout seul.", good: false, fb: "💛 Un bon secret rend joyeux (comme un cadeau). Un secret qui inquiète doit toujours être dit à tes parents !" }
            ]
          },
          {
            q: "4. Un copain te fait des chatouilles et tu n'aimes plus ça. Que fais-tu ?",
            opts: [
              { ico: "✋", t: "Je dis fort « STOP, j'arrête ! » et s'il continue je vais voir un adulte.", good: true, fb: "🌟 Champion ! Ton STOP doit toujours être respecté." },
              { ico: "😶", t: "Je ne dis rien même si ça me gêne.", good: false, fb: "💛 Tu as toujours le droit de dire STOP quand un jeu ne te plaît plus !" }
            ]
          }
        ]
      },
      elem: {
        imagePrompt: "👀 Regarde cette illustration : chacun possède son propre espace personnel de confiance, sa voix pour s'exprimer et son droit absolu au respect.",
        heading: "🎒 Je connais mes droits et mes limites (6-11 ans)",
        tiles: [
          { ico: "🛡️", text: "Le consentement : je décide librement qui peut me toucher et je peux changer d'avis à tout moment." },
          { ico: "✋", text: "Je peux refuser un contact, un jeu ou une photo, même avec quelqu'un que je connais." },
          { ico: "🔒", text: "Les parties intimes ne sont jamais un jeu, ni un défi, ni un secret (en vrai ou sur un écran)." },
          { ico: "🩺", text: "Les soins suivent 3 règles : expliqués, utiles pour la santé, et jamais dans le secret." },
          { ico: "🗣️", text: "Un adulte ne doit jamais demander à un enfant de garder secret un geste qui le met mal à l'aise." },
          { ico: "💛", text: "Si quelqu'un dépasse mes limites, je peux en parler même longtemps après — je ne suis jamais coupable." }
        ],
        quiz: [
          {
            q: "1. Un copain propose un « action ou vérité » qui te met vraiment mal à l'aise et dit « c'est juste pour rire ».",
            opts: [
              { ico: "🛑", t: "Je dis non et je quitte le jeu, même si le groupe insiste.", good: true, fb: "🌟 Exact ! Un vrai jeu respecte les limites de chacun." },
              { ico: "🤐", t: "Je le fais quand même pour ne pas me faire moquer.", good: false, fb: "💛 Tes limites passent toujours avant la pression du groupe !" }
            ]
          },
          {
            q: "2. Tu avais dit oui à un jeu de lutte ou de chatouilles, mais 2 minutes après tu n'as plus envie.",
            opts: [
              { ico: "🔄", t: "J'ai le droit de changer d'avis à tout moment et de dire STOP.", good: true, fb: "🌟 Bravo ! Le consentement peut toujours être retiré immédiatement." },
              { ico: "⏳", t: "Je suis obligé de continuer jusqu'à la fin.", good: false, fb: "💛 Non, on a toujours le droit de changer d'avis !" }
            ]
          },
          {
            q: "3. Si un enfant reste figé sans réussir à dire non face à un geste qui le choque, est-ce sa faute ?",
            opts: [
              { ico: "💛", t: "JAMAIS ! La sidération est une réaction normale du cerveau, l'enfant n'est jamais coupable.", good: true, fb: "🌟 Essentiel à savoir : même sans avoir dit non, on peut toujours en parler et être protégé." },
              { ico: "❓", t: "Oui, un peu, parce qu'il n'a pas crié.", good: false, fb: "💛 Non, ce n'est JAMAIS la faute d'un enfant ! Le cerveau peut se figer sous le choc." }
            ]
          },
          {
            q: "4. Un médecin ou un adulte t'aide pour un soin. Quelle règle doit toujours être respectée ?",
            opts: [
              { ico: "🩺", t: "Le soin est expliqué, utile pour la santé, jamais dans le secret (et un parent est informé).", good: true, fb: "🌟 Parfait ! Ce sont les 3 règles d'or qui distinguent un soin normal d'un geste interdit." },
              { ico: "🤫", t: "L'adulte te demande de ne rien dire à tes parents.", good: false, fb: "💛 Un vrai soin médical n'est JAMAIS un secret !" }
            ]
          }
        ]
      }
    },
    parents: {
      tips: [
        "Respectez concrètement ses petits refus du quotidien (bisou, câlin, chatouilles) : son « non » prend ainsi toute sa valeur.",
        "Utilisez les vrais mots anatomiques (pénis, vulve, fesses, poitrine) dès la maternelle pour protéger l'enfant et faciliter la parole.",
        "Distinguez bonne surprise (joyeuse, date de fin) et mauvais secret (qui inquiète ou isole).",
        "Rappelez régulièrement : « Quoi qu'il arrive, tu peux tout me dire, je ne te gronderai jamais pour avoir parlé. »"
      ],
      goodPhrases: [
        "« Tu as le droit de ne pas faire de bisou si tu n'as pas envie. Tu préfères faire un coucou de la main ? »",
        "« S'il y a un secret qui te fait mal au ventre, tu as mon autorisation spéciale de le casser et de m'en parler. »"
      ],
      protocolTitle: "🚨 Conduite à tenir si un enfant révèle un fait inquiétant (repère pro CIIVISE / 119)",
      protocolSteps: [
        "1. Gardez votre calme, écoutez sans interrompre ni paniquer.",
        "2. Remerciez et déculpabilisez : « Tu as très bien fait de me le dire, je te crois, ce n'est pas ta faute. »",
        "3. Ne menez pas d'interrogatoire ; notez ses mots exacts à part après l'échange.",
        "4. Contactez le 119 (24h/24, gratuit, confidentiel), votre médecin ou la direction d'école."
      ]
    },
    activity: {
      title: "🚦 Le jeu du Feu Vert, Orange, Rouge",
      desc: "5 minutes ensemble pour entraîner l'enfant à écouter ses sensations et poser ses limites sans culpabiliser :",
      steps: [
        "🟢 VERT — Un geste que j'aime bien (câlin avant de dormir, check avec un copain).",
        "🟠 ORANGE — Un geste qui dépend du moment (chatouilles, bisou de bonjour).",
        "🔴 ROUGE — Un geste que je ne veux JAMAIS (sous le maillot de bain, jeu forcé, geste secret)."
      ],
      bonus: "Astuce pro : inventez 5 situations rigolotes, l'enfant lève la couleur correspondante, puis inversez les rôles !"
    },
    books: {
      mat: [
        { title: "Mon corps est un trésor", author: "Florence Dutruc-Rosset (Bayard Jeunesse)", why: "Doux et clair dès 3-4 ans pour découvrir son corps et son droit au respect." },
        { title: "Kiko et la Main", author: "Conseil de l'Europe (livret gratuit officiel)", why: "Référence européenne incontournable pour la règle du maillot de bain sans faire peur." }
      ],
      elem: [
        { title: "Mon corps m'appartient !", author: "Isabelle Filliozat, Margot Fried-Filliozat & Isabelle Maroger (Nathan)", why: "Dès 7 ans : aborde concrètement consentement, intimité, secrets et protection." },
        { title: "C'est mon corps !", author: "Mai Lan Chapiron (La Martinière Jeunesse)", why: "Un album lumineux sur le respect de soi dès 6 ans." }
      ]
    },
    officialLinks: [
      { label: "Conseil de l'Europe — Campagne « Un sur Cinq » (Kiko et la Main)", info: "Livret illustré gratuit + guide parents", url: "https://www.coe.int/fr/web/children/underwear-rule" },
      { label: "119 — Allô Enfance en Danger", info: "Écoute, conseil et protection 24h/24 (gratuit et confidentiel)", url: "https://www.allo119.gouv.fr/" }
    ]
  },
  {
    id: "emotions",
    universe: "u-green",
    icon: "🌈",
    badge: "Thème #2 · Compétences psychosociales",
    title: "Mes émotions",
    sheetThemeName: "Mes émotions",
    matchKeywords: ["émotion", "emotion", "colère", "colere", "météo", "calme", "stress"],
    tagline: "Reconnaître ce que je ressens, comprendre mon corps et retrouver mon calme.",
    images: {
      mat: "./assets/prevention/emotions-mat.jpg",
      elem: "./assets/prevention/emotions-elem.jpg"
    },
    heroLead: "Parfois je suis joyeux, parfois triste, en colère ou inquiet : c'est normal ! Les émotions sont des messagers qui indiquent ce dont j'ai besoin.",
    mantra: "J'ai le droit de ressentir toutes les émotions. Je peux en parler et apprendre à m'apaiser sans faire mal.",
    childByAge: {
      mat: {
        imagePrompt: "👀 Regardez les 4 petits personnages météo autour de l'enfant : montre-moi lequel est joyeux, lequel est triste, lequel souffle pour calmer sa colère et lequel serre son doudou !",
        heading: "🧸 Mes 4 petites météos à connaître (3-6 ans)",
        tiles: [
          { ico: "☀️", text: "La joie : mon cœur est léger, j'ai envie de rire, de sauter et de partager !" },
          { ico: "🌧️", text: "La tristesse : j'ai une boule dans la gorge, j'ai besoin d'un câlin ou d'être consolé." },
          { ico: "💨", text: "La colère : quelque chose me contrarie, je souffle fort et je dis ce qui ne va pas." },
          { ico: "🧸", text: "La peur : je suis inquiet, j'ai besoin d'être rassuré par un adulte ou mon doudou." },
          { ico: "🌸", text: "Astuce magique : je sens la fleur par le nez, je souffle doucement sur la bougie !" },
          { ico: "🛋️", text: "Je peux toujours demander un câlin ou un petit temps calme sans taper." }
        ],
        quiz: [
          {
            q: "1. Un copain a cassé ta belle tour en cubes et la grosse colère monte ! Que fais-tu ?",
            opts: [
              { ico: "💨", t: "Je souffle très fort comme le nuage orange et je dis « Je suis fâché ! »", good: true, fb: "🌟 Super ! Souffler et utiliser les mots évite de faire mal." },
              { ico: "💥", t: "Je le pousse très fort tout de suite.", good: false, fb: "💛 Tu as le droit d'être en colère, mais jamais de taper !" }
            ]
          },
          {
            q: "2. Quand tu as envie de pleurer parce que ton doudou te manque, quelle météo ressens-tu ?",
            opts: [
              { ico: "🌧️", t: "La tristesse — j'ai besoin d'un câlin ou d'en parler.", good: true, fb: "🌟 Bravo ! La tristesse sert à montrer qu'on a besoin de réconfort." },
              { ico: "☀️", t: "La joie qui saute partout.", good: false, fb: "💛 C'est plutôt la tristesse : et pleurer fait du bien pour la laisser sortir !" }
            ]
          },
          {
            q: "3. Quelle astuce magique calme ton corps quand tu es trop énervé ?",
            opts: [
              { ico: "🌸", t: "Sentir une fleur imaginaire par le nez et souffler doucement sur une bougie.", good: true, fb: "🌟 Génial ! 3 respirations fleur-bougie apaisent vite ton cœur." },
              { ico: "📢", t: "Crier le plus fort possible sur tout le monde.", good: false, fb: "💛 Crier fait monter encore plus la colère : souffler doucement marche bien mieux !" }
            ]
          },
          {
            q: "4. Est-ce que les papas, les mamans et les maîtresses ont aussi des émotions ?",
            opts: [
              { ico: "👨‍👩‍👧", t: "Oui ! Tout le monde ressent de la joie, de la peur, de la tristesse et de la colère.", good: true, fb: "🌟 Exact ! Même les grands apprennent à gérer leurs émotions." },
              { ico: "🤖", t: "Non, les adultes n'ont jamais peur ni colère.", good: false, fb: "💛 Si ! Tous les humains, petits et grands, ont des émotions." }
            ]
          }
        ]
      },
      elem: {
        imagePrompt: "👀 Regarde cette boussole intérieure : en primaire, nos émotions deviennent plus nuancées (stress, fierté, vague de tristesse, tourbillon de colère) et on peut apprendre à les apaiser !",
        heading: "🎒 Je comprends mon cerveau et mes réactions (6-11 ans)",
        tiles: [
          { ico: "🧭", text: "Aucune émotion n'est mauvaise : colère, stress ou jalousie signalent toutes un besoin." },
          { ico: "🌦️", text: "Je peux ressentir deux émotions à la fois (ex. excité ET inquiet avant une sortie)." },
          { ico: "💓", text: "Mon corps m'avertit avant l'explosion : cœur rapide, ventre noué, joues chaudes." },
          { ico: "🎮", text: "Je ne choisis pas l'émotion qui arrive, mais je peux choisir comment j'y réagis." },
          { ico: "🟦", text: "Respiration carrée 4-4-4-4 : inspirer 4 s · bloquer 4 s · expirer 4 s · pause 4 s." },
          { ico: "💪", text: "Demander de l'aide quand on est débordé est une vraie force !" }
        ],
        quiz: [
          {
            q: "1. Tu as le ventre noué avant une évaluation ou une récitation. Quelle technique calme vite ton cerveau ?",
            opts: [
              { ico: "🟦", t: "Faire 3 respirations lentes en expirant plus longtemps que j'inspire.", good: true, fb: "🌟 Exact ! L'expiration longue active le frein naturel du stress dans ton corps." },
              { ico: "😣", t: "Bloquer ma respiration et me répéter que je vais rater.", good: false, fb: "💛 Respirer lentement et se parler gentiment aide beaucoup mieux !" }
            ]
          },
          {
            q: "2. Peut-on ressentir deux émotions différentes exactement au même moment ?",
            opts: [
              { ico: "🌦️", t: "Oui ! Par exemple être très content de partir en sortie ET un peu stressé.", good: true, fb: "🌟 Bravo ! Les émotions mélangées sont tout à fait normales." },
              { ico: "1️⃣", t: "Non, on ne peut en ressentir qu'une seule à la fois.", good: false, fb: "💛 On peut tout à fait avoir un « cocktail » d'émotions !" }
            ]
          },
          {
            q: "3. Tu es furieux après une dispute. Sur quoi as-tu vraiment le pouvoir ?",
            opts: [
              { ico: "🎮", t: "Sur ma réaction (prendre une pause, respirer, parler au lieu d'insulter ou taper).", good: true, fb: "🌟 10/10 ! On ne choisit pas la vague qui arrive, mais on apprend à la surfer." },
              { ico: "🚫", t: "M'interdire de ressentir la moindre colère.", good: false, fb: "💛 On ne choisit pas de ressentir la colère, mais on choisit son comportement !" }
            ]
          },
          {
            q: "4. Si tu te sens triste ou inquiet presque tous les matins depuis plusieurs semaines, que faire ?",
            opts: [
              { ico: "💬", t: "En parler à mes parents ou à un adulte de confiance : demander de l'aide est une force.", good: true, fb: "🌟 Parfait ! Partager un poids le rend tout de suite plus léger." },
              { ico: "🤐", t: "Tout garder pour moi pour ne pas embêter mes parents.", good: false, fb: "💛 Tes parents préfèrent toujours savoir quand ça ne va pas pour pouvoir t'aider." }
            ]
          }
        ]
      }
    },
    parents: {
      tips: [
        "Validez l'émotion AVANT de corriger le comportement : un cerveau en tempête ne peut pas entendre une morale.",
        "Posez un cadre ferme : « Tu as le droit d'être en colère, pas de taper ni d'insulter. »",
        "Évitez « Ce n'est rien » ou « Arrête de pleurer » qui coupent le dialogue.",
        "Montrez l'exemple en nommant parfois vos propres émotions simples."
      ],
      goodPhrases: [
        "« Je vois que tu es très en colère. Je suis là. Quand tu seras prêt, on cherchera une solution ensemble. »",
        "« Qu'est-ce qui t'aiderait là : un câlin, souffler ensemble ou 2 minutes tranquille ? »"
      ],
      protocolTitle: "🔎 Signaux d'alerte à surveiller (repère pro)",
      protocolSteps: [
        "Maux de ventre/tête répétés avant l'école, troubles du sommeil durables ou repli soudain méritent un dialogue au calme.",
        "Interlocuteurs de proximité : enseignant, médecin traitant ou psychologue scolaire du secteur (RASED)."
      ]
    },
    activity: {
      title: "☀️ La météo intérieure + Trousse retour au calme",
      desc: "Testez ce rituel du soir de 2 minutes ensemble (touchez une météo ci-dessous !) :",
      interactiveWeather: true,
      steps: [
        "🌸 Maternelle — La fleur & la bougie : inspirer en sentant une fleur, souffler doucement sur la bougie (3 fois).",
        "🟦 Élémentaire — Le carré 4-4-4-4 : inspirer 4 s · bloquer 4 s · expirer 4 s · pause 4 s."
      ],
      bonus: "Astuce pro : créez un petit « coin calme » (coussin, livre, sablier) qui n'est jamais une punition !"
    },
    books: {
      mat: [
        { title: "La couleur des émotions", author: "Anna Llenas (Quatre Fleuves)", why: "Culte dès 3 ans pour associer chaque émotion à une couleur et la ranger." },
        { title: "Grosse colère", author: "Mireille d'Allancé (L'École des loisirs)", why: "Dédramatise la colère qui déborde et montre comment réparer ensemble." }
      ],
      elem: [
        { title: "Aujourd'hui je suis…", author: "Mies van Hout (Minedition)", why: "Enrichit le vocabulaire émotionnel dès 6 ans." },
        { title: "Calme et attentif comme une grenouille", author: "Eline Snel (Les Arènes)", why: "Exercices courts et concrets de respiration et retour au calme." }
      ]
    },
    officialLinks: [
      { label: "Santé publique France — Compétences psychosociales", info: "Repères scientifiques sur le bien-être émotionnel des enfants", url: "https://www.santepubliquefrance.fr/" },
      { label: "Psychologue scolaire (RASED) & Médecin traitant", info: "Interlocuteurs gratuits de proximité en cas d'inquiétude durable", url: "" }
    ]
  },
  {
    id: "respect",
    universe: "u-violet",
    icon: "💜",
    badge: "Thème #3 · Vivre ensemble & pHARe",
    title: "Le respect des autres",
    sheetThemeName: "Le respect des autres",
    matchKeywords: ["respect", "harcèlement", "harcelement", "différence", "difference", "moquerie"],
    tagline: "Différences, empathie, conflits vs harcèlement et pouvoir des témoins.",
    images: {
      mat: "./assets/prevention/respect-mat.jpg",
      elem: "./assets/prevention/respect-elem.jpg"
    },
    heroLead: "Nous n'avons pas tous le même visage, les mêmes goûts ni les mêmes capacités : c'est une richesse ! On peut ne pas être d'accord sans se moquer ni exclure.",
    mantra: "Je respecte les différences. Je refuse les moqueries. Être témoin, ce n'est pas rapporter : c'est protéger.",
    childByAge: {
      mat: {
        imagePrompt: "👀 Regardez cette jolie cour d'école : chaque enfant est différent, et vois-tu celui qui tend la main pour inviter son camarade dans la ronde ?",
        heading: "🧸 J'apprends à bien vivre avec mes copains (3-6 ans)",
        tiles: [
          { ico: "🌟", text: "Chaque enfant est unique : nos lunettes, nos cheveux ou nos jeux préférés sont tous super !" },
          { ico: "🙊", text: "Je ne me moque pas du physique, des habits ni des difficultés d'un autre enfant." },
          { ico: "🤝", text: "Je demande avant de prendre un jouet et j'invite un copain qui joue tout seul." },
          { ico: "🩹", text: "Si je fais de la peine à quelqu'un, j'écoute, je m'excuse et je répare." },
          { ico: "🗣️", text: "J'utilise mes mots plutôt que mes mains quand on n'est pas d'accord." },
          { ico: "🛟", text: "Si quelqu'un m'embête souvent ou me fait mal, je préviens tout de suite un adulte." }
        ],
        quiz: [
          {
            q: "1. Dans la cour, tu vois un enfant tout seul sur un banc qui a l'air triste. Que peux-tu faire ?",
            opts: [
              { ico: "🤗", t: "Aller le voir avec un sourire et lui proposer : « Tu veux jouer avec nous ? »", good: true, fb: "🌟 Quel grand cœur ! Une simple invitation peut illuminer sa journée." },
              { ico: "👀", t: "L'ignorer ou rire de loin avec les autres.", good: false, fb: "💛 Tendre la main à quelqu'un qui est seul, c'est un vrai geste de gentillesse !" }
            ]
          },
          {
            q: "2. Deux enfants veulent le même vélo dans la cour. Quelle est la bonne solution ?",
            opts: [
              { ico: "⏳", t: "Utiliser les mots : « On fait chacun son tour ? » ou demander à un adulte d'aider.", good: true, fb: "🌟 Bravo ! Les mots règlent les disputes sans bobo." },
              { ico: "😠", t: "Tirer très fort le vélo pour l'arracher.", good: false, fb: "💛 Tirer ou pousser risque de faire mal : mieux vaut parler ou partager son tour !" }
            ]
          },
          {
            q: "3. Tu as fait pleurer un copain sans faire exprès (ou par colère). Que peux-tu faire ?",
            opts: [
              { ico: "🩹", t: "Venir voir s'il va bien, dire « Pardon » et l'aider à réparer.", good: true, fb: "🌟 Super ! Savoir réparer et s'excuser, c'est grandir." },
              { ico: "🏃", t: "Partir en courant et faire semblant de rien.", good: false, fb: "💛 Tout le monde peut faire une erreur : revenir s'excuser montre qu'on est respectueux." }
            ]
          },
          {
            q: "4. Un copain porte des lunettes ou aime des jeux différents des tiens.",
            opts: [
              { ico: "🌈", t: "C'est génial ! Nos différences nous rendent uniques et intéressants.", good: true, fb: "🌟 Exactement ! Imagine comme le monde serait ennuyeux si on était tous pareils !" },
              { ico: "😜", t: "On a le droit de se moquer un petit peu.", good: false, fb: "💛 Les moqueries font toujours mal au cœur, même « pour rigoler »." }
            ]
          }
        ]
      },
      elem: {
        imagePrompt: "👀 Regarde ce banc dans la cour élémentaire : venir s'asseoir à côté d'un camarade mis de côté avec un ballon ou un livre change TOUT. C'est ça, le super-pouvoir des témoins !",
        heading: "🎒 Je deviens un super allié du respect (6-11 ans)",
        tiles: [
          { ico: "⚖️", text: "Conflit vs Harcèlement : le harcèlement, c'est quand les moqueries, coups ou exclusions se RÉPÈTENT." },
          { ico: "🚫", text: "Je ne participe pas aux moqueries, je ne relaie aucune rumeur ni photo gênante." },
          { ico: "🦸", text: "Pouvoir des témoins : ne pas rire + s'asseoir à côté de l'enfant isolé stoppe souvent le harcèlement !" },
          { ico: "📣", text: "Prévenir un adulte quand quelqu'un souffre, ce n'est jamais « balancer » : c'est protéger." },
          { ico: "💬", text: "En cas de dispute, j'utilise le Message clair : « Quand tu…, je ressens…, j'ai besoin que… »." },
          { ico: "🤝", text: "Ce n'est jamais à la victime de régler seule une situation de harcèlement." }
        ],
        quiz: [
          {
            q: "1. Quelle est la différence principale entre une dispute ponctuelle et du harcèlement ?",
            opts: [
              { ico: "🔁", t: "Le harcèlement se RÉPÈTE dans le temps contre une même cible qui a du mal à se défendre.", good: true, fb: "🌟 Parfait ! Répétition + intention de blesser + isolement = harcèlement." },
              { ico: "🤷", t: "C'est exactement la même chose.", good: false, fb: "💛 Une dispute ponctuelle blesse déjà, mais le harcèlement se caractérise par la répétition et le déséquilibre." }
            ]
          },
          {
            q: "2. Plusieurs élèves se moquent tous les jours du même camarade. Quel est le meilleur réflexe de témoin ?",
            opts: [
              { ico: "🦸", t: "Ne pas rire, inviter le camarade à venir avec moi et prévenir discrètement un adulte.", good: true, fb: "🌟 Bravo ! C'est exactement comme ça qu'on brise l'isolement sans se mettre en danger." },
              { ico: "🙈", t: "Ne rien dire de peur d'être traité de rapporteur.", good: false, fb: "💛 Prévenir pour protéger quelqu'un qui souffre, ce n'est jamais rapporter !" }
            ]
          },
          {
            q: "3. Quelqu'un envoie une photo moqueuse d'un élève dans un groupe de discussion.",
            opts: [
              { ico: "🛑", t: "Je ne transfère pas, je ne mets aucun emoji qui rit, et je montre le message à mes parents.", good: true, fb: "🌟 Super réflexe contre le cyberharcèlement ! Ne pas relayer, c'est déjà stopper." },
              { ico: "😂", t: "Je mets juste un smiley qui rit pour faire comme les autres.", good: false, fb: "💛 Un simple smiley qui rit amplifie la souffrance de la victime." }
            ]
          },
          {
            q: "4. Quel est le numéro national gratuit et anonyme contre le harcèlement en France ?",
            opts: [
              { ico: "📞", t: "Le 3018 (téléphone et application mobile, 7j/7).", good: true, fb: "🌟 10/10 ! Le 3018 aide les victimes, les témoins et les parents." },
              { ico: "❓", t: "Il n'existe aucun numéro spécial.", good: false, fb: "💛 Retiens bien le 3018 : gratuit, anonyme et disponible 7j/7 !" }
            ]
          }
        ]
      }
    },
    parents: {
      tips: [
        "Parlez régulièrement de la vie sociale (« Avec qui as-tu joué ? Un moment chouette / moins sympa ? »).",
        "En cas de faits répétés : notez dates/faits/captures, ne confrontez jamais seul l'autre enfant/famille et alertez l'enseignant & la direction (pHARe).",
        "Si votre enfant est celui qui exclut : restez ferme sans l'étiqueter et aidez-le à comprendre l'impact et à réparer.",
        "Valorisez l'entraide et le courage moral autant que les bons résultats scolaires."
      ],
      goodPhrases: [
        "« Merci de me l'avoir dit. Tu n'as pas à gérer ça tout seul, on va en parler avec l'école. »",
        "« Aider un camarade mis de côté, ce n'est pas rapporter : c'est être un super allié. »"
      ],
      protocolTitle: "🚨 Dispositif national & école (pHARe + 3018)",
      protocolSteps: [
        "L'école élémentaire déploie le protocole pHARe de prévention et prise en charge du harcèlement.",
        "Le 3018 (gratuit, anonyme, 7j/7 de 9h à 23h) accompagne familles, victimes et témoins."
      ]
    },
    activity: {
      title: "🤝 Le Défi des Différences + Le « Message clair »",
      desc: "Deux rituels ludiques pour développer l'empathie et désamorcer les disputes :",
      steps: [
        "✨ Défi des Différences : chacun cite ① un goût différent des autres, ② une qualité unique, ③ une différence qu'il admire chez quelqu'un d'autre.",
        "💬 Le Message clair : « Quand tu [fait], je me sens [émotion], j'ai besoin que tu [demande]. »"
      ],
      bonus: "Astuce pro : testez le Message clair avec des peluches ou entre frères et sœurs !"
    },
    books: {
      mat: [
        { title: "Martin et la couleur des mains", author: "Till the Cat & Carine Hinder (Hachette)", why: "Dès 3 ans : origines, différences et diversité." },
        { title: "Elmer", author: "David McKee (Kaléidoscope)", why: "Classique tendre sur la fierté d'être unique." }
      ],
      elem: [
        { title: "Tous différents mais tous égaux ?", author: "Jessie Magana & Clémence Lallemand (Fleurus)", why: "Dès 8 ans : sexisme, racisme, handicap et égalité." },
        { title: "Rouge", author: "Jan De Kinder (Didier Jeunesse)", why: "Percutant sur le pouvoir d'un témoin qui dit STOP." }
      ]
    },
    officialLinks: [
      { label: "3018 — Numéro national harcèlement", info: "Gratuit, anonyme, 7j/7 (9h-23h) · Appli 3018", url: "https://e-enfance.org/besoin-daide/" },
      { label: "Programme pHARe — Non au harcèlement", info: "Plateforme officielle de l'Éducation nationale", url: "https://www.education.gouv.fr/non-au-harcelement" }
    ]
  },
  {
    id: "aide",
    universe: "u-cyan",
    icon: "🛟",
    badge: "Thème #4 · Réseau de sécurité",
    title: "Je peux demander de l'aide",
    sheetThemeName: "Je peux demander de l'aide",
    matchKeywords: ["aide", "confiance", "adulte", "119", "secours"],
    tagline: "Identifier ses adultes de confiance et savoir lancer l'alerte sans crainte.",
    images: {
      mat: "./assets/prevention/aide-mat.jpg",
      elem: "./assets/prevention/aide-elem.jpg"
    },
    heroLead: "Un enfant n'a jamais à porter un gros problème tout seul. Autour de toi, il y a toute une équipe d'adultes de confiance prêts à t'écouter !",
    mantra: "Demander de l'aide, c'est malin et courageux. Si le premier adulte ne m'écoute pas, je continue jusqu'à être aidé.",
    childByAge: {
      mat: {
        imagePrompt: "👀 Compte les 5 doigts colorés de la grande main ! Qui sont les adultes gentils autour de l'enfant sur cette image ?",
        heading: "🧸 Mon équipe d'adultes qui me protègent (3-6 ans)",
        tiles: [
          { ico: "🏠", text: "À la maison : maman, papa et les adultes de confiance de ma famille." },
          { ico: "🏫", text: "À l'école : ma maîtresse / mon maître, l'ATSEM, la direction et les animateurs." },
          { ico: "🛑", text: "Si je suis perdu dans un magasin : je reste sur place et je demande à un vendeur ou une maman avec enfants." },
          { ico: "💬", text: "Je peux toujours venir dire quand j'ai mal, peur ou qu'on m'a embêté." }
        ],
        quiz: [
          {
            q: "1. Oh mince, tu as lâché la main de papa ou maman dans un grand magasin ! Que fais-tu ?",
            opts: [
              { ico: "🧍", t: "Je reste sur place et je demande à un vendeur ou une caissière d'appeler mes parents.", good: true, fb: "🌟 Super réflexe ! En restant à l'intérieur près d'un vendeur, on te retrouve très vite." },
              { ico: "🏃", t: "Je sors dehors sur le parking pour chercher tout seul.", good: false, fb: "💛 Ne sors jamais tout seul sur un parking ! Reste sur place et demande à un vendeur." }
            ]
          },
          {
            q: "2. À la cantine ou à la récréation, tu t'es fait mal au genou ou quelqu'un t'embête.",
            opts: [
              { ico: "🙋", t: "Je vais voir tout de suite un animateur ou ma maîtresse.", good: true, fb: "🌟 Bravo ! Les adultes de l'école sont là pour prendre soin de toi." },
              { ico: "😶", t: "Je me cache dans un coin sans rien dire.", good: false, fb: "💛 Ne reste pas seul avec ton chagrin ou ton bobo : viens vite prévenir un adulte !" }
            ]
          },
          {
            q: "3. Qui fait partie de ton équipe d'adultes de confiance ?",
            opts: [
              { ico: "🖐️", t: "Mes parents, ma famille proche, ma maîtresse, les animateurs, mon médecin…", good: true, fb: "🌟 Oui ! Tu as plein d'adultes bienveillants autour de toi." },
              { ico: "👤", t: "N'importe quel inconnu qui m'offre un bonbon dans la rue.", good: false, fb: "💛 On ne suit JAMAIS un inconnu, même s'il est gentil ou propose un bonbon !" }
            ]
          },
          {
            q: "4. Si le premier adulte à qui tu parles est occupé et ne t'a pas bien entendu ?",
            opts: [
              { ico: "🔁", t: "Je réessaie ou je vais voir un autre adulte de confiance.", good: true, fb: "🌟 Génial ! On continue toujours jusqu'à être bien écouté." },
              { ico: "🤐", t: "J'abandonne et je ne dis plus rien à personne.", good: false, fb: "💛 Si c'est important, n'abandonne jamais : va voir un autre adulte de ta main de confiance !" }
            ]
          }
        ]
      },
      elem: {
        imagePrompt: "👀 Regarde ce réseau d'adultes reliés à l'élève : parents, enseignant, grand-parent, médecin, entraîneur… Avoir 5 adultes repères différents est un vrai super-pouvoir !",
        heading: "🎒 Je construis mon réseau de sécurité (6-11 ans)",
        tiles: [
          { ico: "🖐️", text: "Je choisis mes 5 adultes de confiance (maison, école, famille, sport, santé)." },
          { ico: "🧭", text: "Prévenir vs Rapporter : prévenir sert à protéger quelqu'un qui souffre ou est en danger." },
          { ico: "🔁", text: "Si le 1er adulte n'est pas disponible ou ne comprend pas, je passe au suivant !" },
          { ico: "📞", text: "Je connais les numéros gratuits : 119 (enfance en danger), 3018 (harcèlement), 15/112." }
        ],
        quiz: [
          {
            q: "1. Un ami te confie un secret très grave qui te fait peur pour sa sécurité et te fait jurer de ne rien dire.",
            opts: [
              { ico: "🛟", t: "J'en parle quand même à un adulte de confiance pour protéger mon ami.", good: true, fb: "🌟 Exact ! Un secret qui met quelqu'un en danger ne doit JAMAIS être gardé." },
              { ico: "🤐", t: "Je garde le secret coûte que coûte.", good: false, fb: "💛 Être un vrai ami, c'est protéger sa sécurité en alertant un adulte !" }
            ]
          },
          {
            q: "2. Quelle est la différence entre « rapporter » et « prévenir » ?",
            opts: [
              { ico: "🛡️", t: "Prévenir sert à protéger quelqu'un qui souffre ou risque d'être blessé.", good: true, fb: "🌟 Bravo ! Prévenir est un geste responsable et courageux." },
              { ico: "🤷", t: "C'est toujours pareil, il ne faut jamais rien dire aux adultes.", good: false, fb: "💛 Non ! Prévenir un adulte quand il y a un danger ou de la souffrance sauve des situations." }
            ]
          },
          {
            q: "3. Quel numéro gratuit et confidentiel fonctionne 24h/24 pour tout enfant en danger en France ?",
            opts: [
              { ico: "📞", t: "Le 119 (Allô Enfance en Danger).", good: true, fb: "🌟 Parfait ! Gratuit, 24h/24, et n'apparaît pas sur les factures." },
              { ico: "📺", t: "Uniquement les réseaux sociaux.", good: false, fb: "💛 Retiens bien le 119 (enfance en danger), le 3018 (harcèlement) et le 15 / 112 (urgences)." }
            ]
          },
          {
            q: "4. Pourquoi est-ce malin d'avoir 5 adultes de confiance différents (maison, école, famille, sport) ?",
            opts: [
              { ico: "🌐", t: "Parce que si l'un n'est pas disponible ou si j'ai du mal à lui parler, j'en ai toujours d'autres !", good: true, fb: "🌟 10/10 ! Un réseau solide garantit qu'on ne reste jamais seul." },
              { ico: "1️⃣", t: "Un seul adulte suffit toujours.", good: false, fb: "💛 Avoir plusieurs adultes repères (dedans et dehors la maison) est beaucoup plus protecteur." }
            ]
          }
        ]
      }
    },
    parents: {
      tips: [
        "Nommez ensemble des adultes repères hors du foyer (enseignant, grand-parent, tante, animateur).",
        "Répétez : « Même si tu penses avoir fait une bêtise, appelle-moi — ta sécurité passe avant tout. »",
        "Apprenez-lui dès le CP son nom complet, le prénom de ses parents et un numéro de téléphone par cœur."
      ],
      goodPhrases: [
        "« Qui sont les 5 adultes sur qui tu sais que tu peux compter si tu as un souci ? »",
        "« Tu ne me dérangeras jamais si tu as peur ou si tu te sens en danger. »"
      ],
      protocolTitle: "🧭 Repères à Ferrières-en-Brie",
      protocolSteps: [
        "À l'école : enseignant, direction (Maternelle / Élémentaire), référent périscolaire, psychologue scolaire (RASED).",
        "Urgences nationales gratuites : 119 (24h/24), 3018 (harcèlement), 15 / 112 (urgences)."
      ]
    },
    activity: {
      title: "🖐️ La Main des 5 adultes de confiance",
      desc: "Tracez ensemble le contour de la main de votre enfant et affichez-la dans sa chambre :",
      steps: [
        "1. Sur chaque doigt, écrivez ou dessinez 1 adulte de confiance (maison + école + famille).",
        "2. Dans la paume, notez le numéro d'un parent + 119 et 3018 (pour les élémentaires)."
      ],
      bonus: "Astuce pro : mettez-la à jour ensemble à chaque rentrée scolaire !"
    },
    books: {
      mat: [{ title: "Petit Ours Brun est perdu", author: "Danièle Bour (Bayard)", why: "Rassurant dès 3 ans pour les bons réflexes si on se perd." }],
      elem: [{ title: "Max et Lili — Max se fait embêter", author: "Dominique de Saint Mars (Calligram)", why: "Aide à oser demander de l'aide sans honte." }]
    },
    officialLinks: [
      { label: "119 — Allô Enfance en Danger", info: "Gratuit, 24h/24, invisible sur facture", url: "https://www.allo119.gouv.fr/" },
      { label: "3018 — Aide harcèlement & numérique", info: "Gratuit, anonyme et confidentiel", url: "https://e-enfance.org/besoin-daide/" }
    ]
  },
  {
    id: "ecrans",
    universe: "u-orange",
    icon: "📱",
    badge: "Thème #5 · Repères 3-6-9-12",
    title: "Les écrans & le numérique",
    sheetThemeName: "Les écrans & le numérique",
    matchKeywords: ["écran", "ecran", "numérique", "numerique", "internet", "jeu"],
    tagline: "Bons réflexes par âge, temps calme et protection sur les premiers jeux/vidéos.",
    images: {
      mat: "./assets/prevention/ecrans-mat.jpg",
      elem: "./assets/prevention/ecrans-elem.jpg"
    },
    heroLead: "Les écrans peuvent être sympas pour apprendre ou regarder un dessin animé, mais notre cerveau d'enfant a surtout besoin de jouer, bouger, dormir et rêver !",
    mantra: "Les écrans, c'est avec un adulte, à des moments choisis — et si quelque chose me choque, je ferme et j'appelle tout de suite !",
    childByAge: {
      mat: {
        imagePrompt: "👀 Regarde sur l'étagère : la tablette fait la sieste à côté du sablier pendant que les enfants construisent une tour en bois et regardent un livre !",
        heading: "🧸 Prendre soin de mes yeux et de mes rêves (3-6 ans)",
        tiles: [
          { ico: "🌙", text: "Avant l'école et avant de dormir, les écrans font dodo pour reposer mes yeux." },
          { ico: "👨‍👩‍👧", text: "Je regarde toujours un dessin animé choisi avec papa ou maman, pas tout seul." },
          { ico: "⏳", text: "Quand le sablier ou le minuteur sonne, j'éteins l'écran pour passer à un autre jeu !" },
          { ico: "😮", text: "Si une image qui fait peur apparaît, j'appelle tout de suite papa ou maman." }
        ],
        quiz: [
          {
            q: "1. Le minuteur sonne : c'est la fin du dessin animé ! Quelle est la super idée pour la suite ?",
            opts: [
              { ico: "🧱", t: "J'éteins la tablette pour la poser sur son étagère et je passe à un jeu (cubes, dessin, histoire) !", good: true, fb: "🌟 Champion ! Varier les jeux fait super bien grandir ton cerveau." },
              { ico: "😠", t: "Je cache la tablette sous mon lit pour continuer en cachette.", good: false, fb: "💛 Mieux vaut ranger la tablette et choisir ensemble le jeu suivant !" }
            ]
          },
          {
            q: "2. Juste avant de dormir le soir, qu'est-ce qui aide le mieux à faire de beaux rêves ?",
            opts: [
              { ico: "📖", t: "Lire une histoire ou faire un câlin, avec les écrans éteints.", good: true, fb: "🌟 Bravo ! La lumière des écrans empêche le sommeil d'arriver." },
              { ico: "📱", t: "Regarder des vidéos dans son lit dans le noir.", good: false, fb: "💛 Les écrans le soir fatiguent les yeux et retardent l'endormissement !" }
            ]
          },
          {
            q: "3. Une vidéo bizarre ou qui fait peur démarre toute seule sur la tablette.",
            opts: [
              { ico: "🗣️", t: "Je pose la tablette et j'appelle tout de suite papa ou maman.", good: true, fb: "🌟 Super réflexe ! Tes parents sont là pour t'aider et l'enlever." },
              { ico: "😨", t: "Je continue de regarder tout seul même si j'ai peur.", good: false, fb: "💛 Dès qu'une image fait peur, appelle tout de suite un adulte !" }
            ]
          },
          {
            q: "4. Pendant le repas en famille, où doivent être les écrans ?",
            opts: [
              { ico: "🍽️", t: "Éteints et rangés ! On profite du repas pour discuter ensemble.", good: true, fb: "🌟 Exact ! C'est la règle des « 4 pas » : pas d'écran à table." },
              { ico: "📺", t: "Allumés devant mon assiette.", good: false, fb: "💛 Sans écran à table, on savoure mieux son repas et on rigole en famille !" }
            ]
          }
        ]
      },
      elem: {
        imagePrompt: "👀 Regarde cette scène : un ordinateur protégé par un bouclier et un cadenas avec un parent attentif, un sablier pour le temps, et une guitare, un ballon et des BD pour la vraie vie !",
        heading: "🎒 Mes 5 règles d'or du jeune connecté (6-11 ans)",
        tiles: [
          { ico: "🕵️", text: "Je ne donne JAMAIS mon nom, mon école, mon adresse ni une photo de moi en ligne." },
          { ico: "🎮", text: "Un joueur rencontré dans un jeu (Roblox, Minecraft…) reste un inconnu." },
          { ico: "🚨", text: "Image choquante ou message bizarre ? Je ne réponds pas et je montre tout de suite à un adulte." },
          { ico: "🛌", text: "Parking à écrans dans le salon le soir : au moins 1 h sans écran avant de dormir." }
        ],
        quiz: [
          {
            q: "1. Dans un jeu en ligne, un joueur très sympa te demande ton prénom, ton école et de parler sur une autre appli.",
            opts: [
              { ico: "🛡️", t: "Je ne réponds pas, je le bloque et je montre tout de suite le message à mes parents !", good: true, fb: "🌟 Réflexe 10/10 ! On ne donne jamais d'infos privées ni ne change d'appli avec un inconnu." },
              { ico: "💬", t: "Je lui dis juste le nom de ma ville parce qu'il a l'air cool.", good: false, fb: "💛 Derrière un pseudo, on ne sait jamais qui se cache : garde tes infos privées secrètes !" }
            ]
          },
          {
            q: "2. Tu tombes par hasard sur une image ou une vidéo choquante qui te met mal à l'aise.",
            opts: [
              { ico: "🗣️", t: "Je ferme/pose l'écran et j'en parle tout de suite à un adulte sans avoir honte.", good: true, fb: "🌟 Bravo ! En parler permet d'évacuer les images et d'être protégé." },
              { ico: "🤫", t: "Je cache tout de peur d'être puni.", good: false, fb: "💛 Ce n'est pas ta faute si une mauvaise image apparaît : parle-en vite à tes parents !" }
            ]
          },
          {
            q: "3. Un bon mot de passe pour un compte familial ou scolaire doit être :",
            opts: [
              { ico: "🔐", t: "Long, secret (pas ton prénom ni « 123456 ») et connu seulement de toi et tes parents.", good: true, fb: "🌟 Super ! Comme une vraie clé secrète." },
              { ico: "📢", t: "Partagé avec tous les copains de la classe.", good: false, fb: "💛 Un mot de passe ne se partage jamais avec les copains !" }
            ]
          },
          {
            q: "4. Pourquoi laisser les téléphones et tablettes au « parking du salon » la nuit ?",
            opts: [
              { ico: "😴", t: "Pour protéger son sommeil, éviter les notifications la nuit et être en pleine forme à l'école !", good: true, fb: "🌟 Exact ! 1 h sans écran avant de dormir = cerveau reposé." },
              { ico: "🔋", t: "Juste parce qu'il n'y a pas de prise dans la chambre.", good: false, fb: "💛 C'est surtout pour la santé de tes yeux et la qualité de ton sommeil !" }
            ]
          }
        ]
      }
    },
    parents: {
      tips: [
        "Règle des « 4 pas » (Sabine Duflo) : ① Pas d'écran le matin, ② Pas pendant les repas, ③ Pas dans la chambre, ④ Pas avant de dormir.",
        "Accompagnez : jouez ou regardez parfois 10 min avec lui pour nourrir le dialogue.",
        "Activez le contrôle parental (Box, YouTube Kids, désactivation du chat public sur jeux).",
        "Ne punissez jamais un enfant qui vient vous montrer une image choquante : rassurez-le d'abord !"
      ],
      goodPhrases: [
        "« Si tu vois un truc bizarre ou qu'un inconnu t'écrit dans un jeu, montre-moi tout de suite : tu ne seras jamais grondé. »",
        "« On met le minuteur ensemble et on choisit déjà ce qu'on fait juste après ! »"
      ],
      protocolTitle: "🛡️ En cas d'image choquante ou de cyberharcèlement",
      protocolSteps: [
        "Rassurez l'enfant et mettez des mots simples sur ce qu'il a vu.",
        "Conservez une capture d'écran et contactez le 3018 (signalement et suppression rapide)."
      ]
    },
    activity: {
      title: "📜 Notre Charte familiale des écrans",
      desc: "10 minutes en famille pour écrire 4 règles affichées dans le salon (parents compris !) :",
      steps: [
        "1. Repas et 1 h avant le coucher sans écran.",
        "2. Créneaux choisis avec minuteur + activité « après-écran » prévue à l'avance.",
        "3. Parking à téléphones & tablettes dans le salon pour la nuit."
      ],
      bonus: "Astuce pro : prévoir le jeu qui suit l'écran évite 80 % des crises au moment d'éteindre !"
    },
    books: {
      mat: [{ title: "Les écrans, ça suffit !", author: "Sélection 3-6-9-12 & Bayard", why: "Court et positif pour expliquer la pause écran." }],
      elem: [
        { title: "Vinz et Lou sur Internet", author: "Internet Sans Crainte (gratuit)", why: "Vidéos courtes et drôles adorées en primaire." },
        { title: "Apprivoiser les écrans et grandir", author: "Serge Tisseron (Érès)", why: "Référence parents claire et non culpabilisante." }
      ]
    },
    officialLinks: [
      { label: "3-6-9-12.org — Repères écrans par âge", info: "Affiches et conseils pratiques de Serge Tisseron", url: "https://www.3-6-9-12.org/" },
      { label: "jeprotegemonenfant.gouv.fr", info: "Guides pas à pas du contrôle parental", url: "https://jeprotegemonenfant.gouv.fr/" }
    ]
  },
  {
    id: "terre",
    universe: "u-eco",
    icon: "🌱",
    badge: "Thème #6 · Éco-citoyen",
    title: "Prendre soin de notre Terre & de notre ville",
    sheetThemeName: "Éco-citoyen & Nature",
    matchKeywords: ["terre", "éco", "eco", "nature", "déchet", "dechet", "tri", "planète", "planete"],
    tagline: "Des gestes simples à l'école et à Ferrières-en-Brie : tri, nature, eau et ramassages citoyens.",
    images: {
      mat: "./assets/prevention/terre-mat.jpg",
      elem: "./assets/prevention/terre-elem.jpg"
    },
    heroLead: "Prendre soin de la planète commence juste devant chez nous, dans notre cour d'école et dans les parcs de Ferrières-en-Brie ! Chaque petit geste compte.",
    mantra: "La nature est notre maison commune : je ne jette rien par terre, je trie, j'économise l'eau et je protège le vivant !",
    childByAge: {
      mat: {
        imagePrompt: "👀 Regarde ce joli jardin près de l'école : un enfant arrose une jeune pousse avec soin pendant que son copain met son papier dans la poubelle jaune pour garder l'herbe propre pour les coccinelles et les abeilles !",
        heading: "🧸 Mes petits gestes de gardien de la nature (3-6 ans)",
        tiles: [
          { ico: "🗑️", text: "Zéro papier par terre : je mets toujours mes emballages de goûter dans la poubelle !" },
          { ico: "🐝", text: "La nature est la maison des abeilles, papillons, hérissons et oiseaux : je les observe sans les écraser." },
          { ico: "💧", text: "L'eau est précieuse : je ferme le robinet quand je me savonne les mains ou me brosse les dents." },
          { ico: "💡", text: "Quand je sors d'une pièce, j'éteins la lumière pour économiser l'énergie." },
          { ico: "🍎", text: "À la cantine, je goûte un petit bout et je prends juste ce dont j'ai faim pour éviter le gaspillage." },
          { ico: "🌻", text: "À Ferrières-en-Brie, je peux découvrir les plantes et le jardin à la Maison de la Nature !" }
        ],
        quiz: [
          {
            q: "1. Tu viens de finir ton gâteau dans le parc et il n'y a pas de poubelle juste à côté. Que fais-tu du papier ?",
            opts: [
              { ico: "🎒", t: "Je le garde dans ma poche ou mon sac jusqu'à trouver une poubelle !", good: true, fb: "🌟 Super gardien de la ville ! Ainsi aucun animal ne risque de l'avaler." },
              { ico: "🌿", t: "Je le cache sous un buisson pour qu'on ne le voie pas.", good: false, fb: "💛 Un papier caché dans l'herbe pollue quand même la nature : gardons-le jusqu'à la poubelle !" }
            ]
          },
          {
            q: "2. Quand tu te savonnes bien les mains, que fait le robinet ?",
            opts: [
              { ico: "🚰", t: "Il se repose fermé ! Je le rouvre juste pour rincer.", good: true, fb: "🌟 Bravo ! Tu viens d'économiser plusieurs litres d'eau propre !" },
              { ico: "🌊", t: "Je le laisse couler très fort tout le temps.", good: false, fb: "💛 Fermer le robinet pendant qu'on savonne économise plein d'eau pour la planète." }
            ]
          },
          {
            q: "3. Tu vois une coccinelle ou une abeille sur une fleur dans la cour.",
            opts: [
              { ico: "🐞", t: "Je l'observe doucement avec les yeux sans la toucher ni l'écraser.", good: true, fb: "🌟 Magnifique ! Les insectes aident les fleurs et les arbres à grandir." },
              { ico: "👟", t: "J'essaie de l'attraper ou de marcher dessus.", good: false, fb: "💛 Les petites bêtes sont très utiles à la nature : on les admire sans leur faire mal !" }
            ]
          },
          {
            q: "4. À quoi servent les poubelles de couleur dans la cour et à la maison ?",
            opts: [
              { ico: "♻️", t: "À trier les déchets pour les recycler et fabriquer de nouveaux objets !", good: true, fb: "🌟 Exact ! Une bouteille bien triée peut même devenir un pull polaire ou une autre bouteille." },
              { ico: "🎨", t: "Juste pour faire joli dans la rue.", good: false, fb: "💛 Chaque couleur aide à transformer nos déchets en nouvelles matières !" }
            ]
          }
        ]
      },
      elem: {
        imagePrompt: "👀 À Ferrières-en-Brie, des enfants et familles se mobilisent lors des ramassages éco-citoyens, trient dans les poubelles pédagogiques de la cour et apprennent avec le SIETREM et la Maison de la Nature !",
        heading: "🎒 Je deviens un vrai éco-citoyen à Ferrières-en-Brie (6-11 ans)",
        tiles: [
          { ico: "🧤", text: "Ramassages éco-citoyens de Ferrières : avec des gants et une pince (fournis par la mairie), je peux nettoyer ma ville en famille !" },
          { ico: "♻️", text: "Tri sélectif (SIETREM) : emballages & papiers dans le bac jaune, verre en borne, épluchures au compost !" },
          { ico: "🏫", text: "À l'école de la Taffarette : j'utilise les poubelles pédagogiques de la cour et j'évite le gaspillage à la cantine." },
          { ico: "💧", text: "Eau & énergie : je ferme le robinet, j'éteins les écrans/lumières et je privilégie la gourde réutilisable." },
          { ico: "🔁", text: "Réemploi avant de jeter : réparer, donner ou échanger ses jouets (bourses de la Maison de la Nature)." },
          { ico: "🗳️", text: "Conseil Municipal des Enfants (CP-CM2) : à Ferrières, les enfants peuvent même proposer des projets verts pour la ville et la cour !" }
        ],
        quiz: [
          {
            q: "1. Pendant un ramassage éco-citoyen à Ferrières-en-Brie, quelle règle de sécurité est indispensable ?",
            opts: [
              { ico: "🧤", t: "Porter des gants / utiliser une pince et appeler un adulte si je vois du verre cassé ou un objet dangereux.", good: true, fb: "🌟 10/10 ! On protège la nature tout en se protégeant les mains !" },
              { ico: "✋", t: "Tout ramasser à mains nues le plus vite possible.", good: false, fb: "💛 Jamais à mains nues ! Gants + pince + adulte pour tout objet coupant ou inconnu." }
            ]
          },
          {
            q: "2. Dans quel bac (SIETREM) vont une boîte de céréales en carton, une canette et un pot de yaourt vidé ?",
            opts: [
              { ico: "🟡", t: "Dans le bac jaune (tous les emballages et papiers se trient !).", good: true, fb: "🌟 Bravo ! Depuis l'extension des consignes de tri, tous les emballages vont dans le bac jaune." },
              { ico: "🟢", t: "Dans la borne à verre.", good: false, fb: "💛 La borne à verre ne reçoit que les bouteilles et bocaux en verre ; les emballages vont au bac jaune !" }
            ]
          },
          {
            q: "3. Quel est le MEILLEUR déchet pour la planète ?",
            opts: [
              { ico: "🌱", t: "Celui qu'on ne produit pas ! (Ex. gourde + boîte à goûter réutilisable au lieu d'emballages jetables).", good: true, fb: "🌟 Champion de l'écologie ! Réduire à la source est encore mieux que recycler." },
              { ico: "🛍️", t: "Acheter 10 paquets individuels en plastique.", good: false, fb: "💛 Une boîte à goûter et une gourde évitent des centaines d'emballages sur une année scolaire !" }
            ]
          },
          {
            q: "4. Où peut-on participer à des ateliers nature, jardinage et anti-gaspi à Ferrières-en-Brie ?",
            opts: [
              { ico: "🏡", t: "À la Maison de la Nature (allée du Château d'Eau), avec le SIETREM et les actions de la mairie !", good: true, fb: "🌟 Super ! Et les enfants du CP au CM2 peuvent aussi porter des idées au Conseil Municipal des Enfants." },
              { ico: "❓", t: "Il n'y a rien dans notre ville.", good: false, fb: "💛 Ferrières-en-Brie a la chance d'abriter la Maison de la Nature, le CME et des ramassages citoyens !" }
            ]
          }
        ]
      }
    },
    parents: {
      tips: [
        "Privilégiez toujours l'écologie positive (les petites victoires concrètes) plutôt que les discours catastrophistes qui créent de l'éco-anxiété chez les 6-11 ans.",
        "Impliquez votre enfant dans les gestes concrets : préparer ensemble une boîte à goûter zéro déchet, trier les emballages ou composter les épluchures.",
        "Participez en famille aux journées de ramassage éco-citoyen organisées par la mairie de Ferrières-en-Brie (matériel fourni : gants, pinces, sacs, collation conviviale) : les enfants en ressortent très fiers !",
        "Profitez des animations gratuites de la Maison de la Nature (3 allée du Château d'Eau) : ateliers jardinage au naturel, bourses aux jouets, Semaine Européenne de la Réduction des Déchets."
      ],
      goodPhrases: [
        "« Chaque petit geste qu'on fait ensemble à Ferrières compte déjà beaucoup pour les animaux et les arbres d'ici ! »",
        "« On regarde comment on peut réparer ou donner ce jouet avant d'en acheter un neuf ? »"
      ],
      protocolTitle: "🌿 Ce qui existe déjà à Ferrières-en-Brie & à la Taffarette",
      protocolSteps: [
        "Mairie de Ferrières-en-Brie : opérations de ramassage éco-citoyen en famille, Conseil Municipal des Enfants (CP à CM2) impliqué dans les projets verts et la cour d'école.",
        "Maison de la Nature (3 allée du Château d'Eau) & SIETREM : ateliers familiaux, sensibilisation au tri (interventions en CM1 à la Taffarette), compostage partagé (allée des Jardins) et composteurs individuels.",
        "À l'école élémentaire de la Taffarette : poubelles pédagogiques dans la cour, interventions Véolia (cycle de l'eau) et SIETREM (tri sélectif)."
      ]
    },
    activity: {
      title: "🌿 Mission « Balade propre » & Défi 4 gestes à Ferrières",
      desc: "Une activité concrète en famille le week-end (30 minutes dans le quartier ou vers les espaces verts) :",
      steps: [
        "1. Prenez une paire de gants chacun et un petit sac : ramassez ensemble les papiers/plastiques trouvés sur un petit chemin (les adultes s'occupent de tout objet coupant ou mégot).",
        "2. À la maison, triez les emballages dans le bac jaune et comptez combien de déchets ont été sauvés de la nature !",
        "3. Lancez le défi de la semaine : ① Boîte à goûter + gourde à l'école, ② Robinet fermé en se brossant les dents, ③ Lumière éteinte en sortant, ④ 1 jouet/livre donné ou échangé."
      ],
      bonus: "Astuce pro : guettez la prochaine date de ramassage éco-citoyen sur le site de la mairie ou l'agenda AIPE pour y aller avec des copains d'école !"
    },
    books: {
      mat: [
        { title: "Le jardin de Monsieur Ours", author: "Sélection nature 3-6 ans (Bayard / Milan)", why: "Doux et poétique pour s'émerveiller des plantes et des petites bêtes." },
        { title: "Mes petits gestes pour la planète", author: "Collection Kididoc / P'tit Doc (Nathan / Milan)", why: "Très visuel dès 3-4 ans sur l'eau, les poubelles et les animaux." }
      ],
      elem: [
        { title: "Copain de la nature / 100 % écolo", author: "Éditions Milan / Fleurus", why: "Plein de défis positifs et concrets sans faire peur aux 6-11 ans." },
        { title: "Zéro déchet pour les enfants", author: "Ateliers SIETREM & Maison de la Nature", why: "Des idées simples pour le cartable, le goûter et la maison." }
      ]
    },
    officialLinks: [
      { label: "Mairie de Ferrières-en-Brie", info: "Agenda des ramassages éco-citoyens & Conseil Municipal des Enfants", url: "https://www.ferrieres-en-brie.com/" },
      { label: "Maison de la Nature (3 allée du Château d'Eau)", info: "Ateliers familles, jardinage au naturel, SERD & bourses aux jouets", url: "https://www.sietrem.fr/" },
      { label: "SIETREM — Tri & Compostage local", info: "Consignes de tri locales, compostage partagé (allée des Jardins) & composteurs", url: "https://www.sietrem.fr/" }
    ]
  }
];
