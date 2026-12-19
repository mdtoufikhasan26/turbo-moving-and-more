import { Home, Building2, Package, Truck, Sofa, Trash2 } from 'lucide-react';

export const SERVICES = [
  {
    id: 'residential-moving',
    title: 'Residential Moving',
    shortDesc:
      'Safe, efficient local and regional moves for apartments, condos, and family homes of all sizes.',
    fullDesc:
      'Full-service home, apartment, and condo relocations. We handle disassembly, padding, loading, transport, and room-by-room placement with care.',
    icon: Home,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    subServices: [
      'Apartment & Condo Moves',
      'Single-Family Home Relocations',
      'Furniture Disassembly & Reassembly',
      'Blanket Wrapping & Floor Protection',
      'Local & Regional Moves',
    ],
  },
  {
    id: 'commercial-moving',
    title: 'Commercial Moving',
    shortDesc:
      'Minimize downtime with organized office, retail, and workspace relocations tailored to your schedule.',
    fullDesc:
      'Efficient office, retail, and warehouse moves designed to keep your business running smoothly with minimal downtime and organized labeling.',
    icon: Building2,
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
    subServices: [
      'Office & Corporate Relocations',
      'Retail & Storefront Moves',
      'Desk, Cubicle & Conference Setup',
      'After-Hours & Weekend Scheduling',
      'Warehouse & Inventory Transfers',
    ],
  },
  {
    id: 'packing-services',
    title: 'Packing Services',
    shortDesc:
      'Full-service or partial packing using durable boxes, wrapping, and labeling to keep valuables secure.',
    fullDesc:
      'Professional packing and unpacking using sturdy boxes, bubble wrap, and clear labeling to protect fragile and everyday items.',
    icon: Package,
    image:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=900&q=80',
    subServices: [
      'Full-Home & Partial Packing',
      'Fragile, Glassware & Art Protection',
      'Wardrobe & Linen Boxing',
      'Room-by-Room Labeling',
      'Unpacking & Box Removal',
    ],
  },
  {
    id: 'furniture-delivery',
    title: 'Furniture Delivery',
    shortDesc:
      'White-glove pickup and delivery for single pieces, retail purchases, or multi-room furniture sets.',
    fullDesc:
      'Safe, prompt pickup and delivery for retail purchases, marketplace finds, or single heavy pieces straight to your room of choice.',
    icon: Truck,
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
    subServices: [
      'Retail Store Pick-Up & Delivery',
      'Facebook Marketplace & Private Pick-Up',
      'White-Glove Room Placement',
      'Single-Item Heavy Lifting',
      'In-Home Assembly & Setup',
    ],
  },
  {
    id: 'cleanouts-and-more',
    title: 'Cleanouts & More',
    shortDesc:
      'Fast estate, garage, basement, and property cleanouts leaving your space spotless and ready.',
    fullDesc:
      'Complete property, garage, basement, attic, and estate cleanouts. We haul away unwanted items quickly and responsibly.',
    icon: Sofa,
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80',
    subServices: [
      'Estate & Foreclosure Cleanouts',
      'Garage, Attic & Basement Clearing',
      'Storage Unit Cleanouts',
      'Appliance & Bulk Item Hauling',
      'Broom-Swept Final Finish',
    ],
  },
  {
    id: 'free-eviction-pick-up',
    title: 'Free Eviction Pick Up',
    shortDesc:
      'Dependable, hassle-free eviction set-out and pick up services for landlords and property managers.',
    fullDesc:
      'Fast, reliable eviction set-out and curb pick up services for landlords and property management teams at zero cost.',
    icon: Trash2,
    image:
      'https://images.unsplash.com/photo-1730154838368-c37b1fdebcf6?auto=format&fit=crop&w=900&q=80',
    subServices: [
      'Curbside Eviction Set-Out Pick-Up',
      'Landlord & Property Manager Support',
      'Fast Turnaround Dispatch',
      'Zero-Cost Qualifying Pick-Ups',
      'Clean Curbside Completion',
    ],
  },
];
