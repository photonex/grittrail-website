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
   img: the photo to try first; fb: what to show if it isn't there yet (a real photo or "scene:<type>").
   Trip page extras (trip.html shows each one only when it is there; take them from the founder's itinerary):
   nights '5 nights'; tags (chips under the title); facts [icon, label, value, note] with icon peak | bed | meal | pin | group;
   gallery [[photo, alt], ...] five photos, the first one big; itin, one entry per day: { t title, go stops, do [what
   happens], meals, stay, img, cap }; pack (what to pack); good (good to know). */
window.TRIPS = [
  { id:'chitkul', name:'Chitkul, Sangla & Kalpa', where:'Kinnaur, Himachal Pradesh', kind:'Mountains', days:'6 days', start:'Delhi', trails:['open','campus'], price:null, dates:[], img:'img/p009.jpg', alt:'A group at the Chitkul village sign',
    /* from the College Partner Guide */
    about:'Riverside Chitkul on the Baspa, Kamru Fort, the Roghi cliffs and Kinnaur Kailash at sunrise from Kalpa.',
    plan:['Meet in Delhi, overnight AC Volvo to Shimla','Shimla to Sangla via Kufri and Rampur','Sangla, Kamru Fort, Rakchham and Chitkul','Sangla to Kalpa, the Roghi cliffs','Kalpa to Shimla, overnight Volvo to Delhi','Reach Delhi in the morning, where the trip ends'],
    incl:['AC Volvo from Delhi and back','3 hotel nights and 6 meals','Tempo traveller in the hills','Trip coordinator','All permits'],
    excl:['Lunches, highway meals, snacks, bottled water and drinks','Entry tickets at monuments and monasteries, and camera fees','Room heaters, charged by the hotels','Laundry, phone calls, tips and other personal expenses','Extra costs from landslides, roadblocks or weather, paid on the spot','Travel insurance'],
    /* trip page details, from the same itinerary (grit-and-trail-itineraries/source/trip-chitkul-sangla-kalpa.js), Delhi to Delhi */
    nights:'5 nights', tags:['Chitkul village','Baspa river','Kamru Fort','Kinnaur Kailash'],
    facts:[['peak','Highest point','~3,450 m','at Chitkul village'],['bed','Stays','3 hotel nights','2 in Sangla, 1 in Kalpa'],['meal','Meals','6 meals','3 breakfasts and 3 dinners']],
    gallery:[['img/trips/chitkul-04.jpg','Snow peaks above Kalpa'],['img/trips/chitkul-03.jpg','A group at the Chitkul village sign'],['img/trips/chitkul-02.jpg','A group under the rock-cut Kinnaur road'],['img/trips/chitkul-08.jpg','A group by the Baspa river'],['img/trips/chitkul-07.jpg','A group at a temple in Sangla']],
    itin:[
      { t:'Delhi, then the night bus', go:['Delhi','overnight to Shimla'], meals:'Not included', stay:'On the AC Volvo', img:'img/trips/chitkul-01.jpg', cap:'Boarding night',
        do:['Meet the group at the bus point in Delhi, confirmed before the trip.','A short briefing with your trip coordinator on the plan, the rules and what to expect in the hills.','Board the AC Volvo semi-sleeper for the overnight ride to Shimla.'] },
      { t:'Shimla to Sangla, into Kinnaur', go:['Shimla','Kufri','Kinnaur Gate','Rampur','Sangla'], meals:'Dinner', stay:'Hotel in Sangla', img:'img/trips/chitkul-02.jpg', cap:'The Kinnaur road',
        do:['Reach Shimla around 6 AM and move to the tempo traveller.','Breakfast halt at Kufri, then on along the old Hindustan–Tibet road.','Photo stop at Kinnaur Gate, with an optional lunch halt at Rampur Bushahr.','Follow the Sutlej past rock-cut stretches of road, then turn up the Baspa valley.','Reach Sangla by 5 to 6 PM, check in and rest.'] },
      { t:'Sangla and Chitkul', go:['Kamru Fort','Rakchham','Chitkul','Bering Nag Temple'], meals:'Breakfast & dinner', stay:'Hotel in Sangla', img:'img/trips/chitkul-03.jpg', cap:'We made it to Chitkul',
        do:['Kamru Fort, the old wood-and-stone fort on the hill above Sangla.','Up the Baspa valley, with a photo stop at Rakchham village.','Explore Chitkul: the village lanes, the monastery and time by the Baspa river. Lunch in Chitkul (own cost).','Bering Nag Temple in Sangla in the evening.','Bonfire with a jamming session, dinner and the night in Sangla.'] },
      { t:'Sangla to Kalpa', go:['Roghi viewpoint','Kalpa'], meals:'Breakfast & dinner', stay:'Hotel in Kalpa', img:'img/trips/chitkul-04.jpg', cap:'Views from Kalpa',
        do:['Check out after breakfast and drive towards Kalpa.','Stop at the Roghi cliff viewpoint for wide views across the valley.','Check in at Kalpa, then visit Hu-Bu-Lan-Kar Monastery and Narayan Nagini Temple.','Walk Kalpa’s lanes and cafés as the light changes on Kinnaur Kailash.'] },
      { t:'Kalpa to Shimla, then the night bus', go:['Kalpa','Reckong Peo','Shimla','overnight to Delhi'], meals:'Breakfast', stay:'On the AC Volvo', img:'img/trips/chitkul-05.jpg', cap:'Last group photo',
        do:['Catch first light on Kinnaur Kailash from Kalpa.','Check out after breakfast and stop at Reckong Peo market.','The long, scenic drive back down the Sutlej valley to Shimla.','Board the AC Volvo semi-sleeper for the overnight ride to Delhi.'] },
      { t:'Back in Delhi', go:['Delhi'], meals:'Not included', stay:'The trip ends', img:'img/trips/chitkul-06.jpg', cap:'Till next time',
        do:['Reach Delhi around 6 AM. The trip ends here.'] }
    ],
    pack:['2 warm or down jackets','2 fleeces or hoodies','Thermal top and bottom','Woollen cap, muffler and gloves','4–5 pairs of socks, woollen and cotton','Raincoat or poncho','Trekking shoes with good grip','Slippers for the stay','Small day bag with a rain cover','Sunglasses with UV protection','Sunscreen (SPF 50+) and lip balm','Your medicines, ORS and band-aids','Torch or headlamp','Power bank and a water bottle','Some cash for small shops','Original government photo ID'],
    good:['Take the first day in Sangla slowly, drink plenty of water and tell the coordinator if you feel unwell.','Nights in Chitkul and Kalpa can drop below freezing. Keep a warm layer in your day bag.','Stretches of the Kinnaur road are narrow and cut into rock. The driver may switch off the AC on climbs for safety.','Mobile signal can be patchy in the Baspa valley. Share the plan with your family before you leave.','Your ID may also be checked on the Kinnaur road.','If a listed hotel is unavailable, a stay of a similar standard is arranged.','No alcohol or smoking during the journey.'] },
  { id:'manali', name:'Manali, Kasol & Sissu', where:'Kullu and Lahaul, Himachal Pradesh', kind:'Mountains', days:'6 days', start:'Delhi', trails:['open','campus'], price:null, dates:[], img:'img/p000.jpg', alt:'Travellers in snow suits',
    /* from the Manali, Kasol & Sissu itinerary (grit-and-trail-itineraries/source/trip-manali-kasol-sissu.js) */
    about:'Café lanes in Old Manali, snow beyond the Atal Tunnel at Sissu, then riverside Kasol and the hot springs of Manikaran.',
    plan:['Meet in Delhi, overnight drive to Manali','Manali: Hadimba Devi Temple, Van Vihar, Old Manali cafés and Mall Road','Atal Tunnel, Sissu village and lake, Solang Valley on the way back, bonfire','Kullu on the way to Kasol, Chalal bridge and the Parvati riverside','Manikaran Sahib and its hot springs, Kasol market, overnight drive to Delhi','Reach Delhi in the morning, where the trip ends'],
    incl:['AC vehicle from Delhi and back, with all sightseeing','3 hotel nights: 2 in Manali, 1 in Kasol','7 meals: 4 breakfasts and 3 dinners','Bonfire with music','A trip coordinator throughout'],
    excl:['Lunches, snacks, drinks and the dinner halt on Day 1','Rafting, paragliding, ATV rides and ziplining','Snow suits, boots and snow-chain or 4x4 vehicles if needed','Entry tickets at viewpoints','Personal expenses and tips','Extra costs from landslides, roadblocks or weather, paid on the spot','Travel insurance'],
    /* trip page details, from the same itinerary, Delhi to Delhi (the train legs and festive batches are left out) */
    nights:'5 nights', tags:['Snow at Sissu','Old Manali cafés','Parvati riverside','Hot springs'],
    facts:[['peak','Highest point','~3,100 m','at Sissu, beyond the Atal Tunnel'],['bed','Stays','3 hotel nights','2 in Manali, 1 in Kasol'],['meal','Meals','7 meals','4 breakfasts and 3 dinners']],
    gallery:[['img/trips/manali-02.jpg','A group in snow suits'],['img/trips/manali-06.jpg','A group at Hadimba Devi Temple'],['img/trips/manali-13.jpg','Friends by the Parvati river'],['img/trips/manali-07.jpg','Rafting near Kullu'],['img/trips/manali-14.jpg','A group in Kasol']],
    itin:[
      { t:'Delhi, then the night drive', go:['Delhi','overnight to Manali'], meals:'Not included', stay:'On the road', img:'img/trips/manali-10.jpg', cap:'And we’re off',
        do:['Meet the group at the pickup point in Delhi, shared before the trip.','A short briefing with your trip coordinator on the plan, the rules and what to expect in the hills.','Start the overnight drive to Manali, with a dinner halt on the way (own cost).'] },
      { t:'Manali, Old Manali and Mall Road', go:['Hadimba Devi Temple','Van Vihar','Old Manali','Mall Road'], meals:'Breakfast & dinner', stay:'Hotel in Manali', img:'img/trips/manali-06.jpg', cap:'Hadimba Devi Temple',
        do:['Reach Manali, check in, freshen up and have breakfast.','Hadimba Devi Temple among tall deodar trees, then a walk through the woods at Van Vihar.','Café-hopping in Old Manali.','Mall Road in the evening for street food and souvenirs.'] },
      { t:'The Atal Tunnel, Sissu and Solang', go:['Atal Tunnel','Sissu','Solang Valley'], meals:'Breakfast & dinner', stay:'Hotel in Manali', img:'img/trips/manali-05.jpg', cap:'Suited up for the snow',
        do:['Drive through the Atal Tunnel into the Lahaul valley and watch the landscape change.','Sissu village and Sissu Lake (weather permitting), with snow and wide valley views.','Solang Valley on the way back: ATV rides, paragliding, ziplining and more (own cost).','Back in Manali for dinner, a bonfire and light music.'] },
      { t:'Manali to Kasol via Kullu', go:['Kullu','Kasol','Chalal bridge'], meals:'Breakfast & dinner', stay:'Hotel in Kasol', img:'img/trips/manali-07.jpg', cap:'Rafting near Kullu',
        do:['Check out after breakfast and drive towards Kasol.','Stop near Kullu for river rafting or paragliding (own cost).','Check in at Kasol, then walk its lanes, cross Chalal bridge and relax by the Parvati river.','Home-style dinner and the night in Kasol.'] },
      { t:'Manikaran, then the road back', go:['Manikaran Sahib','Kasol market','overnight to Delhi'], meals:'Breakfast', stay:'On the road', img:'img/trips/manali-04.jpg', cap:'Last day in the hills',
        do:['Check out after breakfast.','Manikaran Sahib Gurudwara, the Shiva temple and the natural hot springs.','Free time in Kasol market for shopping and cafés.','Start the overnight drive to Delhi.'] },
      { t:'Back in Delhi', go:['Delhi'], meals:'Not included', stay:'The trip ends', img:'img/trips/manali-14.jpg', cap:'Till next time',
        do:['Reach Delhi in the morning with a bag full of memories. The trip ends here.'] }
    ],
    pack:['Heavy down or padded jacket','Thermal top and bottom','2 fleeces or sweaters','Woollen cap and muffler','Waterproof gloves for the snow','Woollen socks, 4–5 pairs','Waterproof shoes with good grip','Slippers for the hotel','Small day bag','Sunglasses for the snow glare','Sunscreen (SPF 50+) and lip balm','Your medicines and motion sickness tablets','Power bank and a water bottle','Neck pillow for the overnight drives','Some cash for small shops','Original government photo ID'],
    good:['Winter nights in Manali drop below freezing. Keep a warm layer in your day bag, even on sunny days.','After fresh snow, the roads to Solang, the Atal Tunnel and Sissu may need snow-chain or 4x4 vehicles (own cost), or may close for the day. The coordinator decides on the day, with safety first.','Rafting and paragliding are paid at the site and run only when the river and weather allow.','The overnight drives are long. Carry snacks and a neck pillow.','Triple and quad rooms get an extra mattress. Early check-in depends on availability.','Local sightseeing may be in non-AC vehicles.','No alcohol or smoking during the journey.','Not every shop in Kasol takes UPI, so carry some cash.'] },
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
