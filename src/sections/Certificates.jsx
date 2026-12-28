import { CERTIFICATES } from "../content/certificates.js";

const base = import.meta.env.BASE_URL;

/**
 * The certificate cards inside the sliding strip.
 * Cards come from src/content/certificates.js and pictures are read from /public/certificates/.
 * The sliding / dragging / arrow buttons are handled by public/script.js (nothing to edit).
 */
export function CertificateCards() {
  return (
    <>
      {CERTIFICATES.map((c, i) => {
        const url = c.link || base + "certificates/" + c.file;
        const isPdf = /\.pdf$/i.test(c.file || "");
        return (
          <article className="cert-card has-preview" key={c.file || c.title}>
            <span className="cert-index">{String(i + 1).padStart(2, "0")}</span>
            {isPdf
              ? <div className="cert-pdf">PDF</div>
              : <img
                  src={base + "certificates/" + c.file}
                  alt={c.title + " certificate"}
                  loading="lazy"
                  onError={() => console.warn(`[certificates.js] Picture not found: public/certificates/${c.file} - check the file name.`)}
                />}
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <a className="cert-open" href={url} target="_blank" rel="noopener noreferrer">{isPdf ? "Open certificate ↗" : "View certificate ↗"}</a>
          </article>
        );
      })}
    </>
  );
}

/** "9 CERTIFICATES" - counted automatically. */
export function CertificateCount() {
  const n = CERTIFICATES.length;
  return <>{n} {n === 1 ? "CERTIFICATE" : "CERTIFICATES"}</>;
}
