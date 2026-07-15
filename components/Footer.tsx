import { IconBrandInstagram, IconBrandTiktok, IconBrandWhatsapp } from '@tabler/icons-react';
import classes from './Footer.module.css';

export function Footer() {
  return (
    <footer className={classes.footer}>
      <div className={classes.inner}>
        <div className={classes.logo}>Kontrakin</div>
        <div className={classes.links}>
          <a href="#fitur" className={classes.link}>
            Fitur
          </a>
          <a href="#cara-kerja" className={classes.link}>
            Cara Kerja
          </a>
          <a href="#faq" className={classes.link}>
            FAQ
          </a>
        </div>
        <div className={classes.social}>
          <a href="#" className={classes.socialLink} aria-label="Instagram">
            <IconBrandInstagram size={18} />
          </a>
          <a href="#" className={classes.socialLink} aria-label="TikTok">
            <IconBrandTiktok size={18} />
          </a>
          <a href="#" className={classes.socialLink} aria-label="WhatsApp">
            <IconBrandWhatsapp size={18} />
          </a>
        </div>
        <div className={classes.copy}>© 2026 Kontrakin. Semua hak dilindungi.</div>
      </div>
    </footer>
  );
}
