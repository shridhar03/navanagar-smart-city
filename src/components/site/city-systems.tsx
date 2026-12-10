const ITEMS = [
  {
    body: "A 1.4 km tram loop links all three towers to the metro, with protected cycle lanes on every boulevard.",
    icons: ["tram", "bike"],
    image: { alt: "A tram passing a tree-lined cycle lane at dusk", src: "assets/img/mobility.webp" },
    key: "move",
    title: "Move without a car",
  },
  {
    body: "Rooftop solar and roof gardens on every tower, with rainwater stored for the park.",
    icons: ["solar", "water"],
    image: { alt: "Solar panels beside a roof garden and pond at sunset", src: "assets/img/energy-roof.webp" },
    key: "energy",
    title: "Powered from the roof",
  },
  {
    body: "Fibre to every home, app-based entry and building sensors that flag leaks before you notice them.",
    icons: ["network", "shield"],
    key: "connected",
    title: "Connected and secure",
  },
  {
    body: "Twelve acres of shaded paths, water mirrors and play lawns sit between the towers.",
    icons: ["leaf"],
    image: { alt: "Residents walking through the podium park in the evening", src: "assets/img/podium-park.webp" },
    key: "park",
    title: "A park at your lift door",
  },
] as const;

export function CitySystems() {
  return (
    <section className="nv-city" id="city" aria-labelledby="city-title">
      <p className="nv-eyebrow">The smart city</p>
      <h2 id="city-title" className="nv-h2">Built to run itself, quietly.</h2>
      <div className="nv-bento">
        {ITEMS.map((item) => (
          <article key={item.key} className="nv-bento__cell" data-cell={item.key}>
            {"image" in item ? (
              <img className="nv-bento__img" src={item.image.src} alt={item.image.alt} loading="lazy" width={1200} height={904} />
            ) : null}
            <div className="nv-bento__copy">
              <div className="nv-bento__icons">
                {item.icons.map((name) => (
                  <img key={name} src={`assets/icons/${name}.png`} alt="" width={32} height={32} />
                ))}
              </div>
              <h3 className="nv-h3">{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
