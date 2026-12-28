import Lanyard from "../components/Lanyard.jsx";

const base = import.meta.env.BASE_URL;

/**
 * The About-section ID card: the React Bits Lanyard with my card art and strap.
 * To change the card pictures, replace these files in /public (keep the same names):
 *   card-front.webp  card-back.webp  band.png
 */
export default function AboutLanyard() {
  return (
    <>
      <Lanyard
        frontImage={base + "card-front.webp"}
        backImage={base + "card-back.webp"}
        strapImage={base + "band.png"}
        orientation="portrait"
        finish="glossy"
        metal="silver"
        cornerRadius={0.25}
        size={0.56}
        strapLength={0.55}
        strapWidth={0.65}
        breeze={0.4}
        anchor="center"
      />
      <p className="lan-hint mono">DRAG · CLICK TO FLIP</p>
    </>
  );
}
