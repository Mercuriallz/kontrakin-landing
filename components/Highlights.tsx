import { IconClockHour4, IconRoute, IconWallet, IconShieldCheck, IconUserCheck, IconEyeOff } from '@tabler/icons-react';
import classes from './Highlights.module.css';

export function Highlights() {
  return (
    <section className={classes.section}>
      <div className={classes.row}>
        <div className={classes.text}>
          <div className={classes.kicker}>Kenapa Kontrakin</div>
          <h2 className={classes.heading}>
            Waktu keliling cari kos itu waktu yang bisa kamu pakai untuk hal lain
          </h2>
          <p className={classes.body}>
            Rata-rata pencari kos datang survei ke 5–6 tempat sebelum menemukan
            yang cocok — banyak yang bahkan sudah penuh saat tiba di lokasi.
            Kontrakin memindahkan proses itu ke ponselmu: bandingkan harga,
            fasilitas, dan foto dulu, baru datang ke yang benar-benar pas.
          </p>
        </div>
        <div className={`${classes.visual} glass`}>
          <div className={classes.pillList}>
            <div className={classes.pill}>
              <IconRoute size={18} className={classes.pillIcon} />
              Bandingkan lokasi tanpa keliling
            </div>
            <div className={classes.pill}>
              <IconClockHour4 size={18} className={classes.pillIcon} />
              Lihat ketersediaan sebelum survei
            </div>
            <div className={classes.pill}>
              <IconWallet size={18} className={classes.pillIcon} />
              Harga transparan, tanpa biaya tersembunyi
            </div>
          </div>
        </div>
      </div>

      <div className={`${classes.row} ${classes.reverse}`}>
        <div className={classes.text}>
          <div className={classes.kicker}>Aman &amp; Terpercaya</div>
          <h2 className={classes.heading}>Setiap listing melalui proses verifikasi</h2>
          <p className={classes.body}>
            Kontrakin memverifikasi data pemilik dan properti sebelum tampil di
            aplikasi, dan kamu chat langsung dengan pemilik tanpa perantara —
            jadi kamu tahu persis dengan siapa kamu bertransaksi.
          </p>
        </div>
        <div className={`${classes.visual} glass`}>
          <div className={classes.pillList}>
            <div className={classes.pill}>
              <IconUserCheck size={18} className={classes.pillIcon} />
              Data pemilik terverifikasi
            </div>
            <div className={classes.pill}>
              <IconShieldCheck size={18} className={classes.pillIcon} />
              Listing dicek sebelum tayang
            </div>
            <div className={classes.pill}>
              <IconEyeOff size={18} className={classes.pillIcon} />
              Nomor pribadimu tetap privat
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
