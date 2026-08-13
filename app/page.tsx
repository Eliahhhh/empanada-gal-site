import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import IntroStrip from "@/app/components/IntroStrip";
import Story from "@/app/components/Story";
import Menu from "@/app/components/Menu";
import Sauces from "@/app/components/Sauces";
import FindUs from "@/app/components/FindUs";
import Catering from "@/app/components/Catering";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Hero />
        <IntroStrip />
        <Story />
        <Menu />
        <div className="crimp crimp-to-teal" />
        <Sauces />
        <div className="crimp crimp-to-paper" />
        <FindUs />
        <Catering />
        <div className="crimp crimp-to-ink -scale-y-100" />
      </main>
      <Footer />
    </>
  );
}
