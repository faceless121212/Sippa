import type { TutorBio } from "./tutor-bios";

/** Bios for the Math and Physics tutors (first half of the roster). */
export const biosA: Record<string, TutorBio> = {
  "leonhard-euler": {
    born: "15 April 1707",
    died: "18 September 1783",
    birthDate: "1707-04-15",
    deathDate: "1783-09-18",
    birthPlace: "Basel, Switzerland",
    knownFor: ["Euler's identity", "Modern mathematical notation", "Graph theory", "The number e"],
    bio: `Leonhard Euler was a Swiss mathematician, physicist and engineer, and one of the most prolific mathematicians in history. He studied at the University of Basel, where he was taught by Johann Bernoulli, and spent most of his working life at the academies of St Petersburg and Berlin.

Euler made fundamental contributions to calculus, number theory, mechanics, optics and astronomy. He introduced or popularised much of the notation still used today, including f(x) for a function, e for the base of the natural logarithm, i for the square root of −1, π for the ratio of a circle's circumference to its diameter, and Σ for summation. His solution to the Seven Bridges of Königsberg problem in 1736 is regarded as the beginning of graph theory, and the formula e^(iπ) + 1 = 0, known as Euler's identity, links five of the most important constants in mathematics.

He lost the sight of one eye in the 1730s and became almost completely blind in 1766, yet his output increased: with the help of assistants he produced around half of his work after losing his sight. His collected works fill more than 70 volumes. Euler died in St Petersburg in 1783, and his methods and notation remain at the heart of mathematics teaching.`,
    wikipedia: "https://en.wikipedia.org/wiki/Leonhard_Euler",
    guides: ["eulers-identity", "what-is-a-logarithm", "famous-mathematicians"],
  },
  "carl-friedrich-gauss": {
    born: "30 April 1777",
    died: "23 February 1855",
    birthDate: "1777-04-30",
    deathDate: "1855-02-23",
    birthPlace: "Brunswick, Duchy of Brunswick-Wolfenbüttel (now Germany)",
    knownFor: [
      "Number theory",
      "The normal (Gaussian) distribution",
      "Least squares",
      "Gaussian elimination",
    ],
    bio: `Carl Friedrich Gauss was a German mathematician and physicist, often called the "Prince of Mathematicians". Born to a working-class family in Brunswick, he showed exceptional talent early, and the Duke of Brunswick paid for his education at the Collegium Carolinum and the University of Göttingen.

At 19 he proved that a regular 17-sided polygon can be constructed with ruler and compass, and in 1801 he published Disquisitiones Arithmeticae, a book that shaped modern number theory. The same year he predicted where the newly discovered dwarf planet Ceres would reappear, using a method that grew into the method of least squares. His work also underlies the normal distribution, often called the Gaussian distribution, and the systematic row-reduction method now known as Gaussian elimination.

Gauss spent most of his career as director of the Göttingen Observatory. He contributed to geodesy, surveying the Kingdom of Hanover, and with Wilhelm Weber built an early electromagnetic telegraph and studied Earth's magnetic field; the unit of magnetic flux density in the CGS system, the gauss, is named after him. He published only work he considered complete, so some of his discoveries, including ideas about non-Euclidean geometry, appeared only after his death in 1855.`,
    wikipedia: "https://en.wikipedia.org/wiki/Carl_Friedrich_Gauss",
    guides: ["how-to-solve-systems-of-equations", "descriptive-statistics", "famous-mathematicians"],
  },
  "srinivasa-ramanujan": {
    born: "22 December 1887",
    died: "26 April 1920",
    birthDate: "1887-12-22",
    deathDate: "1920-04-26",
    birthPlace: "Erode, Madras Presidency, British India",
    knownFor: ["Infinite series for π", "Partition theory", "Mock theta functions", "The number 1729"],
    bio: `Srinivasa Ramanujan was an Indian mathematician who, with almost no formal training in pure mathematics, produced thousands of remarkable results. He grew up in Kumbakonam in southern India and largely taught himself from a book of formulas, filling notebooks with his own discoveries while working as a clerk in Madras.

In 1913 he wrote to the Cambridge mathematician G. H. Hardy, enclosing pages of theorems. Hardy recognised his genius and arranged for him to come to Trinity College, Cambridge, in 1914. Over the next five years Ramanujan published important work on infinite series, continued fractions, the partition function (the number of ways to write a number as a sum of positive integers) and highly composite numbers. Some of his series for π converge so quickly that they are used in modern computer calculations. In 1918 he was elected a Fellow of the Royal Society, one of the youngest in its history at the time.

His health declined in England, and he returned to India in 1919, dying the following year at the age of 32. His notebooks, including a "lost notebook" rediscovered in 1976, are still being studied. The anecdote of the taxicab number 1729, the smallest number expressible as the sum of two cubes in two different ways, comes from one of Hardy's hospital visits.`,
    wikipedia: "https://en.wikipedia.org/wiki/Srinivasa_Ramanujan",
    guides: ["famous-mathematicians", "what-is-a-prime-number"],
  },
  hypatia: {
    born: "c. 350–370",
    died: "March 415",
    birthPlace: "Alexandria, Roman Egypt",
    knownFor: [
      "Neoplatonist philosophy",
      "Teaching mathematics and astronomy",
      "Commentaries on Diophantus and Apollonius",
    ],
    bio: `Hypatia was a philosopher, astronomer and mathematician who lived in Alexandria, then part of the Eastern Roman Empire. She was the daughter of the mathematician Theon of Alexandria and became the head of a Neoplatonist school in the city, where she taught philosophy, mathematics and astronomy to students who travelled to hear her.

None of her own writings survives with certainty, but ancient sources say she wrote commentaries on major mathematical works, including the Arithmetica of Diophantus and the Conics of Apollonius, and helped her father prepare editions of Ptolemy's Almagest and possibly Euclid's Elements. Letters from her student Synesius of Cyrene describe her teaching and mention scientific instruments such as an astrolabe and a hydrometer.

Hypatia was a respected public figure who advised the civic leaders of Alexandria. In March 415 she was murdered by a Christian mob amid a political conflict between the city's prefect, Orestes, and its bishop, Cyril. Her death made her a symbol in later centuries, and she is often remembered as the first woman mathematician whose life is reasonably well recorded, though many popular details about her are uncertain or legendary.`,
    wikipedia: "https://en.wikipedia.org/wiki/Hypatia",
    guides: ["famous-mathematicians", "famous-scientists"],
  },
  archimedes: {
    born: "c. 287 BC",
    died: "c. 212 BC",
    birthPlace: "Syracuse, Sicily",
    knownFor: [
      "Archimedes' principle",
      "The law of the lever",
      "Estimating π",
      "Area and volume of curved shapes",
    ],
    bio: `Archimedes of Syracuse was a Greek mathematician, physicist, engineer and inventor, widely regarded as the greatest mathematician of antiquity. He lived in the Greek city of Syracuse on Sicily and is thought to have corresponded with scholars in Alexandria.

In mathematics he used the method of exhaustion, an early form of the ideas behind integral calculus, to find the areas and volumes of curved shapes. He showed that the volume of a sphere is two-thirds that of the cylinder enclosing it, a result he reportedly asked to have marked on his tomb, and he bounded π between 3 10/71 and 3 1/7. In physics he described the law of the lever and the principle of buoyancy now named after him: an object in a fluid is pushed up by a force equal to the weight of the fluid it displaces. According to tradition, he realised this in his bath and ran through the streets shouting "Eureka!"

Archimedes is also credited with machines such as the Archimedes screw for raising water and, according to ancient accounts, war machines that defended Syracuse against the Roman siege. He was killed by a Roman soldier when the city fell around 212 BC. Several of his works survive, including a text recovered from a medieval palimpsest in the 20th century.`,
    wikipedia: "https://en.wikipedia.org/wiki/Archimedes",
    guides: ["archimedes-principle", "what-is-an-integral", "famous-mathematicians"],
  },
  euclid: {
    born: "Unknown (fl. c. 300 BC)",
    died: "Unknown",
    birthPlace: "Unknown (worked in Alexandria)",
    knownFor: [
      "The Elements",
      "Euclidean geometry",
      "Proof that there are infinitely many primes",
      "The Euclidean algorithm",
    ],
    bio: `Euclid was a Greek mathematician who worked in Alexandria around 300 BC, probably during the reign of Ptolemy I. Almost nothing is known about his life: the few biographical details come from writers who lived centuries later, and even his birthplace is unknown.

His fame rests on the Elements, a treatise in thirteen books that collected and organised the mathematics known in his time. Starting from a small set of definitions, axioms and postulates, it builds up plane geometry, the theory of proportion, number theory and solid geometry through careful step-by-step proofs. It contains the proof that there are infinitely many prime numbers and the procedure for finding the greatest common divisor of two numbers now called the Euclidean algorithm. Euclid also wrote on optics, conic sections and other topics, though some of these works are lost.

The Elements became one of the most influential books ever written. It was copied, translated into Arabic and Latin, and used as the standard geometry textbook for more than two thousand years. Its axiomatic method, proving everything from stated assumptions, set the model for mathematical reasoning, and "Euclidean geometry" remains the name for the geometry of flat space taught in schools.`,
    wikipedia: "https://en.wikipedia.org/wiki/Euclid",
    guides: ["what-is-a-prime-number", "famous-mathematicians"],
  },
  "rene-descartes": {
    born: "31 March 1596",
    died: "11 February 1650",
    birthDate: "1596-03-31",
    deathDate: "1650-02-11",
    birthPlace: "La Haye en Touraine, France",
    knownFor: [
      "Cartesian coordinates",
      "Analytic geometry",
      '"I think, therefore I am"',
      "Exponent notation",
    ],
    bio: `René Descartes was a French philosopher, mathematician and scientist, often called the father of modern philosophy. He was educated at the Jesuit college of La Flèche and studied law at the University of Poitiers, then served for a time as a soldier before settling in the Dutch Republic, where he lived for most of his working life.

In 1637 he published the Discourse on the Method, with an appendix called La Géométrie. In it he joined algebra and geometry by describing points with numbers measured from fixed reference lines, the idea behind the Cartesian coordinate system named after him. This made it possible to describe curves with equations and solve geometric problems by algebra, a step that prepared the ground for calculus. He also popularised writing powers as superscripts, as in x², and the convention of using letters near the end of the alphabet for unknowns.

His philosophical works, including the Meditations on First Philosophy (1641), begin from systematic doubt and arrive at the statement "I think, therefore I am" ("cogito, ergo sum"). Descartes also wrote on optics, physiology and the laws of motion. In 1649 he moved to Stockholm at the invitation of Queen Christina of Sweden and died there of pneumonia the following year.`,
    wikipedia: "https://en.wikipedia.org/wiki/Ren%C3%A9_Descartes",
    guides: ["how-to-solve-systems-of-equations", "what-is-a-vector", "famous-mathematicians"],
  },
  "blaise-pascal": {
    born: "19 June 1623",
    died: "19 August 1662",
    birthDate: "1623-06-19",
    deathDate: "1662-08-19",
    birthPlace: "Clermont-Ferrand, France",
    knownFor: [
      "Pascal's triangle",
      "Probability theory",
      "The Pascaline calculator",
      "Pascal's law of pressure",
    ],
    bio: `Blaise Pascal was a French mathematician, physicist, inventor and religious writer. He was educated at home by his father, Étienne Pascal, and showed exceptional ability early: as a teenager he wrote an essay on conic sections that contained the result now known as Pascal's theorem.

Between 1642 and 1644 he built a mechanical calculator, later called the Pascaline, to help his father with tax calculations; it was one of the first calculating machines and several examples survive. In physics, Pascal carried out experiments on air pressure and the vacuum, including the 1648 experiment on the Puy de Dôme, in which a barometer was carried up a mountain to show that air pressure falls with altitude. Pascal's law states that pressure applied to a confined fluid is transmitted equally in all directions, and the SI unit of pressure, the pascal, is named after him.

In 1654 his correspondence with Pierre de Fermat about a gambling problem laid the foundations of probability theory. In the same period he wrote a treatise on the arithmetical triangle, now called Pascal's triangle, although the triangle was known much earlier in China, India and Persia. After a religious experience in 1654 he turned largely to theology, writing the Provincial Letters and the notes published after his death as the Pensées.`,
    wikipedia: "https://en.wikipedia.org/wiki/Blaise_Pascal",
    guides: ["pascals-triangle", "what-is-statistics", "famous-mathematicians"],
  },
  "emmy-noether": {
    born: "23 March 1882",
    died: "14 April 1935",
    birthDate: "1882-03-23",
    deathDate: "1935-04-14",
    birthPlace: "Erlangen, Bavaria, Germany",
    knownFor: ["Noether's theorem", "Abstract algebra", "Ring theory", "Conservation laws and symmetry"],
    bio: `Emmy Noether was a German mathematician who transformed abstract algebra and discovered one of the most important results in theoretical physics. The daughter of the mathematician Max Noether, she studied at the University of Erlangen at a time when women were only allowed to attend lectures with permission, and received her doctorate in 1907.

In 1915 David Hilbert and Felix Klein invited her to the University of Göttingen. Faculty opposition to a woman teaching meant that for several years her lectures were advertised under Hilbert's name, and she was not given a paid post until 1923. There she proved what is now called Noether's theorem (published 1918): every continuous symmetry of a physical system corresponds to a conserved quantity. Symmetry in time gives conservation of energy, and symmetry in space gives conservation of momentum, a connection that underpins modern physics.

From the 1920s she developed the abstract, axiomatic approach to algebra, with foundational work on rings, ideals and modules; her students and followers became known as the "Noether boys". After the Nazi government dismissed Jewish academics in 1933, she emigrated to the United States and taught at Bryn Mawr College and the Institute for Advanced Study in Princeton. She died in 1935 after surgery, and Albert Einstein described her as a creative mathematical genius.`,
    wikipedia: "https://en.wikipedia.org/wiki/Emmy_Noether",
    guides: ["what-is-energy", "what-is-momentum", "famous-mathematicians"],
  },
  "pierre-de-fermat": {
    born: "1607 (exact date uncertain)",
    died: "12 January 1665",
    deathDate: "1665-01-12",
    birthPlace: "Beaumont-de-Lomagne, France",
    knownFor: [
      "Fermat's Last Theorem",
      "Fermat's little theorem",
      "Probability theory",
      "Early methods of calculus",
    ],
    bio: `Pierre de Fermat was a French lawyer and mathematician. He worked as a councillor at the parliament of Toulouse and pursued mathematics in his spare time, sharing his results mainly through letters to other scholars rather than publishing them.

Fermat made major contributions to number theory. Fermat's little theorem states that if p is a prime and a is not divisible by p, then a^(p−1) − 1 is divisible by p; it is now used in primality testing and cryptography. He also developed a method for finding maxima, minima and tangents to curves that anticipated differential calculus, worked independently of Descartes on analytic geometry, and, through his 1654 correspondence with Blaise Pascal, helped found probability theory. In optics, Fermat's principle says that light travels between two points along the path that takes the least time.

He is most famous for a note written in the margin of his copy of Diophantus's Arithmetica, claiming that the equation xⁿ + yⁿ = zⁿ has no positive whole-number solutions for n greater than 2, and that he had a proof too large to fit in the margin. This statement, Fermat's Last Theorem, resisted mathematicians for over 350 years until Andrew Wiles proved it in 1994. Fermat died in Castres in 1665.`,
    wikipedia: "https://en.wikipedia.org/wiki/Pierre_de_Fermat",
    guides: ["what-is-a-prime-number", "what-is-a-derivative", "famous-mathematicians"],
  },
  "isaac-newton": {
    born: "25 December 1642 (O.S.)",
    died: "20 March 1726/27 (O.S.)",
    birthDate: "1643-01-04",
    deathDate: "1727-03-31",
    birthPlace: "Woolsthorpe, Lincolnshire, England",
    knownFor: ["Laws of motion", "Universal gravitation", "Calculus", "Optics and the reflecting telescope"],
    bio: `Isaac Newton was an English mathematician, physicist and astronomer, and one of the most influential scientists in history. He was born in Woolsthorpe, Lincolnshire, and studied at Trinity College, Cambridge. While the university was closed by plague in 1665–1666, he worked at home on the ideas that led to calculus, his theory of colour and the beginnings of his theory of gravitation.

In 1687 he published Philosophiæ Naturalis Principia Mathematica, which set out his three laws of motion and the law of universal gravitation. It showed that the same force that makes an apple fall keeps the Moon and planets in their orbits, explaining Kepler's laws of planetary motion. In optics, he showed that white light is a mixture of colours and built the first practical reflecting telescope. He developed calculus, which he called the method of fluxions, independently of Gottfried Leibniz, which led to a bitter dispute over priority.

Newton was Lucasian Professor of Mathematics at Cambridge, later Warden and then Master of the Royal Mint, and President of the Royal Society from 1703. He was knighted in 1705. He also wrote extensively on alchemy and theology. He died in 1727 and was buried in Westminster Abbey.`,
    wikipedia: "https://en.wikipedia.org/wiki/Isaac_Newton",
    guides: ["who-invented-calculus", "free-body-diagrams", "famous-physicists"],
  },
  "galileo-galilei": {
    born: "15 February 1564",
    died: "8 January 1642",
    birthDate: "1564-02-15",
    deathDate: "1642-01-08",
    birthPlace: "Pisa, Duchy of Florence (now Italy)",
    knownFor: ["Telescopic astronomy", "Moons of Jupiter", "Laws of falling bodies", "Projectile motion"],
    bio: `Galileo Galilei was an Italian astronomer, physicist and engineer, often called the father of modern science for his use of experiments and mathematics to study nature. He studied at the University of Pisa and later taught mathematics at Pisa and at the University of Padua.

In mechanics, Galileo showed that falling objects accelerate uniformly and, ignoring air resistance, fall at the same rate regardless of weight; the story that he dropped balls from the Leaning Tower of Pisa is probably legend, but he tested his ideas by rolling balls down inclined planes. He showed that a projectile follows a parabolic path, studied the pendulum and developed an early form of the principle of inertia.

From 1609 he built improved telescopes and turned them to the sky. He discovered the four largest moons of Jupiter, the phases of Venus, mountains on the Moon and countless stars in the Milky Way, and he observed sunspots. These findings supported the Copernican idea that Earth orbits the Sun, which brought him into conflict with the Catholic Church. In 1633 the Roman Inquisition found him "vehemently suspect of heresy", forced him to recant and placed him under house arrest at Arcetri near Florence, where he wrote Two New Sciences and died in 1642.`,
    wikipedia: "https://en.wikipedia.org/wiki/Galileo_Galilei",
    guides: ["projectile-motion", "simple-harmonic-motion", "famous-physicists"],
  },
  "michael-faraday": {
    born: "22 September 1791",
    died: "25 August 1867",
    birthDate: "1791-09-22",
    deathDate: "1867-08-25",
    birthPlace: "Newington Butts, Surrey, England",
    knownFor: [
      "Electromagnetic induction",
      "The electric motor and dynamo",
      "Laws of electrolysis",
      "Field lines",
    ],
    bio: `Michael Faraday was an English scientist whose discoveries in electricity and magnetism laid the foundation for the electrical age. Born into a poor family in south London, he had little formal schooling and educated himself while working as a bookbinder's apprentice. After attending lectures by Humphry Davy, he sent Davy his notes and in 1813 became his assistant at the Royal Institution in London.

In 1821 Faraday built a device that produced continuous rotation from electricity and magnetism, an early electric motor. In 1831 he discovered electromagnetic induction: a changing magnetic field produces an electric current. This principle is behind electric generators and transformers. He also formulated the laws of electrolysis, introducing terms such as electrode, anode, cathode and ion, discovered benzene, and showed that a magnetic field can rotate the plane of polarised light. His idea of lines of force filling space inspired James Clerk Maxwell's field theory.

Faraday became the first Fullerian Professor of Chemistry at the Royal Institution and began its Christmas Lectures for young people, which continue today. Despite his limited mathematics, he is regarded as one of the greatest experimental scientists. The farad, the unit of capacitance, is named after him. He declined a knighthood and died at Hampton Court in 1867.`,
    wikipedia: "https://en.wikipedia.org/wiki/Michael_Faraday",
    guides: ["physics-formulas", "famous-physicists", "famous-scientists"],
  },
  "nikola-tesla": {
    born: "10 July 1856",
    died: "7 January 1943",
    birthDate: "1856-07-10",
    deathDate: "1943-01-07",
    birthPlace: "Smiljan, Austrian Empire (now Croatia)",
    knownFor: [
      "Alternating current (AC) systems",
      "The induction motor",
      "The Tesla coil",
      "Wireless power experiments",
    ],
    bio: `Nikola Tesla was a Serbian-American inventor and electrical engineer. Born in Smiljan in the Austrian Empire, in present-day Croatia, he studied engineering at the polytechnic in Graz and worked for telephone and electrical companies in Budapest and Paris before emigrating to the United States in 1884, where he briefly worked for Thomas Edison's company.

Tesla's most important contribution was the development of alternating current (AC) electrical systems. He invented an induction motor driven by a rotating magnetic field and patented a polyphase AC system for generating, transmitting and using electricity. George Westinghouse bought the rights to his patents, and AC power won the "war of the currents" against Edison's direct current, becoming the standard for electricity grids worldwide. AC was used to light the 1893 World's Columbian Exposition in Chicago and in the hydroelectric plant at Niagara Falls.

Tesla also invented the Tesla coil, a resonant transformer that produces very high voltages, and experimented with radio, remote control, X-rays and wireless transmission of power, including his unfinished Wardenclyffe Tower project. In later life he faced financial difficulties and died in a New York hotel room in 1943. The SI unit of magnetic flux density, the tesla, is named after him.`,
    wikipedia: "https://en.wikipedia.org/wiki/Nikola_Tesla",
    guides: ["physics-formulas", "famous-physicists", "famous-scientists"],
  },
  "james-clerk-maxwell": {
    born: "13 June 1831",
    died: "5 November 1879",
    birthDate: "1831-06-13",
    deathDate: "1879-11-05",
    birthPlace: "Edinburgh, Scotland",
    knownFor: [
      "Maxwell's equations",
      "Electromagnetic theory of light",
      "Kinetic theory of gases",
      "First colour photograph",
    ],
    bio: `James Clerk Maxwell was a Scottish physicist whose theory of electromagnetism is regarded as one of the greatest achievements of 19th-century science. He was educated at the Edinburgh Academy and the universities of Edinburgh and Cambridge, and held professorships at Aberdeen, King's College London and Cambridge.

Building on Michael Faraday's idea of fields, Maxwell developed a set of equations, published in the 1860s and refined in his Treatise on Electricity and Magnetism (1873), that describe how electric and magnetic fields are produced and how they change. From them he predicted that electromagnetic waves travel at the speed of light and concluded that light itself is an electromagnetic wave. This prediction was confirmed by Heinrich Hertz's experiments with radio waves in the late 1880s, and it underlies radio, television, radar and wireless communication.

Maxwell also made major contributions to the kinetic theory of gases, deriving the Maxwell–Boltzmann distribution of molecular speeds, and to colour vision; in 1861 he presented the first colour photograph, made using red, green and blue filters. He showed that Saturn's rings must consist of many small particles. As the first Cavendish Professor of Physics, he founded the Cavendish Laboratory in Cambridge. He died of cancer in 1879 at the age of 48.`,
    wikipedia: "https://en.wikipedia.org/wiki/James_Clerk_Maxwell",
    guides: ["physics-formulas", "theory-of-relativity-explained", "famous-physicists"],
  },
  "johannes-kepler": {
    born: "27 December 1571",
    died: "15 November 1630",
    birthDate: "1571-12-27",
    deathDate: "1630-11-15",
    birthPlace: "Weil der Stadt, Holy Roman Empire (now Germany)",
    knownFor: ["Kepler's laws of planetary motion", "Astronomia Nova", "Rudolphine Tables", "Optics"],
    bio: `Johannes Kepler was a German astronomer and mathematician who discovered the laws that describe how planets move around the Sun. He studied at the University of Tübingen, where he learned about the Copernican system, and became a mathematics teacher in Graz. In 1600 he went to Prague to work with the Danish astronomer Tycho Brahe, and after Tycho's death in 1601 he succeeded him as Imperial Mathematician to Emperor Rudolf II.

Using Tycho's precise observations of Mars, Kepler found that planetary orbits are not circles. His first two laws, published in Astronomia Nova (1609), state that each planet moves in an ellipse with the Sun at one focus, and that a line from the Sun to a planet sweeps out equal areas in equal times. His third law, published in Harmonices Mundi (1619), relates a planet's orbital period to its distance from the Sun: the square of the period is proportional to the cube of the orbit's semi-major axis. Isaac Newton later showed that all three laws follow from his law of gravitation.

Kepler also worked on optics, explaining how the eye forms images and improving the design of the telescope, and published the Rudolphine Tables (1627), the most accurate planetary tables of their time. He died in Regensburg in 1630.`,
    wikipedia: "https://en.wikipedia.org/wiki/Johannes_Kepler",
    guides: ["physics-formulas", "famous-physicists", "famous-scientists"],
  },
  "max-planck": {
    born: "23 April 1858",
    died: "4 October 1947",
    birthDate: "1858-04-23",
    deathDate: "1947-10-04",
    birthPlace: "Kiel, Duchy of Holstein (now Germany)",
    knownFor: [
      "Quantum theory",
      "Planck's constant",
      "Black-body radiation",
      "Nobel Prize in Physics (1918)",
    ],
    bio: `Max Planck was a German theoretical physicist whose work on radiation started quantum theory. He studied at the universities of Munich and Berlin and became professor of theoretical physics at the University of Berlin in 1889, where he spent most of his career.

Planck worked on black-body radiation, the light given off by a perfect absorber at a given temperature. In 1900 he found a formula that matched the experimental measurements, and to justify it he proposed that energy is emitted and absorbed in discrete packets, or quanta. The energy of each quantum is E = hf, where f is the frequency and h is the constant now named after him. Planck's constant is one of the fundamental constants of nature; since 2019 it has had an exact defined value and is used to define the kilogram. His idea was developed by Albert Einstein, Niels Bohr and others into quantum mechanics.

Planck received the Nobel Prize in Physics in 1918 for the discovery of energy quanta. He was an early supporter of Einstein's theory of relativity and an influential leader of German science, serving as president of the Kaiser Wilhelm Society. His later life was marked by tragedy: his son Erwin was executed in 1945 after the failed plot against Hitler. The Max Planck Society, Germany's leading research organisation, is named after him.`,
    wikipedia: "https://en.wikipedia.org/wiki/Max_Planck",
    guides: ["plancks-constant", "famous-physicists"],
  },
};
