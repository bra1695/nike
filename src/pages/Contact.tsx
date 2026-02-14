import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Phone, MapPin } from "lucide-react";

const faqs = [
  { q: "What is Nike's return policy?", a: "You can return most items within 60 days of purchase for a full refund. Items must be unworn and in original packaging." },
  { q: "How long does shipping take?", a: "Standard shipping takes 5-7 business days. Express shipping delivers within 2-3 business days." },
  { q: "Do you offer international shipping?", a: "Yes, Nike ships to over 190 countries worldwide. Shipping costs and delivery times vary by location." },
  { q: "How do I find my shoe size?", a: "Use our size guide on each product page. We recommend measuring your foot in the evening when it's at its largest." },
];

const Contact = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <nav className="flex items-center gap-4 px-8 md:px-16 py-6 border-b border-border">
        <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </Link>
      </nav>

      <div className="max-w-4xl mx-auto px-8 md:px-16 py-16 space-y-16">
        <header>
          <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
            Contact & FAQ
          </h1>
        </header>

        {/* Contact info */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Mail, label: "Email", value: "support@nike.com" },
            { icon: Phone, label: "Phone", value: "1-800-806-6453" },
            { icon: MapPin, label: "HQ", value: "Beaverton, Oregon" },
          ].map((item) => (
            <div key={item.label} className="p-6 rounded-xl bg-secondary/50 flex items-center gap-4">
              <item.icon className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{item.label}</p>
                <p className="text-sm font-medium text-foreground">{item.value}</p>
              </div>
            </div>
          ))}
        </section>

        {/* FAQ */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold uppercase tracking-wide" style={{ fontFamily: "var(--font-display)" }}>
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group p-5 rounded-xl bg-secondary/30 border border-border cursor-pointer">
                <summary className="text-sm font-semibold text-foreground list-none flex items-center justify-between">
                  {faq.q}
                  <span className="text-muted-foreground group-open:rotate-45 transition-transform text-lg">+</span>
                </summary>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Contact;
