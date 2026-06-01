/* ==========================================
   ABOUT US PAGE
   Related to: Navbar (nav link), Footer
   ========================================== */

import logo from "@/assets/logo.png";

const AboutPage = () => {
  return (
    <main className="pt-24 container mx-auto px-4 min-h-[70vh]">
      {/* -- Hero section -- */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <img src={logo} alt="Shopify Express" className="h-20 mx-auto mb-8" />
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
          About <span className="text-gradient">Shopify Express</span>
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          We believe shopping should be effortless, enjoyable, and accessible to everyone. 
          Since our founding, we've been committed to bringing you the finest products across 
          every category — from the latest electronics to farm-fresh produce.
        </p>
      </div>

      {/* -- Values grid -- */}
      <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {[
          { title: "Quality First", desc: "Every product is carefully vetted to meet our high standards. We partner with trusted brands and suppliers worldwide." },
          { title: "Fast Delivery", desc: "Get your orders delivered swiftly with our optimized logistics network. Same-day delivery available in select areas." },
          { title: "Customer Care", desc: "Our dedicated support team is here 7 days a week. Your satisfaction is our top priority, always." },
        ].map((value) => (
          <div key={value.title} className="bg-card border border-border rounded-xl p-6 card-hover">
            <h3 className="font-display text-lg font-semibold text-primary mb-2">{value.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{value.desc}</p>
          </div>
        ))}
      </div>

      {/* -- Story section -- */}
      <div className="max-w-3xl mx-auto mt-16 bg-card border border-border rounded-xl p-8">
        <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Story</h2>
        <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
          <p>
            Shopify Express started with a simple idea: make premium products available to everyone 
            at fair prices. What began as a small online store has grown into a comprehensive 
            marketplace serving thousands of happy customers.
          </p>
          <p>
            We work directly with manufacturers and farmers to cut out middlemen and pass the 
            savings on to you. From organic vegetables to cutting-edge gadgets, every item in our 
            catalog is chosen with care.
          </p>
          <p>
            Our team of passionate individuals works tirelessly to improve your shopping experience. 
            We're always listening to feedback and finding new ways to serve you better.
          </p>
        </div>
      </div>
    </main>
  );
};

export default AboutPage;
