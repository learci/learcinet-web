import CvView from "@/components/cv/CvView";
import { cvData } from "@/data/cvData";

const description = `${cvData.headline}. Experiencia, proyectos y CV en PDF.`;

// Página privada por enlace: no está en el menú ni en el sitemap y se pide
// a los buscadores que no la muestren. Quien tenga el enlace puede verla.
export const metadata = {
  title: `${cvData.name} | CV`,
  description,
  robots: { index: false, follow: false, noarchive: true, noimageindex: true },
  alternates: { canonical: "/cv/edder-mora" },
  openGraph: {
    type: "profile",
    locale: "es_MX",
    url: "/cv/edder-mora",
    siteName: "LearciNet",
    title: `${cvData.name} | CV`,
    description,
  },
  twitter: { card: "summary_large_image", title: `${cvData.name} | CV`, description },
};

export default function CvPage() {
  return <CvView cv={cvData} />;
}
