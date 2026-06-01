/* ==========================================
   HOME PAGE — Main landing page
   Related to: HeroSlideshow, CategoryGrid, Navbar, Footer
   Displays: logo, slideshow, category grid
   ========================================== */

import logo from "@/assets/logo.png";
import HeroSlideshow from "@/components/HeroSlideshow";
import CategoryGrid from "@/components/CategoryGrid";

const Index = () => {
  return (
    <main className="pt-20">
      {/* -- Logo section -- */}
      <section className="container mx-auto px-4 py-8 flex justify-center">
         <img
           src={logo}
           alt="Shopify Express Logo"
           className="h-20 md:h-28 object-contain"
        />
      </section>

      {/* -- Hero slideshow -- */}
      <section className="container mx-auto px-4">
        <HeroSlideshow />
      </section>

      {/* -- Categories grid -- */}
      <section className="container mx-auto px-4">
        <CategoryGrid />
      </section>
    </main>
  );
};

export default Index;
