export type GalleryCat = 'sub' | 'elec' | 'tel' | 'geo' | 'mech' | 'civ' | 'sol' | 'ev';
export type GalleryItem = { src: string; cat: GalleryCat; cap: string; loc: string; w: number; h: number };

export const GALLERY_FILTERS: { key: 'all' | GalleryCat; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'sub', label: 'Substations' },
  { key: 'elec', label: 'Electrical' },
  { key: 'tel', label: 'Telecom and OFC' },
  { key: 'geo', label: 'Geotechnical' },
  { key: 'mech', label: 'Mechanical' },
  { key: 'civ', label: 'Civil' },
  { key: 'sol', label: 'Solar' },
  { key: 'ev', label: 'EV' },
];

export const GALLERY: GalleryItem[] = [
 {
  "src": "/images/sub-site-wide.jpg",
  "cat": "sub",
  "cap": "Substation Yard Under Construction",
  "loc": "Rahatgaon, Maharashtra",
  "w": 1100,
  "h": 825
 },
 {
  "src": "/images/sub-switchgear.jpg",
  "cat": "sub",
  "cap": "Switchgear on a Cast Foundation",
  "loc": "Rahatgaon, Maharashtra",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/sub-structure-a.jpg",
  "cat": "sub",
  "cap": "Steel Structure Erected on Foundations",
  "loc": "Rahatgaon, Maharashtra",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/rahat-control-room.jpg",
  "cat": "sub",
  "cap": "Control Room Building",
  "loc": "Rahatgaon, Maharashtra",
  "w": 744,
  "h": 546
 },
 {
  "src": "/images/rahat-team.jpg",
  "cat": "sub",
  "cap": "Site Team",
  "loc": "Rahatgaon, Maharashtra",
  "w": 741,
  "h": 556
 },
 {
  "src": "/images/rahat-foundations-b.jpg",
  "cat": "sub",
  "cap": "Equipment Foundation Pads",
  "loc": "Rahatgaon, Maharashtra",
  "w": 741,
  "h": 553
 },
 {
  "src": "/images/rahat-transformer-truck.jpg",
  "cat": "sub",
  "cap": "Transformer Delivered to Site",
  "loc": "Rahatgaon, Maharashtra",
  "w": 817,
  "h": 606
 },
 {
  "src": "/images/rahat-panel.jpg",
  "cat": "sub",
  "cap": "Transformer Panel on Site",
  "loc": "Rahatgaon, Maharashtra",
  "w": 460,
  "h": 567
 },
 {
  "src": "/images/rahat-excavation.jpg",
  "cat": "sub",
  "cap": "Foundation Excavation",
  "loc": "Rahatgaon, Maharashtra",
  "w": 454,
  "h": 562
 },
 {
  "src": "/images/ofc-01.jpg",
  "cat": "tel",
  "cap": "Fibre Splicing at Height",
  "loc": "OFC network works",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/ofc-02.jpg",
  "cat": "tel",
  "cap": "Joint Closure Installation",
  "loc": "OFC network works",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/ofc-04.jpg",
  "cat": "tel",
  "cap": "Splicing a Fibre Joint Closure",
  "loc": "OFC network works",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/ofc-07.jpg",
  "cat": "tel",
  "cap": "Aerial Cable Work",
  "loc": "OFC network works",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/ofc-09.jpg",
  "cat": "tel",
  "cap": "Joint Closure with Splice Trays",
  "loc": "OFC network works",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/th-team.jpg",
  "cat": "tel",
  "cap": "Project Team",
  "loc": "OFC project, Thailand",
  "w": 409,
  "h": 553
 },
 {
  "src": "/images/th-pole.jpg",
  "cat": "tel",
  "cap": "Aerial OFC Work",
  "loc": "OFC project, Thailand",
  "w": 453,
  "h": 601
 },
 {
  "src": "/images/tower-site-a.jpg",
  "cat": "tel",
  "cap": "Telecom Tower with Equipment Shelter",
  "loc": "Telecom tower site",
  "w": 619,
  "h": 1100
 },
 {
  "src": "/images/tower-site-b.jpg",
  "cat": "tel",
  "cap": "Tower Base and Foundation",
  "loc": "Telecom tower site",
  "w": 1100,
  "h": 825
 },
 {
  "src": "/images/geo-nashik-rig-v2.jpg",
  "cat": "geo",
  "cap": "Borehole Drilling Rig",
  "loc": "Nashik, Maharashtra",
  "w": 525,
  "h": 704
 },
 {
  "src": "/images/geo-cores-a.jpg",
  "cat": "geo",
  "cap": "Core Samples in the Sample Box",
  "loc": "Nashik, Maharashtra",
  "w": 799,
  "h": 616
 },
 {
  "src": "/images/geo-mohal.jpg",
  "cat": "geo",
  "cap": "Borehole Site",
  "loc": "Mohal, Himachal Pradesh",
  "w": 941,
  "h": 698
 },
 {
  "src": "/images/geo-kashwari-v2.jpg",
  "cat": "geo",
  "cap": "Borehole with Site Team",
  "loc": "Kashwari, Himachal Pradesh",
  "w": 524,
  "h": 686
 },
 {
  "src": "/images/geo-tharali-cores.jpg",
  "cat": "geo",
  "cap": "Core Samples with Borehole Marker",
  "loc": "Tharali, Uttarakhand",
  "w": 526,
  "h": 700
 },
 {
  "src": "/images/mech-pumps-blue.jpg",
  "cat": "mech",
  "cap": "Pump Assemblies",
  "loc": "Mechanical works",
  "w": 163,
  "h": 250
 },
 {
  "src": "/images/mech-vertical-row.jpg",
  "cat": "mech",
  "cap": "Line of Vertical Pump Units",
  "loc": "Mechanical works",
  "w": 568,
  "h": 250
 },
 {
  "src": "/images/mech-columns.jpg",
  "cat": "mech",
  "cap": "Pump Column Pipes",
  "loc": "Mechanical works",
  "w": 385,
  "h": 216
 },
 {
  "src": "/images/mech-bends.jpg",
  "cat": "mech",
  "cap": "Fabricated Discharge Bends",
  "loc": "Mechanical works",
  "w": 385,
  "h": 216
 },
 {
  "src": "/images/mech-axial-pump.jpg",
  "cat": "mech",
  "cap": "Large Pump Unit",
  "loc": "Mechanical works",
  "w": 396,
  "h": 233
 },
 {
  "src": "/images/mech-vertical-pumps.jpg",
  "cat": "mech",
  "cap": "Vertical Pumps with Motors",
  "loc": "Mechanical works",
  "w": 460,
  "h": 244
 },
 {
  "src": "/images/mech-flanges.jpg",
  "cat": "mech",
  "cap": "Flanges and Pipe Spools",
  "loc": "Mechanical works",
  "w": 357,
  "h": 275
 },
 {
  "src": "/images/mech-motor.jpg",
  "cat": "mech",
  "cap": "Pump Motor Assembly",
  "loc": "Mechanical works",
  "w": 277,
  "h": 262
 },
 {
  "src": "/images/tower-erection.jpg",
  "cat": "mech",
  "cap": "Transmission Tower Erection",
  "loc": "Tower works",
  "w": 296,
  "h": 268
 },
 {
  "src": "/images/tower-complete.jpg",
  "cat": "mech",
  "cap": "Completed Transmission Tower",
  "loc": "Tower works",
  "w": 288,
  "h": 299
 },
 {
  "src": "/images/tower-crew.jpg",
  "cat": "mech",
  "cap": "Site Crew at a Tower Location",
  "loc": "Tower works",
  "w": 195,
  "h": 268
 },
 {
  "src": "/images/road-agwanpur.jpg",
  "cat": "civ",
  "cap": "Bitumen Road Construction, PWD",
  "loc": "Agwanpur, Uttar Pradesh",
  "w": 525,
  "h": 697
 },
 {
  "src": "/images/road-mawana.jpg",
  "cat": "civ",
  "cap": "Road Works with JCB",
  "loc": "Mawana, Uttar Pradesh",
  "w": 501,
  "h": 681
 },
 {
  "src": "/images/civil-pump-house.jpg",
  "cat": "civ",
  "cap": "Pump House Structure",
  "loc": "Civil works",
  "w": 554,
  "h": 389
 },
 {
  "src": "/images/civil-foundation.jpg",
  "cat": "civ",
  "cap": "Foundation Reinforcement and Shuttering",
  "loc": "Civil works",
  "w": 495,
  "h": 394
 },
 {
  "src": "/images/civil-intake.jpg",
  "cat": "civ",
  "cap": "Intake Structure",
  "loc": "Civil works",
  "w": 714,
  "h": 415
 },
 {
  "src": "/images/civil-tower-structure.jpg",
  "cat": "civ",
  "cap": "Tall Structure Under Construction",
  "loc": "Civil works",
  "w": 422,
  "h": 400
 },
 {
  "src": "/images/tn-tractor.jpg",
  "cat": "civ",
  "cap": "Material Movement on Site",
  "loc": "Tamil Nadu",
  "w": 450,
  "h": 604
 },
 {
  "src": "/images/tn-pole-base.jpg",
  "cat": "civ",
  "cap": "Pole Foundation",
  "loc": "Tamil Nadu",
  "w": 451,
  "h": 601
 },
 {
  "src": "/images/mivan-shuttering-3.png",
  "cat": "civ",
  "cap": "Mivan Shuttering, Row of Building Blocks",
  "loc": "Project site",
  "w": 919,
  "h": 510
 },
 {
  "src": "/images/mivan-shuttering-2.png",
  "cat": "civ",
  "cap": "Mivan Shuttering, Block Under Construction",
  "loc": "Project site",
  "w": 495,
  "h": 876
 },
 {
  "src": "/images/mivan-shuttering-4.png",
  "cat": "civ",
  "cap": "Mivan Shuttering Works",
  "loc": "Project site",
  "w": 940,
  "h": 536
 },
 {
  "src": "/images/mivan-shuttering-1.png",
  "cat": "civ",
  "cap": "Building Frame with Shuttering Supports",
  "loc": "Project site",
  "w": 940,
  "h": 529
 },
 {
  "src": "/images/civil-jjm-meghalaya-1.png",
  "cat": "civ",
  "cap": "Water Supply Structure, JJM Project",
  "loc": "Meghalaya",
  "w": 1247,
  "h": 682
 },
 {
  "src": "/images/civil-jjm-meghalaya-2.png",
  "cat": "civ",
  "cap": "Public Health Engineering Department Site, JJM Project",
  "loc": "Meghalaya",
  "w": 1617,
  "h": 785
 },
 {
  "src": "/images/civil-road-works-pwd.png",
  "cat": "civ",
  "cap": "Road Works, PWD",
  "loc": "Kampil, Hardoi, Meerut, Bareilly, Moradabad and Baghpat, Uttar Pradesh",
  "w": 940,
  "h": 884
 },
 {
  "src": "/images/civil-road-culvert.png",
  "cat": "civ",
  "cap": "Culvert Under Road Construction",
  "loc": "Road works",
  "w": 840,
  "h": 915
 },
 {
  "src": "/images/ayodhya-villas-foundation.png",
  "cat": "civ",
  "cap": "Foundation Works, Ayodhya Villas",
  "loc": "Ayodhya, Uttar Pradesh",
  "w": 940,
  "h": 570
 },
 {
  "src": "/images/ayodhya-villas.png",
  "cat": "civ",
  "cap": "Ayodhya Villas",
  "loc": "Ayodhya, Uttar Pradesh",
  "w": 940,
  "h": 554
 },
 {
  "src": "/images/pratham-foundation.png",
  "cat": "civ",
  "cap": "Pratham Education Foundation Building Under Construction",
  "loc": "Civil works",
  "w": 940,
  "h": 463
 },
 {
  "src": "/images/pratham-foundation-complete.png",
  "cat": "civ",
  "cap": "Pratham Education Foundation Building Completed",
  "loc": "Civil works",
  "w": 940,
  "h": 583
 },
 {
  "src": "/images/civil-g4-building-structure.png",
  "cat": "civ",
  "cap": "G+4 Building Structure",
  "loc": "Civil works",
  "w": 807,
  "h": 1096
 },
 {
  "src": "/images/civil-interior-ceiling.png",
  "cat": "civ",
  "cap": "Ganga Expressway Electric Works",
  "loc": "Ganga Expressway",
  "w": 527,
  "h": 357
 },
 {
  "src": "/images/civil-road-street-lights.png",
  "cat": "civ",
  "cap": "Ganga Expressway Street Lighting Work",
  "loc": "Ganga Expressway",
  "w": 312,
  "h": 301
 },
 {
  "src": "/images/civil-high-mast-pole.png",
  "cat": "civ",
  "cap": "High-Mast Light Pole on Ganga Expressway",
  "loc": "Ganga Expressway",
  "w": 287,
  "h": 446
 },
 {
  "src": "/images/ev-station-canopy.png",
  "cat": "ev",
  "cap": "EV Station Structure, Adani Group",
  "loc": "Pan India",
  "w": 902,
  "h": 508
 },
 {
  "src": "/images/ev-station.png",
  "cat": "ev",
  "cap": "EV Charging Station, Adani Group",
  "loc": "Pan India",
  "w": 931,
  "h": 522
 },
 {
  "src": "/images/ev-station-control-room.png",
  "cat": "ev",
  "cap": "EV Charging Station and Control Room, Adani Group",
  "loc": "Ambedkar Nagar, Uttar Pradesh",
  "w": 933,
  "h": 699
 },
 {
  "src": "/images/ev-station-final.png",
  "cat": "ev",
  "cap": "Completed EV Charging Station at Night, Adani Group",
  "loc": "Ambedkar Nagar, Uttar Pradesh",
  "w": 926,
  "h": 689
 },
 {
  "src": "/images/ev-orhar-station.png",
  "cat": "ev",
  "cap": "120 kW CCS2 DC Fast Charger, Adani Group",
  "loc": "Orhar, Uttar Pradesh",
  "w": 644,
  "h": 859
 },
 {
  "src": "/images/ev-orhar-station-dos-donts.png",
  "cat": "ev",
  "cap": "EV Charging Instructions Board, Adani Group",
  "loc": "Orhar, Uttar Pradesh",
  "w": 654,
  "h": 852
 },
 {
  "src": "/images/ev-ambedkarnagar.jpg",
  "cat": "ev",
  "cap": "EV Charging Station Groundwork, Adani Group",
  "loc": "Ambedkar Nagar, Uttar Pradesh",
  "w": 1100,
  "h": 609
 },
 {
  "src": "/images/ev-basti.jpg",
  "cat": "ev",
  "cap": "EV Charging Station Groundwork, Adani Group",
  "loc": "Basti, Uttar Pradesh",
  "w": 384,
  "h": 679
 },
 {
  "src": "/images/solar-meghalaya-jjm-1.png",
  "cat": "sol",
  "cap": "Ground-Mounted Solar Panels for the JJM Project",
  "loc": "Meghalaya",
  "w": 987,
  "h": 750
 },
 {
  "src": "/images/solar-meghalaya-jjm-2.png",
  "cat": "sol",
  "cap": "Rooftop Solar Panel Array",
  "loc": "Rooftop solar",
  "w": 1012,
  "h": 755
 },
 {
  "src": "/images/solar-meghalaya-jjm-3.png",
  "cat": "sol",
  "cap": "Solar Panel Installation on a Metal Roof",
  "loc": "Rooftop solar",
  "w": 977,
  "h": 745
 },
 {
  "src": "/images/solar-meghalaya-jjm-4.png",
  "cat": "sol",
  "cap": "Rooftop Solar Installation Team",
  "loc": "Rooftop solar",
  "w": 1445,
  "h": 886
 },
 {
  "src": "/images/solar-meghalaya-jjm-5.png",
  "cat": "sol",
  "cap": "Solar Panels Mounted on a Rooftop",
  "loc": "Rooftop solar",
  "w": 992,
  "h": 732
 },
 {
  "src": "/images/solar-roof-a.jpg",
  "cat": "sol",
  "cap": "5 kW Rooftop Solar Structure",
  "loc": "Rooftop solar",
  "w": 1100,
  "h": 619
 },
 {
  "src": "/images/solar-roof-b.jpg",
  "cat": "sol",
  "cap": "PV Modules Installed on the Roof",
  "loc": "Rooftop solar",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/solar-roof-c.jpg",
  "cat": "sol",
  "cap": "Mounting Structure and Conduit",
  "loc": "Rooftop solar",
  "w": 825,
  "h": 1100
 },
 {
  "src": "/images/solar-pump.jpg",
  "cat": "sol",
  "cap": "Solar Array",
  "loc": "Solar installation",
  "w": 686,
  "h": 531
 }
,
 {
  "src": "/images/elec-pole-erection-a.jpg",
  "cat": "elec",
  "cap": "Distribution Pole Erection",
  "loc": "Mallapuram, Tamil Nadu",
  "w": 660,
  "h": 757
 },
 {
  "src": "/images/elec-dtr-pole.jpg",
  "cat": "elec",
  "cap": "DTR Pole",
  "loc": "Madurai, Tamil Nadu",
  "w": 567,
  "h": 746
 },
 {
  "src": "/images/elec-pole-erection-c.jpg",
  "cat": "elec",
  "cap": "Pole Erection Works",
  "loc": "Mallapuram, Tamil Nadu",
  "w": 555,
  "h": 747
 },
 {
  "src": "/images/elec-pole-erection-b.jpg",
  "cat": "elec",
  "cap": "Lineman at Work on a Distribution Pole",
  "loc": "Mallapuram, Tamil Nadu",
  "w": 570,
  "h": 745
 },
 {
  "src": "/images/elec-pole-shifting.jpg",
  "cat": "elec",
  "cap": "Pole Shifting Works",
  "loc": "Manuthu, Tamil Nadu",
  "w": 585,
  "h": 736
 },
 {
  "src": "/images/sub-eq-transformer-5mva.png",
  "cat": "sub",
  "cap": "5 MVA Power Transformer",
  "loc": "33/11 KV substation",
  "w": 1090,
  "h": 612
 },
 {
  "src": "/images/sub-eq-busbar.png",
  "cat": "sub",
  "cap": "33 KV Incoming Busbar",
  "loc": "33/11 KV substation",
  "w": 1090,
  "h": 621
 },
 {
  "src": "/images/sub-eq-lightning-arrester.png",
  "cat": "sub",
  "cap": "33 KV Lightning Arresters",
  "loc": "33/11 KV substation",
  "w": 1102,
  "h": 622
 },
 {
  "src": "/images/sub-eq-marshalling-box.png",
  "cat": "sub",
  "cap": "AC/DC Distribution and Marshalling Boxes",
  "loc": "33/11 KV substation",
  "w": 1147,
  "h": 631
 },
 {
  "src": "/images/sub-eq-control-room-panels.png",
  "cat": "sub",
  "cap": "Control Room Panels",
  "loc": "33/11 KV substation",
  "w": 1072,
  "h": 611
 },
 {
  "src": "/images/elec-substation-tn-building.jpg",
  "cat": "sub",
  "cap": "Substation Structure",
  "loc": "Tamil Nadu",
  "w": 1246,
  "h": 702
 },
 {
  "src": "/images/elec-substation-tn-yard.jpg",
  "cat": "sub",
  "cap": "Substation Equipment Yard",
  "loc": "Tamil Nadu",
  "w": 1252,
  "h": 697
 },
 {
  "src": "/images/elec-substation-control-room.jpg",
  "cat": "elec",
  "cap": "Substation Control Building",
  "loc": "Rahatgaon, Maharashtra",
  "w": 1632,
  "h": 747
 }
];
