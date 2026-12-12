/* Trip data shared by every page.
   Every trip starts from a meeting point (start), so people join from any city. Never name a home city.
   price: per person from the meeting point and back. The old prices included travel from a single home city, so they were
   removed on 12 Dec 2026; add new ones only when the founder sends them. Without a price a trip shows "Price on request".
   Days are shown only where confirmed.
   img: the photo to try first; fb: what to show if it isn't there yet (a real photo or "scene:<type>"). */
window.TRIPS = [
  { id:'chitkul', name:'Chitkul, Sangla & Kalpa', where:'Kinnaur, Himachal Pradesh', kind:'Mountains', days:'6 days', start:'Delhi', trails:['open','campus'], img:'img/p009.jpg', alt:'A group at the Chitkul village sign',
    /* from the College Partner Guide */
    about:'Riverside Chitkul on the Baspa, Kamru Fort, the Roghi cliffs and Kinnaur Kailash at sunrise from Kalpa.',
    plan:['Meet in Delhi, overnight AC Volvo to Shimla','Shimla to Sangla via Kufri and Rampur','Sangla, Kamru Fort, Rakchham and Chitkul','Sangla to Kalpa, the Roghi cliffs','Kalpa to Shimla, overnight Volvo to Delhi','Reach Delhi in the morning, where the trip ends'],
    incl:['AC Volvo from Delhi and back','3 hotel nights and 6 meals','Tempo traveller in the hills','Trip coordinator','All permits'],
    excl:['Lunches, highway meals, snacks, bottled water and drinks','Entry tickets at monuments and monasteries, and camera fees','Room heaters, charged by the hotels','Laundry, phone calls, tips and other personal expenses','Extra costs from landslides, roadblocks or weather, paid on the spot','Travel insurance'] },
  { id:'manali', name:'Manali, Kasol & Sissu', where:'Kullu and Lahaul, Himachal Pradesh', kind:'Mountains', days:'6 days', start:'Delhi', trails:['open','campus','work'], img:'img/p000.jpg', alt:'Travellers in snow suits',
    /* from the Manali, Kasol & Sissu itinerary (grit-and-trail-itineraries/source/trip-manali-kasol-sissu.js) */
    about:'Café lanes in Old Manali, snow beyond the Atal Tunnel at Sissu, then riverside Kasol and the hot springs of Manikaran.',
    plan:['Meet in Delhi, overnight drive to Manali','Manali: Hadimba Devi Temple, Van Vihar, Old Manali cafés and Mall Road','Atal Tunnel, Sissu village and lake, Solang Valley on the way back, bonfire','Kullu on the way to Kasol, Chalal bridge and the Parvati riverside','Manikaran Sahib and its hot springs, Kasol market, overnight drive to Delhi','Reach Delhi in the morning, where the trip ends'],
    incl:['AC vehicle from Delhi and back, with all sightseeing','3 hotel nights: 2 in Manali, 1 in Kasol','7 meals: 4 breakfasts and 3 dinners','Bonfire with music','A trip coordinator throughout'],
    excl:['Lunches, snacks, drinks and the dinner halt on Day 1','Rafting, paragliding, ATV rides and ziplining','Snow suits, boots and snow-chain or 4x4 vehicles if needed','Entry tickets at viewpoints','Personal expenses and tips','Extra costs from landslides, roadblocks or weather, paid on the spot','Travel insurance'] },
  { id:'chopta', name:'Chopta, Chandrashila & Rishikesh', where:'Garhwal, Uttarakhand', kind:'Mountains', trails:['open','campus'], img:'img/p016.jpg', alt:'A group on a summit with a flag' },
  { id:'mcleodganj', name:'McLeodganj, Triund & Bir', where:'Kangra, Himachal Pradesh', kind:'Mountains', trails:['open','work'], img:'img/p025.jpg', alt:'Paragliding over green hills' },
  { id:'jibhi', name:'Jibhi, Tirthan & Kasol', where:'Kullu, Himachal Pradesh', kind:'Mountains', trails:['open','work'], img:'img/p018.jpg', alt:'A tent and chai in a mountain meadow' },
  { id:'auli', name:'Auli', where:'Chamoli, Uttarakhand', kind:'Mountains', trails:['open','campus'], img:'img/new/dest-auli.jpg', fb:'scene:snow', alt:'Snow slopes below a Himalayan peak' },
  { id:'goa', name:'Goa & Gokarna', where:'Konkan coast', kind:'Beaches', trails:['open','campus','work'], img:'img/new/dest-goa-gokarna.jpg', fb:'scene:beach', alt:'A beach below green cliffs' },
  { id:'jaisalmer', name:'Jaisalmer & Jodhpur', where:'Thar desert, Rajasthan', kind:'Deserts', trails:['open','campus'], img:'img/new/dest-jaisalmer-jodhpur.jpg', fb:'scene:desert', alt:'Sand dunes and a desert fort' },
  { id:'kerala', name:'Kerala backwaters & Munnar', where:'Alleppey and the Western Ghats', kind:'Backwaters', trails:['open','campus','work'], img:'img/new/dest-kerala.jpg', fb:'scene:backwater', alt:'A houseboat on the backwaters' },
  { id:'meghalaya', name:'Meghalaya', where:'Shillong, Cherrapunji and Dawki', kind:'Forests', trails:['open','campus'], img:'img/new/dest-meghalaya.jpg', fb:'scene:forest', alt:'A living root bridge in the forest' },
  { id:'varanasi', name:'Rishikesh & Varanasi', where:'Along the Ganga', kind:'Cities', trails:['open','campus','work'], img:'img/new/dest-rishikesh-varanasi.jpg', fb:'scene:temple', alt:'Ghats on the Ganga at dawn' },
  { id:'andaman', name:'Andaman Islands', where:'Havelock and Neil', kind:'Beaches', trails:['open'], img:'img/new/dest-andaman.jpg', fb:'scene:island', alt:'A white-sand island beach' },
  { id:'vietnam', name:'Vietnam', where:'Hanoi, Ha Long Bay and Hoi An', kind:'Abroad', trails:['open','work'], img:'img/new/dest-vietnam.jpg', fb:'scene:island', alt:'Limestone islands in a bay' },
  { id:'bali', name:'Bali', where:'Ubud and the coast', kind:'Abroad', trails:['open','work'], img:'img/new/dest-bali.jpg', fb:'scene:forest', alt:'Rice terraces and palms' },
  { id:'singapore', name:'Singapore study tour', where:'Business, ports and design', kind:'Abroad', trails:['campus'], img:'img/new/dest-singapore.jpg', fb:'scene:city', alt:'A waterfront city skyline' }
];
window.TRAIL_NAMES = { open:'Open Trail', campus:'Campus Trail', work:'Work Trail' };

/* Upcoming Open Trail batches for the home page. Real dates only. Past dates drop off by themselves, and while
   there are no future dates the "Upcoming batches" section is hidden. edition and seats are optional
   (seats: 0 shows "Full" with a waitlist button). Example:
   { trip:'chitkul', date:'2027-01-15', edition:'18–25', seats:8 },                                        */
window.BATCHES = [
];

/* Instagram reels for the home page: url is the reel's link, img a cover image saved in img/reels/ (9:16).
   While this list is empty the reels section is hidden. Example:
   { url:'https://www.instagram.com/reel/XXXXXXXX/', img:'img/reels/chitkul.jpg', caption:'Sunrise in Chitkul' }, */
window.REELS = [
];
