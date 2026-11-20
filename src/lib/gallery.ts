export type GalleryCat = 'sub' | 'tel' | 'geo' | 'mech' | 'civ' | 'sol';
export type GalleryItem = { src: string; cat: GalleryCat; cap: string; loc: string; w: number; h: number };

export const GALLERY_FILTERS: { key: 'all' | GalleryCat; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'sub', label: 'Substations' },
  { key: 'tel', label: 'Telecom and OFC' },
  { key: 'geo', label: 'Geotechnical' },
  { key: 'mech', label: 'Mechanical and towers' },
  { key: 'civ', label: 'Roads and civil' },
  { key: 'sol', label: 'Solar and EV' },
];

export const GALLERY: GalleryItem[] = [
 {
  "src": "/images/sub-site-wide.jpg",
  "cat": "sub",
  "cap": "Substation yard under construction",
  "loc": "Rahatgaon, Maharashtra",
  "w": 1100,
  "h": 825
 },
 {
  "src": "/images/sub-switchgear.jpg",
  "cat": "sub",
  "cap": "Switchgear on a cast foundation",
  "loc": "Rahatgaon, Maharashtra",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/sub-structure-a.jpg",
  "cat": "sub",
  "cap": "Steel structure erected on foundations",
  "loc": "Rahatgaon, Maharashtra",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/rahat-control-room.jpg",
  "cat": "sub",
  "cap": "Control room building",
  "loc": "Rahatgaon, Maharashtra",
  "w": 744,
  "h": 546
 },
 {
  "src": "/images/rahat-team.jpg",
  "cat": "sub",
  "cap": "Site team",
  "loc": "Rahatgaon, Maharashtra",
  "w": 741,
  "h": 556
 },
 {
  "src": "/images/rahat-foundations-b.jpg",
  "cat": "sub",
  "cap": "Equipment foundation pads",
  "loc": "Rahatgaon, Maharashtra",
  "w": 741,
  "h": 553
 },
 {
  "src": "/images/rahat-transformer-truck.jpg",
  "cat": "sub",
  "cap": "Transformer delivered to site",
  "loc": "Rahatgaon, Maharashtra",
  "w": 817,
  "h": 606
 },
 {
  "src": "/images/rahat-panel.jpg",
  "cat": "sub",
  "cap": "Transformer panel on site",
  "loc": "Rahatgaon, Maharashtra",
  "w": 460,
  "h": 567
 },
 {
  "src": "/images/rahat-excavation.jpg",
  "cat": "sub",
  "cap": "Foundation excavation",
  "loc": "Rahatgaon, Maharashtra",
  "w": 454,
  "h": 562
 },
 {
  "src": "/images/ofc-01.jpg",
  "cat": "tel",
  "cap": "Fibre splicing at height",
  "loc": "OFC network works",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/ofc-02.jpg",
  "cat": "tel",
  "cap": "Joint closure installation",
  "loc": "OFC network works",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/ofc-04.jpg",
  "cat": "tel",
  "cap": "Splicing a fibre joint closure",
  "loc": "OFC network works",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/ofc-07.jpg",
  "cat": "tel",
  "cap": "Aerial cable work",
  "loc": "OFC network works",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/ofc-09.jpg",
  "cat": "tel",
  "cap": "Joint closure with splice trays",
  "loc": "OFC network works",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/th-team.jpg",
  "cat": "tel",
  "cap": "Project team",
  "loc": "OFC project, Thailand",
  "w": 409,
  "h": 553
 },
 {
  "src": "/images/th-pole.jpg",
  "cat": "tel",
  "cap": "Aerial OFC work",
  "loc": "OFC project, Thailand",
  "w": 453,
  "h": 601
 },
 {
  "src": "/images/tower-site-a.jpg",
  "cat": "tel",
  "cap": "Telecom tower with equipment shelter",
  "loc": "Telecom tower site",
  "w": 619,
  "h": 1100
 },
 {
  "src": "/images/tower-site-b.jpg",
  "cat": "tel",
  "cap": "Tower base and foundation",
  "loc": "Telecom tower site",
  "w": 1100,
  "h": 825
 },
 {
  "src": "/images/geo-nashik-rig.jpg",
  "cat": "geo",
  "cap": "Borehole drilling rig",
  "loc": "Nashik, Maharashtra",
  "w": 525,
  "h": 704
 },
 {
  "src": "/images/geo-cores-a.jpg",
  "cat": "geo",
  "cap": "Core samples in the sample box",
  "loc": "Nashik, Maharashtra",
  "w": 799,
  "h": 616
 },
 {
  "src": "/images/geo-mohal.jpg",
  "cat": "geo",
  "cap": "Borehole site",
  "loc": "Mohal, Himachal Pradesh",
  "w": 941,
  "h": 698
 },
 {
  "src": "/images/geo-kashwari.jpg",
  "cat": "geo",
  "cap": "Borehole with site team",
  "loc": "Kashwari, Himachal Pradesh",
  "w": 524,
  "h": 686
 },
 {
  "src": "/images/geo-tharali-cores.jpg",
  "cat": "geo",
  "cap": "Core samples with borehole marker",
  "loc": "Tharali, Uttarakhand",
  "w": 526,
  "h": 700
 },
 {
  "src": "/images/mech-pumps-blue.jpg",
  "cat": "mech",
  "cap": "Pump assemblies",
  "loc": "Mechanical works",
  "w": 163,
  "h": 250
 },
 {
  "src": "/images/mech-vertical-row.jpg",
  "cat": "mech",
  "cap": "Line of vertical pump units",
  "loc": "Mechanical works",
  "w": 568,
  "h": 250
 },
 {
  "src": "/images/mech-columns.jpg",
  "cat": "mech",
  "cap": "Pump column pipes",
  "loc": "Mechanical works",
  "w": 385,
  "h": 216
 },
 {
  "src": "/images/mech-bends.jpg",
  "cat": "mech",
  "cap": "Fabricated discharge bends",
  "loc": "Mechanical works",
  "w": 385,
  "h": 216
 },
 {
  "src": "/images/mech-axial-pump.jpg",
  "cat": "mech",
  "cap": "Large pump unit",
  "loc": "Mechanical works",
  "w": 396,
  "h": 233
 },
 {
  "src": "/images/mech-vertical-pumps.jpg",
  "cat": "mech",
  "cap": "Vertical pumps with motors",
  "loc": "Mechanical works",
  "w": 460,
  "h": 244
 },
 {
  "src": "/images/mech-flanges.jpg",
  "cat": "mech",
  "cap": "Flanges and pipe spools",
  "loc": "Mechanical works",
  "w": 357,
  "h": 275
 },
 {
  "src": "/images/mech-motor.jpg",
  "cat": "mech",
  "cap": "Pump motor assembly",
  "loc": "Mechanical works",
  "w": 277,
  "h": 262
 },
 {
  "src": "/images/tower-erection.jpg",
  "cat": "mech",
  "cap": "Transmission tower erection",
  "loc": "Tower works",
  "w": 296,
  "h": 268
 },
 {
  "src": "/images/tower-complete.jpg",
  "cat": "mech",
  "cap": "Completed transmission tower",
  "loc": "Tower works",
  "w": 288,
  "h": 299
 },
 {
  "src": "/images/tower-crew.jpg",
  "cat": "mech",
  "cap": "Site crew at a tower location",
  "loc": "Tower works",
  "w": 195,
  "h": 268
 },
 {
  "src": "/images/road-agwanpur.jpg",
  "cat": "civ",
  "cap": "Bitumen road construction, PWD",
  "loc": "Agwanpur, Uttar Pradesh",
  "w": 525,
  "h": 697
 },
 {
  "src": "/images/road-parikshitgarh.jpg",
  "cat": "civ",
  "cap": "Road works, PWD",
  "loc": "Parikshitgarh, Uttar Pradesh",
  "w": 494,
  "h": 693
 },
 {
  "src": "/images/road-mawana.jpg",
  "cat": "civ",
  "cap": "Road works with JCB",
  "loc": "Mawana, Uttar Pradesh",
  "w": 501,
  "h": 681
 },
 {
  "src": "/images/civil-pump-house.jpg",
  "cat": "civ",
  "cap": "Pump house structure",
  "loc": "Civil works",
  "w": 554,
  "h": 389
 },
 {
  "src": "/images/civil-foundation.jpg",
  "cat": "civ",
  "cap": "Foundation reinforcement and shuttering",
  "loc": "Civil works",
  "w": 495,
  "h": 394
 },
 {
  "src": "/images/civil-intake.jpg",
  "cat": "civ",
  "cap": "Intake structure",
  "loc": "Civil works",
  "w": 714,
  "h": 415
 },
 {
  "src": "/images/civil-tower-structure.jpg",
  "cat": "civ",
  "cap": "Tall structure under construction",
  "loc": "Civil works",
  "w": 422,
  "h": 400
 },
 {
  "src": "/images/tn-tractor.jpg",
  "cat": "civ",
  "cap": "Material movement on site",
  "loc": "Tamil Nadu",
  "w": 450,
  "h": 604
 },
 {
  "src": "/images/tn-pole-base.jpg",
  "cat": "civ",
  "cap": "Pole foundation",
  "loc": "Tamil Nadu",
  "w": 451,
  "h": 601
 },
 {
  "src": "/images/ev-ambedkarnagar.jpg",
  "cat": "sol",
  "cap": "EV charging station groundwork, Adani Group",
  "loc": "Ambedkar Nagar, Uttar Pradesh",
  "w": 1100,
  "h": 609
 },
 {
  "src": "/images/ev-basti.jpg",
  "cat": "sol",
  "cap": "EV charging station groundwork, Adani Group",
  "loc": "Basti, Uttar Pradesh",
  "w": 384,
  "h": 679
 },
 {
  "src": "/images/solar-roof-a.jpg",
  "cat": "sol",
  "cap": "5 kW rooftop solar structure",
  "loc": "Rooftop solar",
  "w": 1100,
  "h": 619
 },
 {
  "src": "/images/solar-roof-b.jpg",
  "cat": "sol",
  "cap": "PV modules installed on the roof",
  "loc": "Rooftop solar",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/solar-roof-c.jpg",
  "cat": "sol",
  "cap": "Mounting structure and conduit",
  "loc": "Rooftop solar",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/solar-pump.jpg",
  "cat": "sol",
  "cap": "Solar array",
  "loc": "Solar installation",
  "w": 686,
  "h": 531
 }
];
