import { Hotel, Bus, Cab, Booking, User } from '@/types';

// Mock Hotels Data
export const mockHotels: Hotel[] = [
  {
    id: 'h_001',
    name: 'SeaView Resort & Spa',
    city: 'Goa',
    coords: { lat: 15.4909, lon: 73.8278 },
    rating: 4.6,
    reviewCount: 847,
    priceFrom: 3500,
    thumbnails: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800'
    ],
    rooms: [
      { roomId: 'r1', type: 'Deluxe Room', price: 3500, availability: 5, beds: '1 King Bed', size: 35 },
      { roomId: 'r2', type: 'Premium Suite', price: 5500, availability: 3, beds: '1 King Bed + Sofa', size: 55 },
      { roomId: 'r3', type: 'Ocean View Villa', price: 12000, availability: 2, beds: '2 Queen Beds', size: 85 }
    ],
    amenities: ['pool', 'wifi', 'spa', 'restaurant', 'gym', 'beach-access'],
    description: 'Luxury beachfront resort with stunning ocean views and world-class amenities.'
  },
  {
    id: 'h_002',
    name: 'Mountain Retreat Lodge',
    city: 'Manali',
    coords: { lat: 32.2432, lon: 77.1892 },
    rating: 4.8,
    reviewCount: 562,
    priceFrom: 4200,
    thumbnails: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800'
    ],
    rooms: [
      { roomId: 'r1', type: 'Mountain View Room', price: 4200, availability: 8, beds: '1 Queen Bed', size: 30 },
      { roomId: 'r2', type: 'Luxury Cottage', price: 7500, availability: 4, beds: '1 King Bed', size: 60 }
    ],
    amenities: ['wifi', 'restaurant', 'fireplace', 'mountain-view', 'parking'],
    description: 'Cozy mountain lodge surrounded by pristine Himalayan peaks.'
  },
  {
    id: 'h_003',
    name: 'Heritage Palace Hotel',
    city: 'Jaipur',
    coords: { lat: 26.9124, lon: 75.7873 },
    rating: 4.5,
    reviewCount: 1203,
    priceFrom: 2800,
    thumbnails: [
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
      'https://images.unsplash.com/photo-1455587734955-081b22074882?w=800'
    ],
    rooms: [
      { roomId: 'r1', type: 'Heritage Room', price: 2800, availability: 12, beds: '1 Double Bed', size: 28 },
      { roomId: 'r2', type: 'Royal Suite', price: 8500, availability: 2, beds: '1 King Bed', size: 75 }
    ],
    amenities: ['wifi', 'restaurant', 'pool', 'heritage-tour', 'spa'],
    description: 'Experience royal Rajasthani hospitality in this restored palace.'
  },
  {
    id: 'h_004',
    name: 'Backwater Houseboat',
    city: 'Kerala',
    coords: { lat: 9.4981, lon: 76.3388 },
    rating: 4.7,
    reviewCount: 428,
    priceFrom: 6000,
    thumbnails: [
      'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800',
      'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800'
    ],
    rooms: [
      { roomId: 'r1', type: 'Standard Houseboat', price: 6000, availability: 6, beds: '1 Double Bed', size: 40 },
      { roomId: 'r2', type: 'Premium Houseboat', price: 9500, availability: 3, beds: '2 Bedrooms', size: 80 }
    ],
    amenities: ['wifi', 'meals-included', 'backwater-cruise', 'fishing', 'ac'],
    description: 'Unique floating accommodation on the serene Kerala backwaters.'
  },
  {
    id: 'h_005',
    name: 'Urban Loft Hotel',
    city: 'Mumbai',
    coords: { lat: 19.076, lon: 72.8777 },
    rating: 4.3,
    reviewCount: 956,
    priceFrom: 3200,
    thumbnails: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800'
    ],
    rooms: [
      { roomId: 'r1', type: 'Studio Room', price: 3200, availability: 15, beds: '1 Queen Bed', size: 25 },
      { roomId: 'r2', type: 'Executive Suite', price: 5800, availability: 6, beds: '1 King Bed', size: 45 }
    ],
    amenities: ['wifi', 'gym', 'restaurant', 'rooftop-bar', 'business-center'],
    description: 'Modern boutique hotel in the heart of Mumbai financial district.'
  }
];

// Mock Buses Data
export const mockBuses: Bus[] = [
  {
    id: 'b_001',
    operator: 'Royal Travels',
    from: 'Mumbai',
    to: 'Goa',
    departure: '2025-12-20T22:00:00Z',
    arrival: '2025-12-21T06:30:00Z',
    duration: '8h 30m',
    seatLayout: { rows: 10, cols: 4 },
    seats: generateSeats(10, 4),
    price: 850,
    amenities: ['wifi', 'ac', 'charging-point', 'water-bottle']
  },
  {
    id: 'b_002',
    operator: 'VRL Travels',
    from: 'Mumbai',
    to: 'Goa',
    departure: '2025-12-20T21:00:00Z',
    arrival: '2025-12-21T05:00:00Z',
    duration: '8h',
    seatLayout: { rows: 12, cols: 4 },
    seats: generateSeats(12, 4),
    price: 950,
    amenities: ['wifi', 'ac', 'blanket', 'snacks']
  },
  {
    id: 'b_003',
    operator: 'Neeta Travels',
    from: 'Delhi',
    to: 'Jaipur',
    departure: '2025-12-20T06:00:00Z',
    arrival: '2025-12-20T11:30:00Z',
    duration: '5h 30m',
    seatLayout: { rows: 10, cols: 4 },
    seats: generateSeats(10, 4),
    price: 650,
    amenities: ['ac', 'water-bottle']
  },
  {
    id: 'b_004',
    operator: 'Volvo Premium',
    from: 'Bangalore',
    to: 'Chennai',
    departure: '2025-12-20T23:00:00Z',
    arrival: '2025-12-21T05:30:00Z',
    duration: '6h 30m',
    seatLayout: { rows: 8, cols: 4 },
    seats: generateSeats(8, 4),
    price: 1200,
    amenities: ['wifi', 'ac', 'entertainment', 'dinner']
  }
];

function generateSeats(rows: number, cols: number): any[] {
  const seats = [];
  for (let r = 1; r <= rows; r++) {
    for (let c = 1; c <= cols; c++) {
      if (c === 2 || c === 3) { // Skip aisle
        continue;
      }
      const available = Math.random() > 0.3;
      const type = r <= 2 ? 'premium' : 'regular';
      seats.push({
        id: `${r}-${c}`,
        row: r,
        col: c > 2 ? c - 1 : c,
        type,
        price: type === 'premium' ? 1.3 : 1,
        available
      });
    }
  }
  return seats;
}

// Mock Cabs Data
export const mockCabs: Cab[] = [
  {
    id: 'c_001',
    city: 'Goa',
    vehicleType: 'Hatchback',
    baseFare: 100,
    perKm: 10,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400',
    capacity: 4
  },
  {
    id: 'c_002',
    city: 'Goa',
    vehicleType: 'Sedan',
    baseFare: 150,
    perKm: 14,
    image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=400',
    capacity: 4
  },
  {
    id: 'c_003',
    city: 'Goa',
    vehicleType: 'SUV',
    baseFare: 200,
    perKm: 18,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400',
    capacity: 6
  },
  {
    id: 'c_004',
    city: 'Goa',
    vehicleType: 'Premium',
    baseFare: 350,
    perKm: 25,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400',
    capacity: 4
  }
];

// Mock Bookings Data
export const mockBookings: Booking[] = [
  {
    id: 'bk_001',
    type: 'hotel',
    status: 'confirmed',
    createdAt: '2025-12-01T10:30:00Z',
    itemId: 'h_001',
    itemName: 'SeaView Resort & Spa',
    details: {
      checkIn: '2025-12-20',
      checkOut: '2025-12-23',
      guests: 2,
      roomType: 'Deluxe Room'
    },
    totalAmount: 10500,
    invoiceUrl: '/invoices/bk_001.pdf'
  },
  {
    id: 'bk_002',
    type: 'bus',
    status: 'confirmed',
    createdAt: '2025-12-05T14:20:00Z',
    itemId: 'b_001',
    itemName: 'Royal Travels - Mumbai to Goa',
    details: {
      seats: ['3A', '3B'],
      departureDate: '2025-12-20',
      passengers: [
        { name: 'John Doe', age: 28, gender: 'M' },
        { name: 'Jane Doe', age: 26, gender: 'F' }
      ]
    },
    totalAmount: 1700
  }
];

// Mock User
export const mockUser: User = {
  id: 'u_001',
  name: 'Traveler',
  email: 'traveler@example.com',
  phone: '+91 98765 43210'
};

// Popular Destinations
export const popularDestinations = [
  { name: 'Goa', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600', hotels: 245, tagline: 'Beach Paradise' },
  { name: 'Manali', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600', hotels: 180, tagline: 'Mountain Magic' },
  { name: 'Jaipur', image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600', hotels: 312, tagline: 'Royal Heritage' },
  { name: 'Kerala', image: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=600', hotels: 198, tagline: 'God\'s Own Country' },
  { name: 'Mumbai', image: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=600', hotels: 520, tagline: 'City of Dreams' },
  { name: 'Udaipur', image: 'https://images.unsplash.com/photo-1524230507669-5ff97982bb5e?w=600', hotels: 156, tagline: 'Lake City' }
];
