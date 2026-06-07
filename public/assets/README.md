# Site images — drop your files here

Anything inside the `public/` folder is served from the **site root**. So a file at:

```
public/assets/developments/aurora-bay.jpg
```

is referenced in code as:

```
/assets/developments/aurora-bay.jpg
```

(Note: no `public` in the URL, and always start with a leading `/`.)

---

## How to use your own image

1. Copy your image into the matching subfolder below.
2. Open `src/data/images.js`.
3. Replace the `u('...')` value for that key with your path string.

**Example** — to set the first development image:

```js
// before (Unsplash)
dev1: u('photo-1545324418-cc1a3fa10c00', 1400),

// after (your file at public/assets/developments/aurora-bay.jpg)
dev1: '/assets/developments/aurora-bay.jpg',
```

You can mix and match — keep some Unsplash URLs and override only the ones you have.

---

## Where each image appears (key → suggested file)

### `hero/`
| key in images.js | suggested filename | used for |
|---|---|---|
| `heroSkyline`  | `hero/skyline.jpg`  | hero/atmosphere fallback |
| `heroFallback` | `hero/fallback.jpg` | hero fallback background |

### `about/`
| key | suggested filename | used for |
|---|---|---|
| `aboutPrimary`   | `about/primary.jpg`   | About section — large image |
| `aboutSecondary` | `about/secondary.jpg` | About section — inset image |

### `developments/`
| key | suggested filename | used for |
|---|---|---|
| `dev1` | `developments/aurora-bay.jpg`     | Aurora Bay Residences |
| `dev2` | `developments/monarch-tower.jpg`  | The Monarch Tower |
| `dev3` | `developments/selene-villas.jpg`  | Selene Villas |
| `dev4` | `developments/vertex-suites.jpg`  | Vertex Business Suites |

### `communities/`
| key | suggested filename | used for |
|---|---|---|
| `commWaterfront` | `communities/waterfront.jpg` | Waterfront Living |
| `commDowntown`   | `communities/downtown.jpg`   | Downtown Residences |
| `commGolf`       | `communities/golf.jpg`       | Golf Communities |
| `commBusiness`   | `communities/business.jpg`   | Urban Business Districts |
| `commVillas`     | `communities/villas.jpg`     | Luxury Villas |
| `commSmart`      | `communities/smart.jpg`      | Smart Communities |

### `architecture/`
| key | suggested filename | used for |
|---|---|---|
| `arch1` | `architecture/design.jpg`         | Design Philosophy |
| `arch2` | `architecture/sustainability.jpg` | Sustainability |
| `arch3` | `architecture/smart-living.jpg`   | Smart Living |

### `lifestyle/`
| key | suggested filename | used for |
|---|---|---|
| `lifestyle1` | `lifestyle/hero.jpg`       | Lifestyle section hero |
| `lifestyle2` | `lifestyle/waterfront.jpg` | Waterfront Experiences |
| `lifestyle3` | `lifestyle/wellness.jpg`   | Wellness Amenities |
| `lifestyle4` | `lifestyle/community.jpg`  | Community Spaces |

### `people/`
| key | suggested filename | used for |
|---|---|---|
| `person1` | `people/alexander-reed.jpg`  | Testimonial portrait |
| `person2` | `people/layla-haddad.jpg`    | Testimonial portrait |
| `person3` | `people/marcus-whitfield.jpg`| Testimonial portrait |
| `person4` | `people/noor-al-farsi.jpg`   | Testimonial portrait |

---

## Tips
- **Formats:** `.jpg`/`.webp` for photos, `.png` for graphics with transparency, `.svg` for logos. `.webp` gives the smallest files.
- **Sizes:** full-width images ~1600–2400px wide; cards ~1400px; portraits ~400–600px square.
- **Filenames:** lowercase, no spaces (use hyphens). Spaces work but make URLs messy.
- After replacing paths in `images.js`, the dev server hot-reloads automatically.
