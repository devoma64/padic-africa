import BannerInner from "../components/common/BannerInner";
import ContactSection from "../components/home/ContactSection";

export default function Contact() {
  return (
    <>
      <BannerInner
        title="Contact PADIC-Africa"
        subtitle="Connect with our Calabar Secretariat or Obubra field coordination base regarding grants, research collaborations, or community partnerships."
        bgImage="/assets/images/landscapes/afi-mountain-forest.jpg"
      />

      <ContactSection />
    </>
  );
}
