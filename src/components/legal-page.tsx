import { Link } from "@tanstack/react-router";
import { Footer } from "@/components/Footer";
import type { LegalSection } from "@/lib/legal-content";

function LegalText({ text }: { text: string }) {
  return text.split(/(https:\/\/[^\s]+|hello@curioreceipt\.com)/g).map((part, index) => {
    if (part === "hello@curioreceipt.com") {
      return <a key={index} href={`mailto:${part}`} className="underline break-words">{part}</a>;
    }
    if (part.startsWith("https://")) {
      const url = part.replace(/\.$/, "");
      const label = url.includes("privacy.claude.com") ? "Anthropic’s data policy"
        : url.includes("vision/docs") ? "Google Vision’s data policy"
        : url.includes("fonts") ? "Google Fonts’ privacy details"
        : "Lovable’s privacy policy";
      return <span key={index}><a href={url} className="underline break-words">{label}</a>{part.endsWith(".") ? "." : ""}</span>;
    }
    return part;
  });
}

export function LegalPage({ title, sections }: { title: string; sections: LegalSection[] }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--paper)", color: "var(--ink)", paddingTop: "max(1.5rem, env(safe-area-inset-top))", paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
      <main className="flex-1 w-full max-w-2xl mx-auto px-6 py-10 sm:py-14" style={{ fontFamily: "var(--font-mono)" }}>
        <Link to="/" className="text-xs uppercase tracking-widest underline" style={{ color: "var(--ink-soft)" }}>← Back to Curio</Link>
        <h1 className="mt-8" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 8vw, 48px)", lineHeight: 1.1, letterSpacing: 2 }}>{title}</h1>
        <p className="mt-4 text-sm" style={{ color: "var(--ink-soft)" }}>Last updated 22 December 2026</p>
        <nav aria-label="Legal pages" className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-[10px] uppercase tracking-widest" style={{ color: "var(--ink-soft)" }}>
          <Link to="/privacy" className="underline" aria-current={title === "Privacy Policy" ? "page" : undefined}>Privacy Policy</Link>
          <Link to="/terms" className="underline" aria-current={title === "Terms and Conditions" ? "page" : undefined}>Terms and Conditions</Link>
        </nav>
        <div className="mt-8 space-y-8 text-sm leading-relaxed break-words">
          {sections.map((section, index) => (
            <section key={index} className="space-y-3">
              {section.title ? <h2 className="text-xs uppercase tracking-widest" style={{ color: "var(--ink-soft)" }}>{section.title}</h2> : null}
              {section.blocks.map((block, blockIndex) => block.kind === "paragraph" ? (
                <p key={blockIndex}><LegalText text={block.text} /></p>
              ) : (
                <ul key={blockIndex} className="list-disc pl-5 space-y-2">
                  {block.items.map((item, itemIndex) => <li key={itemIndex}><LegalText text={item} /></li>)}
                </ul>
              ))}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}