'use client';

import { Accordion } from '@mantine/core';
import classes from './Faq.module.css';

const faqs = [
  {
    q: 'Apakah Kontrakin gratis digunakan?',
    a: 'Ya. Mengunduh dan mencari kos atau kontrakan di Kontrakin sepenuhnya gratis untuk pencari hunian.',
  },
  {
    q: 'Bagaimana Kontrakin memverifikasi listing?',
    a: 'Setiap listing baru melalui pengecekan data pemilik dan properti sebelum ditampilkan, sehingga informasi yang kamu lihat lebih bisa dipercaya.',
  },
  {
    q: 'Apakah nomor kontak saya akan dibagikan ke pemilik?',
    a: 'Percakapan berlangsung melalui chat dalam aplikasi. Kamu yang memutuskan kapan membagikan kontak pribadi ke pemilik.',
  },
  {
    q: 'Kota mana saja yang sudah tersedia?',
    a: 'Kontrakin terus menambah cakupan area. Cek ketersediaan kos dan kontrakan di kotamu langsung lewat aplikasi.',
  },
  {
    q: 'Bagaimana jika kamar yang saya minati sudah penuh?',
    a: 'Status ketersediaan diperbarui oleh pemilik secara langsung, dan kamu bisa menyimpan beberapa pilihan sekaligus sebagai cadangan.',
  },
];

export function Faq() {
  return (
    <section id="faq" className={classes.section}>
      <div className={classes.head}>
        <div className={classes.kicker}>FAQ</div>
        <h2 className={classes.heading}>Pertanyaan yang sering ditanyakan</h2>
      </div>

      <Accordion
        variant="separated"
        radius="lg"
        chevronPosition="right"
        classNames={{
          item: classes.item,
          control: classes.control,
          panel: classes.panel,
          content: classes.content,
          chevron: classes.chevron,
        }}
      >
        {faqs.map((f) => (
          <Accordion.Item key={f.q} value={f.q} className="glass">
            <Accordion.Control>{f.q}</Accordion.Control>
            <Accordion.Panel>{f.a}</Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </section>
  );
}
