import { Cpu, Monitor, ShieldCheck, Wrench, Settings, Laptop, HardDrive, MousePointer2 } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  icon: any;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export const STRIPE_TEST_LINK = "https://buy.stripe.com/test_00w3cuacyduUe8y1tk3ks01";

export const CONTACT_INFO = {
  phone: '+1(810)316-9326',
  email: 'freepro583@gmail.com',
  address: '2511 W Schaumburg Rd, Schaumburg, IL 60194',
  hours: 'Mon - Sat: 9am - 6pm',
  telegram: 'https://web.telegram.org/@Molo4kou',
  github: 'https://github.com/ArsenDZ',
  instagram: 'https://www.instagram.com/molo4kou?igsh=MTlrc3F2YmhrMmRuYg%3D%3D&utm_source=qr',
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2962.646872584346!2d-88.1345431234125!3d42.02826397122557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fa9566264e9a7%3A0x88c4d7945037d2f!2suBreakiFix%20-%20Phone%20and%20Computer%20Repair!5e0!3m2!1sen!2sus!4v1710456789012!5m2!1sen!2sus"
};

export const SERVICES: Service[] = [
  {
    id: 'pc-repair',
    title: 'PC Repair',
    description: 'Expert hardware and software troubleshooting for all desktop systems.',
    price: '$30–50',
    icon: Wrench,
  },
  {
    id: 'virus-removal',
    title: 'Virus Removal',
    description: 'Deep malware scanning and system optimization to keep your data safe.',
    price: '$25',
    icon: ShieldCheck,
  },
  {
    id: 'laptop-cleaning',
    title: 'Laptop Cleaning',
    description: 'Internal dust removal and high-performance thermal paste replacement.',
    price: '$20',
    icon: Laptop,
  },
  {
    id: 'custom-pc',
    title: 'Custom PC Build',
    description: 'Professional assembly of high-end gaming or workstation PCs to your specs.',
    price: '$50+',
    icon: Cpu,
  },
  {
    id: 'windows-install',
    title: 'Windows Installation',
    description: 'Clean OS installation with all necessary drivers and updates.',
    price: '$15',
    icon: Monitor,
  },
  {
    id: 'software-install',
    title: 'Software Installation',
    description: 'Configuration of essential tools, creative suites, and specialized software.',
    price: 'Varies',
    icon: Settings,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Intel Core i9-14900K',
    description: '24-core desktop processor for extreme performance.',
    price: 589,
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=1000&auto=format&fit=crop',
    category: 'CPU',
  },
  {
    id: '2',
    name: 'NVIDIA RTX 4080 Super',
    description: 'High-end graphics card for 4K gaming and AI.',
    price: 999,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=1000&auto=format&fit=crop',
    category: 'GPU',
  },
  {
    id: '3',
    name: 'G.Skill Ripjaws S5 16GB',
    description: 'DDR5-6000 CL30 memory kit.',
    price: 60,
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=1000&auto=format&fit=crop',
    category: 'RAM',
  },
  {
    id: '4',
    name: 'Samsung 990 Pro 2TB',
    description: 'PCIe 4.0 NVMe M.2 SSD for blazing speeds.',
    price: 169,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?q=80&w=1000&auto=format&fit=crop',
    category: 'SSD',
  },
  {
    id: '5',
    name: 'Lian Li O11 Dynamic EVO',
    description: 'Premium mid-tower chassis with dual-chamber design.',
    price: 149,
    image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?q=80&w=1000&auto=format&fit=crop',
    category: 'Case',
  },
  {
    id: '6',
    name: 'Corsair RM850x',
    description: '850W 80+ Gold fully modular power supply.',
    price: 129,
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?q=80&w=1000&auto=format&fit=crop',
    category: 'PSU',
  },
  {
    id: '7',
    name: 'NZXT Kraken Elite 360',
    description: '360mm AIO liquid cooler with LCD display.',
    price: 279,
    image: 'https://images.unsplash.com/photo-1587202372162-6383f05ad064?q=80&w=1000&auto=format&fit=crop',
    category: 'Cooling',
  },
  {
    id: '8',
    name: 'Logitech G Pro X Superlight',
    description: 'Ultra-lightweight wireless gaming mouse.',
    price: 159,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=1000&auto=format&fit=crop',
    category: 'Peripherals',
  },
  {
    id: '9',
    name: 'Keychron Q1 Pro',
    description: 'Wireless custom mechanical keyboard.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=1000&auto=format&fit=crop',
    category: 'Peripherals',
  },
  {
    id: '10',
    name: 'AMD Ryzen 7 7800X3D',
    description: 'The ultimate gaming processor with 3D V-Cache.',
    price: 399,
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=1000&auto=format&fit=crop',
    category: 'CPU',
  },
  {
    id: '11',
    name: 'ASUS ROG Strix Z790-E',
    description: 'Premium Intel motherboard with WiFi 6E.',
    price: 429,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
    category: 'Motherboard',
  },
  {
    id: '12',
    name: 'Crucial P3 Plus 1TB',
    description: 'Affordable Gen4 NVMe SSD.',
    price: 79,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?q=80&w=1000&auto=format&fit=crop',
    category: 'SSD',
  },
  {
    id: '13',
    name: 'RX 9060 XT',
    description: 'Next-gen mid-range graphics powerhouse.',
    price: 379,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=1000&auto=format&fit=crop',
    category: 'GPU',
  },
  {
    id: '14',
    name: 'Noctua NH-D15',
    description: 'Legendary dual-tower air cooler.',
    price: 109,
    image: 'https://images.unsplash.com/photo-1587202372162-6383f05ad064?q=80&w=1000&auto=format&fit=crop',
    category: 'Cooling',
  },
  {
    id: '15',
    name: 'Corsair Vengeance 32GB',
    description: '32GB (2x16GB) DDR5-5600 RAM.',
    price: 115,
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=1000&auto=format&fit=crop',
    category: 'RAM',
  },
];

export const TESTIMONIALS = [
  {
    name: 'John Doe',
    text: 'Fixas Comp built my dream gaming PC. The cable management is incredible!',
    rating: 5,
  },
  {
    name: 'Sarah Smith',
    text: 'Saved my laptop after a coffee spill. Fast and very professional service.',
    rating: 5,
  },
  {
    name: 'Mike Johnson',
    text: 'The only place I trust for my business workstation repairs.',
    rating: 4,
  },
];
