'use client';

import { Button } from '@mantine/core';
import { IconBrandGooglePlay } from '@tabler/icons-react';
import classes from './DownloadCta.module.css';
import { PLAY_STORE_URL } from './constants';

export function DownloadCta() {
  return (
    <div className={classes.wrap}>
      <div className={classes.card}>
        <div className={classes.dots} />
        <div className={classes.content}>
          <h2 className={classes.heading}>Siap menemukan hunian barumu?</h2>
          <p className={classes.text}>
            Unduh Kontrakin sekarang dan mulai cari kos atau kontrakan yang
            cocok untukmu, kapan saja dan di mana saja.
          </p>
          <Button
            component="a"
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            radius="xl"
            variant="white"
            color="brown"
            leftSection={<IconBrandGooglePlay size={20} />}
          >
            Unduh di Google Play
          </Button>
          <span className={classes.small}>Gratis · Tersedia untuk Android</span>
        </div>
      </div>
    </div>
  );
}
