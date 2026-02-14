import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const About = () => {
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
            About Nike
          </h1>
          <p className="text-muted-foreground mt-4 text-lg max-w-2xl">
            Just Do It. Since 1964, Nike has been inspiring athletes around the world.
          </p>
        </header>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold uppercase tracking-wide" style={{ fontFamily: "var(--font-display)" }}>Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            To bring inspiration and innovation to every athlete in the world. If you have a body, you are an athlete. We believe in the power of sport to move the world forward — breaking barriers, building community, and igniting joy.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold uppercase tracking-wide" style={{ fontFamily: "var(--font-display)" }}>Our Story</h2>
          <p className="text-muted-foreground leading-relaxed">
            From a handshake between a visionary coach and a dedicated runner, Blue Ribbon Sports was born in 1964. It later became Nike, Inc. — named after the Greek goddess of victory. What started as a passion project selling shoes out of a car trunk grew into the world's leading sportswear brand.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { stat: "75,000+", label: "Employees worldwide" },
            { stat: "190+", label: "Countries served" },
            { stat: "$51B+", label: "Annual revenue" },
          ].map((item) => (
            <div key={item.label} className="p-6 rounded-xl bg-secondary/50 text-center">
              <p className="text-3xl font-bold" style={{ fontFamily: "var(--font-display)" }}>{item.stat}</p>
              <p className="text-sm text-muted-foreground mt-1">{item.label}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
};

export default About;
