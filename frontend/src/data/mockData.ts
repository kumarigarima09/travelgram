import { CityInfo, Post, Author, CategoryMeta, NotificationItem } from '../types';

export const CATEGORIES: CategoryMeta[] = [
  { key: 'travelling',        label: 'Travelling',    emoji: '🚗', colorClass: 'badge-travel', desc: 'Journeys, routes, sights and viewpoints' },
  { key: 'food_places',       label: 'Food Places',   emoji: '🍜', colorClass: 'badge-food',   desc: 'Local specialities, street food and cafes' },
  { key: 'rest_areas_hotels', label: 'Rest / Hotels', emoji: '🏨', colorClass: 'badge-hotel',  desc: 'Stays, homestays, hostels and motels' },
  { key: 'break_points',      label: 'Break Points',  emoji: '☕', colorClass: 'badge-break',  desc: 'Highway stops, tea stalls and breathers' },
  { key: 'help_points',       label: 'Help Points',   emoji: '🆘', colorClass: 'badge-help',   desc: 'Medical, 24/7 fuel, repair and assistance' }
];

export const CITIES: CityInfo[] = [
  { id: 'meerut',    name: 'Meerut',    state: 'Uttar Pradesh',    country: 'India', coverImage: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80', tagline: 'Historic 1857 revolution city with famous culinary spots & military cantonment', activeTravellersCount: 142, popularPlaces: ['Augarnath Temple', 'Abu Lane', 'Sardhana Basilica', 'Gandhi Bagh', 'Suraj Kund Park'] },
  { id: 'manali',    name: 'Manali',    state: 'Himachal Pradesh', country: 'India', coverImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80', tagline: 'High-altitude Himalayan valley of pine forests, apple orchards and mountain trails', activeTravellersCount: 489, popularPlaces: ['Old Manali Cafes', 'Jogini Waterfall', 'Solang Valley', 'Rohtang Pass', 'Hadimba Temple'] },
  { id: 'rishikesh', name: 'Rishikesh', state: 'Uttarakhand',      country: 'India', coverImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80', tagline: 'Gateway to Himalayas on the Ganges, yoga sanctuaries and river rapids', activeTravellersCount: 375, popularPlaces: ['Ram Jhula', 'Beatles Ashram', 'Triveni Ghat Aarti', 'Neer Garh Waterfalls', 'Tapovan'] },
  { id: 'goa',       name: 'Goa',       state: 'Goa',              country: 'India', coverImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80', tagline: 'Tropical coastal haven, Portuguese heritage villages and sunset shores', activeTravellersCount: 620, popularPlaces: ['Fontainhas', 'Anjuna Flea Market', 'Palolem Beach', 'Chapora Fort', 'Dudhsagar Falls'] },
  { id: 'delhi',     name: 'Delhi',     state: 'NCR',              country: 'India', coverImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80', tagline: 'Centuries of empire ruins, thriving street bazaars and diverse cultural corridors', activeTravellersCount: 910, popularPlaces: ['Humayun Tomb', 'Chandni Chowk', 'Majnu Ka Tilla', 'Hauz Khas Village', 'Lodhi Art District'] },
  { id: 'jaipur',    name: 'Jaipur',    state: 'Rajasthan',        country: 'India', coverImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80', tagline: 'The Pink City, terracotta palaces, astronomical observatories and rich craft heritage', activeTravellersCount: 512, popularPlaces: ['Hawa Mahal', 'Nahargarh Fort', 'Amer Fort', 'Johari Bazaar', 'Patrika Gate'] }
];

export const CURRENT_USER: Author = {
  id: 'usr_me',
  name: 'Aditi Pundir',
  username: 'aditi.travels',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80',
  bio: 'Exploring India city-by-city 🧭 | B.Tech ECE MIET Meerut | Seeking roadside chai & hidden viewpoints',
  badge: 'MIET Traveller',
  followersCount: 1420,
  followingCount: 284
};

// ─── Shared Authors ────────────────────────────────────────────────────────────
const A_VISHAL: Author = { id: 'usr_vishal', name: 'Vishal Verma',        username: 'vishal_routes',     avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80', bio: 'Heritage walks & highway trails', badge: 'Local Guide',       followersCount: 2310, followingCount: 390 };
const A_VASHU: Author  = { id: 'usr_vashu', name: 'Vashu Dev Singhwal',   username: 'vashu_eats',        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80', bio: 'Highway dhabas & street corners', badge: 'Top Contributor',  followersCount: 4890, followingCount: 512 };
const A_ARJUN: Author  = { id: 'usr_arjun', name: 'Arjun Sen',            username: 'himalayan_wander',  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80', bio: 'Slow travel across Western Himalayas', badge: 'Verified Explorer', followersCount: 12500, followingCount: 420 };
const A_RIA: Author    = { id: 'usr_ria',   name: 'Ria Dsouza',           username: 'goan_stories',      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80', bio: 'Culinary researcher & local chronicler in Panjim', badge: 'Local Guide', followersCount: 18400, followingCount: 350 };
const A_MANI: Author   = { id: 'usr_mani',  name: 'Mani Bhardwaj',        username: 'mani_b',            avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=250&q=80', bio: 'Road trips & rescue routes', badge: undefined,          followersCount: 840,  followingCount: 190 };
const A_VIDHI: Author  = { id: 'usr_vidhi', name: 'Vidhi Parashar',       username: 'vidhiparashar',     avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80', bio: 'Nomadic photographer & travel blogger', badge: undefined, followersCount: 1120, followingCount: 240 };
const A_JIGYASA: Author = { id: 'usr_jigyasa', name: 'Jigyasa Singh',     username: 'jigyasa_s',         avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80', bio: 'Discovering India one bite at a time 🍴', badge: undefined, followersCount: 950, followingCount: 310 };

export const INITIAL_POSTS: Post[] = [

  // ═══════════════════════════════════════════════════════════════════
  // MEERUT — All 5 Categories (Global + User branch mix)
  // ═══════════════════════════════════════════════════════════════════

  // 🚗 TRAVELLING – Meerut
  {
    id: 'mrt_t1', branch: 'global', category: 'travelling',
    cityName: 'Meerut', placeName: 'Augarnath Temple & 1857 Memorial',
    title: 'Where the Indian Uprising of 1857 ignited — peaceful morning bells & historic well',
    description: 'Visited the historic Augarnath Temple inside the Cantt at 6:30 AM. This was the exact epicentre where Indian soldiers revolted against the greased cartridges in 1857. The memorial pillar near the inner courtyard has detailed descriptions of the mutiny timeline. Photography is allowed outside the sanctum.\n\nThe surrounding military cantonment streets are wide, clean and peaceful. Perfect for an early morning heritage walk.',
    images: ['https://images.unsplash.com/photo-1570288685369-f7305163d0e3?auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '2h ago', likesCount: 84, commentsCount: 12, repostsCount: 19, savesCount: 34,
    isLiked: false, isSaved: true, rating: 4.8,
    practicalTips: 'Best visited before 9 AM to avoid midday heat. Ample parking near the cantt entry gate.',
    author: A_VISHAL,
    replies: [
      { id: 'rep_m1', author: A_MANI, text: 'The evening aarti at 7 PM is breathtaking with traditional brass lamps! Must experience.', timestamp: '1h ago', likesCount: 14 },
      { id: 'rep_m2', author: A_VIDHI, text: 'Is the historic martyr well accessible to visitors right now?', timestamp: '45m ago', likesCount: 6 }
    ]
  },
  {
    id: 'mrt_t2', branch: 'user', category: 'travelling',
    cityName: 'Meerut', placeName: 'Sardhana Basilica & Countryside Drive',
    title: 'Indo-Gothic Sardhana Basilica: 24km serene countryside drive from Meerut City',
    description: 'Took the Meerut-Muzaffarnagar road and turned right at Sardhana town. This 1822 Catholic Basilica built by Begum Samru stands on a hill surrounded by lush farmland — easily one of the most atmospheric heritage sites in Western UP.\n\nThe road is excellent with almost no traffic on weekday mornings. Ideal for a 2-hour heritage ride.',
    images: ['https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '5h ago', likesCount: 61, commentsCount: 8, repostsCount: 14, savesCount: 42,
    isLiked: true, isSaved: false, rating: 4.7, practicalTips: 'Closed on Mondays. Carry water as the area has limited shops.',
    author: CURRENT_USER
  },

  // 🍜 FOOD PLACES – Meerut
  {
    id: 'mrt_f1', branch: 'user', category: 'food_places',
    cityName: 'Meerut', placeName: 'Abu Lane Street Food Hub',
    title: 'Legendary Seekh Kebabs, Giani Kulfi & Prem Rabri Faluda — Meerut\'s ultimate food lane',
    description: 'If you are driving through Meerut on the Delhi–Dehradun Expressway, take the Meerut Bypass exit and head straight to Abu Lane. We stopped for the iconic crispy Moong Dal Pakodi and creamy falooda.\n\n📍 Must try:\n1. Prem Rabri Kulfi (behind Plaza)\n2. Chache Di Hatti Paneer Naan & Dal Makhani\n3. Cantonment Bakeries for freshly baked almond cookies\n4. Abu Lane Seekh Kebab (best after 6 PM)',
    images: ['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '4h ago', likesCount: 156, commentsCount: 28, repostsCount: 42, savesCount: 89,
    isLiked: true, isSaved: true, rating: 4.9,
    practicalTips: 'Tight parking after 6 PM — park near Abu Ka Maqbara ground and walk 2 mins.',
    author: A_VASHU,
    replies: [
      { id: 'rep_m3', author: A_JIGYASA, text: 'The Kulfi in Abu Lane never disappoints! Try the seasonal rose-pista flavour too.', timestamp: '3h ago', likesCount: 19 }
    ]
  },
  {
    id: 'mrt_f2', branch: 'global', category: 'food_places',
    cityName: 'Meerut', placeName: 'Suraj Kund Road Chaat Stalls',
    title: 'Meerut\'s famous Dahi Bhalle & Tamatar Chaat that Delhi people come for',
    description: 'Suraj Kund road near the park entrance has 4–5 vendors who have been making Meerut-style dahi bhalle for over 40 years. The secret is in the tamarind chutney — slow-cooked overnight. Evenings from 5–8 PM is when the magic happens.\n\nThe nearby Suraj Kund Park is a great family spot with a clean lake and boating.',
    images: ['https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '8h ago', likesCount: 102, commentsCount: 15, repostsCount: 22, savesCount: 54,
    isLiked: false, isSaved: false, rating: 4.8,
    practicalTips: 'Go on weekdays — weekends get very crowded. Carry cash, most vendors are UPI-only.',
    author: A_JIGYASA
  },

  // 🏨 REST / HOTELS – Meerut
  {
    id: 'mrt_h1', branch: 'global', category: 'rest_areas_hotels',
    cityName: 'Meerut', placeName: 'Hotel Shahanshah Regency, Hapur Road',
    title: 'Clean mid-range stay with 24/7 restaurant and free expressway shuttle',
    description: 'Stayed here for 2 nights during our Haridwar road trip stop. Very clean rooms, excellent AC, and the in-house Mughlai restaurant serves outstanding Nihari and Roomali Roti even at midnight.\n\nFree drop to Delhi-Meerut Expressway Toll plaza included with any booking above ₹1500/night.',
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '1d ago', likesCount: 73, commentsCount: 11, repostsCount: 16, savesCount: 61,
    isLiked: false, isSaved: true, rating: 4.5,
    practicalTips: 'Book directly on call for 15% discount vs OTA. Ask for rooms away from the road for quieter nights.',
    author: A_VIDHI
  },
  {
    id: 'mrt_h2', branch: 'user', category: 'rest_areas_hotels',
    cityName: 'Meerut', placeName: 'Cantt Homestay near MIET Campus',
    title: 'Budget-friendly family homestay ideal for MIET students and campus visitors',
    description: 'A welcoming family home just 500m from MIET main gate. ₹600/night for a clean private room with geyser and 50 Mbps WiFi. Homemade breakfast included — fresh parathas and chai.\n\nThe family also arranges Meerut city sightseeing auto-rickshaw at ₹200 for 3 hours.',
    images: ['https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '2d ago', likesCount: 45, commentsCount: 7, repostsCount: 8, savesCount: 38,
    isLiked: false, isSaved: false, rating: 4.6,
    practicalTips: 'Book at least 2 days in advance during MIET exam season — it fills fast.',
    author: CURRENT_USER
  },

  // ☕ BREAK POINTS – Meerut
  {
    id: 'mrt_b1', branch: 'global', category: 'break_points',
    cityName: 'Meerut', placeName: 'Delhi-Meerut Expressway Rest Hub (Bhojpur Interchange)',
    title: 'Clean restrooms, EV fast-chargers, and 24/7 Kulhad Chai at Expressway Toll',
    description: 'Crucial stopover for anyone driving between Delhi and Meerut/Rishikesh. Located right before the Partapur interchange. Very clean western washrooms, 60kW Tata Power EV chargers, and fresh ginger kulhad chai at ₹20.\n\nSafe even late at night — 24/7 highway security patrol and floodlit parking.',
    images: ['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '6h ago', likesCount: 62, commentsCount: 7, repostsCount: 15, savesCount: 51,
    isLiked: false, isSaved: false, rating: 4.6,
    practicalTips: 'Separate family lounge inside the main food court building. EV charger usually free for 30 mins.',
    author: CURRENT_USER
  },
  {
    id: 'mrt_b2', branch: 'user', category: 'break_points',
    cityName: 'Meerut', placeName: 'Modipuram Truck Dhaba & Chai Stop (NH-58)',
    title: 'Authentic highway dhaba — unlimited chai, bhaang lassi & papad for ₹30',
    description: 'Old-school roadside dhaba right on NH-58, 8km before Meerut city centre towards Haridwar. The sweet lassi here is thick, chilled and costs only ₹30. Clay chulha-cooked food.\n\nTruck drivers and long-haul riders are regulars — always a great sign for quality and hygiene.',
    images: ['https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '3d ago', likesCount: 88, commentsCount: 10, repostsCount: 21, savesCount: 44,
    isLiked: true, isSaved: false, rating: 4.4,
    practicalTips: 'Open 4 AM to midnight only. Cash only. No proper washrooms — basic roadside available.',
    author: A_VASHU
  },

  // 🆘 HELP POINTS – Meerut
  {
    id: 'mrt_hp1', branch: 'global', category: 'help_points',
    cityName: 'Meerut', placeName: 'Subharti Hospital Trauma Care (NH-58, Opposite MIET)',
    title: '24/7 Trauma Emergency, Oxygen, Pharmacy & Ambulance Service on NH-58',
    description: 'Community Help Point: Directly on Delhi-Haridwar Highway (NH-58) right opposite MIET Campus. Equipped with trauma ICU, emergency blood bank, 24/7 medical store and multi-vehicle highway recovery contact.\n\nHelps tourists in road accidents, sudden illness, or critical emergency while passing through Meerut.',
    images: ['https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '1d ago', likesCount: 118, commentsCount: 9, repostsCount: 54, savesCount: 120,
    isLiked: false, isSaved: true, isHelpPointVerified: true,
    practicalTips: 'Direct emergency: 0121-2439056 | Highway Patrol SOS: 1033 | Ambulance: 108',
    author: A_VISHAL
  },
  {
    id: 'mrt_hp2', branch: 'global', category: 'help_points',
    cityName: 'Meerut', placeName: 'Indian Oil Fuel Station & 24hr Air-Water Point (Bypass Chowk)',
    title: '24/7 Fuel, Free Tyre Air, Clean Water & Vehicle Inspector at Bypass Chowk',
    description: 'Indian Oil station at the bypass chowk junction (Meerut-Hapur road intersection). Offers free tyre inflation, distilled water refill, and an on-site mechanic from 6 AM–10 PM.\n\n⚠️ Community information — always verify fuel quantity via your vehicle meter. Emergency: 112.',
    images: ['https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '4d ago', likesCount: 56, commentsCount: 4, repostsCount: 18, savesCount: 72,
    isHelpPointVerified: true,
    practicalTips: 'UPI payment accepted. Carry a note of local BP/petrol price before filling.',
    author: A_MANI
  },

  // ═══════════════════════════════════════════════════════════════════
  // MANALI — All 5 Categories
  // ═══════════════════════════════════════════════════════════════════

  // 🚗 TRAVELLING – Manali
  {
    id: 'mnl_t1', branch: 'user', category: 'travelling',
    cityName: 'Manali', placeName: 'Jogini Waterfalls Trail, Vashisht',
    title: 'Hidden pine needle trail to Upper Jogini Cascades — skip the crowded mall road',
    description: 'Hike up from Vashisht village through the ancient cedar forest. Takes about 45 minutes of moderate uphill walk. The upper fall has a natural plunge pool where mist creates permanent rainbows when the morning sun breaks through.\n\nPath markers: Pink arrows on tree trunks from the Vashisht Shiva Temple lane. Minimal tourists on weekdays.',
    images: ['https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '3h ago', likesCount: 245, commentsCount: 31, repostsCount: 68, savesCount: 154,
    isLiked: true, isSaved: true, rating: 4.9,
    practicalTips: 'Start before 8 AM to have the falls completely to yourself. Wear water-resistant trekking shoes — trail gets slippery.',
    author: A_ARJUN
  },
  {
    id: 'mnl_t2', branch: 'global', category: 'travelling',
    cityName: 'Manali', placeName: 'Solang Valley & Dhundi Campsite',
    title: 'Solang Valley paragliding and snow tubing — guide to the best runs in Dec–Mar',
    description: 'Solang Valley sits 14km from Manali town and is accessible by shared taxi from the bypass. Snow activities from December to April: skiing (rented gear ₹200/hr), snow tubing (₹100 for 10 rides), and paragliding (₹2500 tandem flight, 10–15 min).\n\nDhundi campsite at the end of the valley is remote and pristine — a hidden gem even locals love.',
    images: ['https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '7h ago', likesCount: 189, commentsCount: 24, repostsCount: 47, savesCount: 115,
    isLiked: false, isSaved: true, rating: 4.8,
    practicalTips: 'Shared taxi from Manali bypass ₹50/person. Ski rental is half price if you bring your own gloves.',
    author: A_VIDHI
  },

  // 🍜 FOOD PLACES – Manali
  {
    id: 'mnl_f1', branch: 'user', category: 'food_places',
    cityName: 'Manali', placeName: 'Old Manali Café Row (Manu Market Lane)',
    title: 'Israeli-Himachali fusion cafés with Siddu bread, momos & apple cider',
    description: 'The strip of cafes on the lane leading to Manu Temple in Old Manali serves extraordinary fusion food. The Drifter Café does the best Himachali thali: Siddu (steamed walnut bread with ghee), Rajma Madra, Chha Gosht, and Mittha (sweet rice) for ₹220.\n\nDon\'t miss: Fresh apple cider straight from local orchards at Dylan\'s Toastery.',
    images: ['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '5h ago', likesCount: 134, commentsCount: 19, repostsCount: 38, savesCount: 92,
    isLiked: true, isSaved: true, rating: 4.9,
    practicalTips: 'Most cafes close by 9 PM due to cold. Arrive before 7:30 PM for a proper dinner.',
    author: A_JIGYASA
  },
  {
    id: 'mnl_f2', branch: 'global', category: 'food_places',
    cityName: 'Manali', placeName: 'Chopsticks Restaurant, Mall Road',
    title: 'Best Tibetan Thukpa, Butter Tea & Momos in Manali — open since 1988',
    description: 'Chopsticks is a Manali landmark. The veg Thukpa (thick noodle soup with Himalayan vegetables) is soul-warming after a day on snowy trails. Rs 160 per bowl. Butter tea (salty yak butter tea — an acquired taste!) is a must-try experience even if you don\'t love it.\n\nOwner Tenzin still takes orders personally at peak hours.',
    images: ['https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '12h ago', likesCount: 97, commentsCount: 13, repostsCount: 26, savesCount: 68,
    isLiked: false, isSaved: false, rating: 4.7,
    practicalTips: 'No pre-booking. Queue starts at 7 PM — arrive early for window seats with mountain views.',
    author: A_VASHU
  },

  // 🏨 REST / HOTELS – Manali
  {
    id: 'mnl_h1', branch: 'user', category: 'rest_areas_hotels',
    cityName: 'Manali', placeName: 'Old Manali Apple Orchard Homestay (Vashisht Road)',
    title: 'Wooden Kathkuni attic room with wood-burning tandoor heater and orchard views',
    description: 'Stayed at a family-run heritage wood-and-stone house overlooking the Beas river gorge. In-house cooked Siddu and unlimited fresh mint-chamomile tea. High-speed 120Mbps WiFi makes it ideal for workation.\n\nHost Ramesh uncle personally drives guests to the trailhead at 6 AM on request. ₹850/night with breakfast.',
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '5h ago', likesCount: 94, commentsCount: 14, repostsCount: 21, savesCount: 78,
    isLiked: false, isSaved: false, rating: 4.7,
    practicalTips: 'Ask for rooms on the second floor for better mountain views. Heater provided from Oct–April.',
    author: A_VIDHI
  },
  {
    id: 'mnl_h2', branch: 'global', category: 'rest_areas_hotels',
    cityName: 'Manali', placeName: 'The Himalayan — Heritage Hotel, Mall Road',
    title: 'Colonial-era mountain hotel with fireplace lounge and valley panorama terrace',
    description: 'Built in 1942, The Himalayan retains its colonial-era wooden architecture with modern comforts. The terrace breakfast with views of Deo Tibba peak is unforgettable. Central heating, 24/7 hot water, and restaurant serving Indian + Continental.\n\nRooms from ₹3,200/night. Book directly for 20% discount.',
    images: ['https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '2d ago', likesCount: 148, commentsCount: 22, repostsCount: 35, savesCount: 103,
    isLiked: true, isSaved: true, rating: 4.8,
    practicalTips: 'Ask for room numbers 11, 12, or 14 — they have direct panoramic valley views.',
    author: A_ARJUN
  },

  // ☕ BREAK POINTS – Manali
  {
    id: 'mnl_b1', branch: 'global', category: 'break_points',
    cityName: 'Manali', placeName: 'Kullu Valley Viewpoint Chai Stall (Chandigarh–Manali NH-3)',
    title: 'The ₹15 ginger-lemon chai that every Leh–Ladakh biker stops for',
    description: 'Approximately 42km before Manali on NH-3, right at the hairpin bend where the Beas river gorge opens up. A tiny tin-roof stall run by an elderly Himachali woman serves piping hot ginger chai and buttered toast.\n\nEvery biker riding to Leh knows this spot. Incredible valley view from the natural stone ledge seating.',
    images: ['https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '9h ago', likesCount: 203, commentsCount: 27, repostsCount: 61, savesCount: 142,
    isLiked: true, isSaved: true, rating: 5.0,
    practicalTips: 'Coordinates: approximately near Aut Tunnel exit. No sign — look for parked bikes and the stone ledge.',
    author: A_ARJUN
  },
  {
    id: 'mnl_b2', branch: 'user', category: 'break_points',
    cityName: 'Manali', placeName: 'Vashisht Hot Water Springs & Rest Area',
    title: 'Free natural sulphur hot springs — perfect 20-minute muscle recovery stop',
    description: 'After a day of trekking or skiing, the Vashisht Hot Water Springs in the village temple complex provide incredible natural sulphur hot water baths. The community public bath is open to travellers — carry a towel. Completely free.\n\nMen and women have separate sections. Water temperature is perfect at around 40–42°C.',
    images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '1d ago', likesCount: 167, commentsCount: 18, repostsCount: 44, savesCount: 98,
    isLiked: false, isSaved: true, rating: 4.6,
    practicalTips: 'Open 7 AM to 9 PM. Deposit slippers outside. Avoid weekends — gets crowded.',
    author: A_VIDHI
  },

  // 🆘 HELP POINTS – Manali
  {
    id: 'mnl_hp1', branch: 'global', category: 'help_points',
    cityName: 'Manali', placeName: 'District Hospital Manali (Kullu-Manali Highway)',
    title: '24/7 Mountain Emergency Ward, Altitude Sickness Treatment & Oxygen Supply',
    description: 'Government District Hospital on the main Kullu-Manali highway, 2km before Mall Road. Essential stop-reference for altitude sickness (AMS) symptoms: headache, nausea, disorientation above 2500m.\n\n⚠️ Community information — do not delay treatment for AMS. Descend immediately if symptoms worsen.',
    images: ['https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '3d ago', likesCount: 134, commentsCount: 11, repostsCount: 62, savesCount: 185,
    isHelpPointVerified: true,
    practicalTips: 'Emergency: 01902-252016 | National Emergency: 112 | HRTC Rescue: 01902-252346',
    author: A_MANI
  },

  // ═══════════════════════════════════════════════════════════════════
  // RISHIKESH — All 5 Categories
  // ═══════════════════════════════════════════════════════════════════

  // 🚗 TRAVELLING – Rishikesh
  {
    id: 'rsh_t1', branch: 'global', category: 'travelling',
    cityName: 'Rishikesh', placeName: 'Ram Jhula to Neer Garh Waterfall Trail',
    title: 'Ram Jhula → Beatles Ashram → Neer Garh — the perfect Rishikesh half-day trail',
    description: 'Start from Ram Jhula suspension bridge at sunrise. Cross the bridge, turn right along the Ganga bank, walk 1.5km to the abandoned Beatles Ashram (Chaurasi Kutia). Entry ₹150 for foreigners / ₹50 for Indians.\n\nContinue further 3km on the forest trail to Neer Garh waterfall — a hidden 10m cascade with a crystal plunge pool. Total round-trip 3.5 hours.',
    images: ['https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '4h ago', likesCount: 212, commentsCount: 29, repostsCount: 55, savesCount: 138,
    isLiked: false, isSaved: true, rating: 4.9,
    practicalTips: 'Start before 7 AM for the golden hour at Ram Jhula. Carry insect repellent for the forest section.',
    author: A_ARJUN
  },
  {
    id: 'rsh_t2', branch: 'user', category: 'travelling',
    cityName: 'Rishikesh', placeName: 'Triveni Ghat Evening Aarti',
    title: 'Triveni Ghat Ganga Aarti — most spiritual 45 minutes you\'ll experience in India',
    description: 'Every evening at 6:30 PM (5:30 PM in winter), the Ganga Aarti at Triveni Ghat is a transcendent experience. 10–12 priests perform synchronized fire rituals with large brass lamps on the riverbank. The sound of conches, bells, and chanting echoes across the water.\n\nArrive 30 minutes early to get a spot right at the ghat edge.',
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '8h ago', likesCount: 304, commentsCount: 41, repostsCount: 78, savesCount: 192,
    isLiked: true, isSaved: true, rating: 5.0,
    practicalTips: 'Remove footwear before entering the ghat. Keep cameras ready — lighting is gorgeous but changes fast.',
    author: CURRENT_USER
  },

  // 🍜 FOOD PLACES – Rishikesh
  {
    id: 'rsh_f1', branch: 'global', category: 'food_places',
    cityName: 'Rishikesh', placeName: 'Café Nirvana, Laxman Jhula Road',
    title: 'Best rooftop Ganga view café — avocado toast, banana pancakes & fresh kombucha',
    description: 'Sitting directly above the Ganga on Laxman Jhula Road, Café Nirvana does the best breakfast in Rishikesh. The avocado toast on multigrain sourdough with sprouts and tahini is ₹240. The mango lassi is thick and cold.\n\nPure vegetarian & vegan options. Perfect for a 2-hour working breakfast with Ganga sounds.',
    images: ['https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '6h ago', likesCount: 178, commentsCount: 23, repostsCount: 42, savesCount: 115,
    isLiked: true, isSaved: false, rating: 4.8,
    practicalTips: 'Go at 8–9 AM before it fills up with yoga retreat groups. WiFi available.',
    author: A_RIA
  },
  {
    id: 'rsh_f2', branch: 'user', category: 'food_places',
    cityName: 'Rishikesh', placeName: 'Chotiwala Restaurant, Ram Jhula',
    title: 'The 90-year-old Chotiwala thali institution — Rs 180 unlimited meal since 1958',
    description: 'Established in 1958, Chotiwala is Rishikesh\'s most iconic vegetarian restaurant. The unlimited thali at ₹180 includes Dal Makhani, Aloo Sabzi, Puri, Raita, and Kheer dessert. The mascot — a costumed man with a painted face — greets guests at the entrance.\n\nBoth branches (Ram Jhula and Shivananda Nagar) are equally good.',
    images: ['https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '11h ago', likesCount: 143, commentsCount: 17, repostsCount: 34, savesCount: 89,
    isLiked: false, isSaved: true, rating: 4.6,
    practicalTips: 'Peak hour wait 20–30 mins at noon. Arrive by 12:15 PM for direct seating.',
    author: A_VASHU
  },

  // 🏨 REST / HOTELS – Rishikesh
  {
    id: 'rsh_h1', branch: 'global', category: 'rest_areas_hotels',
    cityName: 'Rishikesh', placeName: 'Zostel Rishikesh, Laxman Jhula',
    title: 'Best-rated backpacker hostel — bonfire nights, yoga mornings & raft booking',
    description: 'Zostel Rishikesh is perched on a hillside with panoramic Ganga valley views. Dorm beds from ₹500/night, private rooms from ₹1,800. The common terrace hosts bonfire socials every evening and free hatha yoga at 7 AM.\n\nStaff help book white-water rafting (grade 3–4) for ₹600 per person with certified guides.',
    images: ['https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '15h ago', likesCount: 167, commentsCount: 28, repostsCount: 44, savesCount: 122,
    isLiked: true, isSaved: true, rating: 4.7,
    practicalTips: 'Book at least 7 days ahead for peak season (Oct–Nov, Feb–April). Request Ganga-view room.',
    author: A_JIGYASA
  },

  // ☕ BREAK POINTS – Rishikesh
  {
    id: 'rsh_b1', branch: 'global', category: 'break_points',
    cityName: 'Rishikesh', placeName: 'High Bank Peasants Café, Tapovan',
    title: 'Cliff-edge bamboo café with Ganga canyon views — perfect sunset break',
    description: 'Perched on a 200m cliff above the Ganga in Tapovan, this open-air bamboo café has jaw-dropping views of the river canyon below. The banana-honey lassi (₹120) and fresh lemon ginger tea (₹60) are perfect break companions.\n\nNo roads here — 15-minute walk from Tapovan village on the forest path.',
    images: ['https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '20h ago', likesCount: 224, commentsCount: 32, repostsCount: 59, savesCount: 171,
    isLiked: false, isSaved: true, rating: 4.9,
    practicalTips: 'Open only till sunset (around 6 PM). Bring a light jacket — cliff winds are strong.',
    author: A_ARJUN
  },

  // 🆘 HELP POINTS – Rishikesh
  {
    id: 'rsh_hp1', branch: 'global', category: 'help_points',
    cityName: 'Rishikesh', placeName: 'Rishikesh Rescue & Adventure Safety Control Room',
    title: 'Rafting Accident Rescue, River Safety & Medical Emergency Centre — Rishikesh Ghat',
    description: 'SDRF (State Disaster Response Force) operates a rescue station near Shivpuri Beach, the starting point for most rafting expeditions. In case of rafting accidents, capsizing, or Ganga currents — this is the first responder station.\n\n⚠️ Community help point — always check operator certification before rafting. Minimum age 14, non-swimmers must wear life jackets.',
    images: ['https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '5d ago', likesCount: 189, commentsCount: 14, repostsCount: 83, savesCount: 212,
    isHelpPointVerified: true,
    practicalTips: 'SDRF Emergency: 0135-2440410 | Uttarakhand Police: 1800-180-4123 | National Emergency: 112',
    author: A_MANI
  },

  // ═══════════════════════════════════════════════════════════════════
  // GOA — All 5 Categories
  // ═══════════════════════════════════════════════════════════════════

  // 🚗 TRAVELLING – Goa
  {
    id: 'goa_t1', branch: 'user', category: 'travelling',
    cityName: 'Goa', placeName: 'Fontainhas Latin Quarter, Panjim',
    title: 'Fontainhas: 450-year-old Portuguese tile houses, cobblestones & fado music',
    description: 'The Fontainhas Latin Quarter in Panjim is Goa\'s soul. Narrow cobblestone lanes flanked by 18th-century Portuguese villas painted saffron, ochre, and teal. The Indo-Portuguese tile artwork on each building façade tells a unique story.\n\nBest explored on foot, 8–11 AM before the tourist buses arrive. The Old Secretariat nearby is worth the 10-minute detour.',
    images: ['https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '5h ago', likesCount: 278, commentsCount: 36, repostsCount: 71, savesCount: 189,
    isLiked: false, isSaved: true, rating: 5.0,
    practicalTips: 'Park near Hotel Mandovi and walk into the quarter. Photography is encouraged by residents.',
    author: A_RIA
  },

  // 🍜 FOOD PLACES – Goa
  {
    id: 'goa_f1', branch: 'user', category: 'food_places',
    cityName: 'Goa', placeName: 'Viva Panjim Restaurant, Fontainhas',
    title: 'Authentic Goan Prawn Balchão & Bebinca in a 150-year-old Portuguese villa',
    description: 'Tucked in the cobblestone lanes of Fontainhas. The owner still cooks heritage recipes passed down four generations. The prawn curry with red unpolished Goan rice is perfection — ₹340 per plate.\n\nMust-try: Bebinca (Goan 7-layer coconut cake) and Feni (local cashew spirit). Advanced booking recommended for dinner.',
    images: ['https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '7h ago', likesCount: 310, commentsCount: 45, repostsCount: 82, savesCount: 198,
    isLiked: false, isSaved: true, rating: 5.0,
    practicalTips: 'Closed on Sundays. Dinner sittings at 7 PM and 9 PM only. Reserve 48hrs ahead.',
    author: A_RIA
  },

  // 🏨 REST / HOTELS – Goa
  {
    id: 'goa_h1', branch: 'global', category: 'rest_areas_hotels',
    cityName: 'Goa', placeName: 'The Wildernest Nature Resort, Chorla Ghats',
    title: 'Eco-resort on the edge of Chorla Ghat forest — hornbills, misty mornings & treehouse suites',
    description: 'Hidden in the rainforest at the tri-state border of Goa-Karnataka-Maharashtra. 25km from Panaji. The treehouse suites are built into 50-year-old jackfruit trees with open-air decks. Incredible birdwatching — over 200 species recorded.\n\nAll meals (organic farm-to-table) included. Bonfire sessions with wildlife naturalists every evening.',
    images: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '1d ago', likesCount: 192, commentsCount: 25, repostsCount: 48, savesCount: 141,
    isLiked: true, isSaved: true, rating: 4.9,
    practicalTips: 'No mobile network inside. Pure detox zone. Rooms from ₹5,500 with all meals.',
    author: A_VIDHI
  },

  // ☕ BREAK POINTS – Goa
  {
    id: 'goa_b1', branch: 'user', category: 'break_points',
    cityName: 'Goa', placeName: 'Dudhsagar Falls Viewpoint Rest Area (Mollem National Park)',
    title: 'Dudhsagar falls + forest picnic rest area — the best mid-trek break in South Goa',
    description: 'After the jeep safari drop-off at the Dudhsagar base, there is a designated rest area with clean temporary shelters, a waterfall spray mist zone (natural AC!), and a small van selling coconut water and local kodri grass juice.\n\nPerfect for 30–45 minutes of recovery before the return jeep. The waterfall spray creates natural temperature drop of 6–8°C.',
    images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '2d ago', likesCount: 143, commentsCount: 17, repostsCount: 36, savesCount: 89,
    isLiked: false, isSaved: false, rating: 4.7,
    practicalTips: 'Jeep safari pre-booking mandatory via Mollem forest office. Carry cash for the food van.',
    author: A_JIGYASA
  },

  // 🆘 HELP POINTS – Goa
  {
    id: 'goa_hp1', branch: 'global', category: 'help_points',
    cityName: 'Goa', placeName: 'North Goa Coastal Highway Mechanic & Puncture Rescue (Calangute–Candolim)',
    title: 'Scooter Breakdown & Tyre Repair Hub between Calangute and Candolim',
    description: 'Reliable 24-hour bike repair garage. Helped me fix a shredded tubeless tyre at 11:30 PM within 15 minutes. Reasonable pricing with genuine spare parts. Useful for rented scooters on North Goa tourist routes.\n\n⚠️ Community information — always inspect your rental scooter before departure. Carry mechanic number before driving to Chapora cliffs.',
    images: ['https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '1d ago', likesCount: 76, commentsCount: 4, repostsCount: 22, savesCount: 65,
    isHelpPointVerified: true,
    practicalTips: 'Goa Police Emergency: 100 | Coastal Guard Helpline: 1554 | Medical Emergency: 108',
    author: A_MANI
  },

  // ═══════════════════════════════════════════════════════════════════
  // JAIPUR — All 5 Categories
  // ═══════════════════════════════════════════════════════════════════

  // 🚗 TRAVELLING – Jaipur
  {
    id: 'jai_t1', branch: 'global', category: 'travelling',
    cityName: 'Jaipur', placeName: 'Nahargarh Fort Sunset Viewpoint',
    title: 'Nahargarh sunset: watching the entire Pink City turn orange from the ramparts',
    description: 'Nahargarh Fort sits 200m above Jaipur on the Aravalli ridge. The 45-minute uphill drive (or 90-min hike) rewards you with a 270° panoramic view of the entire city. As the sun sets, all the sand-pink buildings catch fire in the golden hour.\n\nStay for the city lights to come on — equally magical after dark.',
    images: ['https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '6h ago', likesCount: 189, commentsCount: 25, repostsCount: 51, savesCount: 128,
    isLiked: true, isSaved: true, rating: 4.9,
    practicalTips: 'Arrive at 5:30 PM for golden hour positioning. Last entry 6 PM. Carry a jacket — hilltop is windy.',
    author: A_VISHAL
  },

  // 🍜 FOOD PLACES – Jaipur
  {
    id: 'jai_f1', branch: 'user', category: 'food_places',
    cityName: 'Jaipur', placeName: 'Laxmi Mishtan Bhandar (LMB), Johari Bazaar',
    title: 'LMB Jaipur: 90-year-old sweet & snack institution — Paneer Ghever, Makhaniya Lassi & Daal Baati',
    description: 'Laxmi Mishtan Bhandar (LMB) on Johari Bazaar has been a Jaipur institution since 1954. The ground floor mithai shop sells Paneer Ghever (₹30/piece), Mawa Kachori, and Sohan Halwa. Upstairs restaurant has the best Rajasthani thali (₹290) in the city.\n\nThe Makhaniya Lassi (thick saffron-flavoured yogurt drink) deserves a special trip by itself.',
    images: ['https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '8h ago', likesCount: 224, commentsCount: 33, repostsCount: 61, savesCount: 149,
    isLiked: true, isSaved: true, rating: 4.9,
    practicalTips: 'Go at 10 AM to get fresh mithai before they sell out. Restaurant opens at 12 noon.',
    author: A_VASHU
  },

  // 🏨 REST / HOTELS – Jaipur
  {
    id: 'jai_h1', branch: 'global', category: 'rest_areas_hotels',
    cityName: 'Jaipur', placeName: 'Zostel Jaipur (Backpacker Hostel), Bhawani Singh Road',
    title: 'Best-priced backpacker hostel near MI Road — rooftop Rajasthani puppet shows nightly',
    description: 'Zostel Jaipur has rooftop common areas decorated with traditional Rajasthani artwork. Free heritage city walking tours daily at 9 AM. ₹550 for dorm beds, ₹1,600 for private rooms.\n\nEvening cultural nights: Kalbeliya dance, puppet shows, and bonfire sessions every Friday.',
    images: ['https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '12h ago', likesCount: 134, commentsCount: 19, repostsCount: 37, savesCount: 97,
    isLiked: false, isSaved: false, rating: 4.6,
    practicalTips: 'Book the Friday evening cultural night room far in advance — extremely popular.',
    author: A_JIGYASA
  },

  // ☕ BREAK POINTS – Jaipur
  {
    id: 'jai_b1', branch: 'global', category: 'break_points',
    cityName: 'Jaipur', placeName: 'Chaupar Chowk Heritage Chai & Rest Spot, Old City',
    title: 'Chaupar Chowk: Jaipur\'s original royal gathering square — ₹10 chai with palace views',
    description: 'The Chaupar is the grand roundabout at the intersection of the original Jaipur grid city, ringed by 18th-century pink-painted haveli facades. Several century-old chai vendors set up around it serving Rajasthani chai in clay kulhads for ₹10.\n\nSit on the low platform steps of any haveli — this is where locals rest between bazaar trips.',
    images: ['https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '3h ago', likesCount: 98, commentsCount: 11, repostsCount: 24, savesCount: 67,
    isLiked: false, isSaved: true, rating: 4.8,
    practicalTips: 'Most lively Saturday morning from 9–11 AM when weekly bazaar fills the entire square.',
    author: A_VASHU
  },

  // 🆘 HELP POINTS – Jaipur
  {
    id: 'jai_hp1', branch: 'global', category: 'help_points',
    cityName: 'Jaipur', placeName: 'SMS Hospital Emergency & Tourist Assistance Desk, JLN Marg',
    title: '24/7 Level-1 Trauma Hospital, Tourist Cell & Multi-Lingual Assistance',
    description: 'Sawai Man Singh (SMS) Government Hospital has a dedicated tourist assistance desk open 8 AM–8 PM with Hindi and English-speaking staff. The emergency wing is fully equipped for trauma, cardiac events, and accident casualties.\n\n⚠️ Community information — always carry your insurance and ID while travelling Rajasthan.',
    images: ['https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '6d ago', likesCount: 102, commentsCount: 7, repostsCount: 44, savesCount: 136,
    isHelpPointVerified: true,
    practicalTips: 'SMS Hospital Emergency: 0141-2518367 | Tourist Police: 0141-2744791 | National Emergency: 112',
    author: A_MANI
  },

  // ═══════════════════════════════════════════════════════════════════
  // DELHI — All 5 Categories
  // ═══════════════════════════════════════════════════════════════════

  // 🚗 TRAVELLING – Delhi
  {
    id: 'del_t1', branch: 'global', category: 'travelling',
    cityName: 'Delhi', placeName: 'Humayun\'s Tomb & Lodhi Art District',
    title: 'Humayun\'s Tomb at golden hour + Lodhi Colony murals — the perfect Delhi heritage afternoon',
    description: 'Start at Humayun\'s Tomb (UNESCO) at 4 PM for the best light. The Persian-Mughal garden and the tomb\'s red sandstone glow amber in late afternoon. Entry ₹35 Indians / ₹550 foreigners.\n\nAfterwards, walk or rick to Lodhi Colony (20-min ride) — entire colony walls are covered in world-class murals by Indian and international street artists. Completely free, open 24/7.',
    images: ['https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '4h ago', likesCount: 267, commentsCount: 38, repostsCount: 72, savesCount: 184,
    isLiked: true, isSaved: true, rating: 4.9,
    practicalTips: 'Avoid Mondays (Humayun\'s is closed). Metro to JLN Stadium, 10-min walk.',
    author: A_ARJUN
  },

  // 🍜 FOOD PLACES – Delhi
  {
    id: 'del_f1', branch: 'user', category: 'food_places',
    cityName: 'Delhi', placeName: 'Paranthe Wali Gali, Chandni Chowk',
    title: 'Paranthe Wali Gali: 20 stuffing options at the oldest paratha street in Delhi since 1870',
    description: '250-year-old street in Old Delhi lined with 4–5 legendary paratha shops, each claiming the original recipe. The Kedarnath Murlidhar shop (1870) offers 20+ parathas: Rabdi, Kela, Mewa, Khurchan, Mooli, and Paneer. Full meal with achar and chutney: ₹150–200.\n\nThe nearby Jain Coffee House and Gali Paranthe Wali lane connect to Kinari Bazaar — a dazzling wedding accessories market.',
    images: ['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '9h ago', likesCount: 341, commentsCount: 47, repostsCount: 89, savesCount: 227,
    isLiked: false, isSaved: true, rating: 4.8,
    practicalTips: 'Arrive before 11 AM to avoid 45-min queue. Rickshaw from Chandni Chowk metro ₹30.',
    author: A_VASHU
  },

  // 🏨 REST / HOTELS – Delhi
  {
    id: 'del_h1', branch: 'global', category: 'rest_areas_hotels',
    cityName: 'Delhi', placeName: 'The LaLit New Delhi, Barakhamba Avenue',
    title: 'Central 5-star with rooftop Kitty Su bar, Ananda spa & 50 restaurant options',
    description: 'The LaLit sits at Barakhamba Metro, perfectly central for business and leisure. The Kitty Su rooftop bar is one of Delhi\'s most legendary nightlife venues. Ananda spa with Ayurvedic treatments makes for perfect urban recovery.\n\nRooms from ₹8,500/night. Breakfast buffet with 60+ options is worth the supplement.',
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '15h ago', likesCount: 128, commentsCount: 16, repostsCount: 29, savesCount: 84,
    isLiked: false, isSaved: false, rating: 4.6,
    practicalTips: 'Book directly on call for MIET/student rates if attending conferences. Metro access from room block.',
    author: A_VIDHI
  },

  // ☕ BREAK POINTS – Delhi
  {
    id: 'del_b1', branch: 'user', category: 'break_points',
    cityName: 'Delhi', placeName: 'Majnu Ka Tilla Tibetan Colony Chai Corner',
    title: 'Majnu Ka Tilla: Rs 20 butter tea, momos & monastery vibes — hidden Delhi break spot',
    description: 'Majnu Ka Tilla (MKT) is a Tibetan refugee colony on the Yamuna bank near Civil Lines. Its winding lanes have small monastic cafes serving authentic butter tea (salty, creamy and warming), steamed momos at ₹60/plate, and Tibetan bread with jam.\n\nThe community prayer wheel corridor near the Tibetan monastery is peaceful and meditative — perfect 20-minute decompression break.',
    images: ['https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '20h ago', likesCount: 156, commentsCount: 20, repostsCount: 41, savesCount: 103,
    isLiked: true, isSaved: true, rating: 4.8,
    practicalTips: 'Vidhan Sabha Metro (Yellow Line) + 10-min walk along Yamuna. Best time: 10 AM–12 PM.',
    author: CURRENT_USER
  },

  // 🆘 HELP POINTS – Delhi
  {
    id: 'del_hp1', branch: 'global', category: 'help_points',
    cityName: 'Delhi', placeName: 'AIIMS Emergency & Trauma Centre, Ansari Nagar',
    title: 'India\'s Top Level-1 Trauma Centre — 24/7 Emergency, Poison Control & Tourist Cell',
    description: 'All India Institute of Medical Sciences (AIIMS) is India\'s premier Level-1 trauma centre. The emergency wing handles 1,500+ cases daily. Dedicated tourist cell (English-speaking) at Gate 1. Free treatment for road accident victims (MLC cases).\n\n⚠️ Community reference — in real emergencies always call 112 first for fastest dispatch.',
    images: ['https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80'],
    timestamp: '7d ago', likesCount: 213, commentsCount: 18, repostsCount: 94, savesCount: 267,
    isHelpPointVerified: true,
    practicalTips: 'AIIMS Emergency: 011-26588500 | National Emergency: 112 | Police: 100 | Ambulance: 108',
    author: A_MANI
  }
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  { id: 'notif_1', type: 'like',   actor: A_VISHAL,  content: 'liked your travel thread on Delhi-Meerut Expressway Rest Hub',          timestamp: '25m ago', read: false, postRefId: 'mrt_b1' },
  { id: 'notif_2', type: 'reply',  actor: A_JIGYASA, content: 'replied: "The evening view from the roof terrace is spectacular as well!"', timestamp: '1h ago',  read: false, postRefId: 'mrt_t1' },
  { id: 'notif_3', type: 'repost', actor: A_ARJUN,   content: 'reposted your Jogini Waterfall route recommendations to their creator feed', timestamp: '3h ago',  read: true,  postRefId: 'mnl_t1' },
  { id: 'notif_4', type: 'follow', actor: A_RIA,     content: 'started following your travel threads',                                    timestamp: '5h ago',  read: true  },
  { id: 'notif_5', type: 'like',   actor: A_VASHU,   content: 'liked your post about Triveni Ghat Ganga Aarti',                           timestamp: '7h ago',  read: true,  postRefId: 'rsh_t2' },
  { id: 'notif_6', type: 'reply',  actor: A_MANI,    content: 'replied: "This help point saved me during my Manali trip last December!"',  timestamp: '12h ago', read: true,  postRefId: 'mnl_hp1' }
];
