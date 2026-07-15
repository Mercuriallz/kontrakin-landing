'use client';

import { Button, Group } from '@mantine/core';
import { IconBrandGooglePlay } from '@tabler/icons-react';
import classes from './NavBar.module.css';
import { PLAY_STORE_URL } from './constants';

export function NavBar() {
  return (
    <header className={classes.header}>
      <div className={classes.inner}>
        <a href="#top" className={classes.logo}>
          <img src="/logo.png" alt="Logo Kontrakin" className={classes.logoImg} />
          Kontrakin
        </a>

        <Group className={classes.links}>
          <a href="#fitur" className={classes.link}>
            Fitur
          </a>
          <a href="#cara-kerja" className={classes.link}>
            Cara Kerja
          </a>
          <a href="#faq" className={classes.link}>
            FAQ
          </a>
        </Group>

        <Button
          component="a"
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          radius="xl"
          leftSection={<IconBrandGooglePlay size={16} />}
        >
          Unduh Aplikasi
        </Button>
      </div>
    </header>
  );
}
