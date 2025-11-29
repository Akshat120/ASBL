export interface Project {
  id: string;
  name: string;
  location: string;
  description: string;
  priceRange: string;
  status: 'Under Construction' | 'Ready to Move' | 'Pre-Launch';
  image: string;
  units: string;
  area: string;
}

export const projects: Project[] = [
  {
    id: '1',
    name: 'ASBL Spire',
    location: 'Kokapet, Hyderabad',
    description: 'Luxury 3 BHK apartments with modern amenities and breathtaking views. Designed for contemporary living.',
    priceRange: '₹1.5 Cr - ₹2.2 Cr',
    status: 'Under Construction',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80', // Placeholder
    units: '3 BHK',
    area: '1900 - 2500 sq.ft'
  },
  {
    id: '2',
    name: 'ASBL Springs',
    location: 'Pocharam, Hyderabad',
    description: 'Spacious apartments with lush green surroundings. Perfect for families looking for peace and tranquility.',
    priceRange: '₹80 L - ₹1.2 Cr',
    status: 'Ready to Move',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80', // Placeholder
    units: '2 & 3 BHK',
    area: '1200 - 1800 sq.ft'
  },
  {
    id: '3',
    name: 'ASBL Spectra',
    location: 'Gachibowli, Hyderabad',
    description: 'Premium high-rise apartments in the heart of the financial district. Unmatched connectivity and luxury.',
    priceRange: '₹2.0 Cr - ₹3.5 Cr',
    status: 'Pre-Launch',
    image: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80', // Placeholder
    units: '3 & 4 BHK',
    area: '2200 - 3500 sq.ft'
  },
  {
    id: '4',
    name: 'ASBL Loft',
    location: 'Hitech City, Hyderabad',
    description: 'Smart homes for the modern professional. Compact yet luxurious, with state-of-the-art automation.',
    priceRange: '₹1.1 Cr - ₹1.8 Cr',
    status: 'Under Construction',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80', // Placeholder
    units: '2 BHK',
    area: '1100 - 1400 sq.ft'
  }
];

