import type React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectPageView from "@/components/customComponents/Projects/ProjectPageView";
import GenAIPageView from "@/components/customComponents/Projects/GenAIPageView";
import CloudPageView from "@/components/customComponents/Projects/CloudPageView";
import { courseShowcase } from "@/components/customComponents/Projects/CourseShowcases";

// GenAI and Cloud have their own page views; every other course uses ProjectPageView
// with its 3D hero visual from CourseShowcases (same template as GenAI).
const CUSTOM_VIEWS: Record<string, React.ComponentType<{ page: ProjectPage }>> = {
  "generative-ai-machine-learning-summer-internship": GenAIPageView,
  "aws-cloud-computing-summer-internship": CloudPageView,
};
import {
  getProjectPage,
  projectPages,
  type ProjectPage,
} from "@/components/customComponents/Projects/projectPagesData";

import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectPages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = getProjectPage(params.slug);
  if (!page) return {};
  return {
    title: page.seoTitle,
    description: page.seoDescription,
    keywords: page.keywords,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      type: "website",
      url: `/${page.slug}`,
      images: [{ url: page.image.src, alt: page.image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.seoTitle,
      description: page.seoDescription,
      images: [page.image.src],
    },
  };
}

export default function ProjectPageRoute({ params }: { params: { slug: string } }) {
  const page = getProjectPage(params.slug);
  if (!page) notFound();
  const View = CUSTOM_VIEWS[page.slug];

  const pageUrl = `${SITE_URL}/${page.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: page.seoTitle,
        description: page.seoDescription,
        url: pageUrl,
        provider: { "@type": "Organization", name: "LinuxWorld Informatics Pvt. Ltd.", sameAs: SITE_URL },
        syllabusSections: page.curriculum.map((m) => ({ "@type": "Syllabus", name: `${m.week}: ${m.title}` })),
        offers: {
          "@type": "Offer",
          price: page.price.replace(/,/g, "").trim(),
          priceCurrency: "INR",
          category: "Paid",
          url: new URL(page.paymentLink, SITE_URL).toString(),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Summer Internship 2027", item: `${SITE_URL}/#Projects` },
          { "@type": "ListItem", position: 3, name: page.shortTitle, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {View ? <View page={page} /> : <ProjectPageView page={page} visual={courseShowcase(page.slug)} />}
    </>
  );
}
