import GlassButton from "../components/GlassButton.jsx";
import { CONTACT_BUTTONS } from "../content/links.js";

/** The big glass buttons in the CONTACT section. Edit them in src/content/links.js ("CONTACT_BUTTONS"). */
export default function Contact() {
  return (
    <>
      {CONTACT_BUTTONS.map((b, i) => (
        <GlassButton key={b.label} href={b.href} variant={b.primary ? "primary" : "ghost"} size={i === 0 ? "lg" : "md"}>{b.label}</GlassButton>
      ))}
    </>
  );
}
