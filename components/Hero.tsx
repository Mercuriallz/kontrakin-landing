'use client';

import { Button, Text } from '@mantine/core';
import { IconBrandGooglePlay, IconMapPin, IconHome2 } from '@tabler/icons-react';
import classes from './Hero.module.css';
import { PLAY_STORE_URL } from './constants';

function KeyTag({
  className,
  title,
  location,
  price,
  badge,
}: {
  className: string;
  title: string;
  location: string;
  price: string;
  badge: string;
}) {
  return (
    <div className={`${classes.tag} ${className} glass`}>
      <div className={classes.hole} />
      <div className={classes.photo}>
        <IconHome2 size={30} stroke={1.4} />
      </div>
      <div className={classes.tagTitle}>{title}</div>
      <div className={classes.tagLoc}>
        <IconMapPin size={13} stroke={1.6} />
        {location}
      </div>
      <div className={classes.tagFooter}>
        <span className={classes.tagPrice}>{price}</span>
        <span className={classes.badge}>{badge}</span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <div className={classes.wrap}>
      <div className={classes.glowLeft} />
      <div className={classes.glowRight} />
      <div className={`${classes.dots} dot-grid`} />

      <section id="top" className={classes.section}>
        <div>
          <span className={classes.eyebrow}>Kos &amp; kontrakan, satu aplikasi</span>
          <h1 className={classes.title}>
            Kunci kamar barumu,
            <br />
            <span className={classes.titleAccent}>tinggal satu ketukan.</span>
          </h1>
          <Text className={classes.subtitle}>
            Kontrakin mengubah cara kamu cari tempat tinggal — foto asli, harga
            pasti, dan kontak pemilik langsung, tanpa calo dan tanpa nunggu
            lama.
          </Text>
          <div className={classes.ctaRow}>
            <Button
              component="a"
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              size="md"
              radius="xl"
              leftSection={<IconBrandGooglePlay size={18} />}
            >
              Unduh di Google Play
            </Button>
            <Button component="a" href="#fitur" size="md" radius="xl" variant="subtle" color="gray">
              Lihat fitur
            </Button>
          </div>

          <div className={classes.trustRow}>
            <div className={classes.avatars}>
              <div className={classes.avatar} />
              <div className={classes.avatar} />
              <div className={classes.avatar} />
            </div>
            <span className={classes.trustText}>
              Dipakai pencari kos &amp; kontrakan di berbagai kota
            </span>
          </div>
        </div>

        <div className={classes.stage}>
          <div className={classes.ring} />
          <KeyTag
            className={classes.tagBack}
            title="Kos Melati Residence"
            location="Kemanggisan, Jakbar"
            price="Rp850rb/bln"
            badge="Tersedia"
          />
          <KeyTag
            className={classes.tagMid}
            title="Kontrakan Anggrek 2"
            location="Cipete, Jaksel"
            price="Rp2,4jt/bln"
            badge="Baru"
          />
          <KeyTag
            className={classes.tagFront}
            title="Kos Griya Asri"
            location="Margonda, Depok"
            price="Rp700rb/bln"
            badge="Tersedia"
          />
        </div>
      </section>
    </div>
  );
}
