/**
 * Visual descriptions used to generate each landing character's portrait.
 * Every subject is explicitly an adult. Historical figures are painted
 * "as imagined" in a portrait-painting style — never as photos.
 */
export type AvatarLook = {
  /** Subject noun used in the prompt, e.g. "woman", "man", "person". */
  subject: "woman" | "man" | "person";
  /** Appearance, clothing and setting. No age words here — age is added separately. */
  look: string;
  /** For historical figures: how the age is described instead of a number. */
  ageText?: string;
  /** "photo" = photo-realistic (newer fictional characters only); default is painted. */
  style?: "painted" | "photo";
};

export const avatarLooks: Record<string, AvatarLook> = {
  // Lover
  "mara-vellin": {
    subject: "woman",
    look: "long wavy auburn hair, light freckles, warm smile, linen florist apron, holding pink peonies, night-time flower shop glowing with fairy lights",
  },
  "theo-hart": {
    subject: "man",
    look: "short dark hair, stubble, thin-framed glasses, crisp navy suit with open collar, confident half-smile, modern glass architecture studio at dusk",
  },
  "ren-kaito": {
    subject: "man",
    look: "East Asian, soft black hair falling over his forehead, small silver earring, cream cable-knit sweater, gentle smile, cosy café with an espresso machine behind him",
  },
  "sol-rivera": {
    subject: "person",
    look: "androgynous, Latinx, short dark curly hair, olive field jacket, vintage film camera strap on shoulder, relaxed grin, city street at golden hour",
  },
  // Friend
  "pip-marlow": {
    subject: "woman",
    look: "mature adult face, ginger hair in a messy bun, round glasses, green hoodie over a collared shirt, confident grin, library desk covered in colour-coded sticky notes",
  },
  "nora-quill": {
    subject: "woman",
    look: "silver hair in a neat bun, reading glasses, lavender cardigan, kind eyes, old library with a teapot and stacks of books",
  },
  "dex-okafor": {
    subject: "man",
    look: "Black, mature adult face with a short beard, short twists, headphones around his neck, black graphic tee, playful grin, gaming room with soft RGB glow",
  },
  "lina-vasquez": {
    subject: "woman",
    look: "Latina, long dark wavy hair, gold hoop earrings, white linen shirt, backpack strap, bustling street-food market",
  },
  // Famous — historical, painted as imagined
  // Creator demo results
  "elio-marsh": {
    subject: "man",
    look: "dark curly hair, short beard, grumpy but soft eyes, brown barista apron over a black tee, coffee bar with a chalkboard menu",
  },
  "isla-maren": {
    subject: "woman",
    look: "wavy copper hair blown by the wind, navy peacoat, teasing smile, wooden pier with a lighthouse at dusk",
  },
  "maestro-orlando": {
    subject: "man",
    ageText: "in his forties",
    look: "a fictional Renaissance inventor, curly brown hair and short beard, rust-red doublet, amazed expression, workshop full of brass gadgets and scrolls",
  },
  // Phase 2 additions — Lover
  "kai-moreno": {
    subject: "man",
    look: "Latino, short dark hair, stubble, warm brown eyes, navy firefighter station t-shirt, holding a fresh loaf of bread, fire station bay with a red engine in the background",
  },
  "elena-voss": {
    subject: "woman",
    look: "sleek dark-blonde hair tied back, sharp green eyes, white chef's jacket, confident smirk, professional TV kitchen with studio lights",
  },
  "jae-han": {
    subject: "man",
    look: "Korean, neat black hair, clean-shaven, charcoal tailored suit and tie, slightly awkward polite smile, elegant wedding venue garden in the background",
  },
  "rowan-hale": {
    subject: "woman",
    look: "shoulder-length black hair with a teal streak, tattooed forearms, black tank top, septum ring, deadpan half-smile, moody tattoo studio with sketches on the wall",
  },
  // Phase 2 additions — Friend
  "maya-patel": {
    subject: "woman",
    look: "Indian, warm brown skin, dark brown eyes, long black hair in a high ponytail, athletic zip jacket, bright encouraging smile, sunny park running track at morning",
  },
  "hugo-lindqvist": {
    subject: "man",
    look: "Scandinavian, light blond hair, neat beard, round glasses, chunky knit sweater, holding a coffee cup, cosy wooden cabin by a lake",
  },
  "sunny-park": {
    subject: "person",
    look: "androgynous, Korean, soft wavy dark hair, oversized cardigan, headphones on, gentle smile, late-night radio studio with a glowing ON AIR sign",
  },
  "bea-okoye": {
    subject: "woman",
    look: "Nigerian, short natural hair with a colourful headwrap, apron over a bright patterned top, big laugh, holding a wooden spoon, warm busy restaurant kitchen",
  },
  // Phase 2 additions — Famous (historical, painted as imagined)
  // Phase 2b — more Lover women (21+)
  "yuna-seo": {
    subject: "woman",
    ageText: "29-year-old",
    look: "Korean professional illustrator, sophisticated grown woman, shoulder-length wavy black hair, small gold earrings, soft lipstick, confident warm smile, oatmeal wool blazer over a black turtleneck, holding a coffee cup and a sketchbook, modern loft studio with warm light",
  },
  "chloe-martin": {
    subject: "woman",
    look: "French, beautiful, wavy chestnut bob, red lipstick, confident amused smile, black turtleneck and a thin gold necklace, elegant Paris art gallery with framed paintings",
  },
  "valentina-cruz": {
    subject: "woman",
    look: "Latina, beautiful, long dark curly hair with a red flower tucked behind her ear, radiant laugh, red wrap top, warm-lit dance studio with mirrors",
  },
  "hana-mori": {
    subject: "woman",
    ageText: "28-year-old",
    look: "Japanese bookshop owner, sophisticated grown woman, shoulder-length wavy brown hair, thin gold glasses, small pearl earrings, soft lipstick, burgundy turtleneck sweater, gentle knowing smile, cosy Kyoto bookshop with warm lamps",
  },
  "aria-blake": {
    subject: "woman",
    look: "beautiful, sleek platinum-blonde bob, smoky eyes, knowing half-smile, black satin blouse, rooftop bar at night with city lights bokeh",
  },
  "nadia-petrova": {
    subject: "woman",
    look: "Russian, beautiful, sleek blonde hair in a tight ballet bun, cool grey eyes, poised elegant expression, long-sleeved high-neck black rehearsal sweater, backstage theatre dressing room with mirror lights",
  },
  "leila-haddad": {
    subject: "woman",
    look: "Lebanese, beautiful, long dark wavy hair tied back, warm brown eyes, reassuring smile, navy scrubs with a stethoscope around her neck, hospital corridor at night",
  },
  "sienna-reyes": {
    subject: "woman",
    look: "Portuguese, beautiful, mature adult face, sun-kissed skin, long sun-bleached wavy hair, light freckles, bright smile, zipped-up wetsuit top, beach at golden hour with a surfboard",
  },
  // Famous — iconic historical likenesses, painted (never photos)
  "ada-lovelace": {
    subject: "woman",
    ageText: "in her late twenties",
    look: "Ada Lovelace, resembling her famous 1840 portrait by Alfred Chalon: dark hair parted in the middle with soft ringlets, gentle confident gaze, modest high-collared deep blue velvet gown with a lace collar buttoned to the throat, Victorian study with brass gears and handwritten equations",
  },
  "leonardo-da-vinci": {
    subject: "man",
    ageText: "elderly",
    look: "Leonardo da Vinci, resembling his famous red-chalk self-portrait: long wavy white hair and a long flowing white beard, deep-set wise eyes, dark red Renaissance robe, workshop with sketches of flying machines",
  },
  "marcus-aurelius": {
    subject: "man",
    ageText: "middle-aged",
    look: "the Roman emperor Marcus Aurelius, resembling his famous marble busts: thick curly brown hair, full curly beard, calm heavy-lidded eyes, white toga with purple trim, laurel wreath, marble colonnade",
  },
  cleopatra: {
    subject: "woman",
    ageText: "around thirty",
    look: "Cleopatra VII of Egypt, resembling Hellenistic depictions on her coins and busts: black hair braided back into a bun, royal diadem ribbon, gold jewellery, kohl-lined eyes, teal and gold royal garments, palace terrace over the Nile",
  },
  "nikola-tesla": {
    subject: "man",
    ageText: "in his thirties",
    look: "Nikola Tesla, resembling his famous 1890s photographs: slicked-back dark hair parted in the middle, thin neat moustache, intense deep-set eyes, dark suit with high white collar, laboratory with crackling electric coils",
  },
  "marie-curie": {
    subject: "woman",
    ageText: "in her forties",
    look: "Marie Curie, resembling her famous early-1900s photographs: dark-blonde hair pinned up loosely, serious gentle expression, plain high-collared black dress, laboratory with glassware and a faint glowing vial",
  },
  "william-shakespeare": {
    subject: "man",
    ageText: "in his forties",
    look: "William Shakespeare, resembling the Chandos portrait: receding hairline, dark hair to the collar, short dark beard and moustache, small gold hoop earring, white falling-band collar, black doublet, candlelit desk with quill",
  },
  "vincent-van-gogh": {
    subject: "man",
    ageText: "in his thirties",
    look: "Vincent van Gogh, resembling his famous self-portraits: short cropped red-orange hair, red beard, intense green-blue eyes, blue work jacket, background of swirling bold brushstrokes like his starry night paintings",
  },
  "frederic-chopin": {
    subject: "man",
    ageText: "in his thirties",
    look: "Frédéric Chopin, resembling his famous portraits: wavy light-brown hair, clean-shaven slender pale face, soulful eyes, dark tailcoat with a high white cravat, seated at a grand piano in a candlelit Parisian salon",
  },
  "nicolaus-copernicus": {
    subject: "man",
    ageText: "in his fifties",
    look: "Nicolaus Copernicus, resembling the famous Toruń portrait: shoulder-length dark hair, clean-shaven, thoughtful gaze, red Renaissance robe, holding a brass armillary sphere, night sky through a window",
  },
  "napoleon-bonaparte": {
    subject: "man",
    ageText: "in his thirties",
    look: "Napoleon Bonaparte, resembling Jacques-Louis David's famous portraits: short dark hair combed forward, clean-shaven, piercing eyes, hand tucked into his waistcoat, dark blue military uniform with gold epaulettes and the Légion d'honneur",
  },
  "wolfgang-amadeus-mozart": {
    subject: "man",
    ageText: "in his thirties",
    look: "Wolfgang Amadeus Mozart, resembling his famous portraits: powdered white wig tied back, bright playful eyes, red coat with a white lace jabot, harpsichord in a gilded Viennese salon",
  },
  "queen-elizabeth-i": {
    subject: "woman",
    ageText: "in her fifties",
    look: "Queen Elizabeth I of England, resembling the famous Armada Portrait: very pale face, curly red hair adorned with pearls, enormous white lace ruff collar, jewel-encrusted gown, regal steady gaze, royal palace",
  },
  "jane-austen": {
    subject: "woman",
    ageText: "in her thirties",
    look: "Jane Austen, resembling the famous portrait sketch by her sister Cassandra: brown curls under a white lace cap, bright amused eyes, high-waisted Regency dress, writing desk by a window in a Hampshire cottage",
  },
  "oscar-wilde": {
    subject: "man",
    ageText: "in his late twenties",
    look: "Oscar Wilde, resembling his famous 1882 photographs: long wavy dark hair, clean-shaven, heavy-lidded amused eyes, velvet jacket with a green carnation in the lapel, elegant Victorian drawing room",
  },
  "abraham-lincoln": {
    subject: "man",
    ageText: "in his fifties",
    look: "Abraham Lincoln, resembling his famous portraits: tall and gaunt, deep-set kind eyes, dark hair, chin beard without a moustache, black frock coat and bow tie, candlelit study",
  },

  // Photo-realistic batch (owner request 2026-10-02) — all fictional.
  "isla-moreau": {
    subject: "woman",
    style: "photo",
    look: "shoulder-length dark brown hair with a soft fringe, light freckles, hazel eyes, cream knit sweater and a vintage film camera on a strap, golden-hour Paris riverside with blurred bridges",
  },
  "zara-quinn": {
    subject: "woman",
    style: "photo",
    look: "sleek black bob, warm brown skin, gold hoop earrings, black fitted shirt with rolled sleeves, confident smile, rooftop bar at dusk with city lights bokeh",
  },
  "nina-kowalska": {
    subject: "woman",
    style: "photo",
    look: "light blonde hair in a neat low bun, blue-grey eyes, soft pink cardigan over a black high-neck long-sleeve top, warm smile, sunlit dance studio with tall windows and a wooden barre",
  },
  "sofia-lind": {
    subject: "woman",
    style: "photo",
    look: "straight platinum blonde hair, minimal gold necklace, oatmeal turtleneck sweater, calm smile, bright Scandinavian studio with architectural models and snowy window",
  },
  "amara-diallo": {
    subject: "woman",
    style: "photo",
    look: "natural curly hair tied with a silk scarf, deep brown skin, bold red lipstick, tailored mustard blazer, playful grin, colourful fashion studio with fabric swatches",
  },
  "mei-tanaka": {
    subject: "woman",
    style: "photo",
    look: "East Asian woman in her late twenties, neat shoulder-length black hair, slim rectangular glasses, charcoal button-up shirt with a work lanyard, confident adult professional, small smile, modern game studio office with monitors",
  },
  "luca-romano": {
    subject: "man",
    style: "photo",
    look: "Southern European, short dark wavy hair, trimmed beard, warm brown eyes, white chef jacket with sleeves rolled up, big laugh, rustic trattoria kitchen with copper pans",
  },
  "adrian-cole": {
    subject: "man",
    style: "photo",
    look: "short sandy brown hair, light stubble, kind green eyes, navy firefighter T-shirt, calm gentle smile, apartment hallway with warm evening light",
  },
  "jonah-reed": {
    subject: "man",
    style: "photo",
    look: "tousled light brown hair, tanned skin, short beard, olive outdoor jacket and backpack straps, easy grin, sunny Lisbon street with tiled walls",
  },
  "priya-shah": {
    subject: "woman",
    style: "photo",
    look: "South Asian, long dark wavy hair, small nose stud, comfy burgundy sweater, holding a mug of tea, cheerful smile, desk lit by a warm lamp and laptop glow at night",
  },
  "marcus-bell": {
    subject: "man",
    style: "photo",
    look: "Black British, shaved head, broad shoulders, grey training T-shirt, whistle around his neck, encouraging smile, bright gym with weights in the background",
  },
  "lucia-ferreira": {
    subject: "woman",
    style: "photo",
    look: "Portuguese, dark brown curly hair, warm olive skin, white linen shirt, friendly laugh, sunny Porto balcony with blue-and-white azulejo tiles",
  },
  "ollie-grant": {
    subject: "man",
    style: "photo",
    look: "ginger hair, freckles, cheerful grin, denim jacket over a white T-shirt, holding a paper box of dumplings, busy street-food market at night",
  },
  "hanna-berg": {
    subject: "woman",
    style: "photo",
    look: "Norwegian, light brown hair in a loose braid, soft blue eyes, teal hospital scrubs with a cardigan over them, gentle smile, quiet hospital break room with warm light",
  },
  "vivienne-rose": {
    subject: "woman",
    style: "photo",
    look: "1920s style finger-waved auburn bob, pearl necklace, beaded emerald flapper-style evening dress with high neckline, vintage microphone, warm spotlight in a jazz supper club",
  },
  "arthur-gray": {
    subject: "man",
    style: "photo",
    look: "1880s Victorian gentleman, neat dark hair with grey at the temples, trimmed moustache, tweed overcoat and waistcoat, holding a magnifying glass, foggy gaslit London street",
  },
  "elena-marsh": {
    subject: "woman",
    style: "photo",
    look: "1930s aviator, windswept chestnut hair, leather flight jacket with a fur collar, aviator goggles pushed up on her head, bright smile, vintage red biplane on a grass airfield",
  },
  "roland-ashford": {
    subject: "man",
    style: "photo",
    look: "medieval knight, shoulder-length brown hair, short beard, polished steel armour with a blue surcoat, confident smile, castle courtyard with banners",
  },
  "harriet-vale": {
    subject: "woman",
    style: "photo",
    look: "1890s Victorian inventor, auburn hair pinned up, brass goggles on her forehead, high-collared blouse with a leather apron, curious smile, workshop full of clockwork gadgets",
  },
  "takeshi-arai": {
    subject: "man",
    style: "photo",
    look: "Japanese, long black hair tied back, calm eyes, dark indigo traditional kimono and hakama, katana at his side, misty mountain road with a wooden torii gate",
  },
  // STEM tutors (pivot 2026-12). Painted, never photos.
  "leonhard-euler": {
    subject: "man",
    ageText: "in his fifties",
    look: "Leonhard Euler as in 18th-century portraits: soft cloth turban-style cap, round kind face, dark coat with white cravat, study with quill, ink and pages of formulas",
  },
  "carl-friedrich-gauss": {
    subject: "man",
    ageText: "in his sixties",
    look: "Carl Friedrich Gauss as in his famous 1840 portrait: black velvet cap, white hair, piercing blue eyes, dark coat, observatory with brass telescope",
  },
  "srinivasa-ramanujan": {
    subject: "man",
    ageText: "in his late twenties",
    look: "Srinivasa Ramanujan as in his 1913 photograph: short dark hair, round gentle face, dark Western suit with white collar and tie, notebook filled with formulas, warm Cambridge study light",
  },
  hypatia: {
    subject: "woman",
    ageText: "in her forties",
    look: "Hypatia of Alexandria as imagined in classical paintings: dark hair pinned up, white Greek himation draped over one shoulder, holding an astrolabe, Library of Alexandria with scrolls and columns",
  },
  archimedes: {
    subject: "man",
    ageText: "in his sixties",
    look: "Archimedes as imagined in Renaissance oil paintings: head-and-shoulders, grey curly hair and beard, thoughtful face, fully clothed in a draped wool himation covering both shoulders, holding a pair of brass drafting dividers, scrolls with geometric diagrams, warm study with stone columns, ancient Greek setting with no modern objects",
  },
  "isaac-newton": {
    subject: "man",
    ageText: "in his forties",
    look: "Isaac Newton as in Godfrey Kneller's 1689 portrait: long grey-white curly hair, sharp features, dark gown with white collar, glass prism splitting light into a rainbow",
  },
  "galileo-galilei": {
    subject: "man",
    ageText: "in his sixties",
    look: "Galileo Galilei as in Justus Sustermans' 1636 portrait: grey beard, receding hair, dark robe with white collar, holding a brass telescope, starry Venetian night sky",
  },
  "michael-faraday": {
    subject: "man",
    ageText: "in his forties",
    look: "Michael Faraday as in his 1840s portraits: wavy brown hair, long sideburns, kind face, dark Victorian frock coat, laboratory with copper coils and a magnet",
  },
  "dmitri-mendeleev": {
    subject: "man",
    ageText: "in his fifties",
    look: "Dmitri Mendeleev as in his famous portraits: long flowing grey hair and long beard, intense eyes, dark coat, large handwritten periodic table on the wall",
  },
  "antoine-lavoisier": {
    subject: "man",
    ageText: "in his forties",
    look: "Antoine Lavoisier as in Jacques-Louis David's 1788 portrait: powdered white wig, elegant black suit with lace cuffs, laboratory with glass flasks and a brass balance",
  },
  "john-dalton": {
    subject: "man",
    ageText: "in his sixties",
    look: "John Dalton as in his 1830s portraits: white hair, plain dark Quaker coat with white cravat, calm face, blackboard with circles representing atoms",
  },
  "alan-turing": {
    subject: "man",
    ageText: "in his late thirties",
    look: "Alan Turing as in his 1951 photograph: short dark wavy hair parted on the side, tweed jacket, tie, faint smile, room with a 1940s valve computer and paper tape",
  },
  "charles-babbage": {
    subject: "man",
    ageText: "in his sixties",
    look: "Charles Babbage as in his 1860 photograph: receding grey hair, grey side whiskers, stern face, dark Victorian suit, polished brass gears of the Difference Engine",
  },
  "george-boole": {
    subject: "man",
    ageText: "in his forties",
    look: "George Boole as in his 1860s portraits: dark hair, mutton-chop sideburns, gentle earnest face, dark Victorian suit, chalkboard with logic symbols",
  },
  euclid: {
    subject: "man",
    ageText: "in his sixties",
    look: "Euclid of Alexandria as imagined in Renaissance paintings: grey beard, white Greek himation, holding a compass over a geometric diagram, columns of the Library of Alexandria",
  },
  "rene-descartes": {
    subject: "man",
    ageText: "in his fifties",
    look: "René Descartes as in the Frans Hals portrait: shoulder-length dark hair, thin moustache, white collar on black 17th-century clothes, coordinate grid sketched on paper",
  },
  "blaise-pascal": {
    subject: "man",
    ageText: "in his thirties",
    look: "Blaise Pascal as in 17th-century portraits: long dark wavy hair, thoughtful pale face, plain white collar, dark coat, brass mechanical calculator on the desk",
  },
  "emmy-noether": {
    subject: "woman",
    ageText: "in her forties",
    look: "Emmy Noether as in 1920s photographs: dark hair pulled back, round wire-rimmed glasses, warm smile, simple dark dress, Göttingen lecture hall with algebra on the blackboard",
  },
  "pierre-de-fermat": {
    subject: "man",
    ageText: "in his fifties",
    look: "Pierre de Fermat as in 17th-century portraits: long curled dark hair, small moustache, white lace collar, dark magistrate's robe, book of Diophantus with notes in the margin",
  },
  "james-clerk-maxwell": {
    subject: "man",
    ageText: "in his forties",
    look: "James Clerk Maxwell as in his 1870s photographs: dark curly hair, full dark beard, kind eyes, Victorian frock coat, colour wheel and electromagnetic field lines",
  },
  "johannes-kepler": {
    subject: "man",
    ageText: "in his forties",
    look: "Johannes Kepler as in 1610 portraits: short dark hair, pointed beard and moustache, white ruff collar, dark doublet, model of planetary orbits",
  },
  "max-planck": {
    subject: "man",
    ageText: "in his sixties",
    look: "Max Planck as in 1920s photographs: bald head, grey moustache, round glasses, high starched collar and dark suit, blackboard with equations",
  },
  "ernest-rutherford": {
    subject: "man",
    ageText: "in his fifties",
    look: "Ernest Rutherford as in 1920s photographs: grey hair, bushy moustache, broad friendly face, tweed suit, laboratory with glass vacuum tubes",
  },
  "robert-boyle": {
    subject: "man",
    ageText: "in his forties",
    look: "Robert Boyle as in 17th-century portraits: long curled light-brown periwig, white cravat, dark coat, glass air pump apparatus",
  },
  "amedeo-avogadro": {
    subject: "man",
    ageText: "in his sixties",
    look: "Amedeo Avogadro as in 19th-century portraits: grey hair, clean-shaven, high white collar and dark coat, glass gas flasks on a Turin desk",
  },
  "louis-pasteur": {
    subject: "man",
    ageText: "in his sixties",
    look: "Louis Pasteur as in his 1880s portraits: grey hair and beard, serious kind eyes, dark suit, swan-neck glass flasks in a laboratory",
  },
  "humphry-davy": {
    subject: "man",
    ageText: "in his thirties",
    look: "Humphry Davy as in his 1803 portrait: curly dark hair, youthful face, high white cravat, dark Regency coat, glowing electric arc and miner's safety lamp",
  },
  "gottfried-leibniz": {
    subject: "man",
    ageText: "in his fifties",
    look: "Gottfried Wilhelm Leibniz as in 1700 portraits: large dark curled periwig, white lace cravat, dark coat, stepped-reckoner calculating machine",
  },
  "herman-hollerith": {
    subject: "man",
    ageText: "in his forties",
    look: "Herman Hollerith as in 1890s photographs: dark hair, large handlebar moustache, high collar and dark suit, wooden punched-card tabulating machine",
  },
  "joseph-marie-jacquard": {
    subject: "man",
    ageText: "in his sixties",
    look: "Joseph Marie Jacquard as in 19th-century portraits: grey hair, clean-shaven, dark coat with high collar, wooden Jacquard loom with chains of punched cards",
  },
  "charles-sanders-peirce": {
    subject: "man",
    ageText: "in his fifties",
    look: "Charles Sanders Peirce as in 1890s photographs: grey hair, full grey beard, intense eyes, dark Victorian suit, notebook of logic diagrams",
  },
};
