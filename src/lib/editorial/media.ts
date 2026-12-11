/**
 * Temporary Phase 01 editorial photography registry.
 *
 * IMPORTANT:
 * - These images are temporary moodboard/campaign references from Pexels & Unsplash.
 * - They must NEVER be represented as official SANCTUM garments or purchasable SKUs.
 * - Replace entries here once official SANCTUM campaign & Shopify assets are shot.
 */

export interface EditorialPhoto {
  id: string;
  src: string;
  alt: string;
  objectPosition?: string;
  monochrome?: boolean;
  caption?: string;
}

export const EDITORIAL_MEDIA = {
  heroLead: {
    id: "hero-lead",
    src: "https://images.pexels.com/photos/15127546/pexels-photo-15127546/free-photo-of-a-man-in-black-sweatshirt-and-sunglasses.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Model in oversized ribbed black hoodie and matching wide-leg trousers leaning against dark corrugated steel",
    objectPosition: "50% 22%",
    monochrome: false,
    caption: "Editorial Mood — Heavyweight Ribbed Silhouette",
  },
  heroDetail: {
    id: "hero-detail",
    src: "https://images.unsplash.com/photo-1618022325802-7e5e732d97a1?auto=format&fit=crop&w=1400&q=85",
    alt: "Close-up of heavy matte black cotton fabric folds and shadows",
    objectPosition: "50% 50%",
    monochrome: false,
    caption: "Textile Study — Matte Cotton Weight",
  },
  statementPortrait: {
    id: "statement-portrait",
    src: "https://images.pexels.com/photos/7561206/pexels-photo-7561206.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Editorial fashion model framed amidst stark white architectural sculptures",
    objectPosition: "50% 25%",
    monochrome: true,
    caption: "Editorial Study — Form & Negative Space",
  },
  collectionColonnade: {
    id: "collection-colonnade",
    src: "https://images.unsplash.com/photo-1787172234138-fd16a1c377d3?auto=format&fit=crop&w=1600&q=85",
    alt: "Model wearing long black belted coat standing inside a brutalist concrete colonnade",
    objectPosition: "50% 30%",
    monochrome: true,
    caption: "Campaign Reference — Concrete Colonnade",
  },
  collectionStreetMono: {
    id: "collection-street-mono",
    src: "https://images.pexels.com/photos/12212135/pexels-photo-12212135.png?auto=compress&cs=tinysrgb&w=1400",
    alt: "Monochrome street editorial of model in oversized black leather jacket and knitwear",
    objectPosition: "50% 20%",
    monochrome: true,
    caption: "Street Study — Oversized Outerwear",
  },
  editorialWide: {
    id: "editorial-wide",
    src: "https://images.unsplash.com/photo-1577593886307-6f6c37f421e9?auto=format&fit=crop&w=1800&q=85",
    alt: "Back view of hooded figure in black outerwear inside an architectural passage",
    objectPosition: "50% 42%",
    monochrome: true,
    caption: "Nocturnal Passage — Atmospheric Reference",
  },
  editorialShadowWalk: {
    id: "editorial-shadow-walk",
    src: "https://images.pexels.com/photos/15968866/pexels-photo-15968866/free-photo-of-model-posing-in-white-pants-and-leather-jacket.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Monochrome street portrait of model in dark jacket and wide bone trousers with sharp shadows",
    objectPosition: "50% 20%",
    monochrome: true,
    caption: "Monochrome Contrast — Shadow Study",
  },
  philosophyTwill: {
    id: "philosophy-twill",
    src: "https://images.unsplash.com/photo-1675784332655-675d1a1ddcf6?auto=format&fit=crop&w=1400&q=85",
    alt: "Macro detail of heavyweight charcoal diagonal twill fabric weave",
    objectPosition: "50% 50%",
    monochrome: true,
    caption: "Surface Detail — Charcoal Twill Weave",
  },
  philosophyBoxyTee: {
    id: "philosophy-boxy-tee",
    src: "https://images.pexels.com/photos/30415871/pexels-photo-30415871/free-photo-of-stylish-individual-in-outdoor-setting.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Model wearing heavyweight black boxy t-shirt and utility cargo trousers",
    objectPosition: "50% 18%",
    monochrome: true,
    caption: "Silhouette Reference — Heavy Jersey & Utility",
  },
  archiveConcreteFacade: {
    id: "archive-concrete-facade",
    src: "https://images.unsplash.com/photo-1600513426483-054f645d1352?auto=format&fit=crop&w=1400&q=85",
    alt: "Dark architectural concrete grid facade",
    objectPosition: "50% 50%",
    monochrome: true,
    caption: "Architectural Grid Reference",
  },
  archiveConcreteGeometry: {
    id: "archive-concrete-geometry",
    src: "https://images.unsplash.com/photo-1547411233-4dc89dcffb51?auto=format&fit=crop&w=1400&q=85",
    alt: "Monochrome brutalist concrete building geometry",
    objectPosition: "50% 45%",
    monochrome: true,
    caption: "Brutalist Concrete Elevation",
  },
} as const satisfies Record<string, EditorialPhoto>;

