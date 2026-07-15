import classes from './Testimonials.module.css';

const testimonials = [
  {
    quote:
      '“Biasanya cari kos itu keliling seharian. Sekarang tinggal filter harga dan fasilitas, langsung ketemu yang cocok.”',
    name: 'R.',
    role: 'Mahasiswa, Jakarta Barat',
  },
  {
    quote:
      '“Bisa chat pemilik duluan sebelum survei jadi nggak buang waktu ke tempat yang ternyata sudah penuh.”',
    name: 'D.',
    role: 'Karyawan swasta, Depok',
  },
  {
    quote:
      '“Foto kamarnya sesuai aslinya, jadi pas datang nggak kaget. Proses pindah juga lebih cepat.”',
    name: 'S.',
    role: 'Pekerja lepas, Tangerang',
  },
];

export function Testimonials() {
  return (
    <section id="testimoni" className={classes.section}>
      <div className={classes.head}>
        <div className={classes.kicker}>Testimoni</div>
        <h2 className={classes.heading}>Cerita dari pengguna Kontrakin</h2>
      </div>

      <div className={classes.grid}>
        {testimonials.map((t) => (
          <div key={t.name} className={`${classes.card} glass`}>
            <div className={classes.quote}>{t.quote}</div>
            <div className={classes.person}>
              <div className={classes.avatar}>{t.name}</div>
              <div>
                <div className={classes.name}>{t.name}</div>
                <div className={classes.role}>{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
