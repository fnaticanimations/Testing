export interface Car {
  id: string;
  make: string;
  model: string;
  year: string;
  price: number;
  mileage: string;
  transmission: string;
  image: string;
  status?: 'New Arrival' | 'Featured' | 'Deal of the Week';
  stockId: string;
  engine: string;
  fuel: string;
  chassis: string;
  color: string;
  drive: string;
  seats: string;
  description: string;
}

export const CARS: Car[] = [
  {
    id: '1',
    make: 'Toyota',
    model: 'Land Cruiser ZX',
    year: '2021',
    price: 68400,
    mileage: '24,500 km',
    transmission: 'Automatic',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_zSVWlxiIsysoi1nxu2lPVCnBAX_6b4fe-sqyvXAv9VZXi0vkCyllPRAirajfYPxveclZVkizlorOYbGGBV8VGut8XqpLEV-lZAD4kV56Bi8ocpH_r1Ks_9knnpHQ8fCfSi4bWKv242FdM12MxVil8lVqeD1r9yy7KzYXhKrlUqLx5502xCVm7UAPvLM_3VT4ipRKiOuEU-Ttd73PPNAeJX8O_fMGHhQ0k3M_nZHOKUT46weXHSe_8B-hlVWb5LIxx2iZ1ap6_rro',
    status: 'New Arrival',
    stockId: 'AST-77421',
    engine: '3,445 CC',
    fuel: 'Petrol',
    chassis: 'VJA300W-0012345',
    color: 'Precious White Pearl (090)',
    drive: 'Full-Time 4WD',
    seats: '7 Seats',
    description: 'This pristine 2021 Toyota Land Cruiser ZX represents the pinnacle of Japanese luxury off-roading. Featuring the high-performance V6 Twin-Turbo engine, this vehicle offers unmatched power and smooth delivery.'
  },
  {
    id: '2',
    make: 'Nissan',
    model: 'GT-R Premium',
    year: '2019',
    price: 92500,
    mileage: '12,100 km',
    transmission: 'DCT',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCMW5v4AkEN9e-PE0oqTGbQIcuEEVv9zqhxoZcoBDHAJTXZ5p-Rx9UqGWVcyYwfzXnj1QEDlKTNPzbFNQOrL7c9kvwNtKT5IBUiLAL0dhjqob0R3DC3Ez6YD3JAQQ--KGPUBNqHPvA2zv40X0Wzl0owOLeEahX-ftJohcVAKupPVjhBUcl_4pKfVjs2Z-ij-mbsJQMz5_zNX5k6BQKrA26z_BGUl0CJHh6iATpXMES9VGIl4ZsJwYTfxnusAaFX41epqtVzecCpGRV',
    status: 'Featured',
    stockId: 'AST-88201',
    engine: '3,800 CC',
    fuel: 'Petrol',
    chassis: 'R35-0012345',
    color: 'Bayside Blue',
    drive: 'AWD',
    seats: '4 Seats',
    description: 'The legendary Godzilla. This 2019 GT-R Premium is in immaculate condition with low mileage and full service history.'
  },
  {
    id: '3',
    make: 'Honda',
    model: 'Civic Type R Limited',
    year: '2022',
    price: 44200,
    mileage: '8,200 km',
    transmission: 'Manual',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQfut3OXn8Nw78_DNhY77RPBYNSzQpO7whPRi5UPmUnCB9N9Hahn-bzdVuBoLFMzE3XQf8OQEv5lzV9FBj7ms_-IJNNZde3x-BRk9afvDVpOdq3uIrUEaMKEcFCmgppbOglgjrQoHET-3N66VGZ64EE9JfdSyj-KK3E62NzRfU3qEvZfBGQ89KJV9b5sGk_ctMSt2CpAJntTY49_l6mgJne-foNRPY3ciO-2WguTLudUkKbvgkPOEEjcKcjhiVI7CPHeniPbmH1FNZ',
    stockId: 'AST-33104',
    engine: '2,000 CC',
    fuel: 'Petrol',
    chassis: 'FL5-0012345',
    color: 'Championship White',
    drive: 'FWD',
    seats: '4 Seats',
    description: 'The ultimate front-wheel drive performance machine. This FL5 Type R is a collector-grade example.'
  },
  {
    id: '4',
    make: 'Mitsubishi',
    model: 'Pajero Final Ed.',
    year: '2018',
    price: 31800,
    mileage: '56,000 km',
    transmission: 'Automatic',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAM4NfzpAZakdKOazh9-oJo7QTAKq6G8fr0pnhkeX4il2PLfWdGoPE9YFBY1k3RTNQysas3ZYfCwFj9Eo-ilN5wpZkOvy_apBziDIAPOP7DjdijsVIMCgBovypLm-GrdMkOSVMir3_mPQWB_97EvPI9sh3tQlyyYiWE3bad7CVTlOD0vS6Fnm1s7AjL_0qU8GiLoXHjpc09Iq44jVA2lZg7TcdzJnAm8NkMD6udEmqCYBVIpoCct6unUdbk_AQ8mir2njeqW7ZV8qsG',
    stockId: 'AST-12055',
    engine: '3,200 CC',
    fuel: 'Diesel',
    chassis: 'V98W-0012345',
    color: 'Sterling Silver',
    drive: '4WD',
    seats: '7 Seats',
    description: 'A rare Final Edition Pajero. Rugged, reliable, and iconic. Perfect for both city and off-road adventures.'
  },
  {
    id: '5',
    make: 'Subaru',
    model: 'Forester Sport',
    year: '2020',
    price: 24500,
    mileage: '33,400 km',
    transmission: 'CVT',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFloe6hM9rGogePFYpJAgw4kJrpF8yhASZXSg9pPqLvrr8dPMoyBhLnfRd2D91l63X-qcovZKKnG9i9mAk_GFLTdE9ZePdMoE8nFydJT_EnbYVJF-PYREq6htMJX0XNa7ZI7r5xPaeU61j8p9ft-OSzRY1Un21FTK_RTFUOe-HdqtCHuysAPRLg9p6nZnUO3VL0e5XMwn7bys8wmWeoRx0pXQqLVH2qVebu-Pdb7dduLJrc_Pe-Hcr7A8U1sIm8NLKoxh3ILeE3BQO',
    stockId: 'AST-77109',
    engine: '2,500 CC',
    fuel: 'Petrol',
    chassis: 'SK9-0012345',
    color: 'Jasper Green Metallic',
    drive: 'AWD',
    seats: '5 Seats',
    description: 'Practicality meets performance. The Forester Sport offers Subaru\'s legendary Symmetrical AWD and advanced safety features.'
  },
  {
    id: '6',
    make: 'Mazda',
    model: 'CX-5 XD L-Package',
    year: '2019',
    price: 19200,
    mileage: '41,200 km',
    transmission: 'Automatic',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBe3eShGJy2HuTjDWMUfZySpabNQwBlgL7CuTJYo6wJHQRerskjshBCR75KBYdjTNzkXkJ4SIHeWUasDTgRemVyLKLfI5TmGnyHG1chVKxMkWE6UPZlYZNbHinVKogmF1xOMJPooeIGqlaYy06cRv5Pij2Jjy0WKQdiyTK3R9CItEdDizxN-g6zPLPcCzGtO4tdyECT6f-WZmTYCL8-DPHVHlNlQvVKiJamld9tAPyBb3zEm--TebBZn-X1aCyxqrEFeqdBHqjF9ikZ',
    stockId: 'AST-55602',
    engine: '2,200 CC',
    fuel: 'Diesel',
    chassis: 'KF2P-0012345',
    color: 'Soul Red Crystal',
    drive: 'AWD',
    seats: '5 Seats',
    description: 'Elegant design and premium interior. This CX-5 XD L-Package offers a refined driving experience with excellent fuel efficiency.'
  }
];
