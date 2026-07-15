import classes from './Categories.module.css';

const categories = [
  {
    title: 'Kos Putra',
    image: '/images/kos-putra.png',
  },
  {
    title: 'Kos Putri',
    // TODO: ganti dengan foto kos putri asli — sementara pakai foto yang sama
    image: '/images/kos-putra.png',
  },
  {
    title: 'Kos Campur',
    image: '/images/kontrakan.png',
  },
  {
    title: 'Kontrakan & Rumah',
    image: '/images/kontrakan.png',
  },
];

export function Categories() {
  return (
    <section className={classes.section}>
      <div className={classes.head}>
        <div className={classes.kicker}>Kategori</div>
        <h2 className={classes.heading}>Apa pun kebutuhanmu, ada tempatnya</h2>
      </div>

      <div className={classes.grid}>
        {categories.map((c) => (
          <div key={c.title} className={classes.card}>
            <img src={c.image} alt={c.title} className={classes.image} />
            <div className={classes.overlay} />
            <span className={classes.pill}>{c.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
