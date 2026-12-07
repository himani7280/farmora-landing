import About from "@/components/home/About";
import Blogs from "@/components/home/Blogs";
import Hero from "@/components/home/Hero";
import Products from "@/components/home/Products";
import Services from "@/components/home/Services";
import Testimonials from "@/components/home/Testimonials";
import WhyChoose from "@/components/home/WhyChoose";
import ContactForm from "@/components/contact/ContactForm";
import InfoCards from "@/components/contact/InfoCards";
import Location from "@/components/contact/Location";
import Promo from "@/components/contact/Promo";

const anchor = "scroll-mt-32 lg:scroll-mt-40";

export default function Home() {
  return (
    <>
      <div id="home" className={anchor}><Hero /></div>
      <div id="about" className={anchor}><About /></div>
      <div id="services" className={anchor}><Services /></div>
      <div id="why-choose-us" className={anchor}><WhyChoose /></div>
      <div id="products" className={anchor}><Products /></div>
      <div id="testimonials" className={anchor}><Testimonials /></div>
      <div id="blog" className={anchor}><Blogs /></div>
      <section id="enquire" className={`${anchor} pt-8 pb-3 sm:pt-10 sm:pb-4 lg:pt-12 lg:pb-5`}>
        <div className="w-full max-w-[1300px] mx-auto px-5 space-y-6 sm:space-y-8">
          <div className="grid items-stretch gap-6 lg:grid-cols-[1.35fr_1fr]">
            <ContactForm />
            <Promo />
          </div>
          <InfoCards />
          <Location />
        </div>
      </section>
    </>
  );
}
