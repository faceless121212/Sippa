import katex from "katex";
import { siteConfig } from "@/config/site";
import { formulaSheetPath, formulaSheetPdf } from "@/content/formula-sheets";
import type { FormulaSheet } from "@/content/formula-sheets/types";

/** Display-mode KaTeX for one formula. Sources are ours and tested to parse, so HTML is trusted. */
export const formulaHtml = (tex: string) =>
  katex.renderToString(tex, { displayMode: true, throwOnError: false, output: "htmlAndMathml" });

export function formulaSheetJsonLd(s: FormulaSheet): object[] {
  const url = `${siteConfig.url}${formulaSheetPath(s.slug)}`;
  const org = { "@type": "Organization", name: siteConfig.name, url: siteConfig.url };
  return [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: s.title,
      description: s.description,
      url,
      learningResourceType: "Formula sheet",
      educationalLevel: s.exam,
      teaches: s.sections.map((sec) => sec.title),
      inLanguage: "en",
      isAccessibleForFree: true,
      dateModified: s.updated,
      author: org,
      publisher: org,
      encoding: {
        "@type": "MediaObject",
        contentUrl: `${siteConfig.url}${formulaSheetPdf(s.slug)}`,
        encodingFormat: "application/pdf",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Formula sheets",
          item: `${siteConfig.url}/formula-sheets`,
        },
        { "@type": "ListItem", position: 3, name: s.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}
