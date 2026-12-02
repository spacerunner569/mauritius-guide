// Mauritius Guide — content. Prices are approximate (checked Dec 2026) and change often.
// Rates used by the app's converter: 1 USD = 46 MUR, 1 EUR = 50 MUR.

const PLACES = [
  // ───────── TOURISTY / MUST-SEE ─────────
  { id:'lemorne', name:'Le Morne Brabant', type:'popular', region:'South-West', cat:'Hike · Beach · UNESCO',
    q:'Le Morne Brabant, Mauritius',
    short:'Iconic basalt mountain and UNESCO World Heritage Site above a turquoise lagoon.',
    info:'Le Morne is the postcard image of Mauritius. Runaway enslaved people (maroons) once sheltered on its cliffs, which is why it is a UNESCO site — visit the Slave Route Monument at its foot. The hike to the cross (about 500 m up) takes 2–3 hours round trip; the first half is easy, the last part is a steep scramble. Start by 7 am to beat the heat. The public beach at Le Morne is one of the island\'s best for swimming and is a world-class kitesurf spot. The famous "underwater waterfall" illusion is only visible from a seaplane or helicopter tour (expensive, ~€300+ pp).',
    tips:['Free entry; register at the trailhead gate (closes early afternoon)','Wear proper shoes — the upper section is rocky','Carry 2 L water, no shops on the trail'], time:'Half day', cost:'Free' },
  { id:'chamarel', name:'Seven Coloured Earth Geopark', type:'popular', region:'South-West', cat:'Nature · Viewpoint',
    q:'Seven Coloured Earth Geopark, Chamarel, Mauritius',
    short:'Rolling dunes of red, purple, brown and ochre volcanic soil plus giant tortoises.',
    info:'Formed from weathered volcanic rock, the dunes keep their stripes even after rain. The same ticket includes the Chamarel Waterfall viewpoint (the island\'s tallest single-drop fall, ~100 m), a giant Aldabra tortoise enclosure, and short trails. The drive up through Chamarel village with sugar-cane fields is lovely. Combine with Black River Gorges viewpoint and Le Morne in one day.',
    tips:['Entry ~Rs 450–500 adult','Open ~8:30 am–5 pm','Go early morning for soft light and fewer buses'], time:'1.5–2 h', cost:'~Rs 500' },
  { id:'chamarelfalls', name:'Chamarel Waterfall', type:'popular', region:'South-West', cat:'Waterfall',
    q:'Chamarel Waterfall, Mauritius',
    short:'100 m single-drop waterfall in deep green forest; included with the Geopark ticket.',
    info:'Viewed from a platform inside the Geopark. Adventurous travellers can book a guided abseil/canyoning trip down the falls with local outfitters (~€90+). The viewing platform takes 10 minutes from the car park.',
    tips:['Included in Geopark ticket','Best after a few rainy days'], time:'30 min', cost:'Included' },
  { id:'gorges', name:'Black River Gorges Viewpoint', type:'popular', region:'South-West', cat:'National Park · Hike',
    q:'Black River Gorges Viewpoint, Mauritius',
    short:'Sweeping view over the island\'s largest national park and native forest.',
    info:'Black River Gorges National Park protects most of the remaining native forest. The roadside viewpoint looks down a huge forested gorge to the west coast and is a good place to spot the rare pink pigeon, Mauritius kestrel and echo parakeet. Hikes: Macchabée trail (moderate, 4–6 h), Black River Peak (highest point, 828 m, ~3 h return from Pétrin). Visitor centre at Pétrin has trail maps.',
    tips:['Free','Monkeys around — keep food in the car','Can be misty and cool; bring a layer'], time:'30 min – full day', cost:'Free' },
  { id:'alexandra', name:'Alexandra Falls', type:'popular', region:'South-West', cat:'Waterfall · Viewpoint',
    q:'Alexandra Falls Viewpoint, Mauritius',
    short:'Easy-access viewpoint over a waterfall and the south coast.',
    info:'A short paved path from the car park leads to a platform overlooking the falls and the forest rolling down to the south coast. Quick stop on the road between Grand Bassin and Chamarel.',
    tips:['Free','10 min walk'], time:'20 min', cost:'Free' },
  { id:'grandbassin', name:'Grand Bassin (Ganga Talao)', type:'popular', region:'Central Plateau', cat:'Temple · Sacred Lake',
    q:'Ganga Talao, Grand Bassin, Mauritius',
    short:'Sacred Hindu crater lake with temples and the 33 m Mangal Mahadev Shiva statue.',
    info:'Ganga Talao is the most sacred Hindu site in Mauritius; during Maha Shivaratri (Feb/Mar) hundreds of thousands of pilgrims walk here. Temples line the lake shore, and at the entrance stands the giant bronze Mangal Mahadev (Shiva) statue, with a Durga Maa statue alongside. Small stalls sell vegetarian snacks. A peaceful, very spiritual place.',
    tips:['Free','Remove shoes in temples; dress modestly','Monkeys will grab bags of food'], time:'1 h', cost:'Free' },
  { id:'troucerfs', name:'Trou aux Cerfs Crater', type:'popular', region:'Central Plateau', cat:'Volcano · Viewpoint',
    q:'Trou aux Cerfs, Curepipe, Mauritius',
    short:'Dormant volcanic crater in Curepipe with a 1 km rim walk and 360° views.',
    info:'You can drive almost to the rim. A paved loop path circles the crater (~20 min) with views over the central plateau, the Rempart and Trois Mamelles peaks and, on clear days, Réunion island. Curepipe is the coolest, rainiest town — combine with a stop for street food in town.',
    tips:['Free','Best early before clouds roll in'], time:'45 min', cost:'Free' },
  { id:'pamplemousses', name:'SSR Botanical Garden, Pamplemousses', type:'popular', region:'North', cat:'Garden',
    q:'Sir Seewoosagur Ramgoolam Botanical Garden, Pamplemousses',
    short:'One of the oldest botanical gardens in the southern hemisphere; giant water lilies.',
    info:'Famous for the Victoria amazonica giant water-lily pond, talipot palms (flower once in 40–60 years), spice trees, giant tortoises and deer. Paths are shaded. Official guides at the gate charge a fixed fee and are worth it for the plant stories. Across the road, L\'Aventure du Sucre museum explains the sugar history of the island.',
    tips:['Entry ~Rs 300 for foreign visitors','Open 8:30 am–5:30 pm','Hire an official guide (badge), not touts'], time:'2 h', cost:'~Rs 300' },
  { id:'portlouis', name:'Port Louis Central Market', type:'popular', region:'Port Louis', cat:'Market · Street Food',
    q:'Port Louis Central Market, Mauritius',
    short:'Bustling Victorian market for fruit, spices, crafts and the best dholl puri.',
    info:'The heart of the capital: fruit and veg on the ground floor, spices, teas, vanilla and souvenirs upstairs. Try dholl puri, alouda (sweet basil-seed milk drink) and fresh fruit with chilli-salt. Combine with Aapravasi Ghat, the Caudan Waterfront, Chinatown and the Citadel in a half day.',
    tips:['Mon–Sat ~6 am–5:30 pm, Sun morning only','Bargain gently upstairs','Metro Express or bus from Curepipe/Rose Hill avoids parking hassle'], time:'1–2 h', cost:'Free' },
  { id:'aapravasi', name:'Aapravasi Ghat', type:'popular', region:'Port Louis', cat:'History · UNESCO',
    q:'Aapravasi Ghat, Port Louis',
    short:'UNESCO site where ~450,000 indentured labourers, mostly from India, first landed.',
    info:'Between 1849 and 1923 this immigration depot received indentured workers who replaced enslaved labour on sugar estates — ancestors of most Mauritians today. The Beekrumsing Ramlallah Interpretation Centre next door is free and very well done, with records you can search for family history.',
    tips:['Free','Closed Sundays and public holidays'], time:'1 h', cost:'Free' },
  { id:'caudan', name:'Caudan Waterfront', type:'popular', region:'Port Louis', cat:'Shopping · Harbour',
    q:'Le Caudan Waterfront, Port Louis',
    short:'Harbourside promenade with shops, umbrella alley, cinema and cafés.',
    info:'A tidy, air-conditioned shopping and dining area on the harbour, good for an evening walk. The craft market sells locally made souvenirs. The Blue Penny Museum here holds the famous 1847 Mauritius "Post Office" stamps.',
    tips:['Paid parking available','Blue Penny Museum ~Rs 300'], time:'1–2 h', cost:'Free' },
  { id:'citadel', name:'Citadel (Fort Adelaide)', type:'popular', region:'Port Louis', cat:'Fort · Viewpoint',
    q:'Fort Adelaide, Port Louis',
    short:'1830s British fort on a hill with the best view over Port Louis and the racecourse.',
    info:'A short drive or a steep 15-minute walk up from the city. Views over the harbour, the Champ de Mars racecourse (oldest in the southern hemisphere) and the mountains ringing the city.',
    tips:['Free','Go late afternoon'], time:'30 min', cost:'Free' },
  { id:'ileauxcerfs', name:'Île aux Cerfs', type:'popular', region:'East', cat:'Island · Beach',
    q:'Ile aux Cerfs, Mauritius',
    short:'White-sand island in a vast turquoise lagoon off the east coast.',
    info:'Reached by boat from Trou d\'Eau Douce (10–15 min). Very popular — walk away from the landing jetty along the shore to find empty beaches. Catamaran day trips (~Rs 2,500–3,500 incl. BBQ lunch; ask for vegetarian) also stop at the Grand River South East waterfall. Parasailing, glass-bottom boats and a golf course are available.',
    tips:['Shared shuttle boat ~Rs 400–600 return from Trou d\'Eau Douce public jetty','Bring snacks — island food is pricey','Weekdays are calmer'], time:'Half–full day', cost:'Rs 500–3,500' },
  { id:'gsefalls', name:'Grand River South East Waterfall', type:'popular', region:'East', cat:'Waterfall · Boat',
    q:'Grand River South East Waterfall, Mauritius',
    short:'Waterfall at the mouth of the island\'s longest river, reached by boat.',
    info:'Usually visited on Île aux Cerfs speedboat/catamaran trips. Boats nose into the gorge so you can see the falls up close.',
    tips:['Included in most east-coast catamaran trips'], time:'30 min', cost:'Part of tour' },
  { id:'grandbaie', name:'Grand Baie', type:'popular', region:'North', cat:'Town · Beach · Nightlife',
    q:'Grand Baie, Mauritius',
    short:'Lively northern resort town with shops, restaurants and boat trips.',
    info:'The most developed tourist town, with supermarkets (Super U), the Sunset Boulevard shopping strip, bars and many Indian restaurants. Departure point for catamaran trips to the northern islets (Gabriel, Flat Island, Coin de Mire). Nearby La Cuvette is a small, calm public beach.',
    tips:['Good base if you want restaurants and buses','Bazaar sells cheap sarongs and souvenirs'], time:'Base', cost:'—' },
  { id:'pereybere', name:'Pereybère Beach', type:'popular', region:'North', cat:'Beach · Snorkel',
    q:'Pereybere Beach, Mauritius',
    short:'Small, calm public beach with clear water and good snorkelling at the edges.',
    info:'A favourite with locals and visitors. Clear, sheltered water, fish around the rocks on both ends, street-food vans and cafés across the road. Busy on weekends.',
    tips:['Bring snorkel gear','Weekday mornings are quietest'], time:'Half day', cost:'Free' },
  { id:'capmal', name:'Cap Malheureux (Red-Roof Church)', type:'popular', region:'North', cat:'Church · Viewpoint',
    q:'Notre-Dame Auxiliatrice Cap Malheureux',
    short:'Photogenic red-roofed chapel facing Coin de Mire island.',
    info:'Notre-Dame Auxiliatrice chapel sits right on the shore at the northern tip with Coin de Mire (Gunner\'s Quoin) island behind. Great at sunset. Be respectful if a service is on.',
    tips:['Free','Sunset is best'], time:'20 min', cost:'Free' },
  { id:'bellemare', name:'Belle Mare Beach', type:'popular', region:'East', cat:'Beach',
    q:'Belle Mare Public Beach, Mauritius',
    short:'Long white-sand public beach with casuarina shade and calm lagoon.',
    info:'One of the longest and most beautiful public beaches; morning light is best on the east coast. Food vans in the car park. Combine with Poste Lafayette and Roches Noires further north.',
    tips:['East coast is windier in winter (Jun–Aug)'], time:'Half day', cost:'Free' },
  { id:'flicenflac', name:'Flic en Flac Beach', type:'popular', region:'West', cat:'Beach · Sunset',
    q:'Flic en Flac Public Beach, Mauritius',
    short:'Long west-coast beach, famous sunsets, lively with locals on weekends.',
    info:'Calm and sunny for much of the year (the west is the driest coast). Lots of budget apartments, supermarkets and food vans. Divers head out to the Cathedral cave and wrecks offshore.',
    tips:['Weekends are busy with picnicking families','Watch for sea urchins near rocks'], time:'Half day', cost:'Free' },
  { id:'casela', name:'Casela Nature Parks', type:'popular', region:'West', cat:'Wildlife · Adventure',
    q:'Casela Nature Parks, Mauritius',
    short:'Safari park with giraffes, zebras and zip-lines in the hills above Flic en Flac.',
    info:'Good for families: safari drives, a petting area, giant tortoises, quad and zip-line add-ons. Some animal-interaction activities (walking with big cats) are controversial — consider skipping those.',
    tips:['Entry ~Rs 1,100–1,500 for adults, activities extra'], time:'Half day', cost:'~Rs 1,300+' },
  { id:'blueday', name:'Blue Bay Marine Park', type:'popular', region:'South-East', cat:'Snorkel · Beach',
    q:'Blue Bay Marine Park, Mauritius',
    short:'Protected marine park with the best easy snorkelling on the island.',
    info:'Shallow coral gardens a short boat ride from Blue Bay public beach. Glass-bottom boat + snorkel trips (~Rs 600–1,000 pp, 1–2 h) leave from the beach — agree on time and price before boarding. The beach itself is lovely and shallow.',
    tips:['Don\'t stand on coral; use reef-safe sunscreen','Mornings have best visibility'], time:'Half day', cost:'Rs 600–1,000' },
  { id:'aigrettes', name:'Île aux Aigrettes', type:'popular', region:'South-East', cat:'Nature Reserve',
    q:'Ile aux Aigrettes, Mauritius',
    short:'Tiny island nature reserve restored to how Mauritius looked before humans.',
    info:'Run by the Mauritian Wildlife Foundation. Guided tours only (about 1.5 h) — you\'ll see giant tortoises, pink pigeons, olive white-eyes and ebony forest. Booking ahead recommended. A meaningful visit that funds conservation.',
    tips:['Book via Mauritian Wildlife Foundation','~Rs 1,000–1,600 adult','Leaves from Pointe Jérôme near Mahébourg'], time:'2 h', cost:'~Rs 1,300' },
  { id:'triolet', name:'Maheswarnath Mandir, Triolet', type:'popular', region:'North', cat:'Temple',
    q:'Maheswarnath Mandir Triolet, Mauritius',
    short:'The largest Hindu temple complex in Mauritius, built in 1888.',
    info:'A colourful complex of shrines to Shiva, Vishnu, Krishna, Ganesh, Murugan and more in the village of Triolet. Visitors are welcome outside prayer times.',
    tips:['Free; remove shoes; modest clothing'], time:'45 min', cost:'Free' },
  { id:'vallee', name:'La Vallée des Couleurs', type:'popular', region:'South', cat:'Nature Park · Adventure',
    q:'La Vallee des Couleurs Nature Park, Mauritius',
    short:'Another coloured-earth site plus long zip-lines, waterfalls and a Nepalese bridge.',
    info:'Less crowded than Chamarel. Has a 23-colour earth area, several waterfalls, a long suspension bridge and one of the longest zip-lines in the Indian Ocean.',
    tips:['Entry ~Rs 500, zip-line extra'], time:'2–3 h', cost:'~Rs 500+' },
  { id:'pouce', name:'Le Pouce Mountain', type:'popular', region:'Central Plateau', cat:'Hike',
    q:'Le Pouce Mountain, Mauritius',
    short:'Thumb-shaped peak with a short hike and a view over Port Louis.',
    info:'Third-highest peak (812 m). From the Saint Pierre side it is a 1.5–2 h return hike on a clear path; the last few metres are a short scramble. Panoramic view of Port Louis and the north.',
    tips:['Free','Start early, carry water'], time:'2–3 h', cost:'Free' },
  { id:'lionmtn', name:'Lion Mountain', type:'popular', region:'South-East', cat:'Hike',
    q:'Lion Mountain, Vieux Grand Port, Mauritius',
    short:'Ridge hike with spectacular views over Mahébourg lagoon.',
    info:'Moderate to hard hike (~3–4 h return) starting near Vieux Grand Port. A steep section near the top; not for wet days. Breathtaking lagoon views.',
    tips:['Not after rain — slippery','Go with a friend'], time:'3–4 h', cost:'Free' },
  { id:'cratercasela', name:'Ile aux Bénitiers & Crystal Rock', type:'popular', region:'South-West', cat:'Island · Boat',
    q:'Ile aux Benitiers, Mauritius',
    short:'Lagoon island and the famous Crystal Rock formation, reached by boat.',
    info:'Typical half-day boat trips from La Gaulette or Le Morne include dolphin-watching in Tamarin Bay (morning), snorkelling, Crystal Rock and lunch on Île aux Bénitiers. On dolphin trips ask the operator to follow the official code (no chasing, limited boats).',
    tips:['Trips ~Rs 1,500–2,500 with lunch','Dolphins are best 7–9 am'], time:'Half day', cost:'~Rs 2,000' },

  // ───────── HIDDEN GEMS / NON-TOURISTY ─────────
  { id:'grisgris', name:'Gris Gris', type:'hidden', region:'South', cat:'Cliffs · Wild Coast',
    q:'Gris Gris Beach, Souillac, Mauritius',
    short:'Wild cliffs where there is no reef, so the full Indian Ocean crashes ashore.',
    info:'Totally different from the lagoon beaches: dramatic waves, black rocks and green cliff-top lawns. A path from the car park leads along the cliffs; steps lead down to the beach. Next to it, La Roche Qui Pleure (the "crying rock") is a rock that looks like a face weeping sea water.',
    tips:['DO NOT swim — dangerous currents','Free'], time:'1 h', cost:'Free' },
  { id:'rochester', name:'Rochester Falls', type:'hidden', region:'South', cat:'Waterfall',
    q:'Rochester Falls, Souillac, Mauritius',
    short:'Small waterfall pouring over unusual rectangular basalt columns.',
    info:'Reached by a bumpy track through sugar cane near Souillac. Local boys sometimes jump from the top for tips. Peaceful and photogenic.',
    tips:['Free; small tip if someone guides you or watches the car','Rough track — drive slowly'], time:'45 min', cost:'Free' },
  { id:'pontnaturel', name:'Pont Naturel', type:'hidden', region:'South', cat:'Rock Formation',
    q:'Pont Naturel, Mauritius',
    short:'A natural rock bridge carved by the ocean on the remote south coast.',
    info:'A short walk across fields near Le Bouchon/Rivière des Créoles. Waves surge under an arch of black basalt. Very few visitors.',
    tips:['Stay back from the edge in big swell','Hard to find — follow the Maps pin and walk the last part'], time:'45 min', cost:'Free' },
  { id:'souffleur', name:'Le Souffleur Blowhole', type:'hidden', region:'South', cat:'Coastal Walk',
    q:'Le Souffleur, L\'Escalier, Mauritius',
    short:'Blowhole and wild coastal walk near L\'Escalier, through sugar-cane estate land.',
    info:'The blowhole is less dramatic than it once was, but the rugged coast walk, rock arches and silence make it worthwhile. Access may require passing an estate gate — be polite and follow staff instructions.',
    tips:['Wear closed shoes','Not suitable in heavy rain'], time:'1–2 h', cost:'Free' },
  { id:'ambre', name:'Île d\'Ambre (kayak)', type:'hidden', region:'North-East', cat:'Kayak · Mangroves',
    q:'Ile d\'Ambre, Mauritius',
    short:'Kayak through mangroves to an uninhabited island nature reserve.',
    info:'Local operators rent kayaks from Pointe des Lascars / Roches Noires area; paddle through mangrove channels and around the island. Quiet, natural, and good for bird watching.',
    tips:['Guided kayak ~Rs 1,500–2,500','Go at high tide'], time:'Half day', cost:'~Rs 2,000' },
  { id:'esny', name:'Pointe d\'Esny Beach', type:'hidden', region:'South-East', cat:'Beach · Snorkel',
    q:'Pointe d\'Esny Beach, Mauritius',
    short:'Quiet white-sand beach and lagoon between Blue Bay and Mahébourg.',
    info:'A long, peaceful beach lined with private villas, accessible via public access lanes. Superb clear water; protected wetlands behind it (Ramsar site).',
    tips:['Use the public access paths','Free'], time:'Half day', cost:'Free' },
  { id:'cambuse', name:'La Cambuse Beach', type:'hidden', region:'South-East', cat:'Beach',
    q:'La Cambuse Beach, Mauritius',
    short:'Wild, empty beach near the airport — perfect first or last stop.',
    info:'10 minutes from the airport, with casuarina trees and few people. Currents can be strong in places — swim only in calm, shallow areas.',
    tips:['Great for a last swim before a flight'], time:'1–2 h', cost:'Free' },
  { id:'lafayette', name:'Poste Lafayette Beach', type:'hidden', region:'East', cat:'Beach',
    q:'Poste Lafayette Public Beach, Mauritius',
    short:'Breezy, uncrowded east-coast beach with a local feel.',
    info:'Popular with Mauritian families on Sundays, quiet the rest of the week. Rock pools and shallow lagoon. Nearby Roches Noires has lava-rock coastline and caves.',
    tips:['Windy in winter — good for kitesurfing watching'], time:'2 h', cost:'Free' },
  { id:'7cascades', name:'Tamarind Falls (7 Cascades)', type:'hidden', region:'Central / West', cat:'Hike · Waterfalls',
    q:'Tamarind Falls, Henrietta, Mauritius',
    short:'Seven tiered waterfalls with natural pools in a hidden valley.',
    info:'Upper viewpoints are an easy walk from Henrietta village. Reaching the lower falls and pools involves steep, slippery paths and sometimes abseiling — hire a local guide (many operators run canyoning trips).',
    tips:['Go with a guide beyond the top viewpoints','Not after heavy rain'], time:'Half day', cost:'Free / guide ~Rs 2,000+' },
  { id:'eaubleue', name:'Eau Bleue Waterfall', type:'hidden', region:'Central Plateau', cat:'Waterfall · Swim',
    q:'Eau Bleue Waterfall, Mauritius',
    short:'Small waterfall with a startlingly blue pool, reached by a short path.',
    info:'A local swimming spot near Cluny. The path down is short but slippery. The water is clear and cold. Best on a sunny day.',
    tips:['Wear grippy sandals','Pack out all rubbish'], time:'1–2 h', cost:'Free' },
  { id:'bassinblanc', name:'Bassin Blanc', type:'hidden', region:'South', cat:'Crater Lake',
    q:'Bassin Blanc, Mauritius',
    short:'Quiet crater lake ringed by forest, a key bird-watching spot.',
    info:'Less visited than Grand Bassin; endemic birds like the Mauritius kestrel and pink pigeon are sometimes seen. Very peaceful.',
    tips:['Free'], time:'45 min', cost:'Free' },
  { id:'macchabee', name:'Macchabée Forest Trail', type:'hidden', region:'South-West', cat:'Hike · Native Forest',
    q:'Macchabee Viewpoint, Black River Gorges',
    short:'Ridge trail through the best remaining native rainforest.',
    info:'From the Pétrin information centre, a mostly flat trail leads to the Macchabée viewpoint (about 2 h one way). Ebony, endemic palms and bird calls. Can be muddy.',
    tips:['Start at Pétrin visitor centre','Bring rain jacket'], time:'4–5 h', cost:'Free' },
  { id:'mahebourgmkt', name:'Mahébourg Monday Market', type:'hidden', region:'South-East', cat:'Market · Local Life',
    q:'Mahebourg Market, Mauritius',
    short:'Weekly local market selling everything from veg to fabrics — great for gateaux piments.',
    info:'Mahébourg is a sleepy historic town on a gorgeous bay. On Mondays the market spills into the streets. Also visit the free National History Museum (Mahébourg) and walk the waterfront promenade.',
    tips:['Monday mornings','Try dholl puri, gateaux piments and fresh coconut'], time:'1–2 h', cost:'Free' },
  { id:'maconde', name:'Maconde Viewpoint, Baie du Cap', type:'hidden', region:'South', cat:'Viewpoint · Coastal Drive',
    q:'Maconde Viewpoint, Baie du Cap, Mauritius',
    short:'Rocky outcrop on the stunning south-coast road between Le Morne and Souillac.',
    info:'The coastal road from Le Morne via Baie du Cap and Bel Ombre to Souillac is the most scenic drive on the island. Stop at Maconde, a rocky lookout with a small shrine above the waves.',
    tips:['Free','Pair with Gris Gris and Rochester Falls'], time:'15 min', cost:'Free' },
  { id:'signal', name:'Signal Mountain', type:'hidden', region:'Port Louis', cat:'Hike · Viewpoint',
    q:'Signal Mountain, Port Louis',
    short:'Short paved climb above Port Louis, popular with local joggers.',
    info:'A paved road (closed to cars) leads up for city and harbour views. Good sunrise or sunset walk if you stay in the capital.',
    tips:['Go with others at dusk'], time:'1.5 h', cost:'Free' },
  { id:'ferney', name:'Vallée de Ferney', type:'hidden', region:'South-East', cat:'Nature Reserve',
    q:'Vallee de Ferney, Mauritius',
    short:'Conservation valley with endemic forest and guided nature walks.',
    info:'A protected valley where you can see restored native forest and, with luck, the Mauritius kestrel at its feeding demonstration. Guided walks are calm and educational.',
    tips:['Check opening hours/booking ahead'], time:'2 h', cost:'~Rs 600–1,000' },
  { id:'mareauxvacoas', name:'Mare aux Vacoas', type:'hidden', region:'Central Plateau', cat:'Reservoir · Viewpoint',
    q:'Mare aux Vacoas, Mauritius',
    short:'The island\'s largest reservoir — misty, quiet and surrounded by forest.',
    info:'A scenic stop on the way to Grand Bassin. Walk across the dam wall for mountain views.',
    tips:['Free'], time:'20 min', cost:'Free' },
  { id:'belombre', name:'Bel Ombre & the South Coast', type:'hidden', region:'South', cat:'Beach · Drive',
    q:'Bel Ombre Public Beach, Mauritius',
    short:'Uncrowded southern beaches and old sugar estate scenery.',
    info:'Bel Ombre has a lovely public beach and the Heritage Nature Reserve (quad and 4x4 tours, Frederica reserve). The south coast feels rural and authentic.',
    tips:['Fewer shops — bring water and snacks'], time:'Half day', cost:'Free' },
  { id:'rodrigues', name:'Rodrigues Island (side trip)', type:'hidden', region:'Outer Island', cat:'Island · Slow Travel',
    q:'Rodrigues Island',
    short:'Mauritius\'s sleepy sister island: 1.5 h flight, hiking, lagoon, no crowds.',
    info:'If you have 3–4 extra days, Air Mauritius flies daily to Rodrigues. Hike the coastal trail from Graviers to Saint François, visit François Leguat Giant Tortoise reserve, and Trou d\'Argent beach. Cheap family-run guesthouses with home cooking.',
    tips:['Book flights early','Many guesthouses include a home-cooked Creole dinner'], time:'3+ days', cost:'Flight ~Rs 10,000–15,000 return' }
];

const DISHES = [
  ['Dholl puri','Soft split-pea flatbread rolled with bean curry, rougaille and chutney. The national street food — Rs 25–40.'],
  ['Rougaille','Tomato, onion, garlic, thyme and chilli sauce — with sausage (rougaille saucisse), salted fish or prawns.'],
  ['Vindaye ourite','Octopus (or fish) pickled with mustard seed, turmeric and garlic. A Mauritian classic.'],
  ['Cari poisson / cari ourite','Fish or octopus curry with rice — order it at any beach shack.'],
  ['Briani','Mauritian biryani with chicken, beef or fish and potatoes — big at weddings and takeaways.'],
  ['Mine frit & bol renversé','Chinese-Mauritian fried noodles, and the "upside-down bowl" of rice, stir-fry and fried egg.'],
  ['Boulettes','Chinese-style dumplings (fish, chicken, chayote) in broth — try them in Port Louis Chinatown.'],
  ['Gateaux piments','Crispy chilli split-pea fritters, often stuffed into a baguette. Rs 2–5 each.'],
  ['Salade de palmiste','Heart-of-palm salad — the "millionaire\'s salad", served at fancier restaurants.'],
  ['Phoenix beer & local rum','Phoenix is the national lager. Taste rum at Rhumerie de Chamarel or Château de Labourdonnais.'],
  ['Alouda','Sweet cold milk drink with basil seeds and agar — try it at Port Louis market.'],
  ['Napolitaines','Pink-iced shortbread sandwich biscuits — classic Mauritian sweet.']
];

const STAYS = [
  { name:'Mahébourg / Blue Bay', kind:'Area', price:'Rs 1,500–3,500 / night', q:'Mahebourg, Mauritius',
    info:'Cheapest base on the island; 15 min from the airport, near Blue Bay Marine Park, Île aux Aigrettes and Lion Mountain. Authentic local town feel.' },
  { name:'Casa Blue Print Mahébourg', kind:'Guesthouse', price:'from ~US$35 / night', q:'Casa Blue Print, Mahebourg',
    info:'Budget guesthouse listed on Booking.com with pool, Wi-Fi and free parking.' },
  { name:'Flic en Flac', kind:'Area', price:'Rs 2,000–4,500 / night', q:'Flic en Flac, Mauritius',
    info:'Sunny west coast, sunset beach, many self-catering apartments and supermarkets. Close to Casela, Tamarin and the south-west sights.' },
  { name:'Residence Les Manguiers', kind:'Apartment', price:'from ~US$47 / night', q:'Residence Les Manguiers, Flic en Flac',
    info:'Fully equipped apartments in Flic en Flac — kitchen makes self-catering easy.' },
  { name:'Seastar Hotel', kind:'Budget hotel', price:'from ~US$65 / night', q:'Seastar Hotel, Flic en Flac',
    info:'Simple hotel in Flic en Flac close to the beach.' },
  { name:'Grand Baie / Pereybère', kind:'Area', price:'Rs 2,000–5,000 / night', q:'Pereybere, Mauritius',
    info:'Best for restaurants (huge choice), nightlife, buses and boat trips to the northern islands.' },
  { name:'Le Bamboo', kind:'Guesthouse', price:'from ~US$43 / night', q:'Le Bamboo, Grand Baie, Mauritius',
    info:'Well-rated budget guesthouse in Grand Baie.' },
  { name:'Luxor Residence Guest House', kind:'Guesthouse', price:'Budget', q:'Luxor Residence Guest House, Grand Baie',
    info:'Small guesthouse in Grand Baie.' },
  { name:'Trou d\'Eau Douce', kind:'Area', price:'Rs 2,000–4,000 / night', q:'Trou d\'Eau Douce, Mauritius',
    info:'Quiet east-coast fishing village; jumping-off point for Île aux Cerfs; a few family-run guesthouses.' },
  { name:'Le Morne / La Gaulette', kind:'Area', price:'Rs 2,500–6,000 / night', q:'La Gaulette, Mauritius',
    info:'For hikers and kitesurfers. La Gaulette village has budget rooms; close to Chamarel and Black River Gorges.' }
];
const STAY_TIPS = [
  'Search Booking.com / Airbnb with a "kitchen" filter — cooking a few meals (fresh fish from the market!) saves a lot.',
  'Many guesthouses offer half-board — home-cooked Creole dinners are often the best food of the trip.',
  'Book a place with free parking if renting a car.',
  'Dec–Jan and Easter are peak; book 1–2 months ahead.',
  'Pick 2 bases for a week: e.g. 3–4 nights north/west + 3 nights south-east, to cut driving.'
];

const CARS = {
  prices: [
    ['Mini / economy (Celerio, i10, Picanto)','Rs 750–1,750 / day'],
    ['Compact (Swift, Yaris, Vitz)','Rs 1,250–2,250 / day'],
    ['Automatic gearbox','+Rs 250–500 / day'],
    ['SUV / 7-seater','Rs 2,250–4,500 / day'],
    ['Full insurance (zero excess)','+Rs 400–750 / day'],
    ['Security deposit (blocked on card)','Rs 10,000–25,000'],
    ['Petrol (unleaded)','~Rs 60–75 / litre'],
    ['Full tank, small car','~Rs 1,500']
  ],
  companies: [
    { name:'Discover Cars (compare)', kind:'Aggregator', note:'Compares local and international firms; often the cheapest economy rates (from ~Rs 600/day in low season).', url:'https://www.discovercars.com/mauritius' },
    { name:'AKD Car Rental', kind:'Local', note:'Top-rated on Booking.com cars (≈8.9/10).', q:'AKD Car Rental Mauritius' },
    { name:'Soleiro Car Rental', kind:'Local', note:'Highly rated (≈8.8/10 on Booking.com).', q:'Soleiro Car Rental Mauritius' },
    { name:'Mauhire', kind:'Local', note:'Rated "Excellent" 8.8 on Discover Cars.', q:'Mauhire Car Rental Mauritius' },
    { name:'MauriConnect', kind:'Local', note:'Most-booked company on Cheapflights; low prices.', q:'MauriConnect car rental' },
    { name:'1First Car Rental', kind:'Local', note:'Among the cheapest on Kayak.', q:'1First Car Rental Mauritius' },
    { name:'AutoRent Mauritius', kind:'Local', note:'Large fleet; mixed reviews (7.1 on Discover Cars) — read the deposit terms.', q:'AutoRent Mauritius' },
    { name:'SNZ Car Rental', kind:'Local', note:'Small operator with positive Trustpilot reviews.', q:'SNZ Car Rental Mauritius' },
    { name:'Sixt', kind:'International', note:'Airport desk, newer cars, higher prices.', q:'Sixt SSR International Airport Mauritius' },
    { name:'Europcar', kind:'International', note:'Airport desk.', q:'Europcar Mauritius Airport' },
    { name:'Avis / Hertz', kind:'International', note:'Airport desks; reliable but pricier.', q:'Avis Car Rental Mauritius Airport' }
  ],
  tips: [
    'Drive on the LEFT. Many rentals are manual — book automatic early if you need one.',
    'Your home licence (English or French) is generally accepted; an International Driving Permit is cheap insurance against problems.',
    'Minimum age usually 23; credit card deposit Rs 10,000–25,000 blocked.',
    'Local firms deliver the car to the airport or your hotel for free — often 30–40% cheaper than airport desks.',
    'Photograph every scratch at pickup; check the spare tyre and jack.',
    'Speed limits: 110 km/h motorway (M1/M2), 80 rural, 40–60 in towns. Many speed cameras.',
    'Watch for scooters, buses stopping suddenly, and stray dogs. Avoid night driving on rural roads.',
    'Port Louis parking: buy parking coupons at petrol stations / shops and display them.',
    'Alternatives: taxis (agree the fare first; airport → Grand Baie ≈ Rs 2,500–3,000), Yugo ride-hailing app, buses, and Metro Express (Port Louis ⇄ Curepipe, Rs 55, prepaid MECard).'
  ]
};

const SIMS = {
  rec:'Easiest on an iPhone: install an eSIM before you fly (works the moment you land), OR buy the Emtel / my.t tourist eSIM at the airport counter for the best local value.',
  options: [
    { name:'my.t (Mauritius Telecom) Tourist SIM/eSIM', price:'€30 incl. VAT', where:'myt shop in the airport arrivals hall, or any myt shop', note:'Biggest network with 5G. Bring passport + address of stay. Physical SIM or eSIM.', url:'https://www.myt.mu/mobile/tourist-pack' },
    { name:'Emtel Tourist SIM', price:'Rs 1,500', where:'Emtel counter at SSR International Airport, or Emtel showrooms', note:'Excellent coverage; tourist packs include data + local minutes.', url:'https://www.emtel.com' },
    { name:'CHiLi', price:'SIM Rs 900 / eSIM Rs 999', where:'CHiLi shops (e.g. malls)', note:'Cheapest local option; coverage weaker in remote areas.', url:'https://www.chili.mu' },
    { name:'Airalo / Holafly / Saily / Roafly (travel eSIM)', price:'~US$5–25', where:'Buy in the app before you travel', note:'Data only (no local number). Install at home, switch it on when you land. Great backup.', url:'https://www.airalo.com' }
  ],
  pixel:[
    'Mauritius is outside EU "roam like at home" — Irish networks (Vodafone, Three, Eir) charge rest-of-world roaming. Turn off Data Roaming for your Irish line before landing unless you have a travel bundle.',
    'iPhone XS / XR and newer support eSIM, and you can keep your Irish SIM active for bank texts.',
    'Install a travel eSIM: Settings → Mobile Service → Add eSIM → Use QR Code (or install straight from the Airalo/Holafly app).',
    'After landing: Settings → Mobile Service → Mobile Data → choose the Mauritius eSIM, and turn on Data Roaming for that eSIM only if the provider says so.',
    'Your iPhone must be carrier-unlocked to use a local SIM (most Irish phones are).',
    'Download Google Maps offline area "Mauritius" before the trip: Google Maps → profile picture → Offline maps.'
  ]
};

const ESSENTIALS = [
  { t:'Money', i:'💵', items:[
    'Currency: Mauritian rupee (Rs / MUR). You pay in rupees, but this app shows every price in euro first with the rupee price in brackets, so you can match price tags. Use the converter above for exact sums.',
    'ATMs (MCB, SBM, Absa) are everywhere; cards accepted in hotels, malls, supermarkets.',
    'Carry cash for street food, markets, beach vans, boat jetties and parking.',
    'Tipping is not compulsory; 5–10% in restaurants is appreciated.'
  ]},
  { t:'Entry & Visa', i:'🛂', items:[
    'Many nationalities (incl. Ireland, UK, EU, US) get a free visa/permit on arrival for up to 60–90 days — check the official Passport & Immigration Office site for your passport.',
    'Need: passport valid 6+ months, return ticket, accommodation address.',
    'All passengers must complete the Mauritius All-in-One Travel Form before arrival.'
  ]},
  { t:'Weather & When to Go', i:'☀️', items:[
    'Best: May–December (dry, sunny, 22–28 °C). Winter (Jun–Aug) is cooler and windy on the east/south.',
    'December is hot summer (28–32 °C) and busy holiday season.',
    'Cyclone season: January–March — watch alerts (Class 1–4). In Class 3+ stay indoors.',
    'West and north coasts are the sunniest; the central plateau is often rainy.'
  ]},
  { t:'Getting Around', i:'🚌', items:[
    'Rental car = most freedom (see Car tab).',
    'Buses: cheap (Rs 25–60), cover the whole island but slow; last buses ~6–7 pm.',
    'Metro Express light rail: Port Louis ⇄ Rose Hill ⇄ Quatre Bornes ⇄ Curepipe; 6 am–7 pm daily, prepaid MECard.',
    'Taxis: no meters — always agree on the price first. Yugo app works in many areas.',
    'Airport (SSR, Plaisance) is in the south-east: ~1 h to Grand Baie or Flic en Flac.'
  ]},
  { t:'Safety & Health', i:'⛑️', items:[
    'Very safe overall; watch for pickpockets in Port Louis and don\'t leave valuables in cars at beaches.',
    'Wear reef shoes — stonefish and sea urchins live in lagoons.',
    'Strong sun: SPF 50, hat, water. Reef-safe sunscreen please.',
    'Tap water is generally treated but many prefer bottled water.',
    'Don\'t swim at Gris Gris or beyond the reef; respect red flags.'
  ]},
  { t:'Emergency Numbers', i:'🚨', items:[
    'Police: 999 or 112',
    'Ambulance (SAMU): 114',
    'Fire: 115',
    'Coast guard: 999 (via police)',
    'Tourist police and hospitals: Dr. Jeetoo (Port Louis), SSRN (Pamplemousses), Victoria (Candos), Jawaharlal Nehru (Rose Belle).'
  ], tel:[['Police 999','999'],['Ambulance 114','114'],['Fire 115','115']]},
  { t:'Power, Time & Phone', i:'🔌', items:[
    '230 V; plugs Type C (European) and Type G (UK 3-pin). Bring a universal adapter.',
    'Time zone: UTC+4 (no daylight saving).',
    'Country code: +230. Mobile numbers have 8 digits starting with 5.'
  ]},
  { t:'Culture & Etiquette', i:'🙏', items:[
    'Languages: Kreol Morisien (everyday), French, English (official). Bhojpuri/Hindi widely understood.',
    'Mixed Hindu, Christian, Muslim and Chinese heritage — festivals all year (Diwali, Maha Shivaratri, Chinese New Year, Eid, Cavadee).',
    'Cover shoulders/knees at temples, remove shoes; ask before photographing people.',
    'Topless sunbathing is not acceptable on public beaches.',
    'Sunday is family beach day — beaches get busy, Port Louis is quiet.'
  ]},
  { t:'Kreol Phrases', i:'💬', items:[
    'Hello — Bonzour',
    'How are you? — Ki manyer?  •  Fine — Mo byen',
    'Thank you — Mersi',
    'How much? — Konbyen sa?',
    'Not too spicy, please — Pa tro pima, silvouple',
    'Excuse me — Eskiz mwa',
    'Where is…? — Kot…?',
    'Delicious! — Bon gou!'
  ]}
];

const ITINERARIES = [
  { t:'5 days (highlights)', days:[
    'Day 1 – Arrive. La Cambuse beach, settle into Mahébourg/Blue Bay. Mahébourg waterfront.',
    'Day 2 – Blue Bay snorkel trip, Île aux Aigrettes, Pointe d\'Esny beach.',
    'Day 3 – South & South-West: Gris Gris → Rochester Falls → Maconde → Le Morne beach → Chamarel Geopark & waterfall.',
    'Day 4 – Central: Grand Bassin → Black River Gorges & Alexandra Falls → Trou aux Cerfs → move to north/west.',
    'Day 5 – Port Louis (market dholl puri, Aapravasi Ghat, Citadel, Caudan) → Pamplemousses Garden → Cap Malheureux sunset.'
  ]},
  { t:'7–8 days (relaxed + hidden gems)', days:[
    'Day 1 – Arrive, base in south-east (Mahébourg). La Cambuse beach.',
    'Day 2 – Blue Bay Marine Park + Île aux Aigrettes; Lion Mountain hike (early) if fit.',
    'Day 3 – Wild south: Gris Gris, Pont Naturel, Le Souffleur, Rochester Falls, Bel Ombre beach.',
    'Day 4 – Le Morne hike at sunrise, Le Morne beach, Chamarel Geopark, move to Flic en Flac.',
    'Day 5 – Morning dolphin + Île aux Bénitiers boat; Flic en Flac sunset; dinner at Créole Shack.',
    'Day 6 – Central plateau: Black River Gorges / Macchabée trail, Grand Bassin, Eau Bleue, Trou aux Cerfs, dholl puri in Rose Hill.',
    'Day 7 – East: Île aux Cerfs by boat from Trou d\'Eau Douce, Belle Mare beach.',
    'Day 8 – North: Pamplemousses, Triolet temple, Pereybère swim, Cap Malheureux sunset, Indian dinner at Saffron Grill.'
  ]}
];

const PACKING = ['Reef shoes / water sandals','Snorkel mask','Reef-safe SPF 50 sunscreen','Hat & sunglasses','Hiking shoes for Le Morne','Light rain jacket (central plateau)','Universal plug adapter (Type C/G)','Mosquito repellent','Modest clothes for temples','Reusable water bottle','Offline Google Maps of Mauritius','Copy of driving licence + IDP'];

// ── Prep tab: things to carry from Ireland, things to watch out for, general guidelines ──
const FROM_HOME = [
  { t:'Documents', i:'📄', items:[
    'Passport valid 6+ months from arrival, with 2 blank pages (passport cards are not accepted)',
    'Return ticket + accommodation bookings (immigration checks these)',
    'Completed Mauritius All-in-One Travel Form (confirmation on your phone)',
    'Full Irish driving licence + International Driving Permit (from the AA / RSA agents)',
    'Comprehensive travel insurance — your EHIC card does NOT work outside the EU',
    'Copies of passport & insurance saved offline on your phone'
  ]},
  { t:'Money', i:'💳', items:[
    'Revolut / Wise card or a no-FX-fee card (best rates)',
    'A backup credit card kept separately',
    'Some euro cash — easy to exchange on arrival',
    'Credit card with €500+ free limit for the car-rental deposit'
  ]},
  { t:'Health & sun', i:'🧴', items:[
    'SPF 50 reef-safe sunscreen — the tropical sun is far stronger than at home',
    'After-sun / aloe gel',
    'Insect repellent with DEET (dengue mosquitoes)',
    'Paracetamol, rehydration sachets, antihistamines, plasters',
    'Motion-sickness tablets for catamaran and dolphin trips',
    'Prescription medicines in original packaging + a copy of the prescription'
  ]},
  { t:'Electronics', i:'🔌', items:[
    'Your Irish 3-pin plugs fit the UK-style (Type G) sockets — bring one EU 2-pin adapter for Type C sockets',
    'Power bank (cabin bag only)',
    'iPhone charger + cable',
    'Waterproof phone pouch for boat trips'
  ]},
  { t:'Clothes & beach', i:'👕', items:[
    'Light summer clothes, swimwear, quick-dry towel',
    'Reef shoes / water shoes',
    'Sunglasses, wide-brim hat, rash vest for snorkelling',
    'Light rain jacket — the central plateau gets showers',
    'One modest outfit for temples (shoulders and knees covered)',
    'Walking shoes for Le Morne and Black River Gorges'
  ]}
];

const WATCH_OUT = [
  { t:'Money traps', i:'💸', items:[
    'If a card machine asks "Pay in EUR or MUR?" always choose MUR — the euro option adds a hidden 3–7% markup.',
    'Turn OFF data roaming on your Irish SIM before landing — Mauritius is outside EU roaming.',
    'Taxis have no meters — agree the fare before getting in (airport → Grand Baie ≈ Rs 2,500–3,000).',
    'Beach touts sell catamaran / dolphin trips — compare 2–3 offers and check what\'s included.',
    'Some ATMs charge a fee of Rs 150–250 per withdrawal — take out larger amounts less often.'
  ]},
  { t:'Sun & sea', i:'🌊', items:[
    'Sunburn is the #1 holiday-wrecker for Irish visitors — reapply SPF 50 every 2 hours, wear a rash vest when snorkelling, and avoid the 11 am–3 pm sun.',
    'Stonefish and sea urchins hide in lagoons — always wear reef shoes in the water.',
    'Never swim beyond the reef or at wild south beaches (Gris Gris, Souffleur) — strong currents.',
    'Drink plenty of water — heat exhaustion creeps up, especially after a few beers.'
  ]},
  { t:'On the road', i:'🚗', items:[
    'Good news: they drive on the LEFT, same as Ireland.',
    'Speed cameras are everywhere; fines go to the rental firm and then onto your card.',
    'Drink-driving limits are strict and checks happen — don\'t drive after drinking.',
    'Watch for scooters, buses stopping suddenly and dogs; avoid unlit rural roads at night.',
    'Never leave bags or phones visible in a parked car at beaches.'
  ]},
  { t:'Rules & law', i:'⚖️', items:[
    'Taking coral, shells or sand from beaches is illegal.',
    'Flying a drone needs prior permission from the Civil Aviation Department.',
    'Some prescription drugs (e.g. strong painkillers, sleeping pills) need prior authorisation — check before you fly.',
    'Don\'t bring fresh food, plants or meat products — declare anything you\'re unsure about.',
    'Plastic bags and many single-use plastics are banned — carry a tote bag.',
    'Don\'t touch or chase dolphins and turtles; choose responsible boat operators.'
  ]},
  { t:'Health & weather', i:'🦟', items:[
    'Use repellent at dawn and dusk — dengue is present at times.',
    'Cyclone season is roughly December–April — follow local warnings (Class 3+ = stay indoors).',
    'Check routine vaccinations with your GP at least 8 weeks before travel.'
  ]}
];

const GUIDELINES = [
  { t:'Before you fly', i:'🛫', items:[
    'Irish passport holders don\'t need a visa in advance: a visitor visa (up to 90 days) is given on arrival with a valid passport and return ticket.',
    'Fill in the Mauritius All-in-One Travel Form online before you fly.',
    'There are no direct flights from Dublin — usual routes connect via Dubai, Doha, Paris, London or Istanbul (about 14–18 h total).',
    'Install your eSIM, download offline Google Maps of Mauritius, and screenshot your bookings.',
    'Book the rental car and first nights\' stay in advance.'
  ]},
  { t:'On arrival', i:'🛬', items:[
    'Mauritius is 4 hours ahead of Ireland in Irish winter, and 3 hours ahead in Irish summer (UTC+4, no daylight saving).',
    'The arrivals hall has ATMs, exchange counters and my.t / Emtel SIM shops.',
    'Keep your accommodation address handy for the immigration officer.',
    'Airport to Grand Baie or Flic en Flac is about 1 hour by car.'
  ]},
  { t:'If something goes wrong', i:'🆘', items:[
    'Ireland has no embassy in Mauritius — the Embassy of Ireland in Pretoria, South Africa covers it: +27 12 452 1000.',
    'As an EU citizen you can also ask any EU country\'s embassy in Port Louis (e.g. France) for help.',
    'Emergencies on the island: Police 999 / 112, Ambulance (SAMU) 114, Fire 115.',
    'Register your trip with the Department of Foreign Affairs (Citizens Registration) and read its Mauritius travel advice.'
  ], tel:[['Embassy of Ireland (Pretoria)','+27124521000']], links:[['DFA travel advice: Mauritius','https://www.ireland.ie/en/dfa/overseas-travel/advice/mauritius/']]},
  { t:'Daily life', i:'🕘', items:[
    'English is official, but French and Kreol are what you\'ll hear most — a "bonzour" goes a long way.',
    'Shops usually open about 9 am–5/6 pm; many close early on Sundays.',
    'Tipping is optional; 5–10% at restaurants is appreciated.',
    'Dress modestly away from the beach; cover up at temples and remove shoes.',
    'Topless sunbathing isn\'t acceptable on public beaches.',
    'Supermarkets sell beer and spirits; Phoenix beer is the local favourite.'
  ]},
  { t:'Budget per person per day', i:'💰', items:[
    'Budget: Rs 3,000–4,500 (guesthouse share, buses, street food and local restaurants)',
    'Mid-range: Rs 6,000–10,000 (rental car share, apartment, restaurants, one activity)',
    'Boat trips: Rs 1,500–3,000 each; snorkelling gear hire Rs 300–500'
  ]}
];
