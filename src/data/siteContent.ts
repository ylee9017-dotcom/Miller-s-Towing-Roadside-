export const BUSINESS = {
  name: "Miller's Towing & Roadside",
  brandShort: "Miller's Towing",
  phone: '(614) 555-0194',
  trackingPhonePlaceholder: '(614) 555-0148',
  city: 'Columbus',
  state: 'OH',
  cityState: 'Columbus, OH',
  county: 'Franklin County',
  mainHighways: 'I-70, I-71, I-270, US-23 & SR-315',
  neighborhoods: 'Short North, German Village, Clintonville, Franklinton & Easton',
  landmarks: 'Scioto Mile, Nationwide Arena, Ohio State Campus & John Glenn Airport',
  destinationCity: 'Cincinnati',
  address: '1140 W Mound St, Columbus, OH 43223',
  etaMinutes: '25',
  licensedAndInsured: 'Yes',
  licenseLine: 'PUCO #184920-T · USDOT #3948120',
  paymentMethods: 'Visa, Mastercard, Amex, Discover, Apple Pay & Cash',
  startingRate: '$85 hook-up + $4.50/mi',
  googleRating: '4.9 (284 reviews)',
  googleReviewUrl: 'https://maps.google.com/?q=1140+W+Mound+St,+Columbus,+OH+43223',
  googleMapEmbedUrl: '',
  formEndpoint: '/api/dispatch-request',
  lastUpdated: 'December 18, 2026',
  email: 'dispatch@millerstowingoh.example',
  siteDomain: 'millerstowingoh.example',
};

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hero_night_tow_1797624051318.jpg',
  flatbed: '/src/assets/images/service_flatbed_night_1797624050684.jpg',
  heavyDuty: '/src/assets/images/service_heavy_duty_1797624051738.jpg',
  jumpStart: '/src/assets/images/service_roadside_jump_1797624053729.jpg',
  tireTriangles: '/src/assets/images/service_tire_lockout_1797624051820.jpg',
  winchRecovery: '/src/assets/images/service_winch_recovery_1797624052016.jpg',
};

export interface SituationItem {
  id: string;
  label: string;
  shortIssue: string;
  headline: string;
  safetyTip: string;
  whatWeDo: string;
  serviceMatch: string;
}

export const SITUATIONS: SituationItem[] = [
  {
    id: 'accident',
    label: 'Accident',
    shortIssue: 'Accident / Collision',
    headline: 'Involved in a collision or fender-bender?',
    safetyTip:
      'Check for injuries first and call 911 if anyone is hurt or if a travel lane is blocked. Turn on hazard lights, leave vehicles where authorities instruct, and move occupants behind a guardrail away from passing traffic.',
    whatWeDo:
      'We dispatch an accident recovery truck or flatbed equipped to load non-rolling, leaking, or frame-damaged vehicles safely. Our operator clears debris per scene rules, provides an itemized receipt for insurance, and transports your vehicle to your chosen repair shop or storage lot.',
    serviceMatch: 'emergency-towing',
  },
  {
    id: 'wont-start',
    label: "Won't Start",
    shortIssue: 'Jump Start / Dead Battery',
    headline: 'Car clicks, cranks slowly, or stays dead?',
    safetyTip:
      'Keep your hood closed until the technician arrives if you are parked next to active traffic. Turn off headlights, climate fans, and cabin screens to preserve remaining voltage, and switch on hazard lights if visibility is low.',
    whatWeDo:
      'Our technician arrives with a commercial jump pack to start your battery safely without risking sensitive vehicle electronics. If the alternator fails to hold charge or the starter will not engage, we can transition directly to a flatbed tow to a nearby mechanic.',
    serviceMatch: 'jump-start',
  },
  {
    id: 'flat-tire',
    label: 'Flat Tire',
    shortIssue: 'Flat Tire Change',
    headline: 'Blowout or punctured tire on the road?',
    safetyTip:
      'Ease off the gas and steer gradually to a flat, wide shoulder or nearby parking lot before stopping. Do not attempt to change a driver-side tire inches from highway traffic; stay clear of the lane and activate your hazard lights.',
    whatWeDo:
      'We inspect wheel stability, safely jack your vehicle on level ground, and install your inflated spare tire using calibrated lug tools. If your spare is missing, flat, or locking lug keys are unavailable, we tow your vehicle to the nearest open tire shop.',
    serviceMatch: 'flat-tire',
  },
  {
    id: 'locked-out',
    label: 'Locked Out',
    shortIssue: 'Car Lockout Service',
    headline: 'Keys locked inside the cabin or trunk?',
    safetyTip:
      'Wait in a well-lit public spot near your vehicle rather than trying coat hangers or wedges that can tear weatherstripping or trigger side-curtain airbags. If a child or pet is trapped inside, call 911 immediately.',
    whatWeDo:
      'We perform non-destructive entry using padded wedges and precision reach tools matched to modern door latches and electric locks. After unlocking the door, we verify ownership details with you before completing the call so you are safely back inside your car.',
    serviceMatch: 'lockout',
  },
  {
    id: 'out-of-fuel',
    label: 'Out of Fuel',
    shortIssue: 'Fuel Delivery',
    headline: 'Engine sputtered out with an empty tank?',
    safetyTip:
      'Coast onto the far-right shoulder as early as possible while you still have steering and brake assist. Avoid walking along highway shoulders at night to buy gas; stay with your locked vehicle and keep hazard lights running.',
    whatWeDo:
      'We bring emergency unleaded or diesel fuel in a sealed safety container directly to your pickup point so you can restart and reach the nearest open gas station. Let dispatch know your fuel type and approximate tank location when you call.',
    serviceMatch: 'fuel-delivery',
  },
  {
    id: 'stuck-ditch',
    label: 'Stuck in a Ditch',
    shortIssue: 'Winch-Out / Off-Road Recovery',
    headline: 'Slid into a ditch, mud, snow, or soft shoulder?',
    safetyTip:
      'Stop spinning the tires — digging deeper can bury the undercarriage or overheat your transmission. Set the parking brake, keep the steering wheel straight, and stay well clear of the cable path while recovery rigging is set up.',
    whatWeDo:
      'We anchor our recovery truck on stable pavement, inspect safe frame or tow-point attachment spots, and extract your vehicle slowly with a rated steel winch cable. Tell dispatch how far off the asphalt your car sits so we send the right winch length.',
    serviceMatch: 'emergency-towing',
  },
];

export interface ServiceCardItem {
  id: string;
  anchor: string;
  title: string;
  kicker: string;
  description: string;
  image?: string;
  imageAlt?: string;
  span?: 'wide' | 'tall' | 'standard';
  iconName:
    | 'siren'
    | 'truck'
    | 'shield'
    | 'bike'
    | 'battery'
    | 'disc'
    | 'key'
    | 'fuel';
}

export const SERVICES: ServiceCardItem[] = [
  {
    id: 'emergency-towing',
    anchor: '#emergency-towing',
    title: 'Emergency Towing',
    kicker: '24/7 Dispatch',
    description:
      'Immediate towing for breakdowns, stalled engines, and accident scenes across Columbus, OH. Available nights, weekends, and holidays along I-70, I-71, I-270, US-23 & SR-315 with an upfront quote confirmed before hook-up.',
    image: GENERATED_IMAGES.tireTriangles,
    imageAlt:
      'Orange reflective highway safety triangles spaced along a wet asphalt shoulder leading to a car with hazard lights',
    span: 'wide',
    iconName: 'siren',
  },
  {
    id: 'flatbed-towing',
    anchor: '#flatbed-towing',
    title: 'Flatbed Towing',
    kicker: 'All 4 Wheels Off Road',
    description:
      'Hydraulic rollback deck transport recommended for all-wheel-drive vehicles, electric cars, lowered sports cars, and collision damage where wheel-lift towing could harm the drivetrain or bumper.',
    image: GENERATED_IMAGES.flatbed,
    imageAlt:
      'Hydraulic flatbed tow truck tilted to load a dark sedan under streetlights on a rain-slicked city street at night',
    span: 'wide',
    iconName: 'truck',
  },
  {
    id: 'heavy-duty-towing',
    anchor: '#heavy-duty-towing',
    title: 'Heavy-Duty Towing',
    kicker: 'Commercial Fleet Support',
    description:
      'Heavy-duty towing and winch recovery for box trucks, delivery vans, work rigs, and commercial vehicles stranded along I-70, I-71, I-270, US-23 & SR-315 or industrial corridors in Franklin County.',
    image: GENERATED_IMAGES.heavyDuty,
    imageAlt:
      'Heavy-duty commercial recovery wrecker with glowing amber beacon lights parked along a wet concrete highway overpass',
    span: 'standard',
    iconName: 'shield',
  },
  {
    id: 'motorcycle-towing',
    anchor: '#motorcycle-towing',
    title: 'Motorcycle Towing',
    kicker: 'Soft-Strap Securing',
    description:
      'Careful transport for cruisers, sport bikes, touring motorcycles, and scooters using front wheel chocks and soft nylon tie-down straps to protect paint, forks, and exhaust.',
    span: 'standard',
    iconName: 'bike',
  },
  {
    id: 'jump-start',
    anchor: '#jump-start',
    title: 'Jump Start & Battery',
    kicker: 'Curbside Boost',
    description:
      'Fast roadside jump start service near you for cars, SUVs, and light trucks with dead batteries. Includes safe surge-protected hookup and option to tow if your battery will not hold charge.',
    image: GENERATED_IMAGES.jumpStart,
    imageAlt:
      'Dark sedan on a roadside shoulder at night with an open hood lit by an amber work lamp during light rain',
    span: 'standard',
    iconName: 'battery',
  },
  {
    id: 'flat-tire',
    anchor: '#flat-tire',
    title: 'Flat Tire Change',
    kicker: 'Spare Tire Install',
    description:
      'Safe roadside flat tire change using your vehicle’s inflated spare tire and lug tools. Ideal when you are stuck on a narrow shoulder, in bad weather, or without a working jack.',
    span: 'standard',
    iconName: 'disc',
  },
  {
    id: 'lockout',
    anchor: '#lockout',
    title: 'Lockout Service',
    kicker: 'Non-Destructive Entry',
    description:
      'Car lockout service in Columbus when keys are locked inside the cabin or trunk. We use padded air wedges and precision reach tools to open doors safely without breaking glass.',
    span: 'standard',
    iconName: 'key',
  },
  {
    id: 'fuel-delivery',
    anchor: '#fuel-delivery',
    title: 'Fuel Delivery',
    kicker: 'Unleaded & Diesel',
    description:
      'Emergency fuel delivery near you when your tank hits empty far from an open station. Dispatch brings unleaded or diesel fuel so you can drive safely to the nearest pump.',
    span: 'standard',
    iconName: 'fuel',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Call or request online',
    description:
      'Call (614) 555-0194 for the fastest live dispatch, or submit the tow request form below with your pickup location, vehicle details, and what happened.',
  },
  {
    number: '02',
    title: 'Dispatch confirms ETA and upfront quote',
    description:
      'A dispatcher checks live traffic around Columbus and I-70, I-71, I-270, US-23 & SR-315, verifies the right truck type, and shares your realistic arrival window and starting quote before dispatch.',
  },
  {
    number: '03',
    title: 'Driver arrives and handles it',
    description:
      'Our operator arrives in a marked recovery or roadside truck, secures the scene with amber warning beacons, completes the fix or loads your vehicle, and issues an itemized receipt.',
  },
];

export const PROOF_CARDS = [
  {
    title: 'Local Dispatch Knowledge',
    body: 'Dispatch operates around Columbus, OH, Franklin County, and I-70, I-71, I-270, US-23 & SR-315, so you describe exits and landmarks once instead of spelling streets to a distant call center.',
  },
  {
    title: 'Quote Before Hook-Up',
    body: 'We explain base hook-up, mileage, and any special equipment needed before loading your vehicle. You approve the plan up front before the tow begins.',
  },
  {
    title: 'Right Truck for Each Vehicle',
    body: 'AWD cars, EVs, motorcycles, and low-clearance sedans require different rigging than a standard work van. We match flatbed, wheel-lift, or winch trucks to the job.',
  },
  {
    title: 'Itemized Digital Receipts',
    body: 'Every tow and roadside job includes an itemized receipt listing pickup, drop-off, mileage, and service performed for personal records or insurance reimbursement.',
  },
  {
    title: '24/7 Live Phone Coverage',
    body: 'Breakdowns do not wait for business hours. Our line stays open nights, weekends, and holidays so stranded drivers reach a real dispatcher directly at (614) 555-0194.',
  },
  {
    title: 'Careful Scene Safety',
    body: 'Operators stage trucks to shield disabled vehicles where possible, use high-visibility amber beacons, and inspect tie-down points before moving off the shoulder.',
  },
];

export const COMPARISON_ROWS = [
  {
    feature: 'Dispatch Contact',
    us: 'Direct 24/7 phone line ((614) 555-0194) serving Columbus & Franklin County',
    typical: 'Voicemail after hours or out-of-area call broker',
  },
  {
    feature: 'Quote Before Hook-Up',
    us: 'Upfront rate factors and starting quote confirmed before loading',
    typical: 'Vague estimate given only after arriving on scene',
  },
  {
    feature: 'Equipment Type',
    us: 'Flatbed, heavy-duty wrecker, soft-strap bike gear, winch & roadside kits',
    typical: 'Single truck type dispatched regardless of drivetrain',
  },
  {
    feature: 'Payment Options',
    us: 'Visa, Mastercard, Amex, Discover, Apple Pay & Cash with itemized receipt',
    typical: 'Limited payment options or unitemized hand slips',
  },
  {
    feature: 'Vehicle Damage Care',
    us: 'Four-wheel flatbed option & verified frame/wheel tie-down points',
    typical: 'One-size-fits-all hook-up regardless of bumper clearance',
  },
];

export const PRICING_FACTORS = [
  {
    factor: 'Base Hook-Up Fee',
    howItAffects: 'Covers dispatch, staging, safety setup, and loading your vehicle onto the truck.',
    typicalRange: '$85 hook-up + $4.50/mi',
  },
  {
    factor: 'Towing Distance',
    howItAffects: 'Calculated per mile from pickup address to your repair shop, home, or storage lot.',
    typicalRange: '$4.50 / loaded mile',
  },
  {
    factor: 'Time of Day',
    howItAffects: 'Overnight, severe weather, or major holiday calls may carry an after-hours differential.',
    typicalRange: 'Confirmed before dispatch',
  },
  {
    factor: 'Vehicle Type & Weight',
    howItAffects: 'Motorcycles, sedans, lifted SUVs, EVs, and heavy commercial trucks require different rigs.',
    typicalRange: 'Light, medium, or heavy-duty tier',
  },
  {
    factor: 'Tow-Truck Type',
    howItAffects: 'Flatbed transport or dolly wheel-lift setup adds protection for AWD or locked-wheel vehicles.',
    typicalRange: 'Matched to vehicle specs',
  },
  {
    factor: 'Recovery Difficulty',
    howItAffects: 'Off-road ditches, steep embankments, mud, snow, or parking garages with low clearance take extra rigging time.',
    typicalRange: 'Quoted after scene details',
  },
];

export interface ServiceAreaItem {
  id: string;
  name: string;
  description: string;
  pinX: number; // SVG radar coordinates (0..400)
  pinY: number;
  primary?: boolean;
}

export const SERVICE_AREAS: ServiceAreaItem[] = [
  {
    id: 'city',
    name: 'Columbus, OH',
    description:
      'Primary dispatch zone covering downtown, Short North, German Village, Clintonville, Franklinton, Scioto Mile, and daily commuter traffic along the I-70/I-71 split.',
    pinX: 200,
    pinY: 185,
    primary: true,
  },
  {
    id: 'dublin',
    name: 'Dublin',
    description:
      'Regular roadside coverage for morning rush stalls, dead batteries, and flatbed towing near Bridge Park, Sawmill Rd, and the I-270 northwest loop.',
    pinX: 122,
    pinY: 118,
  },
  {
    id: 'reynoldsburg',
    name: 'Reynoldsburg',
    description:
      'Serving residential neighborhoods, East Main St shopping centers, Brice Rd, and connecting highway exits east of Columbus along I-70.',
    pinX: 288,
    pinY: 128,
  },
  {
    id: 'grove-city',
    name: 'Grove City',
    description:
      '24-hour tire changes, lockouts, and winch-out support along Stringtown Rd, rural shoulders, and I-71 south commuter corridors.',
    pinX: 132,
    pinY: 262,
  },
  {
    id: 'westerville',
    name: 'Westerville',
    description:
      'Fast highway breakdown response and long-distance transport transfers heading between Uptown Westerville, Polaris Pkwy, and Cincinnati.',
    pinX: 274,
    pinY: 256,
  },
];

export const REVIEW_PLACEHOLDERS = [
  {
    quote:
      'Hit a pothole on I-71 near the Short North exit around 10:30 PM and bent a rim. Dispatch gave me an honest 25-minute ETA and the exact hook-up price before rolling the flatbed out. Driver loaded my Subaru carefully and dropped it right at my shop.',
    reviewer: 'Marcus T.',
    area: 'Short North',
    service: 'Flatbed Towing',
  },
  {
    quote:
      'My SUV battery died in a freezing parking lot off Sawmill Road in Dublin. Technician showed up quickly, tested the battery after jumping it, and gave me an emailed receipt for roadside reimbursement without any hassle.',
    reviewer: 'Priya K.',
    area: 'Dublin',
    service: 'Jump Start & Battery',
  },
  {
    quote:
      'Engine cut out heading south past Stringtown Road in Grove City. Reached a real dispatcher on the first ring, got quoted clearly over the phone, and was safely off the shoulder way faster than I expected.',
    reviewer: 'Daniel R.',
    area: 'Grove City',
    service: 'Emergency Towing',
  },
];

export const SAFETY_CHECKLIST = [
  {
    step: '1',
    title: 'Turn on your hazard lights immediately',
    detail: 'Signal other drivers as soon as you lose power, feel a flat tire, or notice warning smoke so approaching traffic slows down early.',
  },
  {
    step: '2',
    title: 'Pull as far off the travel lane as possible',
    detail: 'Coast onto a wide right shoulder, paved turnout, or parking lot away from curves, hill crests, and highway on-ramps.',
  },
  {
    step: '3',
    title: 'Angle front wheels away from traffic',
    detail: 'Once stopped, turn your front wheels toward the curb or ditch edge and set your parking brake firmly.',
  },
  {
    step: '4',
    title: 'Decide whether to stay inside or exit safely',
    detail: 'On fast highways, staying buckled inside with hazards on is often safer unless the car is smoking or in a travel lane. If exiting, leave through the passenger side and stand behind a guardrail.',
  },
  {
    step: '5',
    title: 'Set out reflective warning triangles if you have them',
    detail: 'Only if you can walk safely along the far edge away from traffic, place reflective triangles spaced behind your vehicle to warn approaching drivers at night.',
  },
  {
    step: '6',
    title: 'Pop your hood only when safely parked',
    detail: 'On a quiet side street or wide shoulder, raising the hood helps passing drivers and your tow operator identify the disabled vehicle quickly.',
  },
  {
    step: '7',
    title: 'Share exact pickup landmarks with dispatch',
    detail: 'Note the highway name, travel direction (north/south/east/west), nearest exit number, mile marker, or nearby business sign before you call (614) 555-0194.',
  },
  {
    step: '8',
    title: 'Confirm drivetrain and vehicle issues',
    detail: 'Tell dispatch if your car is AWD, electric, lowered, stuck in Park, missing keys, or has a locked wheel so a flatbed or wheel dollies arrive the first time.',
  },
  {
    step: '9',
    title: 'Keep your phone line clear and charged',
    detail: 'Dim your screen to save battery and answer incoming calls from the dispatcher or driver while waiting for arrival.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * NOTE: Every question and answer here matches index.html JSON-LD FAQPage verbatim.
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How fast can a tow truck get to me in Columbus?',
    answer:
      'Our average arrival time in Columbus is 25 minutes, depending on traffic, weather, and your exact distance from our nearest truck. When you call (614) 555-0194, dispatch checks active road conditions along I-70, I-71, I-270, US-23 & SR-315 and confirms a realistic ETA before you book, then calls with any updates while the driver is en route.',
  },
  {
    question: 'How much does towing cost in Columbus?',
    answer:
      'Local towing starts at $85 hook-up + $4.50/mi based on distance. Final cost depends on pickup location, time of day, vehicle weight, tow-truck type, and whether winching or off-road recovery is required. Dispatch provides an upfront quote over the phone before a truck is hooked to your vehicle.',
  },
  {
    question: 'Do you offer 24/7 emergency towing?',
    answer:
      "Yes, Miller's Towing & Roadside dispatches tow trucks and roadside assistance 24 hours a day, seven days a week, including nights, weekends, and holidays. Whether your vehicle breaks down along I-70, I-71, I-270, US-23 & SR-315 after midnight or stalls in a parking lot on Sunday morning, calling (614) 555-0194 connects you directly with live dispatch.",
  },
  {
    question: 'What is the difference between flatbed and wheel-lift towing?',
    answer:
      'A flatbed tow truck lifts all four wheels completely off the road onto a hydraulic deck, which is ideal for all-wheel-drive, electric, low-clearance, or accident-damaged vehicles. A wheel-lift tow raises only the drive axle with a hydraulic cradle, making it practical for tight garages, parallel parking spots, and shorter local transports.',
  },
  {
    question: 'What should I do while I wait for the tow truck?',
    answer:
      'Turn on your hazard lights immediately and pull as far onto the right shoulder or off the roadway as safely possible. On active highways, stay buckled inside the vehicle if traffic passes close by, or stand behind a guardrail well away from travel lanes. Keep your phone line open for driver updates.',
  },
  {
    question: 'Can you tow my vehicle if it is stuck in a ditch or off-road?',
    answer:
      'Yes, our trucks handle winch-out and ditch recoveries from mud, snow, soft shoulders, steep embankments, and gravel turnouts. Describe how far off the pavement your vehicle sits and whether any wheels are damaged or locked so dispatch sends the right winch rigging and recovery truck on the first trip.',
  },
  {
    question: 'Do you provide jump starts, tire changes, lockouts, and fuel delivery?',
    answer:
      'Yes, we handle common roadside fixes so you can avoid a tow whenever it is safe to do so. Services include battery jump starts, flat tire changes using your inflated spare, non-destructive car lockouts, and emergency fuel delivery. If the issue cannot be fixed curbside, we can tow your vehicle directly to a shop.',
  },
  {
    question: 'What areas do you serve besides Columbus?',
    answer:
      'In addition to Columbus, OH, we serve Dublin, Grove City, Westerville, Reynoldsburg, and surrounding corridors throughout Franklin County. Our drivers regularly respond along I-70, I-71, I-270, US-23 & SR-315 and local arterial roads. Long-distance towing from Columbus to Cincinnati or nearby regional repair centers is also available by scheduled quote.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept Visa, Mastercard, Amex, Discover, Apple Pay & Cash. Dispatch confirms accepted payment options and gives you a clear quote before your vehicle is loaded. You receive a printed or digital itemized receipt when service is complete, which you can submit directly to your insurance provider or roadside club if your policy covers towing reimbursement.',
  },
  {
    question: "Do I need to be with my vehicle when it's towed?",
    answer:
      'In most cases, having the owner or authorized driver present speeds up hook-up, key handoff, and paperwork. However, unattended pickups can be arranged when you leave keys in an agreed location, confirm ownership and destination with dispatch, and settle payment ahead of time. Ask dispatch about remote authorization when calling.',
  },
];

export const FORM_ISSUE_OPTIONS = [
  'Emergency Towing',
  'Flatbed Towing',
  'Heavy-Duty Towing',
  'Motorcycle Towing',
  'Jump Start / Dead Battery',
  'Flat Tire Change',
  'Car Lockout',
  'Fuel Delivery',
  'Winch-Out / Stuck in Ditch',
  'Accident Recovery',
];
