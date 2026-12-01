export const SCOPE_TITLE = '33/11 kV AIS outdoor substation: scope of work';
export const SCOPE_INTRO = 'Project configuration: 33/11 kV air-insulated (AIS) outdoor substation with one 5 MVA power transformer.';

export const SCOPE_CIVIL = [
  'Site survey and soil investigation to establish ground conditions and foundation design.',
  'Site clearing, earthwork excavation, filling, backfilling, levelling and compaction as per approved drawings.',
  'PCC and RCC works, including reinforcement, shuttering, concreting and curing for all foundations and structures.',
  'Foundations for the 5 MVA power transformer (RCC, embedded steel, foundation bolts and rails), 33 kV outdoor equipment, and 11 kV equipment and switchgear panels.',
  'RCC cable trenches with precast covers, underground cable ducts, crossings and supports, with drainage and cable protection.',
  'Equipment support structures: RCC foundations, embedded plates, anchor bolts and structural steel.',
  'Control room building: foundation, RCC structure, brickwork, roofing, flooring, plastering, doors, windows and finishing.',
  'Boundary wall, fencing, main entrance gate, internal access roads and stormwater drainage.',
  'Painting, waterproofing and protective coating for buildings, foundations and steel structures.',
];

export const SCOPE_ELECTRICAL = [
  '33 kV incoming line and bay equipment: isolators with earth switches, circuit breakers, CTs, PTs and lightning arresters, erected and connected as per approved drawings.',
  'One 5 MVA, 33/11 kV power transformer, including transportation, positioning, installation and accessories such as radiators, conservator tank, bushings, cooling fans and marshalling box.',
  '11 kV switchgear: VCB panels, outgoing feeder panels with protection relays and metering, and the complete 11 kV busbar system.',
  'LT AC and DC distribution panels, with the battery bank and battery charger system.',
  'Control, protection relay and metering panels, with associated monitoring equipment.',
  'Power and control cables: laying, dressing, glanding, ferruling, termination, identification and testing.',
  'Substation earthing system (earth mat, electrodes and equipment earthing) and lightning protection (masts, down conductors and earthing).',
  'Yard illumination and building lighting: poles, LED fixtures, wiring, switches and accessories.',
  'Testing: protection relay secondary injection and settings, transformer and equipment tests (insulation resistance, winding resistance, transformation ratio and contact resistance), and interlocking and functional checks.',
  'Pre-commissioning checks, final inspections, charging and commissioning, so the substation is ready for safe operation.',
];

export const SCOPE_MANAGEMENT = [
  'Daily and weekly progress reports covering civil and electrical activities, with manpower, material and equipment records.',
  'Work to approved drawings, technical specifications and quality standards, backed by inspection reports and testing certificates.',
  'Coordination with the client, consultant and project management team for inspections and approvals.',
  'Completion of pending works and rectifications before final handover.',
];

export const SCOPE_NOTE =
  'All civil and electrical work is executed as per approved drawings, BOQ, technical specifications, applicable IS standards, CEA regulations and relevant utility requirements.';

export type Equipment = { name: string; intro: string; functions?: string[]; image?: string; alt?: string };

export const EQUIPMENT: Equipment[] = [
  {
    name: '33 kV incoming busbar',
    image: 'sub-eq-busbar.png',
    alt: '33 kV incoming busbar and insulators on a steel gantry',
    intro:
      'The 33 kV incoming busbar is the main conductor that receives power from the 33 kV incoming feeder and distributes it to the power transformer and other 33 kV bays.',
    functions: [
      'Receives the incoming 33 kV power supply.',
      'Distributes power to the 33/11 kV power transformer and other 33 kV circuits.',
      'Provides a common connection point between the incoming feeder and substation bays.',
      'Designed to carry the required continuous current and short-circuit current.',
      'Connected with VCB, CT, PT, isolator and LA as per the substation arrangement.',
    ],
  },
  {
    name: '33 kV lightning arrester',
    image: 'sub-eq-lightning-arrester.png',
    alt: '33 kV lightning arresters on a steel structure above the transformer bay',
    intro: 'A 33 kV lightning arrester (LA) protects 33 kV substation equipment from lightning and switching overvoltage and surges.',
    functions: [
      'Diverts high-voltage surges safely to earth.',
      'Protects the power transformer, VCB, CT, PT, isolator and busbar.',
      'Limits overvoltage to a safe level.',
      'Protects against lightning strikes and switching surges.',
      'Installed between the 33 kV phase and earth.',
    ],
  },
  {
    name: '5 MVA transformer',
    image: 'sub-eq-transformer-5mva.png',
    alt: '5 MVA power transformer in the substation yard',
    intro: 'A 5 MVA transformer steps down the voltage from 33 kV to 11 kV for distribution to feeders.',
    functions: [
      'Steps down 33 kV supply to 11 kV.',
      'Supplies power to multiple 11 kV outgoing feeders.',
      'Provides electrical isolation between the 33 kV and 11 kV systems.',
      'Supports continuous power distribution up to its rated 5 MVA capacity.',
      'Works with VCB, CT, PT, protection relays and other substation equipment.',
    ],
  },
  {
    name: '11 kV VCB',
    image: 'sub-eq-vcb.png',
    alt: '11 kV vacuum circuit breaker on a steel support structure',
    intro: 'An 11 kV vacuum circuit breaker (VCB) is used for switching and protection of the 11 kV electrical system.',
    functions: [
      'Switches 11 kV incoming and outgoing feeders on and off.',
      'Trips automatically on short circuit, overcurrent and earth fault.',
      'Protects transformers, feeders and other substation equipment.',
      'Works with CTs, PTs and protection relays.',
      'Provides local and remote on/off control.',
      'Provides trip and close status indication.',
      'Provides electrical and mechanical interlocking for safe operation.',
      'Allows safe isolation of the circuit during maintenance.',
    ],
  },
  {
    name: '11 kV PT',
    image: 'sub-eq-pt.png',
    alt: '11 kV potential transformer on a galvanised steel frame',
    intro:
      'A potential transformer (PT), also called a voltage transformer (VT), steps down the 11 kV voltage to a safe, measurable low voltage for metering and protection.',
    functions: [
      'Measures 11 kV system voltage.',
      'Provides voltage input to protection relays.',
      'Supplies voltage to metering instruments.',
      'Used for bus voltage indication.',
      'Helps with under-voltage and over-voltage protection.',
      'Provides electrical isolation between the HT system and control and metering circuits.',
    ],
  },
  {
    name: '11 kV isolator',
    image: 'sub-eq-isolator.png',
    alt: '11 kV isolator on a galvanised steel structure and concrete foundations',
    intro: 'An 11 kV isolator (disconnector) physically isolates an 11 kV circuit for safe maintenance and inspection.',
    functions: [
      'Isolates the 11 kV feeder or equipment from the supply.',
      'Provides a visible isolation gap for safety.',
      'Used for maintenance of VCB, transformer, busbar and feeder equipment.',
      'Operated only when the circuit is de-energised or at no load.',
      'Can be fitted with an earth switch for safe earthing of the isolated circuit.',
      'Provides electrical and mechanical interlocking with the VCB where required.',
    ],
  },
  {
    name: '11 kV CT, isolator with earth switch and CRP panel',
    image: 'sub-eq-ct-crp.png',
    alt: 'Isolator with earth switch and a control panel box in the switch yard',
    intro:
      'The 11 kV CT is used for current measurement and protection of the feeder, and feeds protection relays, metering and indication. The isolator with earth switch isolates the circuit for maintenance and earths it through the integrated earth switch. The control and relay protection (CRP) panel controls, protects, monitors and operates the 11 kV and 33 kV substation equipment.',
    functions: [
      'Controls VCB/breaker on, off and trip operations.',
      'Receives signals from CT, PT, isolator and other field equipment.',
      'Provides overcurrent and earth fault protection through protection relays.',
      'Provides metering, indication and alarm.',
      'Provides local and remote control and status indication.',
      'Interlocks the switching equipment for safe operation.',
      'Transfers electrical parameters and status signals to the SCADA/control system, where applicable.',
    ],
  },
  {
    name: 'Pipe earthing',
    image: 'sub-eq-earthing.png',
    alt: 'Earthing arrangement in the substation yard',
    intro: 'Pipe earthing provides a safe path for fault and leakage current to flow into the ground, protecting people and electrical equipment.',
    functions: [
      'Provides effective earthing for electrical equipment.',
      'Safely dissipates fault and leakage current into the earth.',
      'Helps protect against electric shock.',
      'Provides a low-resistance path for lightning and surge current.',
      'Used for earthing of transformers, panels, structures, LA, VCB and other substation equipment.',
    ],
  },
  {
    name: 'Control room panels',
    image: 'sub-eq-control-room-panels.png',
    alt: 'Inside the substation control room',
    intro: 'The control room houses the panels used to operate and monitor the substation.',
    functions: [
      '33 kV CRP panel: control, protection, metering, indication and operation of 33 kV equipment such as VCB, CT, PT and isolator.',
      'Indication panel: visual indication of the status of breakers, isolators, transformer and other equipment.',
      'AC/DC panel: distribution of AC and DC auxiliary power to CRP panels, VCBs, protection relays, indications, lighting and control circuits.',
      'Transformer tap changer (OLTC) panel: controls the transformer output voltage by changing the tap position, automatically or manually.',
    ],
  },
  {
    name: 'AC/DC distribution, indication and marshalling box',
    image: 'sub-eq-marshalling-box.png',
    alt: 'Three AC/DC distribution boxes mounted on a frame in the switch yard',
    intro:
      'A common AC and DC distribution and interconnection point (busbar arrangement) for all CRP panels, supplied, installed, wired and terminated with copper busbars, terminals, fuses or MCBs, indication lamps, links and cable glands.',
  },
  {
    name: '100 kVA transformer: cable supply and termination',
    image: 'sub-eq-100kva-termination.png',
    alt: 'Power cable terminated on the bushings of a 100 kVA transformer',
    intro:
      'Supply, installation, termination and glanding of the power cable from the 100 kVA transformer to the control room, switch yard and store room, with cable glands, lugs, gland plates, dressing and earthing.',
  },
];
