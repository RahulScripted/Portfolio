import ContactCta from "./components/ContactCta";
import FloatingDots from "./components/FloatingDots";
import NamePlate from "./components/name-plate";
import Tagline from "./components/Tagline";
export default function Hero() {
  return (
    <section className="ca-grid relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 pb-16 pt-4">
      <FloatingDots />
      <div className="relative mx-auto flex max-w-5xl flex-col items-center pt-2 text-center">
        <NamePlate />
        <Tagline />
        <ContactCta />
      </div>
    </section>
  );
}
