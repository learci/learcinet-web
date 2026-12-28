import { renderToBuffer } from "@react-pdf/renderer";
import CvDocument from "@/lib/cv-document";
import { cvData } from "@/data/cvData";

// El PDF se genera una vez, al compilar el sitio, con los datos de data/cvData.js.
export const dynamic = "force-static";
export const runtime = "nodejs";

export async function GET() {
  const pdf = await renderToBuffer(<CvDocument cv={cvData} />);
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="CV_Edder_Learci_Mora_Ponce.pdf"',
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
