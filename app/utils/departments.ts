import { Droplet, Plug } from '@lucide/vue'

/**
 * Parwani's two departments. They are top-level categories in the catalog (seeded in
 * server/db/seed.ts), so their pages, filters and breadcrumbs come from the category tree; this
 * file only adds what the tree doesn't hold: the theme, the mark and the navigation shortcuts.
 */
export interface DepartmentLink {
  label: string
  to: string
  /** For category tiles: a product image handle in public/images/products and a short line on what's inside. */
  image?: string
  blurb?: string
}
export interface DepartmentSection {
  label: string
  to: string
  links: DepartmentLink[]
}
export interface DepartmentLogo {
  src: string
  width: number
  height: number
}
export interface Department {
  handle: 'casa-sanitro' | 'electrowe'
  name: string
  /** The department's own logo (kept in its brand colours), in public/images. */
  logo: DepartmentLogo
  /** What the department sells, in a few words. */
  short: string
  description: string
  to: string
  icon: typeof Droplet
  /** Short links for the header's category bar. */
  nav: DepartmentLink[]
  sections: DepartmentSection[]
}

const cs = '/categories/casa-sanitro'
const ew = '/categories/electrowe'

export const DEPARTMENTS: Department[] = [
  {
    handle: 'casa-sanitro',
    name: 'Casa Sanitro',
    logo: { src: '/images/casa.svg', width: 636, height: 226 },
    short: 'Plumbing & electrical',
    description: 'Pipe and fittings, taps, sanitaryware, pumps and water heaters, plus cable, switches, lighting and distribution boards for the build.',
    to: cs,
    icon: Droplet,
    nav: [
      { label: 'Plumbing', to: `${cs}/plumbing` },
      { label: 'Electrical', to: `${cs}/electrical` },
    ],
    sections: [
      {
        label: 'Plumbing',
        to: `${cs}/plumbing`,
        links: [
          { label: 'Pipes & fittings', to: `${cs}/plumbing/pipes-fittings`, image: 'ppr-pipe-4m', blurb: 'PPR pipe and fittings' },
          { label: 'Taps & mixers', to: `${cs}/plumbing/taps-mixers`, image: 'basin-mixer-tap', blurb: 'Basin and sink mixers' },
          { label: 'Bathroom & sanitaryware', to: `${cs}/plumbing/sanitaryware`, image: 'close-coupled-wc', blurb: 'WCs, cisterns and seats' },
          { label: 'Pumps & water heaters', to: `${cs}/plumbing/pumps-water-heaters`, image: 'instant-shower-heater', blurb: 'Booster pumps, shower heaters' },
        ],
      },
      {
        label: 'Electrical',
        to: `${cs}/electrical`,
        links: [
          { label: 'Cables & wiring', to: `${cs}/electrical/cables-wiring`, image: 'twin-earth-cable-100m', blurb: 'Twin and earth, by the drum' },
          { label: 'Switches & sockets', to: `${cs}/electrical/switches-sockets`, image: 'smart-touch-switch', blurb: 'Smart and standard' },
          { label: 'Lighting', to: `${cs}/electrical/lighting`, image: 'led-panel-light-18w', blurb: 'LED panels and fittings' },
          { label: 'Distribution boards', to: `${cs}/electrical/distribution-boards`, image: 'consumer-unit-rcd', blurb: 'Consumer units, RCDs' },
        ],
      },
    ],
  },
  {
    handle: 'electrowe',
    name: 'Electrowe',
    logo: { src: '/images/electro-we.svg', width: 1940, height: 456 },
    short: 'Electronics & appliances',
    description: 'Air conditioners, fans, freezers and kitchen appliances, printers and monitors, TVs, and the UPS units and stabilisers that keep them running.',
    to: ew,
    icon: Plug,
    nav: [
      { label: 'Home appliances', to: `${ew}/home-appliances` },
      { label: 'Kitchen', to: `${ew}/kitchen-appliances` },
      { label: 'Office', to: `${ew}/office-electronics` },
      { label: 'TV & audio', to: `${ew}/tv-audio` },
      { label: 'Power & backup', to: `${ew}/power-backup` },
    ],
    sections: [
      {
        label: 'Appliances & electronics',
        to: ew,
        links: [
          { label: 'Home appliances', to: `${ew}/home-appliances`, image: 'inverter-split-ac', blurb: 'Air conditioners and fans' },
          { label: 'Kitchen appliances', to: `${ew}/kitchen-appliances`, image: 'microwave-oven-25l', blurb: 'Freezers and microwaves' },
          { label: 'Office electronics', to: `${ew}/office-electronics`, image: 'mono-laser-printer', blurb: 'Printers and monitors' },
          { label: 'TV & audio', to: `${ew}/tv-audio`, image: 'smart-tv-55', blurb: '4K smart TVs' },
          { label: 'Power & backup', to: `${ew}/power-backup`, image: 'ups-1500va', blurb: 'UPS, stabilisers, surge' },
        ],
      },
    ],
  },
]

/** The department a category handle belongs to (the department itself, a section or a leaf). */
export function departmentForCategory(handle: string): Department | undefined {
  return DEPARTMENTS.find(
    (d) => d.handle === handle || d.sections.some((s) => s.to.endsWith(`/${handle}`) || s.links.some((l) => l.to.endsWith(`/${handle}`))),
  )
}
