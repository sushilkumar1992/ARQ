/**
 * CENTRAL IMAGE REGISTRY
 * ----------------------------------------------------------------------------
 * Every image URL used across the site lives here so they can be swapped in
 * one place. They currently point at Unsplash's CDN (real architecture /
 * interior / lifestyle photography). To use your own licensed assets, drop
 * them in /public and replace the URLs below with e.g. "/assets/tower-01.jpg".
 *
 * `u()` keeps the Unsplash query params consistent and lets us tune width/quality.
 */
const u = (id, w = 1600, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`

export const images = {
  // Hero / atmosphere fallbacks
  heroVilla: '/assets/hero/villa.png',
  heroSkyline: u('photo-1512453979798-5ea266f8880c', 2400, 80),
  heroFallback: u('photo-1582407947304-fd86f028f716', 2400, 80),

  // About
  aboutPrimary: u('photo-1545324418-cc1a3fa10c00', 1400),
  aboutSecondary: u('photo-1486406146926-c627a92ad1ab', 1200),

  // Featured developments
  dev1: u('photo-1545324418-cc1a3fa10c00', 1400),
  dev2: u('photo-1600585154340-be6161a56a0c', 1400),
  dev3: u('photo-1600596542815-ffad4c1539a9', 1400),
  dev4: u('photo-1512917774080-9991f1c4c750', 1400),

  // Signature communities
  commWaterfront: u('photo-1507525428034-b723cf961d3e', 1400),
  commDowntown: u('photo-1449824913935-59a10b8d2000', 1400),
  commGolf: u('photo-1587174486073-ae5e5cff23aa', 1400),
  commBusiness: u('photo-1486406146926-c627a92ad1ab', 1400),
  commVillas: u('photo-1613490493576-7fde63acd811', 1400),
  commSmart: u('photo-1558036117-15d82a90b9b1', 1400),

  // Architecture section
  arch1: u('photo-1487958449943-2429e8be8625', 1600),
  arch2: u('photo-1470723710355-95304d8aece4', 1200),
  arch3: u('photo-1564013799919-ab600027ffc6', 1200),

  // Lifestyle storytelling
  lifestyle1: u('photo-1571896349842-33c89424de2d', 2000),
  lifestyle2: u('photo-1540541338287-41700207dee6', 1400),
  lifestyle3: u('photo-1584132967334-10e028bd69f7', 1400),
  lifestyle4: u('photo-1582719478250-c89cae4dc85b', 1400),

  // Testimonials — portraits
  person1: u('photo-1560250097-0b93528c311a', 400),
  person2: u('photo-1573497019940-1c28c88b4f3e', 400),
  person3: u('photo-1507003211169-0a1dd7228f2d', 400),
  person4: u('photo-1580489944761-15a19d654956', 400),
}

export default images
