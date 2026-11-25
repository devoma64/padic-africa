import BannerInner from "../components/common/BannerInner";
import ContactSection from "../components/home/ContactSection";

export default function Contact() {
  return (
    <>
      <BannerInner
        title="Contact PADIC-Africa"
        breadcrumb="Get In Touch"
        bgImage="/assets/images/backgrounds/aboutus-banner.jpg"
      />

      <ContactSection />
    </>
  );
}
