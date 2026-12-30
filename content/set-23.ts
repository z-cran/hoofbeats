// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set23 = [
  prompt("rabbit-breed", "A breed of rabbit", "Any established breed of domestic rabbit, from any country. Everyday group names such as lop or angora count too.", `
h | Lop | lop-eared rabbit; lop ear; lop rabbit; lops; floppy-eared rabbit | Droopy ears are the first thing many people picture on a pet rabbit.
h | Holland Lop | holland; dutch lop; hollands | The small lop seen in pet homes and exam rooms across the US.
h | Netherland Dwarf | dwarf rabbit; dwarf; netherlands dwarf; ND rabbit; nederlandse kleurdwerg; netherland; nethie | The tiny round-faced rabbit that made dwarf rabbits popular.
h | Flemish Giant | giant rabbit; flemish; flemmie; vlaamse reus; giant; flanders giant | The dog-sized rabbit that nobody forgets after meeting one.
h | Lionhead | lion head rabbit; lionhead rabbit; lion-headed rabbit; lionheads | Its woolly mane makes the name easy to remember.
p | Rex | standard rex; rex rabbit; castor rex; castorrex; lux rex; luxrex; dalmatian rex; magpie rex; harlequin rex; japanese rex | Velvety fur, caused by very short guard hairs, makes it the clever pick.
m | New Zealand | new zealand white; new zealand red; new zealand white rabbit; NZW; NZ white; new zealand black; new zealand blue; new zealand broken; NZ rabbit | The classic laboratory and meat rabbit, developed in the US despite its name.
m | Californian | california; californian rabbit; california white; cali rabbit; californian white; cali | A white meat rabbit with dark ears, nose, feet and tail.
m | Dutch | dutch rabbit; hollander; brabander; dutch belted rabbit; tri-colour dutch; tri-color dutch; tricolor dutch; harlequin dutch | The white blaze and saddle make it look dressed for a party.
m | Mini Lop | mini lop rabbit; klein widder; german lop; deutsche klein widder; dwarf lop; miniature lop | The same name means different lops in the US and the UK.
m | English Lop | english lop-eared rabbit; english lops | Ears can trail on the ground, so nail trims protect them from scratches.
m | French Lop | french lops; belier francais | A heavyweight lop from France, much larger than the pet lops.
m | Mini Rex | miniature rex; dwarf rex; mini rexes | Packs the plush Rex coat into a small pet-sized body.
m | Angora | angora rabbit; angora wool rabbit; wool rabbit | Known to knitters for its wool and to vets for its mats.
m | English Angora | english angora rabbit | Wool grows even on its ears and face, so grooming never ends.
m | French Angora | french angora rabbit | Its face and ears are plain, unlike those of its English cousin.
m | Himalayan | himalayan rabbit; russian rabbit; himalaya; himi; russian | Its dark points develop where the skin is cooler, as in Siamese cats.
m | Chinchilla rabbit | chinchilla; standard chinchilla; chin rabbit | Bred for fur that looks like that of the South American rodent.
m | American Fuzzy Lop | fuzzy lop; AFL; american fuzzy; fuzzy holland | Began with the woolly babies that kept appearing in Holland Lop litters.
m | Jersey Wooly | jersey woolly; wooly; jersey wool | A small wool breed from New Jersey made for easier coat care.
m | Harlequin | harlequin rabbit; japanese rabbit; magpie rabbit; japonais; japanese; magpie; japanese harlequin | Its face may be split down the middle into two colors.
m | Polish | polish rabbit; polish dwarf; hermelin; ermine rabbit | One of the smallest breeds, and probably from England rather than Poland.
m | English Spot | english spotted rabbit; english butterfly; english spots; papillon anglais; tri-colour english; tri-color english | A butterfly nose and a chain of side spots set the show standard.
m | Checkered Giant | american checkered giant; giant papillon; checkered; giant checkered; riesenschecke; papillon | A long, spotted giant with a dark butterfly mark on its nose.
m | Britannia Petite | britannia; petite; brit petite | A tiny, fine-boned show rabbit that British fanciers simply call the Polish.
z | Satin | satin rabbit; satins | A hair-shaft mutation gives the coat its glassy shine.
z | Dwarf Hotot | hotot; dwarf hotot rabbit; eyes of the fancy | White all over except for what looks like black eyeliner.
z | Blanc de Hotot | giant hotot; standard hotot; white hotot; hotot rabbit | The larger French original behind the Dwarf Hotot.
z | Silver Fox | american silver fox; silver fox rabbit; american heavyweight silver | Its long coat stands up when stroked backward, a bit like fox fur.
z | Havana | havana rabbit; havana brown rabbit; giant havana | Named for a rich brown color like that of a Cuban cigar.
z | Champagne d'Argent | champagne; argente de champagne; champagne rabbit; french silver; champagne dargent rabbit; champagne silver | Kits are born black and turn silver as they grow.
z | Creme d'Argent | argente creme; creme; creme rabbit; cream dargent | An orange-tinted French relative of the Champagne d'Argent.
z | Argente | argente rabbit; argente brun; argente bleu; argente clair; argente noir; argente st hubert; dargent; argente saint hubert | A family of silvered French breeds that comes in several shades.
z | American | american rabbit; american blue; american white; american blue rabbit | Once a popular blue fur rabbit, now kept going by conservation breeders.
z | American Chinchilla | heavyweight chinchilla; american chinchilla rabbit | A bigger, meatier version of the original chinchilla rabbit.
z | Giant Chinchilla | giant chinchilla rabbit; chinchilla giganta; gigantic chinchilla | Flemish Giant blood made this the largest of the chinchilla breeds.
z | American Sable | sable; sable rabbit; sables | Sepia shading like that of a Siamese cat gives it away.
z | Silver Marten | marten; silver marten rabbit; silver martens; marten sable; sable marten | Silver-tipped guard hairs edge its dark coat.
z | Silver | silver rabbit; silver gray rabbit; silver grey; giant silver | An old breed with white-ticked fur that is now uncommon.
z | Beveren | blue beveren; beveren rabbit; white beveren; pointed beveren; black beveren | A large blue breed named after a town in Belgium.
z | Florida White | florida white rabbit | A small white rabbit bred with both labs and dinner tables in mind.
z | Palomino | palomino rabbit; golden palomino; lynx palomino | Shares its name and golden color with the horse.
z | Cinnamon | cinnamon rabbit; cinnamons | Its breed story starts with children's Easter rabbits in Missouri.
z | Tan | tan rabbit; black and tan rabbit; tans; feu noir | Marked like a Doberman and just as sleek.
z | Lilac | lilac rabbit; gouwenaar; gouda | A pinkish-gray coat gives this gentle British and Dutch creation its name.
z | Rhinelander | rhinelander rabbit; rheinische schecke; rhineland | A German spotted breed with two marking colors on white.
z | Thrianta | thrianta rabbit | A fiery red Dutch breed with an unusual name.
z | Giant Angora | giant angora rabbit; angora giant | The largest angora in US shows, and it is usually shorn rather than plucked.
z | Satin Angora | satin angora rabbit | Combines spinning wool with a glossy satin shine.
z | Velveteen Lop | velveteen; velveteen rabbit; velveteen lops | Joins lop ears to a Rex-like coat, and borrows a storybook name.
z | Cashmere Lop | miniature cashmere lop; cashmere; mini cashmere lop; cashmere rabbit | A long-coated lop better known in Britain than in the US.
z | Miniature Lion Lop | lion lop; mini lion lop; lionhead lop; lion-headed lop; miniature lionlop | Crosses the lop's ears with the lionhead's mane.
z | Mini Satin | miniature satin; dwarf satin | ARBA lists this small shiny rabbit separately from the full-sized Satin.
z | Continental Giant | continental giant rabbit; german giant; deutsche riesen; conti; conti giant; continental giant white; giant white; white giant | The British show standard for huge rabbits treats it separately from the Flemish.
z | Siamese Sable | siamese sable rabbit | A sepia-shaded breed in Britain, close to the American Sable.
z | Plush Lop | mini plush lop; miniature plush lop; canadian plush lop | A Rex-coated lop developed separately from the American Velveteen Lop.
o | Enderby Island | enderby island rabbit; enderby | Forty-nine animals were rescued from a subantarctic island in 1992.
o | Blue Holicer | holicer; holicer blue; holic blue; holicsky modry | A blue breed from Holic, Slovakia, and a newcomer to US shows.
o | Czech Frosty | czech frosty rabbit | A recent addition to the US breed list, so many vets have never met one.
o | Mini Californian | miniature californian; dwarf californian | A recently recognized US breed that shrinks a famous meat rabbit.
o | Dwarf Papillon | miniature papillon; mini papillon; dwarf checkered; dvaergschecke | Carries the big spotted breed's pattern on a small frame.
o | British Giant | british giant rabbit | Developed in the UK from Flemish Giant stock in more colors.
o | Hungarian Giant | hungarian agouti; hungarian giant rabbit | An old Hungarian meat breed that few outsiders have heard of.
o | Spanish Giant | gigante de espana; giant of spain; spanish giant rabbit | Spain's large meat breed, built from Flemish Giant crosses.
o | Altex | altex rabbit; alabama texas rabbit | A commercial meat sire line named for Alabama and Texas.
o | Alaska | alaska rabbit | A glossy black German breed that has never had much to do with Alaska.
o | Vienna | blue vienna; vienna blue; white vienna; vienna white; vienna rabbit; viennese; blanc de vienne; weisse wiener; blaue wiener; bleu de vienne; black vienna; gray vienna; bleue de vienne | The vienna gene for blue eyes takes its name from this Austrian breed.
o | Fauve de Bourgogne | burgundy fawn; burgundy rabbit; fawn de bourgogne; bourgogne; fauve de bourgogne rabbit; burgundy yellow; burgunder | A fawn French meat breed that is still farmed.
o | Blanc de Bouscat | bouscat; bouscat white; white bouscat; geant blanc du bouscat; bauscat; geant blanc de bouscat | A large white French breed with a rather silky coat.
o | Belgian blue rabbits | blue of ham; blue of sint-niklaas; saint nicolas blue; bleu de ham; st nicholas blue; sint-niklaas blue; blauwe van ham | Belgium bred several old blue fur rabbits, each named after its hometown.
o | Marburger Feh | marburger; fee de marbourg; feh; marburg feh; feh de marbourg; giant marburger; marburger rabbit | Soft blue-gray fur from the German town of Marburg gives it its name.
o | Swiss Fox | fox rabbit; fuchskaninchen; swiss fox rabbit; schweizer fuchs; fox | Long fox-like hair sets it apart from the American Silver Fox.
o | Deilenaar | deilenaar rabbit | A warm red-brown Dutch breed named after the village of Deil.
o | Hulstlander | hulstlander rabbit | A white Dutch breed with striking light blue eyes.
o | Sallander | sallander rabbit | A Dutch breed that looks as if smoke has settled on pale fur.
o | Thuringer | thuringian; chamois de thuringe; thuringer rabbit | A buff-colored German breed with sooty shading on its face and belly.
o | Schwarzgrannen | schwarzgrannen rabbit | Its German name refers to the dark guard hairs over a pale coat.
o | Sachsengold | saxon gold; saxony gold; sachsengold rabbit | A golden red rabbit from Saxony.
o | Smoke Pearl | smoke pearl rabbit; zobel; giant smoke pearl | A blue-toned version of the sable-shaded breeds.
o | Beige | beige rabbit; isabella; czech solver; separator | An uncommon British show breed with blue-tinged sandy fur.
o | Sussex | sussex rabbit; sussex gold; sussex cream | A modern English breed made from Californian and Lilac parents.
o | Golden Glavcot | glavcot | Lost and later recreated in Britain, and almost unknown elsewhere.
o | Gotland | gotland rabbit; gotlandskanin; gotlandskaninen | A Swedish heritage rabbit kept alive by gene-bank breeders.
o | Mellerud | mellerud rabbit; mellerudskanin; mellerudskaninen | A rare Swedish country rabbit saved from a few remaining animals.
o | Swedish Hare | elfin; elfin rabbit; swedish hare rabbit | A lean jumping breed from the home of rabbit show jumping.
o | Trønder | tronder; tronder rabbit; tronderkanin | Norway's own rabbit breed, with very few outside the country.
o | Czech Spot | czech spotted; cesky strakac; czech spotted rabbit | A small spotted show breed created by Czech fanciers.
o | Popielno White | blanc de popielno; popielno; popielanski bialy; popielno rabbit | A white Polish breed created at a research station.
o | Pannon White | pannon white rabbit; pannon | A Hungarian meat line selected with the help of CT scans.
o | Gabali | gabali rabbit; sinai gabali | An Egyptian rabbit from desert and mountain country that copes well with heat.
o | Teddy Dwarf | teddyzwerg; teddy rabbit; dwarf teddy; teddy | A long-haired German pet rabbit that looks like a tiny plush toy.
o | Dwarf Angora | miniature angora; mini angora | A small wool rabbit seen in Europe more than in American shows.
o | Meissner Lop | meissner; meissner widder; meissner lop rabbit | A silvered German lop that has become very scarce.
o | Meat hybrid | hybrid rabbit; hyla; hyplus; hycole; commercial hybrid; tamuk; tamuk composite; TAMUK rabbit; zika; line M | Commercial farms often use named crossbred lines instead of show breeds.
o | Orylag | rex du poitou; orylag rabbit | A French line bred for especially dense Rex fur.
o | Japanese White | japanese white rabbit; jumbo usagi; JW rabbit; nihon hakushoku | Japan's common white rabbit, used for meat, fur and laboratory work.
o | German Angora | german angora rabbit; deutsche angora | Bred for heavy wool yields and usually shorn several times a year.
o | Astrex | astrex rabbit; curly rex | A curly-coated relative of the Rex that comes from England.
o | Opossum | opossum rabbit | Its curly coat is long, unlike that of its Rex relatives.
o | Lynx | lux; lux rabbit; luchskaninchen; lynx rabbit | A pale silvery German breed with orange showing beneath the surface.
o | Perlfee | perl fee; pearl fee; parelfeh; pearl feh; perlfeh | A blue-agouti fur breed that Britain also recognizes for show.
o | Grey Pearl of Halle | gris perle de hal; parelgrijze van halle; pearl grey of halle; grey pearl; pearl | A light blue-gray Belgian breed named after the town of Halle.
o | Squirrel | squirrel rabbit; british squirrel | A rare breed from Scotland whose coat recalls a gray squirrel.
o | Siberian | siberian rabbit | An English breed despite the name, shown in black, blue, brown and lilac.
o | Wheaten | wheaten rabbit; wheaten lynx | A British breed colored like ripe grain.
o | Blanc de Termonde | termonde white; white termonde; dendermonde white; termonde; witte van dendermonde | A ruby-eyed white Belgian breed named after a Flemish town.
o | Stone rabbit | steenkonijn; steenkonijn rabbit; belgian stone rabbit | An old Belgian farm breed, usually colored like a wild rabbit or hare.
o | Carmagnola Grey | carmagnola; gris de carmagnola; grigio di carmagnola; carmagnola gray rabbit | A chinchilla-colored meat rabbit from Piedmont in Italy.
o | Bourbonnais Grey | gris du bourbonnais; bourbonnais | A large slate-gray French breed from the center of the country.
o | Brown Chestnut of Lorraine | brun marron de lorraine; lorraine; brown chestnut | A small chestnut-brown French breed from the northeast.
o | Liptov Baldspotted | liptov baldspotted rabbit; liptovsky lysko; liptov | A Slovak breed whose name refers to the white mark on its face.
o | Zemmouri | zemmouri rabbit | A small Moroccan rabbit with Dutch-style markings.
o | Tadla | tadla rabbit | A small agouti rabbit from Morocco.
o | Kabyle | kabyle rabbit | A local Algerian population kept for meat in a hot climate.
o | Criollo | criollo rabbit | A small Mexican rabbit that comes in many colors.
o | V-line | line V; V line rabbit | A white meat line used in Egypt.
o | Jamora | jamora rabbit; jamora dwarf | A little German wool rabbit in Harlequin colors.
o | Big Silver Marten | grosse weissgrannen; weissgrannen; large silver marten | A much heavier European version of the Silver Marten.
o | Rhone | rhon; rhoen; rhonkaninchen; rhoen rabbit; rhonkaninchen rabbit | A German breed with black and white patterning said to resemble birch bark.
o | Mecklenburger Piebald | mecklenburger; mecklenburger schecke; mecklenburg piebald | A large broken-patterned rabbit from northern Germany.
o | Brazilian | brazilian rabbit | A hardy farmyard rabbit kept as a heritage breed by some US homesteaders.
o | Swedish Fur | svensk pels; swedish pels | A glossy black Swedish rabbit evenly ticked with white hairs.
o | White Country | hvid land; hvit land; vit lant; danish white | An all-white Danish rabbit once kept widely for meat and fur.
o | Teddy Lop | teddywidder; teddy widder | The lop-eared version of the plush German Teddy Dwarf.
o | Baladi | baladi black; baladi red; baladi white; baladi rabbit | An Egyptian breed that comes in black, red and white.
o | Giza White | giza white rabbit | A white Egyptian rabbit developed for warm conditions.
o | Moshtohor | moshtohor rabbit; moshtohor line | An Egyptian meat line named after a village with a farm college.
o | Czech Red | cesky cerveny; czech red rabbit | A small red rabbit from the Czech Republic.
o | Czech White | czech albin; cesky albin; czech albino; czech white rabbit | A white meat breed from the Czech Republic.
o | Moravian Blue | moravsky modry; moravian blue rabbit; czech blue | A large blue Czech meat and fur breed.
q | Belgian Hare | belgian hare rabbit; belgian; hare rabbit | It is a rabbit, not a hare. During the American craze for the breed, a buck named Fashoda sold for $5,000 in 1900.
x | Cottontail | wild rabbit; european rabbit; swamp rabbit; marsh rabbit; brush rabbit; pygmy rabbit; volcano rabbit; eastern cottontail; cotton tail; desert cottontail; amami rabbit; oryctolagus; oryctolagus cuniculus; riverine rabbit; sylvilagus | That is a wild rabbit species, not a domestic breed.
x | Hare | jackrabbit; jack rabbit; european hare; snowshoe hare; arctic hare; mountain hare; brown hare; springhare; lepus; snowshoe rabbit | Hares are wild animals in a different genus from pet rabbits.
x | Abyssinian | peruvian; skinny pig; silkie; teddy guinea pig; american guinea pig; texel; guinea pig; pika; syrian; cavy | That name belongs to another small animal, not a rabbit breed.
x | Jackalope | easter bunny; bugs bunny; thumper; peter rabbit; energizer bunny | Famous, but no breed club will register one.
`),
  prompt("dog-itch-cause", "A cause of itching in dogs", "Anything that can make a dog scratch, lick, chew or rub its skin, ears or rear end, including diseases that itch only once infected.", `
h | Fleas | flea; ctenocephalides; ctenocephalides felis; flea infestation; flea bites; pulicosis; cat flea; flea bite | The first thing every owner and clinic checks for.
h | Allergies | allergy; allergic dermatitis; allergic skin disease; hypersensitivity; allergic reaction; allergic; allergen; hypersensitivity reaction; dermatitis | Covers the group of problems behind most itchy dogs.
h | Atopic dermatitis | atopy; environmental allergies; seasonal allergies; canine atopic dermatitis; CAD; atopic disease; hay fever; inhalant allergy; skin allergies; atopic; eczema; airborne allergies; atopic skin disease; environmental allergy | The classic face-rubbing, foot-licking allergy of young adult dogs.
h | Food allergy | cutaneous adverse food reaction; food hypersensitivity; adverse food reaction; food intolerance; CAFR; diet allergy; food sensitivity; chicken allergy; beef allergy; food-induced atopic dermatitis; dairy allergy; protein allergy; food allergies; wheat allergy; grain allergy; food; dietary allergy; chicken; beef; dairy; wheat; soy; corn; corn allergy; soy allergy; egg allergy; lamb allergy | Owners often suspect the food first, though other allergies are more common.
h | Mites | mange; mite infestation; acariasis; ectoparasites; external parasites; parasites; skin parasites; skin mites; mite; parasitic dermatitis; bugs; ectoparasitism; mange mites | A quick general answer that covers several very different parasites.
p | Cheyletiellosis | walking dandruff; cheyletiella; cheyletiella mites; cheyletiella yasguri; fur mites; cheyletiella mange; cheyletiella dermatitis | Dandruff that moves is the exam-room story everyone loves to tell.
m | Sarcoptic mange | scabies; sarcoptes; sarcoptes scabiei; canine scabies; sarcoptes mites; scabies mites; fox mange; sarcoptic acariasis | Causes fierce itching at the ear edges and elbows, and scrapings often miss it.
m | Flea allergy dermatitis | flea allergy; FAD; flea bite hypersensitivity; flea bite allergy; flea saliva allergy; flea bite dermatitis; fleabite hypersensitivity; flea hypersensitivity | A few bites can set off chewing over the tail base.
m | Yeast infection | malassezia; malassezia dermatitis; yeast dermatitis; malassezia pachydermatis; yeast overgrowth; yeast; yeasty skin; malasseziosis; yeast allergy; malassezia overgrowth; yeast hypersensitivity; pityrosporum | Greasy, musty skin that itches badly, usually on top of another problem.
m | Pyoderma | bacterial skin infection; superficial pyoderma; staph infection; staphylococcus; staphylococcus pseudintermedius; bacterial folliculitis; folliculitis; staphylococcal pyoderma; skin infection; bacterial infection; staph; bacterial dermatitis; superficial bacterial folliculitis; bacterial overgrowth; MRSP; pyotraumatic folliculitis; deep pyoderma; furunculosis; infection; impetigo; staphylococcal dermatitis; secondary infection; interdigital furunculosis; mucocutaneous pyoderma; bacterial hypersensitivity; superficial spreading pyoderma; staph pyoderma; staph hypersensitivity; staph pseudintermedius | A common result of allergy that then adds an itch of its own.
m | Ear infection | otitis externa; otitis; ear infections; yeast otitis; otitis media; bacterial otitis; swimmers ear; allergic otitis; ear yeast infection | Head shaking and ear scratching are its best-known signs.
m | Ear mites | otodectes; otodectes cynotis; otodectic mange; otoacariasis; ear mite infestation | Coffee-ground wax gives it away, though cats are the usual patients.
m | Lice | louse; pediculosis; trichodectes canis; linognathus setosus; biting lice; sucking lice; chewing lice; trichodectes; linognathus; heterodoxus; heterodoxus spiniger | Seen most in neglected, crowded or long-coated dogs.
m | Demodicosis | demodectic mange; demodex; demodex canis; demodex injai; demodex mites; generalized demodicosis; follicular mange; demodex cornei; pododemodicosis; puppy mange; red mange | Usually not itchy until bacteria join in.
m | Contact dermatitis | contact allergy; allergic contact dermatitis; irritant contact dermatitis; skin irritation; plastic bowl allergy; grass allergy; carpet allergy; contact hypersensitivity; chemical irritation; wet cement; laundry detergent; floor cleaner; irritant dermatitis; irritants; cleaning products; cleaning product; detergent; road salt; tradescantia; wandering jew; contact irritant; irritant; fertilizer; ice melt; poison ivy; hair dye; fiberglass; tea tree oil; lawn chemicals; herbicide; weed killer; roundup; carpet cleaner; pesticide; urushiol | Sparsely haired skin such as the belly is hit first.
m | Anal sac disease | anal gland disease; impacted anal glands; anal sac impaction; anal gland impaction; anal sacculitis; full anal glands; anal glands; anal gland infection; anal sac infection; anal sacs; anal sac abscess; anal gland abscess; anal gland problems; anal gland; anal sac | Scooting is the itch owners find both funny and disgusting.
m | Hot spot | acute moist dermatitis; pyotraumatic dermatitis; hot spots; moist dermatitis; moist eczema | One itchy patch becomes a wet, painful sore within hours.
m | Ringworm | dermatophytosis; dermatophyte; microsporum canis; microsporum; trichophyton; fungal infection; fungus; microsporum gypseum; tinea; fungal dermatitis; nannizzia gypsea; trichophyton mentagrophytes; dermatophytes; fungal skin infection; kerion | Often causes little itch, yet it stays on the list for scaly bald patches.
m | Dry skin | xerosis; low humidity; dry air; flaky skin; winter itch; dandruff; dehydrated skin | A favorite owner explanation, especially in heated winter homes.
m | Pollen | tree pollen; ragweed; grass pollen; pollen allergy; grass; weeds; ragweed allergy; weed pollen; trees; tree allergy; hazel pollen | The usual trigger when itching returns at the same season each year.
m | House dust mites | dust mites; dust mite allergy; dermatophagoides; dermatophagoides farinae; house dust mite allergy; dust allergy; dust | A leading indoor allergen for atopic dogs all year round.
z | Tick bites | ticks; tick; tick infestation; tick bite; tick bite hypersensitivity; rhipicephalus sanguineus | The itchy bump can remain long after the tick has gone.
z | Seborrhea | seborrheic dermatitis; primary seborrhea; oily seborrhea; greasy skin; seborrhea oleosa; seborrhea sicca; keratinization disorder; idiopathic seborrhea; cornification disorder; scaling disorder; canine seborrhea | Greasy scale feeds yeast, and spaniels and basset hounds suffer most.
z | Insect bites | insect bite hypersensitivity; mosquito bites; mosquitoes; bug bites; insect bite; mosquito; arthropod bites; gnat bites; midges; culicoides; bee sting; insect sting; bee stings; wasp sting; ant bites; fire ants; spider bite; bed bugs; fire ant bites; bed bug bites; insect stings; bedbugs; eosinophilic folliculitis and furunculosis; kissing bugs; ants; ant bite | Bites on thinly haired skin leave itchy welts.
z | Fly bites | fly strike dermatitis; stable flies; black flies; biting flies; fly bite dermatitis; stomoxys; simulium; fly bite hypersensitivity; blackflies; flies; black fly bites; buffalo gnats | Flies target ear tips and bellies, leaving crusts or round red marks.
z | Hives | urticaria; angioedema; wheals; allergic hives; vaccine reaction; angioneurotic edema | Raised welts appear suddenly and may be gone within a day.
z | Drug reaction | drug allergy; adverse drug reaction; cutaneous drug reaction; medication reaction; drug eruption; drug hypersensitivity; medication; drugs; medications; antibiotic allergy; topical medication reaction; drug-induced itching; erythema multiforme; ear medication reaction; topical medication; neomycin; chlorhexidine; neomycin reaction | A new rash after a new medicine should raise suspicion.
z | Chiggers | trombiculosis; harvest mites; neotrombicula autumnalis; trombicula; eutrombicula; harvest mite; chigger bites; chigger; trombiculiasis; neotrombicula; red bugs; berry bugs; walchia; straelensia; straelensia cynotis; straelensiosis | Tiny orange larvae cluster between toes and on ears in late summer.
z | Bird or rodent mites | Poultry mites; dermanyssus; dermanyssus gallinae; bird mites; red mite; red poultry mite; avian mites; chicken mites; fowl mites; ornithonyssus; northern fowl mite; bird mite; rodent mites; ornithonyssus bacoti; liponyssoides; tropical rat mite; rat mites; rat mite; mouse mites | Think of these when an itchy dog sleeps near chickens, bird nests or rats.
z | Hookworm dermatitis | hookworms; ancylostomiasis; uncinaria; ground itch; hookworm larvae; uncinaria stenocephala; ancylostoma; hookworm; ancylostoma caninum; larva migrans; cutaneous larva migrans | Larvae burrow into the feet of dogs kept on dirty ground.
z | Intestinal worms | dipylidium; dipylidium caninum; tapeworm segments; tapeworm; worms; intestinal parasites; proglottids; cestodes; taenia; anal pruritus; tapeworms; roundworms; toxocara; toxocara canis; ascarids; whipworms; whipworm | Tapeworm segments tickle the rear end, and other gut worms are a rare trigger of itchy skin.
z | Pemphigus foliaceus | pemphigus; pemphigus complex; PF; pemphigus erythematosus; autoimmune disease; autoimmune skin disease; immune-mediated skin disease; immune-mediated disease; pemphigus vulgaris; pemphigus vegetans | Its crusted pustules itch in some dogs and can pass for infection.
z | Cutaneous lymphoma | epitheliotropic lymphoma; mycosis fungoides; cutaneous T-cell lymphoma; cutaneous epitheliotropic lymphoma; CTCL; lymphoma; cutaneous lymphosarcoma; sezary syndrome; epitheliotropic T-cell lymphoma | Suspect it when an old dog itches for the first time in its life.
z | Mast cell tumor | mastocytosis; mast cell disease; MCT; mastocytoma; cutaneous mastocytosis; mast cell cancer; histamine release; mast cell | Rubbing the lump releases histamine, which makes it swell and itch.
z | Skin cancer | neoplasia; cancer; tumor; skin tumor; cutaneous neoplasia; neoplastic disease; skin mass; paraneoplastic itch; paraneoplastic pruritus; cutaneous tumors | An uncommon cause overall, but one that should not be missed.
z | Lick granuloma | acral lick dermatitis; acral lick granuloma; ALD; acral pruritic dermatitis | Licking thickens the skin, which then itches and invites more licking.
z | Compulsive licking | psychogenic; anxiety; boredom; stress; obsessive compulsive disorder; OCD; psychogenic alopecia; behavioral; flank sucking; compulsive disorder; psychogenic dermatitis; canine compulsive disorder; behavioral disorder; separation anxiety; behavioral problem; psychogenic pruritus; tail chasing; neurodermatitis | Behavior is blamed only after skin disease has been ruled out.
z | Hypothyroidism | underactive thyroid; low thyroid; thyroid disease; endocrine disease; hypothyroid; endocrinopathy; hormonal disease; hormone imbalance; hormonal imbalance | Not itchy by itself, but it lets skin infections take hold.
z | Cushing's disease | hyperadrenocorticism; HAC; cushings; hypercortisolism; cushingoid | Itching usually starts only after infection or calcium deposits appear.
z | Calcinosis cutis | calcium deposits in the skin; calcinosis; dystrophic calcification; skin calcification | Gritty plaques in steroid-treated dogs can be surprisingly itchy.
z | Syringomyelia | chiari-like malformation; phantom scratching; chiari malformation; caudal occipital malformation syndrome; COMS; CM/SM; neck scratcher disease; SM | Cavaliers scratch at the air near the neck without touching skin.
z | Neuropathic itch | nerve damage; neuropathic pruritus; neuropathy; nerve injury; pinched nerve; neuralgia; neurologic disease; spinal cord disease; neurogenic pruritus; spinal tumor; intervertebral disc disease; IVDD; disc disease; peripheral neuropathy; sensory neuropathy; neurologic itch; paresthesia; nerve disease; spinal pain; nerve root tumor; nerve sheath tumor; nerve tumor | The skin looks normal because the fault lies in the wiring.
z | Foreign body | grass awn; foxtail; grass seed; splinter; burr; foxtails; burrs; cactus spines; porcupine quills; awns; thorn; sticker; plant awn; foreign material; ear foreign body; cheatgrass | One paw or one ear bothering a dog suddenly is the clue.
z | Sebaceous adenitis | SA; granulomatous sebaceous adenitis; inflamed oil glands | Itch often means infection has joined the scale and hair loss.
z | Zinc-responsive dermatosis | zinc deficiency; zinc-responsive dermatitis; zinc responsive; husky dermatosis; generic dog food dermatosis; parakeratosis | Crusts circle the eyes and mouth, most famously in huskies.
z | Poor diet | nutritional deficiency; fatty acid deficiency; essential fatty acid deficiency; malnutrition; vitamin A-responsive dermatosis; omega-3 deficiency; vitamin deficiency; nutritional dermatosis; protein deficiency; biotin deficiency; vitamin A deficiency; vitamin E deficiency; bad diet; omega 3 fatty acid deficiency | A poor diet makes a dull, scaly coat, but balanced foods made it rare.
z | Mold | mold allergy; mold spores; fungal spores; mould spores; alternaria; aspergillus allergy | Damp homes and leaf piles expose atopic dogs to its spores.
z | Dander, feathers or wool | cat allergy; cat dander; human dander; dander allergy; feathers; feather allergy; wool; wool allergy; epidermal allergen; danders; human dander allergy; dander | Yes, a dog can react to its cat or even its owner.
z | Shampoo or bathing | bathing; overbathing; too many baths; shampoo reaction; grooming products; perfume; harsh shampoo; frequent bathing; soap residue; soap; over bathing; excessive bathing; dirty coat; shampoo; bathing too much; too much bathing; baths | Harsh or poorly rinsed products strip oils and leave skin irritated.
z | Clipper burn | clipping; razor burn; grooming; clipper irritation; recent grooming; shaving; ingrown hairs; hair regrowth; post-grooming furunculosis; clipper rash | The scratching starts the evening after a trip to the groomer.
z | Sunburn | solar dermatitis; actinic dermatitis; sun damage; sun exposure; actinic keratosis; photosensitization; photodermatitis | White, thin-coated dogs burn on the belly, nose and ears.
z | Healing wound | wound; wound healing; surgical incision; sutures; stitches; scab; incision; scar; surgical site; suture reaction; injury; burn; surgical wound; healing incision; skin wound; wound dehiscence; cut | New tissue itches, which is one reason for the cone.
z | Skin fold dermatitis | intertrigo; fold pyoderma; lip fold dermatitis; tail fold pyoderma; skin folds; lip fold pyoderma; facial fold dermatitis; screw tail; vulvar fold dermatitis; perivulvar dermatitis; wrinkles; tail pocket infection; fold dermatitis; skinfold pyoderma; skin fold pyoderma; skin fold infection | Warm, damp wrinkles in bulldogs suit germs nicely.
z | Pododermatitis | interdigital cyst; interdigital cysts; paw infection; infected paws; interdigital dermatitis; nail bed infection; paronychia; interdigital pyoderma; paw inflammation; interdigital furuncle | Constant paw chewing stains the fur rust brown.
z | Lupus | Discoid lupus erythematosus; DLE; cutaneous lupus; systemic lupus erythematosus; collie nose; cutaneous lupus erythematosus; SLE; lupus erythematosus | The discoid form mostly affects the nose, and only some dogs find it itchy.
z | Irritated eyes | conjunctivitis; allergic conjunctivitis; blepharitis; itchy eyes; eye infection; eyelid infection; eye allergy; dry eye; keratoconjunctivitis sicca; KCS; entropion; eye irritation; eye allergies | Face rubbing may start with the eyes rather than the skin.
z | Wet coat | moisture; swimming; dampness; excess moisture; wet fur; wet skin; humidity; pond water; chlorine; hot weather; heat rash; heat and humidity | Trapped damp softens the skin and helps germs grow.
z | Matted coat | matted hair; matting; mats; matted fur; tangled coat; tangles | Mats pull on the skin and trap damp and dirt beneath them.
z | Dirty ears | ear wax; waxy ears; ear polyp; ear polyps; ear tumor; water in the ear; earwax; wax buildup | Wax, water or a growth in the canal can start the head shaking.
z | Storage mites | storage mite allergy; tyrophagus; tyrophagus putrescentiae; storage mite; grain mites; food mites | These mites live in dry pet food and grain and trouble some atopic dogs.
z | Anaphylaxis | anaphylactic reaction; anaphylactic shock; systemic allergic reaction | Itching and hives may be the first minutes of a severe reaction.
o | Leishmaniasis | leishmania; leishmania infantum; leish; visceral leishmaniasis; cutaneous leishmaniasis | Causes scale and sores that usually do not itch until infected.
o | Heartworm dermatitis | dirofilariasis; heartworm; dirofilaria; dirofilaria immitis; heartworms | Itchy nodules linked to circulating worm larvae are a rare finding.
o | Pelodera dermatitis | pelodera; pelodera strongyloides; rhabditic dermatitis; rhabditis; damp straw itch; straw itch; rhabditis strongyloides; straw bedding; hay itch | Soil worms from wet straw bedding invade the skin that touches it.
o | Nasal mites | pneumonyssoides; pneumonyssoides caninum; nasal mite; pneumonyssus; pneumonyssus caninum; canine nasal mites | Itchy noses and reverse sneezing come from mites living in the sinuses.
o | Swimmer's itch | schistosomiasis; heterobilharzia; heterobilharzia americana; cercarial dermatitis; schistosome dermatitis; blood fluke; schistosomes; avian schistosomes; water itch; duck itch | Fluke larvae can enter the skin while a dog swims in fresh water.
o | Acral mutilation syndrome | hereditary sensory neuropathy; acral mutilation; self-mutilation syndrome; AMS; hereditary sensory and autonomic neuropathy; HSAN; sensory ganglioneuropathy; toe necrosis syndrome | Young dogs of some gun dog breeds chew their own numb paws.
o | Candidiasis | candida; candida albicans; thrush; candida infection; candida dermatitis | Another yeast entirely, and very rare on canine skin.
o | Liver disease | cholestasis; bile acids; jaundice; hepatic disease; liver failure; hepatitis | Itch from bile is famous in people but poorly documented in dogs.
o | Eosinophilic dermatitis | wells-like syndrome; eosinophilic granuloma; sterile eosinophilic pustulosis; eosinophilic dermatitis with edema; eosinophilic cellulitis; eosinophilic furunculosis; eosinophilic folliculitis; eosinophilic pustulosis; canine eosinophilic granuloma | Tissue packed with eosinophils itches, whatever set it off.
o | Sterile skin inflammation | sterile nodular panniculitis; sterile granuloma; panniculitis; sterile pyogranuloma; pyogranuloma; linear IgA dermatosis; superficial suppurative necrolytic dermatitis | When no germ is found, the immune system may be to blame.
o | Breed-related skin defect | lichenoid keratosis; lichenoid psoriasiform dermatosis; genetic skin disease; genetics; genodermatosis; epidermolysis bullosa; acantholytic dermatosis; familial pemphigus | Inherited flaws rarely itch until yeast or bacteria exploit them.
o | Hormone hypersensitivity | hormonal hypersensitivity; estrogen dermatosis; hyperestrogenism; sex hormone dermatosis; sertoli cell tumor; ovarian imbalance; hormonal allergy; estrogen; estrogen allergy | A rare reaction to a dog's own sex hormones.
o | Kidney disease | uremia; renal failure; kidney failure; uremic pruritus; chronic kidney disease | Itch is well known in human kidney patients and only suspected in dogs.
o | Diabetes mellitus | diabetes; sugar diabetes | High blood sugar favors the skin infections that do the itching.
o | Opioids | morphine; epidural morphine; opioid; narcotics; opioid-induced pruritus; opiates | Histamine release or spinal effects can leave a dog scratching after anesthesia.
o | Spot-on flea product | topical flea treatment; flea collar; permethrin; pyrethrins; spot-on; topical flea medication; flea collar dermatitis; flea medicine; topical flea medicine; flea and tick medication; flea treatment; permethrin paresthesia; pyrethroid paresthesia; pyrethroids; insecticide; seresto | The skin may tingle or redden where the product was put on.
o | Vulvar or preputial irritation | vaginitis; balanoposthitis; puppy vaginitis; preputial discharge; vulvitis | Licking under the tail or belly can start with a genital infection.
o | Rear-end irritation | perineal hernia; sore bottom; rectal irritation | A sore rear end is licked and scooted much like an itchy one.
o | Pain or arthritis | arthritis; osteoarthritis; joint pain; referred pain; hip dysplasia; back pain; joint disease; toe fracture; broken nail; torn nail; pain | Dogs may lick a sore joint so steadily that it looks like itch.
o | Caterpillar hairs | processionary caterpillar; caterpillar; caterpillars; pine processionary moth; oak processionary moth | Processionary caterpillars shed barbed hairs that irritate skin and mouth.
o | Rare skin infection | Tropical or rare skin infection; protothecosis; nocardiosis; cutaneous tuberculosis; canine leproid granuloma; phaeohyphomycosis; caryospora; opportunistic fungal infection | Uncommon germs occasionally present as an itchy sore.
o | Myiasis | fly strike; maggots; flystrike; cuterebra; botfly; botfly larva; warbles; bot fly; screwworm; screwworms | Maggots or a warble under the skin make a dog lick one spot constantly.
o | Rabies | rabies virus; lyssavirus | Early on, some animals scratch or chew at the place where they were bitten.
o | Notoedric mange | notoedres; notoedres cati; feline scabies; cat scabies | The cat scabies mite causes severe itching and occasionally infests other animals.
o | Filarial worm dermatitis | filariasis; dirofilaria repens; onchocerca; onchocerciasis; cutaneous filariasis; acanthocheilonema; cercopithifilaria; microfilaria; microfilaremia | Several thread-like worms other than heartworm live in or under the skin.
o | Superficial necrolytic dermatitis | hepatocutaneous syndrome; SND; metabolic epidermal necrosis; necrolytic migratory erythema | Sore, crusted feet accompany liver or, rarely, pancreatic disease.
o | Vasculitis | cutaneous vasculitis | Inflamed small vessels damage ear tips, pads and tail, with itch in some dogs.
o | Histiocytosis | cutaneous histiocytosis; reactive histiocytosis; histiocytic disease | Immune cells pile up in skin nodules that are only sometimes itchy.
o | Subcorneal pustular dermatosis | SPD | Germ-free pustules are described in a few breeds, including Miniature Schnauzers.
o | Ichthyosis | fish scale disease; congenital ichthyosis | Golden Retrievers shed large flakes and usually itch only when infected.
o | Color dilution alopecia | color mutant alopecia; follicular dysplasia; black hair follicular dysplasia; blue doberman syndrome | Blue and fawn coats thin out, and infected follicles then itch.
o | Epidermal dysplasia | westie armadillo syndrome; armadillo westie syndrome; hyperplastic dermatosis of the west highland white terrier; armadillo syndrome | Westies with thick, dark, greasy skin itch badly, often with yeast overgrowth.
o | Dermatomyositis | canine familial dermatomyositis; collie dermatomyositis | An inherited disease of skin and muscle in Collies and Shelties.
o | Urinary tract infection | UTI; urinary infection; urinary incontinence; urine scald; urine burn; diaper rash; bladder infection; cystitis | Damp, sore skin or a stinging bladder can prompt constant licking.
o | Perianal fistula | anal furunculosis; perianal fistulas; perianal fistulae | German Shepherds are the classic patients for these draining tracts.
o | Perianal tumor | anal sac tumor; anal sac adenocarcinoma; perianal adenoma; anal gland tumor; hepatoid gland tumor; AGASACA | A mass near the anus may first show up as licking or scooting.
o | Diarrhea or colitis | diarrhea; colitis; proctitis; pasted feces; inflammatory bowel disease; gastrointestinal disease; fecal scald; IBD; loose stool | Loose stool leaves the skin under the tail raw.
o | Stinging plants | stinging nettle; nettles; stinging nettles; giant hogweed; hogweed; plant irritation; plants; poisonous plants | Nettle hairs inject irritants, including histamine, into the skin.
o | Jellyfish sting | jellyfish; jellyfish stings; sea lice | Beach dogs meet stinging cells in the surf or on the sand.
o | Hydroxyethyl starch | hetastarch; HES; tetrastarch | Itch is a known effect of this fluid in people and is watched for in dogs.
o | Blastomycosis | blastomyces; blasto; systemic mycosis | Draining skin nodules may accompany this fungal lung disease.
o | Cryptococcosis | cryptococcus; crypto | More often a cat disease, but it can cause skin and nose lesions in dogs.
o | Pythiosis | pythium; lagenidiosis; lagenidium; pythium insidiosum; swamp cancer | A water mold causes nonhealing wounds that some dogs lick and chew.
o | Sporotrichosis | sporothrix; sporothrix schenckii; rose gardener's disease | This fungus gets in through thorn pricks and wood splinters.
o | Jigger flea | tungiasis; tunga penetrans; jiggers; chigoe flea; tunga; sand flea; sand fleas | The female flea burrows into paws in tropical regions.
o | Guinea worm | dracunculiasis; dracunculus; dracunculus insignis; dracunculus medinensis | A long worm emerges through the leg after causing a burning blister.
o | Papilloma | papillomavirus; canine papillomavirus; warts; wart; pigmented viral plaques; viral papilloma; papillomas; viral papillomatosis; viral skin disease; viral infection | Warts and viral plaques bother only a few dogs.
q | Pseudorabies | aujeszky's disease; mad itch; suid herpesvirus; suid herpesvirus 1; porcine herpesvirus; pseudorabies virus; aujeszky; aujeszkys; PRV | Called "mad itch" for good reason. Dogs catch it from pigs or raw pork, itch violently and usually survive only two or three days.
x | Apoquel | oclacitinib; cytopoint; prednisone; benadryl; lokivetmab; antihistamines; steroids; ivermectin; cyclosporine; zenrelia; atopica; diphenhydramine; bravecto; ilunocitinib; hydroxyzine; nexgard; simparica; atinvicitinib; numelvi | That is a treatment given for itch or parasites, not a cause of it.
x | Psoroptic mange | psoroptes; psoroptes ovis; chorioptes; chorioptic mange; sheep scab; psoroptes cuniculi | That parasite belongs to other species, not normally to dogs.
x | Pruritus | itch; itching; scratching; itchy skin; licking; chewing; rash; erythema; itchy; pruritis; lichenification; excoriation; alopecia; hair loss; redness; red skin | That is the itch or its result, not the cause.
x | Head lice | human lice; pediculus; pediculus humanus; human head lice | Head and body lice live on people, while dogs have lice species of their own.
x | Pinworms | pinworm; enterobius; enterobius vermicularis; threadworm; threadworms | People are the only hosts of the human pinworm, so dogs do not get it.
`),
  prompt("horse-face-leg-marking", "A white marking or identifying mark on a horse", "White face, leg and body markings, plus other named marks used to identify a horse, such as spots, stripes, whorls, brands and scars. Overall coat colors and patterns do not count.", `
h | Star | forehead star; white star; faint star; irregular star; bordered star | The simplest face marking, a white patch between or above the eyes.
h | Blaze | broad blaze; white blaze; wide blaze; irregular blaze | The broad white band down the face that children draw first.
h | Sock | socks; white sock; short sock; half cannon; half-cannon; white socks; boot; ankle sock; four white socks; two white socks | Everyone knows socks, even if registries argue over how high they go.
h | Stocking | stockings; white stocking; full stocking; cannon marking; white to the knee; white to the hock; full cannon; knee marking; hock marking; white leg | Reaches about to the knee or hock, one step up from a sock.
h | Stripe | strip; race; narrow blaze; narrow stripe; face stripe; facial stripe; faint stripe; race stripe | A thin white line down the face, called a race in some countries.
p | Ermine marks | ermine spots; ermine; distal spots; ermines; black spots on the coronet; coronet spots; distal leg spots; coronary band spots; coronet band spots | Dark spots on a white leg just above the hoof, named after the fur of kings.
m | Snip | white snip; muzzle snip; nose snip | A small white mark between or near the nostrils.
m | Bald face | bald; white face; baldface; apron face; bald-faced; bonnet face; broad bald face | White spreads past the eyes, and one or both eyes may be blue.
m | Coronet | coronet band; white coronet; coronary band; coronet marking; crown marking; white coronary band | The lowest leg marking, a thin white rim just above the hoof.
m | Pastern | white pastern; half pastern; pastern marking; half-pastern; quarter pastern; three-quarter pastern | White stops below the fetlock, too short to be a true sock.
m | Fetlock | white fetlock; ankle; fetlock marking; white ankle; white to the fetlock | White covers the fetlock joint, which some owners would call a sock.
m | Whorl | hair whorl; cowlick; swirl; crown; rosette; whorls; facial whorl; trichoglyph; hair swirl; forehead whorl; simple whorl; tufted whorl; crested whorl; linear whorl; feathered whorl; neck whorl; sinuous whorl; mane whorl; double whorl; feathering whorl; whorl on the forehead | Its position lasts for life, so plain horses can still be told apart.
m | Brand | hot brand; freeze brand; freeze mark; branding; freezemark; fire brand; hip brand; cold brand; freeze branding; breed brand; BLM brand; hot iron brand; BLM freeze mark; mustang brand; freezebrand; shoulder brand; hoof brand | Wild mustangs carry a coded freeze mark on the neck.
m | Scar | scars; white hairs from injury; old wound; acquired mark; scar tissue; white scar; acquired marking; injury mark | Old injuries often grow back white and go on the passport.
m | Dorsal stripe | eel stripe; lineback; list; back stripe; dorsal line; line back; spinal stripe | A dark line from mane to tail that goes with dun coloring.
m | Interrupted stripe | broken stripe; interrupted blaze; broken blaze; interrupted strip; broken strip; disconnected stripe | A gap turns one stripe into two pieces, and the paperwork must say so.
z | Heel | white heel; partial heel; heel marking; white heels; half heel; both heels white; heels | Some leg markings touch only the bulbs of the heel.
z | Lip marking | white lip; lower lip; upper lip; lip mark; white lower lip; white upper lip; white lips | A little white on a lip can be the only mark a plain horse has.
z | Chin spot | white chin; chin marking; chin mark; chin | Easy to miss unless someone lifts the horse's head.
z | White muzzle | muzzle marking; milky muzzle; milk muzzle; milk mouth; white nose; milk lip; toad muzzle | White covers the whole muzzle, as if it had been dipped in milk.
z | Star and stripe | star and strip; star and connected stripe; star stripe and snip; connected star and strip; star and snip; connected markings; star, strip and snip; connected marking; stripe and snip; star conjoined with stripe; conjoined markings | When marks touch, the written description says they are connected.
z | High white | high white stocking; high stocking; opera glove; high whites; white above the knee; white above the hock; opera stockings; full leg white; long stocking | White climbs above the knee or hock and often hints at sabino.
z | Partial or uneven leg marking | irregular stocking; half stocking; three-quarter stocking; partial sock; irregular sock; half-stocking; partial pastern; partial fetlock; partial coronet; half sock; quarter stocking; short stocking; partial cannon; inside coronet; outside heel; partial stocking | Uneven tops and one-sided white have to be described exactly.
z | Prophet's thumbprint | prophets thumb mark; thumbprint; dimple; muscle indentation; prophet's thumb; thumb mark; prophet's mark; mohammeds thumbprint; muscular dimple; dimples; muscle dimple | A harmless dent in the neck or shoulder muscle, said to be lucky.
z | Chestnut | night eyes; chestnuts; night eye; castor; castors | Each horny leg patch has its own outline, a bit like a fingerprint.
z | Flesh mark | flesh marks; pink skin; flesh-colored mark; unpigmented skin; flesh spot; pink nose; flesh-colored snip; pink muzzle | Pink skin without pigment is written up separately from white hair.
z | Bend Or spots | bend or; bend-or spots; smuts; grease spots; bend ors; smut spots; bendor spots; dark spots; ben d'or; ben d'or spots; smutty spots; black spot; black spots; smudge; smudges | Random dark smudges named after a famous chestnut Thoroughbred.
z | Zebra stripes | leg bars; leg barring; zebra marks; zebra bars; tiger stripes; barring; zebra markings; leg stripes; horizontal leg stripes; zebra legs; garters | Dark bands above the knees and hocks go with the dun gene.
z | Shoulder stripe | shoulder bar; transverse stripe; withers stripe; shoulder cross; wither stripe; shoulder barring; donkey cross; cross; shoulder stripes | More expected on a donkey, but some dun horses have one too.
z | Primitive markings | dun markings; dun factor; dun factor markings; primitive marks; fishbone; fishboning; fish boning | The group name for the dark back, leg and shoulder lines of duns.
z | Tattoo | lip tattoo; upper lip tattoo; racing tattoo; jockey club tattoo; lip tattoos | Flipping the upper lip was once the way to check a racehorse's identity.
z | Saddle or harness marks | Saddle marks; saddle mark; saddle sores; white withers spots; girth mark; harness marks; saddle spots; girth gall; harness mark; tack marks; pressure marks; white saddle marks; withers spots; saddle sore; collar mark; bridle mark; girth marks; cinch mark; blanket marks; blanket rub; rug rub; collar marks | White patches grow after poorly fitting tack injures the hair roots.
z | Belly or body spot | white belly; body spot; belly splash; belly patch; body spots; flank spot; belly white; white spot on the belly; white patch; belly marking; white patches; white spot; splash; belly splash marking; body splash; belly spot | A single white patch on the barrel must still go on the papers.
z | Wall eye | blue eye; glass eye; china eye; watch eye; moon eye; partial blue eye; walleye; blue eyes; wall eyes; smoky eye; parti-colored eye | A pale blue eye is a recorded feature even though it is not a hair marking.
z | Lightning mark | lightning strike; lightning marks; lightning; lightning bolt; zigzag white leg mark; lightning marking | A jagged white mark on the leg that does not reach the hoof.
z | Rabicano ticking | ticking; coon tail; skunk tail; white ticking; flank ticking; tick marks; rabicano; skunk-tail; birdcatcher ticks; gulastra plume; white hairs; tail ticking; white hairs at the tail base; roaning; flecks; tick mark; flecking; bird catcher ticks; frosting | White hairs gather at the flank and at the root of the tail.
z | Medicine hat | war bonnet; warbonnet; medicine cap | Dark ears and poll over a white head were prized by Plains peoples.
o | Shield | chest shield; war shield; dark shield; shield marking; medicine shield | A dark chest framed by white, often seen with a medicine hat.
o | Badger face | reverse badger; dark blaze; badger-faced; badger face marking; reverse blaze; badger mark | A dark patch down a white face, the opposite of a blaze.
o | Lacing | catbacked; cat tracks; giraffe marks; reticulated leucotrichia; lace marks; netting; giraffe markings; reticulate leukotrichia; lacing marks; leukotrichia; variegated leukotrichia; marble marks; reverse dapple; reverse dapples; white lacing | A lacy white net over the back that follows a skin problem.
o | Cobwebbing | cobweb; spiderwebbing; spider webbing; spider web; cobwebs; forehead cobweb; forehead webbing; cob web; cob webbing | Fine dark lines on the forehead, usually on a dun.
o | Face mask | mask; dark face; blue face; black face; masked face; dark mask; sooty mask; black mask; varnish marks | A dark face is common in duns and roans and is easy to overlook.
o | Mealy muzzle | pangare; mealy; light muzzle; mealy nose; pangare markings; mealy mouth | Exmoor ponies are known for this pale ring around the mouth.
o | Black points | dark points; points; black legs; dark legs; black stockings; lead line; bay points | Dark legs, mane and tail are described when a horse has little white.
o | Rain scald spots | dermatophilus spots; rain rot spots; rainscald; rain rot scars; white topline spots | Small white dots can remain after the skin infection has healed.
o | Corn spots | corn marks; corn; corn mark; roan scars; roan marks; corn spot | Roan horses grow dark hair, not roan hair, where the skin was cut.
o | Pin firing marks | pinfire marks; firing marks; bar firing; pin-fired; fired legs; pin firing scars; firing scars; pin firing; pinfiring; line firing; blister marks | Rows of white dots show that an old racehorse's leg was once cauterized.
o | Wheat ear | wheatear; ear of wheat; long whorl; linear feathering; feathered line; wheatears; wheat ear whorl; sword mark | A long, feathery whorl shaped like a head of grain.
o | Hoof color or stripes | striped hooves; white hoof; parti-colored hoof; hoof stripes; white hooves; striped feet; black hoof; hoof color; stripey hoof; laminated hoof; striped hoof | Hoof color often matches the skin above it, so a stripe is recorded.
o | Kiss spot | kiss spots; kiss mark | A single small pale spot can be all that sets a horse apart.
o | Blood mark | bloody shoulder; blood marks; blood shoulder; bloody shoulder mark; bloodmark | A patch of solid red on a flea-bitten gray, wrapped in desert legend.
o | Flash | flash marking; flashy white; chrome; bling | Horse people say chrome when an animal has a lot of white.
o | Odd-shaped star | diamond; crescent star; heart-shaped star; diamond star; half moon star; teardrop star; crescent; heart star; heart; half moon; triangle star; heart shape; question mark; teardrop; moon; half star | A star does not have to look like one, so its shape is noted.
o | Crooked blaze | crooked stripe; irregular stripe; crooked strip; bent blaze; deviated stripe; lopsided blaze; irregular strip; curved stripe; off-center blaze; crooked marking | A stripe that swerves toward one nostril is a helpful detail.
o | Dark spot within white | halo; spots in a blaze; ink spots; halo spots; map; paw print; paw prints; inkspots | Dark islands inside a white marking are described as well.
o | Frosted mane or tail | white tail tip; silver tail; white mane; white in tail; frosted tail; white-tipped tail; frosted mane; white tail; white mane streak; flaxen mane; mixed mane; flaxen tail; two-toned mane; flaxen mane and tail; badger tail; mixed tail; white forelock; white streak | Pale hairs in the mane or tail help fill out the description.
o | Roan patch | roan spot; frost marks; roaned area; gray patch; roan patches | One roan or odd-colored area can stand out on a solid coat.
o | Ear notch | ear mark; split ear; notched ear; ear tip; earmark; ear notching; slit ear; cropped ear | A cut in the ear was an older sign of ownership.
o | Wart or lump | wart; mole; birthmark; lump; birth mark | Permanent bumps and blemishes can be noted when nothing else stands out.
o | Chubari spots | tetrarch spots; chubari; chubari marks; tetrarch spot; tetrarch marks | Egg-shaped white spots on gray horses, made famous by the racehorse The Tetrarch.
o | Snowflake spots | snowflake; snowflakes; white freckles; white spotting; freckles; speckles | Small white flecks scattered over the coat can be noted as a feature.
o | Vitiligo | vitiligo spots; arabian fading; pinky syndrome; depigmented spots; mottling; mottled skin; depigmentation | Pale skin patches, often around the eyes and muzzle, are well known in Arabians.
o | White sclera | human eye; white of the eye; visible sclera | A white rim around the eye is normal in Appaloosas and noted in others.
o | Bordered marking | mixed marking; bordered; border; mixed border; blue border; bordered blaze; bordered strip; mixed | Dark skin beneath the white edge gives some markings a bluish rim.
o | Chimera or brindle patch | chimera patch; brindle patch; chimeric patch; chimera; brindle streak | A patch from a second cell line is about as individual as a mark can be.
q | Birdcatcher spots | birdcatcher; birdcatcher spot; white dime-sized spots | Small white spots that can come and go over the years. They carry the name of Birdcatcher, an Irish racehorse foaled in 1833.
x | Appaloosa | tobiano; overo; pinto; paint; sabino; leopard; roan; piebald; skewbald; splashed white; tovero; frame overo; varnish roan; dapples; dapple; blanket; appaloosa spots; blue roan; brindle; dappling | That is a pattern of the whole coat rather than one marking.
x | Bay | palomino; buckskin; dun; sorrel; black; gray; cremello; grullo; flea-bitten gray; brown; white; liver chestnut; champagne; perlino; bay horse | That is a base coat color, which is described separately.
x | Microchip | ear tag; passport; DNA test; coggins test; leg band; collar; iris scan; neck band; GPS tracker; halter tag; registration papers; coggins | It helps identify a horse, but it is not a mark seen on the horse's body.
x | Feathers | feather; feathering on the legs; irish draught; cannon bone; frog; withers; ergot; ergots; forelock; muzzle; poll; mane | That is a breed or a normal body part, not a marking.
`),
  prompt("suture-material", "A suture material", "Any thread or wire used to sew tissue or tie off vessels, now or in the past. Generic types, brand names and barbed products count. Staples and glue do not.", `
h | Silk | surgical silk; perma-hand; permahand; sofsilk; braided silk; silk suture; perma-hand silk; virgin silk; softsilk; silkam; mersilk | Soft and easy to tie, and the word most people know from history class.
h | Nylon | ethilon; polyamide; monofilament nylon; dermalon; monosof; nylon suture; nurolon; surgilon; braided nylon; polyamide 6; dafilon; monomid; bralon; ethylon; mononylon; seralon; daclon; filapeau | The everyday choice for skin stitches that will be taken out.
h | PDS | polydioxanone; PDS II; PDS 2; PDS plus; monoplus; PDO; polydioxanone suture; monodox; mono-dox; PDSII; PDO suture; paradioxanone; securodox | A belly-wall favorite because it holds strength for weeks.
h | Vicryl | polyglactin 910; polyglactin; coated vicryl; vicryl plus; PGLA; novosyn; polyglactin-910; polyglycolide-co-lactide; vicryl suture; coated vicryl plus; polyglactin 9-1; petcryl 910; securosorb; PLGA | Braided, absorbable and handled like silk, so surgeons still reach for it.
h | Monocryl | poliglecaprone 25; poliglecaprone; polyglecaprone 25; polyglecaprone; monocryl plus; poliglecaprone-25; glycolide and epsilon-caprolactone; pgcl; PGCL suture; monoderm; petcryl mono; securocryl; glycolon; monocryl suture | A smooth pick for buried skin stitches because it glides and dissolves early.
p | Catgut | gut; surgical gut; plain gut; cat gut; plain catgut; surgigut; softgut; collagen suture; gut suture; fast-absorbing gut; collagen; fast catgut; fast gut; intestinal suture; sheep intestine; sheep gut; cat gut suture; beef gut; animal intestine; fast absorbing plain gut; bovine serosa | Everyone enjoys pointing out that it comes from sheep or cattle, not cats.
m | Polypropylene | prolene; surgipro; surgilene; surgipro II; propylene; premilene; prolene suture; polypro; surgipro 2; polyolefin; fluorofil; fluorescent polypropylene; polypropylene suture; optilene; deklene; polyolefin plastic; serapren | Slick, springy and very inert, though its knots need care.
m | Stainless steel | surgical steel; wire; steel wire; stainless steel wire; surgical stainless steel; steel; orthopedic wire; 316L; flexon; monofilament wire; monofilament stainless steel; surgical wire; steelex; metal; cerclage wire; ethisteel; multifilament steel; metallic suture; multifilament wire | The strongest material, and the one that kinks and pokes gloves.
m | Chromic gut | chromic catgut; chromic; chromic surgical gut; chromicized gut; medium chromic; chromicized catgut; mild chromic; chromic suture; treated gut; chromic cat gut | Chromium salts tan the gut so it lasts longer than the plain kind.
m | Maxon | polyglyconate; maxon CV; polytrimethylene carbonate; trimethylene carbonate; glycolide trimethylene carbonate; maxon suture; polyglyconate suture | The main rival to PDS, with a similar long life in tissue.
m | Dexon | polyglycolic acid; PGA; dexon II; dexon S; polyglycolide; PGA suture; surgicryl; dexon plus; polysyn; assucryl; safil; safil quick; polyglycolic acid rapid; PGA rapid; serafit | The first synthetic absorbable suture to reach the market.
m | Polyester | ethibond; mersilene; ti-cron; ticron; dacron; ethibond excel; braided polyester; surgidac; tevdek; dagrofil; synthofil; premicron; polydek; polyester suture; cottony dacron; cottony II; terylene; polyethylene terephthalate; miralene; ethiflex; ti cron; trevira | Strong braid used when tissue needs support for good.
m | Supramid | polymerized caprolactam; vetafil; braunamid; caprolactam; vetafil bengen; vet-a-fil; supramid suture; coated caprolactam; bengen; vetafil suture; sheathed nylon; supra-mid; twisted nylon; supramid extra; pseudomonofilament; pseudo monofilament | Many cattle and horse vets keep a reel for tough skin.
m | Biosyn | glycomer 631; glycomer; glycomer631; biosyn suture | A smooth absorbable suture that sits between Monocryl and PDS in lifespan.
m | Barbed suture | v-loc; stratafix; quill; knotless suture; V-loc 90; V-loc 180; vloc; quill SRS; barbed; stratafix spiral; quill knotless; filbloc; knotless barbed suture; self-anchoring suture; unidirectional barbed suture; bidirectional barbed suture; knotless; symmcora; v loc; v-loc PBT | Tiny barbs grip tissue, so no knot is needed.
m | Absorbable suture | absorbable; synthetic absorbable; dissolvable stitches; dissolving stitches; dissolvable suture; absorbables; dissolvable; synthetic absorbable suture; dissolving suture; natural absorbable | A whole class of sutures that the body breaks down on its own.
m | Nonabsorbable suture | nonabsorbable; synthetic nonabsorbable; permanent suture; nonabsorbables; permanent; non-absorbable; natural nonabsorbable; non absorbable suture | The class to choose when the stitch must last or will be removed.
m | Monofilament | monofilament suture; monofilament absorbable; monofilament nonabsorbable; single strand; mono | A single strand slides easily and gives bacteria fewer places to hide.
m | Multifilament | braided suture; braided; multifilament suture; braided absorbable; twisted suture; polyfilament; braid; twisted | Many fine strands handle nicely but can wick fluid and germs.
m | Polysorb | lactomer; lactomer 9-1; polysorb suture; lactomer 9 1 | A braided absorbable rival to Vicryl made from a similar copolymer.
z | Caprosyn | polyglytone 6211; polyglytone; polyglytone6211; caprosyn suture | Among the shortest-lived of the synthetic monofilaments.
z | Vicryl Rapide | rapide; vicryl rapid; velosorb; velosorb fast; irradiated polyglactin; fast-absorbing polyglactin; rapid absorbing polyglactin 910; irradiated polyglactin 910; novosyn quick; fast absorbing vicryl; vicrylrapide; polyglactin 910 rapid | Radiation weakens it so it can drop out without a recheck visit.
z | Monosyn | glyconate; monosyn suture | A three-part copolymer that competes with Monocryl under the skin.
z | Novafil | polybutester; vascufil; polybutester suture; vascufil polybutester | Stretches with swelling and then springs back.
z | Cotton | cotton thread; surgical cotton; cotton suture; cotton umbilical tape; cotton ligature; sewing thread; thread; sewing cotton | A cheap thread that filled in when silk ran short in wartime.
z | Linen | linen thread; flax; surgical linen; linen suture; linen ligature; flax thread | Made from flax, and once a common choice for bowel surgery.
z | Umbilical tape | umbilical tape suture; uterine tape; prolapse tape; buhner tape; obstetrical tape; bühner tape; OB tape; twill tape | A flat woven strip that holds back prolapses in cows and ewes.
z | Pronova | hexafluoropropylene-VDF; poly hexafluoropropylene vdf; polyvinylidene fluoride; PVDF; PVDF suture; resopren; poly(hexafluoropropylene-VDF); polyvinylidene difluoride | A vessel suture developed as an alternative to polypropylene.
z | PTFE | expanded PTFE; polytetrafluoroethylene; teflon; ePTFE; cytoplast; expanded polytetrafluoroethylene; goretex; gore-tex suture; PTFE suture; teflon suture; gore suture; gore-tex; gore tex | Soft and slippery, and used for artificial heart valve cords.
z | FiberWire | fibertape; fiber wire; fiber tape; tigerwire | A super-strong orthopedic braid for ligament repairs and suture anchors.
z | Nylon leader line | fishing line; leader line; nylon leader; monofilament fishing line; mason leader; lateral suture line; monofilament nylon leader; hard-type nylon; fishing leader; nylon leader material; crimped nylon | Heavy leader line is used outside the stifle for torn cruciate ligaments.
z | Antibacterial suture | triclosan-coated suture; antimicrobial suture; triclosan suture; plus suture; triclosan-coated; antibacterial-coated suture; chlorhexidine-coated suture; plus antibacterial suture; chlorhexidine suture; drug-eluting suture; vicryl plus antibacterial | A germ-fighting coating aims to protect the stitch itself.
z | Synthetic suture | synthetic; synthetic polymer; plastic; synthetics; man-made suture; polymer; synthetic fiber | Lab-made strands cause less tissue reaction than most natural ones.
z | Natural suture | natural fiber; natural; organic suture; natural material; animal protein; natural fiber suture; organic; natural suture material | Gut, silk and cotton belong here and tend to irritate tissue more.
z | UHMWPE | ultra-high molecular weight polyethylene; polyethylene; dyneema; force fiber; forcefiber; ultrabraid; maxbraid; orthocord; ligafiba; liga fiba; hi-fi suture; dynacord; high-strength suture; polyblend; polyblend suture; orthopedic braid | This very strong plastic fiber is the core of many orthopedic braids.
z | Coated suture | coated; coated braided suture; silicone-coated suture; wax-coated suture | Wax, silicone or other coatings help braided strands slide through tissue.
o | Silver wire | silver; silver suture; silver thread | J. Marion Sims made it famous in fistula surgery in the 1800s.
o | Tantalum wire | tantalum; tantalum suture | A dense gray metal used for wounds and nerves in the 1940s.
o | Gold thread | gold; gold wire; golden thread; gold suture; gold threads | Mentioned in very old surgical writing and rarely missed today.
o | Copper wire | copper; brass; brass wire | Tried along with other metals before stainless steel won out.
o | Titanium | titanium wire; titanium suture; titanium cable | Resists corrosion and suits patients who react to nickel in steel.
o | Kangaroo tendon | kangaroo tail tendon; kangaroo; wallaby tendon; kangaroo tail | Once a favorite strong absorbable for closing hernias.
o | Other animal tendon | sinew; tendon; whale tendon; ox tendon; deer sinew; reindeer tendon; tendons; rat tail tendon; deer tendon; caribou sinew; animal tendon | Early surgeons sewed with whatever strong strips an animal could give.
o | Silkworm gut | silk worm gut; silkworm; silkworm intestine; silk gut; crin de florence | Drawn from the silk glands of the worm, and also sold as fishing leader.
o | Fascia lata | fascia; autologous fascia; fascial strip; living suture; autogenous fascia; living sutures; fascia strip | Strips of the patient's own tissue once served as living sutures.
o | Human hair | hair; hair suture; scalp hair; hair ligature; own hair; womans hair | Hair next to a scalp wound can be twisted to close it.
o | Plant fiber | jute; hemp thread; bark fiber; vegetable fiber; string; sisal; bark; twine; baling twine; hemp fiber; ramie; plant fibers; yarn; nettle fiber; hemp; agave; agave fiber | Plant cords were some of the first threads used on wounds.
o | Ant jaws | ants; ant heads; soldier ants; army ants; ant mandibles; ant head; giant ants; carpenter ants; leafcutter ants; ant | Ancient healers let ants bite the edges shut, then removed the bodies.
o | Spider silk | spidroin; spider web; recombinant spider silk; cobweb; spider web silk | Tested by researchers because it is thin, tough and slow to irritate.
o | Polyvinyl alcohol | PVA; polyvinyl | An early synthetic absorbable tried long before Dexon.
o | Poly-4-hydroxybutyrate | P4HB; monomax; tephaflex; phantom fiber; polyhydroxyalkanoate; polyhydroxybutyrate; phantom fibre; tephaflex suture | Bacteria make this polymer, which holds its strength for months.
o | Polylactic acid | PLA; PLLA; panacryl; polylactide; poly-l-lactic acid; poly-L-lactide; PLA suture | A very slow-dissolving polymer that never became an everyday suture.
o | Polyurethane | pellethane; thermoplastic polyurethane; elastic suture; polyether polyurethane; elastomeric suture; polyurethane suture; elastic thread; elastic | Stretchy strands exist but remain unusual in animal surgery.
o | Chitin | chitosan; chitin suture; chitosan suture; crab shell; chitosan thread | An experimental thread from the shells of crabs and shrimp.
o | Smart or bioactive suture | smart suture; stem cell suture; conductive suture; sensor suture; bioactive suture; smart sutures; electronic sutures; electronic suture | Research stitches that sense or treat a wound are still mostly in labs.
o | Bronze wire | bronze; aluminum bronze; aluminum; aluminum bronze wire; aluminum wire | Aluminum bronze was one of the alloys tried before stainless steel took over.
o | Iron wire | iron | Plain iron rusts, so better metals soon replaced it.
o | Lead wire | lead; lead suture | Soft and easy to twist, and tried in the 1800s before its harms were clear.
o | Platinum wire | platinum; platinum suture | Inert but costly, so it never became a routine stitch.
o | Nitinol | nitinol wire; nickel titanium; nickel-titanium; shape memory suture | A shape-memory alloy of nickel and titanium that springs back after bending.
o | Whalebone | whale bone; baleen | Not bone at all but baleen, and listed among the odd stitches of the past.
o | Leather | parchment; rawhide; leather strip; buckskin | Thin strips of hide were tried as absorbable ties in the 1800s.
o | Artery or nerve strips | artery; arteries; nerve; ox aorta; muscle strip; nerves | Early searchers for absorbable ties even tried strips of vessel and nerve.
o | Polycaprolactone | PCL; polycaprolactone suture | A slow-dissolving polymer studied for sutures that must last many months.
o | Magnesium wire | magnesium; biodegradable metal; zinc wire; zinc; magnesium suture | A metal that corrodes away in the body, first tried in the 1800s.
o | Silicone | silastic; silicone suture; silicone rubber; silicone thread | Stretchy and inert, but too weak to be a common stitch.
o | Alginate | alginate fiber; seaweed; seaweed suture; alginate suture | A seaweed fiber better known in wound dressings than in thread.
q | Horsehair | horse hair; horse tail hair; mane hair; horsehair suture; horse mane; tail hair; horse mane hair; horse tail; mare tail hair | Yes, surgeons really sewed with it. Hair from a horse's mane or tail was prized for closing small skin wounds.
x | Staples | surgical staples; skin staples; staple; hemoclips; michel clips; hemostatic clip; clips; ligaclip; vascular clip; zipper; hemoclip; wound clips; TA stapler; towel clamp; stapler; ligating clip; hem-o-lok; surgical clips; surgical clip | They close tissue, but they are not thread or wire you sew with.
x | Tissue glue | cyanoacrylate; vetbond; dermabond; skin glue; surgical glue; super glue; tissue adhesive; steri-strips; nexaband; glue; histoacryl; steri-strip; fibrin glue; fibrin sealant; tape; bandage; adhesive | Adhesives hold edges together without any stitch.
x | Simple interrupted | cruciate; ford interlocking; simple continuous; lembert; cushing; intradermal; mattress; horizontal mattress; utrecht; connell; purse string; purse-string; vertical mattress; subcuticular; square knot; aberdeen knot; surgeon's knot; near-far-far-near; walking suture; pattern | That is a pattern or knot, not what the suture is made of.
x | Taper needle | cutting needle; reverse cutting; swaged needle; needle; needle holder; taper point; taper cut; needle drivers; swaged-on needle; olsen-hegar; blunt needle | That carries the suture but is not the suture material.
`),
  prompt("cattle-neurologic-disease", "A cause of neurologic signs in cattle", "Any disease, poison, defect or injury that affects the brain, spinal cord or nerves of calves or adult cattle, or that causes neurologic signs such as tremors, seizures, blindness or paralysis.", `
h | Mad cow disease | BSE; bovine spongiform encephalopathy; mad cow; prion disease; mad cows disease; transmissible spongiform encephalopathy; TSE; prion; prions; spongiform encephalopathy | The most famous cattle brain disease, though vets hardly ever see it.
h | Listeriosis | listeria; circling disease; listeria monocytogenes; silage disease; listerial encephalitis; listerial meningoencephalitis; silage sickness | The textbook cause of circling and a droopy ear, often linked to bad silage.
h | Polioencephalomalacia | PEM; polio; thiamine deficiency; vitamin B1 deficiency; cerebrocortical necrosis; CCN; stargazing; polio-encephalomalacia; vitamin B1; thiaminase; amprolium toxicosis; cerebral cortical necrosis; bovine polio | Feedlot vets think of it first when a calf goes blind and stares upward.
h | Rabies | rabies virus; lyssavirus; paralytic rabies; furious rabies; dumb rabies; rabid | Everyone's safety depends on remembering it, even when it looks like choke.
h | Lead toxicosis | lead; plumbism; lead encephalopathy; battery toxicosis; old batteries; lead battery | Curious cattle lick old batteries, and blindness and seizures follow.
h | Infection | infections; viral infection; virus; viruses; bacterial infection; bacteria; infectious disease; parasites; parasite | A fair first guess, since germs lead many lists of cattle brain disease.
h | Poisoning | toxin; toxins; poison; toxicosis; toxicity; intoxication; toxicities; poisons | Lead, salt, plants and farm chemicals all belong under this heading.
p | Nervous ketosis | ketosis; nervous acetonemia; acetonemia; ketoacidosis; nervous form of ketosis; pregnancy toxemia | A fresh cow that licks walls and herself may be short of energy, not mad.
m | Hypomagnesemia | grass tetany; grass staggers; magnesium deficiency; lactation tetany; wheat pasture poisoning; winter tetany; low magnesium; milk tetany; whole milk tetany; hypomagnesemic tetany; transit tetany; wheat pasture tetany; mag deficiency; staggers | Lush spring grass is low in magnesium, and convulsions may be the first sign seen.
m | Milk fever | hypocalcemia; parturient paresis; low calcium; calcium deficiency; periparturient hypocalcemia; hypocalcaemia | Low calcium makes a fresh cow wobble, then lie down with an S-shaped neck.
m | Tetanus | clostridium tetani; lockjaw; tetanospasmin; tetanus toxin | A stiff gait, bloat and a raised tail follow a wound or banding.
m | Botulism | clostridium botulinum; botulinum toxin; botulism toxin; loin disease; lamsiekte | Spoiled feed or a carcass in the hay leaves cattle limp but alert.
m | Histophilosis | TEME; TME; thrombotic meningoencephalitis; histophilus somni; haemophilus somnus; thromboembolic meningoencephalitis; histophilus; sleeper syndrome; histophilus somni meningoencephalitis; infectious thromboembolic meningoencephalitis; histophilus somni disease complex; sleepers | Feedlot workers know the drowsy victims as sleepers.
m | Meningitis | bacterial meningitis; meningoencephalitis; neonatal meningitis; meningoencephalomyelitis; suppurative meningitis; E. coli meningitis; coliform meningitis; streptococcal meningitis; septic meningitis; escherichia coli; calf meningitis; streptococcus; mycoplasma meningitis; e coli | A calf that missed colostrum is the usual victim.
m | Brain abscess | abscess; cerebral abscess; CNS abscess; trueperella pyogenes; intracranial abscess; brain abscesses; arcanobacterium pyogenes; cerebellar abscess; cranial abscess; fusobacterium necrophorum; brainstem abscess | Can follow dehorning infections or a tight bull ring.
m | Salt toxicosis | sodium ion toxicosis; water deprivation; sodium toxicosis; hypernatremia; salt; water deprivation sodium ion toxicosis; salt toxicity; dehydration; sodium ion; no water; hypernatraemia; frozen water trough; electrolyte overdose | Frozen troughs or badly mixed electrolytes upset brain water balance.
m | Bovine viral diarrhea | BVD; BVDV; bovine viral diarrhea virus; BVD virus; pestivirus; bovine pestivirus; hypomyelination | Infection in mid-pregnancy can leave a calf with a poorly formed cerebellum.
m | Nervous coccidiosis | coccidiosis; eimeria; eimeria zuernii; eimeria bovis; neurologic coccidiosis; coccidia | Some calves with bloody diarrhea in cold weather also have seizures.
m | Trauma | head trauma; spinal trauma; vertebral fracture; spinal cord injury; injury; head injury; brain injury; skull fracture; broken back; spinal fracture; traumatic brain injury; broken neck; concussion; fracture; spinal cord trauma; cervical fracture; spinal cord compression; dehorning injury; dehorning; cranial trauma | Head gates, falls and mounting can injure the brain or spine.
m | Calving paralysis | obturator paralysis; obturator nerve paralysis; obturator nerve injury; sciatic nerve injury; sciatic paralysis; dystocia; maternal obstetrical paralysis; obturator neuropathy; sciatic nerve paralysis; calving injury; postpartum paralysis; obturator; obturator nerve damage | A big calf in a tight pelvis presses on the nerves to the hind legs.
m | Downer cow syndrome | downer cow; compartment syndrome; downer; nerve compression; pressure myopathy; pressure necrosis; recumbency; crush syndrome | The weight of the cow damages muscle and nerve after hours of lying down.
m | Organophosphate toxicosis | organophosphates; carbamates; insecticide; OP toxicosis; cholinesterase inhibitors; organophosphorus toxicosis; pesticide; carbamate toxicosis; organophosphate; chlorpyrifos; pour-on insecticide; insecticides; pesticides; organophosphate-induced delayed neuropathy; dichlorvos; parathion; tri-ortho-cresyl phosphate | Drooling, tiny pupils and twitching muscles point to this chemical.
m | Hepatic encephalopathy | liver failure; liver disease; hyperammonemia; hepatoencephalopathy; cirrhosis; portosystemic shunt; fatty liver; liver shunt; hepatic lipidosis; hepatic disease; fat cow syndrome; fat cow; high ammonia | Toxins that a failing liver should clear end up fogging the brain.
m | Nutritional deficiency | vitamin deficiency; mineral deficiency; malnutrition; deficiency; metabolic disease; nutritional disease | Thiamine, vitamin A, copper and magnesium all matter to nerves.
m | Clostridial disease | clostridium; clostridia; clostridial infection; clostridial | This bacterial family includes the agents of tetanus and botulism.
z | Otitis media | otitis interna; middle ear infection; ear infection; inner ear infection; otitis; otitis media-interna; mycoplasma bovis; mycoplasma; mycoplasma otitis | Dairy calves with pneumonia often show the head tilt and droopy ear.
z | Sulfur toxicosis | sulfur; hydrogen sulfide; sulfates; high-sulfur diet; distillers grains; sulfate toxicosis; sulfur-associated polioencephalomalacia; high sulfate water; sulfide; distillers grain | Distillers grains and bad water can both supply too much of it.
z | Urea toxicosis | nonprotein nitrogen toxicosis; ammonia toxicosis; NPN toxicosis; urea; nonprotein nitrogen; NPN; ammonia; ammonia intoxication | Too much feed urea floods the blood with ammonia within hours.
z | Pseudorabies | aujeszky's disease; mad itch; suid herpesvirus 1; porcine herpesvirus; PRV; aujeszky; suid herpesvirus; aujeszkys | Cattle near infected pigs may rub themselves raw before dying.
z | Pituitary abscess | basilar empyema; pituitary abscess syndrome; parapituitary abscess; pituitary empyema; basillar empyema; pituitary gland abscess | Nose rings and sinus infection seed bacteria under the brain.
z | Spinal abscess | vertebral abscess; vertebral osteomyelitis; discospondylitis; vertebral body abscess; epidural abscess; spinal cord abscess; diskospondylitis; spondylitis; vertebral body osteomyelitis; spinal epidural abscess; tail docking infection | Weakness behind may trace to an old lung or navel infection.
z | Bovine leukosis | bovine leukemia virus; BLV; enzootic bovine leukosis; lymphoma; lymphosarcoma; spinal lymphoma; spinal lymphosarcoma; leukosis; epidural lymphoma; EBL | Tumor in the spinal canal slowly takes away the hind legs.
z | Encephalitis | viral encephalitis; encephalomyelitis; bacterial encephalitis; brain infection; CNS infection; encephalopathy; brain inflammation; brainstem encephalitis; myelitis; nonsuppurative encephalitis | A general term that fits several infections on this list.
z | Bovine herpesvirus 5 | bovine herpesvirus encephalitis; BHV-5; BoHV-5; herpesvirus; bovine encephalitis herpesvirus; necrotizing meningoencephalitis; bovine herpesvirus | Outbreaks of this encephalitis are best known from South America.
z | Malignant catarrhal fever | MCF; ovine herpesvirus 2; malignant catarrh; bovine malignant catarrhal fever; alcelaphine herpesvirus; ovine herpesvirus; wildebeest-associated malignant catarrhal fever; OvHV-2 | Sheep or wildebeest pass on a virus that also attacks the brain.
z | Neosporosis | neospora; neospora caninum | Best known for abortion, but some calves are born weak and uncoordinated.
z | Vitamin A deficiency | hypovitaminosis A; vitamin A; night blindness; low vitamin A | Night blindness and seizures appear after long months without green feed.
z | Hypoglycemia | low blood sugar; low glucose; neonatal hypoglycemia; starvation; milk replacer deficiency | A cold, unfed newborn can seize when its glucose runs out.
z | Ryegrass staggers | perennial ryegrass staggers; lolitrem; perennial ryegrass; lolitrem B; ryegrass; ryegrass toxicosis; rye grass staggers; neotyphodium lolii; epichloe | Disturb the herd and the tremors begin, then fade once they rest.
z | Annual ryegrass toxicosis | corynetoxin; annual ryegrass; rathayibacter toxicus; corynetoxins; flood plain staggers; tunicaminyluracil; stewart range syndrome; rathayibacter | Bacteria carried by a tiny worm make the seed heads deadly.
z | Dallisgrass staggers | paspalum staggers; claviceps paspali; dallis grass; paspalitrem; bahiagrass staggers; paspalum; dallisgrass; dallis grass toxicosis; paspalum ergot; dallis | Infected seed heads make cattle tremble in late summer and fall.
z | Bermudagrass staggers | bermuda grass tremors; bermudagrass tremors; bermuda grass; bermuda grass staggers; cynodon; bermudagrass | Shaking cattle on mature Bermuda pasture recover once moved.
z | Phalaris staggers | canarygrass; phalaris; reed canarygrass; canary grass; phalaris toxicosis; phalaris aquatica; reed canary grass; canarygrass staggers; canary grass staggers | Alkaloids in the grass upset serotonin, and the signs may be permanent.
z | Locoism | locoweed; astragalus; oxytropis; swainsonine; locoweed toxicosis; milkvetch; loco weed; swainsona; locoweed poisoning; darling pea; milk vetch | Swainsonine clogs nerve cells and gives cattle a strange, dull look.
z | Larkspur toxicosis | larkspur; delphinium; tall larkspur; low larkspur; methyllycaconitine | A leading killer on western mountain range in the US.
z | Water hemlock toxicosis | water hemlock; cicuta; cicutoxin; cicuta maculata; cowbane | One root can bring on violent seizures within minutes.
z | Poison hemlock toxicosis | poison hemlock; conium maculatum; hemlock; coniine; conium; hemlock toxicosis | Causes trembling and then paralysis, plus crooked calves when eaten in pregnancy.
z | Lupine toxicosis | lupine; lupinus; lupin; anagyrine; lupins | Alkaloids may cause tremors as well as crooked calf disease.
z | White snakeroot toxicosis | white snakeroot; tremetol; trembles; tremetone; ageratina altissima; milk sickness; snakeroot | Its toxin passes into milk and once killed many American settlers.
z | Buckeye toxicosis | buckeye; horse chestnut; aesculus; ohio buckeye; aesculin | Hungry spring cattle eat the early shoots and walk with a stiff, odd gait.
z | Plant toxicosis | poisonous plants; toxic plants; plant poisoning; plants; tobacco; nicotine; nicotiana; tree tobacco; wild tobacco; dutchman's breeches; dicentra; plant toxicity; bleeding heart; jimsonweed; datura; staggerweed; nightshade; deadly nightshade; belladonna; yew; lantana; laburnum; mountain laurel; rhododendron; death camas; bracken; coyotillo; karwinskia; senna; cassia; sweet pea; marsh arrowgrass; cestrum; milkweed; tutu; coriaria; horsetail; equisetum; helichrysum | Many weeds act on the nervous system when grazing runs short.
z | Pyrrolizidine alkaloid toxicosis | ragwort; senecio; tansy ragwort; pyrrolizidine alkaloids; walking disease; groundsel; crotalaria; houndstongue; comfrey; heliotrope; fiddleneck | Liver damage comes first, and dullness and aimless walking come later.
z | Blue-green algae toxicosis | blue-green algae; cyanobacteria; anatoxin; toxic algae; algae; harmful algal bloom; microcystin; saxitoxin; cyanotoxin | Some pond blooms make nerve toxins that kill at the water's edge.
z | Brain tumor | CNS tumor; neoplasia; spinal tumor; cancer; tumor; intracranial tumor; brain cancer; space-occupying lesion; meningioma; glioma; astrocytoma; medulloblastoma; ependymoma | Few cattle live long enough for these to be common.
z | Hydrocephalus | water on the brain; congenital hydrocephalus; dome head; internal hydrocephalus; domed head | Fluid takes the place of brain tissue in some dummy calves.
z | Congenital brain defect | congenital defect; birth defect; inherited neurologic disease; genetic disease; anencephaly; meningocele; meningoencephalocele; encephalocele; genetic; congenital malformation; dummy calf; microencephaly; lissencephaly; cranium bifidum; genetic defect; congenital disease; cyclopia; neuropathic hydrocephalus; congenital neurologic disease; micrencephaly; dandy walker; dandy-walker malformation | Viruses, plants and genes can all disturb the forming brain.
z | Cerebellar abiotrophy | abiotrophy; cerebellar cortical degeneration; cerebellar degeneration; cerebellar atrophy; congenital ataxia; cerebellar cortical atrophy | Calves start out normal and lose coordination as cells die early.
z | Neonatal asphyxia | hypoxia; birth asphyxia; hypoxic-ischemic encephalopathy; anoxia; neonatal encephalopathy; perinatal asphyxia; hypoxic brain injury; weak calf syndrome; neonatal maladjustment; HIE; lack of oxygen; oxygen deprivation; cerebral hypoxia; difficult birth; low blood oxygen | A long, hard birth starves the calf's brain of oxygen.
z | Clostridial enterotoxemia | enterotoxemia; clostridium perfringens type D; epsilon toxin; overeating disease; focal symmetrical encephalomalacia; clostridium perfringens; pulpy kidney; FSE | More famous in lambs, but its toxin can reach a calf's brain too.
z | Ruminal acidosis | grain overload; D-lactic acidosis; acidosis; metabolic acidosis; lactic acidosis; carbohydrate engorgement; rumen acidosis; D-lactate; drunken calf syndrome; d-lactic acid; ruminal drinking; subacute ruminal acidosis | D-lactate makes affected calves look drunk.
z | Heat stroke | heat stress; hyperthermia; heatstroke; heat exhaustion | Panting gives way to staggering when the brain overheats.
z | Lightning or electric shock | electrocution; stray voltage; electric shock; electrical injury; lightning strike; lightning | Survivors may be left paralyzed or blind.
z | Hypokalemia | low potassium; hypokalemia syndrome; hypokalemic myopathy; potassium deficiency; limp neck; flaccid neck | A limp cow with her head on her flank may simply lack potassium.
z | Hypophosphatemia | phosphorus deficiency; low phosphorus; hypophosphataemia; low phosphate; creeper cow | Weak and down but bright, sometimes with milk fever.
z | Copper deficiency | enzootic ataxia; swayback; hypocuprosis; low copper; molybdenosis | Chiefly a lamb problem, but copper is also vital for a calf's nerves.
z | Tick paralysis | ticks; dermacentor andersoni; ixodes holocyclus; tick; tick toxicosis; tick toxin | A feeding tick can paralyze a calf, which may recover once it is removed.
z | Salmonellosis | salmonella; salmonella dublin | Bloodstream spread in young calves can end in meningitis.
z | Ergotism | ergot; claviceps purpurea; ergot toxicosis; ergot alkaloids; claviceps; nervous ergotism; fescue toxicosis | A fungus on grain and grass makes alkaloids that constrict vessels and act on nerves.
z | Ionophore toxicosis | monensin toxicosis; monensin; lasalocid; ionophores; rumensin; ionophore; salinomycin; maduramicin | Mostly a muscle poison, yet weakness and staggering can look like nerve trouble.
z | White muscle disease | vitamin E deficiency; selenium deficiency; nutritional myodegeneration; vitamin E selenium deficiency; nutritional muscular dystrophy; myopathy; nutritional myopathy | A stiff, weak calf may have a muscle problem that mimics spinal disease.
z | Snakebite | envenomation; snake venom; mojave rattlesnake; snake bite; venomous snake; rattlesnake bite; coral snake; elapid bite | Some venoms paralyze rather than swell the bitten area.
z | Cerebellar hypoplasia | congenital cerebellar hypoplasia; cerebellar aplasia; cerebellar disease | The wide-based, swaying calf often traces back to BVD virus in the womb.
z | Vestibular disease | peripheral vestibular disease; head tilt; central vestibular disease | The balance system fails, so the head tilts and the calf leans or falls.
z | Facial nerve paralysis | facial paralysis; facial nerve injury; facial nerve | A droopy ear and lip can come from ear disease or a tight halter.
z | Sinusitis | frontal sinusitis; dehorning infection; sinus infection | Infection in the horn sinus can spread through bone to the brain.
z | Peroneal nerve paralysis | peroneal paralysis; peroneal nerve injury; peroneal; fibular nerve paralysis; peroneal nerve; tibial nerve paralysis; tibial paralysis | The fetlock knuckles over after pressure on the outside of the stifle.
z | Radial nerve paralysis | radial paralysis; radial nerve injury; radial nerve | A dropped elbow may follow a long spell lying on a hard surgical table.
z | Femoral nerve paralysis | femoral paralysis; femoral nerve injury; femoral nerve; femoral neuropathy | Big calves pulled with their hips locked may be unable to fix the stifle.
z | Tail or sacral injury | tail paralysis; crushed tail head; crushed tail; cauda equina syndrome; tail head injury; sacral fracture; tail injury; cauda equina; tailhead injury | Heavy mounting by herdmates can crush nerves at the tail head.
z | Hydranencephaly | hydrancephaly; porencephaly | Virus infection before birth can leave fluid where the cerebrum should be.
z | Bovine herpesvirus 1 | IBR; infectious bovine rhinotracheitis; BHV-1; BoHV-1; IBRV; IBR encephalitis | The red nose virus causes encephalitis in occasional young calves.
z | Nerve sheath tumor | schwannoma; neurofibroma; neurofibromatosis; peripheral nerve sheath tumor | Found in older cattle, often around the brachial plexus or the heart.
z | Hemlock water dropwort toxicosis | oenanthe; oenanthe crocata; water dropwort; hemlock water dropwort; dead man's fingers | Ditch digging in Britain exposes its roots, which cause seizures.
z | Rayless goldenrod toxicosis | rayless goldenrod; jimmyweed; isocoma | A southwestern US plant with the same type of toxin as white snakeroot.
z | Nitrate toxicosis | nitrate; nitrates; nitrite toxicosis; nitrite; nitrate-nitrite toxicosis | Blood turns chocolate brown and cannot carry oxygen to the brain.
z | Cyanide toxicosis | prussic acid; cyanide; hydrocyanic acid; prussic acid toxicosis; HCN | Wilted or frosted sorghum can kill within minutes, with tremors first.
z | Sorghum toxicosis | sorghum; sudangrass; sudan grass; sorghum cystitis ataxia; cystitis-ataxia syndrome; sudan grass cystitis ataxia; johnsongrass; johnson grass | Long grazing damages the spinal cord, a problem better known in horses.
z | Septicemia | sepsis; bacteremia; toxemia; endotoxemia; septicaemia; neonatal septicemia; calf septicemia; blood poisoning; pasteurella; pasteurella multocida; mannheimia; toxic metritis | Bloodstream infection can seed the brain or simply dull it.
z | Toxic mastitis | coliform mastitis; mastitis | Toxins from a badly infected udder can leave a cow down and dull.
z | Babesiosis | cerebral babesiosis; babesia bovis; babesia; tick fever; redwater; bovine babesiosis | Parasitized red cells can block the small vessels of the brain.
z | Heartwater | ehrlichia ruminantium; cowdriosis | Ticks carry this African disease, whose signs include high stepping and convulsions.
z | Mycotoxicosis | mycotoxins; mycotoxin; mold toxins; moldy feed; mold; moldy corn; mouldy corn; aflatoxicosis; aflatoxin; tremorgenic mycotoxins; tremorgens; penitrem A; roquefortine | Several molds make toxins that cause trembling and staggering.
z | Water intoxication | water toxicosis; hyponatremia; low sodium | Thirsty calves that suddenly drink too much can swell the brain.
z | Strychnine toxicosis | strychnine | Touch or noise can trigger rigid spasms after this pest poison is eaten.
z | Xylazine | xylazine overdose; sedation; rompun; intracarotid xylazine; sedative | Cattle are far more sensitive to this sedative than horses are.
z | Lidocaine toxicosis | lidocaine; local anesthetic; epidural; epidural anesthesia; local anesthetic toxicosis | Epidurals can weaken the hind legs, and an overdose causes seizures.
z | West Nile virus | west nile; WNV; west nile encephalitis | Cattle are often exposed but very seldom become ill.
z | Cerebral edema | brain edema; brain swelling; increased intracranial pressure; cerebral oedema | Swelling inside a rigid skull is the shared end point of many brain insults.
z | Arsenic toxicosis | arsenic; arsanilic acid; roxarsone; organoarsenic; organic arsenic; phenylarsonic | Old dips and pesticides linger on farms, and some organic forms damage nerves.
z | Mercury toxicosis | mercury; organic mercury; methylmercury; organomercury | Treated seed grain has poisoned both cattle and people.
z | Schmallenberg virus | schmallenberg; schmallenberg disease; SBV | Midges spread it in Europe, and infected fetuses are born deformed.
z | Akabane disease | akabane virus; akabane; congenital arthrogryposis-hydranencephaly; aino virus; aino; simbu virus; orthobunyavirus; bunyavirus | This midge-borne virus leaves calves with bent limbs and damaged brains.
z | Bluetongue | bluetongue virus; BTV; blue tongue | Some strains cross the placenta and destroy the fetal brain.
o | Bovine bonkers | ammoniated feed toxicosis; 4-methylimidazole; ammoniated hay; ammoniated forage; bovine hysteria; ammoniated forage toxicosis; crazy calf syndrome; ammoniated molasses; molasses toxicity; molasses toxicosis; 4-MI | Cattle on overheated ammoniated forage gallop wildly into fences.
o | Aspergillosis | aspergillus | This mold can spread to the brain from a damaged stomach or placenta.
o | Toxoplasmosis | toxoplasma; toxoplasma gondii; protozoal encephalitis; protozoal encephalomyelitis | Most cattle infections stay silent, so brain disease is exceptional.
o | Coenurosis | gid; coenurus cerebralis; taenia multiceps; sturdy; coenurus; tapeworm cyst; coenuriasis | A dog tapeworm cyst grows in the brain and may cause circling.
o | Warble fly larvae | hypoderma bovis; cattle grubs; warbles; hypoderma; grubs; ox warble; heel flies; cattle grub; heel fly; hypodermosis | Grubs killed at the wrong time swell inside the spinal canal.
o | Arboviral encephalitis | arbovirus | Insects and ticks spread this group of viruses.
o | Bovine astrovirus encephalitis | astrovirus; bovine astrovirus; neurotropic astrovirus; BoAstV; astroviral encephalitis | Gene sequencing uncovered this cause of long-unexplained encephalitis.
o | Sporadic bovine encephalomyelitis | buss disease; chlamydia pecorum; SBE; chlamydia; chlamydiosis; chlamydial encephalomyelitis; chlamydophila pecorum; chlamydophila | A chlamydial disease of young cattle that few vets have seen.
o | Tuberculosis | bovine tuberculosis; mycobacterium bovis; TB; tuberculoma; CNS tuberculosis; tuberculous meningitis | An old lung infection can occasionally spread to the brain coverings.
o | Citrullinemia | bovine citrullinemia; urea cycle disorder; argininosuccinate synthetase deficiency | Holstein calves look healthy at birth, then die within days as ammonia builds up.
o | Lysosomal storage disease | alpha-mannosidosis; mannosidosis; beta-mannosidosis; GM1 gangliosidosis; gangliosidosis; neuronal ceroid lipofuscinosis; batten disease; ceroid lipofuscinosis; mucopolysaccharidosis; storage disease; NCL; mucopolysaccharidosis IIIB; sphingomyelinosis; lipofuscinosis; sanfilippo syndrome; GM1 | Waste builds up in nerve cells, classically in Angus and Salers calves.
o | Weaver syndrome | bovine progressive degenerative myeloencephalopathy; BPDME; weaver; brown swiss weaver; progressive degenerative myeloencephalopathy; brown swiss myeloencephalopathy | Young Brown Swiss cattle begin to sway as they walk, usually after five months of age.
o | Spinal muscular atrophy | SMA; motor neuron disease; lower motor neuron disease; motor neuropathy; bovine spinal muscular atrophy; spinal muscle atrophy; bovine neuronopathy | Brown Swiss calves lose motor nerve cells and grow weak within weeks of birth.
o | Inherited myoclonus | congenital myoclonus; hyperekplexia; startle disease; hereditary neuraxial edema; hereditary hyperekplexia; startle syndrome; polled hereford myoclonus; congenital tremor; doddler calves; doddler; inherited congenital myoclonus; neuraxial edema; doddler calf | A touch or sound sets Polled Hereford calves into rigid spasms.
o | Simmental encephalomyelopathy | multifocal symmetrical encephalomyelopathy; limousin encephalomyelopathy; multifocal symmetrical necrotizing encephalomyelopathy; subacute necrotizing encephalopathy; angus encephalomyelopathy; bilateral symmetrical necrotizing encephalopathy; necrotizing encephalopathy; encephalomyelopathy; symmetrical multifocal encephalopathy | Holes form in the brain of affected Simmental and Limousin calves.
o | Progressive ataxia of Charolais | charolais ataxia; charolais progressive ataxia; progressive ataxia; leukodystrophy; oligodendroglial dysplasia; leukoencephalopathy; bovine progressive ataxia; charolais leukodystrophy | Young Charolais slowly become wobbly, and heifers may dribble urine in spurts.
o | Spastic paresis | elso heel; spastic paralysis; contraction of achilles tendon; bovine spastic paresis; straight hock | One hind leg stretches out behind and swings like a pendulum.
o | Spastic syndrome | crampy; periodic spasticity; barn cramps; crampiness; stretches; crampy spastic syndrome; bovine spastic syndrome; inherited periodic spasticity; standings disease | Adult bulls and cows have cramps of both hind legs as they get up.
o | Peripheral neuropathy | axonopathy; polyneuropathy; demyelinating neuropathy; neuropathy; polyradiculoneuritis; degenerative axonopathy; tyrolean grey axonopathy; bovine degenerative axonopathy; neuroaxonal dystrophy; neuronal degeneration; neurodegenerative disease | Tyrolean Grey calves with an inherited form wobble within weeks of birth.
o | Epilepsy | idiopathic epilepsy; seizure disorder; seizures; inherited epilepsy; hereford epilepsy; juvenile epilepsy; idiopathic epilepsy of herefords; convulsions; reflex epilepsy | True inherited epilepsy is known in a few lines, including some Herefords.
o | Spinal cord or vertebral malformation | spina bifida; occipitoatlantoaxial malformation; complex vertebral malformation; atlanto-occipital fusion; arnold-chiari malformation; hemivertebra; CVM; chiari malformation; atlantoaxial instability; OAAM; scoliosis; diplomyelia; syringomyelia; kinky-back; hemivertebrae; perosomus elumbis; tail head defect; spinal dysraphism; tethered cord; vertebral malformation; segmental spinal cord aplasia; congenital spinal stenosis; atlantoaxial malformation; atlantoaxial subluxation; spinal cord malformation; spinal malformation; myelodysplasia; kyphosis; vertebral stenosis; congenital vertebral malformation; arthrogryposis; arnold chiari; chiari | Bones or cord that form wrongly can leave a calf unable to rise.
o | Spondylosis | vertebral exostosis; intervertebral disc disease; ankylosing spondylitis; disc protrusion; vertebral arthritis; spinal arthritis; ankylosing spondylosis; spondylosis deformans; back arthritis; disc disease; herniated disc; slipped disc | Older bulls at stud can grind to a halt with fused backs.
o | Peripheral nerve injury | nerve damage; injection injury; nerve injury; sciatic injection injury; intramuscular injection; hip lock; sacroiliac luxation; pudendal nerve injury | Hip lock, tight ropes and badly placed injections all bruise nerves.
o | Ivermectin toxicosis | ivermectin; avermectin toxicosis; abamectin; moxidectin toxicosis; moxidectin; macrocyclic lactones; doramectin; avermectin; eprinomectin | Overdose in small or sensitive calves causes drooling and stupor.
o | Drug or anesthetic toxicosis | ethanol; alcohol; anesthesia; procaine penicillin reaction; barbiturate; intracarotid injection; air embolism; procaine reaction | Treatments themselves can dull, paralyze or excite cattle.
o | Organochlorine toxicosis | organochlorines; chlorinated hydrocarbons; DDT; lindane; toxaphene; organochlorine insecticides; aldrin; dieldrin; endosulfan | Old farm chemicals in a forgotten shed still cause seizures.
o | Selenium toxicosis | blind staggers; selenosis; selenium; alkali disease; excess selenium | The old name blind staggers may really describe several different problems.
o | Solanum toxicosis | crazy cow syndrome; solanum dimidiatum; potato weed; solanum bonariense; solanum fastigiatum; solanum; solanum kwebense; maldronksiekte; potatoweed; robust horsenettle; western horsenettle | Eating these weeds for months destroys the balancing cells of the cerebellum.
o | Cycad toxicosis | cycad; zamia palm; zamia staggers; zamia; cycads; sago palm; macrozamia; coontie; cycad palm | Australian cattle that eat these ancient palms lose hind-end control for good.
o | Sleepygrass toxicosis | sleepy grass; sleepygrass; drunken horse grass; achnatherum | Grazing animals in the US Southwest can doze for days after eating it.
o | Stroke | cerebral hemorrhage; vascular accident; CNS hemorrhage; brain hemorrhage; fibrocartilaginous embolism; thromboembolism; cerebrovascular accident; intracranial hemorrhage; spinal hemorrhage; brain bleed; embolism; FCE; ischemic myelopathy; cerebral infarct; infarct; ischemia; hemorrhage; bleeding; blood clot; thromboembolic disease | Rarely proved in cattle, but a clot or bleed can strike without warning.
o | Kidney failure | uremic encephalopathy; uremia; renal encephalopathy; renal failure; kidney disease; ruptured bladder; urolithiasis | Wastes the kidneys should clear can dull the brain.
o | Shock | hypoxemia; respiratory failure; anoxemia; hypovolemic shock; circulatory failure | A failing circulation can make a cow stagger even when her brain began healthy.
o | Chuzan disease | chuzan virus; kasba virus | A midge-borne virus in Japan linked to calves with malformed brains.
o | Eastern equine encephalitis | EEE; eastern equine encephalitis virus; EEEV | Mosquitoes usually pass it to horses, but cattle cases are on record.
o | Louping ill | louping-ill; louping ill virus; tick-borne encephalitis | Ticks on British upland pasture spread a virus better known in sheep.
o | Japanese encephalitis | japanese encephalitis virus; JEV | Clinical disease in cattle is rare even where the virus is common.
o | Cache Valley virus | cache valley fever; cache valley | Known for deformed lambs in North America, and only rarely tied to calves.
o | Bovine ephemeral fever | three-day sickness; ephemeral fever; BEF | Most cattle recover in days, but a few stay paralyzed.
o | Borna disease | bornavirus; borna disease virus | Mostly a disease of horses and sheep in central Europe.
o | Paramyxovirus encephalitis | paramyxovirus; bovine paramyxovirus | Isolated from a few cattle with brain inflammation.
o | Leptospirosis | leptospira; lepto | Abortion is the usual sign, though meningitis is occasionally reported.
o | Anthrax | bacillus anthracis | Tremors and collapse may be seen shortly before sudden death.
o | Glycogen storage disease | bovine generalized glycogenosis; pompe disease; generalized glycogenosis; glycogenosis; glycogenosis type II | Shorthorn and Brahman calves with the inherited form weaken and may tremble.
o | Inborn error of metabolism | inherited metabolic disease; metabolic defect; metabolic disorder | A gap in one enzyme lets harmful compounds build up in the brain.
o | Spinal dysmyelination | bovine spinal dysmyelination; SDM | Newborn calves with Brown Swiss ancestry lie with their legs stretched out.
o | Shaker calf syndrome | shaker calf; shaker calves; calf shaker | Newborn horned Herefords tremble when they try to stand.
o | Progressive myelopathy | murray grey progressive myelopathy | An inherited spinal cord disease described in Murray Grey cattle.
o | Congenital muscular dystonia | belgian blue muscular dystonia; dystonia; myotonia; pseudomyotonia; congenital pseudomyotonia | Belgian Blue and Chianina calves have inherited forms with stiff, locked muscles.
o | Familial convulsions and ataxia | angus familial convulsions and ataxia; familial convulsions; familial ataxia and convulsions; familial ataxia | Young Angus calves convulse, and survivors may later walk stiffly.
o | Narcolepsy | cataplexy | Sudden collapse into sleep has been described in a few cattle.
o | Suprascapular nerve paralysis | suprascapular nerve injury; suprascapular paralysis; suprascapular; sweeney; suprascapular nerve | A blow to the front of the shoulder wastes the muscles over the blade.
o | Brachial plexus injury | brachial plexus avulsion; brachial plexus | Forcing the front leg away from the chest tears the nerve roots.
o | Levamisole toxicosis | levamisole | This dewormer acts on nerve receptors, so an overdose looks like nicotine poisoning.
o | Piperazine toxicosis | piperazine | An old dewormer that can cause wobbliness when overdosed.
o | Closantel toxicosis | closantel; rafoxanide; halogenated salicylanilides | Overdose of these fluke drugs damages the optic nerves and blinds.
o | Propylene glycol toxicosis | propylene glycol; ketosis drench | Too much of a common ketosis drench makes a cow drunk and wobbly.
o | Metronidazole toxicosis | metronidazole | The drug is banned in US food animals, and overdose affects the cerebellum.
o | Ethylene glycol toxicosis | ethylene glycol; antifreeze | Drained radiators leave a sweet puddle that first makes cattle stagger.
o | Caffeine or theobromine | caffeine; theobromine; chocolate; cocoa; cocoa shells; chocolate toxicosis; cocoa bean meal | Cocoa waste fed as a byproduct can overexcite cattle.
o | Metaldehyde toxicosis | metaldehyde; snail bait; slug bait; slug pellets | Spilled slug pellets cause tremors, seizures and high body heat.
o | Pyrethroid toxicosis | pyrethroids; pyrethrins; permethrin | Overuse of these insecticides can cause trembling and overexcitement.
o | Rodenticide | bromethalin; zinc phosphide; fluoroacetate; 1080; sodium fluoroacetate; rat poison; rat bait | Several rat and pest baits attack nerves or their energy supply.
o | Petroleum toxicosis | crude oil; petroleum; hydrocarbon toxicosis; diesel; oil | Cattle near oil wells drink spills and may stagger, tremble or go down.
o | Carbon monoxide toxicosis | carbon monoxide; CO toxicosis | A bad barn heater starves the brain of oxygen.
o | Diplodiosis | diplodia; stenocarpella maydis; diplodia maydis | Cattle grazing moldy corn stubble in southern Africa walk with a drunken gait.
o | Aspergillus clavatus toxicosis | aspergillus clavatus; sprouted grain; malt culms | Moldy sprouted grain and malt byproducts have caused tremors and paralysis in herds.
o | Fungal infection | fungal encephalitis; mycotic encephalitis; mucormycosis; mycotic meningoencephalitis; fungal meningitis; mortierella; zygomycosis; fungal; fungus | Fungi can reach the brain from a damaged stomach or placenta.
o | Cryptococcosis | cryptococcus; cryptococcal meningitis | A yeast better known in cats, with a few brain cases in cattle.
o | Sarcocystosis | sarcocystis; sarcocystis cruzi | Common in cattle muscle and rarely a cause of brain or cord inflammation.
o | Trypanosomiasis | trypanosoma; nagana; surra; trypanosomosis; sleeping sickness; trypanosoma evansi | Some trypanosomes invade the brain of cattle in Africa, Asia and South America.
o | Naegleria infection | naegleria; naegleria fowleri; amoebic meningoencephalitis; amebic meningoencephalitis; primary amebic meningoencephalitis; brain-eating amoeba | Warm surface water carries this amoeba into the nose and then the brain.
o | Theileriosis | cerebral theileriosis; theileria; turning sickness; east coast fever; theileria parva; theileria taurotragi | Turning sickness gets its name from cattle that circle with blocked brain vessels.
o | Anaplasmosis | anaplasma; anaplasma marginale | Severe anemia starves the brain and can make adult cattle aggressive.
o | Hydatid disease | hydatid cyst; echinococcosis; cysticercosis; echinococcus | Tapeworm cysts prefer liver and lung, so a brain site is unusual.
o | Aberrant worm migration | cerebrospinal nematodiasis; setaria; setaria digitata; parelaphostrongylus tenuis; parelaphostrongylus; parasite migration; meningeal worm; verminous myelitis; aberrant parasite migration; elaeophora; nematode; nematodes; brain worm | Worm larvae that wander off course damage the brain or cord.
o | Mesquite toxicosis | mesquite; prosopis; prosopis juliflora; mesquite beans; mesquite pod; mesquite pods; prosopis toxicosis | A pod-heavy diet damages jaw nerves, so cattle lose weight and drool.
o | Sida toxicosis | sida carpinifolia; sida | This South American weed contains swainsonine, like locoweed.
o | Ipomoea toxicosis | ipomoea carnea; ipomoea; morning glory; turbina cordata; swainsonine-containing plants | Some morning glories cause a storage disease like locoism.
o | Brassica toxicosis | brassica; turnips; kale; rape; rape blindness; brassicas; turnip | Heavy grazing of these crops has been tied to sudden blindness.
o | Marshmallow weed staggers | malva; marshmallow weed; marshmallow; mallow; malva parviflora | Driving affected stock brings on tremors in dry parts of the world.
o | Male fern toxicosis | male fern; dryopteris; dryopteris filix-mas | Eating this fern can blind cattle, sometimes for good.
o | Stypandra toxicosis | stypandra; blind grass; blindgrass | Australian blind grass is named for what it does to grazing stock.
o | Oxalate toxicosis | halogeton; greasewood; soluble oxalates; oxalates | Oxalates bind blood calcium, which brings on tremors and weakness.
o | Aortic thrombosis | aortoiliac thrombosis; saddle thrombus; aortic thromboembolism | A clot at the end of the aorta suddenly paralyzes the hind legs.
o | Anemia | low blood count; blood loss | Too few red cells can leave cattle weak, wobbly and irritable.
o | Hypothermia | cold stress; low body temperature | A chilled newborn calf grows dull and loses its suckle reflex.
o | Heart failure | congestive heart failure; cardiac failure | Poor blood flow to the brain can end in fainting or staggering.
o | Scorpion or bee sting | scorpion sting; bee sting; bee; scorpion | Venom from insects or scorpions can cause tremors and collapse.
o | Wesselsbron disease | wesselsbron; wesselsbron virus | An African mosquito-borne virus that can malform the brains of unborn calves.
o | Epizootic hemorrhagic disease | EHD; EHDV | A deer virus close to bluetongue, blamed for some deformed calves.
o | Heavy metal toxicosis | heavy metals; heavy metal; manganese; thallium; aluminum; boron; boron toxicosis | A broad label, though lead is by far the usual culprit in cattle.
o | Tick-borne disease | tickborne disease | Several infections carried by ticks can reach the brain.
o | Caltrop staggers | tribulus; caltrop; puncture vine; tribulus terrestris | Known mostly in Australian sheep, it wears down control of the hind legs.
o | Grass tree toxicosis | xanthorrhoea; grass tree; wamps | Australian cattle lurch sideways after eating the flower spikes.
o | Broomweed toxicosis | broomweed; snakeweed; gutierrezia | A dry-country weed of the US Southwest that leaves cattle weak and dull.
o | Amitraz toxicosis | amitraz | This tick dip can leave animals drowsy and unsteady.
q | Maple syrup urine disease | MSUD; branched-chain ketoaciduria; branched chain alpha-ketoacid dehydrogenase deficiency; branched-chain ketoacid decarboxylase deficiency; maple syrup disease; maple syrup urine; BCKDH deficiency; branched chain ketoacid dehydrogenase deficiency | Some Hereford calves are born without a working enzyme for certain amino acids. They turn dull, go down within two to four days and arch their backs.
x | Equine protozoal myeloencephalitis | EPM; wobbler syndrome; sarcocystis neurona; equine herpesvirus; EHV-1; wobblers; equine degenerative myeloencephalopathy; shivers; stringhalt; equine herpesvirus myeloencephalopathy; equine motor neuron disease; EHM; equine infectious anemia; leukoencephalomalacia; fumonisin; yellow star thistle | That is a problem of horses, not cattle.
x | Scrapie | chronic wasting disease; CWD; visna; CAE; caprine arthritis encephalitis; maedi-visna; ovine progressive pneumonia; canine distemper; distemper; feline spongiform encephalopathy; hairy shaker disease; teschen disease; hairy shaker lambs | That affects sheep, goats, deer or other species rather than cattle.
x | Creutzfeldt-Jakob disease | variant Creutzfeldt-Jakob disease; vCJD; CJD; kuru; multiple sclerosis; parkinson's disease; alzheimer's; ALS | That is a human brain disease, even though the variant form is linked to BSE.
x | Johne's disease | foot rot; hardware disease; displaced abomasum; paratuberculosis; bovine respiratory disease; digital dermatitis; laminitis; lumpy jaw; LDA; lameness; footrot; blackleg | That makes cattle sick or lame without affecting the nervous system.
`),
  prompt("heart-part", "A part of the heart", "Any chamber, valve, wall layer, groove, node, vessel or cell of the heart itself, in any vertebrate, plus the sac around it and the great vessels where they join it. Fetal and nonmammal structures count.", `
h | Left ventricle | LV; ventriculus sinister; left ventricular cavity | The thick-walled pump that echo reports measure most carefully.
h | Ventricle | ventricles; heart ventricle; ventriculus; ventricular wall; lower chamber | One of the first heart words taught, even before left and right.
h | Atrium | atria; heart atrium; upper chamber; atrial wall | The other everyday chamber name, easy to say and easy to spell.
h | Mitral valve | left atrioventricular valve; bicuspid valve; left AV valve; mitral; valva atrioventricularis sinistra; MV | Small-breed dogs have made this the most talked-about valve.
h | Aorta | ascending aorta; aortic arch; aortic root; arch of the aorta; aortic bulb; bulb of the aorta; root of the aorta; left aortic arch; right aortic arch | The great artery that leaves the left ventricle comes to mind at once.
p | Purkinje fibers | purkinje; purkinje cells; purkinje network; purkinje system; subendocardial branches; purkinje fibres; subendocardial plexus | Quick conductors in the ventricle walls, named after a Czech scientist.
m | Right ventricle | RV; ventriculus dexter; right ventricular cavity | Pumps to the lungs, so its wall is much thinner than the left.
m | Left atrium | LA; atrium sinistrum | Its size on echo tells vets how serious mitral disease has become.
m | Right atrium | RA; atrium dextrum | Receives the venous blood and is a favorite spot for hemangiosarcoma.
m | Tricuspid valve | right atrioventricular valve; right AV valve; tricuspid; valva atrioventricularis dextra; TV | Its name says three flaps, but many dogs seem to have two.
m | Aortic valve | aortic semilunar valve; valva aortae | Endocarditis in large dogs and cattle often raises interest in this one.
m | Pulmonic valve | pulmonary valve; pulmonary semilunar valve; valva trunci pulmonalis; pulmonic | The valve vets open with a balloon in stenotic puppies.
m | Heart valve | valve; valves; cardiac valve; cardiac valves | Four one-way doors that make the normal heart sounds as they shut.
m | Pericardium | pericardial sac; heart sac; parietal pericardium; fibrous pericardium; serous pericardium; pericardial membrane; sternopericardial ligament; phrenicopericardial ligament | The sac that fills with fluid when a tumor bleeds or a wire pokes in.
m | Myocardium | heart muscle; cardiac muscle; muscle; ventricular myocardium; muscular wall; muscle layer; compact myocardium; spongy myocardium | The working muscle, and the middle layer of the wall.
m | Endocardium | inner lining; heart lining; mural endocardium; endocardial lining | A smooth inner lining that also covers the valves.
m | Epicardium | visceral pericardium; outer layer; visceral layer of the serous pericardium | The outer skin of the heart, fused with the inside layer of the sac.
m | Chordae tendineae | heart strings; heartstrings; chordae; tendinous cords; chorda tendinea; chordae tendinae; tendinous chords | The heartstrings that can snap in older dogs with valve disease.
m | Papillary muscle | papillary muscles; musculi papillares; anterior papillary muscle; posterior papillary muscle; subauricular papillary muscle; subatrial papillary muscle; septal papillary muscle | Finger-like muscles that tighten the cords as the ventricle squeezes.
m | Septum | interventricular septum; ventricular septum; IVS; membranous septum; muscular septum; heart septum; cardiac septum; paraconal septum; septal wall; interventricular wall; atrioventricular septum; AV septum; interventricular | The dividing wall, and the usual site of a hole between ventricles.
m | Sinoatrial node | SA node; sinus node; pacemaker; sinuatrial node; SAN; natural pacemaker; keith-flack node; nodus sinuatrialis; sinoauricular node | The natural pacemaker, tucked into the wall near the cranial vena cava.
m | Atrioventricular node | AV node; AVN; node of tawara; aschoff-tawara node; nodus atrioventricularis; tawara node | It delays each beat so the ventricles have time to fill.
m | Bundle of His | his bundle; atrioventricular bundle; AV bundle; common bundle; bundle of hiss; his-purkinje system; penetrating bundle | The only normal electrical bridge from atria to ventricles.
m | Coronary artery | coronary arteries; coronaries; left coronary artery; right coronary artery; coronary vessels; left main coronary artery; coronary | They feed the heart muscle and rarely clog in dogs and cats.
m | Vena cava | cranial vena cava; caudal vena cava; venae cavae; superior vena cava; inferior vena cava; cranial and caudal vena cava; precava; postcava; anterior vena cava; posterior vena cava; CVC; SVC; IVC; cavoatrial junction | Two large veins empty the body's used blood into the right atrium.
m | Pulmonary artery | pulmonary trunk; main pulmonary artery; truncus pulmonalis; MPA; pulmonary arteries | It carries dark blood, and heartworms like to live there.
m | Pulmonary vein | pulmonary veins; venae pulmonales; pulmonary vein ostia | Several of them bring oxygen-rich blood into the left atrium.
z | Atrioventricular valve | AV valves; AV valve; atrioventricular valves; inlet valves; cuspid valve | The family name shared by the mitral and tricuspid valves.
z | Semilunar valve | semilunar valves; half-moon valve; outlet valve; arterial valve; semilunar | The outlet valves are named for flaps shaped like half moons.
z | Valve leaflet | leaflet; cusp; cusps; leaflets; septal leaflet; anterior leaflet; parietal cusp; septal cusp; valve cusp; anterior mitral valve leaflet; posterior leaflet; semilunar cusp; cuspis; parietal leaflet; right coronary cusp; left coronary cusp; noncoronary cusp | The thin moving flaps thicken like cauliflower in old small dogs.
z | Auricle | atrial appendage; left auricle; right auricle; auricles; left atrial appendage; right atrial appendage; heart ear; right auricular appendage; left auricular appendage; atrial appendages; auricular appendage; LAA | An ear-shaped pouch where clots form in cats with heart disease.
z | Interatrial septum | atrial septum; septum interatriale; IAS; interatrial wall | A thin wall between the atria, sometimes with a hole left from fetal life.
z | Apex | apex of the heart; heart apex; cardiac apex; apex cordis; apical region; tip of the heart; point of the heart; cardiac tip; vortex cordis; vortex of the heart; heart vortex | The pointed end is where many mitral murmurs are loudest.
z | Base | heart base; base of the heart; cardiac base; basis cordis | The broad end where the great vessels attach, and where chemodectomas grow.
z | Moderator band | septomarginal trabecula; trabecula septomarginalis; moderator; septomarginal band; septomarginal trabeculae; moderator bands; septomoderator band; trabeculae septomarginales | A muscle bridge across the right ventricle that is easy to see in hoofed animals.
z | Bundle branches | right bundle branch; left bundle branch; bundle branch; right bundle; left bundle; RBB; LBB; crura; crus; tawara branches | A block in one makes a wide QRS complex on the ECG.
z | Fossa ovalis | oval fossa; limbus fossae ovalis; annulus ovalis | A shallow dent that marks where the fetal opening closed.
z | Foramen ovale | oval foramen; patent foramen ovale; PFO; interatrial foramen | A flap-covered shortcut that lets fetal blood skip the lungs.
z | Coronary sinus | sinus coronarius; ostium of the coronary sinus | The heart's own drainage opens into the right atrium here.
z | Pectinate muscles | musculi pectinati; pectinate muscle; comb muscles; pectinate | Ridges like the teeth of a comb line the auricles.
z | Trabeculae carneae | trabeculae; columnae carneae; trabecula; fleshy ridges; trabecular muscle; trabecula carnea; meaty ridges | Rough muscular ridges line the inside of the ventricles.
z | Annulus | fibrous ring; mitral annulus; tricuspid annulus; aortic annulus; valve annulus; valve ring; annulus fibrosus; fibrous rings; anulus fibrosus; valve rings; mitral valve annulus; pulmonary annulus; anulus; tricuspid valve annulus | This ring stretches as the heart enlarges, so the flaps stop meeting.
z | Cardiac skeleton | fibrous skeleton; heart skeleton; fibrous trigone; trigone; trigonum fibrosum; central fibrous body; fibrous skeleton of the heart; right fibrous trigone; left fibrous trigone; skeleton of the heart; trigones | Tough tissue anchors the valves and insulates atria from ventricles.
z | Coronary groove | atrioventricular groove; coronary sulcus; AV groove; atrioventricular sulcus; sulcus coronarius | A fat-filled belt around the heart that marks the atria from the ventricles.
z | Interventricular groove | paraconal interventricular groove; subsinuosal interventricular groove; interventricular sulcus; paraconal groove; subsinuosal groove; anterior interventricular sulcus; longitudinal sulcus; longitudinal groove; left longitudinal groove; right longitudinal groove; paraconal sulcus; subsinuosal sulcus; posterior interventricular sulcus; anterior longitudinal sulcus; intermediate groove; interventricular sulci | Surface grooves show where the septum lies underneath.
z | Coronary artery branch | left anterior descending artery; circumflex artery; LAD; paraconal interventricular branch; circumflex branch; subsinuosal interventricular branch; left circumflex artery; paraconal interventricular artery; interventricular artery; paraconal artery; posterior descending artery; septal artery; anterior interventricular artery; subsinuosal artery; marginal artery; septal branch; ramus interventricularis paraconalis; diagonal branch; circumflex; paraconal interventricular; subsinuosal interventricular | Animals use the names paraconal and subsinuosal instead of the human terms.
z | Cardiac vein | great cardiac vein; coronary veins; middle cardiac vein; cardiac veins; small cardiac vein; coronary vein; heart vein; right cardiac veins; oblique vein of the left atrium; vein of marshall; marginal vein; vena cordis magna; oblique vein of marshall | They return the heart muscle's used blood, mostly by way of the coronary sinus.
z | Cardiomyocyte | cardiac muscle cell; myocyte; cardiac myocyte; heart muscle cell; muscle fiber; heart cell; myocytes; cardiomyocytes; cardiac cell | A branching muscle cell, usually with a single nucleus at its center.
z | Pacemaker cell | nodal cell; P cell; conducting cell; conduction cells; cardiac pacemaker cell; autorhythmic cell; nodal tissue; pacemaker cells | Fires without any nerve input, so a removed heart can keep beating.
z | Conduction system | cardiac conduction system; electrical system; conducting system; conduction pathway; conducting tissue; conduction tissue; internodal tracts; internodal pathways; internodal pathway; james fibers; wenckebach's bundle; thorel's pathway; internodal tract | The wiring as a whole, including the tracts across the atria.
z | Pericardial cavity | pericardial space | Holds only a slick of fluid in health.
z | Free wall | left ventricular free wall; right ventricular free wall; ventricular free wall; left ventricular posterior wall; LV free wall; LVFW; wall; heart wall; posterior wall; lateral wall; ventricle wall; RV free wall; atrial free wall | Echo reports measure it when they look for thick hearts in cats.
z | Outflow tract | left ventricular outflow tract; right ventricular outflow tract; LVOT; RVOT; conus arteriosus; infundibulum; aortic vestibule; pulmonary conus; vestibule; ventricular outflow tract; subaortic region; arterial cone; pulmonic conus; aortic conus | The exit lane, where a ridge causes subaortic stenosis in some big dogs.
z | Chamber | chambers; heart chamber; cavity; four chambers; cardiac chamber; lumen; heart chambers; cavities | Mammals and birds have four, while most reptiles have three.
z | Left or right side of the heart | right heart; left heart; left side; right side; right side of the heart; left side of the heart | Vets speak this way when they describe left- or right-sided failure.
z | False tendon | false tendons; pseudotendon; left ventricular false tendon; left ventricular band; LV false tendon | A thin strand across the left ventricle, often seen on cat echo exams.
z | Pericardial fluid | heart sac fluid | A little lubricates the beating heart, and a lot can crush it.
z | Groove | sulcus; cardiac groove; grooves; sulci; heart groove | Fat and coronary vessels fill the furrows on the outside of the heart.
z | Bachmann's bundle | bachmann bundle; interatrial bundle; interatrial tract | The fast lane that carries each beat from the right atrium to the left.
z | Azygos vein | left azygos vein; azygos; azygous vein; right azygos vein; hemiazygos vein; azygous | In cattle and pigs the left one drains into the heart's own coronary sinus.
o | Intercalated disc | intercalated disks; intercalated discs; intercalated disk | Dark steps under the microscope where one heart cell joins the next.
o | Sinus venosus | sinus venarum; sinus venarum cavarum; sinus of venae cavae | A separate first chamber in fish, folded into the right atrium in mammals.
o | Crista terminalis | terminal crest; sulcus terminalis; terminal groove; terminal sulcus | A ridge that divides the smooth from the rough part of the right atrium.
o | Supraventricular crest | crista supraventricularis | A muscular ridge turns blood toward the pulmonary valve.
o | Intervenous tubercle | tuberculum intervenosum; tubercle of lower; intervenous crest; torus intervenosus; intervenous ridge | It steers blood from the two great veins so the streams do not collide.
o | Sinus of Valsalva | aortic sinus; sinuses of valsalva; valsalva sinus; aortic sinuses; aortic valve sinus; sinus aortae | Pockets above the aortic flaps, and rupture there can kill stallions.
o | Nodule of Arantius | nodule of semilunar valve; corpora arantii; arantius nodule; nodules of arantius; nodulus semilunaris; corpus arantii; lunule; nodulus; lunula; valve nodule | A tiny knob in the middle of the flap edge helps seal the valve.
o | Thebesian veins | smallest cardiac veins; venae cordis minimae; thebesian vein; least cardiac veins; thebesian vessels | Pinhole vessels that drain straight into the chambers.
o | Eustachian valve | valve of the caudal vena cava; valve of the inferior vena cava; valve of inferior vena cava; caudal vena cava valve | A leftover flap by the caudal vena cava that looks odd on echo.
o | Triangle of Koch | koch's triangle; koch triangle | Electrophysiologists use it to find the AV node.
o | Commissure | valve commissure; commissures; commissural cusp; commissural leaflet; mitral commissure | The point where two flaps meet, and where stenotic valves fuse.
o | Ostium | orifice; atrioventricular orifice; valve opening; coronary ostium; aortic orifice; coronary ostia; atrioventricular ostium; atrioventricular canal; mitral orifice; pulmonary orifice; ostium venosum; valve orifice; atrioventricular opening; pulmonary ostium | A formal word for any opening between chambers or vessels.
o | Valve interior layers | spongiosa; fibrosa; ventricularis; atrialis; zona spongiosa; valve spongiosa; valvular endothelium | The spongy middle layer is what swells in old dogs' mitral valves.
o | Fascicle | left anterior fascicle; left posterior fascicle; hemibundle; left cranial fascicle; fascicles; left caudal fascicle; anterior fascicle; posterior fascicle; hemifascicle | A smaller split of the left bundle that can be blocked by itself.
o | Atrioventricular junction | AV junction; junctional tissue; crux; crux cordis; crux of the heart | The backup pacemaker region behind junctional escape beats.
o | Endocardial cushion | endocardial cushions | Embryonic tissue that helps form the valves and septa, so faults cause birth defects.
o | Ductus arteriosus | ligamentum arteriosum; ductus; arterial ligament; ductus botalli; duct of botallo; botallo's duct; ductal ampulla | Fetal bypass beside the heart base that makes a machinery murmur if it stays open.
o | Bulbus arteriosus | fish outflow chamber; bulbous arteriosus | An elastic chamber smooths the blood flow of bony fish.
o | Cavum venosum | cavum pulmonale; cavum arteriosum; cavum dorsale; cavum; cavum ventrale | One of the partly divided spaces in the ventricle of lizards, snakes and turtles.
o | Cardiac plexus | cardiac nerve; cardiac nerves; vagus nerve endings; ganglionated plexus; cardiac ganglia; cardiac ganglion; intrinsic cardiac nerves; epicardial fat pad; nerves; vagal branches; vagus nerve; ganglion | Nerve fibers here speed up or slow down the pacemaker.
o | Epicardial fat | fat; cardiac fat; coronary fat; coronary groove fat; pericardial fat; heart fat; subepicardial fat | It turns to jelly in starved animals, a clue at necropsy.
o | Endothelium | endothelial cell; endocardial endothelium | The slick inner cell layer keeps blood from clotting on the walls.
o | Cell membrane or granules | sarcolemma; ion channel; atrial granules; atrial natriuretic granules; cell membrane | Heart cells carry ion channels on their surface and hormone granules in the atria.
o | Lymphatic vessels of the heart | cardiac lymphatics; heart lymphatics; lymphatics; cardiac lymph vessels | Drainage channels hardly anyone mentions until they clog.
o | Septal band or crescent | septal band; parietal band; trabecula septalis; septomarginal trabeculation; infundibular septum; conal septum; outlet septum; parietal extension; septoparietal trabeculation | Fine-print landmarks that surgeons use inside the right ventricle.
o | Accessory conduction pathway | bundle of kent; kent bundle; mahaim fibers; mahaim fiber; accessory pathway; kent bundles | A stray electrical bridge present in some dogs with sudden racing hearts.
o | Inflow tract | right ventricular inflow tract; left ventricular inflow tract; ventricular inflow tract; RV inflow; LV inflow | The entry side of a ventricle, below its atrioventricular valve.
o | Heart surface or border | auricular surface; atrial surface; left surface; right surface; right border; left border; cranial border; caudal border; ventricular border; diaphragmatic surface; sternocostal surface | Animal anatomy names the left face for the auricles and the right for the atria.
o | Thebesian valve | valve of the coronary sinus; coronary sinus valve | A small fold guards the opening where the coronary sinus empties.
o | Chiari network | chiari's network; rete chiari | A lacy leftover of a fetal valve can float in the right atrium.
o | Tendon of Todaro | todaro tendon; todaro's tendon | A fibrous cord that forms one side of the triangle of Koch.
o | Cavotricuspid isthmus | isthmus; CTI | A strip of right atrium that atrial flutter often circles through.
o | Sinotubular junction | STJ; sinotubular ridge | The waist where the aortic sinuses end and the tube of the aorta begins.
o | Pericardial sinus | transverse sinus; oblique sinus; transverse pericardial sinus; oblique pericardial sinus; pericardial sinuses | A surgeon can slip a finger through one behind the great arteries.
o | Gap junction | gap junctions; connexin; nexus | Tiny channels let the electrical signal jump from cell to cell.
o | Desmosome | desmosomes; fascia adherens | Spot welds between muscle cells, and a weak point in some Boxers.
o | Truncus arteriosus | common arterial trunk; arterial trunk | One embryonic tube that must divide into the aorta and pulmonary artery.
o | Bulbus cordis | bulb of the heart | An embryonic segment that becomes part of the ventricular outflow.
o | Heart tube | primitive heart tube; bulboventricular loop; primitive ventricle; primitive atrium; cardiac jelly; embryonic heart; cardiac loop; endocardial tube | A simple beating tube folds on itself to build the chambers.
o | Septum primum | primary septum; primary atrial septum | The first partition to grow between the embryonic atria.
o | Septum secundum | secondary septum; secondary atrial septum | The second partition, whose gap becomes the foramen ovale.
o | Ostium primum | foramen primum; ostium secundum; foramen secundum | Temporary gaps in the first atrial partition keep fetal blood crossing over.
o | Aorticopulmonary septum | spiral septum; conotruncal ridges; aorticopulmonary ridge; aortopulmonary septum; conotruncus; conotruncal septum | A spiral wall that separates the aorta from the pulmonary artery before birth.
o | Sinoatrial valve | sinuatrial valve; sinoatrial valves | Fish have a pair of flaps where the first chamber meets the atrium.
o | Spiral valve | spiral fold | A twisting fold in the frog heart that helps steer two blood streams.
o | Foramen of Panizza | panizza's foramen; foramen panizzae; panizza | A small hole joins the two aortas of a crocodile just outside the ventricles.
o | Muscular ridge | horizontal septum; muscularleiste | A partial wall in the single ventricle of lizards, snakes and turtles.
o | Gubernaculum cordis | gubernaculum | A cord that ties the tip of the heart to the sac in many reptiles.
o | Fibroblast | cardiac fibroblast; fibroblasts; telocyte; valvular interstitial cell | These cells make the collagen that scars a damaged heart.
o | Capillary | coronary capillary; capillaries; coronary capillaries; myocardial capillary | Nearly every heart muscle cell has one alongside.
o | Connective tissue | cardiac interstitium; interstitium; collagen; elastic fibers; endomysium; extracellular matrix | The framework between muscle cells thickens as hearts scar.
o | Subendocardium | subendocardial layer | A thin layer under the lining, where the Purkinje network runs.
o | Mesothelium | mesothelial cell; mesothelial cells | Flat cells that coat the heart and line its sac.
o | Sarcomere | sarcomeres; myofibril; myofilaments; actin; myosin; titin; troponin; Z line; Z disc | The smallest unit that shortens when the heart beats.
o | T-tubule | transverse tubule; T tubules; diad; dyad | Inward folds of the cell membrane carry the signal deep inside.
o | Sarcoplasmic reticulum | ryanodine receptor; SR | The calcium store that opens to trigger each contraction.
o | Mitochondria | mitochondrion; cardiac mitochondria | Heart muscle is packed with them because it never rests.
o | Bulboventricular valve | conal valve; conus valves; conus arteriosus valve | Valves at the exit of a fish ventricle stop blood falling back.
q | Os cordis | heart bone; ossa cordis; cardiac bone; bone in the heart; cartilago cordis; ossa cordis dextrum; os cordis dextrum; os cordis sinistrum; heart cartilage; bone; cardiac cartilage; cardiac ossicle | Cattle have a real bone inside the heart. The larger of the two is usually about 4 to 5 cm long.
x | Carotid artery | jugular vein; femoral artery; pulmonary capillary; brachiocephalic trunk; subclavian artery; jugular; carotid; lung; portal vein; femoral vein; hepatic vein; ductus venosus; umbilical vein | That vessel or organ is outside the heart.
x | Heart murmur | s1; s2; gallop; systole; diastole; heartbeat; murmur; pulse; QRS; P wave; QRS complex; lub dub; T wave; heart rate; stroke volume; ejection fraction; heart sound | That is a sound, signal or event, not a part you could hold.
x | Pacemaker lead | stent; amplatz occluder; artificial valve; implanted pacemaker; artificial pacemaker; prosthetic valve; heartworm; pacemaker generator | Someone put that there, or it moved in uninvited.
x | Mediastinum | diaphragm; pleura; thymus; sternum; pleural cavity; esophagus; trachea; rib cage; thorax; phrenic nerve | It lies near the heart but is not part of it.
`),
  prompt("shark-ray-species", "A shark, ray or skate", "Any species, genus or well-known group of shark, ray, skate, sawfish or guitarfish, living or extinct. Common and scientific names count.", `
h | Great white shark | great white; white shark; carcharodon carcharias; white pointer; carcharodon; jaws; white death | The movie star of the group and most people's first answer.
h | Hammerhead shark | hammerhead; sphyrna; scalloped hammerhead; great hammerhead; smooth hammerhead; sphyrnidae; sphyrna lewini; sphyrna mokarran; sphyrna zygaena; scoophead; carolina hammerhead; scalloped bonnethead | The head shape alone makes it unforgettable.
h | Tiger shark | galeocerdo cuvier; galeocerdo; tiger | Known for stripes and for swallowing almost anything.
h | Stingray | stingrays; sting ray; dasyatis; dasyatidae; common stingray; dasyatis pastinaca; whiptail stingray; whiptail ray; whiptail; pancake ray | The ray that beachgoers shuffle their feet to avoid.
h | Manta ray | manta; giant manta ray; reef manta ray; mobula birostris; manta birostris; mobula alfredi; giant oceanic manta ray; manta alfredi; oceanic manta ray; atlantic manta ray; mobula yarae; giant manta; reef manta; oceanic manta | Graceful, huge and a favorite of divers and aquarium visitors.
h | Shark | sharks; selachii; selachimorpha; selachian | The simplest answer of all, and it counts.
h | Ray | rays; batoid; batoidea; batoids | Flat fish with winglike fins that everyone has seen in an aquarium.
p | Megalodon | otodus megalodon; megatooth shark; carcharocles megalodon; carcharodon megalodon; otodus; meg; megalodon shark | The giant extinct shark is the answer everyone feels clever for giving.
m | Whale shark | rhincodon typus; rhincodon | The biggest fish alive, yet it feeds on tiny plankton.
m | Bull shark | carcharhinus leucas; zambezi shark; lake nicaragua shark; zambezi river shark | Swims far up rivers because it copes with fresh water.
m | Nurse shark | ginglymostoma cirratum; atlantic nurse shark; ginglymostoma; pacific nurse shark; ginglymostomatidae | A slow bottom rester that many aquariums keep.
m | Mako shark | mako; shortfin mako; isurus oxyrinchus; isurus; longfin mako; isurus paucus; shortfin mako shark; blue pointer; longfin mako shark | The fastest shark, and a spectacular jumper.
m | Blue shark | prionace glauca; prionace; blue whaler | A slim open-ocean traveler with a deep blue back.
m | Basking shark | cetorhinus maximus; cetorhinus; bone shark | The second-largest fish swims with its mouth gaping open.
m | Lemon shark | negaprion brevirostris; negaprion; sicklefin lemon shark; negaprion acutidens; sicklefin lemon | Yellowish skin hides it over sand, and researchers know it well.
m | Thresher shark | thresher; alopias; common thresher; alopias vulpinus; pelagic thresher; bigeye thresher; alopias superciliosus; alopias pelagicus; fox shark; common thresher shark | Stuns fish with a whip of its enormous tail.
m | Leopard shark | triakis semifasciata; triakis | A spotted Californian shark that is common in public aquariums.
m | Blacktip reef shark | blacktip reef; carcharhinus melanopterus | The black-finned shark that circles in many aquarium tanks.
m | Dogfish | spiny dogfish; squalus acanthias; spurdog; squalus; piked dogfish; rock salmon; mud shark; dog fish; dogfish shark; squalidae; pacific spiny dogfish; squalus suckleyi; cape shark; shortspine spurdog; squaliformes; squalus mitsukurii | Generations of biology students have dissected one.
m | Skate | skates; rajidae; raja; rajiformes; common skate; dipturus; dipturus batis; flapper skate; blue skate; dipturus intermedius; hardnose skate; gray skate | Looks like a ray, but lays leathery egg cases called mermaid's purses.
m | Electric ray | torpedo ray; torpedo; torpedinidae; torpediniformes; atlantic torpedo; marbled electric ray; torpedo marmorata; tetronarce nobiliana; pacific electric ray; crampfish; tetronarce californica; common torpedo; torpedo torpedo; numb ray; tetronarce; cramp fish | Ancient doctors used its shocks to numb pain.
m | Sawfish | smalltooth sawfish; largetooth sawfish; pristis; pristis pristis; green sawfish; pristidae; carpenter shark; narrow sawfish; dwarf sawfish; pristis pectinata; freshwater sawfish; common sawfish; anoxypristis; pristis zijsron; pristis clavata; knifetooth sawfish | Despite the saw and the shark-like body, it is a ray.
m | Eagle ray | spotted eagle ray; aetobatus narinari; aetobatus; myliobatis; common eagle ray; myliobatis aquila; myliobatidae; aetobatidae; ocellated eagle ray; aetobatus ocellatus; white-spotted eagle ray; aetomylaeus; duckbill eagle ray; leopard ray; bull ray; longheaded eagle ray; bonnet ray; aetomylaeus bovinus; australian eagle ray | Flaps through the water like a spotted bird.
m | Goblin shark | mitsukurina owstoni; mitsukurina | Its jaws shoot forward, a trick internet videos have made famous.
m | Greenland shark | somniosus microcephalus; somniosus; gurry shark | May live for centuries, longer than any other backboned animal.
m | Reef shark | caribbean reef shark; carcharhinus perezi; gray reef shark; carcharhinus amblyrhynchos; reef whaler; carcharhinus perezii; carcharhinus wheeleri; blacktail reef shark | A handy group name for several coral reef hunters.
z | Zebra shark | stegostoma tigrinum; stegostoma; stegostoma fasciatum; indo-pacific leopard shark; leopard stegostoma | Stripes on the young turn to spots on adults, which confuses visitors.
z | Sand tiger shark | sand tiger; gray nurse shark; ragged-tooth shark; carcharias taurus; ragged tooth shark; carcharias; spotted ragged-tooth shark; raggie; odontaspis; grey nurse; smalltooth sand tiger; odontaspis ferox; bigeye sand tiger; ragged tooth; sand shark | Fierce-looking and fairly calm, so it fills big aquarium tanks.
z | Whitetip reef shark | triaenodon obesus; triaenodon; whitetip reef; white tip reef shark | Rests in caves by day and hunts the reef in packs at night.
z | Oceanic whitetip shark | oceanic whitetip; carcharhinus longimanus; shipwreck shark; oceanic white tip | Blamed for attacks on shipwrecked sailors in World War II.
z | Blacktip shark | carcharhinus limbatus; common blacktip shark; blacktip; australian blacktip shark; carcharhinus tilstoni; white-cheeked blacktip | Leaps and spins out of the water while chasing schools of fish.
z | Spinner shark | carcharhinus brevipinna; spinner; long-nosed gray shark | Named for the way it rotates as it bursts through baitfish.
z | Sandbar shark | carcharhinus plumbeus; thickskin shark; brown shark | Its tall back fin made it a target of the shark-fin trade.
z | Silky shark | carcharhinus falciformis; silky; net eater shark | Tiny skin scales make it feel smoother than other sharks.
z | Dusky shark | carcharhinus obscurus; dusky; black whaler | One of the slowest-breeding sharks, so its numbers recover slowly.
z | Bronze whaler | copper shark; carcharhinus brachyurus; narrowtooth shark; bronzie | A big coastal shark well known to Australians and South Africans.
z | Requiem shark | carcharhinus; carcharhinidae; whaler shark; carcharhiniformes; ground shark; requiem sharks; ground sharks; whaler | The family that includes the tiger, bull and blue sharks.
z | Silvertip shark | carcharhinus albimarginatus; silvertip | White-edged fins mark this bold reef shark.
z | Galapagos shark | carcharhinus galapagensis | Common around tropical ocean islands, and curious about divers.
z | Sharpnose shark | rhizoprionodon; rhizoprionodon terraenovae; milk shark; rhizoprionodon acutus; brazilian sharpnose shark; pacific sharpnose shark; caribbean sharpnose shark; australian sharpnose shark; atlantic sharpnose shark | Small coastal sharks that US anglers catch by the dozen.
z | Finetooth shark | carcharhinus isodon; finetooth | A small shark of the southeastern US, easily confused with its cousins.
z | Bonnethead | bonnethead shark; sphyrna tiburo; shovelhead; bonnet shark; shovelbill; shovelhead shark; bonnet head; shovelbill shark | A little hammerhead that also digests seagrass.
z | Porbeagle | lamna nasus; porbeagle shark; lamna; beaumaris shark | A chunky cold-water relative of the great white with an odd name.
z | Salmon shark | lamna ditropis | Keeps its body warm and chases salmon off Alaska.
z | Megamouth shark | megachasma pelagios; megamouth; megachasma | Unknown to science until a ship's anchor snagged one off Hawaii in 1976.
z | Frilled shark | chlamydoselachus anguineus; chlamydoselachus; frill shark; southern african frilled shark; frilled sharks | An eel-shaped deep-water oddity often called a living fossil.
z | Sixgill shark | bluntnose sixgill shark; hexanchus griseus; hexanchus; bluntnose sixgill; sixgill; bigeyed sixgill shark; hexanchus nakamurai; hexanchus vitulus | It has six gill slits on each side where most sharks have five.
z | Sevengill shark | broadnose sevengill shark; notorynchus cepedianus; sharpnose sevengill shark; heptranchias perlo; sevengill; notorynchus; heptranchias; seven-gill shark; broadnose sevengill; sharpnose sevengill | One gill slit more than the sixgill, and a rival of great whites off Cape Town.
z | Wobbegong | orectolobus; spotted wobbegong; ornate wobbegong; tasselled wobbegong; tasseled wobbegong; orectolobus maculatus; orectolobidae; eucrossorhinus; banded wobbegong; cobbler wobbegong; western wobbegong; orectolobus ornatus; eucrossorhinus dasypogon; gulf wobbegong; northern wobbegong; dwarf spotted wobbegong; floral banded wobbegong | A fringed, carpet-patterned ambusher with a wonderful Australian name.
z | Carpet shark | orectolobiformes; carpet sharks; necklace carpetshark; blind shark; brachaelurus waddi; collared carpetshark; parascyllium; saddle carpetshark; brachaelurus; barbelthroat carpetshark; carpetshark; rusty carpetshark; blue-grey carpetshark; heteroscyllium colcloughi; colcloughs shark; parascylliidae | A whole order named for its patterned, bottom-hugging members.
z | Epaulette shark | hemiscyllium ocellatum; epaulette | It can walk across exposed reef on its fins at low tide.
z | Bamboo shark | chiloscyllium; brownbanded bamboo shark; chiloscyllium punctatum; whitespotted bamboo shark; chiloscyllium plagiosum; gray bamboo shark; banded bamboo shark; slender bamboo shark; white-spotted bamboo shark; arabian carpetshark; hemiscylliidae; hasselts bamboo shark; brown-banded bamboo shark; chiloscyllium arabicum | Small and hardy, so aquariums hatch them from eggs.
z | Horn shark | heterodontus francisci; california horn shark; mexican hornshark | Lays corkscrew egg cases that it wedges among rocks.
z | Port Jackson shark | heterodontus portusjacksoni; oyster crusher; port jackson | An Australian bullhead shark with markings like a harness.
z | Catshark | cat shark; scyliorhinus; scyliorhinidae; small-spotted catshark; lesser spotted dogfish; scyliorhinus canicula; lesser-spotted dogfish; chain catshark; chain dogfish; scyliorhinus retifer; coral catshark; atelomycterus; bull huss; nursehound; pyjama shark; pajama shark; poroderma; leopard catshark; brown catshark; apristurus; galeus; marbled catshark; blackmouth catshark; australian marbled catshark; galeus melastomus; scyliorhinus stellaris; atelomycterus marmoratus; asymbolus; pentanchidae; striped catshark; huss; greater spotted dogfish; pyjama catshark; poroderma africanum; filetail catshark; ghost catshark; deepwater catshark; cloudy catshark; scyliorhinus torazame; halaelurus; parmaturus; bythaelurus; jaguar catshark; bristly catshark; lollipop catshark; roughtail catshark; chain cat shark; narrowmouthed catshark; schroederichthys; spotted catshark; gulf catshark; sawtail catshark; finback catshark; proscyllium; ribbontail catshark; proscylliidae; false catshark; pseudotriakis; pseudotriakis microdon; cylindrical catshark; springers catshark; grey spotted catshark | The largest shark family group, full of small bottom dwellers with cat-like eyes.
z | Shyshark | shy shark; puffadder shyshark; haploblepharus; dark shyshark; happy shark; haploblepharus edwardsii; haploblepharus pictus; donut shark; doughnut shark; brown shyshark; natal shyshark | Curls into a ring with its tail over its eyes when scared.
z | Swellshark | swell shark; cephaloscyllium; cephaloscyllium ventriosum; draughtsboard shark; california swellshark; balloon shark; draughtboard shark; cephaloscyllium isabellum; cephaloscyllium laticeps | Gulps water and wedges itself into a crack when threatened.
z | Smooth-hound | smoothhound; mustelus; smooth dogfish; gummy shark; mustelus canis; smooth hound; mustelus antarcticus; dusky smooth-hound; starry smooth-hound; mustelus mustelus; rig; gulf smoothhound; brown smoothhound; mustelus asterias; common smooth-hound; mustelus californicus; smoothhound shark; spotted estuary smooth-hound; mustelus henlei; dusky smoothhound; starry smoothhound | Flat crushing teeth help it eat crabs, and Australia puts it in fish and chips.
z | Soupfin shark | tope; tope shark; school shark; galeorhinus galeus; galeorhinus; soup-fin shark; snapper shark; vitamin shark; oil shark; soupfin | Its fins and vitamin-rich liver nearly cost it its future.
z | Kitefin shark | dalatias licha; dalatias; dwarf lanternshark; dalatiidae; seal shark | A deep-water shark that is among the largest known to glow in the dark.
z | Lanternshark | lantern shark; etmopterus; velvet belly lanternshark; velvet belly; ninja lanternshark; etmopterus spinax; etmopteridae; etmopterus perryi; etmopterus benchleyi; blackbelly lanternshark; green lanternshark; southern lanternshark; great lanternshark | Light organs on the belly help it vanish against the glow above.
z | Angelshark | angel shark; squatina; squatina squatina; pacific angelshark; squatina californica; squatinidae; monkfish; common angelshark; atlantic angel shark; sand devil; squatina dumeril; japanese angelshark; australian angelshark; ornate angelshark; angelsharks; squatiniformes; smoothback angelshark; sawback angelshark | Flat as a ray, but its gills sit on the sides as in other sharks.
z | Sawshark | saw shark; pristiophorus; longnose sawshark; common sawshark; pristiophoridae; sixgill sawshark; pliotrema; pristiophorus cirratus; japanese sawshark; shortnose sawshark; pliotrema warreni; bahamas sawshark; pristiophoriformes; tropical sawshark; pristiophorus japonicus | Unlike a sawfish, it is a true shark with whiskers on its saw.
z | Southern stingray | hypanus americanus; hypanus; dasyatis americana; cayman stingray; bathytoshia | The stingray tourists feed in the shallows of Grand Cayman.
z | Cownose ray | cow-nose ray; rhinoptera bonasus; rhinoptera; rhinopteridae; golden cownose ray; australian cownose ray; javanese cownose ray; cow nose ray; rhinoptera javanica; brazilian cownose ray | Migrates in golden schools and is a star of touch tanks.
z | Bat ray | myliobatis californica; myliobatis californicus | A Californian eagle ray that digs clams out of the mud.
z | Freshwater stingray | river stingray; potamotrygon; ocellate river stingray; potamotrygon motoro; motoro stingray; potamotrygonidae; giant freshwater stingray; urogymnus polylepis; himantura polylepis; giant freshwater whipray; potamotrygon leopoldi; xingu river ray; black diamond stingray; himantura chaophraya; motoro ray; tiger river stingray; potamotrygon tigrina; plesiotrygon; polka-dot stingray; discus ray; smooth back river stingray; paratrygon; bigtooth river stingray; white-blotched river stingray; potamotrygon hystrix; heliotrygon; potamotrygon henlei; teacup stingray; antenna ray; motoro | Some live their whole lives in the Amazon, far from the sea.
z | Blue-spotted ray | bluespotted ribbontail ray; taeniura lymma; bluespotted stingray; blue-spotted stingray; blue-spotted ribbontail ray; neotrygon kuhlii; neotrygon; blue spotted ray; bluespotted maskray; kuhls maskray; ribbontail stingray; taeniura; maskray; blue spotted stingray; bluespotted fantail ray; oriental bluespotted maskray; mask ray; ribbontail ray; blue spotted ribbontail | Bright blue spots warn of the venomous spine.
z | Round stingray | round ray; urobatis halleri; urobatis; yellow stingray; urobatis jamaicensis; haller's round ray; urotrygonidae; round stingrays; urobatis concentricus; yellow round ray; cortez round stingray; spotted round ray; urotrygon; panamic stingray; urolophus halleri; bullseye round stingray | Causes many of the foot stings on southern Californian beaches.
z | Butterfly ray | gymnura; spiny butterfly ray; gymnuridae; smooth butterfly ray; gymnura altavela; california butterfly ray; gymnura micrura; japanese butterfly ray; gymnura marmorata; australian butterfly ray; longtail butterfly ray; gymnura japonica | Much wider than it is long, with a stub of a tail.
z | Devil ray | mobula; mobula ray; mobulidae; giant devil ray; spinetail devil ray; munk's devil ray; mobula mobular; devilfish; chilean devil ray; mobula munkiana; bentfin devil ray; pygmy devil ray; sicklefin devil ray; lesser devil ray; mobula tarapacana; atlantic devil ray; mobula hypostoma; mobula thurstoni | Close kin of the manta that leaps in huge groups.
z | Guitarfish | rhinobatos; atlantic guitarfish; shovelnose guitarfish; common guitarfish; pseudobatos; rhinobatidae; giant guitarfish; glaucostegus; pseudobatos productus; pseudobatos lentiginosus; giant shovelnose ray; blackchin guitarfish; shovelnose ray; glaucostegus typus; brazilian guitarfish; banded guitarfish; speckled guitarfish; zapteryx; common shovelnose ray; aptychotrema; whitespotted guitarfish; glaucostegidae; eastern shovelnose ray; rhinobatos rhinobatos; rhinopristiformes; southern guitarfish; halavi guitarfish; aptychotrema rostrata; shovelnose | Shaped like a guitar, somewhere between shark and ray.
z | Little skate | leucoraja erinacea; leucoraja; erinacea skate; hedgehog skate; summer skate | A favorite laboratory skate for studies of walking and of nerve cells.
z | Winter skate | leucoraja ocellata | A North Atlantic skate with eye-like spots, long used as bait and food.
z | Elasmobranch | elasmobranchii; elasmobranchs; neoselachii | The scientific group that holds sharks, rays and skates together.
z | Cartilaginous fish | chondrichthyes; chondrichthyan; cartilaginous fishes | This class covers sharks and rays plus their chimaera cousins.
z | Myliobatiformes | myliobatoidei; stingray order | The order that groups stingrays with eagle rays and mantas.
z | Sleeper shark | pacific sleeper shark; southern sleeper shark; somniosidae; somniosus pacificus; little sleeper shark; somniosus rostratus; somniosus antarcticus | Slow, bulky deep-water relatives of the Greenland shark.
z | Mackerel shark | lamnidae; lamniformes; mackerel sharks | The family of the great white, makos, porbeagle and salmon shark.
z | Blacknose shark | carcharhinus acronotus; blacknose | A small Atlantic coastal shark with a dark smudge on its snout.
z | Cow shark | hexanchidae; hexanchiformes; cow sharks | The old-looking family with six or seven gill slits a side.
z | Walking shark | walking sharks; hemiscyllium; hooded carpetshark; halmahera epaulette shark; hemiscyllium halmahera | Several New Guinea and Australian species crawl over reefs on their fins.
z | Bullhead shark | heterodontus; heterodontidae; heterodontiformes; bull head shark; bullhead sharks; crested bullhead shark; japanese bullhead shark; zebra bullhead shark; crested horn shark; galapagos bullhead shark; heterodontus zebra | Blunt-headed bottom sharks with a spine in front of each back fin.
z | Pygmy shark | spined pygmy shark; squaliolus; squaliolus laticaudus; euprotomicrus; euprotomicrus bispinatus | Adults could fit on a dinner plate, even with the tail on.
z | Pocket shark | mollisquama; mollisquama mississippiensis; american pocket shark; taillight shark | Named for a pocket-like gland behind each front fin, not for its size.
z | Viper dogfish | viper shark; trigonognathus; trigonognathus kabeyai | Its fanglike teeth and jutting jaws suit a horror film.
z | Houndshark | triakidae; hound shark; houndsharks; whiskery shark; furgaleus macki; spotted houndshark; banded houndshark; triakis scyllium; sharptooth houndshark; triakis megalopterus; hemitriakis; spotted gully shark; sharptooth tope | The family that includes smooth-hounds, tope and the leopard shark.
z | Atlantic stingray | hypanus sabinus; dasyatis sabina; dasyatis sabinus | One population spends its whole life in fresh water in a Florida river.
z | Roughtail stingray | bathytoshia centroura; dasyatis centroura | One of the biggest stingrays of the US Atlantic coast, with a thorny tail.
z | Diamond stingray | hypanus dipterurus; dasyatis dipterura | An angular ray of the Pacific coast from California southward.
z | Round ribbontail ray | taeniurops meyeni; blotched fantail ray; marbled ray; black-blotched stingray; taeniurops; fantail ray; black-spotted stingray; giant reef ray | A big, dark-mottled reef ray that divers often meet.
z | Stingaree | urolophidae; urolophus; stingarees; trygonoptera; common stingaree; sparsely-spotted stingaree; yellowback stingaree; trygonoptera testacea | The Australian name for small round rays with a finned tail.
z | Big skate | beringraja binoculata; raja binoculata; beringraja | The largest skate of North America, found along the Pacific coast.
z | Barndoor skate | dipturus laevis; barn door skate | A huge Atlantic skate feared close to extinction before it recovered.
z | Clearnose skate | raja eglanteria; rostroraja eglanteria; clear nose skate | Clear patches beside the snout give this Atlantic skate its name.
z | Thorny skate | amblyraja radiata; starry skate; starry ray; amblyraja | A cold North Atlantic skate with a row of heavy thorns.
z | North American skate | longnose skate; california skate; rosette skate; raja rhina; beringraja rhina; big eye skate; smooth skate; malacoraja; malacoraja senta; roundel skate; rostroraja texana; rostroraja; leucoraja garmani; beringraja inornata | Both coasts have skates that few people can name.
o | Thornback ray | raja clavata; thornback skate; thornback; roker; maiden ray | A prickly European skate that often ends up on a dinner plate.
o | European skate | blonde ray; spotted ray; undulate ray; cuckoo ray; raja undulata; raja montagui; sandy ray; raja brachyura; leucoraja naevus; white skate; rostroraja alba; brown ray; long-nosed skate; shagreen ray; dipturus oxyrinchus; longnosed skate; small-eyed ray; raja microocellata; raja miraletus; leucoraja circularis; bottlenose skate; maltese ray; leucoraja melitensis; undulate skate; norwegian skate; sharpnose skate; leucoraja fullonica; painted ray; twineye skate; blonde skate; mirror ray | British anglers call these skates rays, which muddles everyone else.
o | Softnose skate | bathyraja; bathyraja parmifera; alaska skate; arhynchobatidae; aleutian skate; bathyraja aleutica; sandpaper skate; bathyraja kincaidii; deep-sea skate; pacific white skate; eatons skate; spinetail skate; white spotted skate; bathyraja spinicauda; bathyraja spinosissima; bering skate; irolita; pavoraja; graytail skate; cuphead skate | Deep and cold seas are full of skates with bendy snouts.
o | Bowmouth guitarfish | rhina ancylostoma; shark ray; mud skate; rhina; rhina ancylostomus; bow-mouthed guitarfish; rhinidae; sharkray; bowmouth | A ray with a shark's body and thorny ridges over its eyes.
o | Wedgefish | rhynchobatus; white-spotted wedgefish; bottlenose wedgefish; rhynchobatus australiae; giant wedgefish; african wedgefish; whitespotted wedgefish; rhynchobatus djiddensis; clown wedgefish; rhynchobatus luebberti; smoothnose wedgefish; eyebrow wedgefish; rhynchobatus cooki; false shark ray; rhynchorhina; taiwanese wedgefish | Heavy fishing for its fins has put it among the most threatened fishes.
o | Fiddler ray | banjo ray; trygonorrhina; southern fiddler ray; eastern fiddler ray; trygonorrhina fasciata; magpie fiddler ray; trygonorrhinidae; banjo shark; trygonorrhina dumerilii | An Australian ray shaped like a musical instrument.
o | Coffin ray | hypnos monopterygius; hypnos; coffin numbfish; hypnidae | This Australian shocker takes the shape of a coffin when it dries out.
o | Porcupine ray | urogymnus asperrimus; urogymnus; thorny ray | It has no sting but is covered with thorns.
o | Whipray | reticulate whipray; himantura; himantura uarnak; honeycomb stingray; leopard whipray; honeycomb whipray; jenkins whipray; pink whipray; pateobatis; coach whipray; himantura leoparda; himantura undulata; broad cowtail ray; pateobatis fai; pateobatis jenkinsii; brown whipray; himantura australis; maculabatis; brevitrygon; scaly whipray; australian whipray; bleekers whipray; dwarf whipray; bengal whipray; whiprays | Tails like whips and patterns like leopard skin mark the group.
o | Cowtail stingray | pastinachus sephen; pastinachus; banana-tail ray; cowtail ray; feathertail stingray; pastinachus ater; fantail stingray; hypolophinae | A flag of skin hangs under the tail.
o | Short-tail stingray | smooth stingray; bathytoshia brevicaudata; dasyatis brevicaudata; short-tailed stingray; pitted stingray; smooth short-tailed stingray; cow stingray; hemitrygon bennetti; tortonese stingray; hemitrygon izuensis | One of the largest stingrays in the world, seen near New Zealand wharves.
o | Pelagic stingray | pteroplatytrygon violacea; pteroplatytrygon; violet stingray | Unlike other stingrays, it lives in open water.
o | Sixgill stingray | hexatrygon bickelli; hexatrygon; hexatrygonidae | A flabby deep-sea ray with one more pair of gill slits than its relatives.
o | River shark | glyphis; ganges shark; glyphis gangeticus; speartooth shark; northern river shark; borneo river shark; glyphis glyphis; glyphis garricki; bizant river shark; irrawaddy river shark | True freshwater sharks are so rare that new ones were still being found recently.
o | Pigeye shark | java shark; carcharhinus amboinensis | A stout tropical shark often mistaken for the bull shark.
o | Winghead shark | eusphyra blochii; eusphyra; slender hammerhead; arrowhead shark | Its hammer can be nearly half as wide as the fish is long.
o | Weasel shark | hemigaleidae; hemigaleus; hooktooth shark; paragaleus; chaenogaleus; sicklefin weasel shark; australian weasel shark; hemigaleus microstoma; atlantic weasel shark; slender weasel shark; chaenogaleus macrostoma; straight-tooth weasel shark; hemigaleus australiensis | A small tropical family of slim sharks that feed largely on octopus and squid.
o | Crocodile shark | pseudocarcharias kamoharai; pseudocarcharias | The smallest mackerel shark has huge eyes for night hunting.
o | Tawny nurse shark | nebrius ferrugineus; nebrius; giant sleepy shark; spitting shark; tawny shark | It may spit water in the face of the person who catches it.
o | Gulper shark | centrophorus; centrophoridae; leafscale gulper shark; centrophorus granulosus; needle dogfish; harrissons dogfish; dumb gulper shark; centrophorus squamosus; little gulper shark; centrophorus harrissoni; endeavour dogfish; southern dogfish; lowfin gulper shark | Green eyes and an oily liver make this deep-water shark valuable to fishers.
o | Roughshark | prickly dogfish; oxynotus; angular roughshark; oxynotus centrina; oxynotidae; rough shark; sailfin roughshark; oxynotus bruniensis; caribbean roughshark; japanese roughshark; oxynotus paradoxus | Tall sail-like fins and a pig-like face make it look like a mistake.
o | Bramble shark | echinorhinus brucus; echinorhinus; echinorhinidae; spinous shark; echinorhiniformes | Its skin is studded with large thorny plates.
o | Portuguese dogfish | centroscymnus coelolepis; centroscymnus; portuguese shark; frog shark | Holds a depth record for sharks, at more than 3,600 meters.
o | Mandarin dogfish | cirrhigaleus; cirrhigaleus barbifer; roughskin spurdog; mandarin shark; southern mandarin dogfish; cirrhigaleus asper | Long whiskers like a mustache hang from its nose.
o | Ginsu shark | cretoxyrhina; cretoxyrhina mantelli | A slicing shark of the dinosaur age, known from unusually complete fossils.
o | Fossil ray | cyclobatis; spathobatis; asterodermus; belemnobatis; kimmerobatis; heliobatis radians; asterotrygon; promyliobatis; spinoray; kimmerobatis etchesi; rhombodus; aturobatis; antiquaobatis; heliobatis | Complete ray skeletons turn up in ancient lake beds of Wyoming.
o | Smalltail shark | carcharhinus porosus; smalltail | A little-known coastal shark of the western Atlantic, badly hit by nets.
o | Black dogfish | centroscyllium; combtooth dogfish; granular dogfish; centroscyllium fabricii | A small, dark North Atlantic deep-water shark with comb-like teeth.
o | Bluntnose stingray | hypanus say; dasyatis say | A western Atlantic coastal ray with a rounded snout.
o | Longtail stingray | hypanus longus; dasyatis longa | An eastern Pacific ray that is hard to tell from the diamond stingray.
o | Thornback guitarfish | platyrhinoidis triseriata; platyrhinoidis; pacific thornback; fanray; platyrhina; platyrhinidae | A small Californian ray with rows of hooked thorns on its back.
o | Maugean skate | zearaja maugeana; port davey skate; dipturus maugeanus | An endangered skate found only in western Tasmanian estuaries.
o | Legskate | legskates; anacanthobatidae; leg skate | Its odd pelvic fins look like small legs.
o | Pygmy skate | gurgesiellidae; pygmy skates; fenestraja | Tiny deep-water skates that would fit on a sheet of paper.
o | Southern or Pacific skate | antarctic skate; amblyraja georgiana; thickbody skate; whiteleg skate; zearaja; rough skate; melbourne skate; spiniraja whitleyi; ocellate spot skate; okamejei; okamejei kenojei; mottled skate; spiny rasp skate | Australia, Asia and Antarctica have skates of their own.
o | Numbfish | numbfishes; australian numbfish; narcine; lesser electric ray; narcinidae; brazilian electric ray; tasmanian numbfish; japanese numbfish; narcine bancroftii; benthobatis | Small electric rays with a name that tells you what the shock does.
o | Sleeper ray | narkidae; narke; temera; narke japonica; japanese sleeper ray; typhlonarke; blind numbfish; new zealand blind electric ray; short-tail electric ray; blind torpedo; blind electric ray | A small, round family of electric rays from the Indian and Pacific oceans.
o | Ocellated electric ray | diplobatis; bullseye electric ray; diplobatis ommata | Large eye-like spots decorate these small American electric rays.
o | Torpedo species | spotted torpedo; panther electric ray; torpedo panthera; leopard torpedo; torpedo sinuspersici; new zealand torpedo | Many regions have their own spotted or marbled torpedo.
o | Mangrove whipray | urogymnus granulatus | A white-tailed ray whose young shelter among mangrove roots.
o | Chupare stingray | styracura; styracura schmardae; styracura pacifica; pacific chupare; chupare | A rough-skinned Caribbean ray related to the river stingrays.
o | Smalleye stingray | megatrygon microps; megatrygon | A giant, rarely seen ray that divers photograph off Mozambique.
o | Estuary stingray | hemitrygon fluviorum | An Australian ray of mangroves and river mouths.
o | Sharpnose stingray | maculabatis gerrardi; whitespotted whipray; white-spotted whipray | A long-tailed Indo-Pacific ray that is heavily fished.
o | Red stingray | hemitrygon akajei; hemitrygon; akaei; japanese stingray | A common Japanese ray with orange beneath, eaten as food there.
o | Thorntail stingray | bathytoshia lata; dasyatis thetidis; black stingray; brown stingray; dasyatis lata | A large, dark ray with heavy thorns along its tail.
o | Blue stingray | dasyatis chrysonota | A southern African ray marked with blue lines and blotches.
o | Marbled stingray | dasyatis marmorata | A patterned stingray of the Mediterranean and West Africa.
o | Daisy stingray | fontitrygon margarita; fontitrygon; pearl stingray; niger stingray | A West African coastal ray with a large pearl-like thorn on its back.
o | Deepwater stingray | plesiobatis daviesi; plesiobatis; giant stingaree; plesiobatidae; davies stingaree | The only member of its family lives on dark ocean slopes.
o | Panray | zanobatus; zanobatus schoenleinii; striped panray; zanobatidae | A small, round-bodied ray from the coast of West Africa.
o | Graceful shark | carcharhinus amblyrhynchoides | A stout Indo-Pacific shark that resembles the blacktip.
o | Spot-tail shark | carcharhinus sorrah; spottail shark; spot tail shark | Black tips mark the lower tail fin of this Indo-Pacific species.
o | Nervous shark | carcharhinus cautus | Its name comes from how shyly it behaves around people.
o | Bignose shark | carcharhinus altimus | A deep-dwelling requiem shark with a long, broad snout.
o | Night shark | carcharhinus signatus | An Atlantic shark with green eyes that is caught mostly after dark.
o | Whitecheek shark | carcharhinus dussumieri; carcharhinus coatesi | A small Indo-Pacific shark landed by many coastal fisheries.
o | Pondicherry shark | carcharhinus hemiodon | So rarely recorded that finding one would make news.
o | Hardnose shark | carcharhinus macloti | Hard, calcified cartilage stiffens its snout.
o | Blackspot shark | carcharhinus sealei | A small coastal shark with one dark-tipped back fin.
o | Borneo shark | carcharhinus borneensis | Known from few specimens until it was found again off Borneo.
o | Creek whaler | carcharhinus fitzroyensis | A northern Australian shark of creeks and shallow bays.
o | Smoothtooth blacktip shark | carcharhinus leiodon | Long known from one specimen, then found again in Gulf fish markets.
o | Human's whaler shark | humans whaler shark; carcharhinus humani | A small shark of the western Indian Ocean described only in 2014.
o | Lost shark | false smalltail shark; carcharhinus obsoletus; carcharhinus obsolerus | Named from old museum specimens, and possibly already extinct.
o | Whitenose shark | nasolamia; nasolamia velox | Its nostrils sit close together near the tip of a long snout.
o | Daggernose shark | isogomphodon; isogomphodon oxyrhynchus; daggernose | Its long, flat snout suits the muddy coast of northern South America.
o | Spadenose shark | scoliodon; scoliodon laticaudus | A small coastal shark whose embryos start from very tiny eggs.
o | Broadfin shark | lamiopsis; lamiopsis temminckii | A rare Asian coastal shark with wide front fins.
o | Sliteye shark | loxodon; loxodon macrorhinus; sliteye | A slim, small shark with a notch at the back of each eye.
o | Snaggletooth shark | hemipristis elongata; hemipristis; fossil shark; hemipristis serra; snaggletooth | Hooked teeth stick out of its mouth even when it is closed.
o | Barbeled houndshark | leptocharias; leptocharias smithii | The only member of its family lives off West Africa.
o | Short-tail nurse shark | pseudoginglymostoma brevicaudatum; shorttail nurse shark; pseudoginglymostoma | A small East African nurse shark that does well in aquariums.
o | Birdbeak dogfish | deania; birdbeak shark; deania calcea; brier shark; shovelnose spiny dogfish; arrowhead dogfish; birdbeak | A deep-water shark with a very long, flat snout.
o | Prickly shark | echinorhinus cookei | A big, slow Pacific shark that rises into Monterey canyon shallows at night.
o | Velvet dogfish | zameus; zameus squamulosus; japanese velvet dogfish; scymnodalatias; whitetail dogfish; sherwoods dogfish | Fine skin scales give this small, dark deep-sea shark its feel.
o | Longnose velvet dogfish | centroselachus; centroselachus crepidater; golden dogfish | A long-snouted, blackish shark of deep slopes.
o | Plunket's shark | plunket shark; proscymnodon plunketi; largespine velvet dogfish; scymnodon macracanthus | A deep-water shark caught mainly around New Zealand and Australia.
o | Knifetooth dogfish | scymnodon; scymnodon ringens | Its big blade-like lower teeth are its best clue.
o | Roughskin dogfish | centroscymnus owstonii; owston's dogfish | A dark deep-sea shark related to the Portuguese dogfish.
o | Lesser-known spurdog | squalus megalops; longnose spurdog; squalus blainville; bartail spurdog; japanese spurdog; hawaiian spurdog; squalus hawaiiensis; shortnose spurdog | One of many look-alike spurdogs that experts still struggle to separate.
o | Cuban dogfish | squalus cubensis | A warm-water dogfish of the Gulf of Mexico and the Caribbean.
o | Genie's dogfish | squalus clarkae; genies dogfish | Named in 2018 for the shark scientist Eugenie Clark.
o | Megalodon relative | otodus obliquus; otodus angustidens; otodus chubutensis; megalolamna; auriculatus; carcharocles; otodus auriculatus | Older megatooth sharks left many of the big teeth sold as fossils.
o | Crow shark | squalicorax; squalicorax kaupi; ptychocorax | This Cretaceous scavenger left its serrated teeth in dinosaur bones.
o | Ptychodus | ptychodontidae | Its ridged teeth crushed shellfish in Cretaceous seas.
o | Hybodus | hybodont; hybodontiformes; acrodus; asteracanthus; lonchidion; strophodus | Long-lived relatives of modern sharks with horned heads and fin spines.
o | Extinct white shark | carcharodon hubbelli; hubbells white shark; carcharodon hastalis; cosmopolitodus hastalis; isurus hastalis; cosmopolitodus | Fossil teeth show how the great white gained its serrated edge.
o | Aquilolamna | eagle shark; aquilolamna milarcae | A Cretaceous oddity from Mexico with fins like the wings of a manta.
o | Xenacanthus | orthacanthus; xenacanth; xenacanthiformes | An eel-shaped freshwater shark with a long spine behind its head.
o | Extinct mackerel shark | cretalamna; cardabiodon; scapanorhynchus; leptostyrax; palaeocarcharias; parotodus; parotodus benedenii | Several extinct cousins of today's mackerel sharks are known mostly from teeth.
o | Synechodus | palaeospinax | A small shark from the age of dinosaurs with low, crushing teeth.
o | Cladoselache | cladoselache fyleri; cladodont | A streamlined early fish from Ohio shales, long shown in books as an early shark.
o | Stethacanthus | anvil shark; ironing board shark; akmonistion; unicorn shark | Known for the brush-topped, anvil-shaped fin on its back.
o | Helicoprion | buzzsaw shark; whorl-tooth shark; whorl tooth shark; buzz saw shark; helicoprion shark | Long called a buzzsaw shark, though its fossils place it nearer the chimaeras.
o | Edestus | scissor-tooth shark; scissor tooth shark | Also called a shark, it had curved tooth blades like a pair of pinking shears.
o | Sawskate | onchopristis; sclerorhynchus; ischyrhiza; ptychotrygon; asflapristis; sclerorhynchidae; onchosaurus; libanopristis; schizorhiza | Spinosaurus may have eaten Onchopristis, a river giant with a saw.
q | Cookiecutter shark | isistius brasiliensis; cigar shark; isistius; cookie cutter shark; cookie-cutter shark; demon whale-biter; smalltooth cookiecutter shark; cookie cutter; cookiecutter; large-tooth cookiecutter shark; isistius plutodus | This small glowing shark scoops round plugs of flesh from whales and tuna. In the 1970s it also bit the rubber-covered sonar domes of US Navy submarines.
x | Ghost shark | chimaera; ratfish; elephant fish; chimera; spotted ratfish; rabbitfish; elephant shark; callorhinchus; chimaeriformes; holocephali; hydrolagus; hydrolagus colliei; australian ghostshark; ghostshark; plownose chimaera; harriotta | Chimaeras and their extinct relatives have cartilage skeletons but form a separate branch.
x | Bala shark | rainbow shark; silver shark; iridescent shark; roseline shark; red tail shark; redtail shark; chinese high-fin banded shark; columbian shark; colombian shark; albino rainbow shark; red-finned shark; pangasius; columbian shark catfish; red tailed shark; red tailed black shark | A bony aquarium fish that borrowed the name shark.
x | Remora | swordfish; barracuda; sturgeon; tuna; suckerfish; sailfish; marlin; paddlefish; cobia; anglerfish; pilot fish; flounder; halibut; electric eel; moray eel; lamprey; bowfin; gar; sunfish; eel; hagfish; sawtooth eel; piranha | That is another kind of fish, without the skeleton of a shark or ray.
x | Killer whale | orca; dolphin; porpoise; whale; octopus; jellyfish; seal; ichthyosaur; mosasaur; pilot whale; plesiosaur; crocodile | That is not a fish at all, whatever its fin looks like.
`),
];
