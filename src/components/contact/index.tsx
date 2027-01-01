import { PHOTOS } from "@/lib/photos";
import Polaroid from "@/utilities/Polaroid";
import Underline from "@/utilities/Underline";
import ContactLinks from "./components/ContactLinks";
import EnquiryForm from "./components/EnquiryForm";
const CORNERS = ["-left-2.5 -top-2.5", "-right-2.5 -top-2.5", "-bottom-2.5 -left-2.5", "-bottom-2.5 -right-2.5"];
export default function Contact() {
  return (
    <section className="ca-grid relative overflow-hidden px-4 pb-24 pt-10">
      <Polaroid {...PHOTOS.outdoors} rotate={-8} tapes={["var(--ca-cyan)", "var(--ca-yellow-soft)"]} className="pointer-events-none absolute left-[6%] top-[100px] hidden w-[270px] xl:block" />
      <Polaroid {...PHOTOS.portrait} rotate={8} tapes={["var(--ca-cyan)", "var(--ca-yellow-soft)"]} className="pointer-events-none absolute right-[6%] top-[110px] hidden w-[270px] xl:block" />
      <div className="relative mx-auto flex max-w-[460px] flex-col items-center text-center">
        <p className="ca-hand text-2xl">say hi</p>
        <Underline className="h-3 w-20" />
        <h1 className="relative mt-5 -rotate-[2deg] border-2 border-ca-ink px-8 py-1">
          {CORNERS.map((p) => (
            <span key={p} aria-hidden="true" className={`absolute h-4 w-4 bg-ca-blue ${p}`} />
          ))}
          <span className="ca-display text-[clamp(72px,12vw,150px)] leading-[0.95]">Contact</span>
        </h1>
        <EnquiryForm />
        <ContactLinks />
      </div>
    </section>
  );
}
