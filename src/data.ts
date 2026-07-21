import { Product, PromoCode } from './types';

export const CATEGORIES = [
  'Groceries',
  'Everything Else',
  'Pharmacy',
  'Wholesale',
  'Store Finder'
];

export const PRODUCTS: Product[] = [
  // --- FLASH DEALS ---
  {
    id: "fd-1",
    name: "FairPrice Frozen Seaweed Chicken",
    price: 7.60,
    badge: "Any 2 At $9.95",
    badgeType: "orange",
    rating: 4.1,
    reviewsCount: 86,
    imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLu4RO4w6ovg3k5e6a0-4pDMBk-cezZkZqexn6Rxd8UKzMxUeZ-7vcOrSKNdY9fBEKlVmQ1392UxWAH5OtsKUZU9yOLy54_04Rj2ZdEKHx03G8CNLw7FPDK2vuavSPKbg4D44xEZS6VK4_Q4CruidpXhXKcY0z83vt1mrWtNncAadPLrK0c7-YaiBlZNQzttOOqK3vGAbRg1_wBhOjbP8BXnhb0EEOPcZAQAmoHSAWGgvf3puJsqC56SA7w",
    category: "Flash Deals",
    subCategory: "Groceries",
    weight: "500g",
    brand: "FairPrice",
    description: "Crispy and juicy chicken bites wrapped in premium quality seaweed. Perfect for air frying or deep frying. A favorite among families, especially for parties and quick snacks."
  },
  {
    id: "fd-2",
    name: "Yeo's Packet Drink - Longan Red Date",
    price: 9.25,
    originalPrice: 11.51,
    badge: "Save $2.26",
    badgeType: "red",
    rating: 4.7,
    reviewsCount: 92,
    imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLvWirXtFj7HQjSr75yb_NVQMCCzIX_wGkX6hjucQv8fby95KOAl2XMXrxO7-YX79DLvtohzFvXSco4onxeGjRkZAoSnOF0URFc4NrkUuo-xshN5euOiRAlOddNeeLiO9X_6sCeACG4vebJMSNAnROqbMQoogRdZEAXFhRzgxxgBcY28gJ2YgC8Olx3HFqjI_7dC3p77t4v4CmwavVO-ECk5z7FSqN791TyjWYEHdmVq8ZNIxRa7lcouQg",
    category: "Flash Deals",
    subCategory: "Groceries",
    weight: "24 x 250ml",
    brand: "Yeo's",
    description: "Enjoy a soothing traditional blend of sweet Longan and Red Dates. Formulated to offer a comforting taste that revitalizes. Brewed with high quality herbal extracts."
  },
  {
    id: "fd-3",
    name: "Golden Chef Royale Thai Hom Mali Fragrant Rice",
    price: 11.95,
    originalPrice: 16.95,
    badge: "Spend $500 Free Gift",
    badgeType: "blue",
    rating: 4.4,
    reviewsCount: 39,
    imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLujBvtWkXOcBF-uiFVy4r70aTD_Lot5KzteGAU-z7dqQ_5CUXJosSzZULMtTrgYCb_VyzZOg2P33vIVD249KpRRoOnbI4fZ33DcOqpvvZeqSGMY90bplxXeIhWimAAoIgKpi5jUZvjjQvs2U7OrVyEeDvLs-Jms4K2kQhEnqY1cJeVfCLlrmB5dEHMecAmq0rCR03trCFUGE0ISQHieUl2HJfda5LkFZ0iqomvtNlYC5HWDfAzG-eyBuOY",
    category: "Flash Deals",
    subCategory: "Groceries",
    weight: "5kg",
    brand: "Golden Chef",
    description: "Grown in the high-altitude fields of Northeastern Thailand, this AAA-grade Jasmine rice delivers a beautiful natural floral fragrance and sticky, pillowy softness when steamed."
  },
  {
    id: "fd-4",
    name: "Cloversoft 4 in 1 Supreme Laundry Capsules",
    price: 9.95,
    badge: "Any 2 At $9.95",
    badgeType: "orange",
    rating: 4.8,
    reviewsCount: 17,
    imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLsuuc6AoIY_p95YWPFOUctr9Grc_bdM_lrPbz5r3NIZ5URNyF1_oSueDujXj35PZcCN6SwOaFrTKdPJc-0PKmd7ihmiIZubVgUSIre-ZkeDPOOnKJ0XdnvxTKQ2DRWLlGBVFt5hYxCV_-142wYM1EI5-Ivb8pKJk4J_4DCuAgAaPxwFMc-0IB0ZrcXlmMMHbIMaa1TOOpHAUmM1FUQO44GcYuDVOo1OMTYmcDYYV_OKzVtteKG-UQ3Ddw",
    category: "Flash Deals",
    subCategory: "Groceries",
    weight: "20 Packs",
    brand: "Cloversoft",
    description: "Plant-derived laundry pods providing deep fabric protection, anti-dust mite protection, scent booster, and heavy soil stain removal. Vegan and eco-friendly packaging."
  },

  // --- RECOMMENDED FOR YOU ---
  {
    id: "rec-1",
    name: "SongHe AAA Thai Hom Mali Rice - New Crop",
    price: 16.95,
    badge: "Spend $500 Free gift",
    badgeType: "blue",
    rating: 4.8,
    reviewsCount: 142,
    imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLsx6T8ePOHPuMNBg8aaGthpzO4OWzH3VYJhhqBGMeQU6BUaOOepuI3XcdpFoMTTFA56ODu3IUPrA35odB5hzTfKxjV3MfpSTI9I4yZJfZAo2meNNBXsI_5RHTO7R5oDJ13wur3EU4Pb2vKk9dbVCEDJqUUFbKwlw_YLz2n3Gy5XvGNr0KbnK9r9nXBwrhBS49RyqQhl-ZxxlZiW7-t4s9SzoePGwJ3HDGNtcHQmpHgtegrj42JP5q9PYg",
    category: "Recommended for you",
    subCategory: "Groceries",
    weight: "5kg",
    brand: "SongHe",
    description: "Premium fragrant white rice freshly harvested from the fertile plains of Thailand. Recognized across Singapore for its perfect soft texture and rich aromatic fragrance."
  },
  {
    id: "rec-2",
    name: "Meiji Fresh Milk - Regular 2L",
    price: 6.70,
    badge: "Save $0.27",
    badgeType: "red",
    rating: 4.9,
    reviewsCount: 310,
    imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLufWLWl7PdKHwSBSRiBah0GfYq7NEZOzyH5cEtEKkwMydOT1_b2T5_tAqTvT-JEdUzT7a7S7MLPBIpToQWO4RWdG-GAntnzoP5k0PrgEJmiixgh-DKvZReI4Zk1crH_jp16GVPh-4TfyLtXD-NqvYDS191FvHUvXCqAAAAGBglnGPks-ocUVxNJsFMVGFhrbaLVQivNqDb8DdR3biOUT7Z0DddItDsd5LNn9s4AeU2X8H6XcHWFvcOIxqc",
    category: "Recommended for you",
    subCategory: "Groceries",
    weight: "2L",
    brand: "Meiji",
    description: "No. 1 Fresh Milk in Singapore! Premium 100% fresh cow's milk offering a rich, creamy taste and packed with natural calcium, proteins, and essential vitamins."
  },
  {
    id: "rec-3",
    name: "Dove Body Wash - Beauty Nourishing 1L",
    price: 5.90,
    badge: "Save $4.05",
    badgeType: "red",
    rating: 4.6,
    reviewsCount: 118,
    imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLucoG3nzmjAux0DH3IWIW2AxiX69Dw6nVK2eFoFUXPC5dNE_JcnzpgADPcH9gQL3KB9eU0KA7zRIhUZ3xAkFTV-pgQGH1hQ9PUZt9cQ8H3OGkTFmzoc9hLh7aME5F9mzHfRszCvqnasp-PpJh5HzrzgjNpxFCuk7fJCphtsqSOWvvCqmn3dxScL4BRSrvKR_efQjjVd6iljpcPepx4kqqpDxRilV4EE79rw7kRzo8YrISXk2B4_D_iJu-I",
    category: "Recommended for you",
    subCategory: "Pharmacy",
    weight: "1L",
    brand: "Dove",
    description: "Nourishes deep into the surface layers of the skin. Gives you softer, smoother skin after just one shower. Infused with NutriumMoisture technology for gentle cleansing."
  },
  {
    id: "rec-4",
    name: "Seara Frozen Chicken - Legs (Boneless) 2kg",
    price: 8.95,
    badge: "Save $2.75",
    badgeType: "red",
    rating: 4.3,
    reviewsCount: 65,
    imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLu82yuk2tKYTM2EVtk9l5z2-LZK8VAzJLhmTCE0IK7DpsbSaLXhleGptUebpcQeYBk3vlGuPiWEQ3p5jvYfYSmKnwsUwTCj6EqE8kmwKCezK9Tz5y73nGi2kXh5fAua6JBaVy9zyrZgeyhBNtVQG89kAf-HOgzxW-7natVN9pI4DcfYSOs9ucQ4jCSuEktGbdwAiqdinyd3ZLZC_a9jiGbR5PSMBhkG-DeRiNTdotzKy0HmD9Hwrk6JDw",
    category: "Recommended for you",
    subCategory: "Groceries",
    weight: "2kg",
    brand: "Seara",
    description: "Highest-quality frozen boneless chicken legs sourced responsibly. Incredibly succulent, tender, and clean. Ideal for roasting, stir-fries, or home-made chicken chops."
  },
  {
    id: "rec-5",
    name: "Pasar Prepacked Carrots 500g",
    price: 0.95,
    badge: "Buy 2 At $1.80",
    badgeType: "orange",
    rating: 4.5,
    reviewsCount: 84,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOrlAjZRpaZXQewte2bziqimD0BDenCj8AokXE7C8PAW_Z4zirGN_088l8mASOaBz2I5b-EkLv2ZRCYjdy1XtboMGBbpXNkyRmtPZ8BxOC3p1JJBrEMo8EicN7V9krHYH7icn98qdfUVI31VQejw_RcDl3CSWdsLUbpF33HATdZmlN3ZH0n24tzJ3bwALuLiBA1XKJS5sK1bMabytyjuFScIaR8SWkGw3BoLbEm5c9cEu-2Za4n_um",
    category: "Recommended for you",
    subCategory: "Groceries",
    weight: "500g",
    brand: "Pasar",
    description: "Vibrant, farm-fresh orange carrots loaded with Vitamin A and Beta-Carotene. Handpicked and washed carefully. Perfect for comforting soups, salads, and vegetable stir-fries."
  },
  {
    id: "rec-6",
    name: "FairPrice Artisan Loaf - Multigrain",
    price: 4.20,
    badge: "Hot",
    badgeType: "red",
    rating: 4.7,
    reviewsCount: 52,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPvxQkyOsykdHkD_ummlm0I0_ZwiPujsALN3c_sOx4UoFYZAyM6hjqBkJgWnMOOL1onVuycposbIBkcWu0aXFOkRrnM9w_EK8B5_e35cZC1VDYe_p3SrTcGoPilFo-nRJYO9YNkjBUdNcpYVd2za47y2xixRSBTy5vckgZe1YBACkY5LiZbvkC5z5u9b3wuZQPY3Bk1dzBYsiQmD6hEuoJzRmYE5zgDRv3eaNhljA3qjt0l28qchdl",
    category: "Recommended for you",
    subCategory: "Groceries",
    weight: "400g",
    brand: "FairPrice Baker",
    description: "Rustic European-style multigrain loaf baked fresh daily using wholesome grains and premium flour. Crisp crust outside, fluffy and rich inside. Excellent with spreads."
  },

  // --- WHAT'S HOT NOW ---
  {
    id: "hot-1",
    name: "Malaysia Red Seedless Watermelon",
    price: 4.50,
    rating: 4.2,
    reviewsCount: 215,
    imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLtDi7rR0VVxEqDqCb3W8CoaoRBA-EhQMzi2xaPzcJmu6FgAKo8cmgp9qv1KUjlJ27-CUt99rjntosI23TNVlG1ln8Yyl9CIDK-eO6q25jjOE23EAFQhcgLoveGXG8ep_8LUyLAllyuRxVV4KMWLjqjfC9C7yEoyuBBdxU6eKD4OX8x4c5c0zAGN3HnSPukohzAUx6F-5NUe5BFDJbBjX7qCVBF27ykIu2hbhECdtoySP3l4Z3RuMgLFRA",
    category: "What's hot now",
    subCategory: "Groceries",
    weight: "1 Piece (2.5kg - 3.5kg)",
    brand: "Fresh Source",
    description: "Incredibly sweet, thirst-quenching, seedless red watermelons grown and harvested fresh in Malaysia. Packed full of natural hydration, vitamin C, and antioxidants."
  },
  {
    id: "hot-2",
    name: "Mermaid Premium Frozen Smoked Salmon",
    price: 7.90,
    rating: 4.6,
    reviewsCount: 110,
    imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLsxCSTPZczD5OLZQv8WYAkvErhPVE8gfV4SjRDwvp7dEAWX8cIC1rND0LlQJcAkCu1RowmmzPlw2bs3l7_BWdTGVALLXkleF8-fhqgdZUsVn9fGCQDA7sO_ztC8yTPblptoECESySKFn0b8u3rZ01P0vz_hjtOtmgBHHYttsHhZO-0AVSwyk6RQ63bG0EKKyGWSAKmTYwlsKa5hHRqiyGPHxGPTIpNT7uDv-i0XPTcZFa-9mPOkq9XmS6Q",
    category: "What's hot now",
    subCategory: "Groceries",
    weight: "100g",
    brand: "Mermaid",
    description: "Pre-sliced ocean cold-water salmon, smoked to perfection over beechwood chips. Offers a delicate salty-smoky flavor profile that pairs beautifully with bagels and cream cheese."
  },
  {
    id: "hot-3",
    name: "Farmers Union Greek Style High Protein Yogurt",
    price: 3.65,
    rating: 4.7,
    reviewsCount: 78,
    imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLuPOddUGs6-KCv9dbf_hwzDjxPvOWaYuW-YXLsMNFRXI-J4uyPyuNtEPVXldh-DOYTyfY7-mwaW4d2alN_CSGZiYcYYLvYW3AYnFmFyeIhoOPastWXZZ7qLmHyfEClmIW0oIWVPxObJCOHajx3os5hy65BRbGn4LjLfp9CYrqQ4pYyAwRYqXOXdPL_dV-HSDICpkNAlK6kJn0w82k258h-DUE2_eBMWa55CeqQ74D9x4cCf0JFjByMxO0Q",
    category: "What's hot now",
    subCategory: "Groceries",
    weight: "500g",
    brand: "Farmers Union",
    description: "Thick, creamy Greek style yogurt containing 15g of natural protein per serving with no added sugar. Crafted with simple dairy ingredients to support a healthy lifestyle."
  },
  {
    id: "hot-4",
    name: "Sadia IQF Chicken Drumstick 1kg",
    price: 6.50,
    rating: 4.4,
    reviewsCount: 122,
    imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLsAjAuZXV8ZFM6k9qxZdcSUXp2ixlbFyWpGEyDTF_W7yoWbJVhgMKxnKodzhPhtenEhmL__cjvQNM-arENl6jxSjkn6zKjQfb5ZCqG1ASS-mgEzi9DExClmRhDwwkKE3qWyKU64jR9eSPgfGn7vSTrCOUSoBHdDV5JcZhoArcgFqbOw8edQyfqhLpVWOkSy2L24jXP-7Itt6sR7OmKrL2ig3JcohP1UZrvNNMyJaCSZTeTGxpy9uEo2Uh0",
    category: "What's hot now",
    subCategory: "Groceries",
    weight: "1kg",
    brand: "Sadia",
    description: "Individually Quick Frozen (IQF) chicken drumsticks so you can easily thaw only the exact amount you need. Highly nutritious, plump, and ideal for curries or baked dishes."
  },
  {
    id: "hot-5",
    name: "Listerine Mouthwash - Cool Mint 2 x 1L",
    price: 13.75,
    rating: 4.8,
    reviewsCount: 195,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPAkYpfA6RVF-NWV4gF9GqlftJEpAReSSpu-TpqNnvbNH1tMZ95mpug2srCLgPCs83nBQs3T6ckioUNopduJXHawA24vFsPlyxVbe_vr4q6RcCWkcaWiMdSUxs4y91BkiQsO_Xn1q_DIWm-UCEkVV9Hres1FABuTds-z_cmEhQZ-49S1HALLescbZevmy0qcGaQ9RP8V-XjX9BlDhoCRTmtn9SEzk2gUTqlQ0SZbN9qmzvXGKKoHbX",
    category: "What's hot now",
    subCategory: "Pharmacy",
    weight: "2 x 1L",
    brand: "Listerine",
    description: "Kills 99.9% of bad breath germs while protecting gums and whitening teeth. Deeply cleansing mint flavor provides 24-hour long-lasting freshness."
  }
];

export const PROMO_CODES: PromoCode[] = [
  {
    code: "FAIRPRICE5",
    discountType: "fixed",
    value: 5,
    minSpend: 40,
    description: "$5 OFF on order spend above $40"
  },
  {
    code: "FRESH10",
    discountType: "percentage",
    value: 10,
    minSpend: 20,
    description: "10% OFF on all fresh items, min spend $20"
  },
  {
    code: "FREEGD",
    discountType: "fixed",
    value: 15,
    minSpend: 100,
    description: "Super Saver: $15 OFF for big grocery hauls of $100+"
  }
];

export const MOCK_STORES = [
  {
    name: "FairPrice Hub (Joo Koon)",
    address: "1 Joo Koon Cir, #02-25, Singapore 629117",
    phone: "+65 6213 8000",
    hours: "08:00 AM - 10:00 PM"
  },
  {
    name: "FairPrice Xtra (Ang Mo Kio Hub)",
    address: "53 Ang Mo Kio Ave 3, #B2-26 AMK Hub, Singapore 569933",
    phone: "+65 6453 2521",
    hours: "24 Hours"
  },
  {
    name: "FairPrice Finest (Marine Parade)",
    address: "6 Marine Parade Central, Singapore 449411",
    phone: "+65 6348 0215",
    hours: "08:00 AM - 11:00 PM"
  },
  {
    name: "FairPrice Xtra (Jem)",
    address: "50 Jurong Gateway Rd, #B1-21/22 Jem, Singapore 608549",
    phone: "+65 6812 5500",
    hours: "07:00 AM - 11:00 PM"
  },
  {
    name: "FairPrice Finest (Jewel Changi Airport)",
    address: "78 Airport Blvd, #B2-205/206/207/208, Singapore 819666",
    phone: "+65 6242 7515",
    hours: "09:00 AM - 11:00 PM"
  }
];
