import classes from './HowItWorks.module.css';

const steps = [
  {
    n: '01',
    title: 'Cari',
    text: 'Masukkan lokasi atau area tujuan — dekat kampus, kantor, atau titik mana pun.',
  },
  {
    n: '02',
    title: 'Bandingkan',
    text: 'Lihat harga, fasilitas, dan foto asli dari tiap kos atau kontrakan pilihanmu.',
  },
  {
    n: '03',
    title: 'Hubungi',
    text: 'Chat langsung dengan pemilik untuk tanya ketersediaan dan syarat sewa.',
  },
  {
    n: '04',
    title: 'Pindah',
    text: 'Sepakati dan pindah ke tempat tinggal barumu tanpa drama.',
  },
];

export function HowItWorks() {
  return (
    <section id="cara-kerja" className={classes.section}>
      <div className={classes.kicker}>Cara kerja</div>
      <h2 className={classes.heading}>Empat langkah dari cari sampai pindah</h2>

      <div className={classes.steps}>
        {steps.map((s) => (
          <div key={s.n} className={`${classes.step} glass`}>
            <div className={classes.num}>{s.n}</div>
            <div className={classes.stepTitle}>{s.title}</div>
            <div className={classes.stepText}>{s.text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
