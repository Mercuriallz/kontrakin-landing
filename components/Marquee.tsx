import classes from './Marquee.module.css';

const cities = [
  'Jakarta',
  'Bandung',
  'Surabaya',
  'Yogyakarta',
  'Depok',
  'Malang',
  'Semarang',
  'Tangerang',
];

export function Marquee() {
  const items = [...cities, ...cities];

  return (
    <div className={classes.wrap}>
      <div className={classes.track}>
        {items.map((city, i) => (
          <span className={classes.item} key={`${city}-${i}`}>
            <span className={classes.dot} />
            Tersedia di {city}
          </span>
        ))}
      </div>
    </div>
  );
}
