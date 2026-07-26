"use client";

import { useEffect, useState } from "react";

const slides = [1, 2, 3, 4, 5, 6];
const categories = [
  "Tostovi",
  "Slatki tost",
  "Slane palačinke",
  "Slatke palačinke",
  "Američke palačinke",
  "Holandske palačinke",
  "Posno",
  "Dodaci",
];

type MenuItem = { name: string; ingredients?: string; price: number };

const menu: Record<string, MenuItem[]> = {
  "Tostovi": [
    { name: "Standard tost", ingredients: "Šunka, kačkavalj, majonez, kečap", price: 300 },
    { name: "Veliki tost", ingredients: "Šunka, kačkavalj, majonez, kečap", price: 350 },
    { name: "Hrono sendvič", ingredients: "Integralni baget, pečenica, sirni namaz, salata, kornišoni", price: 370 },
    { name: "Tost pečenica", ingredients: "Pečenica, pavlaka, kačkavalj, kečap, majonez", price: 400 },
    { name: "Francuski sendvič", ingredients: "Šunka, pavlaka, šampinjoni, majonez", price: 370 },
    { name: "Burger tost", ingredients: "Šunka, kačkavalj, pavlaka, zelena salata, burger sos, majonez", price: 440 },
    { name: "Kvatro tost", ingredients: "Šunka, pečenica, kulen, pavlaka, kačkavalj, kečap, majonez", price: 400 },
    { name: "Standard pečenica", ingredients: "Pečenica, kečap, pavlaka, majonez, kačkavalj", price: 330 },
    { name: "Kraški vrat", ingredients: "Kraški vrat, kačkavalj, kornišoni, zelena salata, topljeni sir, pavlaka, majonez", price: 410 },
    { name: "Dabl tost", ingredients: "Šunka, kačkavalj, pavlaka, majonez, šampinjoni", price: 440 },
    { name: "Dabl čiz", ingredients: "Pečenica, topljeni sir, kačkavalj, pavlaka, salata", price: 440 },
    { name: "XXL čiz tost", ingredients: "Šunka, pavlaka, kačkavalj, topljeni sir, zelena salata, kečap, majonez", price: 440 },
    { name: "La Has tost", ingredients: "Kulen, ajvar, kačkavalj, kečap, majonez", price: 430 },
    { name: "Domaćinski", ingredients: "Kajmak, pršuta, urnebes, kečap, slanina, kačkavalj, kornišoni", price: 650 },
  ],
  "Slatki tost": [
    { name: "Eurokrem", price: 260 },
    { name: "Pistaći", price: 390 },
    { name: "Nutela", price: 310 },
    { name: "Oreo", price: 350 },
    { name: "Kinder", price: 350 },
    { name: "Jafa", price: 350 },
    { name: "Rafaelo", price: 350 },
    { name: "Ferero", price: 350 },
  ],
  "Slane palačinke": [
    { name: "Slana 1", ingredients: "Pavlaka, šunka, kačkavalj", price: 390 },
    { name: "Slana 2", ingredients: "Pavlaka, pečenica, kačkavalj", price: 420 },
    { name: "Slana 3", ingredients: "Pavlaka, kulen, kačkavalj", price: 420 },
    { name: "Slana 4", ingredients: "Pavlaka, šunka, kačkavalj, šampinjoni", price: 420 },
    { name: "Slana 5", ingredients: "Pavlaka, ajvar, kačkavalj, šunka, krastavčići", price: 440 },
    { name: "Slana 6", ingredients: "Pavlaka, kulen, kačkavalj, krastavčići", price: 440 },
    { name: "Slana 7", ingredients: "Šunka, kačkavalj, krastavčići", price: 390 },
    { name: "Slana 8", ingredients: "Ajvar, pavlaka, kačkavalj, kulen, šampinjoni, masline", price: 440 },
    // PROVERITI SA CENOVNIKA — poslednji sastojak na stavci broj 9 nije čitak.
    { name: "Slana 9", ingredients: "Pavlaka, pečenica, topljeni sir, kačkavalj", price: 470 },
  ],
  "Slatke palačinke": [
    { name: "Eurokrem", price: 250 },
    { name: "Nutela", price: 300 },
    { name: "Ferero", price: 340 },
    { name: "Rafaelo", price: 340 },
    { name: "Kinder", price: 340 },
    { name: "Jafa", price: 340 },
    { name: "Oreo", price: 340 },
    { name: "Snikers", price: 340 },
    { name: "Pistaći", price: 380 },
    { name: "Dubai", price: 680 },
    { name: "Nutela – slana karamela", price: 660 },
    { name: "Hrskava karamela", price: 340 },
    { name: "Džem", price: 230 },
  ],
  "Američke palačinke": [
    { name: "Eurokrem", price: 460 },
    { name: "Nutela", price: 460 },
    { name: "Ferero", price: 460 },
    { name: "Rafaelo", price: 460 },
    { name: "Kinder", price: 460 },
    { name: "Oreo", price: 460 },
    { name: "Jafa", price: 460 },
    { name: "Snikers", price: 460 },
    { name: "Pistaći", price: 560 },
    { name: "Dubai", price: 800 },
    { name: "Hrskava karamela", price: 460 },
  ],
  "Holandske palačinke": [
    { name: "Eurokrem", price: 370 },
    { name: "Nutela", price: 370 },
    { name: "Ferero", price: 370 },
    { name: "Rafaelo", price: 370 },
    { name: "Kinder", price: 370 },
    { name: "Jafa", price: 370 },
    { name: "Oreo", price: 370 },
    { name: "Snikers", price: 370 },
    { name: "Pistaći", price: 470 },
    { name: "Dubai", price: 520 },
    { name: "Hrskava karamela", price: 370 },
  ],
  "Posno": [
    { name: "Posni krem", price: 260 },
    { name: "Tunjevina", ingredients: "Tunjevina, masline, posni kačkavalj, šećerac, kečap", price: 350 },
    { name: "Kikiriki puter", ingredients: "Kikiriki puter, kečap, masline, posni kačkavalj", price: 350 },
    { name: "Susam namaz", ingredients: "Namaz od susama, kečap, masline, posni kačkavalj", price: 350 },
    { name: "Posna palačinka – džem", price: 230 },
    { name: "Posna palačinka – posni krem", price: 250 },
    { name: "Posna palačinka – posna Nutela", price: 290 },
    { name: "Posna Plazma", price: 70 },
  ],
  "Dodaci": [
    { name: "Plazma", price: 70 },
    { name: "Plazma u mleku", price: 100 },
    { name: "Višnja", price: 80 },
    { name: "Malina", price: 80 },
    { name: "Banana", price: 80 },
  ],
};

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [category, setCategory] = useState(categories[0]);

  useEffect(() => {
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % slides.length),
      5000,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main>
      <header className="topbar">
        <a href="#pocetna" className="brand" aria-label="La Has početna">
          <img src="/logo.jpg" alt="" />
          <span>LA_HAS</span>
        </a>
        <nav aria-label="Glavna navigacija">
          <a href="#meni">Meni</a>
          <a href="#radno-vreme">Radno vreme</a>
          <a href="#lokacija">Lokacija</a>
        </nav>
        <a className="nav-call" href="tel:069639689">069 639 689</a>
      </header>

      <section id="pocetna" className="hero">
        <div className="slides" aria-hidden="true">
          {slides.map((image, index) => (
            <div
              key={image}
              className={`slide ${index === slide ? "active" : ""}`}
              style={{ backgroundImage: `url('/pal-${image}.jpg')` }}
            />
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>Lazarevački has</h1>
          <p className="hero-copy">
            Tostovi, palačinke i sendviči koji stižu na tvoju adresu.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="tel:069639689">Pozovi odmah <span>→</span></a>
            <a className="button secondary" href="#meni">Pogledaj meni</a>
          </div>
          <div className="hero-note">
            <span className="dot" /> Dostava na adresu · Lazarevac
          </div>
        </div>
        <div className="slide-dots" aria-label="Slajdovi">
          {slides.map((image, index) => (
            <button
              key={image}
              className={index === slide ? "active" : ""}
              onClick={() => setSlide(index)}
              aria-label={`Prikaži fotografiju ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <section className="section offer">
        <div className="section-heading">
          <p className="kicker">ŠTA NUDIMO</p>
          <h2>Za svaki trenutak gladi.</h2>
          <p>Od hrskavih tostova do bogatih palačinki — pripremamo sveže, pakujemo pažljivo i donosimo brzo.</p>
        </div>
        <div className="offer-grid">
          <article><h3>Slano</h3><p>Tostovi i slane palačinke za konkretan obrok.</p></article>
          <article><h3>Slatko</h3><p>Klasične, američke i holandske palačinke.</p></article>
          <article><h3>Dostava</h3><p>Tvoj omiljeni ukus stiže pravo na adresu.</p></article>
        </div>
      </section>

      <section id="meni" className="section menu-section">
        <div className="section-heading centered">
          <p className="kicker">DIGITALNI MENI</p>
          <h2>Izaberi svoj favorit.</h2>
          <p>Odaberi kategoriju, zatim nas pozovi za naručivanje.</p>
        </div>
        <div className="category-tabs" role="tablist" aria-label="Kategorije menija">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
              role="tab"
              aria-selected={category === item}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="menu-panel" role="tabpanel">
          <div className="menu-panel-heading">
            <div>
              <p className="kicker">KATEGORIJA</p>
              <h3>{category}</h3>
            </div>
            <span>{menu[category].length} stavki</span>
          </div>
          <div className="menu-grid">
            {menu[category].map((item) => (
              <article className="menu-item" key={`${category}-${item.name}`}>
                <div>
                  <h4>{item.name}</h4>
                  {item.ingredients && <p>{item.ingredients}</p>}
                </div>
                <strong>{item.price} <small>RSD</small></strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section order">
        <div className="section-heading centered">
          <p className="kicker">KAKO NARUČITI</p>
          <h2>Tri koraka do uživanja.</h2>
        </div>
        <div className="steps">
          <article>
            <span className="step-icon">M</span>
            <small>PRONAĐI FAVORITA</small>
            <h3>Izaberi iz menija</h3>
            <p>Prelistaj kategorije i odaberi svoj slani ili slatki favorit.</p>
            <a href="#meni">Otvori meni →</a>
          </article>
          <article className="step-featured">
            <span className="step-icon">☎</span>
            <small>NARUČI TELEFONOM</small>
            <h3>Pozovi nas</h3>
            <p>Kaži nam šta želiš i odmah potvrđujemo tvoju porudžbinu.</p>
            <a href="tel:069639689">069 639 689 →</a>
          </article>
          <article>
            <span className="step-icon">⌂</span>
            <small>TI BIRAŠ</small>
            <h3>Preuzimanje ili dostava</h3>
            <p>Pokupi porudžbinu u lokalu ili sačekaj da stigne na adresu.</p>
            <a href="#lokacija">Pogledaj lokaciju →</a>
          </article>
        </div>
      </section>

      <section id="radno-vreme" className="section hours">
        <div className="hours-copy">
          <p className="kicker">RADNO VREME</p>
          <h2>Tu smo kad ogladniš.</h2>
          <p>Porudžbine primamo telefonom tokom celog radnog vremena.</p>
          <a className="button primary" href="tel:069639689">Pozovi i naruči</a>
        </div>
        <div className="hours-card">
          <div><span>Ponedeljak – Četvrtak</span><strong>08:00 – 23:00</strong></div>
          <div><span>Petak</span><strong>08:00 – 00:00</strong></div>
          <div><span>Subota</span><strong>08:00 – 00:00</strong></div>
          <div><span>Nedelja</span><strong>09:00 – 23:00</strong></div>
        </div>
      </section>

      <section id="lokacija" className="section location">
        <div className="location-card">
          <p className="kicker">PRONAĐI NAS</p>
          <h2>Voke Savića 1</h2>
          <p>Lazarevac 11550</p>
          <a href="https://www.google.com/maps/search/?api=1&query=Voke+Savica+1%2C+Lazarevac+11550" target="_blank" rel="noreferrer">
            Otvori u Google mapama →
          </a>
        </div>
        <iframe
          title="La Has lokacija na mapi"
          src="https://www.google.com/maps?q=Voke%20Savica%201%2C%20Lazarevac%2011550&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <footer>
        <div className="footer-brand">
          <img src="/logo.jpg" alt="La Has" />
          <div>
            <strong>La_Has</strong>
            <p>Sveže, brzo i ukusno.</p>
            <a className="instagram-cta" href="https://www.instagram.com/laa_has/" target="_blank" rel="noreferrer">
              Instagram · @laa_has →
            </a>
          </div>
        </div>
        <div><small>TELEFON</small><a href="tel:069639689">069 639 689</a></div>
        <div><small>ADRESA</small><p>Voke Savića 1, Lazarevac 11550</p></div>
        <p className="copyright">© 2026 La_Has</p>
      </footer>

      <a className="sticky-call" href="tel:069639689"><span>☎</span> Pozovi i naruči</a>
    </main>
  );
}
