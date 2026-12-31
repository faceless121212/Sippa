import type { Guide } from "./types";
import { acidsAndBases } from "./acids-and-bases";
import { resonanceStructures } from "./resonance-structures";
import { chemicalEquilibrium } from "./chemical-equilibrium";
import { kineticMolecularTheory } from "./kinetic-molecular-theory";
import { octetRule } from "./octet-rule";
import { chemicalVsPhysicalChange } from "./chemical-vs-physical-change";
import { mixturesSolutionsAndSuspensions } from "./mixtures-solutions-and-suspensions";
import { whatIsAPrecipitate } from "./what-is-a-precipitate";
import { subscriptsAndCoefficients } from "./subscripts-and-coefficients";
import { howToFindMeanMedianModeRange } from "./how-to-find-mean-median-mode-range";
import { relativeFrequency } from "./relative-frequency";
import { howToFindZScore } from "./how-to-find-z-score";
import { howToFindPValue } from "./how-to-find-p-value";
import { anovaExplained } from "./anova-explained";
import { kruskalWallisTest } from "./kruskal-wallis-test";
import { nthTermTestForDivergence } from "./nth-term-test-for-divergence";
import { aiForLearning } from "./ai-for-learning";
import { bestAiForMath } from "./best-ai-for-math";
import { brilliantReview } from "./brilliant-review";
import { brilliantVsKhanAcademy } from "./brilliant-vs-khan-academy";
import { brilliantAlternatives } from "./brilliant-alternatives";
import { khanAcademyReview } from "./khan-academy-review";
import { chatgptForStudying } from "./chatgpt-for-studying";
import { bestAiForPhysics } from "./best-ai-for-physics";
import { bestAiForChemistry } from "./best-ai-for-chemistry";
import { bestAiForLearningToCode } from "./best-ai-for-learning-to-code";
import { howToGetBetterAtMath } from "./how-to-get-better-at-math";
import { howToStudyPhysics } from "./how-to-study-physics";
import { howToStudyChemistry } from "./how-to-study-chemistry";
import { bestEducationalAppsForAdults } from "./best-educational-apps-for-adults";
import { archimedesPrinciple } from "./archimedes-principle";
import { avogadrosNumber } from "./avogadros-number";
import { bigONotation } from "./big-o-notation";
import { daltonAtomicTheory } from "./dalton-atomic-theory";
import { descriptiveStatistics } from "./descriptive-statistics";
import { eulersIdentity } from "./eulers-identity";
import { famousMathematicians } from "./famous-mathematicians";
import { famousPhysicists } from "./famous-physicists";
import { famousScientists } from "./famous-scientists";
import { freeBodyDiagrams } from "./free-body-diagrams";
import { howToBalanceChemicalEquations } from "./how-to-balance-chemical-equations";
import { howToCalculateMolarity } from "./how-to-calculate-molarity";
import { howToCalculatePercentage } from "./how-to-calculate-percentage";
import { howToFindPercentYield } from "./how-to-find-percent-yield";
import { howToLearnProgramming } from "./how-to-learn-programming";
import { howToSolveQuadraticEquations } from "./how-to-solve-quadratic-equations";
import { howToSolveSystemsOfEquations } from "./how-to-solve-systems-of-equations";
import { ionicVsCovalentBonds } from "./ionic-vs-covalent-bonds";
import { isCalculusHard } from "./is-calculus-hard";
import { isChemistryHard } from "./is-chemistry-hard";
import { isLinearAlgebraHard } from "./is-linear-algebra-hard";
import { isPhysicsHard } from "./is-physics-hard";
import { isPythonHardToLearn } from "./is-python-hard-to-learn";
import { isStatisticsHard } from "./is-statistics-hard";
import { limitingReactant } from "./limiting-reactant";
import { nullHypothesis } from "./null-hypothesis";
import { orderOfMathClasses } from "./order-of-math-classes";
import { pascalsTriangle } from "./pascals-triangle";
import { periodicTrends } from "./periodic-trends";
import { physicsFormulas } from "./physics-formulas";
import { plancksConstant } from "./plancks-constant";
import { projectileMotion } from "./projectile-motion";
import { rutherfordGoldFoilExperiment } from "./rutherford-gold-foil-experiment";
import { significantFiguresRules } from "./significant-figures-rules";
import { simpleHarmonicMotion } from "./simple-harmonic-motion";
import { theoryOfRelativityExplained } from "./theory-of-relativity-explained";
import { turingTest } from "./turing-test";
import { whatIsADerivative } from "./what-is-a-derivative";
import { whatIsALimitInCalculus } from "./what-is-a-limit-in-calculus";
import { whatIsALogarithm } from "./what-is-a-logarithm";
import { whatIsAMatrix } from "./what-is-a-matrix";
import { whatIsAPrimeNumber } from "./what-is-a-prime-number";
import { whatIsAVector } from "./what-is-a-vector";
import { whatIsAnAlgorithm } from "./what-is-an-algorithm";
import { whatIsAnIntegral } from "./what-is-an-integral";
import { whatIsAnIsotope } from "./what-is-an-isotope";
import { whatIsCalculus } from "./what-is-calculus";
import { whatIsEnergy } from "./what-is-energy";
import { whatIsMomentum } from "./what-is-momentum";
import { whatIsImpulse } from "./what-is-impulse";
import { workAndPowerPhysics } from "./work-and-power-physics";
import { howToFindTension } from "./how-to-find-tension";
import { scalarVsVector } from "./scalar-vs-vector";
import { whatIsRadioactivity } from "./what-is-radioactivity";
import { whatIsRecursion } from "./what-is-recursion";
import { whatIsStatistics } from "./what-is-statistics";
import { whatIsStoichiometry } from "./what-is-stoichiometry";
import { whatIsTorque } from "./what-is-torque";
import { whatIsTrigonometry } from "./what-is-trigonometry";
import { whoInventedCalculus } from "./who-invented-calculus";
import { bayesTheoremExplained } from "./bayes-theorem-explained";
import { binaryExplained } from "./binary-explained";
import { booleanAlgebra } from "./boolean-algebra";
import { chainRuleExplained } from "./chain-rule-explained";
import { cheggReview } from "./chegg-review";
import { dimensionalAnalysisChemistry } from "./dimensional-analysis-chemistry";
import { dopplerEffect } from "./doppler-effect";
import { famousChemists } from "./famous-chemists";
import { feynmanTechnique } from "./feynman-technique";
import { halfLifeExplained } from "./half-life-explained";
import { howDoComputersWork } from "./how-do-computers-work";
import { howLongDoesItTakeToLearnPython } from "./how-long-does-it-take-to-learn-python";
import { howToGetSmarter } from "./how-to-get-smarter";
import { howToSolveExponentialEquations } from "./how-to-solve-exponential-equations";
import { howToStudyOrganicChemistry } from "./how-to-study-organic-chemistry";
import { isCodingHardToLearn } from "./is-coding-hard-to-learn";
import { isOrganicChemistryHard } from "./is-organic-chemistry-hard";
import { keplersLaws } from "./keplers-laws";
import { noethersTheorem } from "./noethers-theorem";
import { notebooklmForStudying } from "./notebooklm-for-studying";
import { ohmsLaw } from "./ohms-law";
import { quantumPhysicsForBeginners } from "./quantum-physics-for-beginners";
import { quizletReview } from "./quizlet-review";
import { riemannHypothesisExplained } from "./riemann-hypothesis-explained";
import { scientificNotation } from "./scientific-notation";
import { howToFindUnitRate } from "./how-to-find-unit-rate";
import { altitudeOfATriangle } from "./altitude-of-a-triangle";
import { meanAbsoluteDeviation } from "./mean-absolute-deviation";
import { howToEvaluateAnExpression } from "./how-to-evaluate-an-expression";
import { socraticAi } from "./socratic-ai";
import { typesOfChemicalReactions } from "./types-of-chemical-reactions";
import { unitCircleExplained } from "./unit-circle-explained";
import { whatIsABlackHole } from "./what-is-a-black-hole";
import { whatIsABufferInChemistry } from "./what-is-a-buffer-in-chemistry";
import { whatIsAChemicalReaction } from "./what-is-a-chemical-reaction";
import { whatIsATuringMachine } from "./what-is-a-turing-machine";
import { whatIsAWave } from "./what-is-a-wave";
import { whatIsAnAtom } from "./what-is-an-atom";
import { whatIsComputerScience } from "./what-is-computer-science";
import { whatIsElectricity } from "./what-is-electricity";
import { whatIsGravity } from "./what-is-gravity";
import { whatIsMagnetism } from "./what-is-magnetism";
import { whatIsPh } from "./what-is-ph";
import { whatIsPi } from "./what-is-pi";
import { whatIsProbability } from "./what-is-probability";
import { whatIsThermodynamics } from "./what-is-thermodynamics";

/** Every published guide, most important first. Add new guides here. */
export const guides: Guide[] = [
  aiForLearning,
  bestAiForMath,
  brilliantReview,
  brilliantVsKhanAcademy,
  brilliantAlternatives,
  khanAcademyReview,
  chatgptForStudying,
  bestAiForPhysics,
  bestAiForChemistry,
  bestAiForLearningToCode,
  howToGetBetterAtMath,
  howToStudyPhysics,
  howToStudyChemistry,
  bestEducationalAppsForAdults,
  archimedesPrinciple,
  avogadrosNumber,
  bigONotation,
  daltonAtomicTheory,
  descriptiveStatistics,
  eulersIdentity,
  famousMathematicians,
  famousPhysicists,
  famousScientists,
  freeBodyDiagrams,
  howToBalanceChemicalEquations,
  howToCalculateMolarity,
  howToCalculatePercentage,
  howToFindPercentYield,
  howToLearnProgramming,
  howToSolveQuadraticEquations,
  howToSolveSystemsOfEquations,
  ionicVsCovalentBonds,
  isCalculusHard,
  isChemistryHard,
  isLinearAlgebraHard,
  isPhysicsHard,
  isPythonHardToLearn,
  isStatisticsHard,
  limitingReactant,
  nullHypothesis,
  orderOfMathClasses,
  pascalsTriangle,
  periodicTrends,
  physicsFormulas,
  plancksConstant,
  projectileMotion,
  rutherfordGoldFoilExperiment,
  significantFiguresRules,
  simpleHarmonicMotion,
  theoryOfRelativityExplained,
  turingTest,
  whatIsADerivative,
  whatIsALimitInCalculus,
  whatIsALogarithm,
  whatIsAMatrix,
  whatIsAPrimeNumber,
  whatIsAVector,
  whatIsAnAlgorithm,
  whatIsAnIntegral,
  whatIsAnIsotope,
  whatIsCalculus,
  whatIsEnergy,
  whatIsMomentum,
  whatIsImpulse,
  workAndPowerPhysics,
  howToFindTension,
  scalarVsVector,
  whatIsRadioactivity,
  whatIsRecursion,
  whatIsStatistics,
  whatIsStoichiometry,
  whatIsTorque,
  whatIsTrigonometry,
  whoInventedCalculus,
  bayesTheoremExplained,
  binaryExplained,
  booleanAlgebra,
  chainRuleExplained,
  cheggReview,
  dimensionalAnalysisChemistry,
  dopplerEffect,
  famousChemists,
  feynmanTechnique,
  halfLifeExplained,
  howDoComputersWork,
  howLongDoesItTakeToLearnPython,
  howToGetSmarter,
  howToSolveExponentialEquations,
  howToStudyOrganicChemistry,
  isCodingHardToLearn,
  isOrganicChemistryHard,
  keplersLaws,
  noethersTheorem,
  notebooklmForStudying,
  ohmsLaw,
  quantumPhysicsForBeginners,
  quizletReview,
  riemannHypothesisExplained,
  scientificNotation,
  howToFindUnitRate,
  altitudeOfATriangle,
  meanAbsoluteDeviation,
  howToEvaluateAnExpression,
  socraticAi,
  typesOfChemicalReactions,
  unitCircleExplained,
  whatIsABlackHole,
  whatIsABufferInChemistry,
  whatIsAChemicalReaction,
  whatIsATuringMachine,
  whatIsAWave,
  whatIsAnAtom,
  whatIsComputerScience,
  whatIsElectricity,
  whatIsGravity,
  whatIsMagnetism,
  whatIsPh,
  whatIsPi,
  whatIsProbability,
  whatIsThermodynamics,
  howToFindMeanMedianModeRange,
  relativeFrequency,
  howToFindZScore,
  howToFindPValue,
  anovaExplained,
  kruskalWallisTest,
  nthTermTestForDivergence,
  chemicalVsPhysicalChange,
  mixturesSolutionsAndSuspensions,
  whatIsAPrecipitate,
  subscriptsAndCoefficients,
  acidsAndBases,
  resonanceStructures,
  chemicalEquilibrium,
  kineticMolecularTheory,
  octetRule,
];

export const guideSlugs = guides.map((g) => g.slug);

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export const KIND_LABEL: Record<Guide["kind"], string> = {
  review: "Review",
  comparison: "Comparison",
  best: "Best of",
  howto: "How-to",
  explainer: "Explained",
};
