const FACTS = [
  { label: "Residential towers", value: "3" },
  { label: "Homes", value: "528" },
  { label: "Acres of park", value: "12" },
  { label: "Tram loop", value: "1.4 km" },
  { label: "Rooftop solar", value: "2.6 MW" },
];

export function Masterplan() {
  return (
    <section className="nv-master" id="masterplan" aria-labelledby="master-title">
      <img
        className="nv-master__img"
        src="assets/img/masterplan.webp"
        alt="Aerial view of the district: three towers, a central park with a water channel, a tram line and solar roofs"
        loading="lazy"
        width={1800}
        height={1007}
      />
      <div className="nv-master__copy">
        <h2 id="master-title" className="nv-h2">One district, planned end to end.</h2>
        <p className="nv-lede">Homes, transit, energy and green space were designed together, so daily life needs fewer trips and less fuel.</p>
      </div>
      <dl className="nv-facts">
        {FACTS.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd className="nv-mono">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
