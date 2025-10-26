"use client";
import * as Icons from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navItems = [
    { title: "Owners", link: "#", icon: "Building2", isActive: false },
    { title: "Explore", link: "#", icon: "Compass", isActive: true },
    { title: "Agents", link: "#", icon: "Users", isActive: false },
    { title: "Pricing", link: "#", icon: "BadgeDollarSign", isActive: false },
  ];

  const features = [
    "Listings & Tour bookings",
    "Unified Dashboard",
    "Automated Rent collection & whatsapp reminders",
    "Digital receipts",
    "Maintenance and communication",
  ];

  // --- form submit handler ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      setMessage(data.message);
      if (res.ok) setEmail("");
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ✅ Navbar */}
      <nav className="fixed left-0 w-full py-3 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 z-50 bottom-0 lg:bottom-auto lg:top-0">
        {/* Left: Logo */}
        <div className="hidden md:block flex items-center gap-2">
          <img src="/logo.svg" alt="logo" className="w-10 md:w-14" />
        </div>

        {/* Right: CTA */}
        <button
          onClick={() => {
            document
              .getElementById("waitlist-section")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="hidden md:block bg-accent text-gray-50 cursor-pointer px-4 py-2 rounded-md hover:bg-accent/90 text-sm md:text-base transition"
        >
          Join Waitlist
        </button>
      </nav>

      {/* ✅ Hero Section */}
      <section
        id="waitlist-section"
        className="relative flex flex-col lg:flex-row gap-4 items-center justify-between min-h-screen w-full bg-gradient-to-b from-accent/10 to-transparent px-6 md:px-16 lg:px-24 pt-12 md:pt-24 pb-16 overflow-hidden"
      >
        {/* Background grid */}
        <div className="absolute inset-0 bg-[url('/grids.svg')] bg-cover bg-center opacity-40 -z-10"></div>

        {/* Left: Text Section */}
        <div className="flex flex-col gap-6 md:gap-8 max-w-2xl text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-sm font-medium">
            <span className="px-3 py-1 rounded-md bg-accent/10 text-accent/70 font-semibold">
              What’s new
            </span>
            <span>Now launching in Rwanda →</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight text-foreground">
            Redefining <span className="text-accent">Rentals</span> and{" "}
            <span className="text-accent">Short Stays</span> across Africa
          </h1>
          <div className="flex items-center gap-2">
            for
            <span className="px-3 py-1 rounded-md bg-accent/10 text-accent/70">
              Owners
            </span>
            <span className="px-3 py-1 rounded-md bg-accent/10 text-accent/70">
              Agents
            </span>
            <span className="px-3 py-1 rounded-md bg-accent/10 text-accent/70">
              Occupants
            </span>
          </div>

          <ul className="list-none flex flex-col text-start gap-4 text-base sm:text-lg text-foreground/70 max-w-lg mx-auto md:mx-0">
            {features.map((feature, index) => (
              <li key={index} className="flex gap-2">
                <Icons.SquareCheckBig color="#438ef0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* ✅ Waitlist Form */}
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-lg flex sm:flex-row gap-2 bg-background rounded-md border border-foreground/20 focus-within:border-accent transition"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 py-3 px-4 bg-transparent outline-none text-foreground placeholder:text-foreground/50 rounded-full sm:rounded-none"
            />
            <button
              type="submit"
              disabled={loading}
              className={`py-3 px-6 bg-accent text-white cursor-pointer text-xs md:text-lg font-medium md:font-normal rounded-md transition ${
                loading ? "opacity-70 cursor-not-allowed" : "hover:bg-accent/90"
              }`}
            >
              {loading ? "Joining..." : "Join Waitlist"}
            </button>
          </form>

          {message && (
            <p
              className={`text-sm mt-2 ${
                message.includes("Thanks") ? "text-green-600" : "text-red-500"
              }`}
            >
              {message}
            </p>
          )}
        </div>

        {/* Right: Image Section */}
        <div className="relative flex justify-center md:justify-end flex-1 items-center mt-2 md:mt-0 overflow-visible">
          <img
            src="/backdrop.png"
            alt="App preview"
            className="w-[100%] sm:w-[250%] md:w-[150%] object-contain md:translate-x-[10%] lg:translate-x-[30%] p-4 bg-accent/10 rounded-md"
          />
        </div>
      </section>
    </>
  );
}
