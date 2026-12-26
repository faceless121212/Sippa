import type { TutorBio } from "./tutor-bios";

/** Bios for the chemistry and computer-science tutors (see tutor-bios.ts for the rules). */
export const biosB: Record<string, TutorBio> = {
  "ernest-rutherford": {
    born: "30 August 1871",
    died: "19 October 1937",
    birthDate: "1871-08-30",
    deathDate: "1937-10-19",
    birthPlace: "Brightwater, New Zealand",
    knownFor: [
      "Nuclear model of the atom",
      "Alpha and beta radiation",
      "Radioactive half-life",
      "Discovery of the proton",
    ],
    bio: `Ernest Rutherford was a New Zealand-born physicist often called the father of nuclear physics. He grew up near Nelson, studied at Canterbury College in Christchurch and in 1895 won a scholarship to the Cavendish Laboratory in Cambridge, where he worked under J. J. Thomson.

At McGill University in Montreal (1898–1907) he named alpha and beta radiation and, with Frederick Soddy, showed that radioactivity is the spontaneous transformation of one element into another. He introduced the idea of radioactive half-life and received the 1908 Nobel Prize in Chemistry. At the University of Manchester his students Hans Geiger and Ernest Marsden fired alpha particles at thin gold foil in 1909; a few bounced straight back. In 1911 Rutherford explained the result with a new model of the atom: a tiny, dense, positively charged nucleus surrounded by mostly empty space. In 1917 he carried out the first artificial nuclear transmutation, turning nitrogen into oxygen, and identified the proton.

From 1919 he directed the Cavendish Laboratory, where his group split the atom and discovered the neutron. He was made Baron Rutherford of Nelson in 1931. He is buried in Westminster Abbey near Isaac Newton, and element 104, rutherfordium, is named after him.`,
    wikipedia: "https://en.wikipedia.org/wiki/Ernest_Rutherford",
    guides: ["rutherford-gold-foil-experiment", "what-is-radioactivity", "what-is-an-isotope"],
  },
  "marie-curie": {
    born: "7 November 1867",
    died: "4 July 1934",
    birthDate: "1867-11-07",
    deathDate: "1934-07-04",
    birthPlace: "Warsaw, Poland",
    knownFor: ["Radioactivity", "Discovery of polonium and radium", "Nobel Prizes in Physics and Chemistry"],
    bio: `Marie Curie, born Maria Skłodowska in Warsaw, was a Polish-French physicist and chemist and the pioneer of research on radioactivity. Barred from university in Russian-ruled Poland, she moved to Paris in 1891 and earned degrees in physics and mathematics at the Sorbonne. In 1895 she married the physicist Pierre Curie.

Building on Henri Becquerel's discovery of uranium rays in 1896, she showed that the radiation came from the atoms themselves and coined the word "radioactivity". In 1898 she and Pierre discovered two new elements, polonium (named after Poland) and radium. The couple shared the 1903 Nobel Prize in Physics with Becquerel, making her the first woman to win a Nobel Prize. After Pierre was killed in a street accident in 1906, she took over his professorship, becoming the first woman to teach at the University of Paris. In 1911 she won the Nobel Prize in Chemistry for isolating radium, and she remains the only person to have won Nobel Prizes in two different sciences.

During the First World War she organised mobile X-ray units for battlefield hospitals. She died in 1934 of aplastic anaemia, almost certainly caused by long exposure to radiation. Her remains were moved to the Panthéon in Paris in 1995, and element 96, curium, honours her and Pierre.`,
    wikipedia: "https://en.wikipedia.org/wiki/Marie_Curie",
    guides: ["what-is-radioactivity", "what-is-an-isotope", "famous-scientists"],
  },
  "dmitri-mendeleev": {
    born: "8 February 1834",
    died: "2 February 1907",
    birthDate: "1834-02-08",
    deathDate: "1907-02-02",
    birthPlace: "Tobolsk, Russian Empire",
    knownFor: ["Periodic table", "Prediction of undiscovered elements", "Principles of Chemistry"],
    bio: `Dmitri Mendeleev was a Russian chemist best known for creating the periodic table of the elements. Born in Tobolsk in Siberia, he trained as a teacher at the Main Pedagogical Institute in St Petersburg, studied in Heidelberg, and became a professor of chemistry at St Petersburg University.

While writing his textbook Principles of Chemistry, he looked for a way to organise the 63 elements then known. In 1869 he arranged them by atomic weight in rows and columns so that elements with similar properties lined up. His boldest move was to leave gaps for elements nobody had found yet and to predict their properties. He called three of them eka-aluminium, eka-boron and eka-silicon. When gallium (1875), scandium (1879) and germanium (1886) were discovered with almost exactly the predicted properties, the periodic table was widely accepted. He also corrected the atomic weights of several elements whose positions did not fit.

Mendeleev worked on many practical problems, including petroleum, agriculture and the properties of solutions, and from 1893 he directed Russia's Bureau of Weights and Measures. He died in St Petersburg in 1907. Element 101, mendelevium, is named after him, and his table, later reorganised by atomic number, remains the central map of chemistry.`,
    wikipedia: "https://en.wikipedia.org/wiki/Dmitri_Mendeleev",
    guides: ["periodic-trends", "famous-scientists", "how-to-study-chemistry"],
  },
  "antoine-lavoisier": {
    born: "26 August 1743",
    died: "8 May 1794",
    birthDate: "1743-08-26",
    deathDate: "1794-05-08",
    birthPlace: "Paris, France",
    knownFor: [
      "Conservation of mass",
      "Role of oxygen in combustion",
      "Chemical nomenclature",
      "Elements of Chemistry",
    ],
    bio: `Antoine-Laurent Lavoisier was a French chemist often called the father of modern chemistry. Born into a wealthy Paris family, he trained in law but devoted himself to science, funding his laboratory partly through his work for the Ferme générale, the private company that collected taxes for the crown. His wife, Marie-Anne Paulze Lavoisier, was a close collaborator who translated scientific papers and illustrated his experiments.

Lavoisier made chemistry a science of careful measurement. By weighing everything before and after reactions in sealed vessels, he showed that matter is neither created nor destroyed, the law of conservation of mass. He explained combustion and respiration as reactions with oxygen, overturning the old phlogiston theory, and he named oxygen and hydrogen. In 1787 he helped create a systematic naming scheme for chemical compounds, and his 1789 textbook, Traité élémentaire de chimie (Elementary Treatise on Chemistry), listed chemical elements in the modern sense. He also helped develop the metric system.

During the French Revolution his role as a tax farmer made him a target. He was arrested, tried and guillotined in Paris in 1794. The mathematician Joseph-Louis Lagrange is said to have remarked that it took only a moment to cut off that head, and a century might not produce another like it.`,
    wikipedia: "https://en.wikipedia.org/wiki/Antoine_Lavoisier",
    guides: ["how-to-balance-chemical-equations", "what-is-stoichiometry", "famous-scientists"],
  },
  "john-dalton": {
    born: "5 or 6 September 1766",
    died: "27 July 1844",
    deathDate: "1844-07-27",
    birthPlace: "Eaglesfield, Cumberland, England",
    knownFor: [
      "Atomic theory",
      "Law of partial pressures",
      "Colour blindness research",
      "Relative atomic weights",
    ],
    bio: `John Dalton was an English chemist, physicist and meteorologist who introduced the modern atomic theory. Born into a Quaker family of modest means in Cumberland, he was largely self-taught and was running a village school by the age of twelve. In 1793 he moved to Manchester to teach, and he spent the rest of his life there.

Dalton kept daily weather records for over fifty years, and his interest in the atmosphere led him to the law of partial pressures (1801): in a mixture of gases, each gas contributes its own pressure independently. In 1794 he published one of the first scientific descriptions of colour blindness, which he had himself; the condition was long called "Daltonism". His most important work, set out in A New System of Chemical Philosophy (1808), proposed that each element is made of identical, indivisible atoms with a characteristic weight, and that compounds form when atoms combine in simple whole-number ratios. He published the first table of relative atomic weights.

Some details of his theory were later revised, since atoms can be split and isotopes differ in mass, but its core ideas underpin all of chemistry. He received the Royal Society's Royal Medal in 1826. When he died in 1844, tens of thousands of people filed past his coffin in Manchester. The dalton (Da), a unit of atomic mass, is named after him.`,
    wikipedia: "https://en.wikipedia.org/wiki/John_Dalton",
    guides: ["dalton-atomic-theory", "avogadros-number", "famous-scientists"],
  },
  "robert-boyle": {
    born: "25 January 1627",
    died: "31 December 1691",
    birthDate: "1627-01-25",
    deathDate: "1691-12-31",
    birthPlace: "Lismore, County Waterford, Ireland",
    knownFor: ["Boyle's law", "The Sceptical Chymist", "Experimental method", "Royal Society"],
    bio: `Robert Boyle was an Anglo-Irish natural philosopher and one of the founders of modern chemistry. He was born at Lismore Castle in Ireland, the fourteenth child of Richard Boyle, 1st Earl of Cork, and was educated at Eton and on a long tour of continental Europe, where he encountered the work of Galileo.

In Oxford in the late 1650s, Boyle and his assistant Robert Hooke built an improved air pump and used it to study the properties of air and vacuum. From these experiments came Boyle's law (1662): at a constant temperature, the pressure of a fixed amount of gas is inversely proportional to its volume. In The Sceptical Chymist (1661) he attacked the ancient idea that everything is made of four elements and argued that chemistry should rest on careful, repeatable experiments, clearly reported so that others could check them. That insistence on publishing methods and results helped shape the scientific method.

Boyle was a founding member of the Royal Society in 1660. He was also deeply religious and wrote widely on theology; his will endowed the Boyle Lectures, which still run today. He died in London in 1691.`,
    wikipedia: "https://en.wikipedia.org/wiki/Robert_Boyle",
    guides: ["famous-scientists", "how-to-study-chemistry", "physics-formulas"],
  },
  "amedeo-avogadro": {
    born: "9 August 1776",
    died: "9 July 1856",
    birthDate: "1776-08-09",
    deathDate: "1856-07-09",
    birthPlace: "Turin, Kingdom of Sardinia",
    knownFor: [
      "Avogadro's law",
      "Distinction between atoms and molecules",
      "Avogadro constant (named in his honour)",
    ],
    bio: `Amedeo Avogadro was an Italian scientist whose hypothesis about gases became a foundation of modern chemistry. Born in Turin to a family of lawyers, he took a degree in law and practised for several years before turning to mathematics and physics. He later held the chair of mathematical physics at the University of Turin.

In 1811 Avogadro proposed that equal volumes of different gases, at the same temperature and pressure, contain the same number of particles. To make this fit the experimental data, he also argued that many gases, such as hydrogen and oxygen, are made of molecules containing more than one atom. This clear distinction between atoms and molecules explained why gases combine in simple volume ratios and gave a way to work out molecular weights.

His idea was largely ignored for nearly fifty years. Only in 1860, four years after his death, did his fellow Italian Stanislao Cannizzaro champion it at the Karlsruhe Congress, after which chemists finally agreed on consistent atomic and molecular weights. In the early twentieth century Jean Perrin proposed naming the number of particles in a mole after him. Avogadro never measured that number, but the Avogadro constant, exactly 6.02214076 × 10²³ per mole, carries his name.`,
    wikipedia: "https://en.wikipedia.org/wiki/Amedeo_Avogadro",
    guides: ["avogadros-number", "how-to-calculate-molarity", "what-is-stoichiometry"],
  },
  "louis-pasteur": {
    born: "27 December 1822",
    died: "28 September 1895",
    birthDate: "1822-12-27",
    deathDate: "1895-09-28",
    birthPlace: "Dole, France",
    knownFor: [
      "Germ theory of disease",
      "Pasteurisation",
      "Rabies and anthrax vaccines",
      "Molecular chirality",
    ],
    bio: `Louis Pasteur was a French chemist and microbiologist whose work transformed medicine and food safety. The son of a tanner from Dole in eastern France, he studied at the École Normale Supérieure in Paris. His first major discovery, in 1848, was that tartaric acid crystals come in mirror-image forms, an early insight into molecular chirality.

Studying fermentation for the wine and beer industries, Pasteur showed that it is caused by living microorganisms, and that unwanted microbes spoil food and drink. Gentle heating to kill them became known as pasteurisation. In elegant experiments with swan-necked flasks around 1860, he showed that microbes do not arise spontaneously in sterile broth, undermining the old theory of spontaneous generation. These findings supported the germ theory of disease and influenced Joseph Lister's antiseptic surgery.

Pasteur then developed vaccines by weakening disease-causing microbes: first for chicken cholera, then anthrax, demonstrated publicly in 1881. In 1885 he treated a boy, Joseph Meister, who had been bitten by a rabid dog, with an experimental rabies vaccine, and the boy survived. The Pasteur Institute, founded in Paris in 1887, opened the following year and remains a leading research centre. He died near Paris in 1895.`,
    wikipedia: "https://en.wikipedia.org/wiki/Louis_Pasteur",
    guides: ["famous-scientists", "how-to-study-chemistry"],
  },
  "humphry-davy": {
    born: "17 December 1778",
    died: "29 May 1829",
    birthDate: "1778-12-17",
    deathDate: "1829-05-29",
    birthPlace: "Penzance, Cornwall, England",
    knownFor: [
      "Isolating sodium and potassium",
      "Electrolysis",
      "Davy safety lamp",
      "Mentor of Michael Faraday",
    ],
    bio: `Sir Humphry Davy was a Cornish chemist and inventor who discovered more chemical elements than almost anyone of his time. Born in Penzance, he was apprenticed to a surgeon-apothecary before joining the Pneumatic Institution in Bristol, where he studied the effects of nitrous oxide ("laughing gas") and suggested it might be used to relieve pain during surgery.

In 1801 he moved to the Royal Institution in London, where his lectures drew huge, fashionable crowds. Using the newly invented electric battery, he pioneered electrolysis to break compounds apart. In 1807 he isolated potassium and sodium, and in 1808 calcium, barium, strontium and magnesium; he also helped identify boron. In 1810 he showed that chlorine is an element rather than a compound containing oxygen. In 1815, after a series of deadly mine explosions, he invented the Davy safety lamp, which let miners use a flame without igniting methane.

Davy was made a baronet in 1818 and served as President of the Royal Society from 1820. One of his most lasting contributions was hiring a young bookbinder, Michael Faraday, as his laboratory assistant in 1813; Faraday went on to become one of the greatest scientists of the century. Davy died in Geneva in 1829.`,
    wikipedia: "https://en.wikipedia.org/wiki/Humphry_Davy",
    guides: ["famous-scientists", "ionic-vs-covalent-bonds", "periodic-trends"],
  },
  "ada-lovelace": {
    born: "10 December 1815",
    died: "27 November 1852",
    birthDate: "1815-12-10",
    deathDate: "1852-11-27",
    birthPlace: "London, England",
    knownFor: [
      "First published computer program",
      "Notes on the Analytical Engine",
      "Vision of general-purpose computing",
    ],
    bio: `Ada Lovelace was an English mathematician known for her work on Charles Babbage's proposed Analytical Engine. Born Augusta Ada Byron, she was the only legitimate child of the poet Lord Byron and Annabella Milbanke, who separated weeks after her birth. Her mother encouraged a rigorous education in mathematics and science, and Ada later studied with the mathematician Augustus De Morgan. In 1835 she married William King, who became Earl of Lovelace in 1838, making her Countess of Lovelace.

She met Babbage in 1833 and became fascinated by his calculating machines. In 1843 she translated an article on the Analytical Engine by the Italian engineer Luigi Menabrea and added her own notes, which ended up about three times longer than the original. Note G set out, step by step, how the engine could calculate Bernoulli numbers, and it is often described as the first published computer program. Just as important, she saw that such a machine could manipulate any symbols, not only numbers, and might one day compose music, an early vision of general-purpose computing.

Lovelace died of cancer in 1852, aged 36. Her work was rediscovered in the twentieth century. The programming language Ada is named after her, and Ada Lovelace Day celebrates women in science, technology, engineering and mathematics.`,
    wikipedia: "https://en.wikipedia.org/wiki/Ada_Lovelace",
    guides: ["what-is-an-algorithm", "how-to-learn-programming", "famous-scientists"],
  },
  "alan-turing": {
    born: "23 June 1912",
    died: "7 June 1954",
    birthDate: "1912-06-23",
    deathDate: "1954-06-07",
    birthPlace: "Maida Vale, London, England",
    knownFor: ["Turing machine", "Breaking Enigma", "Turing test", "Foundations of computer science"],
    bio: `Alan Turing was an English mathematician and computer scientist, widely regarded as a founder of theoretical computer science and artificial intelligence. He studied mathematics at King's College, Cambridge. In his 1936 paper "On Computable Numbers" he described an abstract device, now called the Turing machine, that captures what it means to compute, and used it to show that some mathematical problems cannot be solved by any mechanical procedure. He completed a PhD at Princeton under Alonzo Church in 1938.

During the Second World War Turing worked at Bletchley Park, Britain's codebreaking centre. He led the team in Hut 8 attacking German naval Enigma and played a central role in designing the Bombe, an electromechanical machine that helped decipher Enigma messages. After the war he designed the ACE computer at the National Physical Laboratory and worked on early computers at the University of Manchester. His 1950 paper "Computing Machinery and Intelligence" proposed the imitation game, now known as the Turing test, and in 1952 he published pioneering work on how patterns form in living things.

In 1952 Turing was prosecuted for homosexual acts, then a crime in Britain, and accepted chemical castration as an alternative to prison. He died in 1954 of cyanide poisoning; an inquest ruled it suicide. In 2009 the British prime minister issued a public apology for his treatment, and in 2013 he received a posthumous royal pardon. The Turing Award, computing's highest honour, bears his name.`,
    wikipedia: "https://en.wikipedia.org/wiki/Alan_Turing",
    guides: ["turing-test", "what-is-an-algorithm", "big-o-notation"],
  },
  "charles-babbage": {
    born: "26 December 1791",
    died: "18 October 1871",
    birthDate: "1791-12-26",
    deathDate: "1871-10-18",
    birthPlace: "London, England",
    knownFor: ["Difference Engine", "Analytical Engine", "Concept of the programmable computer"],
    bio: `Charles Babbage was an English mathematician, inventor and engineer who originated the idea of a programmable computer. Born in London, he studied at Cambridge and later held the Lucasian Chair of Mathematics there from 1828 to 1839, the post once held by Isaac Newton.

Frustrated by errors in hand-calculated mathematical tables, Babbage designed the Difference Engine, a machine to compute and print tables automatically. The British government funded its construction from the 1820s, but the project stalled after disputes with his engineer and rising costs, and it was abandoned. By then Babbage had moved on to a far more ambitious design, the Analytical Engine, begun in the 1830s. It had a "mill" to perform arithmetic and a "store" to hold numbers, read instructions from punched cards borrowed from the Jacquard loom, and could make decisions based on its results. These are the essential parts of a modern computer. Ada Lovelace's notes on the engine described how it could be programmed.

Neither machine was finished in his lifetime. In 1991 the Science Museum in London completed his Difference Engine No. 2 from his original drawings, and it worked as he intended. Babbage also wrote on economics, manufacturing and codebreaking, and helped found the Astronomical Society. He died in London in 1871.`,
    wikipedia: "https://en.wikipedia.org/wiki/Charles_Babbage",
    guides: ["what-is-an-algorithm", "famous-scientists", "famous-mathematicians"],
  },
  "george-boole": {
    born: "2 November 1815",
    died: "8 December 1864",
    birthDate: "1815-11-02",
    deathDate: "1864-12-08",
    birthPlace: "Lincoln, England",
    knownFor: ["Boolean algebra", "The Laws of Thought", "Algebraic logic"],
    bio: `George Boole was an English mathematician and logician whose algebra of logic underlies every digital computer. The son of a Lincoln shoemaker, he had little formal schooling and taught himself mathematics and languages. He began working as a schoolteacher at sixteen and later ran his own school, while publishing mathematical research in his spare time. In 1844 the Royal Society awarded him its Royal Medal for a paper on differential equations.

In The Mathematical Analysis of Logic (1847) and An Investigation of the Laws of Thought (1854), Boole showed that logical reasoning could be expressed in algebra. Statements are treated as variables that are either true or false, combined with operations such as AND, OR and NOT. This system, now called Boolean algebra, turned logic into calculation. In 1849, despite having no university degree, he was appointed the first professor of mathematics at Queen's College, Cork, in Ireland.

Boole died of pneumonia in 1864, aged 49. His work found its greatest application long after his death: in 1937 Claude Shannon showed that Boolean algebra could describe electrical switching circuits, laying the foundation for digital electronics. Every logic gate in a modern processor, and every search that combines terms with AND or OR, uses his ideas.`,
    wikipedia: "https://en.wikipedia.org/wiki/George_Boole",
    guides: ["what-is-an-algorithm", "famous-mathematicians", "how-to-learn-programming"],
  },
  "gottfried-leibniz": {
    born: "1 July 1646",
    died: "14 November 1716",
    birthDate: "1646-07-01",
    deathDate: "1716-11-14",
    birthPlace: "Leipzig, Holy Roman Empire",
    knownFor: [
      "Calculus (independently of Newton)",
      "Modern calculus notation",
      "Binary arithmetic",
      "Philosophy of monads",
    ],
    bio: `Gottfried Wilhelm Leibniz was a German mathematician, philosopher and diplomat, one of the great universal thinkers of the seventeenth century. Born in Leipzig, he earned a doctorate in law at the University of Altdorf in 1667 and spent most of his career in the service of the dukes of Brunswick in Hanover, as a counsellor, librarian and historian.

In the 1670s, during a stay in Paris, Leibniz developed differential and integral calculus independently of Isaac Newton, and he published first, in 1684. His notation, including dx and the integral sign ∫, proved far easier to use than Newton's and is the one used today. A bitter dispute over who deserved credit followed; historians now agree that both men invented calculus independently. Leibniz also built a mechanical calculator, the stepped reckoner, that could multiply and divide, and he studied binary arithmetic, the number system later used by computers.

In philosophy he is known for his theory of monads, the principle of sufficient reason and the claim that we live in the "best of all possible worlds". He helped found the Berlin Academy of Sciences and became its first president in 1700. He died in Hanover in 1716, largely out of favour at court.`,
    wikipedia: "https://en.wikipedia.org/wiki/Gottfried_Wilhelm_Leibniz",
    guides: ["who-invented-calculus", "what-is-calculus", "what-is-an-integral"],
  },
  "herman-hollerith": {
    born: "29 February 1860",
    died: "17 November 1929",
    birthDate: "1860-02-29",
    deathDate: "1929-11-17",
    birthPlace: "Buffalo, New York, USA",
    knownFor: ["Punched-card tabulating machine", "1890 US census", "Company that became IBM"],
    bio: `Herman Hollerith was an American inventor whose punched-card tabulating machine launched the data-processing industry. Born in Buffalo, New York, to German immigrant parents, he graduated from the Columbia School of Mines in 1879 and went to work for the US Census Office on the 1880 census, which took years to tabulate by hand.

Hollerith set out to automate the job. His system recorded each person's details as holes punched in a card. An electrical reader pressed pins against the card; where a pin passed through a hole, it completed a circuit and advanced a counter. He patented the system in 1889, and it was used for the 1890 US census, which was processed far faster than the previous one. Columbia awarded him a doctorate for the work in 1890, and census offices in other countries soon adopted his machines.

In 1896 Hollerith founded the Tabulating Machine Company. In 1911 it merged with other firms to form the Computing-Tabulating-Recording Company, which was renamed International Business Machines (IBM) in 1924. Punched cards remained the main way of feeding data to computers until the 1970s. Hollerith died in Washington, DC, in 1929.`,
    wikipedia: "https://en.wikipedia.org/wiki/Herman_Hollerith",
    guides: ["what-is-statistics", "what-is-an-algorithm", "descriptive-statistics"],
  },
  "joseph-marie-jacquard": {
    born: "7 July 1752",
    died: "7 August 1834",
    birthDate: "1752-07-07",
    deathDate: "1834-08-07",
    birthPlace: "Lyon, France",
    knownFor: ["Jacquard loom", "Punched-card control of machines", "Inspiration for early computers"],
    bio: `Joseph Marie Jacquard was a French weaver and merchant who invented a loom controlled by punched cards, an important step towards programmable machines. He was born in Lyon, the centre of the French silk industry, into a family of weavers, and worked at a variety of trades before turning to the problem of automating pattern weaving.

Weaving complex patterns such as brocade and damask normally needed a skilled weaver and an assistant who lifted individual warp threads by hand. Building on earlier ideas by Basile Bouchon, Jean-Baptiste Falcon and Jacques de Vaucanson, Jacquard developed an attachment, first demonstrated in 1804, that read a chain of punched cards. Each card corresponded to one row of the design; where there was a hole, a hook passed through and lifted a thread. Changing the cards changed the pattern, so a single operator could weave intricate designs quickly and repeatably.

The invention met fierce resistance from silk weavers who feared for their jobs, and some machines were destroyed. Napoleon's government supported it, granting Jacquard a pension and royalties, and thousands of the looms were soon in use across France. The idea of storing instructions on punched cards inspired Charles Babbage's Analytical Engine and Herman Hollerith's tabulating machines. Jacquard died in Oullins, near Lyon, in 1834.`,
    wikipedia: "https://en.wikipedia.org/wiki/Joseph_Marie_Jacquard",
    guides: ["what-is-an-algorithm", "how-to-learn-programming"],
  },
  "charles-sanders-peirce": {
    born: "10 September 1839",
    died: "19 April 1914",
    birthDate: "1839-09-10",
    deathDate: "1914-04-19",
    birthPlace: "Cambridge, Massachusetts, USA",
    knownFor: ["Pragmatism", "Logic of relations and quantifiers", "Semiotics", "Randomised experiments"],
    bio: `Charles Sanders Peirce was an American philosopher, logician, mathematician and scientist, often regarded as one of the most original American thinkers. He was the son of Benjamin Peirce, a Harvard professor of mathematics, and graduated from Harvard himself. For about thirty years he worked as a scientist for the United States Coast and Geodetic Survey, making precise measurements of gravity.

Peirce made major contributions to logic. He developed a logic of relations and, independently of Gottlob Frege, introduced quantifiers, the "for all" and "there exists" of modern logic. In 1886 he noted in a letter that logical operations could be carried out by electrical switching circuits, decades before such circuits were built. He founded pragmatism, the philosophy that the meaning of an idea lies in its practical consequences, later popularised by his friend William James. He also created a theory of signs (semiotics) and described abduction, reasoning to the best explanation. With Joseph Jastrow he ran one of the first randomised, blinded experiments, in 1884.

He lectured at Johns Hopkins University from 1879 to 1884 but never held a permanent academic post. He spent his last years in poverty in Milford, Pennsylvania, where he died in 1914, leaving a vast body of unpublished manuscripts that scholars are still editing.`,
    wikipedia: "https://en.wikipedia.org/wiki/Charles_Sanders_Peirce",
    guides: ["what-is-statistics", "null-hypothesis", "famous-mathematicians"],
  },
};
