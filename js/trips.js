/* Places for Grit & Trail (14 Dec 2026: two parts only, open trips and colleges).
   trails: 'open'   = an open group trip anyone can join (trips.html, the home page, trip.html?id=...)
           'campus' = a study tour idea for college groups (colleges.html#tours, trip.html?id=...&for=college)
   Open trips start and end in Delhi (start). Never name a home city.
   price: per person from Delhi and back, a number in rupees (e.g. 6500). Leave it out and the site says
          "Price on WhatsApp". Only add prices the founder has sent.
   dates: departure dates as 'YYYY-MM-DD' (e.g. ['2027-01-09','2027-01-23']). Past dates hide themselves.
          Leave it empty and the site says "Next dates on WhatsApp".
   gst: 5 when that much GST is added on top of the price; the site then writes "+ GST" and adds it to the total.
   rates: prices by starting place and room, [{ from, note, rooms:[[name, people in a room, price], ...] }, ...]. The trip page
          shows them in a table and the booking card lets people pick; price stays the lowest one.
   College tours never show a price: every one says "Planned on request".
   Days are shown only where confirmed.
   img: the photo to try first; fb: what to show if it isn't there yet (a real photo or "scene:<type>").
   Trip page extras (trip.html shows each one only when it is there; take them from the founder's itinerary):
   nights '5 nights'; tags (chips under the title); facts [icon, label, value, note] with icon peak | bed | meal | pin | group;
   gallery [[photo, alt], ...] five photos, the first one big; itin, one entry per day: { t title, go stops, do [what
   happens], meals, stay, img, cap }; day0: true when the first day is Day 0; extra (a few words after the nights);
   coord (the coordinator's line, when it differs); inclNote (a line above what's included); pack (what to pack); good (good to know). */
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
    /* creator batches (17 Dec 2026, founder): shown only to visitors who arrive through a creator's link with &batch=<id>
       (js/codes.js remembers it for 30 days). Never listed on public pages, so no home city appears there. */
    batches:[{ id:'bareilly-jan', date:'2027-01-07', from:'Bareilly', price:8000 }],
    /* from the Manali, Kasol & Sissu itinerary (grit-and-trail-itineraries/source/trip-manali-kasol-sissu.js) */
    about:'Café lanes in Old Manali, snow beyond the Atal Tunnel at Sissu, then riverside Kasol and the hot springs of Manikaran.',
    plan:['Meet in Delhi, overnight drive to Manali','Manali: Hadimba Devi Temple, Van Vihar, Old Manali cafés and Mall Road','Atal Tunnel, Sissu village and lake, Solang Valley on the way back, bonfire','Kullu on the way to Kasol, Chalal bridge and the Parvati riverside','Manikaran Sahib and its hot springs, Kasol market, overnight drive to Delhi','Reach Delhi in the morning, where the trip ends'],
    incl:['AC vehicle from Delhi and back, with all sightseeing','3 hotel nights: 2 in Manali, 1 in Kasol','6 meals: 3 breakfasts and 3 dinners','Bonfire with music','A trip coordinator throughout'],
    excl:['Lunches, snacks, drinks and the dinner halt on Day 1','Rafting, paragliding, ATV rides and ziplining','Snow suits, boots and snow-chain or 4x4 vehicles if needed','Entry tickets at viewpoints','Personal expenses and tips','Extra costs from landslides, roadblocks or weather, paid on the spot','Travel insurance'],
    /* trip page details, from the same itinerary, Delhi to Delhi (the train legs and festive batches are left out) */
    nights:'5 nights', tags:['Snow at Sissu','Old Manali cafés','Parvati riverside','Hot springs'],
    facts:[['peak','Highest point','~3,100 m','at Sissu, beyond the Atal Tunnel'],['bed','Stays','3 hotel nights','2 in Manali, 1 in Kasol'],['meal','Meals','6 meals','3 breakfasts and 3 dinners']],
    gallery:[['img/trips/manali-02.jpg','A group in snow suits'],['img/trips/manali-06.jpg','A group at Hadimba Devi Temple'],['img/trips/manali-13.jpg','Friends by the Parvati river'],['img/trips/manali-07.jpg','Rafting near Kullu'],['img/trips/manali-14.jpg','A group in Kasol']],
    itin:[
      { t:'Delhi, then the night drive', go:['Delhi','overnight to Manali'], meals:'Not included', stay:'On the road', img:'img/trips/manali-10.jpg', cap:'And we’re off',
        do:['Meet the group at the pickup point in Delhi, shared before the trip.','A short briefing with your trip coordinator on the plan, the rules and what to expect in the hills.','Start the overnight drive to Manali, with a dinner halt on the way (own cost).'] },
      { t:'Manali, Old Manali and Mall Road', go:['Hadimba Devi Temple','Van Vihar','Old Manali','Mall Road'], meals:'Dinner', stay:'Hotel in Manali', img:'img/trips/manali-06.jpg', cap:'Hadimba Devi Temple',
        do:['Reach Manali around 11 am to noon, check in and freshen up.','Hadimba Devi Temple among tall deodar trees, then a walk through the woods at Van Vihar.','Café-hopping in Old Manali.','Mall Road in the evening for street food and souvenirs.'] },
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
  { id:'kashmir', name:'Kashmir', where:'Srinagar, Gulmarg, Pahalgam & Sonmarg', also:'Jammu Sonamarg Dal Lake', kind:'Mountains', days:'6 days', start:'Delhi', trails:['open'], price:16999, gst:5, dates:[], img:'img/trips/kashmir-01.jpg', fb:'scene:snow', alt:'Shikaras on Dal Lake in Srinagar',
    /* added 25 Dec 2026. price is the lowest rate from Delhi; rates has them all */
    rates:[
      { from:'Delhi', note:'With the bus from Delhi and back', rooms:[['Quad',4,16999],['Triple',3,17999],['Double',2,18999]] },
      { from:'Jammu', note:'Meet the group in Jammu on Day 1', rooms:[['Quad',4,14999],['Triple',3,15999],['Double',2,16999]] }
    ],
    coord:'Our coordinator meets the group in Jammu, stays with you through Kashmir and sorts out anything on the way.',
    day0:true, nights:'5 nights', extra:'plus the bus from Delhi and back',
    about:'Pahalgam and its valleys, day trips to Gulmarg and Sonmarg, the Mughal gardens and markets of Srinagar, and a last night on a houseboat on Dal Lake.',
    plan:['Meet at Kashmiri Gate ISBT in Delhi, overnight AC Volvo to Jammu','Jammu to Pahalgam, evening free','The valleys of Pahalgam, then on to Srinagar','Day trip to Gulmarg','Day trip to Sonmarg, the Meadow of Gold','Srinagar’s gardens and markets, night on a houseboat','Check out after breakfast and start the trip back'],
    incl:['Overnight AC Volvo from Delhi to Jammu, and the drop back to Delhi','5 nights: 3 in a hotel in Srinagar, 1 in a hotel in Pahalgam and 1 on a houseboat on Dal Lake','10 meals: 5 breakfasts and 5 dinners','Transport and sightseeing as in the day-by-day plan','A one-hour shikara ride on Dal Lake','A trip coordinator from Jammu'],
    inclNote:'Joining in Jammu? You get the same, without the bus from Delhi and back.',
    excl:['5% GST on the trip price','Flights and train tickets','Lunches, snacks and drinks','Gondola tickets, and pony rides in Gulmarg, Pahalgam and Sonmarg','Guide and entry fees at the sights','Local taxis to Aru Valley and Chandanwari in Pahalgam','The chain jeep between Tangmarg and Gulmarg when there is snow','Tips, laundry, phone calls and other personal expenses','Extra costs from weather, heavy snow, delays or strikes, paid on the spot','Travel insurance'],
    gallery:[['img/trips/kashmir-01.jpg','Shikaras on Dal Lake in Srinagar'],['img/trips/kashmir-06.jpg','Houseboats on Dal Lake below snowy mountains'],['img/trips/kashmir-04.jpg','The Gulmarg Gondola over a green meadow'],['img/trips/kashmir-05.jpg','A horse grazing in a meadow at Sonmarg below snowy peaks'],['img/trips/kashmir-02.jpg','A river between forested hills in Pahalgam']],
    tags:['Dal Lake','Gulmarg','Houseboat night','Shikara ride'],
    facts:[['peak','Highest night','~2,130 m','in Pahalgam'],['bed','Stays','5 nights','4 in hotels, 1 on a houseboat'],['meal','Meals','10 meals','5 breakfasts and 5 dinners']],
    itin:[
      { t:'Delhi, then the night bus', go:['Kashmiri Gate ISBT','overnight to Jammu'], meals:'Not included', stay:'On the AC Volvo',
        do:['Report at Kashmiri Gate ISBT in Delhi. We share the time and the exact spot before the trip.','Board the AC Volvo for the overnight journey to Jammu.','Starting in Jammu instead? Your trip begins on Day 1.'] },
      { t:'Jammu to Pahalgam', go:['Jammu','Pahalgam'], meals:'Dinner', stay:'Hotel in Pahalgam', img:'img/trips/kashmir-02.jpg', cap:'Pahalgam',
        do:['Arrive in Jammu and meet your trip coordinator.','Drive to Pahalgam, check in and rest.','The evening is free.','Dinner and the night in Pahalgam.'] },
      { t:'The valleys of Pahalgam, then Srinagar', go:['Betaab Valley','Aru Valley','Srinagar'], meals:'Breakfast & dinner', stay:'Hotel in Srinagar', img:'img/trips/kashmir-03.jpg', cap:'The valley near Pahalgam',
        do:['Breakfast at the hotel.','A day around Pahalgam: Betaab Valley and Aru Valley, and Chandanwari if it is open to visitors on your dates.','Aru and Chandanwari are reached by local taxi (own cost).','Drive to Srinagar in the evening.','Dinner and the night in Srinagar.'] },
      { t:'Day trip to Gulmarg', go:['Srinagar','Gulmarg','Srinagar'], meals:'Breakfast & dinner', stay:'Hotel in Srinagar', img:'img/trips/kashmir-04.jpg', cap:'The Gondola at Gulmarg',
        do:['After breakfast, drive to Gulmarg.','See the ski slopes and meadows, and the golf course in summer.','Ride the Gondola if you like (own cost). Book it online in advance.','Back to Srinagar for dinner and the night.'] },
      { t:'Day trip to Sonmarg', go:['Srinagar','Sonmarg','Thajiwas Glacier','Srinagar'], meals:'Breakfast & dinner', stay:'Hotel in Srinagar', img:'img/trips/kashmir-05.jpg', cap:'Near Thajiwas Glacier, Sonmarg',
        do:['After breakfast, leave for Sonmarg, the “Meadow of Gold”.','Visit Thajiwas Glacier, with a pony ride if you like (own cost).','Free time to enjoy the views.','Back to Srinagar for dinner and the night.'] },
      { t:'Srinagar and a night on a houseboat', go:['Mughal gardens','Dal Lake','Markets','Houseboat'], meals:'Breakfast & dinner', stay:'Houseboat on Dal Lake', img:'img/trips/kashmir-06.jpg', cap:'Houseboats on Dal Lake',
        do:['After breakfast, a day around Srinagar: the Mughal gardens and the Dal Lake area.','Markets for handicrafts, pashmina and dry fruit.','Check in to your houseboat.','Dinner and the night on the houseboat.'] },
      { t:'The trip back', go:['Srinagar','Jammu or Delhi'], meals:'Breakfast', stay:'The trip ends',
        do:['Check out after breakfast.','Travel back to Jammu or Delhi, wherever your trip started.','We share the arrival time before you book your onward travel.'] }
    ],
    good:['Every traveller’s government photo ID is checked before the trip. No ID, no boarding.','Quad means four to a room, triple three and double two.','Gondola tickets are sold online and can sell out, so book as soon as your dates are fixed.','Prepaid SIMs from outside Jammu & Kashmir don’t work in the valley. Bring a postpaid SIM.','Some sights in Kashmir open and close by government order. Chandanwari was closed when we last checked, in December 2026.','Weather, snow and roads can change the plan. Safety comes first and the coordinator’s call is final.'] },
  { id:'chopta', name:'Chopta, Chandrashila & Rishikesh', where:'Garhwal, Uttarakhand', kind:'Mountains', start:'Delhi', trails:['open','campus'], price:null, dates:[], img:'img/p016.jpg', alt:'A group on a summit with a flag' },
  { id:'mcleodganj', name:'McLeodganj, Triund & Bir', where:'Kangra, Himachal Pradesh', kind:'Mountains', days:'6 days', start:'Delhi', trails:['open'], price:null, dates:[], img:'img/p025.jpg', alt:'Paragliding over green hills',
    /* full plan added 16 Dec 2026 from the Byko Journeys 3N/4D itinerary PDF the founder shared (route, meals and stays only, in our
       words; their price, batches, bank details, reviews, photos and terms left out). Delhi to Delhi: 2 overnight drives, 3 nights. */
    about:'Tibetan cafés and the Dalai Lama Temple in McLeodganj, a trek up to the Triund ridge with a night in tents facing the Dhauladhar range, then Bir, where paragliders take off from Billing.',
    plan:['Meet in Delhi, overnight drive to McLeodganj','McLeodganj: the market, Bhagsu waterfall, the Dalai Lama Temple and cafés','Trek to Triund, night at the camp facing the Dhauladhar range','Trek down, then Dharamshala, Palampur and Baijnath on the way to Bir, bonfire','Paragliding at Bir Billing (own cost), overnight drive to Delhi','Reach Delhi in the morning, where the trip ends'],
    incl:['AC vehicle from Delhi and back (tempo traveller, Innova or coach, by group size), with all sightseeing','3 nights: a hotel in McLeodganj, a camp at Triund and a homestay in Bir','6 meals: 3 breakfasts and 3 dinners','The drive from McLeodganj to Bir','Bonfire with music in Bir','A trip coordinator throughout'],
    excl:['Lunches, snacks, drinks and the dinner halt on Day 1','Paragliding at Bir Billing','Entry tickets at viewpoints and temples','Personal expenses and tips','Extra costs from landslides, roadblocks or weather, paid on the spot','Travel insurance'],
    nights:'5 nights', tags:['Triund trek','A night in tents','Dalai Lama Temple','Bir paragliding'],
    facts:[['peak','Highest point','~2,850 m','at Triund, on the Dhauladhar ridge'],['bed','Stays','3 nights','McLeodganj hotel, Triund camp, Bir homestay'],['meal','Meals','6 meals','3 breakfasts and 3 dinners']],
    itin:[
      { t:'Delhi, then the night drive', go:['Delhi','overnight to McLeodganj'], meals:'Not included', stay:'On the road',
        do:['Meet the group in the evening at the pickup point in Delhi, shared before the trip.','A short briefing with your trip coordinator on the plan, the trek and the group.','Start the overnight drive to McLeodganj, with a dinner halt on the way (own cost).'] },
      { t:'McLeodganj, Bhagsu and the Dalai Lama Temple', go:['McLeodganj market','Bhagsu waterfall','Dalai Lama Temple','cafés'], meals:'Dinner', stay:'Hotel in McLeodganj',
        do:['Reach McLeodganj, check in, freshen up and rest.','Walk through the McLeodganj market and its stalls.','Bhagsu waterfall, then the Dalai Lama Temple and monastery.','Time for McLeodganj’s cafés.','Dinner and the night at the hotel.'] },
      { t:'The Triund trek', go:['McLeodganj','Triund'], meals:'Breakfast & dinner', stay:'Camp at Triund',
        do:['Breakfast, then start the trek to Triund with the group. Big bags stay at the hotel.','A steady climb to the Triund ridge, with the Dhauladhar range on one side and the Kangra valley on the other.','Reach Triund by evening and check in at the camp.','Dinner and the night in tents at the camp.'] },
      { t:'Down from Triund, on to Bir', go:['Triund','McLeodganj','HPCA Stadium','Palampur tea gardens','Baijnath Temple','Bir'], meals:'Breakfast & dinner', stay:'Homestay in Bir',
        do:['Breakfast at the camp, trek back down to McLeodganj and collect your bags from the hotel.','Drive to Bir, stopping at the HPCA cricket stadium in Dharamshala, the tea gardens of Palampur and the old Baijnath Temple.','Reach Bir in the evening and check in at the homestay.','A bonfire with light music, then dinner and the night in Bir.'] },
      { t:'Bir Billing, then the road back', go:['Billing','Bir','overnight to Delhi'], meals:'Breakfast', stay:'On the road',
        do:['An early breakfast.','Paragliding from the take-off site at Billing down to Bir, a flight of about 15 to 30 minutes (optional, own cost, weather permitting).','Free time in Bir for its cafés and the Tibetan colony.','Leave in the evening for the overnight drive to Delhi.'] },
      { t:'Back in Delhi', go:['Delhi'], meals:'Not included', stay:'The trip ends',
        do:['Reach Delhi in the morning, depending on traffic. The trip ends here.'] }
    ],
    pack:['Trekking shoes with good grip','A warm jacket and a fleece for the night at Triund','Rain jacket or poncho','Comfortable trek pants (not jeans)','Small backpack for the trek','Torch or headlamp','Water bottle','Cap, sunglasses and sunscreen','Power bank and charger','Your medicines','Original government photo ID'],
    good:['Day 3 is a trek, mostly a steady uphill walk. Go at your own pace and carry water and snacks.','Big bags stay at the hotel in McLeodganj during the trek, so carry only a small backpack up to Triund.','The night at Triund is in tents with basic facilities, and it gets cold after dark.','Paragliding at Bir Billing is optional, paid at the site, and runs only when the weather allows.','Local sightseeing may be in non-AC vehicles. Early check-in depends on availability, and triple and quad rooms get an extra mattress.','No alcohol or smoking during the journey.'] },
  { id:'jibhi', name:'Jibhi, Tirthan & Kasol', where:'Kullu, Himachal Pradesh', kind:'Mountains', start:'Delhi', trails:['open'], price:null, dates:[], img:'img/p018.jpg', alt:'A tent and chai in a mountain meadow' },
  { id:'udaipur', name:'Udaipur & Mount Abu', where:'Mewar and the Aravallis, Rajasthan', kind:'Cities', days:'5 days', start:'Delhi', trails:['open'], price:null, dates:[], img:'img/trips/udaipur-01.jpg', fb:'scene:city', alt:'The City Palace above Lake Pichola in Udaipur',
    /* added 15 Dec 2026 at the founder's request, route modelled on bykojourneys.com/trips/udaipur-mt-abu (our words; no price,
       dates or photos copied). Delhi to Delhi: two overnight drives and 2 hotel nights in Udaipur, Mount Abu as a day trip.
       Inclusions follow that listing: the founder to confirm them with the price.
       Photos img/trips/udaipur-01..08: free under the Unsplash License, chosen by the founder 15 Dec 2026. By Aditya Parikh,
       Sagar Agrawal, Romi Kalathiya, Vikram Chouhan, Shail Sharma, Gurth Bramall, Jay Soni and Mufaddal Photowala (in file order). */
    about:'Palaces and ghats on Lake Pichola, a day up in the Aravalli hills for Nakki Lake and the marble Dilwara temples, then Udaipur’s viewpoints, gardens and lakeside food.',
    plan:['Meet in Delhi, overnight drive to Udaipur','Udaipur: City Palace, Lake Pichola, Jagdish Temple and Gangaur Ghat','Day trip to Mount Abu: Nakki Lake, the Dilwara temples and Mall Road','Bahubali Hills, Saheliyon Ki Bari and Fateh Sagar Lake, overnight drive to Delhi','Reach Delhi in the morning, where the trip ends'],
    incl:['AC vehicle from Delhi and back, with all sightseeing','2 hotel nights in Udaipur','4 meals: 2 breakfasts and 2 dinners','A trip coordinator throughout'],
    excl:['Lunches, snacks, drinks and the dinner halts on the road','Entry tickets at palaces, temples and gardens','The evening show at Bagore Ki Haveli','Personal expenses and tips','Travel insurance'],
    nights:'4 nights', tags:['Lake Pichola','City Palace','Dilwara temples','Nakki Lake'],
    gallery:[['img/trips/udaipur-01.jpg','The City Palace across Lake Pichola'],['img/trips/udaipur-02.jpg','The City Palace lit up at night'],['img/trips/udaipur-03.jpg','Nakki Lake in Mount Abu'],['img/trips/udaipur-04.jpg','A boat on Lake Pichola, seen from Gangaur Ghat'],['img/trips/udaipur-05.jpg','Fateh Sagar Lake with the Aravalli hills behind']],
    facts:[['peak','Highest point','~1,220 m','at Mount Abu, in the Aravalli hills'],['bed','Stays','2 hotel nights','both in Udaipur'],['meal','Meals','4 meals','2 breakfasts and 2 dinners']],
    itin:[
      { t:'Delhi, then the night drive', go:['Delhi','overnight to Udaipur'], meals:'Not included', stay:'On the road',
        do:['Meet the group at the pickup point in Delhi, shared before the trip.','A short briefing with your trip coordinator on the plan and the group.','Start the overnight drive to Udaipur in an AC vehicle, with a dinner halt on the way (own cost).'] },
      { t:'Udaipur and Lake Pichola', go:['City Palace','Lake Pichola','Jagdish Temple','Gangaur Ghat'], meals:'Dinner', stay:'Hotel in Udaipur', img:'img/trips/udaipur-06.jpg', cap:'Jagdish Temple',
        do:['Reach Udaipur, check in and freshen up.','The City Palace and its views over Lake Pichola.','Jagdish Temple, then time on the steps of Gangaur Ghat by the water.','In the evening, the folk dance show at Bagore Ki Haveli (optional, own cost) or a walk through the local market.','Dinner and the night in Udaipur.'] },
      { t:'A day in Mount Abu', go:['Nakki Lake','Dilwara temples','Mall Road'], meals:'Breakfast & dinner', stay:'Hotel in Udaipur', img:'img/trips/udaipur-07.jpg', cap:'The Aravalli hills at Mount Abu',
        do:['An early breakfast, then the drive into the Aravalli hills to Mount Abu.','Nakki Lake, ringed by hills.','The Dilwara Jain temples and their carved white marble.','Time on Mount Abu’s Mall Road for shops and snacks.','Back to Udaipur for dinner and the night.'] },
      { t:'Udaipur’s viewpoints, then the road back', go:['Bahubali Hills','Saheliyon Ki Bari','Fateh Sagar Lake','overnight to Delhi'], meals:'Breakfast', stay:'On the road', img:'img/trips/udaipur-08.jpg', cap:'Fateh Sagar Lake',
        do:['Breakfast and check out.','Bahubali Hills, for the wide view over Badi Lake.','Saheliyon Ki Bari, the old garden of fountains and marble pavilions.','Fateh Sagar Lake and its lakeside stalls for local food.','Leave for Delhi in the evening, with a dinner halt on the way (own cost).'] },
      { t:'Back in Delhi', go:['Delhi'], meals:'Not included', stay:'The trip ends',
        do:['Reach Delhi in the morning, depending on traffic. The trip ends here.'] }
    ],
    pack:['Light cotton clothes for the day','A light jacket or sweater for Mount Abu','Clothes that cover shoulders and knees for the temples','Comfortable walking shoes','Cap or sun hat','Sunglasses and sunscreen','Small day bag','Water bottle','Power bank and charger','Your medicines','Original government photo ID'],
    good:['Both hotel nights are in Udaipur. Mount Abu is a day trip from there, so Day 3 is a long day on the road: carry snacks and water.','The Dilwara temples have rules for visitors, and photography inside is restricted.','Palaces, temples and gardens charge entry tickets, paid on the spot.','Triple and quad rooms may get an extra mattress. Early check-in depends on availability.','No alcohol or smoking during the journey.'] },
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
