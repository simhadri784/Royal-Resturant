import { Dish, Testimonial, Chef, GalleryItem } from './types';

export const DISHES: Dish[] = [
  // --- STARTERS ---
  {
    id: 'st-1',
    name: 'Gilded Golden Caviar Tartlets',
    description: 'Crisp hand-pressed phyllo pastry cups filled with cured sturgeon caviar, gold leaf dust, herbed crème fraîche, and chive blossoms.',
    category: 'Starters',
    ingredients: ['Sturgeon Caviar', 'Phyllo Pastry', 'Gold Leaf', 'Crème Fraîche', 'Chives'],
    spiceLevel: 0,
    isVegetarian: false,
    price: 45.00,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    isChefsSpecial: true,
    calories: 180,
    prepTime: '10 mins'
  },
  {
    id: 'st-2',
    name: 'Truffle-Infused Seared Scallops',
    description: 'Pan-seared Hokkaido scallops with a rich black truffle emulsion, sunchoke purée, and a delicate micro-herb salad garnish.',
    category: 'Starters',
    ingredients: ['Hokkaido Scallops', 'Black Truffle', 'Sunchoke Purée', 'Micro-Herbs', 'Salted Butter'],
    spiceLevel: 0,
    isVegetarian: false,
    price: 38.00,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1532636875304-0c8fe119ff91?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    calories: 220,
    prepTime: '12 mins'
  },
  {
    id: 'st-3',
    name: 'Paneer Tikka Mille-Feuille',
    description: 'Layers of premium chargrilled organic cottage cheese, caramelized bell pepper compote, mint foam, and micro-greens.',
    category: 'Starters',
    ingredients: ['Organic Paneer', 'Bell Peppers', 'Mint Foam', 'Kashmiri Chili', 'Greek Yogurt'],
    spiceLevel: 1,
    isVegetarian: true,
    price: 24.00,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=600',
    calories: 290,
    prepTime: '15 mins'
  },

  // --- SOUPS ---
  {
    id: 'sp-1',
    name: 'Saffron Lobster Bisque',
    description: 'A velvet, slow-simmered Maine lobster reduction accented with authentic Spanish saffron, dry sherry, and cognac-infused cream.',
    category: 'Soups',
    ingredients: ['Maine Lobster', 'Kashmiri Saffron', 'Sherry', 'Cognac', 'Heavy Cream'],
    spiceLevel: 0,
    isVegetarian: false,
    price: 28.00,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1547592165-e1d17fed6005?auto=format&fit=crop&q=80&w=600',
    isChefsSpecial: true,
    calories: 340,
    prepTime: '15 mins'
  },
  {
    id: 'sp-2',
    name: 'Consommé de Champignons Sauvages',
    description: 'Crystal-clear double clarified broth made of forest porcini and chanterelle mushrooms, garnished with edible gold and wild thyme.',
    category: 'Soups',
    ingredients: ['Porcini Mushroom', 'Chanterelle', 'Wild Thyme', 'Clarified Broth', 'Edible Gold'],
    spiceLevel: 0,
    isVegetarian: true,
    price: 22.00,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&q=80&w=600',
    calories: 110,
    prepTime: '10 mins'
  },

  // --- SALADS ---
  {
    id: 'sl-1',
    name: 'The Royal Burrata & Fig Salad',
    description: 'Fresh artisanal burrata paired with honey-roasted fresh figs, heirloom cherry tomatoes, cold-pressed olive oil, and aged balsamic reduction.',
    category: 'Salads',
    ingredients: ['Artisanal Burrata', 'Fresh Figs', 'Aged Balsamic', 'Heirloom Tomatoes', 'Cold-pressed Olive Oil'],
    spiceLevel: 0,
    isVegetarian: true,
    price: 26.00,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    calories: 310,
    prepTime: '8 mins'
  },
  {
    id: 'sl-2',
    name: 'Gold Quartz Quinoa Salad',
    description: 'Organic golden quinoa tossed with baby kale, Persian cucumbers, pomegranate pearls, roasted pine nuts, and lemon-champagne vinaigrette.',
    category: 'Salads',
    ingredients: ['Organic Quinoa', 'Baby Kale', 'Pomegranate', 'Pine Nuts', 'Champagne Vinaigrette'],
    spiceLevel: 0,
    isVegetarian: true,
    price: 21.00,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&q=80&w=600',
    calories: 240,
    prepTime: '8 mins'
  },

  // --- VEGETARIAN ---
  {
    id: 'vg-1',
    name: 'Royal Saffron Kofta Malai',
    description: 'Dumplings of fresh cottage cheese and dry fruits, simmered in an indulgent cashewnut gravy spiced with Royal Kashmiri Saffron.',
    category: 'Vegetarian',
    ingredients: ['Cottage Cheese', 'Cashewnuts', 'Kashmiri Saffron', 'Cardamom', 'Almonds'],
    spiceLevel: 1,
    isVegetarian: true,
    price: 32.00,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600',
    isChefsSpecial: true,
    calories: 460,
    prepTime: '20 mins'
  },
  {
    id: 'vg-2',
    name: 'Crisp Lotus Stem Dumplings',
    description: 'Pan-seared hand-formed lotus root and sweet potato galettes, drizzled with sweet plum glaze and sour cream swirl.',
    category: 'Vegetarian',
    ingredients: ['Lotus Root', 'Sweet Potato', 'Plum Glaze', 'Sour Cream', 'Spices'],
    spiceLevel: 1,
    isVegetarian: true,
    price: 28.00,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600',
    calories: 280,
    prepTime: '15 mins'
  },

  // --- CHICKEN ---
  {
    id: 'ch-1',
    name: 'Smoked Velvet Butter Chicken',
    description: 'Tender chicken thighs roasted in our signature tandoor clay oven, folded into a velvet tomato-butter cream gravy scented with dry fenugreek.',
    category: 'Chicken',
    ingredients: ['Tandoori Chicken', 'Fresh Butter', 'San Marzano Tomatoes', 'Fenugreek Leaf', 'Fresh Cream'],
    spiceLevel: 1,
    isVegetarian: false,
    price: 36.00,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    calories: 550,
    prepTime: '18 mins'
  },
  {
    id: 'ch-2',
    name: 'Truffle-Crusted Chicken Ballotine',
    description: 'Free-range organic chicken breast stuffed with forest mushrooms and black truffles, cooked sous-vide and served with roasted baby parsnips.',
    category: 'Chicken',
    ingredients: ['Organic Chicken', 'Black Truffle', 'Wild Mushrooms', 'Parsnips', 'Thyme Butter'],
    spiceLevel: 0,
    isVegetarian: false,
    price: 42.00,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=600',
    isLimitedEdition: true,
    calories: 480,
    prepTime: '25 mins'
  },

  // --- SEAFOOD ---
  {
    id: 'sf-1',
    name: 'Pan-Seared Chilean Sea Bass',
    description: 'Chilean sea bass fillet cooked over low fire, served over saffron-lobster risotto and a light lemon-caper chardonnay foam.',
    category: 'Seafood',
    ingredients: ['Chilean Sea Bass', 'Saffron Risotto', 'Chardonnay Foam', 'Capers', 'Lemon Oil'],
    spiceLevel: 0,
    isVegetarian: false,
    price: 58.00,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=600',
    isChefsSpecial: true,
    calories: 420,
    prepTime: '22 mins'
  },
  {
    id: 'sf-2',
    name: 'Spiced Tandoori Tiger Prawns',
    description: 'Jumbo Tiger Prawns marinated in roasted garlic, greek yogurt, mint, and hand-ground carom seeds, skewered and baked over charcoal.',
    category: 'Seafood',
    ingredients: ['Jumbo Tiger Prawns', 'Greek Yogurt', 'Carom Seeds', 'Roasted Garlic', 'Fresh Mint'],
    spiceLevel: 2,
    isVegetarian: false,
    price: 48.00,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&q=80&w=600',
    calories: 320,
    prepTime: '15 mins'
  },

  // --- BIRYANI ---
  {
    id: 'by-1',
    name: 'Royal Spice Gold-Leaf Biryani',
    description: 'Awadhi-style fragrant basmati rice layered with baby lamb chops, saffron, dry plums, and rose water, sealed in dough, topped with 24K edible gold leaf.',
    category: 'Biryani',
    ingredients: ['Basmati Rice', 'Kashmiri Lamb Chops', 'Spanish Saffron', 'Rose Water', '24K Edible Gold'],
    spiceLevel: 2,
    isVegetarian: false,
    price: 65.00,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=600',
    isChefsSpecial: true,
    isLimitedEdition: true,
    calories: 780,
    prepTime: '30 mins'
  },
  {
    id: 'by-2',
    name: 'Nizami Jackfruit & Morel Biryani',
    description: 'Fragrant long-grain rice slow-cooked on "dum" with premium Kashmiri morel mushrooms, tender jackfruit medallions, and caramelized pearl onions.',
    category: 'Biryani',
    ingredients: ['Basmati Rice', 'Kashmiri Morels', 'Tender Jackfruit', 'Pearl Onions', 'Cardamom'],
    spiceLevel: 2,
    isVegetarian: true,
    price: 38.00,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600',
    calories: 520,
    prepTime: '25 mins'
  },

  // --- PIZZA ---
  {
    id: 'pz-1',
    name: 'Truffle & Forest Fungi Flatbread',
    description: 'Hand-stretched high-hydration charcoal crust with porcini mushrooms, fresh mozzarella, wild arugula, and a drizzle of white truffle oil.',
    category: 'Pizza',
    ingredients: ['Charcoal Crust', 'Porcini Mushrooms', 'Fresh Mozzarella', 'Wild Arugula', 'White Truffle Oil'],
    spiceLevel: 0,
    isVegetarian: true,
    price: 34.00,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    calories: 620,
    prepTime: '15 mins'
  },
  {
    id: 'pz-2',
    name: 'Smoked Salmon & Caviar Pizza',
    description: 'Crusty Neapolitan dough with hand-piped dill crème fraîche, Scottish smoked salmon ribbons, imperial salmon roe, and red onion rings.',
    category: 'Pizza',
    ingredients: ['Neapolitan Dough', 'Smoked Salmon', 'Salmon Caviar', 'Dill Crème', 'Chives'],
    spiceLevel: 0,
    isVegetarian: false,
    price: 46.00,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&q=80&w=600',
    calories: 680,
    prepTime: '15 mins'
  },

  // --- PASTA ---
  {
    id: 'ps-1',
    name: 'Saffron & Wagyu Bolognese Pappardelle',
    description: 'House-made wide pappardelle pasta tossed with a 12-hour slow simmered A5 Wagyu beef ragù, sprinkled with saffron powder and aged pecorino.',
    category: 'Pasta',
    ingredients: ['Handmade Pappardelle', 'A5 Wagyu Beef', 'Spanish Saffron', 'San Marzano Tomatoes', 'Pecorino'],
    spiceLevel: 1,
    isVegetarian: false,
    price: 52.00,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600',
    isChefsSpecial: true,
    calories: 710,
    prepTime: '18 mins'
  },
  {
    id: 'ps-2',
    name: 'Sage-Butter Butternut Squash Ravioli',
    description: 'Delicate stuffed pasta parcels with roasted butternut squash, crumbled amaretti, fresh sage leaves, and velvet browned butter foam.',
    category: 'Pasta',
    ingredients: ['Butternut Squash', 'Fresh Sage', 'Brown Butter', 'Amaretti Crumb', 'Parmigiano-Reggiano'],
    spiceLevel: 0,
    isVegetarian: true,
    price: 34.00,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=600',
    calories: 490,
    prepTime: '15 mins'
  },

  // --- BURGERS ---
  {
    id: 'bg-1',
    name: 'The Royal Gold Emperor Burger',
    description: 'An dry-aged Wagyu beef patty, molten gruyère cheese, sautéed balsamic foie gras, and black truffle aioli in a hand-crafted 24K gold-dusted brioche bun.',
    category: 'Burgers',
    ingredients: ['Wagyu Beef Patty', 'Gold Dusted Brioche', 'Foie Gras', 'Gruyère Cheese', 'Black Truffle Aioli'],
    spiceLevel: 0,
    isVegetarian: false,
    price: 75.00,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600',
    isLimitedEdition: true,
    calories: 950,
    prepTime: '20 mins'
  },
  {
    id: 'bg-2',
    name: 'The Imperial Smoked Portobello Burger',
    description: 'Pecan-smoked juicy portobello mushroom cap stuffed with goat cheese, topped with caramelized sweet onions and fresh rocket, on a sourdough bun.',
    category: 'Burgers',
    ingredients: ['Portobello Mushroom', 'Goat Cheese', 'Caramelized Onion', 'Rocket Leaves', 'Sourdough Bun'],
    spiceLevel: 0,
    isVegetarian: true,
    price: 29.00,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=600',
    calories: 510,
    prepTime: '12 mins'
  },

  // --- DESSERTS ---
  {
    id: 'ds-1',
    name: 'The Gilded Chocolate Elixir Orb',
    description: 'A dark Valrhona chocolate shell that melts under hot salted-caramel pour, revealing Madagascar vanilla bean gelato and gold leaf raspberry coulis.',
    category: 'Desserts',
    ingredients: ['Valrhona Chocolate', 'Madagascar Vanilla Gelato', 'Salted Caramel', 'Raspberry Coulis', 'Gold Leaf'],
    spiceLevel: 0,
    isVegetarian: true,
    price: 25.00,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=600',
    isChefsSpecial: true,
    isBestSeller: true,
    calories: 520,
    prepTime: '10 mins'
  },
  {
    id: 'ds-2',
    name: 'Deconstructed Rose & Pistachio Kulfi',
    description: 'Silky pistachio reduction kulfi accented with organic rose-water droplets, sweet honey crystals, dry rose petals, and silver warq foil.',
    category: 'Desserts',
    ingredients: ['Pistachios', 'Condensed Milk', 'Rose Water', 'Silver Warq', 'Organic Honey'],
    spiceLevel: 0,
    isVegetarian: true,
    price: 20.00,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=600',
    calories: 340,
    prepTime: '8 mins'
  },

  // --- BEVERAGES ---
  {
    id: 'bv-1',
    name: 'Gilded Royal Saffron Chai-Tini',
    description: 'An elegant chilled martini blending spiced Assam tea reduction, vodka, cardamom liqueur, and a float of luxury saffron milk foam.',
    category: 'Beverages',
    ingredients: ['Assam Tea reduction', 'Vodka', 'Cardamom Liqueur', 'Saffron Milk Foam', 'Star Anise'],
    spiceLevel: 0,
    isVegetarian: true,
    price: 18.00,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600',
    isChefsSpecial: true,
    calories: 140,
    prepTime: '5 mins'
  },
  {
    id: 'bv-2',
    name: 'Sparkling Hibiscus & Gold Elixir',
    description: 'Infusion of pure organic hibiscus calyces, freshly squeezed lime juice, organic agave nectar, club soda, and sparkling 24K gold glitter dust (non-alcoholic).',
    category: 'Beverages',
    ingredients: ['Hibiscus Tea', 'Fresh Lime', 'Organic Agave', 'Sparkling Water', '24K Gold Glitter'],
    spiceLevel: 0,
    isVegetarian: true,
    price: 14.00,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    calories: 90,
    prepTime: '5 mins'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Viscount Marcus de Winter',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    review: 'An absolute culinary masterclass. The Gilded Caviar Tartlet is a transcendental starter. The service was impeccable—comparable only to three-Michelin-star salons in Paris.',
    visitDate: 'July 12, 2026',
    tag: 'Elite Diner'
  },
  {
    id: 't-2',
    name: 'Elena Rostova',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    review: 'Our reservation in the Private Dining area was breathtaking. The Saffron Gold-Leaf Biryani was cooked to utter perfection, and the AI recommender suggested the exact dessert I craved.',
    visitDate: 'June 28, 2026',
    tag: 'Food Critic'
  },
  {
    id: 't-3',
    name: 'Dr. Aarav Mehta',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    review: 'The gold-dusted Emperor Burger represents luxury dining at its peak. Scented with wild truffle aioli, it melted in my mouth. A visual masterpiece, highly recommended for any epicurean.',
    visitDate: 'July 05, 2026',
    tag: 'Gourmet Enthusiast'
  }
];

export const CHEFS: Chef[] = [
  {
    id: 'c-1',
    name: 'Grand Chef Ranveer Kapoor',
    role: 'Executive Chef & Culinary Director',
    photo: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=600',
    experience: '22 Years of Haute Cuisine in Paris, Mumbai & London',
    awards: ['Three Michelin Stars (2020-2025)', 'Global Gastronomy Leader Award 2024', 'Chefs Legend Laureate'],
    signatureDishes: ['Royal Spice Gold-Leaf Biryani', 'Pan-Seared Chilean Sea Bass', 'Paneer Tikka Mille-Feuille'],
    bio: 'Chef Ranveer has dedicated his life to merging traditional Mughlai, Awadhi, and Italian fine-dining secrets with ultra-modern molecular techniques, presenting art on a plate.',
    socials: {
      instagram: 'https://instagram.com/chef_ranveer_royal',
      twitter: 'https://twitter.com/ranveer_kapoor',
      facebook: 'https://facebook.com/chef.ranveer.official'
    }
  },
  {
    id: 'c-2',
    name: 'Maître Pâtissier Jean-Luc Sterling',
    role: 'Head Pastry Alchemist',
    photo: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=600',
    experience: '15 Years of Artisanal Dessert Design in Lyon & New York',
    awards: ['World Dessert Champion 2022', 'Best Pastry Chef of Europe (2023)'],
    signatureDishes: ['The Gilded Chocolate Elixir Orb', 'Deconstructed Rose & Pistachio Kulfi'],
    bio: 'Jean-Luc treats sugar, cacao, and cream as a chemist treats elements—transforming delicate botanical oils and pure origin chocolate into edible architecture.',
    socials: {
      instagram: 'https://instagram.com/sterling_pastry',
      twitter: 'https://twitter.com/jeanluc_patisserie'
    }
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'g-1',
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    title: 'Precision Plate Presentation',
    category: 'Food',
    description: 'Hand-finishing each appetizer with micro-herbs and gold leaf dust.'
  },
  {
    id: 'g-2',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    title: 'The Gilded Salon',
    category: 'Restaurant Interior',
    description: 'Immersive golden accents and plush seating under crystal chandeliers.'
  },
  {
    id: 'g-3',
    url: 'https://images.unsplash.com/photo-1511105612662-4dc5c5f3e9c5?auto=format&fit=crop&q=80&w=800',
    title: 'Infused Hibiscus Agave',
    category: 'Drinks',
    description: 'Cocktails and non-alcoholic elixirs blended live at the bar lounge.'
  },
  {
    id: 'g-4',
    url: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800',
    title: 'Melting Orb Reveal',
    category: 'Desserts',
    description: 'Our signature Valrhona Chocolate Orb releasing warm salted caramel.'
  },
  {
    id: 'g-5',
    url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
    title: 'Grand Culinary Gala',
    category: 'Events',
    description: 'Hosting private candle-lit corporate dinners and champagne toasts.'
  },
  {
    id: 'g-6',
    url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800',
    title: 'The Hearth Fire',
    category: 'Kitchen',
    description: 'Chefs orchestrating fine dining in our custom copper-hooded open kitchen.'
  }
];

export const DYNAMIC_TIME_SLOTS = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM'
];
