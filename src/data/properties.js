import { useEffect, useState } from 'react';

export const properties = [
  {
    id: 1,
    title: 'Oceanview Modern Coastal Villa',
    listingType: 'buy',
    propertyType: 'Villa',
    price: 2450000,
    location: 'Miami, FL',
    address: '418 Harbor Point Drive, Coconut Grove, Miami, FL 33133',
    bedrooms: 5,
    bathrooms: 4.5,
    area: 4650,
    yearBuilt: 2023,
    featured: true,
    image: '/images/villa-exterior.jpg',
    images: [
      '/images/villa-exterior.jpg',
      '/images/interior-living.jpg',
      '/images/interior-kitchen.jpg',
      '/images/interior-bedroom.jpg',
      '/images/interior-bathroom.jpg'
    ],
    description:
      'Designed for effortless coastal living, this architectural villa pairs clean limestone lines with expansive glass sliders that open onto a private infinity pool and sun terrace. Inside, an open-concept great room flows into a chef-grade marble kitchen, custom oak millwork, and a serene primary suite with spa bath.',
    amenities: [
      'Infinity Swimming Pool',
      'Smart Home Automation',
      'Chef Marble Kitchen',
      'Private Landscaped Garden',
      '2-Car EV Garage',
      'Outdoor Summer Kitchen',
      'Floor-to-Ceiling Impact Glass',
      'Solar Ready Roof'
    ],
    agent: {
      name: 'Sarah Jenkins',
      role: 'Senior Property Advisor',
      phone: '+1 (305) 555-0148',
      email: 'sarah.jenkins@horizonestates.com'
    }
  },
  {
    id: 2,
    title: 'Skyline Glass Penthouse Suite',
    listingType: 'buy',
    propertyType: 'Penthouse',
    price: 1890000,
    location: 'New York, NY',
    address: '720 Hudson Heights, Suite PH-4B, Manhattan, NY 10014',
    bedrooms: 3,
    bathrooms: 3.5,
    area: 2980,
    yearBuilt: 2024,
    featured: true,
    image: '/images/penthouse-terrace.jpg',
    images: [
      '/images/penthouse-terrace.jpg',
      '/images/interior-living.jpg',
      '/images/interior-kitchen.jpg',
      '/images/interior-bathroom.jpg'
    ],
    description:
      'Elevated above the Manhattan skyline, this full-floor penthouse offers a private landscaped wraparound terrace, panoramic sunset views, and museum-quality interior finishes. Direct keyed elevator access opens to sun-drenched living spaces and a tailored gourmet kitchen.',
    amenities: [
      'Private Rooftop Terrace',
      'Direct Elevator Entry',
      '24/7 Doorman & Concierge',
      'Wine Storage Room',
      'Heated Bathroom Floors',
      'Acoustic Triple-Pane Glass',
      'Resident Fitness Club'
    ],
    agent: {
      name: 'David Miller',
      role: 'Managing Partner',
      phone: '+1 (212) 555-0192',
      email: 'david.miller@horizonestates.com'
    }
  },
  {
    id: 3,
    title: 'Oakridge Contemporary Family Home',
    listingType: 'buy',
    propertyType: 'House',
    price: 875000,
    location: 'Austin, TX',
    address: '1204 Barton Creek Trail, Austin, TX 78746',
    bedrooms: 4,
    bathrooms: 3,
    area: 3120,
    yearBuilt: 2022,
    featured: true,
    image: '/images/suburban-house.jpg',
    images: [
      '/images/suburban-house.jpg',
      '/images/interior-living.jpg',
      '/images/interior-kitchen.jpg',
      '/images/interior-bedroom.jpg'
    ],
    description:
      'Set on a quiet tree-lined lot in Westlake, this modern craftsman residence blends warm architectural details with everyday comfort. Features include a shaded timber porch, sunlit double-height living room, dedicated home office, and a fenced backyard ideal for entertaining.',
    amenities: [
      'Dedicated Home Office',
      'Covered Timber Porch',
      'Walk-In Pantry',
      '2-Car Attached Garage',
      'Energy-Efficient HVAC',
      'Fenced Private Yard'
    ],
    agent: {
      name: 'Claire Bennett',
      role: 'Residential Specialist',
      phone: '+1 (512) 555-0164',
      email: 'claire.bennett@horizonestates.com'
    }
  },
  {
    id: 4,
    title: 'The Meridian Urban Residence',
    listingType: 'rent',
    propertyType: 'Apartment',
    price: 4200,
    location: 'Seattle, WA',
    address: '305 Belltown Avenue, Apt 1402, Seattle, WA 98121',
    bedrooms: 2,
    bathrooms: 2,
    area: 1420,
    yearBuilt: 2023,
    featured: true,
    image: '/images/apartment-exterior.jpg',
    images: [
      '/images/apartment-exterior.jpg',
      '/images/interior-living.jpg',
      '/images/interior-kitchen.jpg',
      '/images/interior-bedroom.jpg'
    ],
    description:
      'Steps from waterfront parks and downtown cafés, this corner residence pairs sweeping city views with bright Scandinavian-inspired interiors. Enjoy a private glass balcony, bespoke navy kitchen cabinetry, in-unit laundry, and resort-grade building amenities.',
    amenities: [
      'Private Glass Balcony',
      '24/7 Building Concierge',
      'Co-Working Lounge',
      'Fitness & Yoga Studio',
      'In-Unit Washer & Dryer',
      'Secured Underground Parking',
      'Pet-Friendly Courtyard'
    ],
    agent: {
      name: 'Daniel Brooks',
      role: 'Leasing Director',
      phone: '+1 (206) 555-0135',
      email: 'daniel.brooks@horizonestates.com'
    }
  },
  {
    id: 5,
    title: 'Beacon Hill Brick Townhouse',
    listingType: 'buy',
    propertyType: 'Townhouse',
    price: 1180000,
    location: 'Chicago, IL',
    address: '892 Lincoln Park West, Chicago, IL 60614',
    bedrooms: 3,
    bathrooms: 3,
    area: 2540,
    yearBuilt: 2021,
    featured: true,
    image: '/images/townhouse-exterior.jpg',
    images: [
      '/images/townhouse-exterior.jpg',
      '/images/interior-living.jpg',
      '/images/interior-kitchen.jpg',
      '/images/interior-bathroom.jpg'
    ],
    description:
      'Classic architectural brick meets refined modern interiors in this three-level townhouse moments from the park. Featuring oversized casement windows, wide-plank white oak flooring, a designer marble kitchen, and a private rear courtyard patio.',
    amenities: [
      'Private Brick Courtyard',
      'Wide-Plank Oak Floors',
      'Custom Mudroom & Storage',
      'Gas Fireplace',
      'Dual-Zone Climate Control',
      'Attached Garage Bay'
    ],
    agent: {
      name: 'David Miller',
      role: 'Managing Partner',
      phone: '+1 (312) 555-0177',
      email: 'david.miller@horizonestates.com'
    }
  },
  {
    id: 6,
    title: 'Twilight Ridge Architectural Estate',
    listingType: 'buy',
    propertyType: 'Villa',
    price: 3150000,
    location: 'Beverly Hills, CA',
    address: '1840 Coldwater Canyon Road, Beverly Hills, CA 90210',
    bedrooms: 5,
    bathrooms: 5.5,
    area: 5400,
    yearBuilt: 2024,
    featured: true,
    image: '/images/hero-home.jpg',
    images: [
      '/images/hero-home.jpg',
      '/images/interior-living.jpg',
      '/images/interior-kitchen.jpg',
      '/images/interior-bedroom.jpg',
      '/images/interior-bathroom.jpg'
    ],
    description:
      'An extraordinary private sanctuary showcasing warm cedar soffits, cantilevered glass walls, and tranquil reflection pools. Every room is thoughtfully oriented toward canyon views, complete with a screening lounge, wellness spa, and seamless indoor-outdoor entertaining deck.',
    amenities: [
      'Reflection Pool & Fire Pit',
      'Private Screening Room',
      'Gated Motor Court',
      'Custom Walk-In Closets',
      'Spa Soaking Bath',
      'Smart Security Perimeter',
      'Guest Casita Suite'
    ],
    agent: {
      name: 'Sarah Jenkins',
      role: 'Senior Luxury Advisor',
      phone: '+1 (310) 555-0183',
      email: 'sarah.jenkins@horizonestates.com'
    }
  },
  {
    id: 7,
    title: 'Harborfront Loft Apartment',
    listingType: 'rent',
    propertyType: 'Apartment',
    price: 3450,
    location: 'Miami, FL',
    address: '210 Brickell Bay Drive, Unit 908, Miami, FL 33131',
    bedrooms: 2,
    bathrooms: 2,
    area: 1280,
    yearBuilt: 2022,
    featured: false,
    image: '/images/loft-apartment.jpg',
    images: [
      '/images/loft-apartment.jpg',
      '/images/interior-living.jpg',
      '/images/interior-kitchen.jpg',
      '/images/interior-bedroom.jpg'
    ],
    description:
      'Sun-filled bayfront apartment offering contemporary finishes, porcelain floors, and panoramic water views. Residents enjoy private pool deck access, valet service, and immediate proximity to Brickell dining and transit.',
    amenities: [
      'Bayfront Pool Deck',
      'Valet Parking Included',
      'High-Speed Fiber Ready',
      'Quartz Kitchen Island',
      '24-Hour Security Desk',
      'In-Unit Laundry'
    ],
    agent: {
      name: 'Daniel Brooks',
      role: 'Leasing Director',
      phone: '+1 (305) 555-0119',
      email: 'daniel.brooks@horizonestates.com'
    }
  },
  {
    id: 8,
    title: 'Cedar Grove Executive Home',
    listingType: 'rent',
    propertyType: 'House',
    price: 5600,
    location: 'Austin, TX',
    address: '512 Cedar Grove Lane, Austin, TX 78704',
    bedrooms: 4,
    bathrooms: 3.5,
    area: 2890,
    yearBuilt: 2021,
    featured: false,
    image: '/images/cedar-house.jpg',
    images: [
      '/images/cedar-house.jpg',
      '/images/interior-kitchen.jpg',
      '/images/interior-bedroom.jpg',
      '/images/interior-bathroom.jpg'
    ],
    description:
      'Available for long-term lease, this impeccably maintained four-bedroom home features vaulted ceilings, a chef kitchen with brass accents, landscaped front and rear lawns, and easy access to downtown tech corridors.',
    amenities: [
      'Lawn Care Included',
      'EV Charger in Garage',
      'Stainless Steel Appliances',
      'Covered Back Patio',
      'Walk-In Primary Closet',
      'Smart Thermostat'
    ],
    agent: {
      name: 'Claire Bennett',
      role: 'Residential Specialist',
      phone: '+1 (512) 555-0164',
      email: 'claire.bennett@horizonestates.com'
    }
  },
  {
    id: 9,
    title: 'Parkside Rooftop Penthouse',
    listingType: 'rent',
    propertyType: 'Penthouse',
    price: 7800,
    location: 'New York, NY',
    address: '155 Mercer Street, PH-A, Manhattan, NY 10012',
    bedrooms: 3,
    bathrooms: 3,
    area: 2450,
    yearBuilt: 2023,
    featured: false,
    image: '/images/parkside-penthouse.jpg',
    images: [
      '/images/parkside-penthouse.jpg',
      '/images/interior-living.jpg',
      '/images/interior-bedroom.jpg',
      '/images/interior-bathroom.jpg'
    ],
    description:
      'Rarely available corner penthouse for lease featuring a furnished sky terrace, 11-foot ceilings, bespoke millwork, and private storage. Perfectly situated in a boutique full-service building.',
    amenities: [
      'Furnished Sky Terrace',
      'Full-Time Concierge',
      'Private Storage Locker',
      'Soaking Tub & Rain Shower',
      'Central Air & Heat',
      'Keyed Elevator'
    ],
    agent: {
      name: 'David Miller',
      role: 'Managing Partner',
      phone: '+1 (212) 555-0192',
      email: 'david.miller@horizonestates.com'
    }
  },
  {
    id: 10,
    title: 'Lakeview Garden Townhouse',
    listingType: 'rent',
    propertyType: 'Townhouse',
    price: 4950,
    location: 'Chicago, IL',
    address: '2418 North Burling Street, Chicago, IL 60614',
    bedrooms: 3,
    bathrooms: 2.5,
    area: 2210,
    yearBuilt: 2020,
    featured: false,
    image: '/images/interior-bathroom.jpg',
    images: [
      '/images/interior-bathroom.jpg',
      '/images/townhouse-exterior.jpg',
      '/images/interior-kitchen.jpg',
      '/images/interior-living.jpg'
    ],
    description:
      'Bright and airy three-bedroom townhome on a peaceful residential block. Includes a gourmet kitchen, private terrace off the primary suite, finished lower recreation level, and dedicated garage parking.',
    amenities: [
      'Private Roof Deck',
      'Finished Lower Level',
      'Heated Garage Parking',
      'Marble Kitchen Countertops',
      'Custom Window Treatments',
      'Pet Friendly'
    ],
    agent: {
      name: 'Daniel Brooks',
      role: 'Leasing Director',
      phone: '+1 (312) 555-0141',
      email: 'daniel.brooks@horizonestates.com'
    }
  },
  {
    id: 11,
    title: 'Emerald Bay Modern Apartment',
    listingType: 'buy',
    propertyType: 'Apartment',
    price: 695000,
    location: 'Seattle, WA',
    address: '940 Elliott Avenue West, Unit 604, Seattle, WA 98119',
    bedrooms: 2,
    bathrooms: 2,
    area: 1360,
    yearBuilt: 2023,
    featured: false,
    image: '/images/interior-kitchen.jpg',
    images: [
      '/images/interior-kitchen.jpg',
      '/images/apartment-exterior.jpg',
      '/images/interior-living.jpg',
      '/images/interior-bathroom.jpg'
    ],
    description:
      'Contemporary residence overlooking Puget Sound with floor-to-ceiling windows, radiant stone floors, and a sleek designer marble kitchen. Designed for low-maintenance luxury living close to parks and tech hubs.',
    amenities: [
      'Waterfront Views',
      'Concierge & Package Room',
      'Rooftop Resident Lounge',
      'Bike Storage & Workshop',
      'EV Charging Stall',
      'Smart Entry System'
    ],
    agent: {
      name: 'Claire Bennett',
      role: 'Residential Specialist',
      phone: '+1 (206) 555-0158',
      email: 'claire.bennett@horizonestates.com'
    }
  },
  {
    id: 12,
    title: 'Beverly Crest Sunlit Residence',
    listingType: 'buy',
    propertyType: 'House',
    price: 1620000,
    location: 'Beverly Hills, CA',
    address: '912 Laurel Way, Beverly Hills, CA 90210',
    bedrooms: 4,
    bathrooms: 4,
    area: 3480,
    yearBuilt: 2022,
    featured: false,
    image: '/images/interior-bedroom.jpg',
    images: [
      '/images/interior-bedroom.jpg',
      '/images/suburban-house.jpg',
      '/images/interior-living.jpg',
      '/images/interior-bathroom.jpg'
    ],
    description:
      'Tucked behind manicured hedges, this sunlit contemporary home offers effortless indoor-outdoor flow, custom cabinetry, four en-suite bedrooms, and a tranquil backyard patio designed for California living.',
    amenities: [
      'Private Hedged Yard',
      'Outdoor Dining Pergola',
      'Custom Marble Baths',
      'Smart Lighting Control',
      '2-Car Garage',
      'Security Cameras'
    ],
    agent: {
      name: 'Sarah Jenkins',
      role: 'Senior Luxury Advisor',
      phone: '+1 (310) 555-0183',
      email: 'sarah.jenkins@horizonestates.com'
    }
  }
];

export const propertyTypes = [
  'House',
  'Apartment',
  'Villa',
  'Townhouse',
  'Penthouse'
];

export const testimonials = [
  {
    id: 1,
    name: 'Hannah & Tom Morales',
    role: 'Bought a family home in Austin, TX',
    quote:
      'Sarah listened to what actually mattered to our family—a quiet street, morning light in the kitchen, and a short walk to school. We walked into our house on the third tour and knew immediately.'
  },
  {
    id: 2,
    name: 'Michael Cho',
    role: 'Purchased in Manhattan, NY',
    quote:
      'There was zero pressure or sales talk. David walked us through building financials honestly and pointed out details we never would have spotted on our own.'
  },
  {
    id: 3,
    name: 'Priya Nair',
    role: 'Leased in Seattle, WA',
    quote:
      'Moving to a new city alone felt overwhelming, but Daniel arranged video walkthroughs, answered every question on the same day, and had the keys waiting when my flight landed.'
  }
];

const SAVED_KEY = 'horizon_saved_properties';
const PREFS_EVENT = 'horizon-prefs-change';

function readStoredIds(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function usePropertyPreferences() {
  const [savedIds, setSavedIds] = useState(() => readStoredIds(SAVED_KEY));

  useEffect(() => {
    const sync = () => {
      setSavedIds(readStoredIds(SAVED_KEY));
    };

    window.addEventListener(PREFS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(PREFS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const toggleSaved = (id) => {
    const current = readStoredIds(SAVED_KEY);
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    localStorage.setItem(SAVED_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(PREFS_EVENT));
  };

  return { savedIds, toggleSaved };
}
