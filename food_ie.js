// Food places with Google Maps rating + review count (fetched Dec 2026). Sorted by number of reviews = popularity.
const FOOD_IE = [
{
"name": "Rhumerie de Chamarel",
"area": "Chamarel",
"groups": [
"local"
],
"cuisine": "Creole + rum distillery",
"price": "Rs 1,500–3,000 pp",
"note": "Lunch in the cane fields after a distillery tour and rum tasting. Combine it with the Seven Coloured Earth nearby.",
"rating": 4.5,
"reviews": 4718,
"pid": "ChIJ_zudTjZpfCERrM6aNE6Tb54",
"q": "Rhumerie de Chamarel, Chamarel, Mauritius"
},
{
"name": "Saffron Grill",
"area": "Grand Baie",
"groups": [
"indian"
],
"cuisine": "North Indian & grills",
"price": "Rs 400–800 pp",
"note": "The most-reviewed Indian restaurant on the island — tandoori grills, biryani and curries.",
"rating": 4.4,
"reviews": 3122,
"pid": "ChIJjQzgrhSrfSERlt2E9XmpRNU",
"q": "Saffron Grill, Grand Baie, Mauritius"
},
{
"name": "Ocean Basket",
"area": "Port Louis (Caudan)",
"groups": [
"sea"
],
"cuisine": "Seafood",
"price": "Rs 800–1,500 pp",
"note": "Busy waterfront seafood chain — platters, calamari, prawns. Easy lunch while sightseeing in the capital.",
"rating": 4.6,
"reviews": 3060,
"pid": "ChIJf5KDEx1RfCERxoWKqvGjApA",
"q": "Ocean Basket, Port Louis, Mauritius"
},
{
"name": "Zub Express",
"area": "Flic en Flac",
"groups": [
"indian"
],
"cuisine": "Indian-Muslim takeaway",
"price": "Rs 100–300",
"note": "Hugely popular cheap biryani and curry takeaway.",
"rating": 4.3,
"reviews": 3015,
"pid": "ChIJXR6wm2ZBfCERuCiiHwDEZx8",
"q": "Zub Express, Flic en Flac, Mauritius"
},
{
"name": "Saffron Grill (Phoenix)",
"area": "Quatre Bornes / Sodnac",
"groups": [
"indian"
],
"cuisine": "North Indian & grills",
"price": "Rs 400–800 pp",
"note": "Central-island branch of Saffron Grill, very highly rated.",
"rating": 4.8,
"reviews": 2982,
"pid": "ChIJ33EFgoJbfCERAp7hD4lYOg8",
"q": "Saffron Grill (Phoenix), Quatre Bornes / Sodnac, Mauritius"
},
{
"name": "Domaine Anna",
"area": "Flic en Flac (Médine)",
"groups": [
"sea"
],
"cuisine": "Chinese-Mauritian seafood",
"price": "Rs 800–1,500 pp",
"note": "Big garden restaurant with pavilions over ponds; known for Chinese-style seafood and crab.",
"rating": 4,
"reviews": 2750,
"pid": "ChIJEfa4CvdDfCERYOHzxuRl_kU",
"q": "Domaine Anna, Flic en Flac, Mauritius"
},
{
"name": "Le Chamarel Restaurant",
"area": "Chamarel",
"groups": [
"local"
],
"cuisine": "Creole, panoramic views",
"price": "Rs 800–1,500 pp",
"note": "Terrace with sweeping views down to the west coast. Good stop on the Chamarel / Black River Gorges day.",
"rating": 4.2,
"reviews": 2566,
"pid": "ChIJva7c5EhpfCERtdxCllrQi54",
"q": "Le Chamarel Restaurant, Chamarel, Mauritius"
},
{
"name": "La Voglia Matta",
"area": "Trou aux Biches",
"groups": [
"other"
],
"cuisine": "Italian & pizza",
"price": "Rs 400–800 pp",
"note": "Popular wood-fired pizza and pasta on the north-west coast.",
"rating": 4.6,
"reviews": 2533,
"pid": "ChIJTVwD6q2sfSERSsGD5M4tG3M",
"q": "La Voglia Matta, Trou aux Biches, Mauritius"
},
{
"name": "Beach House",
"area": "Grand Baie",
"groups": [
"bar"
],
"cuisine": "Bar & grill on the water",
"price": "Rs 800–1,500 pp",
"note": "Lively spot over the bay — burgers, grills, cocktails, sunset crowd.",
"rating": 4.2,
"reviews": 2387,
"pid": "ChIJ-cfv7QyrfSERHtfn_4nUwD4",
"q": "Beach House, Grand Baie, Mauritius"
},
{
"name": "Wapalapam Island Eatery",
"area": "Le Morne",
"groups": [
"local"
],
"cuisine": "Modern Mauritian",
"price": "Rs 800–1,500 pp",
"note": "Modern take on island food near Le Morne beach — good after a morning hike.",
"rating": 4.4,
"reviews": 2236,
"pid": "ChIJI9AWb_RsfCERJzvvP_PvWA4",
"q": "Wapalapam Island Eatery, Le Morne, Mauritius"
},
{
"name": "Indian Summer",
"area": "Ebène",
"groups": [
"indian"
],
"cuisine": "Indian",
"price": "Rs 400–800 pp",
"note": "Popular with the Ebène business crowd for lunch and dinner.",
"rating": 4.4,
"reviews": 2196,
"pid": "ChIJfRgEyx9bfCER_afwcAc0PFw",
"q": "Indian Summer, Ebène, Mauritius"
},
{
"name": "Banana Beach Club",
"area": "Grand Baie",
"groups": [
"bar"
],
"cuisine": "Bar, live music",
"price": "Rs 400–800 pp",
"note": "Grand Baie's classic night out: live bands, cold Phoenix beer and cocktails.",
"rating": 4.2,
"reviews": 2057,
"pid": "ChIJVVVVVXirfSERbrhv6AS9crI",
"q": "Banana Beach Club, Grand Baie, Mauritius"
},
{
"name": "La Rougaille Créole",
"area": "Grand Baie",
"groups": [
"local",
"sea"
],
"cuisine": "Creole & seafood",
"price": "Rs 400–800 pp",
"note": "Classic Mauritian curries, rougaille and grilled fish. One of Grand Baie's favourites.",
"rating": 4.6,
"reviews": 1970,
"pid": "ChIJI_w6LwmrfSERu5I0m4ZmUN8",
"q": "La Rougaille Créole, Grand Baie, Mauritius"
},
{
"name": "La Kaza",
"area": "Grand Baie (Sunset Blvd)",
"groups": [
"sea",
"bar"
],
"cuisine": "Seafood & bar",
"price": "Rs 800–1,500 pp",
"note": "Seafood and cocktails right on Sunset Boulevard.",
"rating": 4.6,
"reviews": 1796,
"pid": "ChIJQZjmVQWrfSERwUFbF1uQtbg",
"q": "La Kaza, Grand Baie, Mauritius"
},
{
"name": "The Bay",
"area": "Black River",
"groups": [
"bar"
],
"cuisine": "Restaurant & bar",
"price": "Rs 800–1,500 pp",
"note": "Relaxed restaurant-bar on the west coast with a good sunset reputation.",
"rating": 4.3,
"reviews": 1775,
"pid": "ChIJuwNMdAVqfCERJjA6TdILaKs",
"q": "The Bay, Black River, Mauritius"
},
{
"name": "The Bamboo",
"area": "Blue Bay",
"groups": [
"other"
],
"cuisine": "Brunch, international",
"price": "Rs 400–800 pp",
"note": "Go-to café-restaurant near Blue Bay beach; good for brunch before snorkelling.",
"rating": 4.5,
"reviews": 1544,
"pid": "ChIJ3bWKEWiLfCERdbdXEZdK_pY",
"q": "The Bamboo, Blue Bay, Mauritius"
},
{
"name": "Happy Rajah",
"area": "Grand Baie",
"groups": [
"indian"
],
"cuisine": "North Indian",
"price": "Rs 400–800 pp",
"note": "Long-running Grand Baie favourite with a big menu.",
"rating": 4.3,
"reviews": 1533,
"pid": "ChIJIxH-_AyrfSER5Ojcs-8reTI",
"q": "Happy Rajah, Grand Baie, Mauritius"
},
{
"name": "Le Capitaine",
"area": "Grand Baie",
"groups": [
"sea"
],
"cuisine": "Seafood",
"price": "Rs 800–1,500 pp",
"note": "Long-standing seafood restaurant on the coast road.",
"rating": 4.1,
"reviews": 1476,
"pid": "ChIJK_2YyHCrfSERtSKX_iuKNy8",
"q": "Le Capitaine, Grand Baie, Mauritius"
},
{
"name": "Pakbo",
"area": "Flic en Flac",
"groups": [
"local"
],
"cuisine": "Mauritian & international",
"price": "Rs 400–800 pp",
"note": "Well-reviewed, good-value local favourite in Flic en Flac.",
"rating": 4.5,
"reviews": 1434,
"pid": "ChIJhz-pJ19BfCERyTb_8zNSmFo",
"q": "Pakbo, Flic en Flac, Mauritius"
},
{
"name": "La Marmite Mauricienne",
"area": "Flic en Flac",
"groups": [
"local"
],
"cuisine": "Creole",
"price": "Rs 400–800 pp",
"note": "Home-style Mauritian curries and rougailles.",
"rating": 4.3,
"reviews": 1384,
"pid": "ChIJTaJ672ZBfCERRbnhgVonHfU",
"q": "La Marmite Mauricienne, Flic en Flac, Mauritius"
},
{
"name": "The Trojan Horse",
"area": "Grand Baie",
"groups": [
"other"
],
"cuisine": "Greek",
"price": "Rs 400–800 pp",
"note": "Cheerful Greek taverna — gyros, souvlaki, meze.",
"rating": 4.5,
"reviews": 1370,
"pid": "ChIJMZK9E2WrfSERZOQrun3gV04",
"q": "The Trojan Horse, Grand Baie, Mauritius"
},
{
"name": "Padharo Sa",
"area": "Trianon (Quatre Bornes)",
"groups": [
"indian"
],
"cuisine": "Indian (Rajasthani)",
"price": "Rs 400–800 pp",
"note": "Indian restaurant at Centre Point Trianon mall.",
"rating": 4.4,
"reviews": 1354,
"pid": "ChIJ_25mYTFbfCERi0GecWmJFeU",
"q": "Padharo Sa, Trianon, Mauritius"
},
{
"name": "Green Island Beach Restaurant",
"area": "Trou d'Eau Douce",
"groups": [
"sea"
],
"cuisine": "Seafood, beach",
"price": "Rs 800–1,500 pp",
"note": "Near the Île aux Cerfs boat jetty — lunch before or after the island.",
"rating": 4.6,
"reviews": 1321,
"pid": "ChIJ9UXrwO36fCERIgv1u2HGznY",
"q": "Green Island Beach Restaurant, Trou d'Eau Douce, Mauritius"
},
{
"name": "Riva Waterfront",
"area": "Port Louis (Caudan)",
"groups": [
"bar"
],
"cuisine": "Restaurant & lounge",
"price": "Rs 800–1,500 pp",
"note": "Waterfront terrace at Caudan — good for an evening drink.",
"rating": 4.7,
"reviews": 1248,
"pid": "ChIJwQUXvQNRfCERDRYmUwsr8RY",
"q": "Riva Waterfront, Port Louis, Mauritius"
},
{
"name": "Restaurant du Lac",
"area": "Mahébourg",
"groups": [
"sea"
],
"cuisine": "Seafood",
"price": "Rs 400–800 pp",
"note": "Seafood spot in Mahébourg, close to the airport — handy first or last meal.",
"rating": 4.2,
"reviews": 1246,
"pid": "ChIJbTODtUWLfCERSHr9C6eN1bM",
"q": "Restaurant du Lac, Mahébourg, Mauritius"
},
{
"name": "Happy Rajah (Black River)",
"area": "Black River / Tamarin",
"groups": [
"indian"
],
"cuisine": "North Indian",
"price": "Rs 400–800 pp",
"note": "West-coast branch — handy if you're staying in Flic en Flac or Tamarin.",
"rating": 4.6,
"reviews": 1231,
"pid": "ChIJXb-0Fz9rfCERIfvuXXoUfi4",
"q": "Happy Rajah (Black River), Black River / Tamarin, Mauritius"
},
{
"name": "Chez Bye Dholl Puri & Roti",
"area": "Port Louis",
"groups": [
"street",
"local"
],
"cuisine": "Street food",
"price": "Rs 25–100",
"note": "Famous stall for dholl puri and roti — the national snack. Expect a queue.",
"rating": 4.5,
"reviews": 1196,
"pid": "ChIJ2_DEkS5bfCERpVB-9k0sXSo",
"q": "Chez Bye Dholl Puri & Roti, Port Louis, Mauritius"
},
{
"name": "2Beach Club",
"area": "Grand Baie",
"groups": [
"bar"
],
"cuisine": "Beach club",
"price": "Rs 1,500–3,000 pp",
"note": "Stylish beach club with pool, DJ sets and sea views.",
"rating": 4.7,
"reviews": 1156,
"pid": "ChIJS7F3Z7arfSER8UC9Ps8pIvY",
"q": "2Beach Club, Grand Baie, Mauritius"
},
{
"name": "Namaste",
"area": "Port Louis (Caudan)",
"groups": [
"indian"
],
"cuisine": "Indian",
"price": "Rs 400–800 pp",
"note": "Indian restaurant on Caudan Waterfront.",
"rating": 4.2,
"reviews": 1145,
"pid": "ChIJaYT-t1JQfCERk4L84yT8ATY",
"q": "Namaste, Port Louis, Mauritius"
},
{
"name": "Welcome India",
"area": "Grand Baie",
"groups": [
"indian"
],
"cuisine": "Indian",
"price": "Rs 400–800 pp",
"note": "Very highly rated Indian restaurant in Grand Baie.",
"rating": 4.8,
"reviews": 1144,
"pid": "ChIJkVGvDACrfSERZlfnHLT9dBo",
"q": "Welcome India, Grand Baie, Mauritius"
},
{
"name": "Coin Casse Croûte",
"area": "Mahébourg",
"groups": [
"local",
"street"
],
"cuisine": "Casual Mauritian",
"price": "Rs 100–300",
"note": "Cheap, cheerful local plates and sandwiches.",
"rating": 4.4,
"reviews": 1098,
"pid": "ChIJgSRr3Mj0fCERysZDHCWfoCU",
"q": "Coin Casse Croûte, Mahébourg, Mauritius"
},
{
"name": "Créole Shack",
"area": "Flic en Flac",
"groups": [
"local"
],
"cuisine": "Creole",
"price": "Rs 400–800 pp",
"note": "Small, very highly rated spot for proper Creole cooking.",
"rating": 4.9,
"reviews": 1058,
"pid": "ChIJNevEOPZBfCERJs_pw3Cn6UM",
"q": "Créole Shack, Flic en Flac, Mauritius"
},
{
"name": "C Beach Club",
"area": "Bel Ombre",
"groups": [
"bar",
"sea"
],
"cuisine": "Beach club",
"price": "Rs 1,500–3,000 pp",
"note": "Beach club on the wild south coast — good lunch stop on a south-coast drive.",
"rating": 4.4,
"reviews": 1057,
"pid": "ChIJASEN2jBufCER9owmlltmCEo",
"q": "C Beach Club, Bel Ombre, Mauritius"
},
{
"name": "Chez Tino",
"area": "Trou d'Eau Douce",
"groups": [
"sea",
"local"
],
"cuisine": "Creole seafood",
"price": "Rs 400–800 pp",
"note": "Rooftop terrace with lagoon views; octopus curry and grilled fish.",
"rating": 4.3,
"reviews": 1010,
"pid": "ChIJmbjFzun6fCER9Q3JWpkFRDY",
"q": "Chez Tino, Trou d'Eau Douce, Mauritius"
},
{
"name": "Dewa Dholl Puri",
"area": "Rose Hill",
"groups": [
"street",
"local"
],
"cuisine": "Street food (veg)",
"price": "Rs 25–100",
"note": "Legendary dholl puri shop — fast, cheap, always busy.",
"rating": 4.1,
"reviews": 939,
"pid": "ChIJ8Y816SVbfCERlboQHAy08bA",
"q": "Dewa Dholl Puri, Rose Hill, Mauritius"
},
{
"name": "Palais de Barbizon",
"area": "Chamarel",
"groups": [
"local"
],
"cuisine": "Creole set menu",
"price": "Rs 400–800 pp",
"note": "Family-run Creole set menu with many small curries — a great local experience.",
"rating": 4.6,
"reviews": 914,
"pid": "ChIJITVQH0lpfCERcfrhw0pZPh4",
"q": "Palais de Barbizon, Chamarel, Mauritius"
},
{
"name": "Le Bazilic",
"area": "Mahébourg",
"groups": [
"local"
],
"cuisine": "Mauritian & international",
"price": "Rs 400–800 pp",
"note": "Well-liked Mahébourg restaurant near the waterfront.",
"rating": 4.5,
"reviews": 910,
"pid": "ChIJidUqP8n0fCERbcN3R0b8oSw",
"q": "Le Bazilic, Mahébourg, Mauritius"
},
{
"name": "Red Phoenix",
"area": "Port Louis (Chinatown)",
"groups": [
"other"
],
"cuisine": "Chinese",
"price": "Rs 400–800 pp",
"note": "Chinatown favourite — noodles, dim sum style dishes, bol renversé.",
"rating": 4.3,
"reviews": 909,
"pid": "ChIJpctHt1FQfCERCvGqg1QWPM4",
"q": "Red Phoenix, Port Louis, Mauritius"
},
{
"name": "Kot Zanane (table d'hôte)",
"area": "Le Morne",
"groups": [
"local"
],
"cuisine": "Home-cooked Creole",
"price": "Rs 400–800 pp",
"note": "Home-cooked Mauritian meal at a family table. Book ahead.",
"rating": 4.9,
"reviews": 891,
"pid": "ChIJDTjxDS9tfCER2_nqdMDuBdM",
"q": "Kot Zanane (table d'hôte), Le Morne, Mauritius"
},
{
"name": "Varangue sur Morne",
"area": "Plaine Champagne",
"groups": [
"local"
],
"cuisine": "Fine dining, views",
"price": "Rs 1,500–3,000 pp",
"note": "Colonial-style house with huge views over the west coast. Special-occasion lunch.",
"rating": 4.2,
"reviews": 850,
"pid": "ChIJ7bIAethofCER88kLuWdgOX0",
"q": "Varangue sur Morne, Plaine Champagne, Mauritius"
},
{
"name": "Masali",
"area": "Triolet",
"groups": [
"indian"
],
"cuisine": "Indian",
"price": "Rs 400–800 pp",
"note": "Close to the huge Triolet temple — combine the two.",
"rating": 4.6,
"reviews": 841,
"pid": "ChIJQ77chb-rfSER1eWskG2j-0U",
"q": "Masali, Triolet, Mauritius"
},
{
"name": "Island Babe",
"area": "Pereybère",
"groups": [
"other"
],
"cuisine": "Healthy brunch",
"price": "Rs 400–800 pp",
"note": "Bowls, smoothies and brunch by Pereybère beach.",
"rating": 4.4,
"reviews": 837,
"pid": "ChIJP9ntGkerfSER1gOgs_xpQvQ",
"q": "Island Babe, Pereybère, Mauritius"
},
{
"name": "Le Château de Bel Ombre",
"area": "Bel Ombre",
"groups": [
"local"
],
"cuisine": "Fine dining",
"price": "Rs 1,500–3,000 pp",
"note": "Elegant colonial château — dinner on the veranda.",
"rating": 4.7,
"reviews": 782,
"pid": "ChIJ3bam6TVufCERrrqweygXIiE",
"q": "Le Château de Bel Ombre, Bel Ombre, Mauritius"
},
{
"name": "Ousaporn Thai",
"area": "Tamarin",
"groups": [
"other"
],
"cuisine": "Thai",
"price": "Rs 400–800 pp",
"note": "Well-liked Thai restaurant on the west coast.",
"rating": 4.4,
"reviews": 769,
"pid": "ChIJ94XHGE1rfCER3_3NibGIXJk",
"q": "Ousaporn Thai, Tamarin, Mauritius"
},
{
"name": "Kalatua Garden",
"area": "Pereybère",
"groups": [
"other"
],
"cuisine": "Modern French",
"price": "Rs 800–1,500 pp",
"note": "Garden restaurant with modern French cooking.",
"rating": 4.8,
"reviews": 739,
"pid": "ChIJwTPN2tCrfSER8RrMWtQFH_E",
"q": "Kalatua Garden, Pereybère, Mauritius"
},
{
"name": "La Case Poisson",
"area": "Trou d'Eau Douce",
"groups": [
"sea"
],
"cuisine": "Seafood",
"price": "Rs 400–800 pp",
"note": "Simple seafood place in the east-coast fishing village.",
"rating": 4.4,
"reviews": 724,
"pid": "ChIJFSKYXvL6fCERH6o8A6qVRag",
"q": "La Case Poisson, Trou d'Eau Douce, Mauritius"
},
{
"name": "Zaka",
"area": "Grand Baie",
"groups": [
"other"
],
"cuisine": "Pizza",
"price": "Rs 400–800 pp",
"note": "Top-rated pizza spot in Grand Baie.",
"rating": 4.9,
"reviews": 720,
"pid": "ChIJGQxg5H2rfSER_y2bS3-NTSI",
"q": "Zaka, Grand Baie, Mauritius"
},
{
"name": "Mamie Sophie (table d'hôte)",
"area": "Camp Ithier",
"groups": [
"local"
],
"cuisine": "Home-cooked Creole",
"price": "Rs 400–800 pp",
"note": "Rural home-cooked feast in the east. Book ahead.",
"rating": 4.9,
"reviews": 682,
"pid": "ChIJ_5RBFO77fCERs5Ta8Q_1D8o",
"q": "Mamie Sophie (table d'hôte), Camp Ithier, Mauritius"
},
{
"name": "Mystic Masala",
"area": "Port Louis (Caudan)",
"groups": [
"indian"
],
"cuisine": "Indian",
"price": "Rs 400–800 pp",
"note": "Indian food on the Caudan Waterfront.",
"rating": 4.1,
"reviews": 649,
"pid": "ChIJ_X6BjqxRfCERD6m7WGdlDFA",
"q": "Mystic Masala, Port Louis, Mauritius"
},
{
"name": "La Mint",
"area": "Trou aux Biches",
"groups": [
"indian"
],
"cuisine": "Indo-Mauritian",
"price": "Rs 400–800 pp",
"note": "Indian–Mauritian fusion, very well rated.",
"rating": 4.8,
"reviews": 492,
"pid": "ChIJQeo4sH2tfSERfYuHwhxNP-0",
"q": "La Mint, Trou aux Biches, Mauritius"
},
{
"name": "Sunset Restaurant",
"area": "St Martin (south)",
"groups": [
"local",
"sea"
],
"cuisine": "Creole",
"price": "Rs 400–800 pp",
"note": "Creole and seafood on the south coast road.",
"rating": 4.7,
"reviews": 455,
"pid": "ChIJzSvLV19vfCERX29iJ0wyPro",
"q": "Sunset Restaurant, St Martin, Mauritius"
},
{
"name": "Chez Tante Athalie",
"area": "Pamplemousses",
"groups": [
"local"
],
"cuisine": "Creole table d'hôte",
"price": "Rs 400–800 pp",
"note": "Creole lunch in a garden full of vintage cars, near the botanical garden.",
"rating": 4.4,
"reviews": 412,
"pid": "ChIJdbg5ZUtUfCERH4Mf747cf7s",
"q": "Chez Tante Athalie, Pamplemousses, Mauritius"
},
{
"name": "Le Pescatore",
"area": "Trou aux Biches",
"groups": [
"sea"
],
"cuisine": "Seafood fine dining",
"price": "Rs 1,500–3,000 pp",
"note": "Upmarket seafood on a terrace over the water.",
"rating": 4.5,
"reviews": 410,
"pid": "ChIJ0-LNIKCsfSERe-xvsyXGpIc",
"q": "Le Pescatore, Trou aux Biches, Mauritius"
},
{
"name": "Makalapo",
"area": "Grand Baie",
"groups": [
"sea",
"bar"
],
"cuisine": "Seafood & bar",
"price": "Rs 800–1,500 pp",
"note": "Beachfront seafood and drinks.",
"rating": 4.9,
"reviews": 379,
"pid": "ChIJj3AS7ZKrfSERicfEAY15Knk",
"q": "Makalapo, Grand Baie, Mauritius"
},
{
"name": "Kerali",
"area": "Calodyne (north)",
"groups": [
"indian"
],
"cuisine": "North Indian",
"price": "Rs 400–800 pp",
"note": "Indian restaurant and bar in the far north.",
"rating": 4.7,
"reviews": 357,
"pid": "ChIJ4ehPsJarfSERnVIPKZrHdj4",
"q": "Kerali, Calodyne, Mauritius"
},
{
"name": "Veda",
"area": "Balaclava (InterContinental)",
"groups": [
"indian"
],
"cuisine": "Modern Indian, fine dining",
"price": "Rs 1,500–3,000 pp",
"note": "Upscale modern Indian in a resort.",
"rating": 4.8,
"reviews": 292,
"pid": "ChIJe5JGprNTfCERPY5Y3yqTeu0",
"q": "Veda, Balaclava, Mauritius"
},
{
"name": "Sitar",
"area": "Tamarin",
"groups": [
"indian"
],
"cuisine": "Indian",
"price": "Rs 400–800 pp",
"note": "Indian restaurant on the west coast.",
"rating": 4.5,
"reviews": 244,
"pid": "ChIJHw6z_otDfCER68kfZYLm8Y4",
"q": "Sitar, Tamarin, Mauritius"
},
{
"name": "Banana Leaf",
"area": "Port Louis",
"groups": [
"indian"
],
"cuisine": "South Indian",
"price": "Rs 100–300",
"note": "South Indian dosas and thalis in the capital.",
"rating": 4.3,
"reviews": 240,
"pid": "ChIJleMeSVVQfCEROFOqCNSDcso",
"q": "Banana Leaf, Port Louis, Mauritius"
},
{
"name": "Flavours of India",
"area": "Flic en Flac",
"groups": [
"indian"
],
"cuisine": "Indian",
"price": "Rs 400–800 pp",
"note": "Indian restaurant on Flic en Flac coast road.",
"rating": 4.2,
"reviews": 212,
"pid": "ChIJsZSwli1BfCERPMjygA9kaCU",
"q": "Flavours of India, Flic en Flac, Mauritius"
}
];
