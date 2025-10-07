// Enhanced Temple Knowledge Service
// This service provides comprehensive temple information for the AI chatbot

export interface TempleLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  address: string;
}

export interface TempleTimings {
  morning: {
    opens: string;
    closes: string;
  };
  evening: {
    opens: string;
    closes: string;
  };
  special: {
    vip_darshan: string;
    early_morning: string;
  };
  aarti_schedule: Array<{
    name: string;
    time: string;
    description: string;
  }>;
  seasonal_changes?: {
    summer: { morning: string; evening: string };
    winter: { morning: string; evening: string };
  };
}

export interface TempleFestival {
  name: string;
  date: string;
  month: string;
  significance: string;
  special_arrangements: string[];
  crowd_expectation: 'low' | 'medium' | 'high' | 'very_high';
}

export interface TempleRitual {
  name: string;
  time: string;
  duration: string;
  description: string;
  participation: 'open' | 'priest_only' | 'special_booking';
  significance: string;
  cost?: string;
}

export interface TempleFacility {
  name: string;
  location: string;
  availability: string;
  cost: string;
  description: string;
  accessibility: boolean;
}

export interface TempleBooking {
  type: string;
  cost: string;
  booking_method: string[];
  advance_booking: string;
  cancellation_policy: string;
  special_instructions?: string[];
}

export interface ComprehensiveTempleInfo {
  basic_info: {
    id: string;
    name: string;
    alternate_names: string[];
    location: TempleLocation;
    established: string;
    architecture_style: string;
    deity: {
      primary: string;
      secondary: string[];
    };
    significance: string;
    jyotirlinga_number?: number;
  };
  timings: TempleTimings;
  rituals: TempleRitual[];
  festivals: TempleFestival[];
  facilities: TempleFacility[];
  booking_services: TempleBooking[];
  contact_info: {
    phone: string[];
    email: string[];
    website: string;
    social_media: {
      facebook?: string;
      twitter?: string;
      instagram?: string;
    };
  };
  travel_info: {
    nearest_airport: string;
    nearest_railway: string;
    local_transport: string[];
    parking: {
      availability: boolean;
      cost: string;
      capacity: string;
    };
  };
  accommodation: {
    dharamshala: boolean;
    nearby_hotels: Array<{
      name: string;
      distance: string;
      price_range: string;
    }>;
  };
  cultural_guidelines: {
    dress_code: string;
    photography: string;
    mobile_phones: string;
    special_instructions: string[];
  };
  historical_significance: string;
  architectural_highlights: string[];
  spiritual_practices: {
    recommended_mantras: string[];
    meditation_spots: string[];
    spiritual_significance: string;
  };
}

// Comprehensive Somnath Temple Information
export const SOMNATH_TEMPLE_INFO: ComprehensiveTempleInfo = {
  basic_info: {
    id: 'somnath',
    name: 'Somnath Temple',
    alternate_names: ['Som Nath Mahadev', 'Somnath Jyotirlinga', 'Deo Patan'],
    location: {
      id: 'somnath_veraval',
      name: 'Somnath Temple',
      city: 'Veraval',
      state: 'Gujarat',
      country: 'India',
      coordinates: {
        latitude: 20.8878,
        longitude: 70.4017
      },
      address: 'Somnath Temple Road, Veraval, Gir Somnath, Gujarat 362268'
    },
    established: '1951 (current structure), ancient origins',
    architecture_style: 'Chalukya Architecture',
    deity: {
      primary: 'Lord Shiva (Somnath Mahadev)',
      secondary: ['Parvati Mata', 'Ganesha', 'Kartik']
    },
    significance: 'First among the 12 Jyotirlingas of Lord Shiva',
    jyotirlinga_number: 1
  },
  timings: {
    morning: {
      opens: '6:00 AM',
      closes: '12:00 PM'
    },
    evening: {
      opens: '4:00 PM', 
      closes: '8:30 PM'
    },
    special: {
      vip_darshan: '5:00 AM - 6:00 AM',
      early_morning: '5:30 AM - 6:30 AM'
    },
    aarti_schedule: [
      {
        name: 'Mangala Aarti',
        time: '6:00 AM',
        description: 'Morning awakening ceremony of Lord Somnath'
      },
      {
        name: 'Shringar Aarti',
        time: '8:00 AM',
        description: 'Morning decoration and worship ceremony'
      },
      {
        name: 'Raj Bhog Aarti',
        time: '12:00 PM',
        description: 'Noon offering ceremony'
      },
      {
        name: 'Sandhya Aarti',
        time: '7:00 PM',
        description: 'Evening prayer ceremony with lights'
      },
      {
        name: 'Shayan Aarti',
        time: '8:30 PM',
        description: 'Night rest ceremony for the deity'
      }
    ],
    seasonal_changes: {
      summer: { morning: '5:30 AM - 12:00 PM', evening: '4:00 PM - 9:00 PM' },
      winter: { morning: '6:00 AM - 12:00 PM', evening: '3:30 PM - 8:30 PM' }
    }
  },
  rituals: [
    {
      name: 'Abhishek Puja',
      time: 'Multiple slots from 6:00 AM',
      duration: '30 minutes',
      description: 'Sacred bathing ceremony of Shiva Linga with milk, honey, and holy water',
      participation: 'special_booking',
      significance: 'Purifies sins and grants blessings for prosperity',
      cost: '₹101 to ₹5001'
    },
    {
      name: 'Rudrabhishek',
      time: 'Morning and evening slots',
      duration: '45 minutes',
      description: 'Elaborate Vedic ritual with Rudra mantra chanting',
      participation: 'special_booking',
      significance: 'Most powerful Shiva worship for spiritual elevation',
      cost: '₹501 to ₹11001'
    },
    {
      name: 'Laghurudra',
      time: 'Special occasions',
      duration: '3 hours',
      description: 'Extended Vedic ceremony with 121 priests',
      participation: 'special_booking',
      significance: 'For major life events and spiritual accomplishments',
      cost: '₹11001 to ₹51001'
    },
    {
      name: 'Aarti Participation',
      time: 'All aarti times',
      duration: '15-20 minutes',
      description: 'Join the community prayers and light ceremonies',
      participation: 'open',
      significance: 'Community worship and divine blessings',
      cost: 'Free'
    }
  ],
  festivals: [
    {
      name: 'Maha Shivaratri',
      date: 'February/March (Krishna Paksha Chaturdashi)',
      month: 'Falgun',
      significance: 'Most auspicious night for Lord Shiva worship',
      special_arrangements: ['24-hour darshan', 'Special abhishek', 'Cultural programs', 'Free prasad'],
      crowd_expectation: 'very_high'
    },
    {
      name: 'Kartik Purnima',
      date: 'November (Full Moon)',
      month: 'Kartik',
      significance: 'Sacred bath and prayers at Arabian Sea shore',
      special_arrangements: ['Sea side ceremonies', 'Special boat rides', 'Extended timings'],
      crowd_expectation: 'very_high'
    },
    {
      name: 'Shravan Maas',
      date: 'July-August (Entire month)',
      month: 'Shravan',
      significance: 'Most sacred month for Shiva worship',
      special_arrangements: ['Monday special ceremonies', 'Extended morning hours', 'Special prasad'],
      crowd_expectation: 'high'
    },
    {
      name: 'Navratri',
      date: 'September/October (9 days)',
      month: 'Ashwin',
      significance: 'Divine feminine celebration with Shiva-Parvati worship',
      special_arrangements: ['Garba events', 'Special decorations', 'Cultural programs'],
      crowd_expectation: 'high'
    }
  ],
  facilities: [
    {
      name: 'Free Parking',
      location: 'Main entrance area',
      availability: '24/7',
      cost: 'Free',
      description: 'Large parking area for cars, buses, and two-wheelers',
      accessibility: true
    },
    {
      name: 'Wheelchair Access',
      location: 'All main areas',
      availability: 'Always',
      cost: 'Free',
      description: 'Ramps and designated paths for differently-abled pilgrims',
      accessibility: true
    },
    {
      name: 'Drinking Water',
      location: 'Multiple points',
      availability: '24/7',
      cost: 'Free',
      description: 'RO water stations throughout the complex',
      accessibility: true
    },
    {
      name: 'Restrooms',
      location: 'Near main entrance and complex',
      availability: '6:00 AM - 9:00 PM',
      cost: 'Free',
      description: 'Clean facilities with washing areas',
      accessibility: true
    },
    {
      name: 'Prasadam Counter',
      location: 'Main complex',
      availability: 'Darshan hours',
      cost: '₹21 to ₹101',
      description: 'Holy offerings and blessed food',
      accessibility: true
    },
    {
      name: 'Book & Souvenir Shop',
      location: 'Near exit',
      availability: '8:00 AM - 8:00 PM',
      cost: 'Varies',
      description: 'Religious books, photos, and temple souvenirs',
      accessibility: true
    },
    {
      name: 'Free WiFi',
      location: 'Temple premises',
      availability: 'Darshan hours',
      cost: 'Free',
      description: 'High-speed internet for pilgrims',
      accessibility: true
    },
    {
      name: 'Medical First Aid',
      location: 'Main office',
      availability: '6:00 AM - 9:00 PM',
      cost: 'Free',
      description: 'Basic medical assistance and emergency support',
      accessibility: true
    },
    {
      name: 'Lost & Found',
      location: 'Information counter',
      availability: '6:00 AM - 9:00 PM',
      cost: 'Free',
      description: 'Help for lost items and missing persons',
      accessibility: true
    },
    {
      name: 'Changing Rooms',
      location: 'Near restrooms',
      availability: 'Darshan hours',
      cost: 'Free',
      description: 'Clean changing facilities for traditional attire',
      accessibility: true
    }
  ],
  booking_services: [
    {
      type: 'VIP Darshan',
      cost: '₹51 per person',
      booking_method: ['Online portal', 'Counter booking', 'Phone booking'],
      advance_booking: '7 days in advance',
      cancellation_policy: 'Full refund if cancelled 24 hours before',
      special_instructions: ['Arrive 30 minutes early', 'Valid ID required', 'No cameras allowed']
    },
    {
      type: 'Special Puja Booking',
      cost: '₹101 to ₹51001',
      booking_method: ['Temple office', 'Phone booking', 'Online portal'],
      advance_booking: '15 days for major pujas',
      cancellation_policy: '70% refund if cancelled 48 hours before',
      special_instructions: ['Specific dress code required', 'Bring required materials if specified']
    },
    {
      type: 'Group Darshan',
      cost: '₹31 per person (minimum 25 people)',
      booking_method: ['Temple office', 'Email booking'],
      advance_booking: '1 month for groups above 100',
      cancellation_policy: '80% refund with 7 days notice',
      special_instructions: ['Group coordinator required', 'Advance payment mandatory']
    }
  ],
  contact_info: {
    phone: ['+91-2876-231-669', '+91-2876-231-670', '+91-2876-231-008'],
    email: ['info@somnath.org', 'booking@somnath.org'],
    website: 'https://www.somnath.org',
    social_media: {
      facebook: 'SomnathTempleOfficial',
      twitter: '@SomnathTemple',
      instagram: '@somnath_temple_official'
    }
  },
  travel_info: {
    nearest_airport: 'Diu Airport (63 km), Rajkot Airport (185 km)',
    nearest_railway: 'Veraval Railway Station (7 km), Somnath Railway Station (1 km)',
    local_transport: ['Auto-rickshaws', 'Taxis', 'State buses', 'Private buses'],
    parking: {
      availability: true,
      cost: 'Free',
      capacity: '2000+ vehicles'
    }
  },
  accommodation: {
    dharamshala: true,
    nearby_hotels: [
      {
        name: 'Somnath Trust Guesthouse',
        distance: '0.5 km',
        price_range: '₹800-2000/night'
      },
      {
        name: 'Hotel Shubham',
        distance: '1 km',
        price_range: '₹1200-3000/night'
      },
      {
        name: 'The Fern Residency Somnath',
        distance: '2 km',
        price_range: '₹3000-6000/night'
      }
    ]
  },
  cultural_guidelines: {
    dress_code: 'Traditional Indian attire preferred. No shorts, sleeveless tops. No leather items allowed.',
    photography: 'Allowed in outer areas, prohibited inside main sanctum.',
    mobile_phones: 'Allowed but must be on silent mode during prayers.',
    special_instructions: [
      'Remove shoes before entering temple premises',
      'Maintain silence during aartis and prayers',
      'Follow queue discipline',
      'Respect other pilgrims and traditions',
      'No alcohol or non-vegetarian food on premises'
    ]
  },
  historical_significance: 'Somnath Temple has been destroyed and rebuilt multiple times throughout history. The current structure was completed in 1951 by Sardar Vallabhbhai Patel. It represents the resilience of faith and cultural heritage. The temple finds mention in ancient texts like Skandpurana, Shreemad Bhagvat, Shivstotra, and Rig Veda.',
  architectural_highlights: [
    'Built in Chalukya style of architecture',
    'Temple stands 155 feet tall',
    'Intricate stone carvings depicting various deities',
    'The main dome is made of intricately carved stone',
    'The temple complex includes gardens and fountains',
    'The flag post (Dhwaja Stambh) stands 37 feet tall',
    'Beautifully carved pillars throughout the complex'
  ],
  spiritual_practices: {
    recommended_mantras: [
      'Om Namah Shivaya',
      'Mahamrityunjaya Mantra',
      'Shiva Panchakshara Stotra',
      'Om Somnathaya Namaha'
    ],
    meditation_spots: [
      'Sea-facing meditation area',
      'Garden area within temple complex',
      'Early morning hours in the main hall'
    ],
    spiritual_significance: 'The temple is believed to be where Lord Krishna left his earthly body. It represents the eternal cycle of creation and destruction. Pilgrims come here seeking liberation from the cycle of birth and death, and for blessings of prosperity and spiritual growth.'
  }
};

// Utility functions for the temple service
export class TempleKnowledgeService {
  
  static getTempleInfo(templeId: string = 'somnath'): ComprehensiveTempleInfo {
    // For now, return Somnath info. Can be extended for other temples
    return SOMNATH_TEMPLE_INFO;
  }

  static getTimingsForToday(): string {
    const temple = SOMNATH_TEMPLE_INFO;
    const morning = `${temple.timings.morning.opens} - ${temple.timings.morning.closes}`;
    const evening = `${temple.timings.evening.opens} - ${temple.timings.evening.closes}`;
    
    return `Morning: ${morning}, Evening: ${evening}`;
  }

  static getUpcomingAarti(): { name: string; time: string; description: string } | null {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    const temple = SOMNATH_TEMPLE_INFO;
    
    for (const aarti of temple.timings.aarti_schedule) {
      const [hours, minutes] = aarti.time.split(':');
      const aartiTime = parseInt(hours) * 60 + parseInt(minutes);
      
      if (aartiTime > currentTime) {
        return aarti;
      }
    }
    
    // If no aarti today, return first aarti of tomorrow
    return temple.timings.aarti_schedule[0];
  }

  static getFestivalInfo(month?: string): TempleFestival[] {
    const temple = SOMNATH_TEMPLE_INFO;
    
    if (month) {
      return temple.festivals.filter(festival => 
        festival.month.toLowerCase().includes(month.toLowerCase())
      );
    }
    
    return temple.festivals;
  }

  static getBookingInfo(serviceType?: string): TempleBooking[] {
    const temple = SOMNATH_TEMPLE_INFO;
    
    if (serviceType) {
      return temple.booking_services.filter(service => 
        service.type.toLowerCase().includes(serviceType.toLowerCase())
      );
    }
    
    return temple.booking_services;
  }

  static searchFacilities(query: string): TempleFacility[] {
    const temple = SOMNATH_TEMPLE_INFO;
    const searchTerm = query.toLowerCase();
    
    return temple.facilities.filter(facility => 
      facility.name.toLowerCase().includes(searchTerm) ||
      facility.description.toLowerCase().includes(searchTerm)
    );
  }

  static getContactInfo(): typeof SOMNATH_TEMPLE_INFO.contact_info {
    return SOMNATH_TEMPLE_INFO.contact_info;
  }

  static getRitualsByTime(timeSlot: 'morning' | 'evening' | 'all'): TempleRitual[] {
    const temple = SOMNATH_TEMPLE_INFO;
    
    if (timeSlot === 'all') {
      return temple.rituals;
    }
    
    return temple.rituals.filter(ritual => {
      const time = ritual.time.toLowerCase();
      return timeSlot === 'morning' ? 
        (time.includes('morning') || time.includes('6:') || time.includes('7:') || time.includes('8:')) :
        (time.includes('evening') || time.includes('7:') || time.includes('8:'));
    });
  }

  static formatTempleResponse(data: any, category: string): string {
    // Helper method to format responses for the chatbot
    switch (category) {
      case 'timings':
        return this.formatTimingsResponse(data);
      case 'rituals':
        return this.formatRitualsResponse(data);
      case 'festivals':
        return this.formatFestivalsResponse(data);
      case 'facilities':
        return this.formatFacilitiesResponse(data);
      case 'booking':
        return this.formatBookingResponse(data);
      default:
        return JSON.stringify(data, null, 2);
    }
  }

  private static formatTimingsResponse(temple: ComprehensiveTempleInfo): string {
    return `🕘 **${temple.basic_info.name} Timings:**

**Daily Darshan:**
• Morning: ${temple.timings.morning.opens} - ${temple.timings.morning.closes}
• Evening: ${temple.timings.evening.opens} - ${temple.timings.evening.closes}

**Special Darshan:**
• VIP Darshan: ${temple.timings.special.vip_darshan}

**Aarti Schedule:**
${temple.timings.aarti_schedule.map(aarti => `• ${aarti.name}: ${aarti.time}`).join('\n')}

📞 **Contact:** ${temple.contact_info.phone[0]}`;
  }

  private static formatRitualsResponse(temple: ComprehensiveTempleInfo): string {
    return `🙏 **Sacred Rituals at ${temple.basic_info.name}:**

${temple.rituals.map(ritual => 
  `**${ritual.name}**
  • Time: ${ritual.time}
  • Duration: ${ritual.duration}
  • Cost: ${ritual.cost}
  • Significance: ${ritual.significance}`
).join('\n\n')}

📞 **For booking:** ${temple.contact_info.phone[0]}`;
  }

  private static formatFestivalsResponse(temple: ComprehensiveTempleInfo): string {
    return `🎉 **Major Festivals at ${temple.basic_info.name}:**

${temple.festivals.map(festival =>
  `**${festival.name}** (${festival.date})
  • Significance: ${festival.significance}
  • Special Arrangements: ${festival.special_arrangements.join(', ')}`
).join('\n\n')}`;
  }

  private static formatFacilitiesResponse(temple: ComprehensiveTempleInfo): string {
    return `🏛️ **Facilities at ${temple.basic_info.name}:**

${temple.facilities.map(facility =>
  `✅ **${facility.name}**
  • Location: ${facility.location}
  • Availability: ${facility.availability}
  • Cost: ${facility.cost}`
).join('\n\n')}

All facilities are maintained for your comfort and convenience.`;
  }

  private static formatBookingResponse(temple: ComprehensiveTempleInfo): string {
    return `🎫 **Booking Services at ${temple.basic_info.name}:**

${temple.booking_services.map(service =>
  `**${service.type}**
  • Cost: ${service.cost}
  • Booking Methods: ${service.booking_method.join(', ')}
  • Advance Booking: ${service.advance_booking}`
).join('\n\n')}

📞 **Contact:** ${temple.contact_info.phone[0]}
🌐 **Website:** ${temple.contact_info.website}`;
  }
}

export default TempleKnowledgeService;