import Image from "next/image";
import Link from "next/link";
import restaurantImage from "./images/RestaurantAsiatisk.jpg";

export default function Home() {
  return (
    <>
      {/* ═══════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={restaurantImage}
            alt="Soy Amazing restaurang"
            fill
            className="object-cover"
            priority
            quality={90}
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          {/* Decorative top line */}
          <div className="flex items-center justify-center gap-4 mb-8 animate-fadeIn">
            <div className="gold-divider w-16" />
            <span
              className="text-xs font-semibold tracking-widest uppercase"
              style={{ color: "var(--gold)", letterSpacing: "0.25em" }}
            >
              Birger Jarlsgatan 3 · Stockholm
            </span>
            <div className="gold-divider w-16" />
          </div>

          {/* Restaurant name */}
          <h1
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-foreground mb-4 animate-heroText"
            style={{
              fontFamily: "var(--font-geist-sans)",
              textShadow: "0 4px 24px rgba(0,0,0,0.6)",
            }}
          >
            Soy{" "}
            <span style={{ color: "var(--gold)" }}>Amazing</span>
          </h1>

          {/* Tagline */}
          <p
            className="text-lg sm:text-xl md:text-2xl font-light tracking-widest uppercase text-foreground/80 mb-10 animate-fadeIn delay-300"
            style={{ letterSpacing: "0.2em" }}
          >
            Autentisk Asiatisk Fusion
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeIn delay-500">
            <Link href="/Booking" className="btn-gold text-base px-8 py-3 animate-goldGlow">
              Boka Bord
            </Link>
            <Link href="/Contact" className="btn-ghost text-base px-8 py-3">
              Kontakta Oss
            </Link>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-pulse-slow">
            <svg
              className="w-6 h-6"
              style={{ color: "var(--gold)" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          INTRO STRIP
      ═══════════════════════════════════════════ */}
      <section
        className="py-6 px-4"
        style={{ background: "var(--gold)", color: "var(--background)" }}
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-center sm:text-left">
          {[
            { icon: "🌿", text: "Hållbara råvaror" },
            { icon: "👨‍🍳", text: "Asiatiska mästerkockar" },
            { icon: "🍜", text: "Autentiska recept" },
            { icon: "🍶", text: "Curated sake & wine" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2">
              <span className="text-xl">{item.icon}</span>
              <span className="text-sm font-semibold tracking-wide">{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          ABOUT / CONCEPT
      ═══════════════════════════════════════════ */}
      <section className="py-24 px-4" style={{ background: "var(--background)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: "var(--gold)", letterSpacing: "0.2em" }}
              >
                Vårt Koncept
              </p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gold-accent">
                En Resa Genom
                <br />
                <span style={{ color: "var(--gold)" }}>Asiens Smaker</span>
              </h2>
              <div className="space-y-4 text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                <p>
                  På <strong style={{ color: "var(--foreground)" }}>Soy Amazing</strong> kombinerar
                  vi det bästa från japansk, koreansk och sydostasiatisk matkultur till en unik
                  fusionsupplevelse. Varje rätt är skapad med omtanke om både smak och presentation.
                </p>
                <p>
                  Vi arbetar uteslutande med säsongsanpassade, hållbara råvaror från utvalda
                  leverantörer. Vår köksfilosofi bygger på respekt för traditionerna – med en
                  modern och nordisk twist.
                </p>
                <p>
                  Restaurangen erbjuder en intim atmosfär med plats för 90 gäster fördelade
                  på 15 exklusiva bord. Vi har två sittningar varje kväll – en kl 18:00 och
                  en kl 21:00.
                </p>
              </div>
              <Link
                href="/Booking"
                className="btn-gold mt-8 inline-flex"
              >
                Reservera ditt bord
              </Link>
            </div>

            {/* Feature cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: "🍱",
                  title: "Omakase Meny",
                  desc: "Låt kocken guida er genom kvällens smaker",
                },
                {
                  icon: "🥂",
                  title: "Sake & Vin",
                  desc: "Noggrant utvalda drycker för varje rätt",
                },
                {
                  icon: "🎋",
                  title: "Interiör",
                  desc: "Minimalistisk japansk design med nordisk värme",
                },
                {
                  icon: "🌸",
                  title: "Privata Bord",
                  desc: "Perfekt för speciella tillfällen",
                },
              ].map((card, i) => (
                <div
                  key={card.title}
                  className="p-5 rounded-xl border card-hover"
                  style={{
                    background: "var(--dark-card)",
                    borderColor: "var(--border)",
                    animationDelay: `${i * 100}ms`,
                  }}
                >
                  <span className="text-3xl block mb-3">{card.icon}</span>
                  <h3 className="font-semibold mb-1" style={{ color: "var(--gold)" }}>
                    {card.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SITTNINGAR / INFO
      ═══════════════════════════════════════════ */}
      <section className="py-20 px-4" style={{ background: "var(--dark-card)" }}>
        <div className="max-w-5xl mx-auto text-center">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--gold)", letterSpacing: "0.2em" }}
          >
            Öppettider & Sittningar
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Välj din kväll
          </h2>
          <p className="mb-12 max-w-xl mx-auto" style={{ color: "var(--muted)" }}>
            Vi erbjuder två sittningar varje kväll. Restaurangen är öppen måndag–söndag
            med sista beställning 30 minuter före stängningstid.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {[
              {
                time: "18:00",
                label: "Första Sittningen",
                desc: "Perfekt för en tidig middag. Avslappnad stämning med tid att njuta i lugn och ro.",
                icon: "🌅",
              },
              {
                time: "21:00",
                label: "Andra Sittningen",
                desc: "Kvällens andra session. Stämningsfull belysning och en livligare atmosfär.",
                icon: "🌙",
              },
            ].map((sitting) => (
              <div
                key={sitting.time}
                className="p-8 rounded-xl border text-left card-hover"
                style={{
                  background: "var(--dark-elevated)",
                  borderColor: "var(--border)",
                }}
              >
                <span className="text-4xl block mb-4">{sitting.icon}</span>
                <div
                  className="text-4xl font-bold mb-1"
                  style={{ color: "var(--gold)" }}
                >
                  {sitting.time}
                </div>
                <h3 className="font-semibold text-lg mb-3">{sitting.label}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {sitting.desc}
                </p>
              </div>
            ))}
          </div>

          <Link href="/Booking" className="btn-gold mt-10 inline-flex text-base px-8 py-3">
            Boka Nu
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          MENU HIGHLIGHTS
      ═══════════════════════════════════════════ */}
      <section className="py-24 px-4" style={{ background: "var(--background)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "var(--gold)", letterSpacing: "0.2em" }}
            >
              Urval från menyn
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Signaturrätter
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Wagyu Gyoza",
                desc: "Handgjorda dumplings med A5 wagyu, tryffelolja och yuzu dip",
                price: "195 kr",
                tag: "Populärast",
                emoji: "🥟",
              },
              {
                name: "Dragon Roll",
                desc: "Räkor tempura, avokado, masago och sriracha mayo",
                price: "245 kr",
                tag: "Signatur",
                emoji: "🍣",
              },
              {
                name: "Miso Ramen",
                desc: "18-timmars tonkotsu buljong, chashu pork, ajitsuke tamago",
                price: "215 kr",
                tag: null,
                emoji: "🍜",
              },
              {
                name: "Peking Duck",
                desc: "Hela andfilén, hoisin glaze, mandarin pannkaka",
                price: "395 kr",
                tag: "Favorit",
                emoji: "🦆",
              },
              {
                name: "Pad Thai Royale",
                desc: "Wok-rörda risnoddlar med räkor, tofu och tamarind",
                price: "185 kr",
                tag: null,
                emoji: "🍲",
              },
              {
                name: "Matcha Soufflé",
                desc: "Varm soufflé med ceremonial grade matcha och vit choklad",
                price: "145 kr",
                tag: "Dessert",
                emoji: "🍵",
              },
            ].map((dish) => (
              <div
                key={dish.name}
                className="p-6 rounded-xl border card-hover relative overflow-hidden"
                style={{
                  background: "var(--dark-card)",
                  borderColor: "var(--border)",
                }}
              >
                {dish.tag && (
                  <span
                    className="absolute top-4 right-4 text-xs px-2 py-1 rounded-full font-semibold"
                    style={{
                      background: "rgba(201,169,110,0.15)",
                      color: "var(--gold)",
                      border: "1px solid rgba(201,169,110,0.3)",
                    }}
                  >
                    {dish.tag}
                  </span>
                )}
                <span className="text-3xl block mb-3">{dish.emoji}</span>
                <h3 className="font-semibold text-lg mb-2">{dish.name}</h3>
                <p className="text-sm mb-4 leading-relaxed" style={{ color: "var(--muted)" }}>
                  {dish.desc}
                </p>
                <p className="font-bold" style={{ color: "var(--gold)" }}>
                  {dish.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CTA SECTION
      ═══════════════════════════════════════════ */}
      <section
        className="py-24 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, var(--dark-nav) 0%, var(--dark-elevated) 100%)",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div className="max-w-2xl mx-auto">
          <span className="text-5xl block mb-6">✦</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Redo för en{" "}
            <span style={{ color: "var(--gold)" }}>minnesvärd kväll</span>?
          </h2>
          <p className="mb-10 text-lg" style={{ color: "var(--muted)" }}>
            Boka ditt bord idag och låt oss ta hand om resten.
            15 bord · Två sittningar · Varje kväll
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/Booking" className="btn-gold text-base px-10 py-4 animate-goldGlow">
              Boka Bord Nu
            </Link>
            <Link href="/Contact" className="btn-ghost text-base px-10 py-4">
              Frågor? Kontakta oss
            </Link>
          </div>
          <p className="mt-8 text-xs" style={{ color: "var(--muted)" }}>
            📞 070-235 46 71 · ✉️ soyamazing@info.se
          </p>
    </div>
      </section>
    </>
  );
 }
