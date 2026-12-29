import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageFx from "@/components/fx/PageFx";
import fx from "@/components/fx/fx.module.css";
import theme from "@/app/page.module.css";

export default function FuturisticShell({ children, className = "", effects = {} }) {
  const select = { magnet: `.${theme.primaryButton}, .${theme.outlineButton}`, ...effects };
  return (
    <div className={`${theme.shell} ${fx.root} ${className}`}>
      <a className={theme.skipLink} href="#contenido">Saltar al contenido</a>
      <PageFx select={select} />
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>{children}</main>
      <SiteFooter />
    </div>
  );
}
