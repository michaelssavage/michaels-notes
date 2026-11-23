CREATE TABLE websites (
  id          TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  category    TEXT NOT NULL,
  url         TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT ''
);

INSERT INTO websites (id, name, category, url, description) VALUES
  ('i-cant-afford-this-but-maybe-she-can', 'I Can''t Afford This But Maybe She Can', 'home', 'https://www.icantaffordthisbutmaybeshecan.com/', 'design objects by independent designers'),
  ('seven-store', 'Seven Store', 'clothes', 'https://www.sevenstore.com/', 'clothes'),
  ('nude-project', 'Nude Project', 'clothes', 'https://nude-project.com', 'clothes'),
  ('blacksmith-store', 'Blacksmith Store', 'clothes', 'https://www.blacksmith-store.com/', 'jumpers'),
  ('create-store', 'Create Store', 'kitchen', 'https://create-store.com', 'crockery'),
  ('kaotiko', 'Kaotiko', 'clothes', 'https://www.kaotikobcn.com/', 'shoes / tops'),
  ('twothirds', 'Twothirds', 'clothes', 'https://Twothirds.com', 'scandinavian tops'),
  ('fleek-brand', 'Fleek Brand', 'clothes', 'https://fleekbrand.com', 'oversized tees'),
  ('flamingos-life', 'Flamingos Life', 'shoes', 'https://flamingoslife.com', 'portuguese shoes'),
  ('hobibear', 'Hobibear', 'shoes', 'https://hobibear.es', 'shoes'),
  ('grow-old', 'Grow Old', 'clothes', 'https://growoldbcn.com/', 'portuguese tops'),
  ('ementas-b', 'Ementas B', 'clothes', 'https://ementasb.com/', 'portuguese tops'),
  ('els-ximplets', 'Els Ximplets', 'clothes', 'https://elsximplets.com/', 'Funny Catalan tops'),
  ('vasha', 'Vasha', 'clothes', 'https://vasha.live', 'catalan tops'),
  ('casa-pampa', 'Casa Pampa', 'home', 'https://casapampa.net', 'creative plants'),
  ('posthog', 'Posthog', 'clothes', 'https://posthog.com/merch', 'merch'),
  ('hollister', 'Hollister', 'clothes', 'https://hollister.com', 'clothes'),
  ('pco', 'P&Co', 'clothes', 'https://pand.co/', 'clothes'),
  ('beetle-moses', 'Beetle Moses', 'books', 'https://beetlemoses.bigcartel.com/', 'comic strips'),
  ('patagonia', 'Patagonia', 'clothes', 'https://www.patagonia.com/home/', 'clothes'),
  ('afends', 'Afends', 'food & drink', 'https://afends.com/', 'Australian lifestyle brand'),
  ('g-adventures', 'G Adventures', 'travel', 'https://www.gadventures.com/', 'travel groups'),
  ('last-minute', 'Last Minute', 'travel', 'https://www.lastminute.com/', 'cheap travel packages'),
  ('sunny-souls', 'Sunny Souls', 'clothes', 'https://sunnysouls.ie/', 'Marino wool gilets'),
  ('bikila', 'Bikila', 'clothes', 'https://bikila.com/', 'Running and trekking shoes');
