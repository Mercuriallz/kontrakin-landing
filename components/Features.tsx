import {
  IconMapPinSearch,
  IconAdjustmentsHorizontal,
  IconPhoto,
  IconMessageCircle,
  IconBookmarks,
  IconRefresh,
} from '@tabler/icons-react';
import classes from './Features.module.css';

const features = [
  {
    icon: IconMapPinSearch,
    title: 'Cari berdasarkan lokasi',
    text: 'Temukan kos dan kontrakan di sekitar kampus, kantor, atau titik mana pun yang kamu tentukan.',
  },
  {
    icon: IconAdjustmentsHorizontal,
    title: 'Filter lengkap',
    text: 'Saring pilihan berdasarkan harga, tipe kamar, dan fasilitas seperti AC, kamar mandi dalam, hingga WiFi.',
  },
  {
    icon: IconPhoto,
    title: 'Foto & detail asli',
    text: 'Lihat kondisi kamar dan lingkungan sekitar sebelum memutuskan untuk survei langsung.',
  },
  {
    icon: IconMessageCircle,
    title: 'Chat langsung ke pemilik',
    text: 'Tanyakan ketersediaan dan syarat sewa langsung ke pemilik, tanpa perantara.',
  },
  {
    icon: IconBookmarks,
    title: 'Bandingkan pilihan',
    text: 'Simpan beberapa kos dan kontrakan favorit, lalu bandingkan sebelum memutuskan.',
  },
  {
    icon: IconRefresh,
    title: 'Info ketersediaan terbaru',
    text: 'Status kamar diperbarui pemilik langsung, jadi kamu tidak buang waktu ke tempat yang sudah penuh.',
  },
];

export function Features() {
  return (
    <section id="fitur" className={classes.section}>
      <div className={classes.head}>
        <div className={classes.kicker}>Fitur</div>
        <h2 className={classes.heading}>Semua yang kamu butuhkan untuk pindah dengan tenang</h2>
        <p className={classes.desc}>
          Dari pencarian sampai deal dengan pemilik, Kontrakin merapikan setiap
          langkahnya dalam satu aplikasi.
        </p>
      </div>

      <div className={classes.grid}>
        {features.map((f) => (
          <div key={f.title} className={`${classes.card} glass`}>
            <div className={classes.iconWrap}>
              <f.icon size={22} stroke={1.6} />
            </div>
            <div className={classes.cardTitle}>{f.title}</div>
            <div className={classes.cardText}>{f.text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
