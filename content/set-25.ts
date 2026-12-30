// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set25 = [
  prompt("goat-breed", "A breed of goat", "Any recognized or traditional breed of domestic goat, from any country. Wild goats and other species do not count.", `
h | Nubian | anglo-nubian; nubians; mini nubian; miniature nubian | Long floppy ears and a loud voice make it hard to forget.
h | Boer | boer goat; south african boer; boerbok; spotted boer; africander; afrikaner | The white and red meat goat from South Africa, now farmed worldwide.
h | Pygmy | pygmy goat; african pygmy; american pygmy; cameroon dwarf; cameroon goat; dwarf goat | A petting-zoo favorite that many clinics see as a pet.
h | Nigerian Dwarf | nigerian; nigerian dwarf goat; ND goat; ND; ND dwarf | A small dairy goat with rich milk, very popular on hobby farms.
p | Fainting goat | tennessee fainting goat; myotonic goat; myotonic; tennessee myotonic; wooden leg goat; texas wooden leg; stiff-legged goat; nervous goat; fainter; scare goat; tennessee goat; tennessee fainting; wooden leg; fainting | Its muscles lock when startled, and the videos made it the clever pick.
m | Saanen | british saanen; saanen goat; white swiss goat; gessenay; xinong saanen | A big white Swiss dairy goat known for heavy milk production.
m | Alpine | french alpine; american alpine; alpine goat; alpine dairy goat; alpine chamoisee; alpine polychrome; chamoisee | An upright-eared dairy goat found on many commercial milk farms.
m | LaMancha | american lamancha; la mancha; lamancha goat; munchies; mini lamancha | Its tiny ears make first-time owners think they were cut off.
m | Toggenburg | togg; toggenburger; british toggenburg; dutch toggenburg | A brown Swiss goat with white face stripes and a very old herd book.
m | Angora | angora goat; mohair goat; turkish angora goat; australian heritage angora; australian heritage | Grows mohair, while angora wool confusingly comes from rabbits.
m | Oberhasli | oberhasli goat; swiss alpine; oberhasli-brienzer; chamois colored goat; chamois coloured; mini oberhasli; miniature oberhasli; oberian | A bay goat with black points that US breeders once called Swiss Alpine.
m | Kiko | kiko goat; new zealand kiko | Bred in New Zealand from feral does for hardiness, and its name means meat.
m | Spanish goat | spanish; brush goat; scrub goat; spanish meat goat; briar goat; spanish meat; brush; scrub | Descends from goats that Spanish settlers brought to the Americas.
m | Cashmere | cashmere goat; pashmina goat; australian cashmere | Fine undercoat matters more than pedigree, so it is often called a type.
m | Kinder | kinder goat | A cross of Nubian and Pygmy that became a breed for milk and meat.
z | Pygora | pygora goat | Combines Pygmy size with Angora fleece, and the name gives it away.
z | Savanna | savanna goat; savannah; south african savanna; white savanna | A white South African meat goat often overshadowed by the Boer.
z | Kalahari Red | kalahari; kalahari red goat; kalahari reds | A solid red meat goat whose color hides it from predators.
z | Sable | sable saanen; sable goat | The colored version of the Saanen, with its own US herd book.
z | Nigora | nigora goat | A small fiber goat made from Nigerian Dwarf and Angora lines.
z | Valais Blackneck | valais black neck; valaisian blackneck; walliser schwarzhalsziege; col noir du valais; glacier goat; valais goat; valais blackneck goat; vallesana | Black in front and white behind, as if dipped in ink.
z | Bagot | bagot goat | A rare English goat that lived for centuries in a Staffordshire park.
z | British Alpine | british alpine goat | A black and white dairy goat developed in England.
z | Arapawa | arapawa goat; arapaoa; arapawa island goat | Survived on a New Zealand island after residents fought its removal.
z | San Clemente Island goat | san clemente; san clemente goat; san clemente island | Removed from a US Navy island and now critically rare.
z | Jamnapari | jamunapari; jamnapari goat; jamna pari; etawah; jamunapari goat | A tall, Roman-nosed Indian breed that helped shape the Nubian.
z | Beetal | beetal goat; bital; lahori goat; amritsari | A large Punjabi dairy goat kept across India and Pakistan.
z | Black Bengal | bengal goat; black bengal goat; bengal | Small, prolific and prized for leather in Bangladesh.
z | Barbari | barbari goat | A small, spotted, upright-eared goat of northern India and Pakistan.
z | West African Dwarf | west african dwarf goat; WAD goat; djallonke goat; fouta djallon; african dwarf | Known to researchers for its tolerance of trypanosomes.
z | Damascus | damascus goat; shami; shami goat; aleppo goat; aleppo; chami; damascene; halep; baladi; damascus shami | Its extreme Roman nose has gone viral more than once.
z | Girgentana | girgentana goat; agrigentana | A Sicilian goat with tall horns twisted like corkscrews.
z | Icelandic goat | icelandic; settlement goat; settlement | A small, isolated population that dates back to Norse settlement.
z | Maltese goat | maltese | Unpasteurized milk from Malta's goats revealed the source of Malta fever.
z | Irish goat | old irish goat; irish; old irish | A shaggy landrace whose feral herds still roam in Ireland.
z | British Primitive | old english goat; english goat; cheviot goat; old british goat; british landrace goat; british primitive goat; old english; cheviot | The hardy type seen in feral herds of northern Britain.
z | Murciana-Granadina | murcia-granada; murciana; granadina; murciana granadina goat; murcian; murciano-granadina; murciene; murcien; royal murciana | A dark Spanish dairy goat behind Murcia al Vino cheese.
z | Malagueña | malaga goat; malaguena goat; malagena | A red-coated dairy goat of southern Spain.
z | Canary Island goat | canarian goat; canary island; canaria goat; agrupacion caprina canaria | Covers the dairy goats that islanders kept long before the Spanish came.
z | Majorera | fuerteventura; majorera goat | The best-known Canary goat, whose milk makes Majorero cheese.
o | Palmera | palmera goat | A reddish goat from the steep island of La Palma.
o | Tinerfeña | tinerfeno; tinerfena goat; tenerife goat | Tenerife has a wet-north type and a dry-south type.
z | Changthangi | changthangi goat; changpa; ladakh pashmina goat; kashmir goat; pashmina | High Himalayan plateaus grow its famous pashmina undercoat.
z | Tennessee Meat Goat | tennessee meat; TMG | A heavier meat line selected from stiff-legged fainting stock.
z | TexMaster | texmaster goat; tex master; texmaster meat goat | A Texas meat goat developed from Boer and Tennessee Meat Goat lines.
z | Red Sokoto | sokoto red; maradi; maradi goat; red sokoto goat; maradi red | Its skins became the original Morocco leather.
z | Miniature Silky Fainting Goat | silky goat; silky fainting goat; miniature silky; mini silky; miniature silky fainting; silky | A long-haired show goat with bangs like a Silky Terrier.
z | Miniature dairy goat | mini alpine; mini saanen; mini togg; mini toggenburg; mini dairy goat; mini goat; mini nigerian | Standard dairy does crossed to Nigerian Dwarf bucks for small yards.
z | Peacock goat | pfauenziege; peacock; pfauen goat | A rare Swiss goat with dark boots, not colorful feathers.
z | Poitou | poitevine; poitevin; poitou goat; chevre poitevine | A dark brown French dairy goat with a white belly.
z | Rove | rove goat; chevre du rove; rove goat of provence | Twisted horns mark this goat from the hills near Marseille.
z | Corsican goat | corsican; corse; corsa | A long-haired island goat that grazes the maquis.
z | Pyrenean goat | pyrenean; pyrenees goat; chevre des pyrenees; pirenaica | A shaggy mountain breed, not the extinct Pyrenean ibex.
z | Norwegian goat | norwegian; norwegian dairy goat; norsk melkegeit; norwegian landrace; nordic goat | Its milk goes into Norway's sweet brown cheese.
z | Dutch Landrace | dutch landrace goat; nederlandse landgeit; dutch goat | Rescued from only a few animals in the 1950s.
z | Danish Landrace | danish landrace goat; danish goat | The old farm goat of Denmark, now kept by a few enthusiasts.
z | Swedish Landrace | swedish landrace goat; lantrasget; svensk lantras; swedish goat | A northern dairy goat with several rare local strains.
o | Jämtget | jamtget goat; jamt goat | A rare Swedish goat from Jamtland that was nearly lost.
z | Finnish Landrace | finnish landrace goat; finngoat; suomenvuohi; finnish goat | A cold-hardy white or gray milk goat from Finland.
z | Carpathian goat | carpathian; koza karpacka; carpatina | A long-haired mountain goat that Poland has worked to restore.
z | Australian Melaan | melaan; australian melaan goat | A black dairy goat developed in Australia.
z | Australian Brown | australian brown goat; australian all brown | A recent Australian dairy breed with a plain descriptive name.
o | Kalbian | kalbian goat | An Australian meat goat bred from hardy rangeland stock.
z | Australian Miniature Goat | australian miniature; miniature australian goat | Bred as a small pet and hobby animal in Australia.
z | Rangeland goat | australian rangeland; rangeland; bush goat | Feral-derived Australian goats that supply much of the export meat.
z | Auckland Island goat | auckland island | Taken from a subantarctic island before the wild herd was removed.
o | Sirohi | sirohi goat; ajmeri goat; devgarhi; parvatsari | A brown patched goat of dry Rajasthan.
o | Osmanabadi | osmanabadi goat | A mostly black goat from Maharashtra.
o | Malabari | malabari goat; tellicherry; tellicherry goat | Named for India's southwest coast and famous for multiple kids.
o | Kamori | kamori goat | A tall Pakistani dairy goat with very long speckled ears.
o | Surti | surati; surti goat; surat goat | A white dairy goat suited to backyards in western India.
o | Jakhrana | jakhrana goat | A black dairy goat from a small part of Rajasthan.
o | Marwari goat | marwari | Shares its name with a horse from the same desert region.
o | Chegu | chigu; chegu goat | Another pashmina producer from the high Himalaya.
o | Gaddi | guddi; gaddi goat; chamba; chamba goat; white himalayan goat | Moves up and down the Himalaya with Gaddi shepherds.
o | Zalawadi | zalawadi goat; jhalawadi; tara bakari | A black, screw-horned goat from Gujarat.
o | Kutchi | kachchhi; kutchi goat; kathiawari goat; kachhi goat | A Roman-nosed goat from the Kutch region.
o | Mehsana | mehsana goat; mehsani | A gray-black Gujarati goat with white at the base of the ears.
o | Attappady Black | attappadi black; attappady; attappady goat; attapadi | Kept by tribal communities in the hills of Kerala.
o | Assam Hill goat | assam hill | A small meat goat of rainy northeastern India.
o | Andaman local goat | andaman local; andaman goat | A small local goat of India's Andaman Islands.
o | Konkan Kanyal | konkan kanyal goat; kanyal | Bred for the humid coastal strip of western India.
o | Dera Din Panah | dera din panah goat; DDP goat | A big black goat from Pakistani Punjab.
o | Nachi | nachi goat; bikaneri goat; dancing goat | Its bouncing walk earned a name that means dancing.
o | Damani | damani goat | A black and tan dairy goat of northwestern Pakistan.
o | Kaghani | kaghani goat | A long-haired goat of the Kaghan Valley.
o | Kaachan | kaachan goat | A Pakistani goat kept for both milk and meat.
o | Vatani | vatani goat; afghan native black; afghan goat | The native black goat of Afghanistan.
o | Asmari | asmari goat; gujeri | An Afghan goat strong enough to carry packs over mountain trails.
o | Chappar | chappar goat; chapar | A small, hardy black goat of Sindh and Balochistan.
o | Teddy goat | teddy | A tiny, fast-breeding meat goat from Pakistan and Bangladesh.
o | Makhi Cheeni | makhi cheeni; beetal makhi cheeni; makhi cheeni goat | A brown-speckled Beetal strain popular at Pakistani shows.
o | Chyangra | chyangra goat; himalayan mountain goat | Nepal's cashmere goat of the high mountains.
o | Khari | khari goat; nepalese hill goat | The common hill goat across the middle mountains of Nepal.
o | Hejazi | hejazi goat; hijazi | A long-haired desert goat of the Arabian Peninsula.
o | Aradi | aradi goat; ardi; ardhi; aardi; aardiyah | A black Saudi goat, often with a pale muzzle.
o | Aswad | aswad goat | A Saudi goat whose Arabic name simply means black.
o | Yemen Mountain | yemen mountain goat; yemeni goat | A hill goat from the rugged highlands of Yemen.
o | Omani goat | ; omani | The general name for the native goats of Oman.
o | Aljabal Alakhdar | jabal akhdar; jebel akhdar; al jabal al akhdar | An Omani goat named for the Green Mountain.
o | Albatinah | batinah; al batinah; aamil | An Omani goat from the coastal plain northwest of Muscat.
o | Dhofari goat | dhofari | A small goat of southern Oman, where monsoon mist greens the hills.
o | Syrian Jabali | jabali; syrian mountain goat; mountain black goat; syrian black goat; syrian mountain | A black hill goat whose hair was woven into tents.
o | Mamber | mamber goat; palestinian black goat | A black, long-eared goat of the hills of the eastern Mediterranean.
o | Markhoz | iranian angora; markhoz goat; kurdish mohair goat; maraz | An Iranian mohair goat, easily confused with the wild markhor.
o | Raeini Cashmere | raini; raeini; raeini goat; kermani cashmere | Iran's best-known cashmere breed.
o | Hair goat | kil goat; anatolian black goat; adi keci; turkish hair goat; kil keci; anatolian black | The common black hill goat of Turkey.
o | Abaza | abaza goat; abkhasian; abkhazskaya | A Turkish dairy goat linked with the Caucasus region of Abkhazia.
o | Zaraibi | egyptian nubian; zaraiby; zaribi; egyptian zaraibi | An Egyptian dairy goat and a likely ancestor of the Nubian.
o | Sahelian goat | sahel goat; sahelian; peulh goat; fulani goat; sahel | Long legs suit it to walking the edge of the Sahara.
o | Sudan Desert goat | desert goat; sudanese desert; sudan desert; sudanese desert goat | Long-legged and hardy, it follows nomadic herds in dry western Sudan.
o | Barki goat | barki; egyptian barki | A small desert goat of Egypt's northwest coast, sharing its name with a sheep.
o | Somali goat | somali; short-eared somali; long-eared somali; abgal; short-eared somali goat | Mostly white, drought-tolerant and found across the Horn of Africa.
o | Galla | galla goat; boran goat | A white Kenyan goat kept by the Boran and other northern herders.
o | Benadir | benadir goat | A spotted milk and meat goat of southern Somalia.
o | Small East African goat | small east african; SEA goat; east african goat | The everyday village goat from Uganda to Tanzania.
o | Abergelle | abergelle goat | A small reddish goat of the northern Ethiopian highlands.
o | Afar goat | afar; adal; danakil goat; abyssinian short-eared; danakil | Named for the Afar people of the Danakil lowlands.
o | Agew | agew goat | An Ethiopian goat named for the Agew people of the highlands.
o | Attaouia | attaouia goat | A Moroccan breed named for a town near Marrakesh.
o | Arsi-Bale | arsi bale goat | A hairy highland goat of southern Ethiopia.
o | Tswana goat | tswana | An indigenous, hardy meat goat of Botswana.
o | Matabele goat | matabele; ndebele goat | A larger native goat from southwestern Zimbabwe.
o | Mashona goat | mashona; small east african zimbabwe goat | The smaller native goat of eastern Zimbabwe.
o | Nguni goat | nguni; mbuzi | A multicolored native goat, better known by its cattle namesake.
o | Tankwa goat | tankwa | A feral-origin South African goat found in the Karoo desert.
o | Garganica | garganica goat | A black, long-haired goat from Italy's Gargano promontory.
o | Orobica | orobica goat; valgerola | A long-coated goat from the mountains above Bergamo.
o | Frisa Valtellinese | frisa; frontalasca; valtellina goat | A black goat with white face stripes from Lombardy.
o | Bionda dell'Adamello | bionda; adamello blond; blond adamello | A fawn goat of the Val Camonica in northern Italy.
o | Nera Verzasca | verzasca; nera di verzasca; verzaschese; verzasca goat | A jet-black Swiss goat that stays outdoors most of the year.
o | Appenzell goat | appenzell; appenzeller goat; appenzeller; appenzellerziege; chevre d appenzell | A long-haired white dairy goat from eastern Switzerland.
o | Grisons Striped | grisons striped goat; bundner strahlenziege; bundner; grisons goat | A black Swiss goat with bright white facial stripes.
o | Capra Grigia | capra grigia; grigia | A gray Swiss goat only recently recognized as a breed.
o | Stiefelgeiss | booted goat; stiefelgeiss goat; stiefel goat | The name means booted goat, for its dark lower legs.
o | Jonica | ionica; jonica goat | A dairy goat from the heel of Italy.
o | Messinese | messinese goat; nebrodi goat; capra dei nebrodi | A free-ranging goat of Sicily's Nebrodi mountains.
o | Argentata dell'Etna | silver etna; argentata; etna silver | Silver-gray hair suits its home on a volcano.
o | Sarda | sardinian goat; sarda goat; sardinian | The leading goat of an island better known for sheep.
o | Aspromonte goat | aspromonte; aspromontana; capra dell aspromonte | Grazes the rugged southern tip of mainland Italy.
o | Valdostana | valdostana goat; aosta goat | Taken to traditional goat-pushing contests in the Aosta Valley.
o | Red Mediterranean | derivata di siria; rossa mediterranea; mediterranean red; red syrian | A red Sicilian dairy goat with Syrian ancestry.
o | Payoya | payoya goat; montejaquena | A cheese goat from the mountains near Cadiz.
o | Florida goat | florida; florida sevillana; cordobesa | A spotted dairy goat from Seville, not from the US state.
o | Verata | verata goat | An Extremaduran goat with twisted horns.
o | Retinta goat | retinta; retinta extremena | A dark red meat and milk goat from western Spain.
o | Blanca Celtiberica | celtiberica; blanca celtiberica goat; celtiberian | A white goat raised for kid meat in dry eastern Spain.
o | Blanca Andaluza | white andalusian goat; blanca andaluza goat | A large white goat of the Andalusian mountains.
o | Agrupación de las Mesetas | mesetas goat; de las mesetas | A Spanish dairy goat of the dry central plateau.
o | Azpi Gorri | azpi gorri goat; azpigorri | Its Basque name points to a red underside.
o | Bermeya | bermeya goat | A rare reddish goat from Asturias.
o | Serrana goat | serrana; portuguese serrana; serrana portuguesa | The most numerous dairy goat of Portugal.
o | Serpentina | serpentina goat; castelhana | A white Portuguese goat with a black stripe down its back.
o | Charnequeira | charnequeira goat; machuna | A red Portuguese goat from the heathlands.
o | Algarvia | algarvia goat; algarve goat | A white goat with brown flecks from Portugal's south coast.
o | Massif Central goat | massif central; chevre du massif central | A French regional population rebuilt by local breeders.
o | Lorraine goat | chevre de lorraine; lorraine | A gray, long-haired goat of northeastern France.
o | German Improved Fawn | german fawn; bunte deutsche edelziege; german fawn goat; deutsche edelziege; german improved; erzgebirge; frankonian goat | The brown dairy goat of Germany, merged from regional strains.
o | German Improved White | german white; weisse deutsche edelziege; german white goat | A Saanen-based dairy goat bred in Germany.
o | Thuringian | thuringian forest goat; thuringer wald ziege; thuringian goat | A chocolate goat with Toggenburg-like white markings.
o | Belgian Fawn | belgian fawn goat | One of several rare local goats in Belgium.
o | Flemish goat | flemish | An old goat of Flanders that nearly disappeared.
o | Kempic | kempense; campine goat; kempen goat; kempic goat; campine | A Belgian dairy goat named for the sandy Kempen region.
o | Pinzgauer goat | pinzgauer; pinzgau goat | A large-horned Austrian goat that shares its name with cattle.
o | Tauernscheck | tauernschecken; tauern pied; tauernschecken goat; tauernsheck | A boldly patched goat from the Austrian Alps.
o | White Shorthaired | czech white shorthaired; white shorthair goat; czech white | A leading dairy goat of the Czech Republic.
o | Brown Shorthaired | brown shorthair; czech brown shorthaired; brown shorthair goat; czech brown | A brown Czech dairy goat with a black back stripe.
o | Banatian White | banat white; banat goat; alba de banat | A white dairy goat of western Romania.
o | Hungarian Improved | hungarian improved goat; hungarian goat | A dairy goat from Hungary, little known elsewhere.
o | Göingeget | goinge; goinge goat; goingeget goat | A rare native goat of southern Sweden.
o | Bilberry goat | bilberry | An isolated feral herd near Waterford in Ireland.
o | Balkan goat | domestic balkan; balkan; domestic balkan goat | A group of hardy hill goats from the western Balkans.
o | Hasi goat | hasi; has goat | A red goat from the Has region of Albania and Kosovo.
o | Albanian goat | albanian; albanian native goat | The local goats of Albania graze steep scrub for milk and meat.
o | Drežnica goat | dreznica; drezniska | A rare Slovenian goat from the Alps above the Soca valley.
o | Bulgarian goat | ; bulgarian; bulgarian native goat | The general name for the native goats of Bulgaria.
o | Kalofer goat | kalofer; kalofer long-haired goat | A Bulgarian goat with a very long coat from the town of Kalofer.
o | Bulgarian Screw-horned goat | bulgarian screw-horned; screw-horned goat; vitosha goat | A rare native goat with horns twisted like a corkscrew.
o | Bulgarian White Dairy | bulgarian white; bulgarian white dairy goat | A white milk goat bred by crossing local Bulgarian does with Saanens.
o | Skopelos goat | skopelos | A reddish dairy goat from the island of Skopelos in Greece.
o | Greek goat | eghoria; indigenous greek goat; greek native goat | The hardy native goat that supplies much of the milk of Greece.
o | Kri-kri | cretan goat; agrimi; cretan ibex; cretan | A feral goat of Crete, long mistaken for a wild ibex.
o | Don goat | don; pridonskaya; pridon | A Russian down goat used for knitted shawls.
o | Orenburg | orenburg goat; orenburgskaya | Its fine down makes shawls said to pass through a ring.
o | Altai Mountain goat | altai mountain; altai; gorno-altai goat; altai mountain down goat | A dark cashmere-type goat from southern Siberia.
o | Russian White | russian white goat; russian dairy goat | A Saanen-influenced dairy goat from Russia.
o | Uzbek Black | uzbek black goat; uzbek goat | A Central Asian down goat with a plain name.
o | Mongolian Cashmere | mongolian goat; mongolian native goat | Millions of these goats supply much of the world's cashmere.
o | Inner Mongolian Cashmere | inner mongolia cashmere; inner mongolian goat | A Chinese breed whose fine white down supplies much of the trade.
o | Gobi Gurvan Saikhan | gobi goat | A Mongolian cashmere breed from the Gobi Desert.
o | Liaoning Cashmere | liaoning; liaoning goat | A high-yielding Chinese cashmere breed.
o | Hexi Cashmere | hexi; hexi goat | Lives in the dry Hexi corridor of northwestern China.
o | Chengde Polled | chengde polled goat; chengde; yanshan polled goat | A naturally hornless Chinese goat from northern Hebei.
o | Xinjiang goat | xinjiang | Gives fiber, meat and milk in China's far northwest.
o | Huaitoutala | huaitoutala goat | A Chinese fiber goat from high, dry Qinghai.
o | Zhiwulin Black | zhiwulin; zhiwulin black goat | A Chinese goat from Shaanxi kept for fiber and meat.
o | Zhongwei | zhongwei goat; chungwei; chung-wei | A Chinese goat whose curly kid pelts were once exported.
o | Jining Gray | jining grey; qingshan; jining gray goat; green goat | Raised for patterned kid pelts and very large litters.
o | Huanghuai | huanghuai goat; huaipi; huai goat | A prolific white goat of China's eastern plains.
o | Xuhuai | xuhai; xuhuai goat | A white Chinese goat from northern Jiangsu.
o | Haimen | haimen goat; yangtze river delta white goat; yangtze delta white | Its stiff hair goes into fine Chinese writing brushes.
o | Nanjiang Yellow | nanjiang yellow goat; nanjiang; nanjiang brown | A modern Chinese meat breed developed in Sichuan.
o | Chengdu Brown | chengdu grey; chengdu brown goat; chengdu ma goat; chengdu | A coppery dairy and meat goat from Sichuan.
o | Laoshan | laoshan goat; laoshan dairy goat; loashan | A Chinese dairy goat with Saanen ancestry.
o | Guanzhong | guanzhong dairy goat; guanzhong goat | A main dairy goat of Shaanxi province.
o | Hailun | hailun goat | A dairy goat of cold Heilongjiang in northeastern China.
o | Hongtong | hongtong goat | A Chinese dairy goat from Hongdong County in Shanxi.
o | Leizhou | leizhou goat | A black goat adapted to the hot, wet Leizhou Peninsula of southern China.
o | Duan goat | duan; du an | A goat from the limestone hills of Guangxi in southern China.
o | Korean Black goat | korean black; korean native goat; heugyeomso; korean native black goat | Raised for meat and traditional health tonics in Korea.
o | Tokara | tokara goat; yagishima | A tiny native goat from the Tokara Islands of southern Japan.
o | Shiba goat | shiba; japanese shiba goat; japanese shiba | A small Japanese goat used widely in reproductive research.
o | Japanese Saanen | japanese saanen goat | Japan graded up its native goats with imported Saanens to make this one.
o | Kambing Katjang | katjang; kacang; kambing kacang; kacang goat; malaysian goat; indonesian goat | The small native goat of Malaysia and Indonesia.
o | Etawah Grade | peranakan etawah; etawa; PE goat; etawah crossbred | An Indonesian dual-purpose goat with Jamnapari blood.
o | Boerawa | boerawa goat | A Boer cross developed in Indonesia for more meat.
o | Boerka | boerka goat | An Indonesian cross of the Boer and the small Kacang goat.
o | Philippine goat | philippine; philippine native goat | The small native goat of the Philippine islands.
o | Dadiangas | dadiangas goat | A dairy-type goat named for the old name of General Santos City.
o | Bach Thao | bach thao goat; vietnamese goat | A black and white dual-purpose goat of Vietnam.
o | Co goat | co; vietnamese grass goat | The small native goat of Vietnam, whose name means grass.
o | Moxotó | moxoto goat; black back goat | A pale Brazilian goat with a black face stripe and back.
o | Canindé | caninde goat | A black Brazilian goat with pale belly markings.
o | Repartida | repartida goat | Dark in front and pale behind, from northeastern Brazil.
o | Azul goat | azul; brazilian azul | A blue-gray landrace from Brazil's dry northeast.
o | Graúna | grauna goat | A solid black goat from the dry northeast of Brazil.
o | Bhuj | bhuj goat | A Brazilian goat whose name comes from a town in Gujarat, India.
o | Criollo goat | criollo; creole goat; creole; crioulo; colombian criollo; chue; crioula | Descends from colonial goats across Latin America and the Caribbean.
o | Neuquén Criollo | neuquen criollo goat; neuquen | Herders walk this Patagonian goat up to Andean summer pastures.
o | Taiwan Black goat | formosa goat; taiwan black; taiwanese goat | A small black native goat of Taiwan.
o | Santandereana | santandereana goat; santander goat | A Colombian criollo goat from the state of Santander.
o | Iranian goat | black iranian goat; iranian; native iranian goat; persian goat | The general name for the black hair goats native to Iran.
o | Mahabadi | mahabadi goat | A Kurdish dairy and meat goat of northwestern Iran.
o | Khalkhali | khalkhali goat | Comes from the mountains around Khalkhal in northwestern Iran.
o | Lori goat | lori; lori goats | A hill goat of the Lorestan region of western Iran.
o | Adani goat | adani | A dairy goat of the hot Persian Gulf coast around Bushehr.
o | Najdi goat | najdi | A desert dairy goat of Arabia and southwestern Iran.
q | Golden Guernsey | guernsey; golden guernsey goat; british guernsey; guernsey goat; royal golden guernsey; miniature guernsey | Miriam Milbourne kept her golden herd alive on Guernsey through the German occupation. In 2024 King Charles III gave the breed a royal title.
x | Ibex | alpine ibex; nubian ibex; siberian ibex; pyrenean ibex; bouquetin | Ibex are wild goat species, not a domestic breed.
x | Mountain goat | rocky mountain goat; oreamnos americanus; oreamnos | The North American mountain goat is a separate wild species, not a breed.
x | Markhor | capra falconeri | The markhor is a wild species with corkscrew horns.
x | Bezoar | bezoar ibex; wild goat; capra aegagrus; pasang | This is the wild ancestor of domestic goats, not a breed.
x | Merino | dorper; suffolk; katahdin; barbados blackbelly; jacob; valais blacknose; shetland | That is a sheep breed.
x | Jersey | holstein; brown swiss; ayrshire | That is a cattle breed.
`),
  prompt("dog-head-tilt-balance-cause", "A cause of a head tilt or loss of balance in dogs", "Problems of the ear, brain or nerves, poisons, drugs and whole-body illness all count. Other signs that appear alongside do not.", `
h | Idiopathic vestibular disease | old dog vestibular disease; old dog vestibular syndrome; geriatric vestibular disease; peripheral vestibular disease; vestibular disease; vestibular; canine idiopathic vestibular syndrome; old dog; peripheral vestibular syndrome; IVD; idiopathic; acute vestibular syndrome; geriatric vestibular; canine vestibular disease; bilateral vestibular disease; vestibular disorder; inner ear problem | The sudden old-dog version that looks like a stroke and usually fades.
h | Ear infection | inner ear infection; otitis interna; otitis media; middle ear infection; otitis media-interna; otitis; labyrinthitis; otitis media and interna; otitis media interna; inner ear disease; middle ear disease; ear disease; bacterial otitis; pseudomonas; pseudomonas ear infection; staph; staphylococcus; staph infection; middle and inner ear infection; malignant otitis | Infection that reaches the inner ear upsets the balance organs directly.
h | Stroke | cerebrovascular accident; CVA; cerebellar infarct; ischemic stroke; brain infarct; vascular accident; cerebellar stroke; cerebrovascular disease; infarct; ischemic infarct; brain bleed; TIA; transient ischemic attack; hemorrhagic stroke; infarction; vascular event; brainstem infarct; rostral cerebellar artery infarct; stroke in cerebellum; stroke in the cerebellum | Cerebellar infarcts are a favorite site of stroke in dogs.
h | Brain tumor | intracranial neoplasia; brain neoplasia; brain cancer; intracranial tumor; cerebellar tumor; brainstem tumor; tumor; cancer; neoplasia; brain mass; cerebellopontine angle tumor | A slow, worsening tilt in an older dog raises this worry.
h | Trauma | head trauma; head injury; traumatic brain injury; hit by car; TBI; concussion; skull fracture; brain injury; basilar skull fracture; HBC; temporal bone fracture; injury; petrous temporal bone fracture; bulla fracture; blow to the head | A blow can damage the inner ear, the brainstem or both.
p | Metronidazole toxicosis | metronidazole; flagyl; metronidazole overdose; flagyl toxicosis; antibiotic toxicosis | An everyday diarrhea drug that can cause central vestibular signs.
m | Hypothyroidism | low thyroid; underactive thyroid; thyroid disease; myxedema; hypothyroid; hypothyroid neuropathy | A treatable hormone cause that can affect nerves or brain vessels.
m | Meningoencephalitis | encephalitis; meningitis; brain inflammation; brain infection; meningoencephalitis of unknown origin; MUO; MUE; meningoencephalitis of unknown etiology; CNS inflammation; inflammatory brain disease; meningoencephalomyelitis; noninfectious meningoencephalitis; immune-mediated encephalitis; inflammation; SRMA; steroid-responsive meningitis-arteritis; steroid responsive meningitis; autoimmune disease; immune-mediated disease | Inflammation often hits the brainstem, where balance signals are processed.
m | Canine distemper | distemper virus; CDV; distemper encephalitis; old dog encephalitis; distemper | The virus strips myelin and has a liking for the cerebellum.
m | Cerebellar hypoplasia | underdeveloped cerebellum; cerebellar malformation; cerebellar vermis hypoplasia; dandy-walker malformation; dandy-walker; cerebellar aplasia | Wobbly from the first steps, but the signs do not get worse.
m | Cerebellar disease | cerebellar lesion; cerebellar ataxia; cerebellar disorder; cerebellar damage; cerebellar dysfunction; cerebellitis | The cerebellum fine-tunes movement, and damage there can even reverse a tilt.
m | Central vestibular disease | central vestibular syndrome; central vestibular; brainstem lesion; brainstem disease; brain lesion; brain disease; paradoxical vestibular syndrome; paradoxical vestibular disease; paradoxical vestibular | Trouble in the brainstem or cerebellum, rather than the ear, upsets balance.
m | Congenital vestibular disease | congenital vestibular syndrome; puppy vestibular disease; inherited vestibular disease; congenital; birth defect; vestibular disease of dobermans | Puppies of some breeds tilt from a few weeks of age.
m | Ear drops that damage the inner ear | ototoxicity; ototoxic drugs; ototoxic medication; ear medication; ear cleaner; ear cleaning; ear drops; ear flush; ear wash; ototoxins; ototoxicosis | Some products become harmful once the eardrum is torn.
m | Aminoglycosides | gentamicin; amikacin; neomycin; streptomycin; tobramycin; kanamycin; aminoglycoside toxicosis; gentamicin toxicosis | These antibiotics can kill the sensory hair cells of the inner ear.
m | Marijuana toxicosis | cannabis; THC; marijuana; weed; pot; edibles; hashish; THC edibles; cannabis toxicosis; marijuana edibles; hash | Swaying, dribbling and startling form the classic picture.
m | Alcohol toxicosis | ethanol; alcohol; drunk; drunkenness; beer; raw bread dough; ethanol toxicosis; bread dough; hand sanitizer | Dogs stagger from it for the same reason people do.
m | Antifreeze | ethylene glycol; ethylene glycol toxicosis; antifreeze toxicosis | A drunken stage comes hours before the kidneys fail.
m | Toxin | poison; poisoning; intoxication; toxicity; toxicosis; toxins; neurotoxin; toxic ingestion; drug toxicosis; medication side effect; drug reaction; medication; drugs; drug overdose; adverse drug reaction; side effect of medication | The broad answer, and a sensible question for any suddenly wobbly dog.
m | Granulomatous meningoencephalomyelitis | GME; granulomatous meningoencephalitis | Small-breed adults are typical, and the brainstem is a common target.
m | Hypoglycemia | low blood sugar; low blood glucose; insulin overdose | A brain short of sugar makes a dog weak and wobbly.
z | Insulinoma | insulin-secreting tumor; pancreatic beta cell tumor | A small pancreatic tumor keeps driving blood sugar too low.
m | Eardrum rupture | ruptured eardrum; perforated eardrum; punctured eardrum; torn eardrum; ruptured tympanic membrane; tympanic membrane rupture; perforated tympanic membrane | It opens the way for infection and irritating ear drops.
m | Ear foreign body | foxtail; grass awn; foreign body in the ear; grass seed; foreign body; plant awn; foxtail in the ear; something in the ear | Sharp pain makes a dog hold that ear down.
m | Ear mites | otodectes; otodectes cynotis; ear mite infestation; otoacariasis; mites | An itchy ear is often carried low, and deep infection can follow.
z | Outer ear infection | otitis externa; external ear infection; swimmers ear; yeast ear infection; yeast otitis; ear canal infection; ear pain; painful ear; malassezia otitis; sore ear; pseudomonas otitis; yeast; yeast infection; malassezia | A sore ear can make a dog hold its head to one side.
z | Aural hematoma | ear hematoma; ear flap hematoma; pinna hematoma; pinnal hematoma; swollen ear flap | The heavy, painful flap pulls the head over without true imbalance.
z | Meningioma | brain meningioma; cerebellopontine meningioma | A common brain tumor of older dogs that can press on the brainstem.
z | Choroid plexus tumor | choroid plexus papilloma; choroid plexus carcinoma; choroid plexus neoplasia; CPT | It often grows in the fourth ventricle, right beside the balance centers.
z | Glioma | astrocytoma; oligodendroglioma; glial tumor; glioblastoma | A tumor of the brain's support cells, typical in short-faced breeds.
z | Medulloblastoma | primitive neuroectodermal tumor; PNET; embryonal tumor | A cerebellar tumor that can strike surprisingly young dogs.
z | Brain cyst | epidermoid cyst; dermoid cyst; arachnoid cyst; intracranial arachnoid cyst; quadrigeminal cyst; intracranial epidermoid cyst; intracranial arachnoid diverticulum; fourth ventricle cyst | A slow cyst near the cerebellum can crowd the balance pathways.
z | Metastatic brain tumor | brain metastasis; metastasis; metastatic cancer; hemangiosarcoma; metastatic neoplasia | Cancer from elsewhere can land in the brainstem or cerebellum.
z | Lymphoma | CNS lymphoma; lymphosarcoma; round cell tumor | Round cell cancer can fill the brain or its lining.
o | Histiocytic sarcoma | malignant histiocytosis | It can grow from the brain lining, with Corgis and retrievers often affected.
o | Pituitary tumor | pituitary macroadenoma; pituitary macrotumor; pituitary adenoma | A large one dulls and unsteadies a dog, sometimes along with Cushing disease.
z | Ear tumor | middle ear tumor; ear canal tumor; ear cancer; ceruminous gland adenocarcinoma; aural neoplasia; inner ear tumor; ear neoplasia; ceruminous gland carcinoma; squamous cell carcinoma; ceruminous gland tumor; bulla tumor; tympanic bulla tumor; osteosarcoma of the skull; bulla osteosarcoma; osteosarcoma of the bulla | Cancer in the canal can chew through the bulla into the inner ear.
z | Nerve sheath tumor | peripheral nerve sheath tumor; schwannoma; vestibular schwannoma; acoustic neuroma; trigeminal nerve sheath tumor; cranial nerve tumor | A tumor on a cranial nerve can squeeze the brainstem beside it.
z | Middle ear polyp | inflammatory polyp; aural polyp; ear polyp; nasopharyngeal polyp; polyp | Common in cats but only now and then found in dogs.
z | Primary secretory otitis media | PSOM; glue ear; otitis media with effusion; middle ear effusion; fluid in the middle ear | A thick mucus plug behind the eardrum, seen mostly in Cavaliers.
z | Necrotizing meningoencephalitis | pug dog encephalitis; NME; PDE; necrotizing encephalitis; necrotizing leukoencephalitis; NLE; pug encephalitis; yorkie encephalitis | A devastating immune disease of pugs and other toy breeds.
z | Neosporosis | neospora; neospora caninum; neospora infection; neospora cerebellitis | In adult dogs this parasite can shrink the cerebellum.
z | Toxoplasmosis | toxoplasma; toxoplasma gondii; toxo | Usually a cat story, but it can inflame a dog's brain too.
z | Fungal brain infection | cryptococcosis; cryptococcus; cryptococcal meningitis; fungal meningitis; fungal encephalitis; fungal infection; cryptococcus neoformans; blastomycosis; coccidioidomycosis; valley fever; aspergillosis; mycotic encephalitis; histoplasmosis; crypto; blasto; cocci | Fungal spread to the brain can involve the cerebellum and brainstem.
z | Tick-borne disease | rocky mountain spotted fever; RMSF; ehrlichiosis; ehrlichia; rickettsia; ehrlichia canis; tick disease; rickettsia rickettsii; anaplasmosis; tick-borne encephalitis; TBE; tick fever; tick-borne infection; lyme disease; babesiosis; babesia | Inflamed small vessels can bring sudden vestibular signs with a fever.
z | Rabies | rabies virus; rhabdovirus; lyssavirus | Wobbliness can appear, so an unvaccinated dog needs caution.
z | Bacterial meningoencephalitis | bacterial meningitis; brain abscess; intracranial empyema; bacterial encephalitis; intracranial abscess; cerebral abscess; otogenic intracranial infection; subdural empyema; brainstem abscess; otogenic meningitis | An ear infection can break inward and reach the brain.
z | Canine herpesvirus | herpesvirus; CHV-1; CHV; puppy herpes; canine herpes | Puppies that survive it can be left with cerebellar damage.
z | Hydrocephalus | water on the brain; ventriculomegaly; congenital hydrocephalus; enlarged ventricles | Excess fluid in a dome-headed toy breed can upset gait and balance.
o | Brain swelling | cerebral edema; increased intracranial pressure; intracranial hypertension; high intracranial pressure; brain herniation; brain edema | Pressure can push the cerebellum backward and squeeze the brainstem.
z | Chiari-like malformation | caudal occipital malformation syndrome; COMS; chiari malformation; CLM; chiari; caudal occipital malformation | An overcrowded skull in Cavaliers can squash the cerebellum.
z | Syringomyelia | syringohydromyelia; SM; syrinx in the spinal cord | Fluid pockets in the neck cord cause scratching, pain and wobbliness.
z | Cerebellar abiotrophy | cerebellar cortical degeneration; cerebellar degeneration; cerebellar atrophy; CCD; hereditary ataxia; hereditary cerebellar ataxia; spinocerebellar ataxia; cerebellar cortical abiotrophy; inherited ataxia; SCA; genetic ataxia | Cells that formed normally die early, so wobbliness keeps getting worse.
z | Thiamine deficiency | vitamin B1 deficiency; low thiamine; thiamin deficiency; B1 deficiency; chastek paralysis; hypothiaminosis; raw fish diet | Sulfite-preserved meat or raw fish can destroy this vitamin.
z | Ivermectin toxicosis | ivermectin; macrocyclic lactone toxicosis; MDR1; moxidectin; avermectin; milbemycin; MDR1 mutation; heartworm prevention overdose; moxidectin toxicosis; macrocyclic lactones; ABCB1 mutation | Collies with the MDR1 mutation let too much of it into the brain.
z | Seizure medication side effect | phenobarbital; potassium bromide; bromide; bromism; KBr; anticonvulsants; seizure medication; barbiturates; phenobarbital toxicosis; bromide toxicosis; antiepileptic drugs; zonisamide; levetiracetam; anti-seizure medication | Wobbliness is common in the first weeks of treatment.
z | Sedation or anesthesia | sedatives; anesthesia; sedation; general anesthesia; sedative; benzodiazepines; diazepam; acepromazine; tranquilizers; valium; alprazolam; xanax; gabapentin; opioids; trazodone; sleeping pills | A dog just home from surgery may sway for hours.
z | Chlorhexidine in the ear | chlorhexidine; chlorhexidine ototoxicity; chlorhex | A useful skin antiseptic that is unsafe beyond the eardrum.
z | Loop diuretics | furosemide; lasix; furosemide toxicosis | Very large amounts can disturb the inner ear, especially with aminoglycosides.
z | Chemotherapy | cisplatin; platinum chemotherapy; chemo; 5-fluorouracil; 5-FU; fluorouracil | Cisplatin can injure the inner ear, and 5-FU cream is toxic to the brain.
z | Anemia | low red blood cells; blood loss; severe anemia | A brain short of oxygen makes a weak dog stagger.
z | High blood pressure | hypertension; systemic hypertension; hypertensive encephalopathy | It can burst or block small vessels in the brain.
z | Hepatic encephalopathy | portosystemic shunt; liver shunt; PSS; liver failure; liver disease; hyperammonemia; HE | Toxins that skip the liver leave a dog dull and unsteady.
z | Electrolyte imbalance | hyponatremia; hypernatremia; hypocalcemia; hypokalemia; hypercalcemia; salt toxicosis; low sodium; water intoxication; eclampsia; electrolyte disturbance; high sodium; low calcium | Nerve cells misfire when salts in the blood drift too far.
z | Metabolic disease | metabolic disorder; metabolic; metabolic encephalopathy; endocrine disease; hormone imbalance | The balance pathways may be healthy but poorly fed.
o | Kidney failure | uremia; uremic encephalopathy; renal failure; kidney disease | Waste products and high blood pressure can both affect the brain.
o | Addison disease | hypoadrenocorticism; addisons; addisonian crisis | Low sodium and low blood pressure can make a dog collapse or wobble.
o | Diabetic crisis | diabetic ketoacidosis; DKA; diabetes; diabetes mellitus; hyperglycemia | Severe swings in sugar and acid leave a dog weak and unsteady.
z | Heatstroke | heat stroke; hyperthermia; overheating; heat exhaustion | The cerebellum is especially sensitive to extreme body heat.
z | Seizure | epilepsy; postictal state; postictal; seizures; epileptic seizure; postictal phase; after a seizure | Dogs often stagger and circle for a while afterwards.
z | Fainting or poor circulation | heart disease; syncope; low blood pressure; hypotension; arrhythmia; fainting; heart failure; shock; hypoxia; lack of oxygen; cardiac arrhythmia; hypoxic brain injury; brain hypoxia | A brief drop in brain blood flow can topple a dog.
z | Wobbler syndrome | cervical spondylomyelopathy; wobblers; CSM; cervical vertebral instability; cervical stenotic myelopathy; disc-associated wobbler syndrome; wobbler; cervical vertebral malformation | A squeezed neck cord loses track of where the feet are.
z | Intervertebral disc disease | IVDD; slipped disc; herniated disc; disc herniation; bulging disc; disc extrusion; disc disease; disc protrusion; cervical disc disease | Cord ataxia looks like poor balance, although the ears work normally.
z | Spinal cord disease | spinal cord injury; myelopathy; spinal injury; proprioceptive ataxia; spinal tumor; myelitis; spinal cord compression; sensory ataxia; fibrocartilaginous embolism; FCE; spinal stroke; spinal cord tumor; discospondylitis | Messages about foot position never reach the brain.
z | Degenerative myelopathy | DM; canine degenerative myelopathy; SOD1 | An old shepherd's swaying back end is often mistaken for imbalance.
o | Steroid-responsive tremor syndrome | white shaker disease; little white shaker; idiopathic cerebellitis; white shaker syndrome; generalized tremor syndrome; shaker dog; steroid responsive tremors; white dog shaker; corticosteroid-responsive tremor syndrome; SRTS; little white shakers; tremor syndrome; shaker syndrome | A shaky young dog may also have a head tilt.
o | Atlantoaxial instability | AA luxation; atlantoaxial subluxation; atlantoaxial luxation; AAI; AA subluxation; AA instability; dens fracture; odontoid malformation | Loose top neck bones in toy breeds can disturb the brainstem region.
o | Lysosomal storage disease | storage disease; gangliosidosis; neuronal ceroid lipofuscinosis; NCL; fucosidosis; GM1 gangliosidosis; globoid cell leukodystrophy; krabbe disease; batten disease; sphingomyelinosis; niemann-pick; lafora disease; ceroid lipofuscinosis; GM2 gangliosidosis | Waste builds up inside nerve cells, and young dogs become unsteady.
o | Leukodystrophy | hypomyelination; leukoencephalopathy; demyelination; shaking puppy syndrome; leukoencephalomyelopathy; spongiform leukoencephalomyelopathy; spongy degeneration; myelin disorder; spongiform degeneration; dysmyelination | Poor insulation slows the signals that keep movement smooth.
o | Neuroaxonal dystrophy | NAD; axonal dystrophy; neuroaxonal degeneration; rottweiler neuroaxonal dystrophy | Rottweilers are the classic breed, with high steps and slow progression.
o | Neonatal cerebellar ataxia | banderas syndrome; bandera; coton de tulear ataxia; neonatal ataxia; bandera neonatal ataxia; BNAt | Affected Coton de Tulear pups swim on the floor instead of walking.
o | Lead toxicosis | lead; plumbism; heavy metal toxicosis; heavy metals | Old paint and fishing sinkers can unsettle the gut and nerves together.
o | Mercury toxicosis | mercury; methylmercury; organic mercury | Organic mercury is known for destroying cells in the cerebellum.
o | Bromethalin | bromethalin toxicosis; rat poison; rodenticide; rodenticide toxicosis; mouse poison | This rat bait swells the brain instead of thinning the blood.
o | Insecticides | organophosphates; permethrin; pyrethrins; carbamates; pyrethroids; insecticide; pesticide; flea medication; pesticides; organophosphate toxicosis; permethrin toxicosis; flea and tick medication | Products aimed at insect nerves can also affect a dog.
o | Isoxazoline side effect | isoxazoline; bravecto; nexgard; fluralaner; afoxolaner; simparica; isoxazoline toxicosis; sarolaner; lotilaner; credelio; isoxazolines | FDA warns of tremors, unsteadiness and seizures in some treated dogs.
o | Tremorgenic mycotoxins | moldy food; penitrem A; moldy walnuts; roquefortine; compost; mycotoxins; mycotoxin; moldy food toxicosis; garbage toxicosis; compost toxicosis; garbage gut | Compost raids can bring on wobbling and violent tremors.
o | Macadamia nuts | macadamia; macadamia nut toxicosis; macadamia toxicosis; macadamia nut | Dogs get wobbly back legs for a day or so.
o | Xylitol | xylitol toxicosis; sugar-free gum; birch sugar; artificial sweetener; sugarless gum | It drops blood sugar fast, and the wobbling follows.
o | Mushroom toxicosis | mushrooms; toxic mushrooms; muscimol; amanita muscaria; magic mushrooms; psilocybin; fly agaric; poisonous mushrooms; ibotenic acid | Several species act on the brain within an hour or two.
o | Recreational drugs | street drugs; LSD; ketamine; hallucinogens; illicit drugs; cocaine; heroin; stimulants; amphetamines; adderall; methamphetamine | Owners may be shy about admitting what the dog found.
o | Nicotine | nicotine toxicosis; tobacco; cigarettes; vape; vape juice; nicotine gum | Chewed cigarettes cause excitement first and unsteadiness later.
o | Chocolate or caffeine | chocolate toxicosis; theobromine; caffeine; methylxanthines; coffee; methylxanthine toxicosis; chocolate | Large amounts bring restlessness, tremors and a clumsy gait.
o | Solvents and petroleum products | propylene glycol; petroleum distillates; isopropyl alcohol; rubbing alcohol; methanol; windshield washer fluid; hydrocarbons; gasoline; solvent; diethylene glycol; propylene glycol toxicosis; kerosene | Household and garage liquids can depress the brain.
o | Essential oils | tea tree oil; melaleuca; tea tree oil toxicosis; melaleuca oil | Undiluted tea tree oil on the skin can leave a dog weak and wobbly.
o | Paintballs | paintball toxicosis; paintball ingestion | Their sugary filler pulls water into the gut and upsets blood sodium.
o | Carbon monoxide | carbon monoxide poisoning; CO poisoning; smoke inhalation | It starves the brain of oxygen, and survivors may stay unsteady.
o | Metaldehyde | slug bait; snail bait; metaldehyde toxicosis; slug pellets | Garden slug bait starts with unsteadiness and moves on to shaking.
o | Muscle relaxants | baclofen; baclofen toxicosis; methocarbamol; cyclobenzaprine; muscle relaxant; muscle relaxant toxicosis | A chewed bottle of human tablets can leave a dog limp.
o | Antidepressants | SSRI; serotonin syndrome; fluoxetine; prozac; antidepressant toxicosis; venlafaxine | Too much serotonin causes agitation, tremors and staggering.
o | Loperamide | imodium; loperamide toxicosis | Harmless to most dogs, yet it enters the brain in those with MDR1 mutations.
o | Tick paralysis | dermacentor; ixodes holocyclus; paralysis tick | Spreading weakness is often first noticed as wobbliness.
o | Neuromuscular disease | polyradiculoneuritis; coonhound paralysis; myasthenia gravis; botulism; polyneuropathy; peripheral neuropathy; lower motor neuron disease; neuropathy; muscle weakness; weakness | Weak legs are easily mistaken for a balance problem.
o | Cranial neuropathy | cranial polyneuropathy; polycranial neuropathy; vestibular neuritis; cranial nerve neuritis; vestibulocochlear neuritis; cranial nerve VIII disease; vestibular nerve damage; cranial nerve 8; vestibulocochlear nerve damage | The eighth cranial nerve carries balance signals from ear to brain.
o | Parasite migration | cuterebra; cuterebra migration; baylisascaris; neural larva migrans; raccoon roundworm; aberrant parasite migration; heartworm; parasites; brain worm; parasitic encephalitis; aberrant heartworm migration; larva migrans | A wandering larva can carve a path through the brain.
o | Angiostrongylus | angiostrongylus vasorum; lungworm; angiostrongylus cantonensis; rat lungworm; french heartworm; angiostrongylosis; neuroangiostrongyliasis | One species causes brain bleeds, and another invades the nervous system.
z | Brain hemorrhage | intracranial hemorrhage; cerebellar hemorrhage; subdural hematoma; cerebral hemorrhage; cerebral microbleeds; hemorrhage; brain bleeding | Blood collecting near the brainstem produces a sudden tilt.
o | Bleeding disorder | thrombocytopenia; coagulopathy; anticoagulant rodenticide; warfarin; clotting disorder; low platelets; bleeding | Blood that fails to clot can leak into the brain or inner ear.
o | Blood clot | thromboembolism; hypercoagulable state; thrombus; embolism; thrombosis; hypercoagulability | A clot in a cerebellar artery is one route to a stroke.
o | Thick blood | hyperviscosity syndrome; hyperviscosity; polycythemia; hyperglobulinemia; erythrocytosis | Sluggish flow starves the balance centers of oxygen.
o | High blood lipids | hyperlipidemia; high cholesterol; hypertriglyceridemia; high triglycerides; atherosclerosis; fatty blood | Fatty blood and hardened arteries raise the risk of a stroke.
o | Multiple myeloma | myeloma; plasma cell tumor | This plasma cell cancer can thicken blood with protein until flow slows.
o | Cushing disease | hyperadrenocorticism; cushings; hypercortisolism | High cortisol brings high blood pressure and clot risk, so strokes may follow.
o | Mitochondrial encephalopathy | mitochondrial disease; subacute necrotizing encephalomyelopathy; alaskan husky encephalopathy; leigh-like syndrome; mitochondrial encephalomyopathy; leigh syndrome | Failing cell power stations hit the busy cerebellum and brainstem early.
o | Organic aciduria | L-2-hydroxyglutaric aciduria; L2HGA; inborn error of metabolism; metabolic brain disease; methylmalonic aciduria; cobalamin deficiency | Staffordshire Bull Terriers are the best-known breed for the inherited form.
o | Cognitive dysfunction | dementia; canine cognitive dysfunction; dog dementia; doggy dementia; senility; old age; aging; brain atrophy | Old dogs with failing brains may circle, drift and seem unsteady.
o | Blindness | vision loss; sudden blindness; loss of vision; poor eyesight; blind; one-eyed | A dog may misjudge steps or angle its head to make up for poor sight.
o | Trochlear nerve palsy | fourth nerve palsy; trochlear nerve paralysis; cranial nerve IV palsy | A rotated eye can lead a dog to tilt its head to level the view.
o | Neck problem | torticollis; wry neck; neck pain; neck injury; neck muscle spasm; cervical pain; neck strain; cervical dystonia | A twisted neck resembles a tilt, so an exam must separate the two.
o | Movement disorder | paroxysmal dyskinesia; episodic falling syndrome; episodic falling; dyskinesia; episodic ataxia; paroxysmal dystonia; canine epileptoid cramping; paroxysmal movement disorder; scotty cramp | Brief spells of stiffness or toppling come and go with full awareness.
o | Ear surgery complication | TECA; ear surgery; TECA-BO; ventral bulla osteotomy; bulla osteotomy; ear canal surgery; surgical complication; TECA complication; total ear canal ablation; surgery; iatrogenic | Work close to the inner ear can disturb balance afterward.
o | Skull bone infection | temporal bone osteomyelitis; petrositis; osteomyelitis of the bulla; skull osteomyelitis; petrous bone osteomyelitis; bulla osteomyelitis; osteomyelitis | Deep ear infection can spread into the bone that houses the inner ear.
o | Skull tumor | multilobular osteochondrosarcoma; MLO; skull osteosarcoma; multilobular tumor of bone; skull osteoma; osteochondrosarcoma | A hard growth on the skull can press on the cerebellum.
z | Infection | viral infection; infectious disease; viral encephalitis; bacterial infection; protozoal encephalitis; protozoal infection | The broad answer, since many germs can reach the ear or brain.
o | West Nile virus | west nile; west nile encephalitis; arbovirus encephalitis | Mosquito-borne brain infections are uncommon in dogs but reported.
o | Eastern equine encephalitis | EEE | This mosquito-borne virus is known in horses but has also struck puppies.
o | Parvovirus | canine parvovirus; parvo; canine minute virus | Infection before or near birth has been linked to a small cerebellum in pups.
o | Pseudorabies | aujeszky disease; mad itch | Dogs that eat infected pork scraps itch fiercely and lose coordination.
o | Protothecosis | prototheca; algal infection | A colorless alga that can spread from the gut to the eyes and brain.
o | Leishmaniasis | leishmania; leishmania infantum | Now and then this sandfly-borne parasite inflames the brain or its vessels.
o | Blue-green algae | cyanobacteria; cyanotoxins; anatoxin; algae bloom | A poisoned dog can stagger within minutes of leaving the pond.
q | Cholesteatoma | tympanokeratoma; aural cholesteatoma; middle ear cholesteatoma; keratin cyst; cholesteatoma of the middle ear | A pearly white cyst packed with shed skin cells expands inside the middle ear. It can wear away the bone next to the balance organs.
x | Nystagmus | flicking eyes; eye flicking; rapid eye movements | The flicking eyes are another sign of the problem, not its cause.
x | Vertigo | dizziness; dizzy; ataxia; circling; falling over; vomiting | That is a sign or sensation of the problem, not what causes it.
x | Horner syndrome | horners; horner; droopy eyelid | It can appear with middle ear disease, but it does not cause the tilt.
x | Facial paralysis | facial nerve paralysis; facial palsy; bells palsy; droopy lip; facial nerve palsy | The facial nerve runs near the ear, but it has no role in balance.
x | Deafness | hearing loss; deaf; loss of hearing | Hearing loss alone does not tip a dog's head or gait.
x | Motion sickness | car sickness; travel sickness | A moving car upsets the stomach, but it does not cause a head tilt or loss of balance.
x | Hip dysplasia | arthritis; osteoarthritis; cruciate tear; cruciate ligament rupture; torn ACL; ACL tear; luxating patella | Joint trouble causes lameness, while the balance system still works.
`),
  prompt("cattle-lameness-cause", "A cause of lameness in cattle", "Any problem that makes a cow, bull or calf limp or walk abnormally counts, from the hoof up to the hip and spine.", `
h | Foot rot | interdigital necrobacillosis; foul in the foot; interdigital phlegmon; footrot; foul; fusobacterium necrophorum; fusobacterium; infectious pododermatitis; super foul; hoof rot; interdigital pododermatitis; pododermatitis; necrobacillosis; super foot rot | Every cattle owner knows this sudden, smelly swelling between the claws.
h | Digital dermatitis | hairy heel wart; heel wart; mortellaro disease; papillomatous digital dermatitis; strawberry foot; treponema; hairy heel warts; hairy warts; footwarts; foot warts; bovine digital dermatitis; DD; PDD; treponemes; raspberry heel | The red, painful heel sore is a daily sight on many dairies.
h | Laminitis | founder; subclinical laminitis; acute laminitis; chronic laminitis; coriosis; pododermatitis aseptica diffusa; claw horn disruption; claw horn disease; laminitic | Inflamed tissue inside the claw is a familiar idea from horses.
h | Hoof abscess | sole abscess; foot abscess; abscess; subsolar abscess; heel abscess; pus in the foot; toe abscess; white line abscess; claw abscess | Trapped pus makes one of the most suddenly lame cows.
p | Sole ulcer | rusterholz ulcer; pododermatitis circumscripta; sole ulceration; ulcer; rusterholz | The classic dairy lesion under the bone, and the pick of anyone who has trimmed feet.
m | White line disease | white line separation; white line lesion; white line fissure; white line | Grit works into the seam where the sole meets the wall.
m | Fracture | broken leg; broken bone; fractured femur; metacarpal fracture; metatarsal fracture; tibial fracture; pelvic fracture; long bone fracture; fractured leg; growth plate fracture; physeal fracture; hip fracture; femoral fracture; salter-harris fracture; femoral head fracture | Calves can break legs when they are pulled hard at birth.
m | Septic arthritis | joint infection; joint ill; infectious arthritis; navel ill; polyarthritis; infected joint; septic joint; swollen joints; bacterial arthritis; omphalophlebitis; septic polyarthritis; infectious polyarthritis; omphalitis | Germs from an infected navel often settle in a calf's joints.
m | Overgrown hooves | long hooves; long toes; overgrown claws; lack of trimming; poor hoof trimming; overgrown feet; hoof overgrowth; untrimmed hooves; overgrown hoof; lack of hoof trimming; poor hoof care; poor trimming; poor foot trimming | Long toes throw weight back onto the heel and sole.
m | Corkscrew claw | screw claw; corkscrew toe; corkscrew hoof; corkscrew claws; claw deformity; scissor claw; scissor claws | One claw curls under itself so the cow walks on its wall.
m | Corns | interdigital hyperplasia; interdigital fibroma; interdigital growth; toe corn; fibroma; tyloma; interdigital corn | Extra skin between the toes gets pinched and rubbed with each step.
m | Hoof crack | sand crack; vertical fissure; horizontal fissure; vertical wall crack; horizontal wall crack; quarter crack; claw crack; cracked hoof; fissure; vertical fissures; hardship groove; cracked claw; toe crack; thimble; hoof fissure | Beef cattle on dry range often have cracks, though many never limp.
m | Injury | trauma; soft tissue injury; bruise; wound; laceration; bruising; muscle strain; sprain; strain; accident; slipping; contusion; cow kicked; kicked; kick; hit by a vehicle; bull fighting injury | A slip on wet concrete can hurt any part of the leg.
m | Foreign body in the foot | nail in the foot; puncture wound; stone in the foot; stone in hoof; sole puncture; nail; wire; puncture; penetrating injury; foreign body; hoof puncture; rock in the hoof; street nail; stone between the claws; sole penetration; stone; rock; puncture wound in the foot; interdigital wound; interdigital foreign body | Fallen teeth, nails and stones are common finds in the sole.
m | Blackleg | clostridium chauvoei; clostridial myositis; black quarter; clostridial myonecrosis; blackquarter; clostridial disease; clostridium; clostridial infection | A fast-killing muscle infection, and a stiff swollen leg may be the only warning.
z | Malignant edema | gas gangrene; clostridium septicum | A dirty wound or needle lets spores swell a leg within hours.
m | Foot and mouth disease | FMD; FMDV; hoof and mouth disease; foot-and-mouth disease virus; aftosa; foot and mouth | Blisters at the coronary band make a whole herd sore at once.
m | Arthritis | osteoarthritis; degenerative joint disease; DJD; joint disease; OA; joint inflammation; coxitis; gonitis; degenerative arthritis; hip arthritis; stifle arthritis; hip osteoarthritis | Old breeding bulls often wear out their hips and stifles.
m | Hock lesion | hock injury; tarsal cellulitis; hock swelling; hock abrasion; swollen hock; tarsitis; big hock; hock sore; tarsal hygroma; capped hock; hock cellulitis; hock abscess; tarsal bursitis | Hard, poorly bedded stalls rub the hocks raw.
z | Swollen knee | hygroma; carpal hygroma; big knee; knee hygroma; carpal bursitis; carpitis | Fluid-filled knees come from getting up and down on hard floors.
m | Rumen acidosis | acidosis; grain overload; SARA; ruminal acidosis; subacute ruminal acidosis; lactic acidosis; carbohydrate overload; grain engorgement; high grain diet | Too much starch has long been linked to later laminitis.
z | Thin soles | thin sole; worn soles; excessive wear; thin sole toe ulcer; worn hooves; hoof wear; abrasive flooring; overtrimming; overtrimmed hooves; excessive hoof wear; sole wear | Long walks on rough concrete grind the sole down to a thin sheet.
z | Sole hemorrhage | sole bruising; bruised sole; hemorrhage of the sole; bruised foot; stone bruise; sole bruise; bruised hoof | Pink or yellow stains tell of damage that happened weeks earlier.
z | Thin digital cushion | digital cushion; digital cushion atrophy; low body condition; thin cow; poor body condition; weight loss; negative energy balance | Thin cows have less fat padding under the bone, so sole ulcers are more likely.
z | Toe ulcer | toe necrosis; toe tip necrosis; toe tip necrosis syndrome; apical necrosis; necrotic toe; P3 necrosis; toe ulceration; toe lesion | Feedlot cattle can develop it soon after rough handling.
z | Heel horn erosion | slurry heel; heel erosion; erosio ungulae; heel necrosis; heel horn necrosis | Hooves that stand in manure slurry lose the smooth heel surface.
z | Interdigital dermatitis | stable footrot; scald; interdigital scald; dichelobacter nodosus; foot scald; dichelobacter; stable foot rot | A shallow skin infection between the claws that smells but often seems mild.
z | Double sole | double soles; underrun sole; underrun heel; false sole; under-run heel; underrun hoof; under-run sole | A second sole grows beneath the old one after growth is interrupted.
z | Heel ulcer | sole ulcer of the heel; bulb ulcer; heel bulb ulcer | It sits farther back than the usual sole ulcer.
z | Deep digital sepsis | septic pedal arthritis; coffin joint infection; septic coffin joint; deep sepsis of the foot; pedal bone infection; pedal osteitis; pedal osteomyelitis; septic arthritis of the distal interphalangeal joint; retroarticular abscess; deep sepsis; digital sepsis; septic pedal osteitis | An untreated foot infection reaches the coffin joint or bone.
z | Tenosynovitis | septic tenosynovitis; tendon sheath infection; tendonitis; flexor tendon sheath infection; tendinitis; infected tendon sheath; infectious tenosynovitis | A swollen sheath above the foot shows that infection has climbed.
z | Osteomyelitis | bone infection; bone abscess; infectious physitis; septic physitis; infected growth plate; salmonella osteomyelitis; septic epiphysitis; salmonella; salmonellosis | Bacteria such as Salmonella can lodge in a calf's growth plates.
z | Mycoplasma arthritis | mycoplasma; mycoplasma bovis; mycoplasma bovis arthritis; mycoplasmosis; mycoplasma polyarthritis; m bovis | Feedlot calves with stubborn pneumonia may also get swollen joints.
z | Cruciate ligament rupture | cranial cruciate ligament rupture; CCL rupture; torn ACL; ACL tear; cruciate rupture; cranial cruciate ligament injury; ruptured cruciate; cruciate tear; torn cruciate; CCL tear; cranial cruciate rupture; ACL; CCL; cruciate | Heavy bulls may tear it while mounting.
z | Stifle injury | stifled; meniscal tear; meniscus injury; collateral ligament injury; knee injury; ligament injury; meniscal injury; torn meniscus; stifle lameness; ligament tear; torn ligament; collateral ligament rupture; stifle; meniscus tear; meniscus | Cattle people simply say the animal is stifled.
z | Hip dislocation | coxofemoral luxation; hip luxation; dislocated hip; luxated hip; hip injury; coxofemoral dislocation | Slippery floors around calving time cause many of them.
z | Joint dislocation | dislocation; luxation; fetlock luxation; fetlock dislocation; dislocated fetlock; dislocated joint | Any joint can slip out after a fall or a trapped leg.
z | Obturator nerve paralysis | calving paralysis; obturator paralysis; obturator nerve injury; obturator nerve damage; splits; doing the splits; splayed legs; calving injury; obturator paresis; obturator nerve; obturator | A large calf squeezes the nerve, and the hind legs slide apart.
z | Sciatic nerve injury | sciatic nerve paralysis; sciatic paralysis; sciatic nerve damage; sciatic paresis; sciatic nerve; sciatic | A hard calving or a long time lying down can bruise this large nerve.
z | Tibial nerve paralysis | tibial nerve injury; tibial nerve; tibial nerve damage | The hock drops and the fetlock knuckles partly forward.
z | Injection injury | injection site lesion; injection site abscess; injection; bad injection; injection reaction | A badly placed shot in the rump can cause an abscess or hit a nerve.
z | Peroneal nerve paralysis | fibular nerve paralysis; peroneal paralysis; knuckling; peroneal nerve injury; fibular paralysis; fibular nerve injury; peroneal paresis; peroneal nerve; fibular nerve | Pressure at the outer stifle leaves the fetlock knuckled over.
z | Radial nerve paralysis | radial paralysis; radial nerve injury; dropped elbow; radial nerve damage; radial paresis; radial nerve | Lying too long on a tilt table can cause it.
z | Femoral nerve paralysis | femoral paralysis; femoral nerve injury; femoral paresis; femoral nerve damage; quadriceps atrophy; femoral nerve | Big calves pulled by the hips may be unable to fix the stifle.
z | Suprascapular nerve paralysis | sweeney; suprascapular paralysis; suprascapular nerve injury; shoulder sweeney; suprascapular nerve damage; suprascapular nerve | Pressure at the shoulder wastes the muscles over the shoulder blade.
z | Brachial plexus injury | brachial plexus avulsion; brachial plexus paralysis; brachial paralysis; brachial plexus damage; brachial plexus | Forced traction on a calf's front leg can tear this nerve bundle.
z | Nerve damage | nerve paralysis; nerve injury; peripheral nerve injury; paralysis; neurologic disease; nerve disease; paresis; neuropathy | A useful general answer when the foot looks normal.
z | Gastrocnemius rupture | ruptured gastrocnemius; achilles tendon rupture; ruptured achilles tendon; gastrocnemius tear; torn gastrocnemius; dropped hock; common calcanean tendon rupture | The hock drops flat to the ground when this support is lost.
z | Peroneus tertius rupture | ruptured peroneus tertius; fibularis tertius rupture; fibularis tertius tear; peroneus tertius tear | The hock can be extended while the stifle stays bent.
z | Muscle rupture | muscle tear; adductor rupture; adductor muscle rupture; torn muscle; muscular rupture; muscle injury; muscle strain or tear | Struggling on slick concrete can tear the big inner thigh muscles.
z | Tendon injury | tendon rupture; ruptured tendon; severed tendon; tendon laceration; cut tendon; torn tendon | Sharp metal can slice the tendons just above the foot.
z | Muscle disease | myopathy; muscle damage; myositis; sore muscles | A general answer for muscle that is inflamed, starved or poisoned.
z | Upward fixation of the patella | locking stifle; locked stifle; patellar fixation; locked patella; stuck patella; dorsal patellar fixation; intermittent upward fixation of the patella | The leg sticks straight back and then releases with a jerk.
z | Patellar luxation | luxating patella; dislocated patella; dislocated kneecap; lateral patellar luxation | Usually seen in young calves, and it can mimic femoral nerve damage.
z | Spinal problem | spinal abscess; vertebral abscess; back injury; spinal cord injury; spinal lymphoma; vertebral osteomyelitis; spinal injury; spondylosis; spondylitis; vertebral fracture; spinal trauma; broken back; sacroiliac luxation; sacroiliac injury; intervertebral disc disease | Trouble in the back can look just like trouble in a leg.
z | White muscle disease | selenium deficiency; vitamin E deficiency; nutritional myodegeneration; nutritional muscular dystrophy; vitamin E and selenium deficiency; stiff calf disease; nutritional myopathy | Fast-growing calves become stiff when selenium runs low.
z | Osteochondrosis | OCD; osteochondritis dissecans; OC; joint chip; osteochondral fragment | Fast growth in heavy young bulls can leave weak joint cartilage.
z | Rickets | vitamin D deficiency | Growing bones stay soft when minerals or vitamin D fall short.
z | Osteomalacia | osteoporosis; metabolic bone disease; osteodystrophy; soft bones | Adult bones lose mineral, often from too little phosphorus.
z | Phosphorus deficiency | milk lameness; pica; low phosphorus; hypophosphatemia; peg leg; aphosphorosis | Cattle on poor range may limp and chew bones to find phosphorus.
z | Copper deficiency | low copper; hypocuprosis; copper | Calves can get stiff, swollen growth plates and fragile bones.
z | Mineral deficiency | mineral imbalance; calcium deficiency; nutritional deficiency; poor nutrition; malnutrition; trace mineral deficiency; vitamin deficiency; nutritional; nutrition | A broad answer that covers weak bone, weak muscle and poor horn.
z | Physitis | epiphysitis; growth plate inflammation; physeal dysplasia | Fast-growing calves on hard floors get sore, flared growth plates.
z | Fescue toxicosis | fescue foot; tall fescue; fescue lameness; fescue; ergovaline; endophyte; endophyte-infected fescue; fescue grass | A fungus inside the grass shuts down blood flow to the hind feet in cold weather.
z | Ergotism | ergot; claviceps purpurea; ergot toxicosis; gangrenous ergotism; dry gangrene; ergot alkaloids; gangrene | Black fungal bodies in grain heads can cost cattle their feet.
z | Frostbite | frozen feet; frozen feet in calves; cold injury; frozen toes | Weak newborn calves in deep cold can lose their feet.
z | Congenital limb deformity | contracted tendons; congenital contracted tendons; flexural deformity; angular limb deformity; crooked calf disease; crooked legs; arthrogryposis; limb deformity; knuckled over calf; flexural limb deformity; bent leg; lax tendons; schmallenberg virus; akabane virus; flexor tendon contracture; crooked calf syndrome; akabane; lupine; lupine poisoning; chondrodysplasia; dwarfism; schmallenberg; birth defect | Calves born with tight tendons walk on the front of the fetlock.
z | Poor conformation | sickle hock; post-legged; post leg; straight hocks; bad conformation; cow hocked; conformation; conformational fault; bad legs; poor foot conformation; conformational defect | Very straight hind legs put extra strain on hocks and stifles.
z | Poor flooring or housing | concrete; standing on concrete; hard flooring; poor flooring; slippery floors; poor hygiene; poor cow comfort; wet conditions; overcrowding; mud; heat stress; prolonged standing; poor housing; slatted floors; muddy conditions; bad flooring; flooring; concrete flooring | Long hours on hard wet floors set up several foot problems.
z | Milk fever | hypocalcemia; parturient paresis; low calcium; postparturient hypocalcemia | An early case may sway and shuffle before it goes down.
z | Downer cow syndrome | downer cow; compartment syndrome; crush syndrome; down cow; pressure myopathy | Survivors may limp from muscle crushed under their own weight.
z | Hardware disease | traumatic reticuloperitonitis; traumatic reticulopericarditis; TRP; reticuloperitonitis | A stiff, short-stepping cow may be guarding a sore belly, not a foot.
z | Cellulitis | skin infection; phlegmon; swollen leg; leg swelling; soft tissue infection; lymphangitis; soft tissue abscess; leg abscess | A hot swollen leg can follow a small scrape.
z | Infection | bacterial infection; viral infection; infectious disease | A broad answer that covers feet, joints, bone and muscle.
o | Bovine ephemeral fever | three day sickness; three day stiffsickness; ephemeral fever; three-day fever; BEF; ephemerovirus; stiff sickness | Lameness shifts from leg to leg and then clears within days.
o | Bluetongue | bluetongue virus; BTV; blue tongue | Sore coronary bands can go along with the mouth lesions.
o | Epizootic hemorrhagic disease | EHD; EHDV; epizootic hemorrhagic disease virus | A midge-borne deer disease that can also leave cattle stiff and sore-footed.
o | Vesicular stomatitis | vesicular stomatitis virus; VSV; VS | It copies foot and mouth disease, including the sore feet.
o | Bovine viral diarrhea | BVD; mucosal disease; BVDV; bovine viral diarrhea virus; BVD-MD | Mucosal disease can erode the skin between the claws.
o | Malignant catarrhal fever | MCF; ovine herpesvirus 2 | The skin at the coronary band may peel in severe cases.
o | Lumpy skin disease | lumpy skin disease virus; LSD; LSDV; capripoxvirus | Leg swelling and deep skin nodules make infected cattle reluctant to walk.
o | Lyme disease | borrelia burgdorferi; borreliosis; borrelia; lyme arthritis | Reported in cattle with swollen joints, although proof is difficult.
o | Brucellosis | brucella abortus; brucella; brucella hygroma; bangs disease; brucella arthritis | Beyond abortion, it can swell the knees into fluid-filled hygromas.
o | Chlamydial polyarthritis | chlamydia; chlamydia pecorum; chlamydial arthritis; sporadic bovine encephalomyelitis; chlamydophila; buss disease; transmissible serositis | It inflames several joints at once, mostly in calves.
o | Histophilosis | histophilus somni; haemophilus somnus; histophilus; haemophilus; histophilus arthritis | A feedlot germ of brain and lung that can also settle in joints.
o | Actinobacillosis | actinobacillus; foot granuloma | Lumpy infections of soft tissue occasionally form in a limb.
o | Tuberculosis | mycobacterium bovis; bovine tuberculosis; TB; bovine TB; tuberculous arthritis | Bone and joint spread is rare but known in old accounts.
o | Leptospirosis | leptospira | Fever and sore muscles can make sick cattle walk stiffly.
o | Blood parasites | nagana; trypanosoma; surra; theileriosis; theileria; trypanosomiasis; trypanosomosis; blood parasite | Blood parasites leave cattle weak, wasted and stiff on their feet.
o | Besnoitiosis | besnoitia; besnoitia besnoiti; bovine besnoitiosis | Painful swollen legs mark the early stage, before the skin thickens like elephant hide.
o | Sarcocystosis | sarcocystis; eosinophilic myositis; sarcosporidiosis | Heavy muscle infection can make cattle stiff, though most show nothing.
o | Dermatophilosis | rain scald; dermatophilus; dermatophilus congolensis; rain rot; mud fever; greasy heel | Scabby, cracked skin on the lower legs makes bending painful.
o | Leg mange | mange; chorioptic mange; chorioptes; mites | Crusty, itchy lower legs trouble housed cattle in winter.
o | Fluorosis | fluoride toxicosis; fluorine toxicosis; fluoride; chronic fluorosis; fluoride poisoning | Bony lumps on the legs appear in cattle grazing near some industry or volcanoes.
o | Selenium toxicosis | alkali disease; selenosis; selenium; chronic selenium toxicosis; selenium excess; bobtail disease | Plants that hoard this mineral can make hooves crack and slough.
o | Manganese deficiency | low manganese; congenital chondrodystrophy; congenital joint laxity and dwarfism | Calves are born with short, twisted legs and loose joints.
o | Molybdenum toxicosis | molybdenosis; peat scours; molybdenum; teart | Extra molybdenum blocks copper, which brings scours and stiffness.
o | Zinc deficiency | low zinc; hereditary zinc deficiency; parakeratosis; zinc | Poor horn and crusted skin follow when this mineral is short.
o | Biotin deficiency | biotin; low biotin | This vitamin helps make the horn that glues the white line together.
o | Plant poisoning | toxic plants; plant toxicosis; coyotillo; day jessamine; locoweed; poisonous plants | Different plants harm muscle, nerves or tendons.
o | Coffee senna | senna occidentalis; cassia; senna; cassia occidentalis; sicklepod | The seeds damage big leg muscles, so cattle drag their toes.
o | Enzootic calcinosis | solanum malacoxylon; calcinosis; enteque seco; vitamin D toxicosis; solanum glaucophyllum; manchester wasting disease; naalehu disease; solanum | Vitamin D-like plant toxins lay down calcium in tendons and vessels.
o | Snakebite or sting | snake bite; envenomation; rattlesnake bite; spider bite; insect sting; viper bite; pit viper bite; snakebite | A swollen, painful leg in summer pasture raises the idea.
o | Tetanus | lockjaw; clostridium tetani | Rigid muscles give a stiff, sawhorse stance.
o | Botulism | clostridium botulinum; lamziekte | Weakness that starts in the legs even earned a name meaning lame sickness.
o | Bovine lymphoma | lymphoma; bovine leukemia virus; BLV; enzootic bovine leukosis; leukosis; lymphosarcoma; EBL; bovine leukosis | Tumors around the spinal canal bring hind-leg weakness.
o | Tumor | cancer; bone tumor; neoplasia; osteosarcoma; squamous cell carcinoma; bone cancer; fibrosarcoma; hoof tumor; keratoma | Cancer is a rare reason for a limp in food animals.
o | Peritonitis | sore belly; abdominal pain; abdominal infection | A guarded belly gives a stiff, short stride that resembles sore feet.
o | Mastitis | toxic mastitis; clinical mastitis | A hot, painful quarter makes a cow swing the nearby hind leg wide.
o | Udder swelling | udder edema; swollen udder; pendulous udder; udder sore; large udder | A tight or oversized udder gets in the way of the hind legs.
o | Hip dysplasia | HD; developmental hip dysplasia; bovine hip dysplasia | Known mainly in young beef bulls, notably some Hereford and Angus lines.
o | Spavin | bone spavin; bovine spavin; tarsal osteoarthritis; hock arthritis | Best known in horses, but bony growth in the lower hock also occurs in cattle.
o | Syndactyly | mulefoot; mule foot; fused toes | The two claws fuse into one, a recessive defect known in Holsteins.
o | Extra toes | polydactyly; extra digit; extra claw | An added toe can rub and change how weight falls on the foot.
o | Dewclaw injury | torn dewclaw; dew claw injury; dewclaw infection | A torn dewclaw can let infection into the nearby tendon sheath.
o | Weaver syndrome | bovine progressive degenerative myeloencephalopathy; progressive degenerative myeloencephalopathy; bovine weaver; weaver | Brown Swiss with this inherited disorder weave as they walk.
o | Crampy | bovine spastic syndrome; crampiness; stretches; barn cramps; spastic syndrome; periodic spasticity | Older bulls get spells of hind-leg cramping when they stand up.
o | Progressive ataxia of Charolais | charolais ataxia; progressive ataxia; ataxia | Young Charolais slowly lose hind-end coordination.
o | Spinal muscular atrophy | SMA; bovine spinal muscular atrophy | An inherited nerve disease wastes the legs of Brown Swiss calves.
o | Bovine spongiform encephalopathy | BSE; mad cow disease; mad cow | An odd, high-stepping hind gait was one of its warning signs.
o | Brain disease | polioencephalomalacia; PEM; polio; listeriosis; listeria; circling disease; cerebellar hypoplasia; meningitis; thromboembolic meningoencephalitis; TME; TEME | A cow that staggers may have trouble in the brain, not the leg.
o | Grass tetany | hypomagnesemia; low magnesium; magnesium deficiency; grass staggers; lactation tetany | Low magnesium brings a stiff, staggering gait before collapse.
o | Pasture staggers | ryegrass staggers; perennial ryegrass staggers; phalaris staggers; paspalum staggers; staggers | Toxins in certain grasses make cattle stiff and jerky when they are driven.
o | Tick paralysis | ticks; tick; paralysis tick | Toxin from an attached tick can weaken a calf from the hind legs forward.
o | Rabies | rabies virus | A cow that knuckles or drags a leg can have rabies, so gloves matter.
o | Aortic or iliac thrombosis | aortic thrombosis; iliac thrombosis; saddle thrombus; femoral artery thrombosis; thrombosis; aortoiliac thrombosis; blood clot; thromboembolism | Loss of blood flow leaves the leg cold and weak.
o | Endocarditis | bacterial endocarditis; vegetative endocarditis; valvular endocarditis | Shifting lameness is a classic clue to an infected heart valve.
o | Coronitis | coronary band inflammation; coronary band injury; coronary band lesion | Many illnesses that affect skin show at the soft top edge of the hoof.
o | Bursitis | bicipital bursitis; trochanteric bursitis; inflamed bursa; subcutaneous bursitis | Inflamed cushions near the shoulder or hip are easy to overlook.
o | Navicular bursa infection | navicular bursitis; septic navicular bursitis; navicular bone fracture; podotrochlear bursitis; distal sesamoid infection; navicular bone necrosis; navicular disease; navicular | A deep sole ulcer can reach this small bursa behind the coffin bone.
o | Shoulder or elbow injury | shoulder injury; shoulder lameness; dislocated shoulder; elbow injury; shoulder luxation; elbow luxation; dislocated elbow | Upper front-leg lameness is uncommon, since most problems sit in the feet.
o | Pedal bone fracture | coffin bone fracture; P3 fracture; distal phalanx fracture; third phalanx fracture; fractured coffin bone; fractured pedal bone | The cow may stand with her front legs crossed to rest the inner claw.
o | Immune-mediated arthritis | reactive arthritis; immune-mediated polyarthritis; serum sickness | Sore joints without germs are unusual in cattle but not impossible.
q | Spastic paresis | elso heel; bovine spastic paresis; elsoheel; straight hock; contracted achilles tendon; spastic paresis of the gastrocnemius | A tight calf muscle pulls the hock straight, so the leg swings behind like a pendulum. The nickname Elso heel comes from a Friesian bull called Elso II.
x | Splints | popped splint; curb; thrush; splint; equine navicular syndrome | That is a term for a horse leg problem, not a standard cattle diagnosis.
x | Ovine footrot | contagious ovine digital dermatitis; CODD; sheep footrot; orf | Those are diseases of sheep and goats.
x | Navel hernia | umbilical hernia; hernia | A simple hernia bulges at the belly and does not make a calf limp.
x | Foot trimming | hoof trimming; hoof block; claw trimming; footbath; foot bath | Good hoof care prevents or treats lameness and is not a cause.
`),
  prompt("drug-administration-route", "A route or way of giving a drug to an animal", "Any route by which a drug, fluid or vaccine enters or is applied to an animal, including fish, birds and farm animals.", `
h | Oral | by mouth; PO; per os; orally; mouth; pill; tablet; pilling; oral administration; capsule; oral route; oral liquid; peroral; swallowed; oral syringe; liquid by mouth; chewable; chew; chewable tablet; oropharyngeal | The first route most owners ever have to manage at home.
h | Intravenous | IV; intravenous injection; into a vein; vein; IV injection; IV catheter; IV bolus; intravenous bolus; IV push; jugular; jugular injection; cephalic vein; intravenously; cephalic; saphenous vein; lateral saphenous; intravascular; jugular vein; i v | Straight into the blood, and drilled into every student early.
h | Intramuscular | IM; intramuscular injection; into a muscle; IM injection; muscle; in the muscle; intramuscularly | A basic injection skill in every species.
h | Subcutaneous | SQ; SC; subcut; under the skin; subcutaneous injection; subQ; hypodermic; SQ injection; hypodermic injection; subcutaneous fluids; subcutis; subcutaneously; hypodermoclysis; under skin | Loose skin over the shoulders makes this the easiest shot in dogs and cats.
h | Topical | on the skin; cutaneous; topically; dermal; skin; ointment; cream; topical application; lotion; applied to the skin; epicutaneous; rubbed on the skin | Creams, sprays and dips all share this familiar label.
p | Intraosseous | IO; into the bone; intraosseous catheter; bone marrow; intramedullary; into bone marrow; IO catheter; intraosseous infusion | The clever pick, used when tiny or collapsed patients have no usable vein.
m | Injection | shot; needle; parenteral; injected; jab; injectable; vaccine; vaccination; depot injection; long-acting injection | A general answer that covers many separate routes.
m | Rectal | per rectum; suppository; PR; enema; rectally; intrarectal; retention enema; anal; intracolonic; colonic | Seizure dogs may go home with this route for emergencies.
m | Intranasal | nasal; in the nose; up the nose; nose; nasal spray; nose drops; nasally; nasal atomizer; mucosal atomization device; IN; intranasal vaccine | Many kennel cough vaccines go in as drops.
m | Inhalation | inhaled; inhaler; respiratory; breathing in; gas; gas anesthesia; inhalant; by mask; aerosol; metered dose inhaler; aerosolized; pulmonary; aerosol inhalation; anesthetic gas; aerochamber; face mask | Anesthetic gas and asthma puffers both go in this way.
m | Eye drops | ophthalmic; ocular; in the eye; eye ointment; conjunctival; eye; topical ophthalmic; eyedrops; ocular route; into the eye; eye drop vaccine; ocular vaccination; eye drop | Two drops do little good if the first one is washed out.
m | Ear drops | otic; aural; in the ear; auricular; ear; ear medication; otic drops; topical otic; into the ear | A weekly job in any clinic that treats floppy-eared dogs.
m | Transdermal | through the skin; skin patch; patch; transdermal gel; percutaneous; fentanyl patch; ear gel; transdermal patch; pinna gel; transdermal cream; inner ear gel; microneedle; microneedles; microneedle patch | Thyroid gel rubbed on a cat's ear flap is the everyday case.
m | Epidural | extradural; peridural; epidural injection; epidural catheter; lumbosacral epidural; caudal epidural; epidural anesthesia; coccygeal epidural | Numbs the back end for surgery or a difficult calving.
m | Intraperitoneal | IP; into the abdomen; intra-abdominal; intraperitoneal injection; belly; into the belly; peritoneal; intraabdominal | Common in lab mice and in some lambs and calves.
m | Sublingual | under the tongue; SL; sublingually; under tongue | Blood vessels sit close to the surface below the tongue.
m | Transmucosal | oral transmucosal; OTM; on the gums; gums; mucosal; oromucosal; oral transmucosal gel; across the gums; oral mucosa | Cats often get buprenorphine this way without swallowing it.
m | Buccal | cheek pouch; into the cheek; buccal transmucosal; in the cheek | The pocket inside the cheek is an easy target in a wary cat.
m | Intradermal | ID; into the skin; intradermal injection; intracutaneous; tuberculin test; allergy skin test; skin test; intradermally | Allergy testing and the cattle tuberculosis test both use it.
m | Intramammary | udder infusion; into the udder; mastitis tube; teat infusion; intramammary infusion; IMM; dry cow tube; through the teat; down the teat canal; teat canal; intramammary tube; teat; udder; intraductal | Dairy workers treat cows this way every day.
m | Intra-articular | joint injection; into the joint; IA; intrasynovial; intraarticular injection; intra-synovial; in the joint; joint; intraarticular | A routine job in sport horse practice.
m | Pour-on | pour on; poured on the back; topline pour-on; backline; poured along the back | Cattle dewormers can simply be poured along the topline.
m | Spot-on | spot on; topical flea drops; between the shoulder blades; spot-on treatment; back of the neck; flea drops | Flea drops go on one patch of skin where a pet cannot lick.
m | Feeding tube | nasogastric; stomach tube; nasogastric tube; NG tube; orogastric; gavage; intragastric; esophagostomy tube; gastrostomy tube; oral gavage; tube feeding; orogastric tube; nasoesophageal tube; NE tube; PEG tube; tubing; enteral; E tube; gastric; esophageal tube | Horses with colic often get fluids this way.
o | Crop tube | crop; crop gavage; crop feeding; ingluvial; ingluvies; crop needle; proventricular | A tube into the crop is the usual way to dose a sick parrot.
z | In food | in feed; medicated feed; feed additive; mixed in food; feed; food; feed medication; in-feed; mixed with food; treat; hidden in food; medicated food; hidden in a treat; premix; top dressing; pill pocket; lick block; medicated block | Whole pens of pigs can be treated without handling one.
z | In drinking water | in water; water medication; drinking water; medicated water; waterer; in the water; oral water medication | Poultry vaccines and antibiotics often go through the water line.
z | Drench | drenching; oral drench; drench gun; drencher | Sheep farmers dose a whole flock with a hooked nozzle.
z | Balling gun | bolus gun; bolus; oral bolus; pill gun | Large pills are placed far back on a cow's tongue.
z | Intraruminal | rumen; rumen bolus; slow-release bolus; intraruminal device; into the rumen; ruminal | A heavy bolus can sit in the rumen and release drug for weeks.
z | Oral paste | paste; dewormer paste; paste syringe; dose syringe; paste wormer | A horse gets its dewormer from a tube of flavored paste.
z | Nebulization | nebulizer; nebulized; mist; nebulisation; nebuliser; nebulizing; vaporizer; fogging; steam | A fine mist reaches the airways of coughing birds and dogs.
z | Constant rate infusion | CRI; intravenous infusion; IV drip; infusion pump; continuous infusion; IV infusion; drip; variable rate infusion; syringe pump; IV fluids; total intravenous anesthesia; TIVA; intravenous drip; infusion; IV pump; fluid pump | A pump keeps the blood level steady hour after hour.
z | Nerve block | perineural; perineural injection; regional nerve block; local block; regional block; around a nerve; paravertebral; paravertebral block; ring block; dental block; peripheral nerve block; local anesthetic block; brachial plexus block; cornual block; pudendal block; periarticular; paralumbar block | Horse vets numb a limb step by step to find a lame spot.
z | Local infiltration | infiltration; line block; incisional block; wound infiltration; splash block; infiltrative; incisional; local; local injection; inverted L block; soaker catheter; wound soaker catheter; local anesthesia; incisional infiltration; field block; wound catheter | Numbing the skin along an incision is simple and quick.
z | Intrathecal | spinal; subarachnoid; spinal injection; into the spinal fluid; intraspinal; intrathecal injection; into the CSF; spinal anesthesia; intracisternal; cisternal; IT; intradural; intrameningeal | It passes the dura to reach the spinal fluid, unlike an epidural.
o | Subdural | subdural injection; into the subdural space | An epidural sometimes lands in this thin space by accident.
z | Implant | subcutaneous implant; ear implant; pellet; pellet implant; growth implant; deslorelin implant; drug-eluting implant; suprelorin; slow-release implant; hormone implant; implantation; osmotic pump | Growth pellets behind a steer's ear are a feedlot routine.
z | Intravaginal | vaginal; per vagina; CIDR; vaginal insert; intravaginal device; PRID; vaginal sponge; in the vagina; intravaginal insert; vaginal suppository; progesterone sponge | Progesterone inserts help time breeding in cattle and sheep.
z | Intrauterine | into the uterus; uterine infusion; uterine lavage; uterine; intrauterine infusion; uterine flush; uterine bolus; IU infusion | A familiar treatment for mares with uterine infection.
z | Intracardiac | IC; into the heart; heart stick; intracardiac injection; cardiac; heart | Now mostly limited to euthanasia of an unconscious animal.
o | Intracoronary | coronary artery | Mostly a research route, into the arteries that feed the heart muscle.
z | Intratracheal | endotracheal; ET; intra-tracheal; down the endotracheal tube; tracheal; into the trachea; transtracheal; through the endotracheal tube; intrabronchial; endobronchial; intrapulmonary | In a code, some emergency drugs can go down the airway tube.
o | Laryngeal | intralaryngeal; larynx spray; laryngeal spray | A little lidocaine on a cat's larynx makes intubation easier.
z | Regional limb perfusion | RLP; IVRLP; intravenous regional limb perfusion; regional perfusion; bier block; intravenous regional anesthesia; IVRA; distal limb perfusion; regional intravenous perfusion; intravenous regional perfusion; intraosseous regional perfusion | A tourniquet holds a strong antibiotic level in a horse's lower leg.
z | Intralesional | into the lesion; intratumoral; into the tumor; intratumor; lesion injection; intralesional injection; intratumoral injection; into the mass; interstitial | Cancer drugs can be placed right inside a horse's sarcoid.
z | Subconjunctival | under the conjunctiva; subconjunctival injection | A small bleb on the eye gives slow release in cattle and horses.
o | Sub-Tenon | subtenon; sub-tenon injection; sub-tenons block | Drug goes beneath a thin sheath that wraps the eyeball.
o | Suprachoroidal implant | suprachoroidal; episcleral implant; cyclosporine implant; suprachoroidal cyclosporine implant | A tiny disc under the sclera releases cyclosporine for horses with recurrent uveitis.
z | Subpalpebral lavage | SPL; subpalpebral lavage system; SPL system; eye catheter; lavage catheter; subpalpebral catheter; through the eyelid | Tubing through the lid saves a painful horse from a daily fight.
z | Medicated bath, dip or shampoo | dip; shampoo; dipping; bath; medicated shampoo; sheep dip; plunge dip; lime sulfur dip; bathing; soak; medicated dip; dipping vat; medicated bath | Whole-body products reach the skin of itchy dogs and sheep.
z | Foot bath | footbath; foot soak; hoof bath; walk-through footbath | A walk-through trough treats the feet of a whole herd.
z | Immersion | immersion bath; bath treatment; immersion vaccination; tank treatment; waterborne; water anesthesia; in tank water; dunking | Fish are often treated by adding the drug to their water.
z | Spray | topical spray; coarse spray; spray vaccination; spray vaccine; sprayed on; hatchery spray; spray cabinet; misting | Hatcheries vaccinate whole trays of chicks in one pass.
z | Medicated collar | collar; flea collar; tick collar; impregnated collar; seresto; amitraz collar | Plastic can release a drug over the coat for months.
z | Insecticide ear tag | ear tag; insecticidal ear tag; fly tag; fly tags; medicated ear tag | Cattle wear these to spread fly control over the face and body.
z | Remote dart | dart; dart gun; darting; blow dart; tranquilizer dart; blowpipe; pole syringe; remote injection; blow gun; tranquilizer gun; remote delivery; jab stick | Zoo and wildlife teams inject from a safe distance.
z | Intra-arterial | into an artery; arterial; intraarterial; intra-arterial injection; intra-arterial chemotherapy; intracarotid; artery; arterial infusion | Used on purpose for some tumors, and a feared accident in horse necks.
z | Intraocular | intravitreal; into the vitreous; into the eyeball; intracameral; intravitreal injection; intraocular injection; into the anterior chamber; eye injection; into the eye globe | Injecting inside the globe calls for a very steady hand.
o | Intracorneal | intrastromal; intrastromal injection; into the cornea; corneal; intrastromal corneal injection | Antifungal drug can be placed in the cornea of a horse with a deep abscess.
z | Retrobulbar | behind the eye; retrobulbar block; peribulbar; retrobulbar injection; periocular; four-point block | A block here helps when an eye must be removed.
z | Wing web | wing web stab; wing-web; wing web vaccination; wing stab; wing web puncture | A two-pronged needle dipped in fowl pox vaccine pierces the wing skin.
o | Scarification | skin scarification; scratching the skin; skin prick | Scratching vaccine into the skin protects sheep and goats against orf.
o | Feather follicle | transfollicular; feather follicle vaccination | An older way to vaccinate birds, by brushing vaccine into plucked follicles.
o | Intracoelomic | ICe; into the coelom; intracoelomic injection; coelomic; ICo; IC injection in reptiles | The version of an intraperitoneal injection for reptiles, fish and birds.
o | Into the bladder or urethra | into the bladder; intravesicular; bladder infusion; bladder instillation; via urinary catheter; urethral; intraurethral; urinary catheter; bladder; bladder flush; ureteral; intravesical | Medicine goes up a urinary catheter to sit in the bladder.
o | Intrapleural | pleural; into the chest; intrathoracic; into the pleural space; intracavitary; chest tube; interpleural; intracavitary chemotherapy; thoracic; through a chest tube | Local anesthetic can be run in through a chest drain.
o | Intrapericardial | into the pericardium; pericardial; into the heart sac | Chemotherapy is sometimes left around the heart after draining an effusion.
o | Intratympanic | transtympanic; through the eardrum; middle ear infusion; into the middle ear; middle ear injection; middle ear | The drug crosses the eardrum to act inside the bulla.
o | Intrapreputial | preputial; sheath infusion; into the prepuce; preputial infusion; prepuce; into the sheath | Flushing the sheath is a job for bulls and stallions.
o | Dental or periodontal | intradental; dental; subgingival; into the gum pocket; periodontal gel; intraligamentary; gingival; perioceutic; perioceutics; into the periodontal pocket; intrapulpal; intragingival; doxycycline gel; periodontal | Antibiotic gel can be tucked into a cleaned gum pocket.
o | Venous sinus injection | subcarapacial; supravertebral sinus; subcarapacial sinus; occipital sinus; dorsal cervical sinus; occipital venous sinus; subcarapacial vein; retro-orbital; retro-orbital sinus; retro-orbital injection | Turtles have a handy blood space just under the front of the shell.
o | Dorsal lymph sac | lymph sac; dorsal lymph sac injection; into the lymph sac | Frogs have roomy lymph spaces under the skin that take up drugs quickly.
o | Tail or ear vein | tail vein; ear vein; marginal ear vein; coccygeal vein; ventral coccygeal vein; dorsal coccygeal vein; ventral tail vein; lateral tail vein | Lizards, rabbits, pigs and rats call for less familiar veins.
o | Gill application | gills; gill spray; over the gills; branchial; topical to the gills; gill irrigation; through the gills | Water with anesthetic can be run over a fish's gills during surgery.
o | Cloacal | per cloaca; vent; percloacal; intracloacal; cloaca; vent brush; into the cloaca; cloacal drinking; vent application; cloacal drop | Older poultry vaccines were once brushed onto the vent.
o | Intradiscal | into the disc; chemonucleolysis; intradiscal injection; intradiskal; discolysis; condoliase | An enzyme injected into a disc can shrink its jelly core.
o | Intralymphatic | into a lymph node; intranodal; intralymphatic immunotherapy; lymph node injection; ILIT; intralymph node | Some allergy shots are placed in a lymph node.
o | Intrabursal | into a bursa; navicular bursa injection; bursal injection; navicular bursa; bursa injection | A needle into the navicular bursa treats selected horses.
o | Into a tendon or its sheath | into the tendon; tendon injection; tendon sheath injection; intrathecal tendon sheath; intratendinous injection; digital sheath injection; intraligamentous; intratendinous | Stem cells may be placed into a horse's torn tendon.
o | In milk | milk replacer; medicated milk replacer; in colostrum; mixed in milk; milk; colostrum | Young calves can take medicine mixed into their bottle.
o | Through the mother | transplacental; through the placenta; via the dam; transmammary; galactogenic; through milk; via the mother; maternal | Treating the dam can also dose the young before or after birth.
o | Sinus infusion | intrasinus; sinus flush; trephination; nasal infusion; clotrimazole infusion; into the sinuses; intrasinal; endosinusial; sinus trephination; nasal flush; frontal sinus infusion; intranasal infusion; sinus irrigation | Antifungal drug can fill the nose and sinuses of a sleeping dog.
o | Guttural pouch infusion | guttural pouch lavage; guttural pouch; into the guttural pouch; guttural pouch flush | Penicillin gel left in the pouch helps clear strangles carriers.
o | Iontophoresis or electroporation | electroporation; electrochemotherapy; electric current; electro-osmosis; electrovaccination; iontophoresis | A mild current or pulse pushes drug through a barrier.
o | Needle-free injector | needle-free; jet injector; needleless injector; vetjet; needle-free injection; pulse needle-free; jet injection; needleless; transdermal jet injection; needle-free device; biojector | A high-pressure jet carries some cat and pig vaccines through the skin.
o | Insufflation | powder insufflation; blown in; powder spray; nasal insufflation | Powder or gas is blown into a body space such as the nose.
o | Vascular access port | port; subcutaneous port; vascular access device; vascular port; port-a-cath | A small chamber under the skin spares the veins of cancer patients.
z | Central line | central venous catheter; central catheter; PICC line; central venous line; PICC; jugular catheter; multi-lumen catheter | A long catheter near the heart can carry irritating fluids.
o | Antibiotic beads | bone cement beads; PMMA beads; antibiotic-impregnated beads; collagen sponge; calcium sulfate beads; antibiotic bead; polymethylmethacrylate beads; gentamicin sponge; antibiotic impregnated beads; local depot | Beads left in a wound release antibiotic right where it is needed.
o | Wound application | wound dressing; wound flush; wound lavage; bandage; medicated bandage; irrigation; lavage; wet-to-dry dressing; dressing; medicated dressing; occlusive dressing; wound irrigation; flush; wound | Flushes and dressings hold a drug on damaged tissue.
o | Dialysis | hemodialysis; peritoneal dialysis; extracorporeal; dialysate; peritoneal lavage | The FDA list of routes includes this one, since fluid can carry drugs in.
o | Intratesticular | into the testicle; testicular; testicular injection; intratesticular injection; testicular block; intratesticular block; into the testis; intrafunicular; spermatic cord block | A splash of local anesthetic here makes a castration smoother.
o | Into the liver or bile duct | intrahepatic; intraportal; portal vein; intrabiliary; biliary | Mostly a research route, since it delivers drug straight to the liver.
o | Into the penis or prostate | intracavernosal; intracavernous; intracorpus cavernosum; intraprostatic; corpus cavernosum | In dogs with a stuck erection, a drug may be injected into the penis itself.
o | Intraovarian | into the ovary; intrafollicular; ovarian injection; follicular injection | Needles guided by ultrasound can reach an ovarian follicle in mares and cows.
o | Teat dip | teat dipping; teat spray; teat sealant; teat dips; teat disinfectant; post-milking dip; teat seal; pre-dip; iodine dip | Germ-killing dip coats each teat at milking.
o | Intracervical | endocervical; cervical; into the cervix; transcervical; cervix; intracervical gel | A cream on the cervix can help it relax before foaling is induced.
o | Into the intestine | intracecal; percutaneous cecal injection; intraduodenal; intestinal; intracecal injection; jejunostomy tube; J tube; jejunal; duodenal; into the cecum; J-tube | A surgically placed tube lets drugs skip the stomach.
o | Intra-abomasal | abomasal injection; abomasal; into the abomasum; omasal; reticular groove; esophageal groove | Drug can reach the true stomach of a ruminant directly.
o | Intracerebral | intracerebroventricular; intraventricular; into the brain; intracranial; ICV; intracranial injection; convection-enhanced delivery | Laboratory animals receive experimental drugs right in the brain.
o | Submucosal | submucosal injection; under the mucosa; soft palate injection; under the mucous membrane | A shallow injection in the mouth can numb a small area for surgery.
o | Base of the ear | behind the ear; ear base; caudal ear pinna; pinna injection; caudal aspect of the ear; base of ear injection | A cattle antibiotic is labeled for this spot to protect meat quality.
o | Acupuncture point injection | aquapuncture; acupoint injection; pharmacopuncture | Vitamin B12 or a drug is injected at an acupuncture point.
o | Tail fold | caudal fold; caudal tail fold; in the tail fold; caudal fold injection | Bovine tuberculosis testing uses this loose fold beside the tail.
q | In ovo | into the egg; in ovo injection; in-ovo; egg injection; in ovo vaccination; injected into the egg; egg inoculation; intra-amniotic egg injection; hatching egg injection; in-egg injection; in the egg | Most US broiler hatcheries give Marek vaccine to chicks before they hatch. A machine injects whole trays of eggs a few days early.
x | Syringe | needle and syringe; e-collar | That is equipment, and the question asks for the route.
x | BID | twice daily; SID; once daily; TID; QID; as needed; PRN; every 12 hours; once a day; twice a day | That is how often a drug is given, not the route.
x | Venipuncture | blood draw; cystocentesis; arthrocentesis; fine needle aspirate; blood sample; thoracocentesis | That takes a sample out and does not put a drug in.
x | Acupuncture | laser therapy; massage; physical therapy; shock wave therapy | That treatment does not deliver a drug by itself.
`),
  prompt("urine-exam-finding", "A thing found or measured in a urine sample", "Dipstick results, sediment, physical properties, chemistry, organisms and contaminants all count, in any animal.", `
h | Blood | red blood cells; RBCs; hematuria; erythrocytes; RBC; occult blood; bloody urine; heme; blood in the urine; red cells; microscopic hematuria; gross hematuria | Red urine or a color change on the strip gets noticed right away.
h | Protein | proteinuria; urine protein; protein in the urine | A key dipstick pad and an early clue to leaky kidneys.
h | Glucose | sugar; glucosuria; glycosuria; urine glucose; glucose in the urine | Sugar in urine makes everyone think of diabetes.
h | Bacteria | bacteriuria; UTI bacteria; germs; bacterial infection; rods; cocci; bugs | Rods and cocci are the reason many samples get checked.
h | Crystals | crystalluria; urine crystals; urinary crystals | Pet owners often hear this word after a urine test.
p | Struvite crystals | struvite; triple phosphate; magnesium ammonium phosphate; coffin lid crystals; triple phosphate crystals; MAP crystals; struvites; phosphate crystals; coffin lids; ammonium magnesium phosphate | The little coffin lids are what every tech wants to spot.
m | White blood cells | WBCs; leukocytes; pyuria; WBC; neutrophils; pus; leukocyturia; leukocyte esterase; pus cells; white cells; inflammatory cells | More than a few suggest inflammation somewhere in the tract.
m | Ketones | ketonuria; ketone bodies; acetoacetate; acetone; acetoacetic acid; beta-hydroxybutyrate; BHB; ketone | A strip pad that matters in diabetic pets and fresh dairy cows.
m | Specific gravity | USG; urine specific gravity; SG; urine concentration; concentration; sp gr; urine density; spec grav; isosthenuria; hyposthenuria; hypersthenuria; dilute urine; concentrated urine; isosthenuric; hyposthenuric; baruria | A drop on the refractometer shows how well kidneys save water.
m | pH | urine pH; acidity; alkaline urine; acidic urine; aciduria; alkaluria; alkalinity; acid urine; alkaline; acidic; acid | Grazers usually run alkaline and meat eaters acidic.
m | Bilirubin | bilirubinuria; conjugated bilirubin; bile pigment; bile; direct bilirubin | Even a small amount deserves attention in a cat.
m | Color | urine color; yellow; red urine; yellow urine; colour; pink urine; brown urine; orange urine; discolored urine; pigmenturia; dark urine; port wine; port wine urine; coffee colored; coffee colored urine; red; brown | The first thing noted, before any test is run.
m | Casts | cylindruria; urinary casts; tubular casts; renal casts; urine casts; cellular casts | Tiny tube-shaped molds formed deep inside the kidney.
m | Calcium oxalate crystals | calcium oxalate; oxalate; calcium oxalate dihydrate; calcium oxalate dihydrate crystals; oxalate crystals; envelope crystals; weddellite; COD; CaOx; dihydrate; dihydrate crystals; oxalates | The dihydrate form looks like a square envelope.
m | Epithelial cells | transitional epithelial cells; transitional cells; squamous cells; squamous epithelial cells; urothelial cells; skin cells; urothelium; bladder cells; transitional epithelium | Lining cells shed all along the way out.
m | Turbidity | cloudiness; clarity; cloudy urine; transparency; cloudy; clear; turbid urine; clear urine; appearance; cloudy appearance; turbid | Horse urine is naturally cloudy, which surprises beginners.
m | Sediment | urine sediment; urine sediment exam; active sediment | Spinning the tube packs the solid parts at the bottom.
m | Sperm | spermatozoa; semen; spermaturia; sperm cells | Normal to see in the urine of an intact male.
m | Urobilinogen | urobilinogenuria | It has a pad on most strips, though it helps little in animals.
m | Hemoglobin | hemoglobinuria; free hemoglobin; pigment; Hb | Red urine that stays red after spinning can come from burst red cells.
m | Odor | smell; urine odor; ammonia smell; foul smell; strong smell; sweet smell; ammonia odor | Bacteria that split urea give a sharp ammonia note.
m | Mucus | mucous; mucus threads; mucin; mucoid urine; stringy mucus; cylindroids; cylindroid | Horses make plenty, so their urine can be stringy.
z | Yeast | candida; candiduria; candida albicans; malassezia; fungi; budding yeast; funguria; candida cystitis; fungus | It is rare, and diabetes or long antibiotic use often sets it up.
z | Myoglobin | myoglobinuria; muscle pigment | Coffee-colored urine after a horse ties up comes from muscle.
z | Protein to creatinine ratio | UPC; UPC ratio; urine protein creatinine ratio; UPCR; UP:C; urine protein:creatinine; UP/C; protein creatinine ratio | One number that puts a value on protein loss.
z | Hyaline casts | hyaline cast | Clear, faint molds that low light makes easier to see.
z | Granular casts | granular cast; coarse granular casts; fine granular casts; muddy brown casts | Grainy ones hint at injury in the kidney tubules.
z | Waxy casts | waxy cast; broad casts | Sharp-edged and smooth, and never a normal finding.
z | Red blood cell casts | RBC casts; hemoglobin casts; erythrocyte casts; blood casts; red cell casts; hemoglobin cast | They show that bleeding began within the kidney itself.
z | White blood cell casts | WBC casts; leukocyte casts; white cell casts; pus casts | They point to infection within the kidney rather than the bladder.
z | Fatty casts | fatty cast; lipid casts; fat casts | Fat droplets trapped in the mold are seen most in cats.
z | Epithelial cell casts | renal tubular casts; epithelial casts; renal tubular epithelial cell casts; tubular cell casts | Tubule lining cells slough off in a tube shape.
z | Calcium oxalate monohydrate crystals | calcium oxalate monohydrate; picket fence crystals; whewellite; COM; hemp seed crystals; monohydrate crystals; ethylene glycol crystals; monohydrate | Flat, pointed picket shapes raise alarm for antifreeze.
z | Urate crystals | ammonium biurate; ammonium urate; thorn apple crystals; ammonium biurate crystals; urates; urate; ammonium acid urate; biurate; ammonium urate crystals; sodium urate; sodium urate crystals | Spiky brown balls make people check the liver.
z | Cystine crystals | cystine; hexagonal crystals; cystinuria; cystine crystalluria | Flat hexagons are never normal.
z | Calcium carbonate crystals | calcium carbonate; calcium carbonate crystalluria | Dumbbells and spiky balls are normal in horses and rabbits.
z | Bilirubin crystals | bilirubin crystalluria; bilirubin needles | Golden needles can be normal in concentrated dog urine.
z | Amorphous crystals | amorphous phosphate; amorphous urates; amorphous debris; amorphous phosphates; amorphous material; amorphous urate; amorphous phosphate crystals | Sandy grains with no shape often get in the way of the view.
z | Drug crystals | sulfa crystals; sulfonamide crystals; medication crystals; ampicillin crystals; sulfa drug crystals; sulfadiazine crystals; ciprofloxacin crystals; antibiotic crystals; contrast agent crystals; enrofloxacin crystals; acyclovir crystals; drug-associated crystals; sulfonamide; amoxicillin crystals; enrofloxacin; antibiotic crystal | Sulfa antibiotics can settle out as fans or sheaves.
z | Melamine crystals | melamine; melamine cyanurate; melamine cyanuric acid crystals; cyanuric acid | Round brown crystals were a mark of the 2007 pet food recall.
z | Fat droplets | lipid; lipiduria; fat; lipid droplets; fat globules; lipids; oil droplets | Round drops at different focus levels fool people into seeing red cells.
z | Cancer cells | tumor cells; neoplastic cells; transitional cell carcinoma cells; urothelial carcinoma cells; TCC; malignant cells; transitional cell carcinoma; atypical cells; neoplastic transitional cells; urothelial carcinoma; carcinoma cells | Bladder cancer sometimes sheds telltale cells into a sample.
z | BRAF mutation | BRAF; BRAF test; CADET BRAF; BRAF V595E; tumor DNA; BRAF gene mutation | A free-catch sample can carry the DNA change of canine bladder cancer.
o | Bladder tumor antigen | BTA test; BTA; veterinary bladder tumor antigen | This older cancer screen is easily fooled by blood or infection.
z | Albumin | microalbuminuria; albuminuria; urine albumin; MA; early renal damage test; low level albumin; microalbumin | It picks up smaller protein leaks than a standard strip.
z | Creatinine | urine creatinine; creatinine in urine; creatinine clearance | Labs use it to correct other results for dilution.
z | Cortisol | cortisol to creatinine ratio; UCCR; urine cortisol creatinine ratio; urine cortisol; cortisol creatinine ratio; urinary cortisol; UC:CR | A calm at-home sample helps rule out Cushing disease.
z | Urine culture result | culture; colony count; urine culture; bacterial culture; CFU; bacterial growth; culture and sensitivity; susceptibility; colony-forming units; positive culture; urine culture and sensitivity | Growing the bacteria shows which one is there and what can kill it.
z | E. coli | escherichia coli; UPEC; uropathogenic e coli; coliforms | The most common germ behind bladder infections in dogs.
z | Staphylococcus | staph; staphylococcus pseudintermedius; staph pseudintermedius; staphylococci; staphylococcus felis | It splits urea, which encourages struvite stones.
z | Proteus | proteus mirabilis | This germ turns urine alkaline and smelly.
z | Enterococcus | enterococci; enterococcus faecalis; enterococcus faecium | It shrugs off many antibiotics, so a culture result matters.
z | Streptococcus | strep; streptococci; streptococcus canis; beta-hemolytic strep | Chains of round germs may show up in a stained sediment.
z | Volume | urine output; urine volume; polyuria; oliguria; amount; quantity; anuria; UOP; amount of urine | Measuring it matters most in hospital patients with sick kidneys.
z | Osmolality | urine osmolality; osmolarity; urine osmolarity; Uosm | The truest measure of concentration, though few clinics run it.
z | Nitrite | nitrites; nitrituria; nitrate | The pad is on human strips and is not reliable in pets.
z | Hippuric acid crystals | hippuric acid; hippurate; hippurate crystals; calcium hippurate | An old name that was often given to monohydrate oxalate crystals.
z | Uric acid | uric acid crystals | Dalmatians are famous for passing a lot of it.
o | Allantoin | allantoin crystals | Most mammals turn uric acid into this easily dissolved product.
z | Xanthine crystals | xanthine; xanthinuria | Long-term allopurinol can bring them on.
z | Tyrosine crystals | tyrosine; tyrosinuria | Fine needles that hint at liver disease, though they are rare.
o | Leucine crystals | leucine | Round crystals with rings are linked with severe liver disease.
z | Calcium phosphate crystals | calcium phosphate; brushite; brushite crystals; apatite | Thin prisms that are easily confused with struvite.
z | Contaminants | debris; contamination; artifact; artifacts; dirt; cat litter; litter; foreign material; environmental contamination; environmental debris; contaminant | A sample scooped off the floor brings the floor along.
z | Fecal contamination | feces; stool; poop; fecal matter; fecal material; manure | Free-catch samples can pick up more than urine.
z | Hair or fibers | fur; fibers; cotton fibers; paper fibers; fiber; plant fibers; plant material; lint; hairs; cotton fiber; hair | Fibers can look just like casts to a hurried eye.
z | Starch or talc | glove powder; starch; talc; starch crystals; glove powder starch; talcum powder; cornstarch; starch granules | Glove powder shows a cross at the center of each grain.
z | Pollen | pollen grains; plant pollen | Grains that drift into the cup can pass for worm eggs.
z | Air bubbles | bubbles; foam; foamy urine; foaminess; froth; air bubble; frothy urine | Round and dark-edged, they show up under a badly placed cover slip.
z | Stones or grit | urolith; bladder stones; sand; grit; uroliths; stones; gravel; calculi; kidney stone; sandy urine; sabulous material; urinary stones; sludge; calcium sludge; bladder sludge | Tiny stones can wash out in a voided sample.
o | Bladder worm eggs | capillaria; pearsonema; capillaria plica; pearsonema plica; capillaria eggs; capillaria feliscati; bladder worm; bladder threadworm; capillaria felis cati; pearsonema feliscati; bladder worms; pearsonema eggs; bladderworm | Eggs with plugs at both ends give away a hair-thin bladder parasite.
o | Heartworm microfilariae | microfilaria; dirofilaria immitis; heartworm larvae; microfilariae; heartworm; dirofilaria | Baby heartworms slip in when blood leaks into the urine.
o | Swine kidney worm eggs | stephanurus dentatus; stephanurus; pig kidney worm; swine kidney worm; stephanurus eggs | Pigs on dirt pass these eggs in morning urine.
o | Parasite eggs | worm eggs; parasites; ova; parasite ova; whipworm eggs; roundworm eggs; worms; trichuris eggs; parasite; fecal parasite eggs; toxocara eggs; hookworm eggs | Most turn out to be gut worm eggs from stray feces.
o | Fungal hyphae | aspergillus; hyphae; aspergillosis; mold; aspergillus terreus; mould; alternaria; fungal elements; fungal spores | In a German Shepherd they may reveal body-wide aspergillosis.
o | Prototheca | prototheca zopfii; algae; prototheca organisms | Colorless algae from a widespread infection can wash out in urine.
o | Cryptococcus | cryptococcus neoformans; cryptococcal organisms; cryptococcus gattii | Budding yeast with a thick capsule can wash out of infected kidneys.
o | Fungal antigen | blastomyces; histoplasma antigen; histoplasma; blastomycosis antigen; histoplasmosis antigen; blasto antigen; blastomyces yeast; blasto; histo; galactomannan; aspergillus antigen; coccidioides antigen; blastomyces antigen | A urine antigen test can reveal a deep fungal infection without a biopsy.
o | Leptospira | leptospires; leptospirosis; leptospira PCR; spirochetes; lepto; leptospira DNA; lepto PCR | Kidneys shed this spiral germ, so handle such samples with gloves.
o | Encephalitozoon spores | encephalitozoon cuniculi; e cuniculi; e cuniculi spores; microsporidia; encephalitozoon; microsporidia spores | Rabbits with kidney infection pass tiny spores.
o | Klossiella | klossiella equi; klossiella sporocysts; coccidian sporocysts | A mostly harmless kidney parasite of horses that few people ever see.
o | Klebsiella | klebsiella pneumoniae | This gram-negative rod often comes with complicated infections.
o | Pseudomonas | pseudomonas aeruginosa | A stubborn germ that worries people because few pills work on it.
o | Enterobacter, Citrobacter or Serratia | enterobacter cloacae; citrobacter; serratia; enterobacter | Less common gut-type bacteria turn up after long hospital stays.
o | Corynebacterium | corynebacterium renale; corynebacterium urealyticum; diphtheroids; corynebacterium cystitidis | In cows it causes kidney infection, and in dogs it can crust the bladder.
o | Actinobaculum | actinobaculum suis; eubacterium suis; actinotignum | This germ causes bladder and kidney infection in sows.
o | Mycoplasma or ureaplasma | mycoplasma; ureaplasma; mycoplasma canis | Cell-wall-free germs that do not show on a routine sediment.
o | Distemper virus | distemper inclusions; inclusion bodies; viral inclusions; distemper inclusion bodies; canine distemper virus; virus; distemper PCR | Bladder cells of an infected dog may hold pink blobs.
o | Bence Jones protein | bence-jones proteins; light chains; paraprotein; bence jones proteinuria; free light chains; globulins; myeloma protein; light chain | A clue to plasma cell cancer that dipsticks tend to miss.
o | Urinary enzymes | GGT; urine GGT; GGT to creatinine ratio; NAG; N-acetyl-beta-D-glucosaminidase; enzymuria; urine GGT creatinine ratio; enzymes; urine NAG; tubular enzymes; amylase; urinary ALP; urine alkaline phosphatase; ALP; alkaline phosphatase; gamma-glutamyl transferase; gamma-glutamyl transpeptidase | Injured tubule cells spill enzymes such as GGT early.
o | Kidney injury biomarkers | NGAL; cystatin B; kidney injury molecule; KIM-1; neutrophil gelatinase-associated lipocalin; clusterin; kidney biomarkers; kidney injury molecule-1; retinol binding protein; biomarkers | Newer markers aim to catch kidney injury sooner.
o | Electrolytes | sodium; potassium; chloride; fractional excretion; phosphorus; magnesium; fractional excretion of sodium; phosphate; urine sodium; urine electrolytes; salt; urine potassium | Labs compare them with blood to judge how the tubules are working.
o | Calcium | urine calcium; hypercalciuria; calcium to creatinine ratio | Rabbits dump extra dietary calcium here, which makes thick white urine.
o | Urea | urea nitrogen; urine urea; urine urea nitrogen | This is the main nitrogen waste that mammals flush away.
o | Ammonia | ammonium; NH3; net acid excretion; NAE | Kidneys make it to carry off acid, and some bacteria make even more.
o | Amino acids | aminoaciduria; ornithine; COLA; urine amino acids; lysine; taurine; arginine; generalized aminoaciduria | A leak of these with sugar suggests Fanconi syndrome.
o | Organic acids | methylmalonic acid; organic aciduria; methylmalonic aciduria; MMA; L-2-hydroxyglutaric acid; lactate; lactic acid; orotic acid | Unusual acids can show up in puppies with inherited disease.
o | Mucopolysaccharides | glycosaminoglycans; GAGs; MPS spot test; mucopolysaccharide; oligosaccharides; heparan sulfate; dermatan sulfate; MPS | A spot test hints at storage disease in kittens and pups.
o | Porphyrins | porphyrin; porphyria; uroporphyrin; porphyrinuria; coproporphyrin; porphobilinogen; uroporphyrin I | Reddish-brown urine that glows under black light suggests a rare inherited disease.
o | Plant pigments | red plant pigment; dietary pigment; beet pigment; food dye; pyrocatechin | Rabbit urine can turn rusty orange from food and still be normal.
o | Methemoglobin | methemoglobinuria | Brown urine may hold oxidized pigment from burst red cells.
o | Drug pigment | dye; phenazopyridine; rifampin; methylene blue; drug discoloration; blue urine; green urine | Some medicines turn urine startling shades of orange, blue or green.
o | Biliverdin | biliverdinuria; green pigment; biliverdin pigment | Bird droppings with bright green urates point to liver trouble.
o | Drugs | drug screen; THC; medications; drug test; drug residues; illicit drugs; doping agents; drug metabolites; urine drug screen; barbiturates; cannabinoids; amphetamines; opiates; anabolic steroids; clenbuterol; cocaine; toxicology; banned substances; marijuana; cannabis | Racing officials rely on post-race samples.
o | Antifreeze | ethylene glycol; antifreeze dye; glycolic acid; fluorescein; fluorescence; glycolate | Some antifreeze carries a dye that can make early urine glow.
o | Hormones | estrogen metabolites; progesterone metabolites; pregnancy hormones; pregnanediol; estrone sulfate; progesterone; estrogen; cuboni test; pregnancy test; hormone metabolites; luteinizing hormone; LH; pregnancy; hcg | Zoos track cycles and pregnancy without touching the animal.
o | Metanephrines | normetanephrine; catecholamines; metanephrine; urinary metanephrines; epinephrine; normetanephrine to creatinine ratio | A high level suggests a tumor of the inner adrenal gland.
o | Heavy metals | lead; arsenic; copper; mercury; urine lead; cadmium; zinc | Exposure can sometimes be tracked by what the kidneys clear.
o | Fluoride | fluorine; urine fluoride | Cattle near some industries are checked for this mineral.
o | Iodine or selenium | iodine; urine iodine; urinary iodine; iodide; selenium; urine selenium | Urine levels reflect how much of these trace elements an animal takes in.
o | Mycotoxins | ergovaline; ergot alkaloids; urinary alkaloids; mycotoxin; zearalenone; ochratoxin | Cattle on toxic fescue pass its alkaloids within days.
o | Vitamin C | ascorbic acid; ascorbate | High levels can hide blood or sugar on a dipstick.
o | Macrophages | macrophage; monocytes; mononuclear cells; histiocytes | Large cleanup cells hint at long-standing inflammation.
o | Lymphocytes | lymphocyte; lymphoma cells; plasma cells | Mostly lymphocytes in a sample may mean lymphoma of the tract.
o | Eosinophils | eosinophiluria; eosinophil | An unusual find that suggests allergy, parasites or polypoid inflammation.
o | Ghost cells | red cell ghosts; lysed red blood cells; ghost red blood cells; erythrocyte ghosts; RBC ghosts | Dilute urine bursts red cells and leaves pale outlines.
o | Crenated red blood cells | crenated RBCs; crenated cells; shrunken red cells | Concentrated urine pulls water out and leaves them spiky.
o | Dysmorphic red blood cells | dysmorphic red cells; dysmorphic RBCs; acanthocytes; misshapen red blood cells | Blebs and odd shapes may mean the cells leaked through a damaged glomerulus.
o | Renal tubular cells | renal epithelial cells; renal tubular epithelial cells; tubular cells; kidney cells; caudate cells; caudate epithelial cells; renal cells; renal pelvis cells; RTE cells | Small round lining cells from high in the tract are hard to identify.
o | Blood clots | clot; fibrin; clots; blood clot; fibrin strands | A clot suggests brisk bleeding low in the tract.
o | Tissue fragments | tissue; chunk of tissue; necrotic tissue; bladder cast; bladder lining | Bits of bladder lining can slough after severe damage.
o | Cholesterol crystals | cholesterol; cholesterol plates | Notched flat plates are a rarity in animals.
o | Silica | silica crystals; silicate | Grazing animals and some dogs form hard stones from it.
o | Hemosiderin | hemosiderin granules; hemosiderinuria; iron; iron granules | Iron grains in tubule cells follow long-term red cell breakdown.
o | Lubricant | lubricating gel; ultrasound gel; catheter lubricant; KY jelly; gel; surgical lubricant | Gel used for a catheter can cloud the slide.
o | Mites or insects | insects; mites; maggots; flea dirt; ants; fleas; insect parts; mite | Tiny floor dwellers sometimes hitch a ride in the cup.
q | Giant kidney worm eggs | dioctophyma renale; dioctophyma; dioctophyme renale; giant kidney worm; dioctophyma eggs; kidney worm; kidney worm eggs; dioctophyme | The parent worm can grow to about 1 meter (3 feet) inside a dog's kidney, usually the right one. Its barrel-shaped, pitted eggs pass out in the urine.
x | Blood urea nitrogen | BUN; SDMA; ALT; blood glucose; packed cell volume; PCV; serum creatinine; hematocrit | That is measured in a blood sample.
x | Urinary tract infection | UTI; cystitis; diabetes; diabetes mellitus; kidney failure; kidney disease; pyelonephritis; FLUTD; bladder infection | That is a diagnosis, not something seen or measured in the sample.
x | Giardia | tapeworm segments; giardia cysts; coccidia; occult fecal blood | That is looked for in a fecal sample.
x | Refractometer | cystocentesis; free catch; catheterization; dipstick; urine dipstick; urinalysis; pH paper; centrifuge; microscope | That is a tool or method, not something found in the sample.
x | Platelets | platelet count; reticulocytes; clotting time; heinz bodies | That belongs to a blood count, not a urine exam.
`),
  prompt("respiratory-tract-part", "A part of the respiratory tract", "Airways, lungs, their linings and their parts count, in any animal, including birds, fish and insects. Breathing muscles and the rib cage do not.", `
h | Lung | lungs; pulmonary; pulmo; base of lung | The first organ anyone names for breathing.
h | Trachea | windpipe; tracheal lumen | The ringed windpipe is easy to feel in a dog's neck.
h | Nose | nasal; nasus; snout; muzzle | The front door of the airway in most mammals.
h | Larynx | voice box; voicebox | Home of the bark and the meow, and a landmark in every intubation.
h | Bronchus | bronchi; bronchial tree; primary bronchus; mainstem bronchus; principal bronchus; main bronchus; bronchial tubes; left bronchus; right bronchus; main stem bronchi | The windpipe splits into these, and bronchitis keeps the word familiar.
p | Syrinx | bird voice box; avian voice box; syrinx of birds; syringeal | Birds sing with this instead of a larynx, a favorite trivia fact.
m | Alveolus | alveoli; air sacs of the lung; alveolar sac; alveolar duct; alveolar sacs; alveolar ducts; pulmonary alveoli | Tiny bubbles where oxygen crosses into the blood.
m | Bronchiole | bronchioles; terminal bronchiole; respiratory bronchiole; terminal bronchioles; respiratory bronchioles | Small airways without cartilage that narrow in feline asthma.
m | Pharynx | throat; nasopharynx; oropharynx; laryngopharynx; nasal pharynx | Food and air share this crossroads.
m | Epiglottis | epiglottic cartilage | The flap that must be moved before an endotracheal tube can pass.
m | Nostril | naris; nares; external nares; nostrils; nasal operculum; operculum of the nostril; nare operculum | Pinched ones are a trademark of short-nosed dogs.
m | Air sac | air sacs; avian air sacs; clavicular air sac; cervical air sac; abdominal air sac; caudal thoracic air sac; cranial thoracic air sac; thoracic air sac; interclavicular air sac; anterior air sac; posterior air sac; caudal thoracic; cranial thoracic; abdominal airsac | Thin bellows that push air through a bird's stiff lungs.
m | Nasal cavity | nasal passage; nasal passages; cavum nasi; nasal chamber | Warms, wets and filters each breath.
m | Sinus | paranasal sinus; sinuses; frontal sinus; maxillary sinus; paranasal sinuses; sphenoid sinus; sphenopalatine sinus; caudal maxillary sinus; rostral maxillary sinus; conchal sinus; palatine sinus | Horses have huge ones that share space with their cheek teeth.
m | Turbinate | turbinates; nasal concha; conchae; nasal turbinate; ethmoid turbinate; concha; ethmoturbinate; ventral concha; dorsal concha; nasal conchae; nasal turbinates; ventral nasal concha; maxilloturbinate; dorsal nasal concha; nasoturbinate; ethmoid turbinates; ethmoid conchae; middle concha | Scroll-like bones that Aspergillus can eat away in dogs.
m | Vocal fold | vocal cord; vocal cords; vocal folds; vocal ligament; plica vocalis | They vibrate for sound and close to guard the airway.
m | Gill | gills; branchia; branchiae | The fish answer to breathing, and a fair reading of any animal.
m | Glottis | rima glottidis; laryngeal opening; glottic opening | The opening you aim for when placing a tube.
m | Soft palate | palatum molle; velum; elongated soft palate | Too long in many bulldogs, and too easily displaced in racehorses.
m | Lung lobe | lobe; cranial lung lobe; caudal lung lobe; middle lung lobe; right middle lung lobe; lung lobes; lobes; left cranial lung lobe; apical lobe; diaphragmatic lobe; right cranial lung lobe; cardiac lobe; caudal lobe; cranial lobe; right caudal lung lobe; left caudal lung lobe; middle lobe | Dogs have two on the left and four on the right.
z | Guttural pouch | guttural pouches; diverticulum of the auditory tube; auditory tube diverticulum | An air pouch off the horse's ear tube that is treated as part of the upper airway.
z | Nasal septum | septum; nasal septal cartilage; septal cartilage | The wall that keeps left and right nasal passages apart.
o | Vomer | vomer bone | This thin bone props up the lower edge of the nasal septum.
z | Tracheal ring | tracheal cartilage; tracheal rings; cartilage ring; C-shaped cartilage; tracheal cartilages; cartilage rings; tracheal cartilage ring; annular ligament; tracheal annular ligament; annular ligament of the trachea | They stay open like the letter C to prop up the windpipe.
z | Tracheal bifurcation | carina; tracheal carina; bifurcation of the trachea; bifurcation | The split where a tube must not go any farther.
z | Arytenoid cartilage | arytenoid; arytenoids; arytenoid cartilages; corniculate process; cuneiform process; vocal process; cuneiform | The part tied back in horses that roar and dogs with laryngeal paralysis.
z | Cricoid cartilage | cricoid; cricoid ring | The only full ring of the larynx, shaped like a signet ring.
z | Thyroid cartilage | adams apple; laryngeal prominence; thyroid lamina | A shield over the front of the voice box, named for its shape.
z | Laryngeal ventricle | laryngeal saccule; saccule; laryngeal saccules; lateral ventricle of the larynx; saccules; laryngeal ventricles | Little side pockets that turn inside out in struggling bulldogs.
z | Laryngeal cartilage | laryngeal cartilages; cartilage of the larynx; cartilage | A general term for the pieces that frame the voice box.
z | Pleura | visceral pleura; pulmonary pleura; pleural membrane; parietal pleura; mediastinal pleura; lung lining; pleural space; pleural cavity; costal pleura; pulmonary ligament; diaphragmatic pleura | A slick membrane that covers the lungs and lines the chest.
z | Lobar bronchus | secondary bronchus; lobar bronchi; secondary bronchi; tracheal bronchus; cranial bronchus | One branch feeds each lung lobe.
z | Segmental bronchus | tertiary bronchus; segmental bronchi; tertiary bronchi | Each one serves its own wedge of a lung lobe.
o | Bronchopulmonary segment | lung segment; bronchopulmonary segments | The wedge of lung served by one segmental bronchus.
z | Accessory lung lobe | accessory lobe; accessory lobe of the lung; intermediate lobe; azygos lobe | It tucks behind the heart, on the right side only.
z | Parabronchus | parabronchi; tertiary bronchi of birds; paleopulmo; neopulmo; paleopulmonic parabronchi; neopulmonic parabronchi; neopulmonic; paleopulmonic | Air flows one way through these straight tubes in bird lungs.
z | Air capillaries | air capillary; avian air capillaries; pneumocapillaries | Birds swap gases here instead of in alveoli.
z | Choana | choanae; internal nares; caudal nares; posterior nares; choanal slit; choanal opening | The slit in a parrot's palate is swabbed for infection tests.
z | Nasal vestibule | vestibule; vestibule of the nose; nasal vestibules | The skin-lined entry just behind the nostril.
z | Nasal meatus | ventral meatus; meatus; ventral nasal meatus; common meatus; dorsal meatus; middle meatus; meatuses; nasopharyngeal meatus; common nasal meatus; dorsal nasal meatus; middle nasal meatus | The ventral one is the safe path for a horse's stomach tube.
z | Nasal planum | planum nasale; nose leather; rhinarium; nose pad; nasal plane; philtrum | The bare, moist nose tip of dogs and cats.
z | False nostril | nasal diverticulum; diverticulum nasi | A blind pouch in the horse's nostril that traps wrongly aimed tubes.
z | Alar fold | wing of the nostril; ala nasi; nostril wing | A flabby one can vibrate and make a horse noisy.
z | Nasal cartilage | alar cartilage; nasal cartilages; alar cartilages | Curved cartilage lets a racehorse flare its nostrils wide.
o | Bone of the nose | bones of the nose; bridge of the nose; nasal bones; incisive bone | This thin bone roofs the nasal cavity.
z | Trachealis muscle | dorsal tracheal membrane; tracheal membrane; tracheal muscle; trachealis; dorsal membrane of the trachea | The floppy strip that sags in small dogs with a collapsing trachea.
z | Cilia | cilium; ciliated cells; mucociliary escalator; mucociliary apparatus; ciliated epithelial cells | Tiny hairs sweep mucus and dirt toward the throat.
z | Respiratory epithelium | ciliated epithelium; airway epithelium; epithelium; pseudostratified columnar epithelium; pseudostratified; pseudostratified epithelium | Tall ciliated cells line most of the airway.
z | Goblet cell | goblet cells; mucous cells | Mucus makers that multiply in long-term bronchitis.
z | Mucosa | mucous membrane; nasal mucosa; tracheal mucosa; respiratory mucosa; submucosa | The moist lining that swells and drips in a cold.
o | Airway or nasal gland | bronchial glands; submucosal glands; mucous gland; lateral nasal gland; mucous glands; salt gland; bowmans gland; olfactory gland; nasal gland; nasal glands; airway gland | Glands keep the lining wet, and in seabirds some dump extra salt.
z | Pneumocyte | type II pneumocyte; type I pneumocyte; alveolar epithelial cell; pneumocytes; type 2 pneumocytes; alveolar cells; type 1 pneumocytes; pneumonocyte; type II alveolar cell | Type II cells make the surfactant that keeps lungs open.
z | Alveolar macrophage | pulmonary macrophage; dust cell; alveolar macrophages; pulmonary intravascular macrophage; lung macrophage; heart failure cell | The clean-up crew that shows up in airway wash samples.
z | Pulmonary capillary | alveolar capillary; alveolar capillaries; pulmonary capillaries | Red cells pass through almost single file to pick up oxygen.
z | Alveolar wall | blood-gas barrier; alveolar membrane; blood-air barrier; respiratory membrane; alveolar-capillary membrane; alveolar septum; interalveolar septum; alveolar walls; interalveolar septa; alveolar septa | The barrier for oxygen is far thinner than a hair.
z | Interstitium | lung parenchyma; pulmonary interstitium; lung interstitium; parenchyma; pulmonary parenchyma; interstitial tissue; lung tissue | The scaffold between air spaces, and a pattern on chest films.
z | Hilum | pulmonary hilus; hilus; lung hilum; hilus of the lung; root of the lung; pulmonary hilum; lung root | The spot where airways and vessels enter each lung.
z | Upper respiratory tract | upper airway; upper airways; URT; conducting zone; conducting airways | A broad region from the nostrils down to the larynx.
z | Lower respiratory tract | lower airway; lower airways; LRT; respiratory zone; small airways | Everything from the trachea or bronchi to the air spaces.
m | Airway | airways; air passage; air passages; respiratory passage | The broad answer for any tube that carries air.
z | Infraorbital sinus | infraorbital sinuses; suborbital sinus | A swollen one makes a bird bulge below the eye.
z | Cere |  | The soft patch around a budgie's nostrils also hints at its sex.
z | Trunk | elephant trunk; proboscis | An elephant breathes, drinks and grabs with this long nose and lip.
z | Tonsil | pharyngeal tonsil; adenoid; palatine tonsil; tonsils; adenoids; nasopharyngeal tonsil; pharyngeal lymphoid tissue; tonsillar crypt | A patch of immune tissue that guards the back of the throat.
z | Mouth | oral cavity; oral; mouth cavity | A second way in for air, and the main one for a panting dog.
o | Pessulus | pessular bar; pessulus of the syrinx | A small bony bar at the fork inside many birds' voice box.
o | Tympaniform membrane | medial tympaniform membrane; lateral tympaniform membrane; tympaniform membranes; syringeal membrane; labia of the syrinx; syringeal labia; membrana tympaniformis | The part of the syrinx that shakes to make song.
o | Syringeal bulla | tracheal bulla; bulla syringealis; osseous bulla | A bony bubble that reveals a drake on an x-ray.
o | Secondary bronchi of birds | ventrobronchi; dorsobronchi; mesobronchus; medioventral bronchi; mediodorsal bronchi; ventrobronchus; laterodorsal bronchi; lateroventral bronchi; saccobronchus; intrapulmonary bronchus; mesobronchi | Clever airflow between these sets keeps bird breath moving one way.
o | Book lung | book lungs | Spiders and scorpions stack thin leaves like pages.
o | Book gill | book gills | Horseshoe crabs breathe with flapping page-like plates.
o | Spiracle | spiracles; stigma; spiracular opening; stigmata | Insects let air in through holes along the body.
o | Insect trachea | tracheole; tracheoles; insect tracheae; tracheal system; insect air sac; tracheal tube of insects | Air pipes deliver oxygen straight to an insect's muscles.
o | Operculum | gill cover; opercula; bony operculum; opercular | The hinged plate that helps pump water across the gills.
o | Gill filament | primary lamella; gill filaments; secondary lamella; lamellae; gill lamella; gill lamellae; primary lamellae; secondary lamellae; lamella | Microscopic folds give a trout far more surface than you would guess.
o | Gill arch | gill arches; branchial arch; branchial arches | The bony support that holds rows of filaments.
o | Gill raker | gill rakers | Comb-like spines keep food off the delicate filaments.
o | Gill slit or chamber | gill slit; gill slits; gill chamber; gill cavity; branchial chamber | Sharks show five to seven open slits, while bony fish hide theirs.
o | Pseudobranch | pseudobranchs; pseudobranchia; false gill | A small gill-like patch inside the operculum that helps supply the eye.
o | Tracheal gill | tracheal gills; mayfly gills; rectal gills | Mayfly nymphs breathe underwater through these thin plates full of air tubes.
o | Labyrinth organ | labyrinth; suprabranchial organ | Bettas use this maze near the gills to breathe air.
o | Swim bladder | gas bladder; air bladder; physostomous swim bladder | Gars and some other fish use it as a lung.
o | Pneumostome | breathing pore; mantle cavity; lung of snails; snail lung | Land snails breathe through this hole on the side.
o | Siphon | breathing tube; siphon tube; respiratory siphon | Mosquito larvae hang from the water surface by one.
o | Skin of amphibians | cutaneous respiration; skin; amphibian skin; frog skin | A frog can take in much of its oxygen here.
o | External gills | external gill; axolotl gills; feathery gills; tadpole gills | The axolotl keeps its fluffy ones for life.
o | Tracheal lung | vascular lung; saccular lung; snake air sac; avascular lung; caudal air sac of snakes; right lung of snakes; faveoli; faveolus; reptile air sac; saccular lung of snakes | Many snakes rely on one long lung with a plain sac at the end.
o | Palatopharyngeal arch | intrapharyngeal ostium; ostium intrapharyngeum; palatopharyngeal fold; palatopharyngeal arches | This rim seals around the horse's larynx so the animal breathes only through its nose.
o | Piriform recess | piriform fossa; pyriform sinus; pyriform recess | A gutter beside the larynx where swallowed food slides past.
o | Pharyngeal recess | dorsal pharyngeal recess | A small blind pouch in the roof of the horse's throat.
o | Aryepiglottic fold | aryepiglottic folds; glossoepiglottic fold; subepiglottic tissue | A loose edge here can flutter in galloping racehorses.
o | Vestibular fold | ventricular fold; false vocal cord; false vocal cords; vestibular folds; false vocal fold; vestibular ligament | It sits just in front of the true vocal fold in dogs.
o | Laryngeal vestibule | laryngeal inlet; aditus laryngis; laryngeal cavity | The space inside the voice box before the vocal folds.
o | Infraglottic cavity | subglottis; subglottic space; infraglottic space | The space below the vocal folds leads straight into the trachea.
o | Vomeronasal organ | jacobsons organ; VNO; jacobson organ; organum vomeronasale | A scent organ in the floor of the nose, behind the flehmen face.
o | Incisive duct | nasopalatine duct | A small passage links the mouth and nose behind the upper incisors.
o | Olfactory epithelium | olfactory mucosa; olfactory region; olfactory receptor; olfactory recess; olfactory cells; olfactory receptor cells; olfactory receptors | A dog's nose holds a very large sheet of scent-sensing lining.
o | Ethmoid bone | cribriform plate; cribriform; ethmoid; ethmoid labyrinth; ethmoidal labyrinth | Smell nerves pass to the brain through its sieve-like plate.
o | Nasolacrimal duct opening | nasolacrimal duct; nasal punctum; tear duct opening; nasolacrimal opening; nasolacrimal orifice; nasal puncta | Tears drain out just inside the nostril.
o | Laryngeal muscle | cricoarytenoideus dorsalis; dorsal cricoarytenoid; cricoarytenoid muscle; cricothyroid; cricoarytenoideus dorsalis muscle; cricothyroid muscle; vocalis; laryngeal muscles; vocalis muscle; cricoarytenoideus lateralis; dorsal cricoarytenoid muscle; purring muscles | One small muscle here opens the airway with each breath.
o | Laryngeal ligament or membrane | cricothyroid ligament; cricothyroid membrane; cricotracheal ligament | An emergency airway in a dog can go through the cricothyroid membrane.
o | Cardiac notch | cardiac notch of the lung | A gap between lobes where the heart lies near the chest wall.
o | Lung apex or base | lung apex; base of the lung; apex of the lung; lung base; apex; base | Simple words for the front tip and the back face of a lung.
o | Lung fissure | interlobar fissure; pulmonary fissure; pleural fissure | These clefts show up as lines on x-rays when fluid seeps in.
o | Pulmonary acinus | acinus | The working cluster at the end of one small airway.
o | Pulmonary lobule | lobule; secondary pulmonary lobule; lung lobule; lobules | Pig and cattle lungs show their lobules as a clear patchwork.
o | Pore of Kohn | alveolar pore; pores of kohn; canals of lambert; collateral ventilation channel | Tiny holes let air pass between neighboring alveoli.
o | Interlobular septum | interlobular septa | Thick sheets divide cattle lung, so air can track along them.
o | Club cell | clara cell; club cells; clara cells; bronchiolar exocrine cell | A small-airway cell that helps break down inhaled poisons.
o | Basal cell | basal cells; airway stem cell | Quiet cells low in the airway lining replace the ones that wear out.
o | Brush cell | tuft cell; brush cells; tuft cells | A rare airway cell with a tuft that may sense irritants.
o | Neuroendocrine cell | neuroendocrine cell of the lung; neuroepithelial body; pulmonary neuroendocrine cell | These small clusters are thought to sense oxygen and airway chemicals.
o | Airway smooth muscle | smooth muscle; bronchial smooth muscle; bronchial muscle | It clamps down during an asthma attack.
o | Bronchus-associated lymphoid tissue | BALT; bronchial lymphoid tissue | Immune patches sit along the airways of rabbits, cattle and birds.
o | Pulmonary surfactant | surfactant; lung surfactant | A slippery film that keeps newborn lungs from sticking shut.
o | Mucus | mucous blanket; periciliary layer; airway lining fluid; mucus layer | The sticky layer traps dust before cilia sweep it out.
o | Lung blood vessel | pulmonary artery; pulmonary vein; bronchial artery; pulmonary arteries; pulmonary veins; pulmonary vessels; lung vessels; bronchial arteries; pulmonary artery or vein | Vessels follow the airways and help vets read a chest film.
o | Tracheal loop | tracheal loops; coiled trachea; sternal tracheal loop; tracheal coil | Cranes and swans pack extra windpipe into the breastbone.
o | Complete tracheal ring | complete tracheal rings; closed tracheal ring | Birds have fully closed rings, so a tube cuff can injure them.
o | Median tracheal septum | double trachea; tracheal septum | Some penguins have a wall that splits the windpipe in two.
o | Laryngeal air sac | throat sac; laryngeal sac; vocal sac; gular sac; gular pouch; laryngeal air sacs; throat pouch | Some apes and frogs boom louder with an inflated pouch.
o | Phonic lips | phonic lip; monkey lips; museau de singe | Dolphins click with these inside the nose, not with the larynx.
o | Nasal sacs of dolphins | nasal sacs; nasal air sacs; vestibular sac of dolphins | Dolphins recycle air through these pouches below the blowhole to make sound.
q | Blowhole | blowholes; whale nostril; dolphin nostril; blow hole; nostril of a whale | It is a nostril that moved to the top of the head. Toothed whales have one opening, and baleen whales have two.
x | Diaphragm | intercostal muscle; intercostal muscles; intercostals; diaphragm muscle | It powers breathing, but it is a muscle and not part of the airway or lungs.
x | Rib | ribs; rib cage; sternum; thorax; chest wall; chest; thoracic cavity | The chest frame protects the lungs, but it is not part of the tract.
x | Esophagus | gullet; food pipe | It runs beside the trachea but carries food to the stomach.
x | Heart | thymus; pericardium | It sits between the lungs and belongs to a different system.
x | Mediastinum | mediastinal space | This is the space between the lungs, not a part of the airway.
x | Eardrum | eustachian tube; auditory tube; cochlea; tympanic bulla | That belongs to the ear, although a tube links it to the throat.
`),
  prompt("deer-species", "A species of deer", "Any member of the deer family, Cervidae, living or extinct. Well-known subspecies and the names of deer groups also count.", `
h | White-tailed deer | whitetail; white-tail; odocoileus virginianus; whitetail deer; virginia deer; texas whitetail; hilton head white-tailed deer | The deer of American backyards, roadsides and Bambi's Disney makeover.
h | Reindeer | caribou; rangifer tarandus; rangifer; cariboo | Santa's team, and the only deer in which females usually grow antlers.
h | Elk | wapiti; cervus canadensis; american elk; north american elk | A huge bugling deer of the Rockies and a familiar name.
h | Red deer | cervus elaphus; european red deer; western red deer; scottish red deer; cervus | The classic antlered stag of Scottish paintings.
h | Mule deer | odocoileus hemionus; muley; mulie; rocky mountain mule deer; odocoileus; california mule deer; desert mule deer; burro deer; cedros island mule deer | Its big mule-like ears make the name easy to recall.
p | Moose | alces alces; alces; eurasian elk; european elk; swamp donkey; alceini | The clever answer, since many people forget it is the largest deer.
m | Fallow deer | dama dama; european fallow deer; dama; common fallow deer; fallow | Spotted, with palm-shaped antlers, and a fixture of English parks.
m | Roe deer | capreolus capreolus; european roe deer; western roe deer; capreolus; roebuck; chevreuil; roe | A small woodland deer all over Europe.
m | Sika deer | cervus nippon; sika; japanese deer; japanese sika; northern spotted deer; north china sika deer; south china sika deer; shanxi sika deer; sichuan sika deer | The bowing deer of Nara belong to this species.
m | Muntjac | barking deer; muntiacus; muntjak; rib-faced deer; muntiacini | A small Asian deer with tusks and a dog-like bark.
m | Axis deer | chital; axis axis; cheetal; indian spotted deer; axis; spotted deer | Native to India and now running wild in Texas and Hawaii.
m | Black-tailed deer | blacktail; columbian black-tailed deer; odocoileus hemionus columbianus; blacktail deer; columbian blacktail; columbian black tail; columbian black-tail | The Pacific coast form of the mule deer.
m | Key deer | florida key deer; odocoileus virginianus clavium; toy deer | A dog-sized whitetail found only in the Florida Keys.
m | Sambar | rusa unicolor; sambar deer; cervus unicolor; sambur; rusa; sri lankan sambar; formosan sambar; indian sambar | A big dark deer on the tiger's menu in India.
m | Water deer | chinese water deer; hydropotes inermis; hydropotes; vampire deer; korean water deer; hydropotinae | Bucks have long fangs in place of antlers.
o | Old World deer | cervinae; cervini; plesiometacarpal deer | This subfamily holds red deer, fallow deer, muntjacs and their kin.
o | New World deer | capreolinae; odocoileini; odocoileinae; telemetacarpal deer; capreolini; rangiferini | Moose, reindeer and roe deer belong here too, despite the name.
m | Pudu | pudus; pudu deer; pudú | The smallest deer of all, knee-high and shy.
z | Southern pudu | pudu puda; pudu pudu; chilean pudu | The species most often seen in zoos, from Chile and Argentina.
z | Northern pudu | pudu mephistophiles; pudella mephistophiles; pudella | Lives in high Andean forests and is even smaller than its cousin.
o | Peruvian Yungas pudu | pudella carlae; yungas pudu | Named only in 2024, after its split from the northern pudu.
z | Barasingha | swamp deer; rucervus duvaucelii; rucervus; barasinga; cervus duvaucelii | Its Hindi name means twelve-tined, for its many antler points.
z | Eld's deer | brow-antlered deer; thamin; rucervus eldii; panolia eldii; elds; panolia; cervus eldii | Its antlers sweep forward over the brow in a bow shape.
z | Hog deer | indian hog deer; axis porcinus; hyelaphus porcinus; hyelaphus; indochinese hog deer | It scurries low through the brush like a pig.
z | Marsh deer | blastocerus dichotomus; blastocerus; pantano deer; cervo do pantanal | South America's largest deer has webbing between its hoof toes.
z | Pampas deer | ozotoceros bezoarticus; ozotoceros; venado; pampas | Bucks of these grasslands are known for a garlic-like smell.
z | Tufted deer | elaphodus cephalophus; elaphodus | Named for the dark tuft between its ears, with small fangs below.
z | Brocket deer | brocket; mazama; brockets; mazama deer | A group of small, spike-antlered forest deer from Latin America.
z | Red brocket | mazama americana; south american red brocket; red brocket deer | A shy, reddish forest deer from much of South America.
z | Gray brocket | brown brocket; mazama gouazoubira; grey brocket deer; guazuvira; subulo gouazoubira; subulo; gray brocket deer | A small gray-brown deer of drier South American scrub.
z | Rusa deer | javan rusa; rusa timorensis; timor deer; sunda sambar; javan deer; javan rusa deer; cervus timorensis; timor rusa | Farmed in Australia and other places far from its island home.
z | White-lipped deer | thorolds deer; cervus albirostris; przewalskium albirostris; thorold; przewalskium | Grazes the thin air of the Tibetan Plateau.
z | Siberian roe deer | capreolus pygargus; eastern roe deer; siberian roe; tartarian roe deer | Larger than its European cousin, with bigger antlers.
z | Persian fallow deer | mesopotamian fallow deer; dama mesopotamica; dama dama mesopotamica; persian fallow; mesopotamian; mesopotamian fallow | Thought lost until a few were found in Iran in the 1950s.
z | Reeves's muntjac | reeves muntjac; muntiacus reevesi; chinese muntjac; formosan muntjac | Escapees made this the muntjac of English gardens.
z | Red muntjac | muntiacus muntjak; southern red muntjac; common muntjac; sundaic red muntjac | Lives in Southeast Asia, on islands such as Borneo, Java and Sumatra.
z | Indian muntjac | northern red muntjac; muntiacus vaginalis; kakar; indian red muntjac; muntiacus muntjak vaginalis | Females have only six chromosomes, the lowest count known in mammals.
o | Malabar red muntjac | malabar muntjac; muntiacus malabaricus | The red muntjac of the Western Ghats and Sri Lanka.
z | Roosevelt elk | olympic elk; cervus canadensis roosevelti; roosevelts elk; roosevelt wapiti | The largest North American elk, from the wet Pacific coast.
z | Tule elk | cervus canadensis nannodes; dwarf elk; tule wapiti | California's small elk came back from a tiny remnant herd.
z | Rocky Mountain elk | cervus canadensis nelsoni; rocky mountain wapiti | The Yellowstone form that most tourists photograph.
z | Coues deer | coues white-tailed deer; arizona whitetail; odocoileus virginianus couesi; coues whitetail; fantail deer | A small desert whitetail prized by hunters.
z | Columbian white-tailed deer | columbian whitetail; columbian white-tailed; odocoileus virginianus leucurus | A whitetail of Oregon and Washington, once listed as endangered.
z | Sitka deer | sitka black-tailed deer; odocoileus hemionus sitkensis; sitka blacktail | A stocky island blacktail from Alaska's rainforest coast.
z | Woodland caribou | boreal woodland caribou; rangifer tarandus caribou; mountain caribou; boreal caribou; forest caribou; southern mountain caribou | A forest form that no longer lives in the lower 48 states.
z | Barren-ground caribou | rangifer tarandus groenlandicus; barren ground caribou; tundra caribou | Its herds make some of the longest land migrations on Earth.
z | Porcupine caribou | grants caribou; rangifer tarandus granti; porcupine herd | Named for a river, this herd calves on the Arctic coast of Alaska and Yukon.
z | Irish elk | giant deer; megaloceros giganteus; megaloceros; irish giant deer; great irish elk; irish deer | Extinct, and its antlers spread about as wide as a small car is long.
z | Hangul | kashmir stag; cervus hanglu; central asian red deer; kashmir deer; cervus hanglu hanglu | A rare red deer that survives mainly near Srinagar.
z | Alaskan moose | alces alces gigas; alaska moose; yukon moose; alaska-yukon moose | The giant among living deer.
z | Shiras moose | shiras; alces alces shirasi; yellowstone moose; wyoming moose | The smallest North American moose, from the southern Rockies.
o | Eastern moose | alces alces americana; alces americanus; american moose | Winter ticks have hit this New England form hard.
o | Western moose | northwestern moose; alces alces andersoni | The moose of western Canada and the upper Midwest.
o | Siberian moose | ; yakut moose; alces alces pfizenmayeri | Covers the moose of the great Siberian forests.
o | Ussuri moose | ussuri elk; amur moose; manchurian moose; alces alces cameloides | The smallest moose, often with simple antlers, from the Amur region.
o | Chukotka moose | chukotka elk; east siberian moose; alces alces buturlini | A giant of far northeastern Russia that rivals the Alaskan moose.
o | Caucasian moose | alces alces caucasicus; caucasus moose | This moose of the Caucasus was hunted to extinction.
z | Taruca | north andean deer; hippocamelus antisensis; peruvian guemal; north andean huemul; north andean guemal; taruka; north andean | A stocky Andean deer of high rocky slopes.
z | Huemul | south andean deer; hippocamelus bisulcus; guemal; hippocamelus; chilean huemul; south andean huemul; patagonian huemul; andean deer | It stands on Chile's coat of arms beside a condor.
o | Svalbard reindeer | rangifer tarandus platyrhynchus; spitsbergen reindeer | Short legs and a round body suit it to Arctic islands.
o | Peary caribou | rangifer tarandus pearyi; pearyi | A small white caribou of Canada's far northern islands.
o | Dawson's caribou | queen charlotte islands caribou; rangifer tarandus dawsoni; haida gwaii caribou | It lived only on Haida Gwaii and died out in the early 1900s.
o | Finnish forest reindeer | rangifer tarandus fennicus; forest reindeer; european forest reindeer | Long-legged for deep snow, and rarer than the herded kind.
o | Mountain reindeer | eurasian tundra reindeer; wild reindeer; norwegian reindeer; tundra reindeer; rangifer tarandus tarandus | Norway still has some truly wild herds in its southern mountains.
o | Maral | caspian red deer; maral deer; cervus elaphus maral; caucasian red deer; eastern red deer; noble deer; persian red deer | A large red deer from the Caucasus and northern Iran.
o | Altai wapiti | altai maral; cervus canadensis sibiricus; altai elk; siberian wapiti; siberian elk; altai | Farmed in Siberia for its velvet antler.
o | Tian Shan wapiti | tianshan wapiti; tien shan maral; cervus canadensis songaricus; tien shan wapiti; tian shan maral | A large wapiti from the mountains between China and Kyrgyzstan.
o | Manchurian wapiti | izubra; cervus canadensis xanthopygus; manchurian elk; izubr; manchurian red deer | A reddish elk that Amur tigers hunt.
o | Alashan wapiti | alashan elk; cervus canadensis alashanicus; alashan red deer | A small wapiti of arid northern China.
o | Shou | tibetan red deer; sikkim stag; cervus canadensis wallichi; wallichs deer; sikkim deer | A Tibetan red deer once believed to be extinct.
o | MacNeill's deer | sichuan deer; sichuan red deer; cervus canadensis macneilli | A pale deer of high ground in western China.
o | Gansu red deer | kansu red deer; cervus canadensis kansuensis; gansu deer | A red deer of north-central China that is also farmed for velvet.
o | Bactrian deer | bukhara deer; bactrian wapiti; bokhara deer; cervus hanglu bactrianus | Lives in river thickets that cross Central Asian deserts.
o | Yarkand deer | yarkand stag; cervus hanglu yarkandensis; tarim red deer; tarim deer; tarim | A desert river deer of the Tarim Basin in western China.
o | Barbary stag | barbary deer; atlas deer; cervus elaphus barbarus; barbary red deer; atlas stag; african red deer | The only deer native to Africa.
o | Corsican red deer | sardinian deer; cervus elaphus corsicanus; cervus corsicanus; tyrrhenian red deer; corsican deer; sardinian red deer | A small island red deer returned to Corsica from Sardinia.
o | Spanish red deer | iberian red deer; cervus elaphus hispanicus; iberian deer | A smaller regional form from the Iberian Peninsula.
o | Norwegian red deer | cervus elaphus atlanticus | A smaller red deer of Norway's western coast.
o | Central European red deer | cervus elaphus hippelaphus; crimean red deer; carpathian red deer; cervus elaphus pannonensis; pannonian red deer | The large mainland stag prized for heavy antlers.
o | Eastern elk | cervus canadensis canadensis; eastern wapiti | Hunted out of the eastern United States in the 1800s.
o | Merriam's elk | cervus canadensis merriami; merriams wapiti | The lost elk of Arizona and New Mexico.
o | Manitoban elk | cervus canadensis manitobensis; manitoba elk; prairie elk | The prairie form, seen in Riding Mountain and nearby parks.
o | Formosan sika deer | taiwan sika; cervus nippon taiouanus; formosan sika; formosan deer | Gone from the wild on Taiwan, then released again from captive stock.
o | Dybowski's sika deer | dybowskis deer; manchurian sika; manchurian sika deer; ussuri sika deer; dybowskis sika; cervus nippon hortulorum; dybowski; dybowskis | A large northern form farmed for velvet antler.
o | Yezo sika deer | ezo deer; hokkaido sika; yezo sika; ezo sika deer; hokkaido deer | Hokkaido's big sika causes many train delays and car crashes.
o | Vietnamese sika deer | vietnamese sika; vietnamese deer; cervus nippon pseudaxis; tonkin sika; indochinese sika; indochinese sika deer | Nearly all of them live in captivity or managed herds.
o | Yakushima sika deer | yakushika; yakushima deer; yakushima sika | A small island form that shares its forest with macaques.
o | Kerama deer | kerama sika; cervus nippon keramae | A tiny sika of the Kerama Islands near Okinawa.
o | Sangai | manipur brow-antlered deer; dancing deer; manipur elds deer; rucervus eldii eldii; panolia eldii eldii; manipur deer | The state animal of Manipur walks on floating mats of plants.
o | Schomburgk's deer | rucervus schomburgki; schomburgk; schomburgks | A Thai deer with basket-like antlers that died out in the 1930s.
o | Visayan spotted deer | philippine spotted deer; rusa alfredi; alfreds deer; prince alfreds deer; visayan deer; cervus alfredi; prince alfreds spotted deer; prince alfreds rusa | A rare spotted forest deer of the central Philippines.
o | Philippine deer | philippine brown deer; rusa marianna; philippine sambar; philippine rusa; mariana deer; guam deer; cervus mariannus | Brown, small and brought long ago to Guam.
o | Calamian deer | calamian hog deer; axis calamianensis; hyelaphus calamianensis; philippine hog deer; calamianes deer; calamian | Found only on a few small islands near Palawan.
o | Bawean deer | bawean hog deer; kuhls deer; axis kuhlii; hyelaphus kuhlii; bawean; kuhls hog deer | One small Indonesian island holds the whole wild population.
o | Giant muntjac | large-antlered muntjac; muntiacus vuquangensis; megamuntiacus; vu quang muntjac; megamuntiacus vuquangensis | Science met it only in the 1990s, in Vietnam and Laos.
o | Leaf muntjac | leaf deer; muntiacus putaoensis; putao muntjac | Hunters wrapped its small body in one large leaf.
o | Hairy-fronted muntjac | black muntjac; muntiacus crinifrons; crinifrons | A dark Chinese muntjac with a shaggy forehead.
o | Fea's muntjac | tenasserim muntjac; muntiacus feae; feas muntjac | Known from the hills between Myanmar and Thailand.
o | Gongshan muntjac | muntiacus gongshanensis; gongshan | A little-known muntjac from the China and Myanmar border.
o | Bornean yellow muntjac | muntiacus atherodes; yellow muntjac; bornean muntjac | Lives beside the red muntjac in Borneo's forests.
o | Roosevelt's muntjac | muntiacus rooseveltorum; roosevelts barking deer | The first specimen came from an expedition by two sons of Theodore Roosevelt.
o | Truong Son muntjac | annamite muntjac; muntiacus truongsonensis; truong son | Described in the 1990s from the Annamite Mountains of Vietnam.
o | Pu Hoat muntjac | muntiacus puhoatensis; puhoat muntjac | So little is known of it that its status is still debated.
o | Sumatran muntjac | muntiacus montanus; sumatran mountain muntjac; montane muntjac | Rediscovered when a snared animal was found in 2002.
o | Little red brocket | mazama rufina; ecuador red brocket; dwarf red brocket | A small, dark-faced deer of Andean cloud forest.
o | Dwarf brocket | mazama chunyi; chunyi; bolivian brocket; peruvian dwarf brocket | A little Andean brocket from Peru and Bolivia.
o | Merida brocket | mazama bricenii; gray dwarf brocket; rufous brocket; merida brown brocket | Tied to misty mountains around western Venezuela.
o | Pygmy brocket | mazama nana; hand brocket; brazilian dwarf brocket | A tiny forest deer from around the Iguazu Falls region.
o | Small red brocket | mazama bororo; bororo; mazama jucunda; sao paulo bororo | A threatened deer of Brazil's Atlantic Forest, told apart by its chromosomes.
o | Amazonian brown brocket | mazama nemorivaga; amazonian brocket; passalites nemorivagus; passalites; amazonian gray brocket | Lives in the shade of the Amazon, apart from its gray cousin.
o | Central American red brocket | mazama temama; temazate; central american brocket; mexican red brocket | The brocket of Mexican and Central American forest.
o | Yucatan brown brocket | mazama pandora; odocoileus pandora; yucatan brocket; yucatan deer | A Yucatan deer that may be nearer to whitetails than to brockets.
o | Stag-moose | cervalces scotti; cervalces; stag moose; ancient moose | An Ice Age animal like a moose with a deer-like face.
o | Broad-fronted moose | cervalces latifrons | An Ice Age giant of Eurasia, among the largest deer ever.
o | Bush-antlered deer | eucladoceros; eucladoceros dicranios; bush antlered deer | A fossil deer with an unusually tangled rack.
o | Candiacervus | dwarf cretan deer; cretan dwarf deer; cretan deer | Stranded on Crete, some of these extinct deer shrank to dog size.
o | American mountain deer | navahoceros; odocoileus lucasi; odocoileus fricki | A stocky Ice Age deer of the Rocky Mountains.
o | Sinomegaceros | chinese giant deer | A fossil giant deer of East Asia, related to the Irish elk.
o | Praemegaceros | praemegaceros deer | A giant deer whose last dwarf forms lived on Corsica and Sardinia.
o | Dicrocerus | dicrocerus elegans | A Miocene deer with simple forked antlers, among the earliest known.
o | Torontoceros | torontoceros hypogaeus; toronto subway deer; subway deer | Its antlers turned up while workers were digging a Toronto subway line.
q | Père David's deer | pere david; milu; elaphurus davidianus; elaphure; elaphurus; sibuxiang; pere david deer; david's deer; mi-lu; si bu xiang | Its Chinese nickname means four not alike, for its mix of animal features. It vanished from China and returned in 1985 with animals from an English herd.
x | Musk deer | siberian musk deer; moschus; moschidae; alpine musk deer; moschus moschiferus | Musk deer have their own family, Moschidae, and never grow antlers.
x | Mouse deer | chevrotain; mouse-deer; tragulus; tragulidae; java mouse-deer; water chevrotain | These tiny hoofed animals belong to the chevrotain family, Tragulidae.
x | Pronghorn | antilocapra americana; american antelope; pronghorn antelope | It is the last member of its own family, Antilocapridae.
x | Antelope | impala; gazelle; dik-dik; kudu; eland; nilgai; wildebeest; blackbuck; duiker; springbok; saola | Antelope are in the cattle family and have horns, not antlers.
x | Doe | buck; fawn; bull; cow; calf; pricket; yearling; stag; hart; hind | That names the sex or age of a deer, not a species.
x | Jackalope | rudolph; bambi | That one belongs to stories, not to science.
`),
];
