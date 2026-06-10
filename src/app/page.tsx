import Hero from "@/components/hero/Hero";
import Treatments from "@/components/treatments/Treatments";
import Benefits from "@/components/benefits/Benefits";
import Testimonials from "@/components/testimonials/Testimonials";
import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";

export default function Home() {
  return (
    <main className="bg-white pb-24 md:pb-0">
      <div id="hero"><Hero /></div>
      <div id="treatments"><Treatments /></div>
      <div id="benefits"><Benefits /></div>
      <div id="testimonials"><Testimonials /></div>
      <div id="about"><About /></div>
      <div id="contact"><Contact /></div>
    </main>
  );
}
