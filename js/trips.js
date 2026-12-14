/* Places for Grit & Trail (14 Dec 2026: two parts only, open trips and colleges).
   trails: 'open'   = an open group trip anyone can join (trips.html, the home page, trip.html?id=...)
           'campus' = a study tour idea for college groups (colleges.html#tours, trip.html?id=...&for=college)
   Open trips start and end in Delhi (start). Never name a home city.
   price: per person from Delhi and back, a number in rupees (e.g. 6500). Leave it out and the site says
          "Price on WhatsApp". Only add prices the founder has sent.
   dates: departure dates as 'YYYY-MM-DD' (e.g. ['2027-01-09','2027-01-23']). Past dates hide themselves.
          Leave it empty and the site says "Next dates on WhatsApp".
   College tours never show a price: every one says "Planned on request".
   Days are shown only where confirmed.
   img: the photo to try first; fb: what to show if it isn't there yet (a real photo or "scene:<type>"). */
window.TRIPS = [
  { id:'chitkul', name:'Chitkul, Sangla & Kalpa', where:'Kinnaur, Himachal Pradesh', kind:'Mountains', days:'6 days', start:'Delhi', trails:['open','campus'], price:null, dates:[], img:'img/p009.jpg', alt:'A group at the Chitkul village sign',
    /* from the College Partner Guide */
    about:'Riverside Chitkul on the Baspa, Kamru Fort, the Roghi cliffs and Kinnaur Kailash at sunrise from Kalpa.',
    plan:['Meet in Delhi, overnight AC Volvo to Shimla','Shimla to Sangla via Kufri and Rampur','Sangla, Kamru Fort, Rakchham and Chitkul','Sangla to Kalpa, the Roghi cliffs','Kalpa to Shimla, overnight Volvo to Delhi','Reach Delhi in the morning, where the trip ends'],
    incl:['AC Volvo from Delhi and back','3 hotel nights and 6 meals','Tempo traveller in the hills','Trip coordinator','All permits'],
    excl:['Lunches, highway meals, snacks, bottled water and drinks','Entry tickets at monuments and monasteries, and camera fees','Room heaters, charged by the hotels','Laundry, phone calls, tips and other personal expenses','Extra costs from landslides, roadblocks or weather, paid on the spot','Travel insurance'] },
  { id:'manali', name:'Manali, Kasol & Sissu', where:'Kullu and Lahaul, Himachal Pradesh', kind:'Mountains', days:'6 days', start:'Delhi', trails:['open','campus'], price:null, dates:[], img:'img/p000.jpg', alt:'Travellers in snow suits',
    /* from the Manali, Kasol & Sissu itinerary (grit-and-trail-itineraries/source/trip-manali-kasol-sissu.js) */
    about:'Café lanes in Old Manali, snow beyond the Atal Tunnel at Sissu, then riverside Kasol and the hot springs of Manikaran.',
    plan:['Meet in Delhi, overnight drive to Manali','Manali: Hadimba Devi Temple, Van Vihar, Old Manali cafés and Mall Road','Atal Tunnel, Sissu village and lake, Solang Valley on the way back, bonfire','Kullu on the way to Kasol, Chalal bridge and the Parvati riverside','Manikaran Sahib and its hot springs, Kasol market, overnight drive to Delhi','Reach Delhi in the morning, where the trip ends'],
    incl:['AC vehicle from Delhi and back, with all sightseeing','3 hotel nights: 2 in Manali, 1 in Kasol','7 meals: 4 breakfasts and 3 dinners','Bonfire with music','A trip coordinator throughout'],
    excl:['Lunches, snacks, drinks and the dinner halt on Day 1','Rafting, paragliding, ATV rides and ziplining','Snow suits, boots and snow-chain or 4x4 vehicles if needed','Entry tickets at viewpoints','Personal expenses and tips','Extra costs from landslides, roadblocks or weather, paid on the spot','Travel insurance'] },
  { id:'chopta', name:'Chopta, Chandrashila & Rishikesh', where:'Garhwal, Uttarakhand', kind:'Mountains', start:'Delhi', trails:['open','campus'], price:null, dates:[], img:'img/p016.jpg', alt:'A group on a summit with a flag' },
  { id:'mcleodganj', name:'McLeodganj, Triund & Bir', where:'Kangra, Himachal Pradesh', kind:'Mountains', start:'Delhi', trails:['open'], price:null, dates:[], img:'img/p025.jpg', alt:'Paragliding over green hills' },
  { id:'jibhi', name:'Jibhi, Tirthan & Kasol', where:'Kullu, Himachal Pradesh', kind:'Mountains', start:'Delhi', trails:['open'], price:null, dates:[], img:'img/p018.jpg', alt:'A tent and chai in a mountain meadow' },
  { id:'auli', name:'Auli', where:'Chamoli, Uttarakhand', kind:'Mountains', trails:['campus'], img:'img/new/dest-auli.jpg', fb:'scene:snow', alt:'Snow slopes below a Himalayan peak' },
  { id:'goa', name:'Goa & Gokarna', where:'Konkan coast', kind:'Beaches', trails:['campus'], img:'img/new/dest-goa-gokarna.jpg', fb:'scene:beach', alt:'A beach below green cliffs' },
  { id:'jaisalmer', name:'Jaisalmer & Jodhpur', where:'Thar desert, Rajasthan', kind:'Deserts', trails:['campus'], img:'img/new/dest-jaisalmer-jodhpur.jpg', fb:'scene:desert', alt:'Sand dunes and a desert fort' },
  { id:'kerala', name:'Kerala backwaters & Munnar', where:'Alleppey and the Western Ghats', kind:'Backwaters', trails:['campus'], img:'img/new/dest-kerala.jpg', fb:'scene:backwater', alt:'A houseboat on the backwaters' },
  { id:'meghalaya', name:'Meghalaya', where:'Shillong, Cherrapunji and Dawki', kind:'Forests', trails:['campus'], img:'img/new/dest-meghalaya.jpg', fb:'scene:forest', alt:'A living root bridge in the forest' },
  { id:'varanasi', name:'Rishikesh & Varanasi', where:'Along the Ganga', kind:'Cities', trails:['campus'], img:'img/new/dest-rishikesh-varanasi.jpg', fb:'scene:temple', alt:'Ghats on the Ganga at dawn' },
  { id:'andaman', name:'Andaman Islands', where:'Havelock and Neil', kind:'Beaches', trails:[], img:'img/new/dest-andaman.jpg', fb:'scene:island', alt:'A white-sand island beach' },
  { id:'vietnam', name:'Vietnam', where:'Hanoi, Ha Long Bay and Hoi An', kind:'Abroad', trails:[], img:'img/new/dest-vietnam.jpg', fb:'scene:island', alt:'Limestone islands in a bay' },
  { id:'bali', name:'Bali', where:'Ubud and the coast', kind:'Abroad', trails:[], img:'img/new/dest-bali.jpg', fb:'scene:forest', alt:'Rice terraces and palms' },
  { id:'singapore', name:'Singapore study tour', where:'Business, ports and design', kind:'Abroad', trails:['campus'], img:'img/new/dest-singapore.jpg', fb:'scene:city', alt:'A waterfront city skyline' }
];
window.TRAIL_NAMES = { open:'Open trips', campus:'Colleges' };

/* Instagram reels for the home page: url is the reel's link, img a cover image saved in img/reels/ (9:16).
   While this list is empty the reels section is hidden. Example:
   { url:'https://www.instagram.com/reel/XXXXXXXX/', img:'img/reels/chitkul.jpg', caption:'Sunrise in Chitkul' }, */
window.REELS = [
];
