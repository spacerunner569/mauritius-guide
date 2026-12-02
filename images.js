// Photos from Wikimedia Commons (free licences); credits shown in-app.
const IMAGES = {
 "lemorne": {
  "src": "img/lemorne.jpg",
  "title": "Le Morne Peninsula in Mauritius (53697779236).jpg",
  "artist": "\"dronepicr\"",
  "lic": "CC BY 2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Le_Morne_Peninsula_in_Mauritius_(53697779236).jpg"
 },
 "chamarel": {
  "src": "img/chamarel.jpg",
  "title": "Seven Coloured Earths, Chamarel, March 2020 (4).jpg",
  "artist": "Benoît Prieur",
  "lic": "CC0",
  "page": "https://commons.wikimedia.org/wiki/File:Seven_Coloured_Earths,_Chamarel,_March_2020_(4).jpg"
 },
 "chamarelfalls": {
  "src": "img/chamarelfalls.jpg",
  "title": "Chamarel Falls Mauritius 2.JPG",
  "artist": "Martin Falbisoner",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Chamarel_Falls_Mauritius_2.JPG"
 },
 "gorges": {
  "src": "img/gorges.jpg",
  "title": "Mauritius Black-River-Gorges-National-Park-01.jpg",
  "artist": "CEphoto, Uwe Aranas",
  "lic": "CC BY-SA 3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mauritius_Black-River-Gorges-National-Park-01.jpg"
 },
 "alexandra": {
  "src": "img/alexandra.jpg",
  "title": "Alexandra Falls, Mauritius 2018 (45641821862).jpg",
  "artist": "Bertahan Luxing",
  "lic": "CC BY 2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Alexandra_Falls,_Mauritius_2018_(45641821862).jpg"
 },
 "grandbassin": {
  "src": "img/grandbassin.jpg",
  "title": "Mauritius HinduTempleArea-GangaTalao-04.jpg",
  "artist": "CEphoto, Uwe Aranas",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mauritius_HinduTempleArea-GangaTalao-04.jpg"
 },
 "troucerfs": {
  "src": "img/troucerfs.jpg",
  "title": "Mauritius trou aux cerfs volcano.jpg",
  "artist": "Arne Müseler",
  "lic": "CC BY-SA 3.0 de",
  "page": "https://commons.wikimedia.org/wiki/File:Mauritius_trou_aux_cerfs_volcano.jpg"
 },
 "pamplemousses": {
  "src": "img/pamplemousses.jpg",
  "title": "Water Lilies Pamplemousses.jpg",
  "artist": "Avinash Meetoo",
  "lic": "CC BY-SA 2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Water_Lilies_Pamplemousses.jpg"
 },
 "portlouis": {
  "src": "img/portlouis.jpg",
  "title": "Mauritius - Port Louis (Central Market) (17118303459).jpg",
  "artist": "Didier Baertschiger from Genève, Suisse",
  "lic": "CC BY-SA 2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mauritius_-_Port_Louis_(Central_Market)_(17118303459).jpg"
 },
 "aapravasi": {
  "src": "img/aapravasi.jpg",
  "title": "Aapravasi ghat museum, Port Louis, Mauritius.jpg",
  "artist": "आशीष भटनागर",
  "lic": "CC BY-SA 3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Aapravasi_ghat_museum,_Port_Louis,_Mauritius.jpg"
 },
 "caudan": {
  "src": "img/caudan.jpg",
  "title": "Umbrellas at Caudan Waterfront Mall.JPG",
  "artist": "Martin Falbisoner",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Umbrellas_at_Caudan_Waterfront_Mall.JPG"
 },
 "citadel": {
  "src": "img/citadel.jpg",
  "title": "Mauritius citadelle fort adelaide.jpg",
  "artist": "Arne Müseler",
  "lic": "CC BY-SA 3.0 de",
  "page": "https://commons.wikimedia.org/wiki/File:Mauritius_citadelle_fort_adelaide.jpg"
 },
 "ileauxcerfs": {
  "src": "img/ileauxcerfs.jpg",
  "title": "Mauritius Île aux Cerfs.jpg",
  "artist": "Arne Müseler",
  "lic": "CC BY-SA 3.0 de",
  "page": "https://commons.wikimedia.org/wiki/File:Mauritius_%C3%8Ele_aux_Cerfs.jpg"
 },
 "gsefalls": {
  "src": "img/gsefalls.jpg",
  "title": "Grand River South East, Waterfalls.JPG",
  "artist": "Karsten Ratzke",
  "lic": "CC0",
  "page": "https://commons.wikimedia.org/wiki/File:Grand_River_South_East,_Waterfalls.JPG"
 },
 "grandbaie": {
  "src": "img/grandbaie.jpg",
  "title": "Grand Baie, Bazar.JPG",
  "artist": "Karsten Ratzke",
  "lic": "CC0",
  "page": "https://commons.wikimedia.org/wiki/File:Grand_Baie,_Bazar.JPG"
 },
 "pereybere": {
  "src": "img/pereybere.jpg",
  "title": "Pereybere Beach Mauritius 2019-09-27 2.jpg",
  "artist": "Z thomas",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Pereybere_Beach_Mauritius_2019-09-27_2.jpg"
 },
 "capmal": {
  "src": "img/capmal.jpg",
  "title": "CAP MALHEUREUX CHURCH IN MAURITIUS ISLAND 4 - panoramio.jpg",
  "artist": "otterboris",
  "lic": "CC BY 3.0",
  "page": "https://commons.wikimedia.org/wiki/File:CAP_MALHEUREUX_CHURCH_IN_MAURITIUS_ISLAND_4_-_panoramio.jpg"
 },
 "bellemare": {
  "src": "img/bellemare.jpg",
  "title": "Mauritius belle mare beach.jpg",
  "artist": "Arne Müseler",
  "lic": "CC BY-SA 3.0 de",
  "page": "https://commons.wikimedia.org/wiki/File:Mauritius_belle_mare_beach.jpg"
 },
 "flicenflac": {
  "src": "img/flicenflac.jpg",
  "title": "Flic en Flac beach .jpg",
  "artist": "Gavish Barosee",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Flic_en_Flac_beach_.jpg"
 },
 "casela": {
  "src": "img/casela.jpg",
  "title": "Zebras in Casela Nature Parks, Mauritius.jpg",
  "artist": "7oanna",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Zebras_in_Casela_Nature_Parks,_Mauritius.jpg"
 },
 "blueday": {
  "src": "img/blueday.jpg",
  "title": "Blue Bay Mauritius 2014.jpg",
  "artist": "GrandEscogriffe",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Blue_Bay_Mauritius_2014.jpg"
 },
 "aigrettes": {
  "src": "img/aigrettes.jpg",
  "title": "Ile aux Aigrettes - Mauritius.jpg",
  "artist": "Abu Shawka",
  "lic": "CC0",
  "page": "https://commons.wikimedia.org/wiki/File:Ile_aux_Aigrettes_-_Mauritius.jpg"
 },
 "triolet": {
  "src": "img/triolet.jpg",
  "title": "Triolet,Maheswarnath Mandir.JPG",
  "artist": "Karsten Ratzke",
  "lic": "CC0",
  "page": "https://commons.wikimedia.org/wiki/File:Triolet,Maheswarnath_Mandir.JPG"
 },
 "pouce": {
  "src": "img/pouce.jpg",
  "title": "Le Pouce - Mauritius 13.jpg",
  "artist": "carrotmadman6 from Mauritius",
  "lic": "CC BY 2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Le_Pouce_-_Mauritius_13.jpg"
 },
 "lionmtn": {
  "src": "img/lionmtn.jpg",
  "title": "Lion Mountain von Mahebourg aus 2.JPG",
  "artist": "Happolati",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Lion_Mountain_von_Mahebourg_aus_2.JPG"
 },
 "cratercasela": {
  "src": "img/cratercasela.jpg",
  "title": "Ile aux Benitiers 2021.JPG",
  "artist": "Happolati",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Ile_aux_Benitiers_2021.JPG"
 },
 "grisgris": {
  "src": "img/grisgris.jpg",
  "title": "Gris gris.jpg",
  "artist": "Maral10",
  "lic": "Public domain",
  "page": "https://commons.wikimedia.org/wiki/File:Gris_gris.jpg"
 },
 "rochester": {
  "src": "img/rochester.jpg",
  "title": "Rochester Falls - panoramio.jpg",
  "artist": "Sualkdd",
  "lic": "CC BY-SA 3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Rochester_Falls_-_panoramio.jpg"
 },
 "souffleur": {
  "src": "img/souffleur.jpg",
  "title": "2006-10-04 Le Souffleur, Mauritius.jpg",
  "artist": "Hansueli Krapf",
  "lic": "CC BY-SA 3.0",
  "page": "https://commons.wikimedia.org/wiki/File:2006-10-04_Le_Souffleur,_Mauritius.jpg"
 },
 "ambre": {
  "src": "img/ambre.jpg",
  "title": "Ile dAmbre (3045560208).jpg",
  "artist": "mwanasimba from La Réunion",
  "lic": "CC BY-SA 2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Ile_dAmbre_(3045560208).jpg"
 },
 "esny": {
  "src": "img/esny.jpg",
  "title": "Pointe d'Esny (Grand Port District).jpg",
  "artist": "Gavish Barosee",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Pointe_d%27Esny_(Grand_Port_District).jpg"
 },
 "lafayette": {
  "src": "img/lafayette.jpg",
  "title": "2011-06-26 11-43-37 Mauritius Flacq Poste de Flacq 8hl.JPG",
  "artist": "Hansueli Krapf",
  "lic": "CC BY-SA 3.0",
  "page": "https://commons.wikimedia.org/wiki/File:2011-06-26_11-43-37_Mauritius_Flacq_Poste_de_Flacq_8hl.JPG"
 },
 "7cascades": {
  "src": "img/7cascades.jpg",
  "title": "Tamarind Wasserfall unterer Bereich 2019-09-30 7.jpg",
  "artist": "Z thomas",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Tamarind_Wasserfall_unterer_Bereich_2019-09-30_7.jpg"
 },
 "maconde": {
  "src": "img/maconde.jpg",
  "title": "Maconde Point in Baie-du-Cap.jpg",
  "artist": "Gavish Barosee",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Maconde_Point_in_Baie-du-Cap.jpg"
 },
 "ferney": {
  "src": "img/ferney.jpg",
  "title": "Hyophorbe lagenicaulis bottle palms - Vallee de Ferney Mauritius 1.jpg",
  "artist": "S Molteno",
  "lic": "CC0",
  "page": "https://commons.wikimedia.org/wiki/File:Hyophorbe_lagenicaulis_bottle_palms_-_Vallee_de_Ferney_Mauritius_1.jpg"
 },
 "mareauxvacoas": {
  "src": "img/mareauxvacoas.jpg",
  "title": "Mare aux Vacoas Mauritius 2019-09-28.jpg",
  "artist": "Z thomas",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mare_aux_Vacoas_Mauritius_2019-09-28.jpg"
 },
 "belombre": {
  "src": "img/belombre.jpg",
  "title": "Bel Ombre Mauritius.jpg",
  "artist": "JavedJoe",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Bel_Ombre_Mauritius.jpg"
 },
 "rodrigues": {
  "src": "img/rodrigues.jpg",
  "title": "Rodrigues CalcareniticShore.jpg",
  "artist": "B.navez",
  "lic": "CC BY-SA 3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Rodrigues_CalcareniticShore.jpg"
 },
 "macchabee": {
  "src": "img/macchabee.jpg",
  "title": "Black River Gorge.jpg",
  "artist": "Rod Waddington",
  "lic": "CC BY-SA 2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Black_River_Gorge.jpg"
 },
 "mahebourgmkt": {
  "src": "img/mahebourgmkt.jpg",
  "title": "Mahebourg Street (16205715731).jpg",
  "artist": "Mark Fischer",
  "lic": "CC BY-SA 2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mahebourg_Street_(16205715731).jpg"
 },
 "signal": {
  "src": "img/signal.jpg",
  "title": "Port Louis Skyline.JPG",
  "artist": "Thierry",
  "lic": "CC BY-SA 3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Port_Louis_Skyline.JPG"
 },
 "car_celerio": {
  "src": "img/car_celerio.jpg",
  "title": "2017 Suzuki Celerio SZ4 Automatic 1.0 Front.jpg",
  "artist": "Vauxford",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:2017_Suzuki_Celerio_SZ4_Automatic_1.0_Front.jpg"
 },
 "car_swift": {
  "src": "img/car_swift.jpg",
  "title": "2018 Suzuki Swift SZ5 Boosterjet SHVS 1.0 Front.jpg",
  "artist": "Vauxford",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:2018_Suzuki_Swift_SZ5_Boosterjet_SHVS_1.0_Front.jpg"
 },
 "car_picanto": {
  "src": "img/car_picanto.jpg",
  "title": "2017 Kia Picanto GT-Line S 1.2 Front.jpg",
  "artist": "Vauxford",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:2017_Kia_Picanto_GT-Line_S_1.2_Front.jpg"
 },
 "car_i10": {
  "src": "img/car_i10.jpg",
  "title": "2023 Hyundai i10 N Line 1X7A1553.jpg",
  "artist": "Alexander-93",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:2023_Hyundai_i10_N_Line_1X7A1553.jpg"
 },
 "car_yaris": {
  "src": "img/car_yaris.jpg",
  "title": "Toyota Yaris GR im Kanton Schaffhausen (2026).jpg",
  "artist": "JoachimKohler-HB",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Toyota_Yaris_GR_im_Kanton_Schaffhausen_(2026).jpg"
 },
 "car_vitz": {
  "src": "img/car_vitz.jpg",
  "title": "2017-2020 Toyota Vitz Hybrid F rear.jpg",
  "artist": "TTTNIS",
  "lic": "CC0",
  "page": "https://commons.wikimedia.org/wiki/File:2017-2020_Toyota_Vitz_Hybrid_F_rear.jpg"
 },
 "car_rush": {
  "src": "img/car_rush.jpg",
  "title": "2024 Toyota Rush GR Sport (Indonesia) front view.jpg",
  "artist": "Andra Febrian",
  "lic": "CC0",
  "page": "https://commons.wikimedia.org/wiki/File:2024_Toyota_Rush_GR_Sport_(Indonesia)_front_view.jpg"
 },
 "car_ertiga": {
  "src": "img/car_ertiga.jpg",
  "title": "Moscow, Suzuki Ertiga, June 2025 04.jpg",
  "artist": "Retired electrician",
  "lic": "CC0",
  "page": "https://commons.wikimedia.org/wiki/File:Moscow,_Suzuki_Ertiga,_June_2025_04.jpg"
 },
 "car_creta": {
  "src": "img/car_creta.jpg",
  "title": "HYUNDAI CRETA , iX25 (GS,GC) China (9).jpg",
  "artist": "Dinkun Chen",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:HYUNDAI_CRETA_,_iX25_(GS,GC)_China_(9).jpg"
 },
 "car_baleno": {
  "src": "img/car_baleno.jpg",
  "title": "2017 Suzuki Baleno SZ3 Dualjet 1.2 Front.jpg",
  "artist": "Vauxford",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:2017_Suzuki_Baleno_SZ3_Dualjet_1.2_Front.jpg"
 },
 "car_corolla": {
  "src": "img/car_corolla.jpg",
  "title": "2018 Toyota Corolla (ZRE172R) Ascent sedan (2018-11-02) 02.jpg",
  "artist": "EurovisionNim",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:2018_Toyota_Corolla_(ZRE172R)_Ascent_sedan_(2018-11-02)_02.jpg"
 },
 "car_hero": {
  "src": "img/car_hero.jpg",
  "title": "Highway traffic jam, suburbs of Port Louis - panoramio.jpg",
  "artist": "pyraniton",
  "lic": "CC BY 3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Highway_traffic_jam,_suburbs_of_Port_Louis_-_panoramio.jpg"
 },
 "pontnaturel": {
  "src": "img/grisgris_0_alt.jpg",
  "title": "2006-10-08 Gris Gris Beach, Mauritius.jpg",
  "artist": "Hansueli Krapf",
  "lic": "CC BY-SA 3.0",
  "page": "https://commons.wikimedia.org/wiki/File:2006-10-08_Gris_Gris_Beach,_Mauritius.jpg",
  "note": "Similar view: the wild south coast at Gris Gris"
 },
 "cambuse": {
  "src": "img/blueday_3_alt.jpg",
  "title": "2006-10-04 Blue Bay, Mauritius 2.jpg",
  "artist": "Hansueli Krapf",
  "lic": "CC BY-SA 3.0",
  "page": "https://commons.wikimedia.org/wiki/File:2006-10-04_Blue_Bay,_Mauritius_2.jpg",
  "note": "Similar view: the south-east coast near Blue Bay"
 },
 "vallee": {
  "src": "img/chamarel_0_alt.jpg",
  "title": "Mauritius Seven-Coloured-Earths-01.jpg",
  "artist": "CEphoto, Uwe Aranas",
  "lic": "CC BY-SA 3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mauritius_Seven-Coloured-Earths-01.jpg",
  "note": "Similar view: coloured earth at Chamarel"
 },
 "eaubleue": {
  "src": "img/alexandra_1_alt.jpg",
  "title": "Alexandra Falls Mauritius 2019-09-28 4.jpg",
  "artist": "Z thomas",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Alexandra_Falls_Mauritius_2019-09-28_4.jpg",
  "note": "Similar view: a central-plateau waterfall"
 },
 "bassinblanc": {
  "src": "img/mareauxvacoas_2_alt.jpg",
  "title": "Mare aux Vacoas Mauritius 2019-09-28 6.jpg",
  "artist": "Z thomas",
  "lic": "CC BY-SA 4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mare_aux_Vacoas_Mauritius_2019-09-28_6.jpg",
  "note": "Similar view: a central-plateau lake"
 }
};
