// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set24 = [
  prompt("dog-coat-color-pattern", "A dog coat color, pattern or marking", "Colors, patterns and markings of the hair, including breed-specific names. Hair texture and length do not count.", `
h | Black | solid black; jet black; self black; all black; recessive black; dominant black; coal black; coal | The plainest answer, and a color found in a great many breeds.
h | Brown | chocolate; liver; solid brown; chocolate brown; chocolate lab color; dark brown; bronze; hepatic | Labs are called chocolate and spaniels liver, but it is the same pigment.
h | White | solid white; all white; pure white; self white; snow white; cream white; milk white | Samoyeds and Westies make it an easy first answer.
h | Brindle | tiger stripe; tiger striped; brindled; reverse brindle; tiger brindle; dark brindle; tiger; striped; stripes; fawn brindle; blue brindle; red brindle; seal brindle; golden brindle; chocolate brindle; gold brindle; silver brindle; light brindle | Dark stripes on a lighter coat, seen from Greyhounds to Boxers.
h | Spotted | spots; dalmatian spots; dalmatian; liver spotted; black spotted; spot; polka dot; dalmatian spotting; lemon spotted; polka dots; black spots; liver spots | One famous breed made spots everyone's idea of a patterned dog.
p | Merle | blue merle; red merle; dapple; dappled; merle pattern; marbled; chocolate merle; liver merle; sable merle; cryptic merle; phantom merle; slate merle; black merle; lilac merle; atypical merle; blue dapple; red dapple; chocolate dapple; black and tan dapple; chocolate and tan dapple; black dapple; cream dapple; isabella dapple; wild boar dapple; tiger dapple; brindle merle; ghost merle; hidden merle; cryptic; dilute merle; isabella merle; fawn merle; leopard; catahoula leopard; leopard merle; merle french bulldog; lilac merle french bulldog | The marbled look that everyone asks about, and one with known ear and eye risks when doubled.
m | Golden | gold; golden yellow; light golden; dark golden; rich gold; golden retriever color; golden brown; reddish gold | One retriever wears the word in its name.
m | Yellow | yellow lab color; blond; blonde; dark yellow; straw; light yellow; mustard; sandy; lion colored | The Labrador standard uses it for shades from pale cream to fox red.
m | Black and tan | tan points; tan pointed; black with tan markings; black & tan; tan point; black and rust; black and brown; phantom; tan markings; rust markings; doberman pattern; mahogany markings; rottweiler pattern; black and mahogany; bicolor german shepherd; black and red; phantom pattern; eyebrow spots; tan spots; black and cream; black and copper; eyebrows; eyebrow | Dobermans, Rottweilers and many hounds share these eyebrow spots.
m | Tricolor | tri-color; tricolored; black tan and white; tri; black tricolor; red tri; blue tri; three-colored; black tri; hound tricolor; red tricolor; lilac tri; chocolate tri; blue tricolor; liver tricolor; black white and tan; beagle tricolor; classic tri; faded tri; hound tri; tri coloured; lemon tri; treeing walker pattern; walker pattern | The classic beagle outfit of black, tan and white.
m | Red | ginger; deep red; irish red; mahogany; chestnut; ruby; fox red; clear red; dark red; rust; copper; mahogany red; ee red; recessive red; cinnamon; red gold; self red; solid red; rufous; golden red; auburn; burgundy; redbone; russet; brick red | Irish Setters wear the richest version of it.
m | Fawn | deer red; fawn color; stag red; light fawn; red fawn; clear fawn; mushroom; buckskin; deer color; fallow; deer fawn; honey; stag; dark fawn; maskless fawn; maskless; deer | The Pug and Boxer color, often with a black face.
m | Blue | blue gray; diluted black; dilute black; dilute; slate blue; steel blue; slate; d locus dilute; dilution; dark slate; color dilute; blue black; steel; lead; solid blue; blue dilute; self blue; charcoal | Really a soft gray, and some blue dogs lose hair as they age.
m | Gray | solid gray; dark gray; mouse gray; light gray; weimaraner gray; ash; gray ghost; mouse; steel gray; ash gray; smoke | Covers everything from Weimaraners to faded Poodles.
m | Cream | ivory; pale cream; light cream; english cream; champagne; vanilla; off-white; clear cream; platinum blonde; red cream; buttermilk; champagne french bulldog | Pale golden pigment that many people would simply call white.
m | Sable | sabled; shaded sable; golden sable; red sable; black sable; mahogany sable; dark sable; shaded red; clear sable; gray sable; lassie; sable pattern; tipped; black-tipped; orange sable; chocolate sable; tri-factored sable; pure sable; shaded; red shaded; sable and tan; sand sable; black tipped hairs; silver sable | Dark tips over a lighter base, the look of Lassie and many shepherds.
m | Black and white | black & white; white and black; border collie pattern; tuxedo black and white; black with white markings; white with black; boston terrier pattern | Border Collies and Boston Terriers made this pair familiar.
m | Bicolor | bi-color; two-tone; bicolored; two-colored; two colors; lilac and tan; fawn and rust; silver and tan; isabella and tan; black and silver bicolor; fawn and tan; wheaten and tan | Simply means that the coat has two colors.
m | Silver | silver gray; silver lab color; platinum; silver poodle; silver beige; pewter; silver taupe; silver-fawn; silver buff; platinum french bulldog; lilac platinum; blue platinum | Poodles and Weimaraners have it, and in Labradors it starts arguments.
m | Harlequin | harl; harlequin great dane; harle; black harlequin; blue harlequin; harlequin pattern; fawnequin; harlequin merle; brindlequin; merlequin | Torn black patches on white are the trademark of one giant breed.
m | Saddle | saddle pattern; saddleback; saddle tan; saddle back; saddle marking; saddle-backed; creeping tan; saddle markings; black saddle; black-backed; black back | The dark back of a German Shepherd or an Airedale.
m | Mask | black mask; melanistic mask; dark mask; masked; facial mask; black face; masked fawn; black muzzle; dark muzzle; face mask; dark face; fawn with black mask; e locus mask; black-masked; black masked fawn; full mask | A dark face helps define the Pug and the Malinois.
m | Piebald | pied; parti-color; parti; particolor; parti-colored; patched; random white spotting; pinto; patches; pie; piebald spotting; skewbald; parti poodle; patch; black pied; white spotting; broken; broken color; broken coat color; patchy; white with patches | Large patches of color on white, with a different name in nearly every breed.
m | Tan | solid tan; tan color; light tan; dark tan | It names both a whole coat and the points on a black and tan dog.
z | Salt and pepper | pepper and salt; salt & pepper; schnauzer gray; banded gray; pepper; black pepper; dark pepper | Banded hairs give Miniature Schnauzers their steely shade.
z | Black and silver | silver and black; black silver; silver points; black with silver; schnauzer black and silver | Known from schnauzers and from German Shepherds with pale markings.
z | Ticking | ticked; flecked; flecking; speckled; freckled; mottled; freckles; speckles; flecks; tick marks; speckling; speckle; bluetick; blue tick; redtick; red ticked; blue ticked; red tick; tan ticked; liver ticked; lemon ticked; black ticked; bluetick coonhound pattern; ticked patched; mottle; peppered; trout; trout-colored; trout spotting | Small flecks fill in the white, as on coonhounds and cattle dogs.
z | Roan | blue roan; liver roan; orange roan; lemon roan; roaning; red roan; brown roan; black roan; strawberry roan; chocolate roan; roan pattern; roan and white; cream roan; dark roan; light roan; ticked roan | White and colored hairs mix evenly, as on many English Cocker Spaniels.
z | Belton | blue belton; orange belton; lemon belton; liver belton; tricolor belton; tri belton | English Setter people use this word for flecked coats.
z | Wheaten | wheat; red wheaten; silver wheaten; wheaten color; ripe wheat; warm wheaten; light wheaten; red wheat; pale wheaten; yellow wheaten | Ripe-wheat gold gave one soft-coated Irish terrier its name.
z | Apricot | apricot poodle; pale apricot; peach; dark apricot; apricot fawn; light apricot | Most owners of this color seem to have a Poodle or a doodle.
z | Orange | light orange; solid orange; bright orange; wolf orange; pumpkin | The shade that comes to mind for a classic Pomeranian.
z | Lemon | lemon and white; pale lemon; lemon yellow; lemon beagle; lemon white | A pale tan on beagles and pointers that darkens after birth.
z | Buff | light buff; dark buff; buff and white; red buff; cocker spaniel buff; buff cocker; shaded buff; cocker buff | A creamy tan strongly tied to the American Cocker Spaniel.
z | Lilac | lavender; isabella; isabelle; isabelline; diluted brown; dilute liver; fawn doberman; taupe; dilute chocolate; diluted chocolate; lilac fawn; isabella fawn; diluted liver; dilute brown; pinkish gray | Brown and dilute genes together make a pinkish gray.
z | Cafe au lait | cafe-au-lait; cafe; coffee; coffee with milk; moyen; light brown; mocha; caramel; latte; cappuccino | A Poodle name for a milky coffee brown.
z | Tuxedo | tuxedo pattern; tux; bib; tuxedo marking; spats; tuxedo markings; white bib; white shirt front; dress markings | White chest and feet on a dark dog, ready for a formal dinner.
z | Irish spotting | irish white; irish pattern; collie pattern; irish marking; irish markings; irish spotted; collie markings; irish; pseudo-irish; basenji pattern | White feet, chest, collar and tail tip in a neat, even arrangement.
z | Blaze | white blaze; facial blaze; white stripe on the face; face blaze; white face stripe; snip; streak | A white stripe between the eyes that is part of the Bernese look.
z | White socks | socks; stockings; white feet; white paws; boots; mittens; white toes; gloves; booties; sock; stocking; white toe tips; white boots | Color stops short of the toes on many mixed-breed dogs.
z | White chest | chest patch; white chest patch; chest spot; medallion; white spot on the chest; chest blaze; chest star; white shirt; locket; star on chest; white front | Even solid-colored breeds are often born with a small white patch here.
z | White tail tip | tail tip; white-tipped tail; stern flag; flag; tail flag; white tip; white tip tail | A beagle's white flag helps hunters follow it through tall cover.
z | Blenheim | chestnut and white; blenheim spot; cavalier red and white; ruby and white; lozenge; thumbprint; blenheim lozenge | Cavaliers in chestnut and white take their name from a palace.
z | Agouti | wolf gray; wolf sable; wild type; wolf color; wild color; wolf pattern; wolfsgrau; banded; wild sable; keeshond gray; wild type agouti; wolfgray; wolf; coyote; norwegian elkhound gray; agouti gray; wild boar gray; grey wolf color | Each hair is banded, much like the coat of a wolf.
z | Wild boar | boar; wildboar; saufarben; wild boar color; dachshund wild boar | Wirehaired Dachshunds come in this grizzled brown.
z | Red sesame | sesame; black sesame; shiba sesame; goma; akagoma; kurogoma; shiro goma; sesame shiba; kuro goma | Black-tipped hairs are spread evenly over a red Shiba Inu.
z | Pinto Akita | akita pinto; akita patches; hooded pattern; hood; pinto pattern; hooded; irish hood | White with bold patches covering the head and part of the body.
z | Badger | badger marked; badger color; blaireau; badger markings; badger gray; badger white; badger patches; badger face; badger patch | Great Pyrenees may wear gray-brown patches that fade with age.
z | Husky or Malamute face markings | siberian husky pattern; open face; husky mask; widow's peak; cap; dirty face; malamute mask; eye markings; siberian mask; husky markings; face markings; bandit mask; husky pattern; raccoon mask; bar mask; facial markings | Caps, goggles and spectacles have official names in some northern breeds.
z | Splash | splash coat; splashed; siberian piebald; splash white; white splash; splash pattern; splash of white | A husky with irregular patches is often given this label.
z | Eye patch | eye spot; black eye patch; patch over eye; monocle; pirate patch; eye ring; patch eye; ring around the eye; petey; one black eye; bullseye patch; pirate; target; bull's-eye; bullseye | A ring or patch around one eye gives a dog a pirate face.
z | Grizzle | grizzled; grizzle and tan; blue and grizzle; border terrier grizzle; blue grizzle; grey grizzle; grizzle & tan; red grizzle | A mixed gray and tan coat that Border Terrier people know well.
z | Deadgrass | dead grass; sedge; chesapeake color; dead grass color; chesapeake brown; tan sedge; light deadgrass; dark deadgrass; light sedge | Chesapeake Bay Retrievers are meant to match a duck marsh.
z | Biscuit | biscuit color; white and biscuit; cookie; white with biscuit; biscuit and cream; cream and biscuit; bisquit; shaded biscuit | The Samoyed may carry this pale tan on its ears.
z | Mustard and pepper | dandie dinmont mustard; dandie dinmont pepper; pepper or mustard; pepper and mustard; mustard or pepper | The only two color families of the Dandie Dinmont Terrier.
z | Seal | seal brown; black with red cast; seal color; mink; boston seal; dark seal; seal and white; french bulldog seal | Looks black indoors and brownish in the sun, as in some Boston Terriers.
z | Graying | gray muzzle; white muzzle; greying; frosted face; sugar face; premature graying; progressive graying; frosting; gray face; age-related graying; frosted muzzle; frost; aging; silvering; clearing; grayed; fading; frosty muzzle; greying gene; faded; fade; premature gray; greying muzzle | Age or a fading gene can turn the coat paler year by year.
z | Bernese or Swiss tricolor | bernese; swiss mountain dog pattern; bernese tricolor; swiss cross; bernese pattern; swiss mountain tricolor; appenzeller tricolor; bernese markings; cross on chest; bernese mountain dog color; swiss marking; swiss markings; traditional tricolor | Black, rust and white are laid out alike in four Swiss farm breeds.
z | Solid | self; self-colored; self-color; solid color; whole-colored; solid colored; unmarked; solid pattern; monochrome; single color; one color; concolorous; whole color; whole colour | One color from nose to tail, with a name of its own.
z | Brown and white | white and brown; liver and white; chocolate and white; white and liver | Springer and Brittany fans say liver, but the look is the same.
z | Red and white | white and red; irish red and white; mahogany and white; red pied | The Irish Red and White Setter carries this pair in its name.
z | Orange and white | white and orange; golden and white; yellow and white | Brittanys and some pointers wear this bright pair.
z | Fawn and white | tan and white; white and tan; white and fawn; fawn pied; pied fawn | Common in Whippets, Greyhounds and Boxers.
z | Gray and white | blue and white; white and gray; silver and white; blue pied; white and blue | Huskies and Malamutes made this pair famous.
z | Brindle and white | white and brindle; brindle pied; white with brindle | Boston Terriers and many Whippets combine stripes with white.
z | Sable and white | white and sable | Lassie's official color as a Rough Collie.
z | Blue and tan | blue and rust; black and blue with tan | The adult Yorkshire Terrier is the breed that owns it.
z | Chocolate and tan | liver and tan; chocolate and rust; brown and tan; red and rust; red and tan; chocolate and cream; chocolate phantom; red and brown | In Dobermans, the brown version with rust points is officially called red.
z | Double merle | double dapple; double merle white; lethal white; homozygous merle; merle merle | Two merle copies often mean a mostly white coat with deafness or eye defects.
z | Mantle | great dane mantle; mantled; boston; boston pattern; boston marking | A black blanket over white is an official Great Dane pattern.
z | Collar | full collar; half collar; white collar; white neck ring; collared; white ring neck | A white ring around the neck is typical of collies.
z | Flashy | flash; flashy fawn; flashy brindle; chrome | Boxer people use the word for plenty of white trim.
z | Star | white star; star on the forehead; forehead star | A small white spot on the forehead, much as on a horse.
z | Blanket | blanket back; blanketback; black blanket; blanket pattern; black-blanketed; black blanket tri | Hound people say this when dark color covers the back and sides.
z | Spectacles | keeshond spectacles; eyeglasses; goggles; goggle markings | Delicate dark lines around the eyes are a trademark of the Keeshond.
z | White markings | white marking; white marks; white patch; white spots; white belly; belly spot; white belly spot; white trim | The general phrase that kennel clubs use for any white trim.
z | Beige | sand; sand color; oatmeal | A plain word for a pale coat, though few breed standards use it.
z | Blue fawn | blue-fawn; blue fawn french bulldog | Fawn hair with a gray mask comes from the dilution gene.
z | Bentley mark | bentley star; bentley spot; bentley's mark | A white forehead patch in cattle dogs is said to go back to one old stud dog.
z | Cattle dog speckle | red heeler; blue heeler; cattle dog pattern; australian cattle dog color; blue cattle dog; heeler pattern; red heeler color; cattle dog blue; cattle dog red; red speckle; blue speckle; red speckled; blue speckled; blue mottle; blue mottled; red mottle; red mottled | Puppies are born white and fill in with blue or red flecks.
o | Dudley | dudley yellow; dudley lab; dudley labrador; chocolate nosed yellow | A yellow Labrador that lacks black pigment on nose and eye rims goes by this name.
o | Domino | northern domino; afghan domino; reverse mask; husky domino; saluki grizzle; reverse mask pattern; domino pattern; grizzle domino; afghan hound domino; grizzle saluki; black domino; blue domino; silver domino; red domino; cream domino; brindle domino | Pale face on a dark-backed Afghan Hound or Saluki.
o | Urajiro | shiba markings; cream markings; shiba inu markings; urajiro markings; shiba white; underside white; shiba cheeks; countershading; shiba inu pattern | The Japanese name for the cream cheeks and belly of a Shiba Inu.
o | Kai Ken brindle | kai brindle; tora; kuro-tora; aka-tora; chu-tora; torage; akatora | Kai Ken have a word for each shade of their tiger stripes.
o | Pied hound colors | hare pie; lemon pie; badger pie; hare color; hare; hound markings; hound color; hound pattern; red and white hound; badger pied; hare pied; lemon pied; honey pied | Pack-hound people have old names for nearly every mix of black, tan and white.
o | Pencil marks | pencilling; thumb marks; penciling; toe pencilling; pencilled toes; thumb mark; manchester terrier markings; penciled toes; pencil marking; pencil lines | Dark lines on the toes and spots on the pasterns define a Manchester Terrier.
o | Trindle | brindle points; brindle-pointed; black and brindle; tri brindle; brindle with points; brindle tan points; brindle point; black with brindle points; black with brindle; brindle markings; liver and brindle; black and tan brindle; black brindle points; brindle tri; black brindle | Stripes appear only where a black-and-tan dog would be tan.
o | Ghost tan | ghosting; ghost markings; ghost tan points; ghost mask; ghost brindle; bronzed points; ghost pattern; ghost points; tarnished; watermarks; watermark | Faint points show through on a dog that should be solid black.
o | Extreme white | extreme piebald; extreme white piebald; color-headed white; colored head white body; colour headed white; white-factored; white factor; white headed; body white; color-headed; bull terrier white; near white; white head; white with colored head; mostly white; white boxer; check white; checks; white bulldog; white spotting extreme; boxer white | Only the head or ears keep color, and hearing should be checked.
o | Albino | albinism; oculocutaneous albinism; albinistic; albino white; tyrosinase negative; white doberman; cream doberman; blue-eyed white; cornaz; partial albinism; OCA; albino doberman | True lack of pigment is rare and comes with light-sensitive eyes.
o | Vitiligo | depigmentation; leukotrichia; patchy depigmentation; white hair patches; loss of pigment; poliosis; snowflake; snowflakes; acquired white | White hairs spread across the face and body of an adult dog.
o | Merle with other markings | tri merle; blue merle and tan; blue merle tri; red merle tri; merle and white; blue merle with copper; merle with tan points; merle tan; blue merle and white; tri-color merle; tricolor merle; merle tri; slate merle and tan; merle tricolor; merle with copper points; quad merle | Marbling combined with other patterns gives breeders a long vocabulary.
o | Sooty | smutty; smut; sooty tan; dirty fawn; smutty fawn; sooty fawn | Dark hairs sprinkled through a pale coat make it look unwashed.
o | Tweed merle | tweed; patchwork merle; tweed pattern | Patches of several different shades set it apart from ordinary merle.
o | Beaver | beaver color; beaver pomeranian | Pomeranian breeders use it for a dilute brown with a taupe look.
o | Mosaicism | somatic mosaic; mosaic; mosaic coat; brindle mosaic; somatic mutation; mosaic patch; brachet | One early cell mutation can leave a patch of a different color.
o | Chimerism | chimera; chimeric; chimera coat | Two fused embryos can give one dog a coat with two sets of color genes.
o | Mismark | mismarked; mismarks; mis-mark; odd patch; mismarked coat | The breeder's word for color or white in a place the standard does not want.
o | Bend Or spot | bend-or spot; bend-or; bend-or spots; birthmark; black birthmark; black mark | A black patch on a yellow or golden retriever is a harmless birthmark.
o | Open marked | open-marked; open marked hound; open spotted | White with separate patches of color, as opposed to a solid blanket.
o | Old Spanish | old spanish points; old spanish pattern | A name from hound pedigrees that few pet owners ever hear.
o | Kiss marks | kiss spots; pips; pip; pumpkin seeds; four eyes; four-eyed; vieraugli; cheek spots | Tan dots over the eyes or on the cheeks have many pet names.
o | Rosettes | rosette; chest rosettes | Tan spots on each side of the chest on a black and tan terrier.
o | Breeching | vent spot; vent mark | Tan hair on the back of the thighs, which Manchester Terrier judges dislike.
o | Bronzing | bronze tinge; rusty black; sun bleaching; bronzing black | A reddish cast on a black coat, often blamed on sunlight.
o | Split face | split mask; half face; split-faced; head patch | One colored side and one white side make a face hard to forget.
o | Cocoa | cocoa brown; cocoa french bulldog; non-testable chocolate; coco | A second gene for brown in French Bulldogs now has its own DNA test.
o | Rojo | testable chocolate; new shade; new shade chocolate; new shade rojo; new shade isabella | Seller's names for unusual brown French Bulldogs that show rings reject.
o | Pink | hairless pink; pink french bulldog; pink frenchie | Sellers use it for albino French Bulldogs, which burn easily in the sun.
o | Cattle dog mask | half mask; double mask; single mask | Fans call a patch over one eye single and over both eyes double.
o | Root spot | tail root spot; tail spot; rump spot | A solid patch where the tail begins, often seen in Australian Cattle Dogs.
q | Panda | panda shepherd; panda german shepherd; panda white spotting; panda pattern; panda markings; panda spotting; kit mutation; panda gsd; panda coat | A white-splashed German Shepherd. The pattern was first recorded in one female in 2000, and a change in the KIT gene causes it.
x | Tabby | calico; tortie; seal point; lynx point; colorpoint; mackerel tabby; siamese; color point; torbie; chocolate point; blue point; mackerel; smoke tabby; flame point; van; himalayan | That is a cat pattern name.
x | Bay | palomino; buckskin horse; appaloosa; grulla; tobiano; cremello; perlino; overo; paint; flea-bitten gray; chubari | That is a horse color rather than a dog color.
x | Curly | wirehaired; long-haired; hairless; double coat; short-haired; smooth coat; ridgeback; corded; wire hair; silky; rough coat; powderpuff; wire coat; ridge; wavy; smooth; furnishings; long hair; feathering; wiry; fluffy coat; shaggy; short hair; wooly; topknot; fluffy; hair length; medium hair; kinky | That describes the hair's type or shape, not its color.
x | Blue eyes | wall eye; heterochromia; odd eyes; amber eyes; green eyes; eye color; parti eye; brown eyes; ear shape; walleye | That is eye color, not coat color.
x | Snow nose | pink nose; dudley nose; butterfly nose; winter nose; brown nose; red nose; blue nose; liver nose; nose color | That is the color of the nose, not of the hair.
`),
  prompt("cat-diarrhea-cause", "A cause of diarrhea in cats", "Infections, parasites, foods, drugs, poisons, tumors and diseases of other organs all count, in kittens or adults, sudden or long-lasting.", `
h | Diet change | food change; new food; sudden diet change; abrupt diet change; change in diet; switching food; change of food; rich food; wet food; diet; diet changes; canned food; fish; tuna; dry food | A new flavor in the bowl is the everyday explanation.
h | Intestinal parasites | worms; parasites; parasitism; intestinal worms; GI parasites; internal parasites; endoparasites; helminths; gastrointestinal parasites; nematodes; protozoa | The first thing a stool sample is meant to find, especially in kittens.
h | Inflammatory bowel disease | IBD; chronic enteropathy; lymphoplasmacytic enteritis; chronic inflammatory enteropathy; lymphocytic-plasmacytic enteritis; eosinophilic enteritis; inflammatory enteropathy; lymphocytic enteritis; steroid-responsive enteropathy; chronic enteritis; immunosuppressant-responsive enteropathy; eosinophilic colitis; eosinophilic gastroenteritis; granulomatous colitis; granulomatous enterocolitis; lymphoplasmacytic colitis | The diagnosis most often mentioned for a middle-aged cat with loose stool.
h | Food allergy | food intolerance; food sensitivity; adverse food reaction; dietary allergy; food hypersensitivity; protein allergy; dietary intolerance; gluten sensitivity; chicken allergy; gluten; fish allergy; gluten intolerance; cutaneous adverse food reaction; beef allergy; food-responsive diarrhea; food-responsive enteropathy; allergy; allergies | Often settled by feeding a new or hydrolyzed diet for a few weeks.
h | Hyperthyroidism | overactive thyroid; hyperthyroid; thyroid disease; thyrotoxicosis; thyroid tumor; thyroid adenoma; high thyroid | An old, skinny, hungry cat with soft stool needs its thyroid checked.
p | Tritrichomonas | tritrichomonas foetus; trichomoniasis; trich; tritrichomonas blagburni; trichomonas; trichomonosis; TF; tritrichomoniasis; trichomonads; tritrichomonosis; T. foetus | Smelly, lasting diarrhea in a young purebred cat makes this the proud guess.
m | Giardia | giardiasis; giardia duodenalis; giardia intestinalis; giardia lamblia; beaver fever; giardia felis | Kittens from shelters often carry it, sometimes without any signs.
m | Roundworms | toxocara; toxocara cati; ascarids; toxascaris; toxascaris leonina; ascariasis; ascarid; toxocariasis; round worm | Queens pass them to kittens through milk.
m | Hookworms | ancylostoma; ancylostoma tubaeforme; hookworm; ancylostomiasis; ancylostoma braziliense; uncinaria | Dark, tarry stool and pale gums are the pattern to look for.
m | Coccidia | coccidiosis; cystoisospora; isospora; cystoisospora felis; isospora felis; cystoisospora rivolta; isospora rivolta; cystoisosporiasis; isosporiasis | Mostly a problem of stressed or crowded kittens.
m | Panleukopenia | feline panleukopenia; FPV; feline parvovirus; feline distemper; parvovirus; parvo; panleuk; feline panleukopenia virus; feline infectious enteritis; panleukopaenia; cat parvo; panleucopenia; feline parvo | Unvaccinated kittens may go from well to dying in a day.
m | Feline coronavirus | coronavirus; FIP; feline infectious peritonitis; FCoV; enteric coronavirus; feline enteric coronavirus; FECV; corona | Usually mild in the gut, but a few cats later develop FIP.
m | Lymphoma | intestinal lymphoma; GI lymphoma; small cell lymphoma; alimentary lymphoma; lymphosarcoma; large cell lymphoma; gastrointestinal lymphoma; low-grade alimentary lymphoma; LGAL; low-grade intestinal T-cell lymphoma; LGITL; enteropathy-associated T-cell lymphoma; EATL | A slow, small-cell form can look just like bowel inflammation.
m | Stress | stress colitis; anxiety; stress-induced diarrhea; new home; moving; boarding; rehoming; new pet; travel; new baby; fear; environmental change; stress diarrhea; change in routine; vet visit | Some cats answer a move or a new housemate with loose stool.
m | Milk | dairy; cow's milk; lactose intolerance; lactose; dairy products; lactase deficiency; cheese; cream; milk intolerance; ice cream; yogurt | Cartoon cats love it, but many real adults cannot digest the sugar.
m | Pancreatitis | feline pancreatitis; chronic pancreatitis; acute pancreatitis; pancreatic disease; pancreatic inflammation | Signs are vague in cats, and diarrhea is only sometimes one of them.
m | Exocrine pancreatic insufficiency | EPI; pancreatic insufficiency; pancreatic enzyme deficiency; maldigestion; exocrine pancreatic failure; pancreatic exocrine insufficiency; trypsin deficiency | Greasy stool and weight loss despite eating, less famous than in shepherds.
m | Salmonellosis | salmonella; salmonella enterica; salmonella typhimurium; salmonella infection | Raw food and hunting raise the risk, and people can catch it from the litter box.
m | Antibiotics | antibiotic-associated diarrhea; clindamycin; amoxicillin; clavamox; amoxicillin-clavulanate; antibiotic; doxycycline; antibiotic-induced dysbiosis; amoxiclav; antimicrobials; marbofloxacin; cephalexin; metronidazole; tylosin | They can upset the gut bacteria while they treat something else.
m | Dietary indiscretion | garbage; spoiled food; eating garbage; garbage gut; people food; table scraps; human food; eating something bad; scavenging; trash; garbage ingestion; rotten food; bad food; food poisoning; table food; treats; too many treats; overeating; overfeeding; fatty food; overindulgence; sweets; candy; sugar; spices; spicy food; hot peppers | Cats are pickier than dogs but still raid the trash.
m | Foreign body | string; linear foreign body; hair tie; hairball; intestinal obstruction; ribbon; partial obstruction; obstruction; tinsel; foreign object; hairballs; trichobezoar; gastrointestinal foreign body; toy; partial intestinal obstruction; plastic; bowel obstruction; blockage; foreign body ingestion; thread; bones; litter ingestion; cat litter; GI obstruction | String under the tongue is the thing to look for.
m | Colitis | large bowel diarrhea; colon inflammation; chronic colitis; ulcerative colitis; large bowel disease; large intestinal inflammation; proctitis | Small, frequent, mucus-coated stool points to the colon.
m | FeLV | feline leukemia virus; feline leukemia; leukemia; feline leukemia virus infection; FeLV-associated enteritis | Weak immunity and tumors both let the bowel go wrong.
m | FIV | feline immunodeficiency virus; feline AIDS; immunodeficiency; immunosuppression; immune suppression; feline immunodeficiency; immune deficiency | Late in infection, long-term gut trouble can appear.
m | Bacterial infection | bacterial enteritis; bacteria; bacterial diarrhea; bacterial enterocolitis; enteric bacteria; bacterial gastroenteritis; infection; infectious diarrhea; infectious enteritis | A general answer, since several bacteria can be to blame.
m | Viral infection | virus; viral enteritis; viral gastroenteritis; viral diarrhea; enteric virus; viral; viruses; feline viral enteritis | A general answer that covers several gut viruses in kittens.
m | Gastroenteritis | enteritis; enterocolitis; acute gastroenteritis; hemorrhagic gastroenteritis; stomach flu; acute enteritis; inflammation; gut inflammation; acute diarrhea syndrome; acute hemorrhagic diarrhea syndrome; HGE; AHDS | A name for an inflamed gut when the trigger is unknown.
m | Medications | drugs; medication; drug reaction; medicine; drug side effect; adverse drug reaction; medication side effect; side effects; drug toxicosis; acarbose; antivirals; misoprostol; mirtazapine; potassium supplement; molnupiravir; proton pump inhibitors; omeprazole; methylcobalamin; antacid; maropitant; digoxin; orlistat; remdesivir; metformin; glipizide; cisapride; gabapentin; semintra; telmisartan; colchicine; acetaminophen; tylenol; paracetamol; metoclopramide | A new pill is always worth asking about.
m | Toxins | poison; toxin; toxin ingestion; poisoning; toxicity; toxicosis; intoxication; toxic ingestion | The gut is the first place most swallowed poisons touch.
z | Campylobacter | campylobacteriosis; campylobacter jejuni; campylobacter upsaliensis; campylobacter helveticus; campylobacter coli | Turns up in healthy cats too, so a positive test needs thought.
z | Clostridium perfringens | clostridium; clostridial enterotoxicosis; clostridia; clostridial enteritis; clostridial colitis; clostridial diarrhea; clostridial infection; clostridial overgrowth | A normal resident that may cause trouble when it makes toxin.
z | Clostridioides difficile | clostridium difficile; C diff; C. difficile; cdiff; clostridium difficile infection | Best known in human hospitals, but found in some cats as well.
z | Escherichia coli | E. coli; colibacillosis; enteropathogenic e coli; EPEC; ecoli; enterotoxigenic E. coli; adherent-invasive E. coli | Certain strains have been linked to illness in young kittens.
z | Cryptosporidium | cryptosporidiosis; cryptosporidium felis; crypto; cryptosporidium parvum | Tiny cysts are easy to miss unless a special stain is used.
z | Toxoplasmosis | toxoplasma; toxoplasma gondii; toxo | The cat is the final host, yet gut signs are uncommon and brief.
z | Tapeworms | dipylidium; taenia; dipylidium caninum; taenia taeniaeformis; tapeworm; echinococcus; diphyllobothrium; spirometra; dibothriocephalus; cestodes; zipper worm; spirometra mansonoides; cestodiasis; sparganum | Usually harmless, though the zipper worm may loosen the stool.
z | Whipworms | trichuris; trichuris felis; whipworm; trichuriasis; trichuris campanula; trichuris serrata | Common in dogs and seldom found in cats outside warm regions.
z | Threadworms | strongyloides; strongyloides stercoralis; strongyloidiasis; strongyloides tumefaciens; strongyloides felis; threadworm; strongyloides planiceps | Tiny worms that are rare in cats and more likely in warm climates.
z | Stomach worms | physaloptera; ollulanus; ollulanus tricuspis; gnathostoma; stomach worm; cylicospirura; aonchotheca putorii; capillaria; aonchotheca | Vomiting is the more usual sign, but the bowels may react too.
z | Fluke infection | flukes; intestinal flukes; alaria; liver flukes; platynosomum; lizard poisoning; platynosomum fastosum; trematodes; opisthorchis; platynosomum concinnum; liver fluke; fluke; platynosomiasis; schistosomiasis; heterophyes; metagonimus | Cats in Florida and Hawaii get one kind by eating lizards.
z | Kidney disease | chronic kidney disease; CKD; renal failure; kidney failure; uremia; renal disease; chronic renal failure; acute kidney injury; renal insufficiency; uremic gastroenteritis; AKI | Constipation is more common, but wastes in the blood irritate the gut.
z | Liver disease | cholangitis; cholangiohepatitis; hepatic lipidosis; hepatopathy; hepatitis; liver failure; bile duct obstruction; hepatic disease; fatty liver; gallbladder disease; biliary disease; cholestasis; portosystemic shunt; cirrhosis; liver shunt; cholecystitis | Too little bile reaching the gut leaves fat in the stool.
z | Intestinal cancer | cancer; adenocarcinoma; intestinal tumor; neoplasia; intestinal adenocarcinoma; colon cancer; tumor; tumors; intestinal carcinoma; bowel cancer; intestinal neoplasia; colonic adenocarcinoma; GI cancer; colorectal cancer; colonic carcinoma; leiomyosarcoma; hemangiosarcoma; gastrointestinal neoplasia; GI tumor; leiomyoma; gastrointestinal cancer | Older Siamese cats have a raised risk of small bowel carcinoma.
z | Mast cell tumor | intestinal mast cell tumor; mastocytosis; mast cell tumors; MCT; visceral mastocytosis; mast cell disease; systemic mastocytosis | Third on the list of common gut tumors in cats.
z | Protein-losing enteropathy | PLE; lymphangiectasia; intestinal lymphangiectasia; protein losing enteropathy | Much better known in dogs, and unusual in cats.
z | Dysbiosis | small intestinal bacterial overgrowth; SIBO; bacterial overgrowth; gut flora imbalance; microbiome imbalance; imbalance of gut bacteria; intestinal dysbiosis; gut flora disruption; antibiotic-responsive diarrhea; antibiotic-responsive enteropathy | The balance of gut microbes shifts and the stool loosens.
z | Cobalamin deficiency | vitamin B12 deficiency; B12 deficiency; low cobalamin; hypocobalaminemia; low B12; folate deficiency; cobalamin malabsorption; vitamin deficiency | Bowel disease lowers this vitamin, and lacking it keeps the diarrhea going.
z | Raw food diet | raw meat; raw diet; raw feeding; raw chicken; raw milk; raw food; contaminated food; undercooked meat; raw fish; contaminated water; dirty water; cat food recall; contaminated cat food; recalled food | Uncooked meat can carry several of the germs on this list.
z | Laxatives | lactulose; miralax; laxative; polyethylene glycol; hairball remedy; laxatone; petroleum jelly; enema; mineral oil; PEG 3350; stool softener; hairball gel; docusate; magnesium; hairball paste; laxative overdose; magnesium hydroxide; milk of magnesia | Constipated cats are treated so often that some overshoot.
z | NSAIDs | meloxicam; aspirin; ibuprofen; robenacoxib; metacam; onsior; naproxen; nonsteroidal anti-inflammatory drugs; NSAID toxicosis; carprofen; ketoprofen; advil | Cats clear these drugs slowly, so the gut lining may suffer.
z | Chemotherapy | chemo; chlorambucil; cyclophosphamide; vincristine; doxorubicin; radiation; radiation enteritis; lomustine; chemotherapy drugs; toceranib; palladia; radiation therapy; masitinib; antineoplastic drugs | Fast-dividing cells in the gut lining are caught in the crossfire.
z | Poisonous plants | toxic plants; houseplants; pothos; plants; philodendron; plant ingestion; poinsettia; aloe; english ivy; daffodil; plant toxicosis; tulip; sago palm; autumn crocus; cyclamen; amaryllis; dieffenbachia; holly; plant toxicity; houseplant; hyacinth; mistletoe; oleander; azalea; rhododendron; cycad; castor bean; peace lily; kalanchoe; grass; chrysanthemum; lily of the valley; eating grass; jade plant; catnip | Many a chewed houseplant ends in vomiting and loose stool.
z | Household chemicals | bleach; cleaning products; detergent; soap; disinfectant; laundry detergent; cleaners; household cleaner; benzalkonium chloride; motor oil; household toxins; paint; gasoline; petroleum distillates; fuel; chemical ingestion; glow stick; caustic; laundry pods; hydrocarbons; household cleaners; household poison | Cats lick their coats, so anything spilled on them gets swallowed.
z | Insecticides | insecticide; pesticide; permethrin; flea treatment; flea collar; pesticides; pyrethrins; flea medication; dog flea treatment; pyrethroid | Dog flea products put on a cat are a well-known mistake.
z | Rodenticide | rat poison; zinc phosphide; anticoagulant rodenticide; mouse poison; bromethalin | Some baits hurt the gut directly, while others cause bleeding into it.
z | Diabetes mellitus | diabetes; diabetic neuropathy; diabetic ketoacidosis; DKA; autonomic neuropathy; ketoacidosis | Often travels with pancreas disease, which loosens the stool.
z | Heart failure | congestive heart failure; cardiomyopathy; heart disease; hypertrophic cardiomyopathy; portal hypertension; cardiac disease; right-sided heart failure | Back pressure in the veins can make the bowel wall swell, though it is rarely noticed.
z | Sepsis | septicemia; shock; systemic infection; systemic inflammation; endotoxemia; SIRS; septic shock; bacteremia | A gravely ill cat may lose fluid through the gut as well.
z | Intussusception | telescoping bowel; cecal inversion; intestinal intussusception; telescoping intestine; cecocolic intussusception | Think of it in a kitten with worms and a sausage-shaped lump.
z | Kitten formula or hand rearing | milk replacer; overfeeding kittens; formula; bottle feeding; KMR; overfed kitten; kitten milk replacer; formula change; hand rearing; kitten milk; improper formula; hand-feeding; kitten formula; kitten formula overfeeding; overfeeding formula | Orphans fed too much or too strong a mix soon get runny stool.
z | Idiopathic | unknown; idiopathic diarrhea; idiopathic enteritis; unknown cause; idiopathic colitis; undiagnosed; idiopathic chronic diarrhea; nonspecific diarrhea | Sometimes every test is normal and the stool is still soft.
z | Heavy metals | heavy metal toxicosis; lead; lead toxicosis; arsenic; arsenic toxicosis; zinc; zinc toxicosis; mercury; iron; iron toxicosis; iron supplement; thallium; lead poisoning | Lead paint, zinc coins and arsenic baits all irritate the bowel lining.
z | Vitamin D toxicosis | cholecalciferol; vitamin D; hypervitaminosis D; vitamin D overdose | Too much raises blood calcium and upsets the whole gut.
z | Antifreeze | ethylene glycol; ethylene glycol toxicosis | Gut upset comes early, and kidney failure soon follows.
z | Essential oils | tea tree oil; potpourri; liquid potpourri; diffuser oils | Cats break down these plant compounds poorly.
z | Organophosphates | organophosphate toxicosis; carbamate; carbamates; organophosphorus; malathion | Drooling, tiny pupils and diarrhea come from overexcited nerves.
z | Poor blood flow to the gut | poor blood flow; ischemia; intestinal ischemia; mesenteric ischemia; aortic thromboembolism; saddle thrombus; mesenteric thrombosis; intestinal infarction | A clot or low blood pressure starves the bowel lining, which then leaks.
z | Peritonitis | septic peritonitis; abdominal infection; abdominal abscess; pancreatic abscess | Inflammation around the bowel upsets the bowel itself.
z | Pyometra | uterine infection; infected uterus | An infected uterus in an unspayed queen makes the whole cat sick.
z | Anaphylaxis | allergic reaction; anaphylactic shock; vaccine reaction; vaccine; vaccination; vaccines | A severe allergic reaction can hit the gut within minutes.
z | Fiber | too much fiber; excess fiber; high-fiber diet; psyllium; pumpkin; metamucil; low-fiber diet; fiber supplement | The amount and type of fiber both change the stool.
z | Weaning | early weaning; weaning diarrhea; kitten weaning | New food and fading milk immunity arrive at the same time.
z | Irritable bowel syndrome | IBS; irritable bowel; functional diarrhea | A label borrowed from human medicine and used only when tests find nothing.
z | Lilies | lily; lily toxicosis; easter lily; lily poisoning | Kidney failure is the great danger, but the gut is upset first.
z | Onions or garlic | onion; onions; garlic; onion toxicosis; garlic toxicosis; chives | They are better known for breaking up red blood cells.
z | SGLT2 inhibitors | velagliflozin; bexagliflozin; bexacat; senvelgo; SGLT2 inhibitor; sglt-2 inhibitor | Loose stool is a listed side effect of these newer diabetes drugs.
z | Methimazole | felimazole; tapazole; thyroid medication | Gut upset is a common reason to change how this thyroid drug is given.
z | Immunosuppressive drugs | cyclosporine; atopica; mycophenolate; steroids; prednisolone | Atopica labels list vomiting and diarrhea among the common side effects.
z | Dewormers | dewormer; fenbendazole; praziquantel; deworming; anthelmintics | The stool may loosen for a day while the worms clear out.
z | Triaditis | feline triad; feline triaditis; triad disease | Liver, pancreas and bowel are inflamed together in some cats.
z | Malabsorption | malabsorption syndrome; villous atrophy | Nutrients pass straight through and pull water along with them.
z | Intestinal polyp | polyps; intestinal polyps; adenomatous polyps; duodenal polyp; polyp | These benign growths in the duodenum are seen most in Asian breeds.
z | Slug bait | metaldehyde; snail bait; metaldehyde toxicosis | Shaking and overheating follow soon after the gut signs.
o | Addison's disease | hypoadrenocorticism; addisons; adrenal insufficiency; hypoadrenal | Very rare in cats, though every dog-trained vet will think of it.
o | Histoplasmosis | histoplasma; histoplasma capsulatum; histo | River valleys of the central US are where this fungus is common.
o | Pythiosis | pythium; pythium insidiosum; oomycosis; oomycete | A water mold from the Gulf Coast that thickens the gut of dogs far more often.
o | Other enteric viruses | kobuvirus; bocavirus; feline kobuvirus; reovirus; feline bocavirus; enterovirus; adenovirus; feline chaphamaparvovirus; chaphamaparvovirus; covid; COVID-19; SARS-CoV-2 | Found in stool surveys of kittens, sometimes without proof of harm.
o | Other gut bacteria | providencia; aeromonas; plesiomonas; brachyspira; enterococcus; enterococcus hirae; providencia alcalifaciens; spirochetes; plesiomonas shigelloides; spirochetosis; aeromonas hydrophila | Stool cultures now and then grow a less famous germ.
o | Helicobacter | helicobacter pylori; helicobacter gastritis; helicobacter felis | Spiral stomach bacteria are common, and their role in illness is unclear.
o | Mycobacterial infection | mycobacterium bovis; mycobacteriosis; intestinal tuberculosis; mycobacterium microti; mycobacterium; mycobacterium avium; TB; MAC infection; mycobacteria; tuberculosis; feline tuberculosis | Cats in parts of Britain pick it up from prey or raw meat.
o | Gastrointestinal eosinophilic sclerosing fibroplasia | FGESF; feline gastrointestinal eosinophilic sclerosing fibroplasia; GESF; eosinophilic sclerosing fibroplasia | A hard gut mass that looks like cancer but is made of inflammation and scar.
o | Neuroendocrine tumor | carcinoid; VIPoma; APUDoma; hormone-secreting tumor; intestinal carcinoid; endocrine tumor; neuroendocrine carcinoma | Rare tumors of hormone cells can speed up the bowel.
o | Dysautonomia | key-gaskell syndrome; feline dysautonomia; key gaskell; feline autonomic dysfunction | Failing gut nerves more often cause constipation, but some cats have the reverse.
o | Intestinal surgery | bowel resection; intestinal resection; subtotal colectomy; colectomy; abdominal surgery; surgery; enterectomy | Removing the colon for severe constipation brings weeks of loose stool.
o | Overflow diarrhea | constipation; megacolon; fecal impaction; obstipation; overflow; impaction; paradoxical diarrhea; constipation overflow; fecal overflow; colonic impaction | Liquid stool can slip past a hard plug and fool the owner.
o | Other protozoa | balantidium; sarcocystis; hammondia; blastocystis; besnoitia; leishmaniasis; hammondia hammondi; sarcocystosis; balantidiasis; leishmania; pentatrichomonas; pentatrichomonas hominis | Several lesser one-celled parasites turn up in cat stool, not always with proof of harm.
o | Heat stroke | heatstroke; hyperthermia; heat exhaustion; overheating; heat stress | Damage to the gut lining follows when a cat badly overheats.
o | Snakebite or other venom | snake envenomation; spider bite; black widow; scorpion sting; venom; bufo toad; cane toad; brown recluse; snakebite; snake bite; toad; toad toxicosis | Bites, stings and toads can all upset a cat's stomach and bowels.
o | Chocolate | chocolate toxicosis | Cats cannot taste sweetness, so this is more often a dog's mistake.
o | Unbalanced food | poor-quality food; expired food; low-quality food; malnutrition; vegetarian diet; supplements; poor nutrition; vegan diet; poor diet; starvation | Poor ingredients and home recipes can leave the stool soft.
o | Fungal infection | systemic fungal infection; fungal enteritis; mycotic enteritis; fungal enterocolitis; mycosis; candidiasis; candida; yeast; yeast infection; cryptococcosis; aspergillosis; blastomycosis; mucormycosis; coccidioidomycosis; fungus | Apart from histoplasmosis, fungi seldom reach the bowel of a cat.
o | Rotavirus | feline rotavirus; rotaviral enteritis | Better known in foals and calves, but found in kittens too.
o | Astrovirus | feline astrovirus | Star-shaped under the microscope and found in kitten stool.
o | Norovirus | feline norovirus | The cruise-ship germ has a feline relative.
o | Torovirus | toroviruses; torovirosis; toroviral; torovirus infection | Linked with cats whose diarrhea came along with protruding third eyelids.
o | Calicivirus | feline calicivirus; FCV; vs-FCV; virulent systemic calicivirus | Best known for mouth ulcers, though harsh strains can affect the whole body.
o | Avian influenza | bird flu; H5N1; influenza; flu | Raw poultry and raw milk have carried the virus to pet cats.
o | Yersiniosis | yersinia; yersinia pseudotuberculosis; yersinia enterocolitica; pseudotuberculosis | Hunting rodents and birds exposes cats to it.
o | Plague | yersinia pestis; feline plague | Swollen lymph nodes are the classic sign, but the gut can be involved.
o | Tularemia | francisella; francisella tularensis; rabbit fever | Cats usually catch it from rabbits and rodents.
o | Tyzzer's disease | bacillus piliformis; clostridium piliforme; tyzzers | A rodent germ that rarely strikes kittens, attacking gut and liver.
o | Anaerobiospirillum | anaerobiospirillosis | A spiral bacterium found in a few cats with severe bowel inflammation.
o | Gastritis | stomach inflammation; duodenitis | Vomiting comes first, though the trouble may extend into the bowel.
o | Gastrointestinal ulcer | gastric ulcer; stomach ulcer; gastrointestinal ulceration; ulcers; ulcer; gastric ulceration; intestinal ulcer; GI ulcer; duodenal ulcer | Bleeding high in the gut turns the stool black.
o | Hypereosinophilic syndrome | hypereosinophilia; HES | Eosinophils flood many organs, and the gut is a favorite target.
o | Gastrinoma | zollinger-ellison syndrome; zollinger ellison | A tumor that makes acid-raising hormone and burns the gut.
o | Pancreatic cancer | pancreatic tumor; pancreatic adenocarcinoma; pancreatic carcinoma | It can block or destroy the supply of digestive enzymes.
o | Motility disorder | altered gut motility; hypermotility; ileus; autonomic dysfunction | Food that moves too fast is not absorbed in time.
o | Short bowel syndrome | short gut syndrome; short bowel; short gut | Too little intestine is left to absorb a normal meal.
o | Intestinal stricture | stricture; intestinal fibrosis; bowel stricture | Only liquid can squeeze past a scarred, narrow stretch of bowel.
o | Amebiasis | entamoeba histolytica; amoebiasis; entamoeba; amoeba; ameba | A human parasite that cats have picked up now and then.
o | Microsporidia | microsporidiosis; enterocytozoon; encephalitozoon; enterocytozoon bieneusi | Tiny spore-forming relatives of fungi have been found in cat stool.
o | Mushrooms | mushroom; mushroom toxicosis; amanita; toadstools | Many toxic kinds upset the gut long before they harm the liver.
o | Blue-green algae | algae; cyanobacteria; algal bloom | Scummy pond water can sicken any animal that laps it.
o | Mold toxins | mycotoxins; mycotoxin; moldy food; aflatoxin; aflatoxicosis | Spoiled grain has led to more than one pet food recall.
o | Eating insects | insect ingestion; insect; bug ingestion; eating bugs; caterpillar | Some beetles and caterpillars carry irritating chemicals.
o | Caffeine | coffee; tea; coffee grounds; energy drink; caffeine toxicosis | Tea bags and coffee grounds hold more than cats can handle.
o | Nicotine | tobacco; vape; cigarettes; nicotine toxicosis | Vaping liquid is concentrated and easy to lick off a paw.
o | Alcohol | ethanol; alcohol toxicosis; beer | Raw bread dough makes it inside the stomach.
o | Cannabis | marijuana; THC; CBD; cannabidiol; cannabis toxicosis; edibles | Wobbling and sleepiness are more usual, but gut upset occurs.
o | Sugar-free sweeteners | xylitol; sorbitol; artificial sweetener; sugar alcohols | Sugar alcohols pull water into the bowel.
o | Grapes or raisins | grapes; raisins; grape toxicosis; raisin toxicosis; currants | A famous dog poison that is poorly studied in cats.
o | Salt poisoning | salt; salt toxicosis; hypernatremia | Homemade play dough and salt used to induce vomiting are known sources.
o | Fish oil or other fats | fish oil; omega-3 supplement; olive oil; coconut oil; fish oil supplement; high-fat diet; too much fat | More fat than the gut can absorb stays in the stool.
o | Too much carbohydrate | high-carb food; carbohydrate intolerance; high carbohydrate diet; starch intolerance; carbohydrates; starch | Cats make few starch-digesting enzymes.
o | Food additives | carrageenan; food coloring; preservatives; gums | Thickeners in canned food are a frequent suspect.
o | Refeeding syndrome | refeeding | Starved cats fed too quickly run into mineral shifts and loose stool.
o | Eating prey | prey; hunting; hunting mice; eating mice; eating a mouse; eating rodents; rodents; eating a dead animal | A wild mouse can bring worms, bacteria and toxins in one bite.
q | Songbird fever | eating wild birds; wild birds; eating birds; bird hunting; hunting birds; bird feeder; eating a bird; song bird fever; eating songbirds | The nickname for Salmonella caught from sick birds, often around crowded feeders. Cats that catch them can get fever and bloody diarrhea.
x | Loperamide | kaolin; imodium; pepto-bismol; kaopectate; smectite; crofelemer | That is given to slow or firm up diarrhea.
x | Dehydration | weight loss; blood in stool; mucus; vomiting; flatulence; tenesmus; poor appetite; lethargy; matted fur; hematochezia; melena; hypokalemia; anorexia | That goes along with diarrhea or results from it, rather than causing it.
x | Bovine viral diarrhea | canine distemper; winter dysentery; potomac horse fever; salmon poisoning; cholera; lundehund syndrome; hog cholera; swine dysentery; marek's disease | That is a disease of other species and is not a cause in cats.
x | Ringworm | asthma; ear mites; feline lower urinary tract disease; cataracts; arthritis; UTI; cat scratch disease; dermatophytosis | That does not affect the bowels.
`),
  prompt("horse-diarrhea-cause", "A cause of diarrhea in horses or foals", "Infections, parasites, feeds, drugs, poisons, tumors and diseases of other organs all count, at any age. Loose manure from a normal foal event counts too.", `
h | Salmonellosis | salmonella; salmonella enterica; salmonella typhimurium; equine salmonellosis; salmonella infection; salmonella enteritis | The reason a horse with loose manure is walked straight to isolation.
h | Parasites | worms; intestinal parasites; parasitism; internal parasites; endoparasites; helminths; worm burden; nematodes; intestinal worms; poor deworming; parasite infection | Owners and vets alike ask about deworming history first.
h | Colitis | enterocolitis; typhlocolitis; acute colitis; colitis X; undifferentiated colitis; typhlitis; colon inflammation; enteritis; equine colitis; inflammation; acute enterocolitis; undifferentiated diarrhea; idiopathic colitis; hemorrhagic colitis; gastroenteritis; inflamed colon; necrotizing colitis; chronic colitis | The everyday word for an inflamed large bowel, whatever the trigger.
h | Diet change | feed change; lush pasture; spring grass; new hay; rich hay; sudden feed change; alfalfa hay; grass; alfalfa; new feed; abrupt diet change; change in feed; lush grass; rich pasture; spring pasture; change in diet; feed changes; new pasture; hay change; hay; diet; dietary change; pasture change; green grass; rich alfalfa; alfalfa pasture | Cow-pie manure in April often means nothing more than new grass.
h | Antibiotics | antibiotic-associated diarrhea; antimicrobials; lincomycin; clindamycin; erythromycin; antibiotic colitis; tetracycline; oxytetracycline; antibiotic-associated colitis; doxycycline; enrofloxacin; penicillin; ceftiofur; trimethoprim sulfa; macrolides; clarithromycin; azithromycin; antimicrobial-associated colitis; antibiotic; tylosin; florfenicol; SMZ; antimicrobial treatment; lincosamides; sulfonamides; rifampin; TMS; metronidazole; gamithromycin; tilmicosin; antibiotic therapy; trimethoprim-sulfamethoxazole | Some of these are so risky for the equine colon that students memorize them.
p | Potomac horse fever | PHF; neorickettsia risticii; equine monocytic ehrlichiosis; ehrlichia risticii; neorickettsia; neorickettsia findlayensis; neorickettsiosis; mayflies; equine neorickettsiosis; caddisflies; equine ehrlichial colitis; mayfly; ehrlichial colitis; aquatic insects; shasta river crud; caddis flies; mayfly ingestion | A summer disease from swallowed mayflies is hard to forget.
m | Small strongyles | cyathostomins; cyathostominosis; larval cyathostominosis; cyathostomes; small strongyle; encysted small strongyles; cyathostomiasis; redworms; small redworm; larval cyathostomiasis; encysted cyathostomins; cyathostominae | Thousands of larvae can burst out of the gut wall at once.
m | Clostridioides difficile | clostridium difficile; C diff; C. difficile; cdiff; clostridioides; C diff colitis | A hospital hazard, often after antibiotics.
m | Clostridium perfringens | clostridial enterocolitis; clostridium; clostridia; clostridial colitis; clostridium perfringens type C; clostridial diarrhea; clostridial infection; clostridiosis; clostridium perfringens type A; clostridial enteritis; NetF; clostridial enterotoxemia; clostridial enterotoxicosis; enterotoxemia; necrotizing enterocolitis; C perfringens; beta toxin; hemorrhagic enterocolitis; necrotizing enteritis; clostridial necrotizing enteritis | Bloody diarrhea in a newborn foal puts this near the top.
m | Rotavirus | equine rotavirus; rotavirus A; rotaviral diarrhea; rotavirus B; rotavirus infection; foal rotavirus; equine rotavirus A | The best-known contagious scour on breeding farms.
m | Coronavirus | equine coronavirus; ECoV; equine enteric coronavirus; ECov infection; beta coronavirus; coronaviral enteritis; equine corona | Fever and a poor appetite are more reliable signs than the loose manure.
m | Foal heat diarrhea | foal heat; foal heat scours; nine-day scours; foal scours; ninth day scours; 9 day scours; scours; foal heat scour; normal foal diarrhea; transitional diarrhea | It comes at about the time the mare returns to heat, and is not caused by it.
m | Sand | sand enteropathy; sand ingestion; sand colitis; sand accumulation; sand colic; sandy soil; sand impaction; sand enteritis; gravel; dirt ingestion; geosediment | Horses on bare sandy ground swallow enough to scrape the colon.
m | NSAIDs | phenylbutazone; bute; NSAID toxicosis; flunixin; banamine; nonsteroidal anti-inflammatory drugs; phenylbutazone toxicosis; NSAID colitis; flunixin meglumine; ketoprofen; firocoxib; NSAID-induced colitis; NSAID; bute toxicosis; NSAID enteropathy; NSAID overdose; meloxicam; equioxx; previcox; aspirin | Bute given too long or in too high a dose is the classic story.
m | Stress | trailering; travel; anxiety; showing; transport; nerves; excitement; shipping; nervousness; transport stress; hauling; shipping stress; excited horse; competition; separation anxiety; stress diarrhea; surgery stress; weaning; hospitalization; hospital stay; nervous horse; nervous manure | Plenty of horses pass loose manure on the trailer or at the show.
m | Grain overload | carbohydrate overload; grain engorgement; starch overload; too much grain; high-starch diet; carbohydrate engorgement; overeating grain; lactic acidosis; feed room break-in; excess grain; feed overload; soluble carbohydrate overload; grain; hindgut acidosis; overfeeding; fructan; fructans; fructan overload; corn; apples; hindgut acidosis syndrome; sugar; sweet feed; too many treats; overeating; too many apples | One open feed-room door can lead to diarrhea and then founder.
m | Gastric ulcers | equine gastric ulcer syndrome; EGUS; gastroduodenal ulcers; gastroduodenal ulcer disease; ulcers; stomach ulcers; gastroduodenal ulceration; duodenal ulcer; squamous ulcers; GDUD | Foals with ulcers may have loose stool, grind their teeth and lie on their backs.
m | Strongyloides | strongyloides westeri; threadworm; threadworms; strongyloidiasis; strongyloidosis; milk threadworms | Foals swallow the larvae in the mare's milk.
m | Large strongyles | strongylus vulgaris; strongyles; bloodworms; strongylosis; strongylus; verminous arteritis; strongylus edentatus; thromboembolic colic; strongylus equinus; strongyle; large redworm; verminous mesenteric arteritis; bloodworm; large strongyle | Now uncommon, but their larvae once clogged many gut arteries.
m | Lawsonia | lawsonia intracellularis; proliferative enteropathy; equine proliferative enteropathy; EPE; proliferative enteritis; proliferative ileitis | A weanling with a potbelly and very low blood protein fits the picture.
m | Inflammatory bowel disease | IBD; granulomatous enteritis; eosinophilic enteritis; lymphocytic-plasmacytic enterocolitis; eosinophilic enterocolitis; chronic inflammatory bowel disease; infiltrative bowel disease; multisystemic eosinophilic epitheliotropic disease; lymphoplasmacytic enteritis; MEED; granulomatous enterocolitis; idiopathic focal eosinophilic enteritis; infiltrative disease; diffuse eosinophilic enteritis; lymphocytic plasmacytic enteritis; crohn's disease; eosinophilic colitis; basophilic enterocolitis | Weight loss is usually noticed before the manure changes.
m | Toxins | toxicosis; poison; poisoning; toxin; toxicity; toxin ingestion; intoxication; toxic feed; toxic ingestion | Feeds, plants and chemicals each have their own entries as well.
m | Sepsis | neonatal sepsis; septicemia; foal sepsis; neonatal septicemia; bacteremia; endotoxemia; septic shock; SIRS; systemic infection; actinobacillus; joint ill; navel ill; actinobacillus equuli; septic foal; sleepy foal disease; systemic inflammatory response syndrome | In a newborn foal, loose manure may be the first clue to a blood infection.
m | Bacterial infection | bacterial enteritis; bacteria; bacterial enterocolitis; bacterial colitis; infectious diarrhea; infection; infectious colitis; bacterial diarrhea; bacterial gastroenteritis; infectious enteritis | The broad answer that takes in the most feared causes.
m | Viral infection | virus; viral enteritis; viral diarrhea; viruses; viral gastroenteritis; viral; enteric virus | The broad answer behind many farm-wide foal outbreaks.
m | Right dorsal colitis | RDC; hindgut ulcers; colonic ulcers; colonic ulceration; right dorsal ulcerative colitis | Pain relievers can ulcerate this one bend of the colon in particular.
z | Ascarids | parascaris; parascaris equorum; roundworms; parascaris univalens; ascariasis; ascarid; ascarid infection; ascarid impaction; roundworm | More likely to block a weanling's gut than to loosen it.
z | Tapeworms | anoplocephala perfoliata; anoplocephala; tapeworm; anoplocephala magna; anoplocephaliasis; cestodes; paranoplocephala; anoplocephalosis; anoplocephaloides mamillana | They crowd around the ileocecal opening and more often cause colic.
z | Other gut parasites | pinworms; bots; gasterophilus; oxyuris equi; stomach worms; habronema; oxyuris; pinworm; triodontophorus; trichostrongylus; probstmayria; trichostrongylus axei; bot flies; botfly larvae | Several lesser parasites are blamed now and then, seldom with proof.
z | Escherichia coli | E. coli; colibacillosis; enterotoxigenic e coli; ETEC; enteropathogenic e coli; ecoli; EPEC; E coli diarrhea | Important in calves and piglets, but hard to prove as a cause in foals.
z | Cryptosporidiosis | cryptosporidium; crypto; cryptosporidium parvum | Foals can pass it on to the student who treats them.
z | Rhodococcus equi | rhodococcus; rhodococcal enterocolitis; rattles; R. equi; prescottella; abdominal rhodococcosis; prescottella equi; rhodococcus hoagii; prescotella | Famous for foal pneumonia, it also attacks the bowel.
z | Giardia | giardiasis; giardia duodenalis; giardia lamblia | Found in healthy horses too, so its importance is often doubted.
z | Milk or lactose intolerance | lactose intolerance; milk replacer; overfeeding milk; lactase deficiency; milk; too much milk; excess milk; nutritional diarrhea; formula; cow's milk; milk overfeeding; overfed foal; secondary lactose intolerance; orphan foal; lactose; bucket feeding; milk replacer diarrhea; lactose maldigestion; milk intolerance | Damaged foal gut may lose the enzyme that splits milk sugar.
z | Eating manure or bedding | coprophagy; pica; eating manure; eating dirt; foal eating manure; eating bedding; bedding ingestion; geophagia; straw; shavings | Curious foals sample everything as their gut flora develops.
z | Perinatal asphyxia | neonatal maladjustment syndrome; dummy foal; hypoxic-ischemic encephalopathy; asphyxia; hypoxia; HIE; perinatal asphyxia syndrome; asphyxia-associated enteropathy; hypoxic gut injury; hypoxic-ischemic enteropathy; red bag delivery | A gut starved of oxygen during birth may slough and leak.
z | Meconium impaction | retained meconium; meconium | The first dark manure can block a foal, with loose milk manure following behind.
z | Lymphoma | lymphosarcoma; intestinal lymphoma; alimentary lymphoma; GI lymphoma; intestinal lymphosarcoma | Weight loss, low protein and thick bowel walls raise the suspicion.
z | Dysbiosis | altered gut flora; microbiome disruption; abnormal fermentation; hindgut imbalance; hindgut dysbiosis; gut flora imbalance; dysfermentation; microbiome imbalance | The fermenting microbes of the big colon are easily thrown off balance.
z | Dental disease | bad teeth; poor teeth; dental problems; poor chewing; missing teeth; worn teeth; tooth problems; old age; EOTRH; poor dentition | Old horses that cannot grind hay send long fibers to the colon.
z | Poor-quality feed | moldy hay; coarse hay; spoiled feed; moldy feed; spoiled hay; mold; round bales; mouldy hay; too much fiber; poor hay; low-fiber diet; low-quality hay; bad hay; poor-quality hay; high-fiber diet; wet hay; lack of forage; grass clippings; stemmy hay; lawn clippings; moldy grain; beet pulp; contaminated feed | Older horses often react to moldy or stemmy hay.
z | Oil or fat | oil; high-fat diet; corn oil; mineral oil; vegetable oil; rice bran; fat; excess fat; too much oil; linseed oil; too much fat; oil supplement | Oil added too fast slips through and greases the manure.
z | Laxatives | epsom salt; magnesium sulfate; cathartics; dioctyl sodium sulfosuccinate; DSS; saline cathartic; laxative; epsom salts; osmotic laxatives; sodium sulfate; glauber's salt; cathartic; docusate; castor oil; osmotic laxative; lactulose; docusate sodium | Impactions are treated until the manure turns to soup.
z | Medications | guaifenesin; misoprostol; chemotherapy; imidocarb; drugs; drug side effect; medication; omeprazole; toltrazuril; ponazuril; pergolide; imidocarb dipropionate; colchicine; caffeine | Any new drug deserves a look when manure turns loose.
z | Peritonitis | abdominal abscess; intra-abdominal abscess; ruptured bowel; abdominal infection; intraabdominal abscess; ruptured bladder; bastard strangles; internal abscess; intestinal perforation; abdominal adhesions; intestinal rupture; septic peritonitis; uroperitoneum; mesenteric abscess; uroabdomen; actinobacillus peritonitis; abscess | Inflammation outside the bowel can still upset what is inside.
z | Liver disease | chronic liver disease; liver failure; hepatic disease; hepatitis; cholelithiasis; hepatopathy; theiler's disease; cholangiohepatitis; gallstones; hepatic failure; serum hepatitis; cirrhosis; equine parvovirus; portosystemic shunt; congenital portosystemic shunt | Long-standing liver trouble is on the list for chronic loose manure.
z | Hyperlipemia | hyperlipidosis; hepatic lipidosis; hyperlipidemia; fatty liver; equine hyperlipemia; hyperlipaemia | A sick miniature horse or pony that stops eating floods its blood with fat.
z | Kidney disease | renal failure; kidney failure; uremia; chronic renal failure; acute kidney injury; renal disease; chronic kidney disease; AKI; azotemia | Wastes that build up in the blood may ulcerate the gut.
z | Colic |  | Horses with an inflamed bowel often show belly pain and loose manure together.
z | Protein-losing enteropathy | lymphangiectasia; protein losing enteropathy; intestinal lymphangiectasia; PLE | A leaky gut wall loses protein, so the belly and legs swell.
z | Other gut viruses | parvovirus; equine torovirus; berne virus; torovirus; bredavirus; norovirus; picobirnavirus; astrovirus; equine astrovirus; calicivirus; kobuvirus; small round viruses | Surveys of foal manure find several more viruses, not all of them harmful.
z | Weak immunity | immunodeficiency; common variable immunodeficiency; immune deficiency; immunosuppression; CVID; agammaglobulinemia; selective IgM deficiency; steroids; dexamethasone; corticosteroids; immune suppression | Without strong defenses, a horse cannot clear ordinary gut germs.
z | Aeromonas | aeromonas hydrophila; aeromonads; aeromonas infection | Grown from manure at times, though its exact role is unclear.
z | Other bacteria | listeria; yersinia; paeniclostridium sordellii; yersinia pseudotuberculosis; clostridium sordellii; brachyspira; clostridium cadaveris; brachyspira pilosicoli; klebsiella; klebsiella pneumoniae; streptococcus; intestinal spirochetosis; streptococcus equi; ehrlichia; strangles; anaplasma phagocytophilum; spirochetes; listeriosis; yersiniosis; staphylococcus; MRSA; methicillin-resistant staphylococcus aureus; anaplasmosis; helicobacter; helicobacter equorum; corynebacterium pseudotuberculosis; anaplasma; ehrlichiosis | Labs find many less famous germs, some only in foals.
z | Oak toxicosis | acorns; oak; acorn; quercus; acorn toxicosis; oak leaves; tannins; oak buds; tannic acid; acorn poisoning | Fallen acorns in autumn injure both gut and kidneys.
z | Hoary alyssum | berteroa incana; hoary alyssum toxicosis; alyssum; berteroa | This hay weed is better known for swollen legs and fever.
z | Castor bean | ricin; ricinus communis; castor beans; castor bean toxicosis; ricinus; castor seed; lectin; castor oil plant | The same seed that yields ricin inflames the horse's gut.
z | Toxic plants | poisonous plants; plant toxicosis; jimsonweed; weeds; plant toxicity; plants; pokeweed; thorn apple; datura; st john's wort; toxic weeds; corn cockle; horsetail; hypericum; scouring rush; field bindweed; box; morning glory; horse chestnut; bindweed; boxwood; larkspur; rhubarb; privet; buckeye; ragwort; marsh marigold; white snakeroot; lantana; sorghum; mustard; dock; pokeberry; bouncing bet; water hemlock; onions; death camas; mustard seed; mustards; wild mustard; spurge; dog's mercury; sneezeweed; leafy spurge; pennycress; euphorbia; veratrum; false hellebore; hellebore; colocynth; plant poisoning; cucurbits; field pennycress; daphne; meadow saffron; autumn crocus; colchicum; plant ingestion; toxic plant; foxglove; digitalis; milkweed; dogbane; lily of the valley; summer pheasant's eye; adonis; pheasant's eye; purging nut; jatropha; crown of thorns; precatory bean; rosary pea | Hungry horses on weedy pasture taste what they would normally leave.
z | Mycotoxins | aflatoxin; mycotoxicosis; vomitoxin; ergot; trichothecenes; T-2 toxin; mold toxins; fumonisin; deoxynivalenol; mycotoxin; stachybotrys; aflatoxicosis; stachybotryotoxicosis; endophyte; fescue | Mold poisons in grain or hay are often suspected and seldom proven.
z | Heavy metals | mercury; lead; heavy metal toxicosis; zinc; copper; iron; mercury toxicosis; iron toxicosis; lead toxicosis; copper toxicosis; mercuric blister; ferrous fumarate; cadmium; thallium; molybdenum | Mercury blisters and lead from smelters are the textbook sources.
z | Organophosphates | carbamates; insecticide; organophosphate toxicosis; pesticide; dichlorvos; trichlorfon; pesticides; OP toxicosis; insecticides; organophosphate dewormer; carbamate; carbamate toxicosis; malathion; coumaphos; organophosphorus; cholinesterase inhibitors | Older bot dewormers belonged to this gut-stirring group.
z | Monensin | ionophores; rumensin; ionophore toxicosis; cattle feed; salinomycin; lasalocid; monensin toxicosis; ionophore; medicated cattle feed; chicken feed; narasin; poultry feed | Cattle feed additive that mainly wrecks the horse's heart.
z | Other chemicals | propylene glycol; amitraz; nicotine; ethylene glycol; petroleum; pentachlorophenol; carbon tetrachloride; antifreeze; fertilizer; turpentine; phenothiazine; urea; chlorate; paraquat; crude oil; kerosene; phenol; herbicide; metaldehyde; bleach; creosote; petroleum products; cholecalciferol; vitamin D; oil spill; disinfectant; diesel; motor oil; wood preservative; chlorinated hydrocarbons; household chemicals; snail bait; vitamin d toxicosis; slug bait; herbicides; fertiliser; nitrates; nitrate poisoning | A bottle mix-up or tipped barrel is usually how it happens.
z | Bad water | contaminated water; dirty water; pond water; brackish water; stagnant water; water quality; salty water; cold water; water change | Dirty, salty or suddenly different water can upset the gut.
z | Food allergy | allergy; food intolerance; gluten; gluten sensitivity; feed allergy; food sensitivity; adverse food reaction; feed intolerance; soy; gluten enteropathy; allergies | Suspected often by owners, and only rarely shown to be true.
z | Heat stroke or exhaustion | exhaustion; heat stress; heatstroke; exhausted horse syndrome; hyperthermia; heat exhaustion; heat stroke | An overheated endurance horse may injure its bowel lining.
z | Failure of passive transfer | FPT; lack of colostrum; no colostrum; failure of transfer of passive immunity | A foal that misses early colostrum has little defense against gut germs.
z | Coccidia | eimeria leuckarti; eimeria; coccidiosis | Its big dark oocysts are often found in foals that are perfectly well.
z | Flukes | liver fluke; fasciola hepatica; fascioliasis; fasciola; gastrodiscus; gastrodiscus aegyptiacus; gastrodiscosis; fluke | Horses sharing wet pasture with sheep or cattle may pick them up.
z | Prematurity | premature foal; dysmature foal; immature foal | An early foal's gut may not be ready for milk.
z | Enemas | enema; repeated enemas; enema irritation; phosphate enema | Too many can leave the rectum of a newborn foal irritated.
z | Free fecal water syndrome | free fecal water; fecal water syndrome; free fecal liquid; fecal water; FFW; FFWS | Liquid runs out before, during or after manure that is otherwise normal.
z | Idiopathic | unknown; idiopathic diarrhea; chronic idiopathic diarrhea; unknown cause; chronic diarrhea of unknown cause; irritable bowel | Some long-lasting cases never get a better explanation.
z | Haylage or silage | haylage; silage; fermented feed; fermented forage; wrapped forage; wet feed | Some horses pass loose manure on wrapped forage and firm up on dry hay.
z | Supplements | electrolytes; magnesium; magnesium oxide; probiotics; electrolyte overdose; mineral supplement; psyllium; bran mash; bran; chia; flax | Magnesium and salts draw water into the bowel.
z | Too much protein | excess protein; protein excess; high-protein diet; too much alfalfa | Rich legume hay is the usual suspect when owners give this answer.
z | Fluid therapy | enteral fluids; overhydration; nasogastric fluids; tubing with fluids | Gallons given by stomach tube come out the other end.
z | Reserpine | serpasil | An old long-acting calming drug that is notorious for loose manure.
z | Prostaglandin | cloprostenol; dinoprost; lutalyse; estrumate; prostaglandin F2 alpha; prostaglandins | Sweating and loose manure soon follow the shot used to bring mares into heat.
z | Prokinetic drugs | neostigmine; metoclopramide; bethanechol; cisapride; prokinetics; prokinetic; parasympathomimetics; pilocarpine | They are meant to push a lazy gut along.
z | Dewormers | dewormer; anthelmintics; deworming; moxidectin; levamisole; fenbendazole; ivermectin | Killing many worms at once can inflame the gut wall.
z | Anaphylaxis or drug reaction | anaphylaxis; allergic reaction; vaccine reaction; vaccination; vaccines; drug reaction; angioedema; hypersensitivity | A severe reaction can empty the bowel within minutes.
z | Tyzzer's disease | clostridium piliforme; tyzzers; bacillus piliformis | It kills young foals so fast that liver failure often overshadows the gut.
z | Heart failure | congestive heart failure; right heart failure; heart disease | Back pressure in the veins makes the bowel wall swell.
z | Poor blood flow to the gut | thromboembolic disease; colonic thrombosis; vasculitis; colonic infarction; colonic thromboembolism; thromboembolism; thrombosis; nonstrangulating infarction; ischemia; intestinal ischemia; intestinal infarction; mesenteric thrombosis; intestinal edema; ischemic bowel; poor circulation; thromboembolic infarction; NSII; reperfusion injury; dic; purpura hemorrhagica | The bowel wall leaks or dies when its blood supply is blocked.
z | Colic surgery | abdominal surgery; surgery; enterotomy; postoperative diarrhea; intestinal resection; colon resection; post-colic surgery; postoperative colitis; gut surgery; anesthesia; general anesthesia | Loose manure is common after operations on the large colon.
z | Colon displacement or torsion | colon displacement; right dorsal displacement; colon torsion; large colon volvulus; nephrosplenic entrapment; displacement; large colon displacement | The twisted or shifted colon may leak fluid once it is put back.
z | Impaction | small colon impaction; partial obstruction; cecal impaction; colon impaction; fecalith; enterolith; enteroliths | Small colon impactions often travel with colitis and Salmonella.
z | Intussusception | telescoping bowel; ileocecal intussusception | One piece of gut slides into another, sometimes in foals with diarrhea or worms.
z | Malabsorption | malabsorption syndrome; maldigestion; villous atrophy; short bowel syndrome; intestinal fibrosis | Adult horses can hide it, because a healthy colon makes up for a poor small bowel.
z | Pancreatic disease | pancreatitis; exocrine pancreatic insufficiency; pancreatic insufficiency | Rarely diagnosed in horses, whose pancreas is hard to image.
z | Amyloidosis | gut amyloidosis; intestinal amyloidosis | Abnormal protein collects in the bowel wall during long illness.
z | Equine viral arteritis | EVA; equine arteritis virus; equine arteritis | Swollen legs and pink eye are more typical signs.
z | Equine herpesvirus | equine herpesvirus 1; EHV-1; herpesvirus; EHV | Newborn foals infected before birth may have diarrhea with their pneumonia.
z | Other body-wide viral infection | african horse sickness; equine influenza; influenza; equine infectious anemia; EIA; H7N7 | Fever and weakness lead, and loose manure may tag along.
z | Adenovirus | equine adenovirus; equine adenovirus type 2; EAdV-2 | Arabian foals born without immune defenses are the classic victims.
z | Severe combined immunodeficiency | SCID; combined immunodeficiency; severe combined immune deficiency | Arabian foals with this gene defect cannot make working B and T cells.
z | Campylobacter | campylobacter jejuni; campylobacter fetus; campylobacteriosis | A leading human gut germ whose part in horses is still uncertain.
z | Bacteroides fragilis | bacteroides; bacteroides infection; enterotoxigenic bacteroides fragilis | A normal gut resident whose toxin-making strains can hurt foals.
z | Enterococcus | enterococcus durans; enterococcus hirae; streptococcus durans | It clings to the gut lining of young foals.
z | Mycobacterial infection | mycobacterium; tuberculosis; TB; mycobacteriosis; mycobacterium avium; johne's disease; mycobacterium paratuberculosis | Bird tuberculosis germs rarely thicken the bowel of a horse.
z | Anthrax | bacillus anthracis | Horses that swallow the spores may have colic and bloody diarrhea.
z | Oleander | nerium oleander; oleander toxicosis; cardiac glycosides; cardiac glycoside; cardiac glycoside plants | A few dried leaves in lawn clippings can stop the heart as well.
z | Yew | taxus; japanese yew; yew toxicosis | Sudden death from this garden shrub is more usual than loose manure.
z | Rhododendron or azalea | rhododendron; azalea; laurel; mountain laurel; heath; pieris; rhododendron toxicosis; kalmia | Hungry animals nibble these evergreens in winter.
z | Black locust | robinia; robinia pseudoacacia; locust bark; locust tree; black locust bark | Horses tied to this tree chew the poisonous bark.
z | Buttercup | buttercups; ranunculus | Fresh ones blister the mouth and gut, but dried ones in hay are harmless.
z | Nightshade | black nightshade; potato; potatoes; horse nettle; tomato; tomato plants; solanum; green potatoes | Potato, tomato and horse nettle all belong to this family.
z | Avocado | avocado leaves; persea | The leaves and bark are also known for swelling the head and hurting the heart.
z | Slobbers | slaframine; red clover; slaframine toxicosis; black patch disease; slaframine poisoning; rhizoctonia | Moldy red clover makes horses drool, and sometimes scour.
z | Arsenic | arsenic toxicosis; inorganic arsenic; arsenical | Old dips and pesticides burn the bowel lining severely.
z | Selenium | selenium toxicosis; selenium overdose | A double dose of supplements can push horses past a narrow safety margin.
z | Salt poisoning | salt; salt toxicosis; sodium ion toxicosis; hypernatremia | It follows a long time without water, or too much salty feed.
z | Phosphorus | white phosphorus; phosphorus toxicosis | An old ingredient of rat poisons and fireworks.
z | Blue-green algae | cyanobacteria; algae; toxic algae; microcystin; harmful algal bloom; algal bloom; algae bloom | A scummy pond in late summer deserves a fence.
z | Hard exercise | exercise; strenuous exercise; overwork; endurance exercise; exertion; overexertion | Blood goes to the muscles and leaves the bowel short.
z | Intestinal cancer | cancer; neoplasia; adenocarcinoma; intestinal tumor; tumor; intestinal carcinoma; gastrointestinal neoplasia; intestinal adenocarcinoma; intestinal neoplasia; bowel cancer; gastric squamous cell carcinoma; stomach cancer; mesothelioma; neuroendocrine tumor | Apart from lymphoma, gut tumors are uncommon in horses.
o | Fungal infection | candida; aspergillosis; histoplasmosis; fungal enteritis; aspergillus; mucormycosis; candida albicans; mycotic enterocolitis; histoplasma; zygomycosis; pythiosis; mycotic colitis; fungal colitis; yeast; basidiobolomycosis; coccidioidomycosis; cryptococcosis; mycotic enteritis; conidiobolomycosis; fungus; candidiasis | Fungi take over mostly in foals already on long antibiotic courses.
o | Protozoal infection | protozoa; trichomonas; ciliates; tritrichomonas equi; balantidium; trichomonas equi; entamoeba; neospora; protozoal colitis; trichomoniasis; sarcocystis; toxoplasma; allantosoma; balantidium coli; ciliated protozoa; entamoeba gedoelsti; tritrichomonas | Once blamed for many chronic cases, and now thought to be mostly bystanders.
o | Equine grass sickness | grass sickness; equine dysautonomia; dysautonomia; chronic grass sickness | The gut usually slows, although chronic cases may pass loose manure.
o | Schistosomiasis | heterobilharzia; heterobilharzia americana; schistosome; schistosoma; blood flukes; blood fluke; bilharzia; schistosomes; schistosoma japonicum | An American blood fluke of raccoons and dogs has turned up in horses too.
o | Intestinal hyperammonemia | hyperammonemia; hyperammonemia of morgans; primary hyperammonemia; idiopathic hyperammonemia; ammonia | Gut bacteria make a surge of ammonia, and odd behavior joins the loose manure.
o | Foal immunodeficiency syndrome | fell pony syndrome; fell pony foal syndrome; FIS | Fell and Dales pony foals fade once their mother's antibodies run out.
o | PPID | cushing's disease; pituitary pars intermedia dysfunction; equine cushings disease; cushings | Older horses with a shaggy coat also tend to carry more worms.
o | Mare in heat | estrus; heat cycle; hormones; being in heat; in season | Some mares pass loose manure for a few days each cycle.
o | Adrenal insufficiency | addisons disease; hypoadrenocorticism; relative adrenal insufficiency | Stressed foals can run short of cortisol.
o | Motility disorder | motility disorders; ileus; enteric neuropathy | Manure that moves too fast leaves its water behind.
o | Proximal enteritis | duodenitis-proximal jejunitis; anterior enteritis; DPJ; duodenitis | Stomach reflux is its hallmark, and loose manure sometimes comes later.
o | Piroplasmosis | equine piroplasmosis; theileria equi; babesia; babesia caballi; babesiosis | A tick-borne blood parasite that can upset the gut as well.
q | Blister beetles | cantharidin; blister beetle; cantharidin toxicosis; blister beetle toxicosis; epicauta; cantharidiasis; striped blister beetle; spanish fly; meloidae; blister bug; blister beetle hay | Swarms get baled into alfalfa hay and stay poisonous after drying. Their blistering chemical, cantharidin, burns the gut and the bladder.
x | Winter dysentery | bovine viral diarrhea; panleukopenia; hog cholera; canine parvovirus; canine distemper; swine dysentery; salmon poisoning; border disease; rinderpest; peste des petits ruminants; BVD; transmissible gastroenteritis; feline panleukopenia; malignant catarrhal fever; displaced abomasum; hardware disease; porcine epidemic diarrhea | That is a disease of another species.
x | Bio-sponge | smectite; bismuth; loperamide; kaolin pectin; kaopectate; di-tri-octahedral smectite; biosponge; pepto bismol; bismuth subsalicylate; probios; fecal transplant; sucralfate; transfaunation; sulfasalazine; polymyxin b; kaolin | That is given to treat diarrhea rather than causing it.
x | Laminitis | founder; weight loss; fever; hyponatremia; metabolic acidosis; hypokalemia; electrolyte imbalance; electrolyte loss; dysentery | It may follow severe diarrhea, but it is not the cause.
x | Navicular disease | tying up; ringbone; heaves; roaring; wobbler syndrome; sweet itch; moon blindness; EIPH; thrush; HYPP; stringhalt; rain rot; uveitis; exertional rhabdomyolysis; recurrent airway obstruction | That affects a different part of the horse and leaves the bowel alone.
`),
  prompt("disinfectant-antiseptic", "A disinfectant or antiseptic", "Any chemical used to kill germs on skin, wounds, instruments, floors or equipment, now or in the past. Ingredients, chemical classes and brand names count. Heat and light do not.", `
h | Chlorhexidine | nolvasan; chlorhex; hibiclens; chlorhexidine gluconate; chlorhexidine scrub; chlorhexidine diacetate; chlorhexiderm; hibiscrub; CHG; chlorhexidine solution; chloraprep; chlorhexidine acetate; douxo; trizchlor; chlorhexidine digluconate; dermachlor; vetasan; peridex; triz-chlor; nolvadent; avagard; prevantics; chlorohex scrub | The pink or blue scrub in nearly every surgery prep room.
h | Bleach | sodium hypochlorite; clorox; household bleach; chlorine bleach; hypochlorite; diluted bleach; chlorox; hypochlorite solution; bleach solution | The cheap answer for parvovirus and ringworm, once the dirt is washed off.
h | Betadine | povidone-iodine; betadine scrub; betadine solution; iodophor; povidone; vetadine; povidone-iodine scrub; wescodyne; iodophors; prepodyne; PVP-I; PVP iodine; polyvinylpyrrolidone-iodine | The orange-brown scrub every student has stained a sleeve with.
h | Alcohol | isopropyl alcohol; rubbing alcohol; ethanol; ethyl alcohol; isopropanol; 70% alcohol; hand sanitizer; purell; IPA; surgical spirit; 70% isopropyl alcohol; propanol; alcohol wipes; alcohol swab; 70% ethanol; alcohol gel; denatured alcohol; 2-propanol; spirits; n-propanol; methylated spirits; alcohol hand rub; methanol; sterillium; alcohol prep pad | A quick swab dries fast but does not kill bacterial spores.
h | Hydrogen peroxide | peroxide; H2O2; 3% hydrogen peroxide; hydrogen peroxide 3%; oxygenated water | It fizzes on wounds, which people find satisfying and healing tissue does not.
p | Accelerated hydrogen peroxide | rescue; rescue wipes; accel; peroxigard; AHP; oxivir; prevail; intervention; improved hydrogen peroxide; activated hydrogen peroxide; stabilized hydrogen peroxide; virox; optim; clorox hydrogen peroxide wipes; accel TB; rescue disinfectant; optim 33 TB; oxivir TB; peroxiguard | Clinics switched to it for parvo and calici, so it feels like the insider's answer.
m | Iodine | tincture of iodine; iodine tincture; lugol's iodine; strong iodine; 7% iodine; lugols solution; 2% iodine; weak iodine; lugol's; duraprep; iodine solution; elemental iodine; cadexomer iodine; iodoform; iodine povacrylex; ioban; iosan; iodosorb | Long used on foal and calf navels, although strong forms can burn.
m | Quaternary ammonium compound | quats; quat; QAC; quaternary ammonium; quaternary ammonium compounds; roccal; parvosol; kennelsol; triple two; a-33; roccal-d; quaternary ammonium chloride; health guard; quatricide; D-125; simple green d; quatsyl; barbicide; f10; f10sc; kennel sol; odoban; quatricide pv; anivet; sani-cloth; caviwipes; cavicide; zephiran d; quaternary disinfectant; quat disinfectant; parvo-sol; rtu disinfectant; F10 SC; roccal-D plus; process npd; microban; didecyldimethylammonium chloride; DDAC; domiphen bromide; anigene; trigene; safe4 | A common kennel cleaner that is not dependable against parvovirus.
m | Benzalkonium chloride | zephiran; BZK; bactine; benzalkonium; benzylkonium chloride; BAC; alkyl dimethyl benzyl ammonium chloride; ADBAC; benzalkonium wipes | Found in wipes, wound sprays and eye drops, and burns cats' tongues.
m | Virkon | potassium peroxymonosulfate; virkon S; peroxymonosulfate; trifectant; oxone; potassium monopersulfate; potassium peroxymonosulphate; peroxymonosulfuric acid; virkon aquatic; peroxy compound; potassium hydrogen peroxymonosulfate; potassium peroxomonosulfate; triple salt | The pink powder of farm foot baths and disease outbreaks.
m | Chlorine | chlorine gas; chlorine compounds; calcium hypochlorite; chlorine-based disinfectant; sodium dichloroisocyanurate; bruclean; pool chlorine; halogens; NaDCC; halogen; chlorine tablets; wysiwash; wysi-wash; bru-clean; dichlor; trichlor; halazone; dichloroisocyanurate; trichloroisocyanuric acid; free chlorine; brutab; aquatabs; lithium hypochlorite; bleach tablets; swimming pool chlorine; oxychlorosene; clorpactin | The germ killer in pools, tap water and dissolving tablets.
m | Phenol | phenolic; phenolics; carbolic acid; lysol; one-stroke environ; tek-trol; synthetic phenol; phenolic disinfectant; environ; phenols; amphyl; o-phenylphenol; ortho-phenylphenol; 1 stroke environ; synphenol-3; phenolic compounds; carbolic; benzylphenol; ortho-benzyl-para-chlorophenol; biosentry; dodecylphenol; synphenol; tektrol; orthophenylphenol; camphorated phenol; carbolated vaseline | Lister sprayed it in operating rooms, yet cats handle it badly.
m | Glutaraldehyde | cidex; cold sterile solution; metricide; glutaral; cold sterilant; synergize; cold tray solution; glutaraldehyde solution; wavicide; cold sterilization solution; procide; aldahol; metricide 28; glutarol | The cold-tray soak that can sterilize scopes but irritates the staff.
m | Formaldehyde | formalin; methanal; paraformaldehyde; formaldehyde gas; formol; formaldehyde fumigation; formalin fumigation | Known from the pathology jar, it also fumigates poultry houses.
m | Hypochlorous acid | vetericyn; HOCl; microcyn; electrolyzed water; hypochlorous; puracyn; vetericyn plus; vashe; anolyte; electrolysed water; superoxidized water; vetericyn wound spray; super-oxidized solution; sterilox; dermacyn; electrolyzed oxidizing water; neutral electrolyzed water; oxidized water | White blood cells make it, and spray bottles now sell it.
m | Dakin's solution | dakins; dakin solution; diluted sodium hypochlorite; carrel-dakin solution; modified dakin's; eusol; dakin's fluid; half-strength dakins | Dilute bleach for wounds, made famous in World War I.
m | Silver compounds | silver nitrate; silver sulfadiazine; colloidal silver; silver; SSD cream; silvadene; nanosilver; ionic silver; silver sulfadiazene; silver sulphadiazine; silver dressing; silver ions; silvasorb; argyrol; silver protein; nanocrystalline silver; silver nitrate stick; micro-silver; thermazene; silver dihydrogen citrate | Burn creams and dressings rely on this metal's action on bacteria.
m | Vinegar | acetic acid; white vinegar; apple cider vinegar; acetic; dilute acetic acid; distilled vinegar | A weak acid that is handy for Pseudomonas in ears and wounds.
m | Chloroxylenol | PCMX; dettol; parachlorometaxylenol; techni-care; technicare; para-chloro-meta-xylenol; dettol antiseptic; 4-chloro-3,5-dimethylphenol; pcmx scrub | Smells like a British medicine cabinet, and cats should avoid it.
m | Triclosan | triclosan soap; antibacterial soap; irgasan; dial soap; septisol; dial | Once in many antibacterial soaps, and since removed from US consumer hand washes.
m | Lime | slaked lime; quicklime; calcium hydroxide; calcium oxide; hydrated lime; whitewash; agricultural lime; barn lime; milk of lime; lime wash; burnt lime; limewash | Spread on barn floors and burial pits for centuries.
m | Peracetic acid | peroxyacetic acid; PAA; acetic peroxide; spor-klenz; steris; oxonia; ethaneperoxoic acid; peracid; peroxyacetic; minncare; proxitane; actril; perasafe; spor-klenz rtu; peracetic | Breaks down to vinegar, water and oxygen after killing even spores.
z | Lye | sodium hydroxide; caustic soda; soda lye; potassium hydroxide; caustic potash; NaOH; alkali; alkalis; alkaline cleaner; KOH; sodium hydroxide solution; potash | Harsh enough for foot-and-mouth outbreaks and for prions.
z | Washing soda | sodium carbonate; soda ash; sodium sesquicarbonate | An old barn cleaner recommended against foot-and-mouth virus.
z | Potassium permanganate | permanganate; condy's crystals; KMnO4; permanganate of potash; condys fluid; pot perm | Purple crystals for fish tanks and foot soaks that stain everything.
z | Chlorine dioxide | oxine; clo2; stabilized chlorine dioxide; sodium chlorite; clidox; oxine ah; MB-10; clidox-s; performacide; dioxycare; vital oxide; acidified sodium chlorite; 4XLA; uddergold; exspor; alcide | Laboratories and bird keepers know this yellow-green gas in liquid form.
z | Ozone | ozonated water; O3; ozone gas; ozone water; ozonated oil; ozone therapy; ozone laundry | Fish systems and laundries use this unstable form of oxygen.
z | Gentian violet | crystal violet; methyl violet; hexamethyl pararosaniline; pyoktanin; genti-derm; methylrosaniline chloride; blue lotion; purple spray; violet spray; wound-kote; blu-kote; blue-kote; blukote; thrush buster | The purple dye in farm wound sprays stains hands for days.
z | Methylene blue | methylthioninium chloride | Aquarium keepers use the blue one against fungus on eggs.
z | Acriflavine | ethacridine lactate; proflavine; rivanol; ethacridine; euflavine; flavine; acrinol; aminoacridine; trypaflavin; acridine dye; acriflavin; aminacrine; acridine | A yellow wound dye from the days before antibiotics.
z | Mercurochrome | merbromin; monkey blood | The red stain grandparents dabbed on scraped knees.
z | Boric acid | boracic acid; boric; boracic; boric acid solution; tris-boric; malacetic; boric powder; acidum boricum | Familiar from ear cleaners aimed at yeast.
z | Benzoyl peroxide | oxydex; pyoben; benzoyl; BPO; benzoyl peroxide shampoo; sulfoxydex; benzagel; panoxyl | Flushes follicles in greasy, infected dogs and bleaches towels too.
z | Chloramine | chloramine-T; chloramines; monochloramine; halamid; tosylchloramide; tosylchloramide sodium; halimide; dichloramine-t; halamine | Milder than bleach, and popular in dairy and fish work.
z | Hexachlorophene | phisohex; hexachlorophane; gamophen | Pulled back in the 1970s after it harmed the nerves of babies.
z | Ortho-phthalaldehyde | OPA; cidex OPA; phthalaldehyde; phthaldialdehyde; rapicide opa; orthophthalaldehyde; metricide opa | A faster, less smelly successor for soaking endoscopes.
z | Ethylene oxide | EtO; ETO gas; gas sterilization; ethylene oxide gas; anprolene; EO; EO gas | A gas for items that heat would melt, dangerous to breathe.
z | Acids | organic acids; propionic acid; sulfuric acid; sulfamic acid; malic acid; fruit acid; hydrochloric acid; peroctanoic acid; glycolic acid; octanoic acid; undecylenic acid; caprylic acid; peroxyoctanoic acid; muriatic acid; inorganic acids; undecylenate; mineral acids; levulinic acid; heptanoic acid; nonanoic acid; acidic cleaner; oxalic acid; acid | Low pH alone can knock out foot-and-mouth virus.
z | Teat dip | udder wash; barrier dip; iodine teat dip; teat spray; fight bac; quartermate; teat disinfectant; bovadine; della barrier; teat dips; chlorhexidine teat dip; post dip; pre-dip; predip; oxy-gard; theratec; blockade; teat sealant dip | Dairy cows meet germ killers twice a day at milking.
z | Copper sulfate | bluestone; blue vitriol; copper sulphate; cupric sulfate; bordeaux mixture; copper surfaces; copper alloy; copper oxide; copper nanoparticles; copper ions; copper-silver ionization; copper | Dairy foot baths turn bright blue with it.
z | Essential oils | eucalyptus oil; oregano oil; lavender oil; clove oil; plant oils; cinnamon oil; peppermint oil; citronella; lemongrass oil; neem oil; eugenol; plant extracts; neem; citrus oil; eucalyptus; grapefruit seed extract; botanical disinfectant; lavender; carvacrol; rosemary oil; geranium oil; cinnamaldehyde; limonene; d-limonene; oregano; lemon oil; clove | Many scented plant oils slow bacteria in a dish, with less proof on real wounds.
z | Pine oil | pine disinfectant; pine-sol | A strong-smelling cleaner that is risky for cats.
z | Soap | detergent; green soap; tincture of green soap; soap and water; surfactant; surfactants; dish soap; castile soap; anionic surfactant; dawn; dish detergent; shampoo; surgical soap; dishwashing liquid; sodium lauryl sulfate; tergitol; anionic detergent; poloxamer; antiseptic soap; lauryl sulfate; alkyl polyglucoside; shur-clens; medicated shampoo; antiseptic shampoo; bar soap | It mostly lifts germs so they rinse away, and its own killing power is modest.
z | Ammonia | ammonium hydroxide; ammonia solution; ammonium; household ammonia; windex; ammonium carbonate; ammonia water; aqueous ammonia; ammonium chloride | One of the few things that harms coccidia oocysts, and never to be mixed with bleach.
z | Honey | manuka honey; medical honey; medihoney; medical-grade honey; medicinal honey; honey dressing | Wounds have been packed with it since ancient Egypt.
z | Polyhexanide | PHMB; polyhexamethylene biguanide; biguanide; biguanides; prontosan; polyaminopropyl biguanide; polihexanide; alexidine; baquacil; kerlix amd; telfa amd; AMD gauze; PHMB dressing; picloxydine | A cousin of chlorhexidine that is found in wound rinses.
z | Octenidine | octenisept; octenidine dihydrochloride; octenisan; olanexidine; octeniderm; delmopinol; octenidol | A European skin antiseptic seldom seen on US shelves.
z | Cetylpyridinium chloride | mouthwash; cepacol; scope; cetylpyridinium; CPC; crest pro-health; oral rinse; cetyl pyridinium chloride; oral antiseptic | It freshens breath in human rinses and in some pet dental products.
z | Tris-EDTA | trizedta; EDTA; triz-edta; tris edta; edetate disodium; trizultra; tris; edta tris; disodium edta; T8 keto; triz-ultra | It loosens bacterial walls so that other drugs work better in ears.
z | Saline | salt; salt water; sodium chloride; saltwater; hypertonic saline; brine; saline solution; sea salt; sterile saline; salt solution; hypertonic salt; sea water; seawater | Salt was an old wound cleaner, though plain saline only rinses.
z | Nitrofurazone | furacin; nitrofural; NFZ; furazone; furazolidone; nitrofuran; fura-zone; NFZ puffer; nfz ointment; furacin dressing | The yellow horse wound salve sits on the border between drug and antiseptic.
z | Disinfectant wipes | clorox wipes; clorox disinfecting wipes; lysol wipes; antiseptic wipes; sanitizing wipes; disinfecting wipes; germicidal wipes; clorox healthcare; wipes; wipe | The surface has to stay wet long enough for the wipe to work.
z | Lime sulfur | sulfurated lime; lime sulfur dip; lym dyp; sulfur dip; lym dip | A rotten-egg dip that kills ringworm spores on cats and mites as well.
z | Benzethonium chloride | benzethonium | A close relative of benzalkonium found in first aid sprays and hand washes.
z | Cetrimide | cetrimonium bromide; cetrimonium; centrimide; savlon; cetavlon | British wound cleaners often paired it with chlorhexidine.
z | Borax | borates; sodium borate; sodium tetraborate; borax powder | A laundry mineral with mild action against fungi.
z | Baking soda | sodium bicarbonate; bicarbonate of soda | It is a weak germ killer that cleans better than it disinfects.
z | Malachite green | malachite | A fish-tank fungus dye that is banned for food fish.
z | Dyes | dye; aniline dyes; aniline dye; antiseptic dyes | Colored wound paints were a mainstay before antibiotics.
z | Thimerosal | merthiolate; thiomersal; tincture of merthiolate | A mercury compound best known as a former vaccine preservative.
z | Mercury compounds | mercuric chloride; mercury; mercurials; mercuric bichloride; corrosive sublimate; phenylmercuric nitrate; mercurial; mercury bichloride; mercuric iodide; phenylmercuric acetate; nitromersol; metaphen; mercury chloride; mercuric oxide | Surgeons once soaked their hands and tools in these poisons.
z | Vaporized hydrogen peroxide | hydrogen peroxide vapor; hydrogen peroxide gas plasma; sterrad; hydrogen peroxide plasma; VHP; gas plasma; plasma sterilization; hydrogen peroxide gas | Used on heat-shy instruments and to treat whole rooms.
z | Citric acid | citrus; citric | It works against foot-and-mouth virus and appears in some household disinfectants.
z | Lactic acid | lactic; lactic acid teat dip | A mild acid found in teat dips and surface wipes.
z | Salicylic acid | salicylate; salicylic acid shampoo | It loosens scale in medicated shampoos and has mild germ-fighting action.
z | Phosphoric acid | acid sanitizer; phosphoric acid sanitizer | Dairies rely on it to clean and sanitize milk lines.
z | Copper naphthenate | coppertox; koppertox; kopertox | The green liquid that horse owners paint on thrush.
z | Zinc compounds | zinc; zinc sulfate; zinc oxide; zinc chloride; zinc undecylenate; zinc pyrithione; calamine | Zinc sulfate baths are a standard for foot rot in sheep.
z | Tea tree oil | melaleuca; melaleuca oil; tea tree; terpinen-4-ol | It does kill some germs, but it can poison cats and small dogs.
z | Pine tar | stockholm tar; pine tar oil; hoof tar; wood tar | A sticky old standby for hooves and wounds.
z | Coal tar | tar; coal tar disinfectant; coal tar shampoo | Once common in dandruff shampoos, and unsafe for cats.
z | Cresol | cresylic acid; creolin; jeyes fluid; jeyes; izal; black disinfectant; cresols; sheep dip; saponated cresol; black fluid; tricresol; cresol soap; lysol cresol; kreso dip; tar acid; tar acids; metacresol; m-cresol; cresolic acid; xylenol | Farm disinfectants that turn milky in water often contain it.
z | Creosote | creosol; wood creosote | Better known for fence posts, it was once a medical antiseptic.
z | Ichthammol | drawing salve; ichthyol; black ointment | The black drawing salve is mildly antiseptic.
z | Turpentine | oil of turpentine; spirits of turpentine | An old barn wound remedy that badly irritates skin.
z | Sugar | granulated sugar; sugar paste; sugardine; sugar dressing; sugar-iodine | Packed into a wound, it draws out water that bacteria need.
z | Oxyquinoline | chlorquinaldol; clioquinol; hydroxyquinoline; bag balm; vioform; iodochlorhydroxyquin; quinolinol; 8-hydroxyquinoline; hydroxyquinolone; oxyquinolone; oxyquinoline sulfate; corona ointment | It is the germ-fighting ingredient in the green tin of Bag Balm.
z | Germicide | sporicide; sanitizer; biocide; bactericide; virucide; virucidal; sterilant; fungicide; tuberculocide; broad-spectrum disinfectant; antimicrobial | A general word that says what the product does, not what is in it.
z | Disinfectant spray | spray disinfectant; aerosol disinfectant; lysol spray; antiseptic spray; wound spray; kennel cleaner; disinfectant cleaner | A general answer, since the label names the real active ingredient.
z | Oxidizing agents | oxidizers; oxidizer; oxidant; peroxygens; peroxygen; peroxygen compound; peroxide compounds; oxidizing agent | The class that includes bleach, peroxides, ozone and Virkon.
o | Hexylresorcinol | sucrets; ST37; resorcinol; 4-hexylresorcinol; s.t. 37; sytol; resorcin | Its old brand name was S.T. 37, after its low surface tension.
o | Thymol | thyme extract; thymol disinfectant; seventh generation; benefect; thyme oil; thyme | It gives thyme its smell and keeps mold out of old specimens.
o | Bronopol | pyceze; 2-bromo-2-nitropropane-1,3-diol | Hatcheries use it to protect fish eggs from fungus.
o | Glycols | propylene glycol; triethylene glycol; diethylene glycol; glycol; triethylene glycol vapor; glycerin; glycerol; glycol vapor | Their vapor was once spread through whole rooms to clear the air.
o | Wine or spirits | Wine; brandy; whiskey; vodka; liquor; rum; moonshine; gin; spirits of wine; wine and oil; tequila; grain alcohol; everclear; sake | Healers of the ancient world poured it on wounds long before germs were known.
o | Natural antimicrobials | lactoperoxidase; nisin; lactoferrin; zymox; bacteriocin; glucose oxidase; lysostaphin; lactoferricin; antimicrobial peptide; bacteriocins; lactoperoxidase system; polylysine; enzymes; enzyme | Milk proteins and bacterial peptides appear in teat wipes and ear drops.
o | Triclocarban | trichlocarban; TCC | Triclosan's bar-soap partner lost its place in US consumer soaps in the same ruling.
o | Brilliant green | triple dye; bonney's blue; zelyonka | Part of the triple dye once painted on newborns' navels.
o | Heavy metals | heavy metal; metal salts | Silver, copper and mercury all stop germs by binding their proteins.
o | Methyl bromide | bromomethane | A fumigant for soil and cargo that has also been used on anthrax spores.
o | Beta-propiolactone | propiolactone; BPL | Now used mostly to inactivate viruses for vaccines.
o | Propylene oxide | propylene oxide gas | A gas that lowers germ counts on nuts and spices.
o | Nitrogen dioxide | nitrogen dioxide gas; NO2 | A newer low-temperature gas for sterilizing devices.
o | Formic acid | methanoic acid | Named after ants, it is used in feed and in farm hygiene.
o | Aluminum salts | aluminum chloride; alum; aluminum acetate; burow's solution; domeboro; aluminum sulfate | Drying soaks for weepy skin and ears.
o | Iron sulfate | ferrous sulfate; copperas; green vitriol | Copperas was once tipped into privies and drains.
o | Amphoteric surfactants | amphoteric; ampholytic surfactants; amphoteric surfactant; tego | Their charge shifts with pH, and food plants have long used them.
o | Propolis | bee propolis; bee glue | Bees seal their hives with this sticky resin.
o | Hexamidine | hexamidine isethionate; propamidine; brolene; dibromopropamidine; diamidines | A family found in British eye drops and used against amoebas.
o | Hexetidine | hexoral; oraldene | A throat rinse in Europe that has also been used on pet skin.
o | Dequalinium chloride | dequalinium; dequadin | A lozenge ingredient sold in Europe and Asia for sore throats.
o | Dichlorobenzyl alcohol | strepsils; amylmetacresol; 2,4-dichlorobenzyl alcohol; throat lozenge | One of the two germ killers in a well-known red lozenge.
o | Aldehydes | aldehyde; glyoxal; succinaldehyde | The class that gives us glutaraldehyde and formaldehyde.
o | Carbamide peroxide | urea peroxide; hydrogen peroxide urea; gly-oxide | It releases peroxide slowly in mouth gels and ear drops.
o | Scarlet oil | scarlex; scarlet oil spray | A red horse wound dressing with old-fashioned oils and antiseptics.
o | Camphor or menthol | camphor; menthol; methyl salicylate; eucalyptol; campho-phenique; camphophenique | Strong-smelling extras that give old liniments their bite.
o | Chlorocresol | chlorothymol; p-chloro-m-cresol; clorophene; parachlorometacresol; PCMC | A chlorinated cousin of cresol that also preserves creams.
o | Preservatives | preservative; phenoxyethanol; 2-phenoxyethanol; parabens; paraben; methylparaben; chlorobutanol; benzyl alcohol; chlorphenesin; sorbic acid; benzoic acid | They keep germs from growing in bottles of drugs and creams.
o | Isothiazolinones | isothiazolinone; methylisothiazolinone; kathon; benzisothiazolinone; methylchloroisothiazolinone | Water-system biocides that are also known for skin allergies.
o | Bromine | bromochlorodimethylhydantoin; bcdmh; bromine tablets; 1-bromo-3-chloro-5,5-dimethylhydantoin; hypobromite; bromine disinfectant; halohydantoin; hydantoin; hydantoins | Hot tubs often use it in place of chlorine.
o | Sulfur | sulfur dioxide; sulfur candle; sulfur smoke; burning sulfur; sulfur fumigation; brimstone; sulphur candles; sulfurous acid | Sulfur candles were once burned to fumigate sickrooms and barns.
o | Tree resins | myrrh; frankincense; balsam of peru; balsam; balsam peru; storax; myrrh tincture; resin | Myrrh was packed into wounds in ancient Egypt.
o | Tincture of benzoin | benzoin; friar's balsam | It protects raw skin and makes bandage tape stick.
o | Lysozyme | lysosyme; muramidase | An enzyme in tears and egg white that cuts up bacterial walls.
o | Bacteriophage | phage; phages; phage therapy; bacteriophages | Viruses that attack only bacteria are sprayed on some foods and hides.
o | Titanium dioxide | tio2; photocatalyst; photocatalytic | Coated surfaces make germ-killing oxidants when light hits them.
o | Chitosan | chitosan dressing | Made from shrimp shells, it helps clot blood and slows bacteria.
q | Listerine | listerin; listerine antiseptic; antiseptic mouthwash; listerine mouthwash | Created in 1879 as a surgical antiseptic and named after Joseph Lister. It was later sold as a floor cleaner before ads made it famous for bad breath.
x | Neosporin | penicillin; triple antibiotic ointment; bacitracin; amoxicillin; cephalexin; mupirocin; polysporin; triple antibiotic; enrofloxacin; animax; gentamicin; neomycin; polymyxin b; ketoconazole; antibiotic; terbinafine; miconazole; antibiotic ointment; antibiotics; oxytetracycline spray; clotrimazole; terramycin; panalog; tetracycline; cefazolin | That is an antibiotic or antifungal drug, not an antiseptic.
x | Autoclave | UV light; steam; boiling water; ultraviolet light; heat; radiation; sunlight; boiling; gamma radiation; fire; ultraviolet; freezing; flame; dry heat; UV; steam cleaning; steam sterilizer; microwave; hot water; hepa filter; pasteurization; ultraviolet radiation; UV-C; steam sterilization; filtration; ultrasonic cleaner; incineration; pressure washer | That is a physical method rather than a chemical.
x | Lidocaine | proparacaine; ketamine; bupivacaine; hydrocortisone; prednisone; benadryl; epinephrine; propofol; isoflurane; vaseline; petroleum jelly; triamcinolone; dexamethasone; benzocaine | That drug numbs, sedates, soothes or calms, but it is not used to kill germs.
x | Ivermectin | fipronil; frontline; permethrin; imidacloprid; bravecto; fenbendazole; amitraz; flea spray; pyrethrin; insecticide; fluralaner; selamectin; dewormer | That kills parasites and insects, not germs.
`),
  prompt("ferret-disease", "A disease or problem of pet ferrets", "Infections, tumors, hormone problems, organ disease, parasites, injuries and poisonings all count.", `
h | Adrenal disease | adrenal gland disease; hyperadrenocorticism; adrenal tumor; adrenal adenoma; adrenal hyperplasia; adrenal carcinoma; adrenocortical disease; ferret adrenal disease; adrenal; adrenal neoplasia; hyperandrogenism; adrenal cancer; adrenal adenocarcinoma; adrenal endocrinopathy; cushing's disease; adrenal-associated endocrinopathy; adrenocortical neoplasia; adrenal gland tumor; adrenocortical adenoma | A bald ferret with a swollen vulva is the picture every student sees.
h | Insulinoma | pancreatic beta cell tumor; islet cell tumor; pancreatic tumor; beta cell tumor; hyperinsulinism; pancreatic cancer; pancreatic islet cell tumor; insulin-secreting tumor; islet cell carcinoma; pancreatic islet tumor; insulin tumor | A glassy-eyed, drooling older ferret has this until proven otherwise.
h | Distemper | canine distemper; canine distemper virus; CDV; distemper virus | Nearly always fatal in ferrets, so vaccination comes up at every visit.
h | Lymphoma | lymphosarcoma; lymphoblastic lymphoma; malignant lymphoma; leukemia; cutaneous lymphoma; T-cell lymphoma; epitheliotropic lymphoma; mediastinal lymphoma; juvenile lymphoma; lymphocytic leukemia; GI lymphoma; thymic lymphoma | One of the big three ferret cancers, in young and old alike.
h | Foreign body | gastrointestinal foreign body; intestinal obstruction; intestinal blockage; GI obstruction; foreign body ingestion; blockage; rubber ingestion; swallowed toy; intestinal foreign body; swallowed rubber; obstruction; gastric foreign body; foreign object; bowel obstruction; gastrointestinal obstruction; foreign bodies; linear foreign body; rubber foreign body; stomach blockage | Young ferrets love to chew and swallow rubber and foam.
p | Influenza | flu; human influenza; influenza A; influenza virus; influenza B; human flu; avian influenza; swine flu; H1N1; bird flu; H5N1 | They catch it from their owners, and they sneeze it right back.
m | Hair loss | alopecia; seasonal alopecia; symmetrical alopecia; rat tail; bald tail; tail alopecia; bilaterally symmetric alopecia; seasonal hair loss; blackheads on tail; comedones; stud tail; tail hair loss; balding; blackheads; rat tail syndrome | A thinning tail may be only the season or the first adrenal clue.
m | Hypoglycemia | low blood sugar; hypoglycemic seizure; low glucose; hypoglycemic collapse; hypoglycemic episode | Owners describe staring, pawing at the mouth and weak back legs.
m | Epizootic catarrhal enteritis | ECE; ferret enteric coronavirus; coronavirus; FRECV; enteric coronavirus; ferret coronavirus; FECV; ferret enteric coronavirus infection; coronaviral enteritis; green slime disease; green slime; green slime diarrhea; green diarrhea | A coronavirus nicknamed green slime, often brought home by a new young ferret.
m | Estrogen toxicity | estrus-induced anemia; aplastic anemia; hyperestrogenism; persistent estrus; prolonged estrus; bone marrow suppression; estrogen-induced bone marrow suppression; estrus-associated anemia; jill anemia; estrogen-induced anemia; estrogen toxicosis; estrus-associated aplastic anemia; estrogen-induced aplastic anemia; hyperestrogenic anemia; pancytopenia; bone marrow aplasia; unbred jill; jill in heat; jill stuck in heat | An unspayed jill that stays in heat can die of it.
m | Aleutian disease | aleutian mink disease; parvovirus; ADV; ferret parvovirus; aleutian disease virus; AMDV; ferret aleutian disease; plasmacytosis; mink parvovirus; aleutian mink disease virus; parvo | A mink parvovirus that wastes ferrets through immune complexes.
m | Dilated cardiomyopathy | DCM; cardiomyopathy; enlarged heart | Weakness and a wet chest in middle age lead to an echo.
m | Heartworm disease | heartworm; dirofilaria immitis; heartworms; dirofilariasis; dirofilaria | A tiny heart leaves no room, so even one worm can be fatal.
m | Ear mites | otodectes; otodectes cynotis; ear mite; otodectic mange; otoacariasis; ear mite infestation | Brown ear wax is normal in ferrets, which makes these easy to miss.
m | Fleas | flea infestation; ctenocephalides; flea; flea allergy; flea allergy dermatitis; ctenocephalides felis; flea anemia; pulicosis | Dogs and cats in the home share them freely.
m | Helicobacter gastritis | helicobacter mustelae; helicobacter; gastritis; helicobacter infection; helicobacter-associated gastritis; helicobacteriosis | Most ferrets carry the bacterium, and stress lets it inflame the stomach.
m | Rabies | rabies virus | Rare in pets, but an approved vaccine exists for ferrets.
m | Hairball | trichobezoar; hairballs; gastric trichobezoar; bezoar; hair ball; fur ball | Ferrets hardly ever vomit it up, so it may stay for months.
m | Diarrhea | enteritis; gastroenteritis; colitis; intestinal disease; bird seed stool; diarrhoea; birdseed stool; malabsorption; maldigestion; grainy stool; dysentery | Grainy or green stool sends many ferrets to the clinic.
m | Dental disease | tooth decay; periodontal disease; broken canine tooth; fractured tooth; gingivitis; tartar; dental tartar; tooth abscess; broken tooth; tooth root abscess; dental calculus; canine tooth fracture; periodontitis; tooth fracture; bad teeth; malocclusion; stomatitis; tooth resorption; plaque; broken teeth | Cage biting chips canines, and soft food builds tartar.
m | Splenomegaly | enlarged spleen; extramedullary hematopoiesis; hypersplenism; spleen enlargement; big spleen; splenic disease; splenic tumor; splenitis | Older ferrets often have a huge spleen for no serious reason.
m | Cancer | neoplasia; tumor; tumors; neoplastic disease; growth; adenocarcinoma; carcinoma; sarcoma; carcinomatosis | Few pets are so prone to tumors, so the general answer is a fair one.
m | Heart failure | heart disease; congestive heart failure; CHF; cardiac disease; heart problems; pulmonary edema | Fluid in the chest or belly and a tired ferret are the usual clues.
m | Stomach ulcers | gastric ulcers; gastric ulcer; ulcers; stomach ulcer; duodenal ulcer; gastroduodenal ulcer; ulcer; gastrointestinal ulcer | Teeth grinding and black stool raise the suspicion.
m | Mast cell tumor | mastocytoma; cutaneous mast cell tumor; mast cell tumour; mct; cutaneous mast cell disease; mast cell tumors | Small crusty bumps that come and go are often this, and usually benign.
m | Urinary blockage | urinary obstruction; urethral obstruction; blocked urethra; stranguria; blocked ferret; bladder obstruction; dysuria | A straining male ferret is an emergency.
z | Skin tumor | skin cancer; skin mass; fibrosarcoma; fibroma; hibernoma; leiomyosarcoma; histiocytoma; lipoma; piloleiomyosarcoma; cutaneous neoplasia; wart; papilloma | Ferrets get many kinds of lumps, so vets like to remove and test them.
z | Chordoma | tail tumor; tail mass; tail tip tumor; notochord tumor; cervical chordoma; tail tip mass; tail tip chordoma; chondrosarcoma; chondroma | A firm knob at the tail tip grows from leftover embryo tissue.
z | Proliferative bowel disease | lawsonia; lawsonia intracellularis; proliferative ileitis; proliferative colitis; desulfovibrio; ferret proliferative bowel disease; proliferative enteropathy; ileitis; proliferative enteritis | A cause of straining and weight loss in young ferrets.
z | Inflammatory bowel disease | IBD; eosinophilic gastroenteritis; lymphoplasmacytic gastroenteritis; eosinophilic enteritis; lymphocytic plasmacytic enteritis; gluten intolerance; food allergy; eosinophilic granulomatous disease; lymphoplasmacytic enteritis; food intolerance; dietary intolerance; hypereosinophilic syndrome; chronic enteritis | Long-lasting soft stool, sometimes after a viral bout.
z | Prostate disease | prostatic enlargement; prostatic cyst; prostatomegaly; prostatitis; paraurethral cyst; prostatic abscess; prostatic hyperplasia; urogenital cyst; enlarged prostate; paraprostatic cyst; periurethral cyst; prostate cyst; prostate enlargement; urogenital cysts | Adrenal hormones swell the gland until a male cannot urinate.
z | Urinary stones | urolithiasis; bladder stones; struvite; cystine stones; cystine urolithiasis; uroliths; struvite uroliths; bladder stone; urethral stones; crystals; cystinuria; kidney stones; urinary crystals; lower urinary tract disease; kidney stone; struvite stones; cystine | Grain-free diets have been linked to more cystine stones.
z | Kidney disease | kidney failure; renal failure; renal disease; chronic kidney disease; CKD; nephritis; pyelonephritis; chronic interstitial nephritis; glomerulonephritis; interstitial nephritis; amyloidosis; uremia; proteinuria; AKI; acute kidney injury; hydronephrosis | Older ferrets drink more and lose weight as the kidneys fail.
z | Ferret systemic coronavirus | ferret infectious peritonitis; FIP; systemic coronavirus; FRSCV; pyogranulomatous disease; ferret systemic coronaviral disease; systemic coronavirus-associated disease; FIP-like disease; pyogranulomatous peritonitis | It mimics the dry form of FIP in young ferrets.
z | Megaesophagus | regurgitation; esophagitis; dilated esophagus; esophageal foreign body; choke; acid reflux; esophageal stricture; esophageal disease; hiatal hernia | An uncommon and usually sad cause of regurgitation.
z | Sarcoptic mange | scabies; sarcoptes; mange; sarcoptes scabiei; foot rot; mites; ear canker; mite infestation; sarcoptes mites | It sometimes stays only on the feet, which old books call foot rot.
z | Ringworm | dermatophytosis; microsporum canis; trichophyton; microsporum; trichophyton mentagrophytes; dermatophyte; fungal skin infection; fungal infection | Often shared with a household cat, and people can catch it too.
z | Other skin parasites | lice; ectoparasites; external parasites | Mostly found on ferrets that hunt or live outdoors.
z | Intestinal parasites | roundworms; tapeworms; worms; hookworms; parasites; whipworms; internal parasites; dipylidium; protozoa; toxascaris; toxocara; ancylostoma; ascarids | Worms are unusual in ferrets kept indoors.
z | Other gut bacteria | bacterial enteritis; listeriosis; listeria | Listeria is an example, usually striking ferrets weakened by something else.
z | Rotavirus | rotaviral enteritis; ferret rotavirus; rotavirus C; rotaviral diarrhea | Mostly a breeder's worry, as it hits kits before weaning.
z | Pneumonia | bacterial pneumonia; aspiration pneumonia; bronchitis; streptococcus; klebsiella; streptococcal pneumonia; bronchopneumonia; pseudomonas; lung infection; pulmonary mycosis; bronchiolitis; streptococcus zooepidemicus; bronchointerstitial pneumonia; pneumocystis; pneumocystosis; endogenous lipid pneumonia; pneumocystis pneumonia; ferret strep; strep | Frequently a second hit that follows influenza.
z | Other lab-studied viruses | human metapneumovirus; respiratory syncytial virus; SARS; sars coronavirus; RSV; ferret papillomavirus; herpesvirus; ferret herpesvirus; pseudorabies; aujeszky's disease | Ferret airways resemble ours, so labs test many human viruses in them.
z | Heat stroke | heatstroke; overheating; hyperthermia; heat stress; heat exhaustion; heat prostration | Ferrets barely sweat and suffer above about 80 degrees F.
z | Vaccine reaction | anaphylaxis; allergic reaction; adverse vaccine reaction; vaccination reaction; anaphylactic shock; vaccine anaphylaxis; vaccine-associated reaction; allergy; hypersensitivity | Vomiting and pink skin soon after a shot call for quick help.
z | Other breeding problems | nursing sickness; mucometra; hydrometra; pseudopregnancy; infertility; false pregnancy; retained placenta; galactostasis; abortion; stillbirth; neonatal death; breeding problem; agalactia; vaginitis | Breeders meet troubles that owners of neutered pets never see.
z | Diabetes mellitus | diabetes; hyperglycemia; diabetic ketoacidosis; sugar diabetes; insulin-dependent diabetes | It can arrive right after insulinoma surgery.
z | Seizures | epilepsy; seizure disorder; seizure; convulsions; epileptic seizures; fits | Low blood sugar should be ruled out before anything else.
z | Hind limb weakness | posterior paresis; paralysis; rear leg weakness; ataxia; hindlimb weakness; paraparesis; hind leg weakness; back leg weakness; hind end weakness; posterior ataxia; hind limb paresis; hindlimb paresis; rear limb weakness; paraplegia; hind limb paralysis; hind-end paralysis; rear end weakness; rear leg paralysis; hindleg weakness | A common ferret complaint that can mean almost any body-wide illness.
z | Anemia | blood loss; pure red cell aplasia; immune-mediated hemolytic anemia; regenerative anemia; nonregenerative anemia; PRCA; IMHA; low red blood cells; hemolytic anemia | Pale gums have many roots, from flea bites to marrow failure.
z | Liver disease | hepatitis; hepatic lipidosis; liver failure; cholangiohepatitis; copper hepatotoxicosis; liver tumor; hepatopathy; fatty liver; cholangitis; jaundice; portosystemic shunt; hepatic disease; hepatoma; biliary cystadenoma; copper toxicosis; hepatocellular carcinoma; cholestasis; biliary coccidiosis; hepatocellular adenoma; lymphocytic hepatitis; biliary carcinoma; liver shunt | High liver enzymes show up often in ferrets that stop eating.
z | Pancreatitis | pancreatic disease; pancreatic inflammation | Sometimes follows surgery on the pancreas.
z | Poor nutrition | malnutrition; vitamin deficiency; thiamine deficiency; taurine deficiency; nutritional disease; vitamin E deficiency; steatitis; starvation; poor diet; yellow fat disease; vitamin D toxicosis; protein deficiency; vitamin A deficiency; osteodystrophy; rickets; nutritional steatitis; chastek paralysis; metabolic bone disease; nutritional secondary hyperparathyroidism; nutritional osteodystrophy; hypovitaminosis e | Ferrets are strict meat eaters and do badly on the wrong food.
z | Rectal prolapse | prolapsed rectum; prolapse; anal prolapse | Straining kits push out pink tissue under the tail.
z | Trauma | fall; injury; crush injury; torn nail; wounds; torn toenail; pneumothorax; crushing injury; broken penis; os penis fracture; laceration; head trauma; cruciate ligament rupture; toe injury; overgrown nails; drowning | Falls and squeezes are common, as ferrets are bold but not good at judging heights.
z | Skin disease | seborrhea; pemphigus; erythema multiforme; rash | Scaly or sore skin has many causes in ferrets, some of them hormonal.
z | Eye disease | conjunctivitis; retinal degeneration; corneal ulcer; retinal atrophy; uveitis; progressive retinal atrophy; exophthalmos; microphthalmia; glaucoma; lens luxation; eye infection; keratitis; ulcerative keratitis; entropion; proptosis; retinal disease; corneal disease; lymphoplasmacytic keratitis; optic neuritis | Ferrets see poorly anyway, so eye trouble is easy to miss.
z | Toxicosis | poisoning; toxin ingestion; acetaminophen toxicosis; permethrin; chocolate; xylitol; antifreeze; tylenol; toxicity; intoxication; acetaminophen; snakebite; raisins; household toxins; benzocaine; ethylene glycol; nicotine; metaldehyde; tea tree oil; marijuana; ivermectin toxicosis; propylene glycol | Pill bottles knocked off a counter are a real risk to a thief this small.
z | Deafness | waardenburg syndrome; congenital deafness; waardenburg-like syndrome; congenital sensorineural deafness; deaf; congenital hearing loss; coat color deafness; hearing loss | Panda and white-blazed ferrets are often born deaf.
z | Arrhythmia | bradycardia; atrial fibrillation; tachycardia | Ferret hearts normally speed up and slow down with breathing, which fools beginners.
z | Bloat | gastric dilatation; gastric dilatation volvulus; GDV; gastric bloat; gastric torsion; gastric dilation; stomach bloat; gas; intestinal torsion | Weanlings that overeat may swell up suddenly.
z | Ovarian remnant syndrome | ovarian remnant; remnant ovary | A scrap of ovary left after spaying can bring back a swollen vulva.
z | Hypertrophic cardiomyopathy | HCM; restrictive cardiomyopathy | The thick-walled form is much less common than the dilated one.
z | Sebaceous epithelioma | basal cell tumor; sebaceous adenoma; basal cell carcinoma; sebaceous gland tumor; sebaceous gland adenoma; sebaceous carcinoma | A common, mostly harmless warty skin growth.
z | Scent gland tumor | apocrine gland tumor; preputial tumor; preputial gland tumor; preputial adenocarcinoma; perianal gland tumor; anal gland adenocarcinoma; apocrine adenocarcinoma; apocrine gland adenocarcinoma | Lumps at the prepuce are the ones that worry ferret vets most.
z | Squamous cell carcinoma | SCC; oral squamous cell carcinoma | It can invade the jaw of a ferret.
z | Urinary tract infection | UTI; cystitis; bladder infection; bladder inflammation | Females and stone formers are the usual patients.
z | Kidney cysts | renal cysts; kidney cyst; renal cyst; polycystic kidney disease; polycystic kidneys; polycystic kidney | A common and mostly harmless find on ultrasound.
z | Demodectic mange | demodex; demodicosis | Overgrown hair follicle mites hint at a weak immune system.
z | Yeast infection | malassezia; yeast dermatitis; candidiasis; yeast otitis | Greasy, smelly skin or ears lead to a slide full of peanut shapes.
z | Ticks | ticks; tick infestation; tick; tick paralysis | Working ferrets pick them up in rabbit burrows.
z | Flystrike or bot fly larvae | bot fly larvae; cuterebra; warbles; myiasis; maggots; flystrike; cuterebriasis; botfly; bot fly; cordylobia | Outdoor ferrets in summer are the ones at risk.
z | Coccidiosis | coccidia; isospora; eimeria; cystoisospora | It can strip weight from young kits.
z | Giardiasis | giardia; giardia duodenalis | Pet store ferrets sometimes bring this home.
z | Cryptosporidiosis | cryptosporidium; crypto | Most healthy ferrets clear it without ever looking sick.
z | Salmonellosis | salmonella; salmonella infection | Raw diets add to the risk, and people can catch it too.
z | Campylobacteriosis | campylobacter; campylobacter jejuni | Mucus-coated diarrhea in kits is the usual picture.
z | Clostridial infection | clostridium; clostridial enteritis; clostridium perfringens; clostridium welchii; clostridial overgrowth | Weanlings that overeat can bloat suddenly from it.
z | E. coli infection | E. coli; escherichia coli; colibacillosis; hemolytic uremic syndrome | It shows up in mastitis, in sick kits and in womb infections.
z | Upper respiratory infection | URI; cold; common cold; sneezing; respiratory infection; respiratory disease; respiratory tract infection | A sneezing ferret may have caught its owner's bug.
z | COVID-19 | SARS-CoV-2; covid; coronavirus disease 2019; human coronavirus | Ferrets catch it easily, so they helped scientists study it.
z | Pregnancy toxemia | ketosis; pregnancy ketosis; toxemia of pregnancy; toxaemia of pregnancy | A jill carrying a large litter starves when she misses meals.
z | Mastitis | infected mammary gland; mammary infection | Nursing jills can get a fast, gangrenous form.
z | Pyometra | uterine infection; metritis; stump pyometra; infected uterus | Even spayed ferrets can get it in the leftover stump.
z | Dystocia | difficult birth; retained fetus; trouble giving birth | Very small litters may fail to trigger labor.
z | Swollen vulva | vulvar swelling; vulvar enlargement; enlarged vulva | In a spayed female it points to the adrenals or leftover ovary.
z | Low blood calcium | hypocalcemia; eclampsia; milk fever; postparturient hypocalcemia | Heavy milk production drains the jill a few weeks after birth.
z | Intervertebral disc disease | IVDD; disc disease; disc herniation; slipped disc; herniated disc | That long flexible back is not immune to a slipped disc.
z | Spinal cord disease | spinal disease; spinal cord compression; spondylosis; cervical spondylomyelopathy; vertebral fracture; spinal trauma; back injury; fibrocartilaginous embolism | X-rays alone may miss it, so advanced imaging helps.
z | Gallbladder disease | bile duct obstruction; cholecystitis; gallstones; cholelithiasis; biliary obstruction | A sudden yellow ferret may have a blocked bile duct.
z | Obesity | overweight; winter weight gain; fat ferret | Ferrets gain fat each fall, but sweet treats add more.
z | Weight loss | anorexia; cachexia; loss of appetite; not eating; dehydration | It goes with nearly every serious ferret illness.
z | Anal gland disease | anal gland abscess; anal sac disease; impacted anal glands; anal gland impaction; anal sac impaction; anal sacculitis; anal sac abscess; ruptured anal gland; anal gland infection; anal gland leak; musk gland abscess; scent gland impaction; scent gland abscess; anal gland | Many pet store ferrets are descented before sale, but not all.
z | Fracture | broken leg; broken back; fractures; broken bone; fractured leg | Falls, doors and climbing cages break small legs.
z | Bite wounds | bite wound; dog bite; ferret bite wound; bites | Family dogs and rough cage mates are the usual culprits.
z | Electric shock | electrocution; chewing electrical cord; electrical burn; burns | Cords are one more chewable thing at ferret level.
z | Dislocated joint | luxation; dislocation; elbow luxation; hip luxation; joint luxation | The elbow is the joint most often reported.
z | Abscess | bite abscess; mouth abscess; oral abscess; jaw abscess; neck abscess; retrobulbar abscess | Rough mating bites and sharp food make pockets of pus.
z | Skin infection | pyoderma; cellulitis; staphylococcal infection; staph infection; bacterial skin infection; wound infection; staphylococcus; botryomycosis; dermatitis | Scratching at fleas or mites lets bacteria in.
z | Salivary mucocele | mucocele; salivary gland cyst; salivary cyst; sialocele | A soft swelling on the face that is full of thick saliva.
z | Itching | pruritus; itchy skin; dry skin; scratching | Fleas, mites and adrenal disease all belong on the list.
z | Sepsis | septicemia; blood infection; bacterial infection | Infection that reaches the blood kills small animals quickly.
z | Cataracts | cataract; juvenile cataracts | Some are inherited and seen before a year of age.
z | Blindness | vision loss; blind | Many adapt so well that owners do not notice.
z | Ibuprofen toxicosis | ibuprofen; NSAID toxicosis; advil; NSAIDs | Even one human tablet is dangerous to an animal this small.
z | Rodenticide | rat poison; anticoagulant rodenticide; anticoagulant rodenticide toxicosis; bromethalin; mouse poison | Bait hidden behind furniture is just where ferrets go.
z | Botulism | clostridium botulinum; botulinum toxin | Ferrets are quite sensitive to this toxin from spoiled meat.
z | Ear infection | otitis; otitis externa; otitis media; middle ear infection; otitis interna; ear disease; inner ear infection | Less common than mites, and sometimes started by them.
z | Heart block | AV block; atrioventricular block; second-degree AV block; third-degree AV block; third degree heart block; complete heart block | A slow pulse in a fainting ferret can point here.
z | Heart valve disease | valvular disease; mitral valve disease; valvular heart disease; tricuspid regurgitation; valvular insufficiency; mitral regurgitation; valve disease; valvular regurgitation; aortic insufficiency; endocardiosis; aortic regurgitation; heart murmur | Leaky valves are common on scans of middle-aged ferrets.
z | Pleural effusion | chylothorax; fluid in the chest | Fluid around the lungs may mean heart failure or lymphoma.
z | Ascites | fluid in the belly; abdominal fluid | A swollen belly full of fluid often traces back to the heart or liver.
z | Slow gut | ileus; gastrointestinal stasis; constipation; delayed gastric emptying; megacolon; GI stasis | Pain, stress and hair in the stomach can all bring the gut to a halt.
z | Biting | aggression; nipping; nippy | Nippy kits are a leading reason for rehoming.
z | Litter box problems | poor litter habits; litter box avoidance; inappropriate elimination | Ferrets back into corners, whether or not a box is there.
z | Stress | anxiety; fear; boredom; depression; loneliness | Moves and lost companions upset these social animals.
o | Disseminated idiopathic myofasciitis | DIM; myofasciitis; myositis; polymyositis; disseminated idiopathic myositis; ferret myofasciitis; muscle inflammation; idiopathic myofasciitis; disseminated myofasciitis; dim disease; muscle disease | High fever and painful muscles strike ferrets under two years old.
o | Cryptococcosis | cryptococcus; cryptococcus gattii; cryptococcus neoformans; cryptococcal meningitis; nasal cryptococcosis | This yeast can swell the nose of even an indoor ferret.
o | Mycobacteriosis | tuberculosis; mycobacterium; mycobacterium avium; TB; bovine tuberculosis; mycobacterium bovis; mycobacterial infection; mycobacterium genavense; mycobacterium celatum; avian tuberculosis; leprosy; mycobacterium avium complex; mycobacterium microti; mycobacterium xenopi; mycobacterium kansasii; mycobacteria | Feral ferrets in New Zealand carry the cattle form.
o | Congenital defect | neural tube defect; spina bifida; hydrocephalus; cleft palate; polydactyly; birth defect; atresia ani; crooked tail; hypospadias; kinked tail; gastroschisis; cyclopia; hyperphalangism; anencephaly; ectopic ureter; genetic disease; anury; cranial defect; inbreeding; splay leg; stubby tail; hermaphrodite; swimmer; swimmer kit; swimmers | White-marked ferrets and inbred lines have more than their share.
o | Other endocrine disease | pituitary tumor; hyperaldosteronism; parathyroid tumor; pseudohypoparathyroidism; hypoparathyroidism; glucagonoma; hypercalcemia; hyperparathyroidism; gastrinoma; conn's syndrome; carcinoid; endocrine disease; thyroid disease; pituitary adenoma | Single case reports fill out a very hormone-prone species.
o | Other tumors inside the body | mesothelioma; renal carcinoma; bladder cancer; uterine tumor; transitional cell carcinoma; kidney tumor; pulmonary carcinoma; lung cancer; myelolipoma; uterine cancer; peripheral nerve sheath tumor; mammary tumor; leiomyoma; schwannoma; neurofibroma; ganglioneuroma; rhabdomyosarcoma; synovial sarcoma; lung tumor; nephroblastoma; ganglioneuroblastoma; malignant mesothelioma; breast cancer; wilms tumor; mammary carcinoma | Almost every tumor type has at least one ferret on record.
o | Neurologic disease | brain disease; neuropathy; lysosomal storage disease; central nervous system disease; ceroid lipofuscinosis; tremors; cognitive dysfunction; senility; neurologic signs; hepatic encephalopathy; polyneuropathy; stroke; neuronal ceroid lipofuscinosis | Wobbling, tremors and odd behavior send vets looking for a brain or nerve problem.
o | Behavior problem | coprophagia; coprophagy; hiding; cage biting | Bored ferrets chew, dig and pace.
o | Exocrine pancreatic tumor | exocrine pancreatic adenocarcinoma; pancreatic adenocarcinoma; exocrine pancreatic cancer | Far rarer than insulinoma, and more aggressive.
o | Bone tumor | osteoma; osteosarcoma; bone cancer | Hard smooth lumps on the skull are a known ferret oddity.
o | Hemangiosarcoma | splenic hemangiosarcoma; hemangioma | A blood vessel tumor that may appear in skin, liver or spleen.
o | Spinal or brain tumor | spinal tumor; brain tumor; meningioma; glioma; astrocytoma; vertebral tumor; granular cell tumor | Weak legs or odd behavior may be the only outward sign.
o | Fur mites | lynxacarus; lynxacarus mustelae | A rare hair-clinging mite has its own ferret species.
o | Toxoplasmosis | toxoplasma gondii; toxoplasma; toxoplasmic encephalitis | Raw meat or a cat's litter box is the likely source.
o | Sarcocystosis or neosporosis | sarcocystosis; sarcocystis neurona; sarcocystis; neosporosis; neospora | Rare single-celled parasites that reach muscle and brain.
o | Lungworm | angiostrongylus; lungworms; angiostrongylus vasorum | Ferrets that hunt slugs and snails could swallow the larvae.
o | Bordetella | bordetella bronchiseptica; bordetellosis; kennel cough | The kennel cough bacterium can follow flu in ferrets too.
o | Mycoplasma | mycoplasmosis; mycoplasma mustelae | It has been blamed for long-lasting cough in breeding colonies.
o | Hepatitis E | ferret hepatitis E virus; hepatitis e virus | Ferrets carry their own strain, often without signs.
o | Injection site sarcoma | injection-site sarcoma; vaccine-associated sarcoma; vaccine sarcoma | Rare compared with the same tumor in cats.
o | Ovarian tumor | ovarian cyst; ovarian teratoma; ovarian cysts; teratoma; ovarian cancer | Seldom seen where ferrets are spayed young.
o | Bleeding disorder | bleeding; coagulopathy; thrombocytopenia; immune-mediated thrombocytopenia; hemorrhage; low platelets | High estrogen can wipe out platelets, so small bruises matter.
o | Exocrine pancreatic insufficiency | EPI | Greasy, bulky stool in a hungry thin ferret is the clue.
o | Hernia | diaphragmatic hernia; inguinal hernia; umbilical hernia; perineal hernia | Belly contents slip through a gap in the muscle.
o | Arthritis | osteoarthritis; joint disease; degenerative joint disease | Old ferrets hide stiff joints by sleeping more.
o | Actinomycosis | lumpy jaw; actinomyces | Hard neck lumps ooze a thick yellow-green pus.
o | Blue ferret syndrome | blue skin; bruising; blue belly | Shaved skin can turn blue as the hair regrows, and it is harmless.
o | Peritonitis | septic peritonitis | A perforated bowel or a coronavirus can be behind it.
o | Foot pad disease | pododermatitis; footpad hyperkeratosis; bumblefoot; calluses; hard pads | Thick crusty pads bring distemper to mind first.
o | Lead or zinc toxicosis | lead toxicosis; lead; zinc toxicosis; zinc; heavy metals | Galvanized dishes and old paint are the sources to look for.
o | Vestibular disease | head tilt; vestibular syndrome; loss of balance | A tilted head and rolling eyes point to the inner ear or brain.
o | Congenital heart disease | ventricular septal defect; patent ductus arteriosus; tetralogy of fallot; atrial septal defect; hole in the heart; VSD; PDA | Only scattered cases have been described in ferrets.
o | Heart muscle or valve infection | myocarditis; endocarditis | Infection or parasites reach the heart now and then.
o | High blood pressure | hypertension; pulmonary hypertension | It is hard to measure on such a short leg.
o | Blood clots | thromboembolism; thrombosis; blood clot | A clot can lodge in the lungs or cut off a leg.
o | Pericardial effusion | pericarditis; fluid around the heart | A globe-shaped heart on X-ray gives the hint.
o | Intussusception | telescoping bowel | Straining and a sausage-shaped lump suggest it.
o | Stomach or intestinal cancer | pyloric adenocarcinoma; gastric cancer; intestinal cancer; gastric adenocarcinoma; intestinal adenocarcinoma; stomach cancer | It tends to grow at the stomach's narrow outlet.
o | Myasthenia gravis | acquired myasthenia gravis | Only a few weak ferrets have ever been diagnosed with it.
o | Blastomycosis | blasto; blastomyces dermatitidis; blastomyces | A river-valley fungus of dogs that reaches ferrets too.
o | Histoplasmosis | histoplasma; histo | Bird and bat droppings enrich the soil where it grows.
o | Coccidioidomycosis | valley fever; coccidioides; coccidioides immitis | Desert dust is enough to infect a pet in Arizona.
o | Systemic fungal infection | systemic mycosis; fungal disease; aspergillosis; mucormycosis; fungal pneumonia; sporotrichosis | Molds and soil fungi seldom spread through a healthy ferret.
o | Leptospirosis | leptospira | Hunting rats and drinking from puddles raise the risk.
o | Tularemia | francisella tularensis; rabbit fever | Rabbits carry it, and ferrets are used to hunt rabbits.
o | Yersiniosis or pasteurellosis | yersiniosis; pasteurella; pasteurellosis; yersinia | Prey animals pass on these bacteria.
o | Undescended testicle | retained testicle; cryptorchidism; monorchidism; retained testes; cryptorchid | A hidden testicle still makes hormones and can turn cancerous.
o | Testicular tumor | sertoli cell tumor; interstitial cell tumor; seminoma; testicular cancer; leydig cell tumor | Rarely seen where males are neutered young.
o | Extra teeth | supernumerary incisors; supernumerary teeth; extra incisors | An extra upper incisor is so common that many vets call it normal.
o | Hypothyroidism | low thyroid; underactive thyroid | A sluggish, overweight ferret occasionally turns out to have it.
o | Hyperthyroidism | overactive thyroid | The cat disease is a great rarity here.
o | Thyroid tumor | C-cell carcinoma; thyroid carcinoma; thyroid adenocarcinoma; thyroid cancer; medullary carcinoma; medullary thyroid carcinoma; thyroid adenoma | A lump beside the windpipe is the only hint.
o | Addison's disease | hypoadrenocorticism; adrenal insufficiency; hypoadrenal | It may follow the removal of both adrenal glands.
o | Pheochromocytoma | adrenal medullary tumor | An adrenaline-making growth in the middle of the adrenal gland.
o | Multiple endocrine neoplasia | MEN; polyendocrine neoplasia | One ferret can have insulinoma and adrenal tumors at the same time.
o | Thymoma | thymic tumor; thymus tumor | A mass in front of the heart is usually lymphoma, but not always.
o | Diabetes insipidus | water diabetes | Huge amounts of dilute urine set it apart from sugar diabetes.
o | Multiple myeloma | plasma cell tumor; plasmacytoma; myeloma | Cancerous plasma cells can eat holes in the spine.
o | Meningitis or encephalitis | meningitis; encephalitis; meningoencephalitis; granulomatous meningoencephalitis; brain abscess; west nile virus; eastern equine encephalitis | Seizures with a fever move this up the list.
o | Transmissible mink encephalopathy | TME; prion disease | Labs have passed this mink prion disease to ferrets.
o | Body odor | odor; smell; bad smell | Intact males are the strongest smelling of all.
o | Pyloric disease | pyloric stenosis; pyloric obstruction; pyloric ulcer | The narrow stomach outlet can thicken and hold food back.
q | Recliner accident | reclining chair; recliner; crushed by a recliner; recliner injury; reclining chair injury; furniture accident; furniture injury; crushed by furniture; crushed in a chair; crushed by recliner; rocking chair injury; squashed in a sofa; sat on; stepped on | An injury rather than an illness, and a real risk because ferrets tunnel into furniture. Reclining chairs have injured and even killed many of them.
x | Myxomatosis | snuffles; wet tail; scurvy; hutch burn; rabbit hemorrhagic disease; psittacosis; vitamin C deficiency; RHD; RHDV2; treponematosis; rabbit syphilis; ulcerative dermatitis; viral hemorrhagic disease; RHDV; mouse pox; cheek pouch prolapse; barbering | That belongs to rabbits, guinea pigs, hamsters or birds.
x | Feline leukemia virus | feline immunodeficiency virus; FeLV; FIV; feline calicivirus; feline herpesvirus; feline leukemia | That is a cat infection that is not a recognized disease of pet ferrets.
x | Lupron | deslorelin; suprelorin; prednisolone; diazoxide; melatonin; leuprolide; adrenalectomy; suprelorin implant; prednisone; proglycem; descenting; leuprolide acetate; pancreatectomy; duck soup; purevax; spaying; neutering | That is a treatment or a procedure rather than a disease.
x | Weasel war dance | dooking; dook; deep sleep; dead sleep; musky smell; war dance; fluffed tail; hibernation; bottle brush tail; hopping; tail fluffing; hissing; ferret deep sleep | That is normal ferret behavior.
`),
  prompt("tick-species", "A tick", "Any species, genus or common name of a hard or soft tick, on any host and anywhere in the world. Broad groups such as hard tick count.", `
h | Deer tick | black-legged tick; ixodes scapularis; blacklegged tick; ixodes dammini; bear tick; I. scapularis; lyme tick; eastern blacklegged tick; lyme disease tick | Lyme disease has made this the tick everyone can name.
h | American dog tick | dog tick; dermacentor variabilis; D. variabilis; eastern dog tick; american wood tick | The big, pale-marked tick pulled off dogs across much of the US.
h | Brown dog tick | rhipicephalus sanguineus; kennel tick; R. sanguineus; pantropical dog tick; rhipicephalus linnaei; tropical dog tick; rhipicephalus sanguineus sensu lato; temperate brown dog tick | It can live its whole life indoors, so kennels dread it.
h | Wood tick | wood ticks; common wood tick | A hiker's word for several large, patterned ticks.
p | Lone star tick | amblyomma americanum; lonestar tick; A. americanum; turkey tick; meat allergy tick | The tick that can leave people allergic to red meat.
m | Asian longhorned tick | haemaphysalis longicornis; longhorned tick; bush tick; new zealand cattle tick; H. longicornis; east asian tick; cattle bush tick; asian tick; long-horned tick | Females can breed without males, and it is spreading in the eastern US.
m | Rocky Mountain wood tick | dermacentor andersoni; D. andersoni; rocky mountain tick | Known in the West for spotted fever and for tick paralysis.
m | Gulf Coast tick | amblyomma maculatum; A. maculatum | Spreads American canine hepatozoonosis when a dog swallows it.
m | Cattle tick | cattle fever tick; rhipicephalus microplus; boophilus; boophilus microplus; southern cattle tick; rhipicephalus annulatus; texas fever tick; boophilus annulatus; tropical cattle tick; australian cattle tick; asian blue tick; pantropical blue tick; fever tick; asiatic blue tick; R. microplus; rhipicephalus australis; one-host tick; southern cattle fever tick; rhipicephalus boophilus | US inspectors on horseback still patrol the Texas border for it.
m | Ixodes | ixodes tick; ixodes species | The largest tick genus, and the one that matters most for Lyme disease.
m | Amblyomma | amblyomma tick; amblyomma species | Long mouthparts and patterned backs mark this warm-climate genus.
m | Rhipicephalus | rhipicephalus tick; rhipicephalus species | Students recognize it by the six-sided base of the mouthparts.
m | Western black-legged tick | ixodes pacificus; western blacklegged tick; I. pacificus; pacific blacklegged tick; california blacklegged tick; western deer tick | The main carrier of Lyme disease on the US Pacific coast.
m | Spinose ear tick | otobius megnini; ear tick; otobius; spiny ear tick; O. megnini; spinous ear tick | Its spiny young live deep in the ears of cattle and horses.
m | Soft tick | argasidae; argasid; argasid tick; soft ticks; soft-bodied tick; soft-shelled tick | The leathery family with no hard shield, quick to feed and leave.
m | Hard tick | ixodidae; ixodid; ixodid tick; hard ticks; hard-bodied tick | The family with a shield on its back, and nearly all ticks found on pets.
m | Australian paralysis tick | ixodes holocyclus; paralysis tick; I. holocyclus; dog paralysis tick; scrub tick; australian scrub tick; shellback tick; wattle tick; eastern paralysis tick; bottle tick | Every summer it fills emergency clinics on Australia's east coast.
m | Winter tick | dermacentor albipictus; moose tick; elk tick; D. albipictus; horse tick | Tens of thousands may gather on one moose.
m | Castor bean tick | ixodes ricinus; european castor bean tick; sheep tick; common european tick; I. ricinus; castor-bean tick; castor tick; european deer tick; european sheep tick; european hard tick | Europe's main Lyme tick, named after the seed it resembles when full.
m | Dermacentor | dermacentor tick; dermacentor species | Many of these ticks have ornate white markings on the shield.
z | Haemaphysalis | haemaphysalis tick; haemaphysalis species; haemaphysalis concinna; haemaphysalis punctata; red sheep tick; relict tick; haemaphysalis flava; haemaphysalis spinigera; haemaphysalis inermis; kyasanur forest disease tick; haemaphysalis hystricis; haemaphysalis bispinosa; haemaphysalis bancrofti; wallaby tick; haemaphysalis humerosa; haemaphysalis sulcata; haemaphysalis parva; haemaphysalis campanulata | Small ticks without eyes, more varied in Asia than in America.
z | Ornithodoros | relapsing fever tick; ornithodoros hermsi; ornithodoros turicata; tampan; ornithodoros moubata; ornithodoros coriaceus; pajaroello tick; pajahuello; african hut tampan; ornithodoros tick; O. hermsi; ornithodoros parkeri; african relapsing fever tick; ornithodoros erraticus; hut tampan; sand tampan; pajaroello; ornithodoros savignyi; tampan tick; ornithodoros porcinus; relapsing fever soft tick; ornithodoros puertoricensis; O. moubata; O. turicata; ornithodoros lahorensis; ornithodoros tholozani; ornithodoros rudis; cave tick; ornithodoros talaje; O. coriaceus; warthog tampan; talaje; eyed tampan; ornithodoros species; ornithodoros capensis; ornithodoros maritimus; seabird soft tick; ornithodoros gurneyi; kangaroo soft tick; alveonasus lahorensis | Cabin sleepers may be bitten at night and never know it.
z | Argas | fowl tick; argas persicus; poultry tick; chicken tick; pigeon tick; blue bug; argas reflexus; fowl tampan; european pigeon tick; argas radiatus; argas sanchezi; persian tick; argas tick; argas miniatus; bluebug; blue bug tick; argas walkerae; argas robertsi; argas species; persian fowl tick; argas arboreus; adobe tick; argas vespertilionis; miana bug | Hides in henhouse cracks by day and feeds on roosting birds by night.
z | Hyalomma | hyalomma marginatum; bont-legged tick; hyalomma anatolicum; mediterranean hyalomma; crimean-congo hemorrhagic fever tick; hyalomma tick; hyalomma rufipes; hyalomma dromedarii; camel tick; hyalomma truncatum; hyalomma asiaticum; hyalomma lusitanicum; hyalomma detritum; hyalomma scupense; giant tick; hyalomma excavatum; striped-leg tick; hyalomma impeltatum; hyalomma species; coarse bont-legged tick | Banded legs carry it running after its host.
z | Bont tick | amblyomma hebraeum; tropical bont tick; amblyomma variegatum; south african bont tick; A. variegatum; senegalese tick; heartwater tick; A. hebraeum; amblyomma lepidum; amblyomma gemma; amblyomma pomposum; giant tropical bont tick | Colorful African ticks that carry heartwater.
z | Brown ear tick | rhipicephalus appendiculatus; R. appendiculatus; east coast fever tick; african brown ear tick | Spreads East Coast fever, a cattle killer in eastern Africa.
z | Red-legged tick | rhipicephalus evertsi; rhipicephalus evertsi evertsi; R. evertsi | It infests horses and livestock in Africa on bright orange-red legs.
z | Pacific Coast tick | dermacentor occidentalis; D. occidentalis; west coast tick; western coast tick; pacific tick | A brush-country tick of California and Oregon.
z | Ornate dog tick | dermacentor reticulatus; ornate cow tick; marsh tick; meadow tick; D. reticulatus | Carries canine babesiosis through much of Europe.
z | Tropical horse tick | dermacentor nitens; anocentor nitens; D. nitens; anocentor; horse ear tick; anocentor tick | It lives in horses' ears and can bring piroplasmosis.
z | Cayenne tick | amblyomma cajennense; amblyomma mixtum; cajennense; amblyomma sculptum; A. cajennense; star tick; brazilian spotted fever tick; carrapato estrela; amblyomma tonelliae; amblyomma patinoi | Bites people and horses from south Texas to South America.
z | Rabbit tick | haemaphysalis leporispalustris; rabbit ticks; continental rabbit tick; H. leporispalustris; eastern rabbit tick; ixodes dentatus | It feeds on wild rabbits and birds and seldom bites people.
z | Groundhog tick | ixodes cookei; woodchuck tick; I. cookei; groundhog ticks; american castor bean tick | Carries Powassan virus but mostly stays near burrows.
z | Taiga tick | ixodes persulcatus; I. persulcatus; siberian tick; taiga ticks; russian tick; siberian taiga tick; tick-borne encephalitis tick | Brings tick-borne encephalitis across Russia and into northern Asia.
z | Hedgehog tick | ixodes hexagonus; hexagonal tick; european hedgehog tick; I. hexagonus; european dog tick | British dogs and cats often pick this one up in the garden.
z | Yellow dog tick | haemaphysalis leachi; haemaphysalis leachii; african dog tick; haemaphysalis elliptica; south african yellow dog tick; H. leachi; H. elliptica; southern african yellow dog tick | African dogs get severe babesiosis from its bite.
z | Seed tick | larval tick; seed ticks; tick larva; larval ticks; larva; six-legged tick | Newly hatched larvae climb on by the hundreds.
z | Bat tick | carios kelleyi; carios; alectorobius kelleyi; ixodes vespertilionis; antricola; ornithodoros kelleyi; short-legged bat tick; carios vespertilionis; long-legged bat tick; argasid bat tick; alectorobius; ixodes simplex; antricola delacruzi; antricola mexicanus; bat soft tick; nothoaspis; secretargas; chiropterargas; antricola ticks; reticulinasus | People meet it when bats leave the attic and hungry ticks stay.
z | Blue tick | african blue tick; rhipicephalus decoloratus; boophilus decoloratus | An African cattle tick that looks slate blue when full of blood.
z | Zebra tick | rhipicephalus pulchellus; yellow-backed tick; ivory-ornamented tick | East African males wear ivory and brown stripes.
z | Ornate sheep tick | dermacentor marginatus | A spring and fall tick of sheep in southern and central Europe.
z | Fox tick | ixodes canisuga; british dog tick; badger tick; ixodes canis | It lives in the dens and burrows of foxes and badgers in Europe.
z | Nymph | nymphal tick; tick nymph; nymphal ticks; deer tick nymph | The poppy-seed-sized stage that gives people most Lyme infections.
o | Squirrel tick | ixodes marxi | Tree squirrels in eastern North America carry this one, which seldom bites people.
o | Bird tick | ixodes frontalis; tree-hole tick; ixodes arboricola; ixodes lividus; ixodes auritulus; ixodes rothschildi; passerine tick; ixodes caledonicus; sand martin tick; ixodes unicavatus; ixodes philipi; ixodes signatus; haemaphysalis chordeilis; ixodes turdus; cormorant tick; amblyomma longirostre; ixodes kohlsi; ixodes eudyptidis; haemaphysalis doenitzi; ixodes laysanensis | Migrating birds carry many of these across oceans.
o | Kiwi tick | ixodes anatis; ixodes jacksoni; new zealand kiwi tick | It feeds on New Zealand's national bird.
o | Tuatara tick | amblyomma sphenodonti; archaeocroton sphenodonti; aponomma sphenodonti; archaeocroton | Tuatara are its only host, so both face the same threats.
o | Reptile tick | aponomma; bothriocroton; bothriocroton hydrosauri; snake tick; goanna tick; aponomma hydrosauri; amblyomma latum; amblyomma dissimile; iguana tick; amblyomma rotundatum; amblyomma exornatum; monitor lizard tick; amblyomma sabanerae; python tick; bothriocroton undatum; amblyomma gervaisi; aponomma latum; southern reptile tick; amblyomma varanense; toad tick; blue-tongue lizard tick; amblyomma limbatum; amblyomma helvolum; amblyomma albolimbatum; stump-tailed lizard tick; amblyomma fimbriatum; bothriocroton glebopalma; amblyomma crenatum; ball python tick; amblyomma pilosum; lizard tick; amblyomma cruciferum; amblyomma scutatum | Imported tortoises and pythons have carried some of them into the US.
o | Marsupial tick | koala tick; ixodes tasmani; common marsupial tick; ixodes trichosuri; ixodes australiensis; ixodes victoriensis; ixodes antechini; ixodes fecialis; ixodes myrmecobii; ixodes barkeri; ixodes cordifer; ixodes vestitus; ixodes hirsti; hirsts marsupial tick; possum tick | Koalas, possums and bandicoots each host ticks seldom seen elsewhere.
o | Elephant tick | amblyomma tholloni | Adults favor African elephants, while the young stages feed more widely.
o | Beady-legged winter horse tick | margaropus; margaropus winthemi; winter horse tick; beady-legged tick; margaropus reidi; giraffe tick; margaropus wileyi; margaropus tick | Males have swollen, bead-like legs and feed on African horses in winter.
o | Karoo paralysis tick | ixodes rubicundus; south african paralysis tick | Paralyzes sheep and goats in dry parts of South Africa.
o | Extinct amber tick | cornupalpatum; deinocroton; deinocroton draculi; compluriscutula; amber tick; fossil tick; dracula's terrible tick; compluriscutula vetulum; carios jerseyi; draculas tick; deinocroton copia; cornupalpatum burmanicum; amblyomma birmitum; ixodes succineus; khimaira fossus; dinosaur tick; cretaceous tick; baltic amber tick; ixodes antiquorum; haemaphysalis cretacea; khimaira; extinct tick | One in amber was found with a feather, likely from a dinosaur.
o | Nuttalliella | nuttalliella namaqua; namaqua tick; nuttalliellidae; nuttalliellid tick; living fossil tick | The only living member of a family between hard and soft ticks.
o | Tick as a group | ixodida; tick; metastigmata; ticks; prostriata; metastriata; ixodoidea; three-host tick; two-host tick; ornate tick; boophilid; inornate tick; multi-host tick; female tick; engorged tick; male tick | The plain word is correct, though the game hopes for a kind.
o | Less common Rhipicephalus species | rhipicephalus zambeziensis; rhipicephalus bursa; rhipicephalus simus; glossy tick; rhipicephalus turanicus; rhipicephalus compositus; rhipicephalus capensis; rhipicephalus sanguineus turanicus; glossy brown tick; rhipicephalus praetextatus; rhipicephalus haemaphysaloides; rhipicephalus pusillus; cape brown tick; rhipicephalus geigyi; rhipicephalus warburtoni; rhipicephalus punctatus | Africa has dozens of brown ticks that only an expert can tell apart.
o | Western American dog tick | dermacentor similis; western dog tick | Split from the American dog tick as its own species in 2021.
o | Less common Dermacentor species | dermacentor silvarum; dermacentor nuttalli; dermacentor niveus; dermacentor parumapertus; dermacentor halli; dermacentor hunteri; bighorn sheep tick; dermacentor auratus; ibex tick; dermacentor everestianus; dermacentor abaensis; dermacentor steini | Each has its own corner of the world, from Mongolia to desert bighorn country.
o | Less common Amblyomma species | amblyomma aureolatum; amblyomma imitator; amblyomma ovale; amblyomma parvum; amblyomma neumanni; amblyomma cohaerens; amblyomma testudinarium; amblyomma astrion; amblyomma geoemydae; amblyomma triste; marsh deer tick; amblyomma tigrinum; amblyomma inornatum; amblyomma coelebs; amblyomma brasiliense; amblyomma tapirellum; amblyomma tenellum; amblyomma romitii; amblyomma incisum; amblyomma hadanii; amblyomma scalpturatum; amblyomma latepunctatum; amblyomma goeldii; pig tick | Most of these live in the warm parts of the Americas, Africa and Asia.
o | Rhinoceros tick | rhino tick; amblyomma rhinocerotis; dermacentor rhinocerinus | Two handsome African ticks share the name, and both depend on rhinos.
o | Hippopotamus tick | cosmiomma; cosmiomma hippopotamense; hippo tick; hippopotamus tick | One of the rarest and most brightly colored of all ticks.
o | Tapir tick | tapir tick | Tapirs carry several large ticks through the forests of South America.
o | Capybara tick | amblyomma dubitatum | Capybaras host huge numbers along South American rivers.
o | Peccary tick | amblyomma naponense; amblyomma pecarium; javelina tick; amblyomma oblongoguttatum | Forest ticks of the piglike peccaries of the Americas.
o | Anteater tick | amblyomma nodosum; amblyomma calcaratum | Adults feed on anteaters, while the young prefer songbirds.
o | Armadillo tick | amblyomma auricularium; amblyomma pseudoconcolor | Armor does not keep ticks off an armadillo's belly.
o | Sloth tick | amblyomma varium | One of the largest hard ticks in the Americas.
o | Pangolin tick | amblyomma javanense | It clings beneath the scales of Asian pangolins.
o | Rhipicentor | rhipicentor nuttalli; rhipicentor bicornis | Only two species belong to this African genus.
o | Nosomma | nosomma monstrosum; buffalo tick | A single Asian species, found mostly on buffalo in and near India.
o | Anomalohimalaya | anomalohimalaya lama; anomalohimalis | Three rare species live on small mammals in the high mountains of Asia.
o | Raccoon tick | ixodes texanus | It is found on raccoons across much of North America.
o | Mouse tick | ixodes muris; ixodes angustus; vole tick; shrew tick; ixodes trianguliceps; ixodes soricis | Tiny burrow ticks of mice, voles and shrews.
o | Beaver tick | ixodes banksi | Beaver and muskrat lodges are its home.
o | Less common Ixodes species | ixodes spinipalpis; ixodes neotomae; ixodes kingi; rotund tick; ixodes sculptus; ixodes brunneus; ixodes affinis; ixodes keiransi; ixodes minor; ixodes baergi; ixodes hearlei; ixodes ochotonae; ixodes jellisoni; ixodes eastoni; ixodes tovari; ixodes howelli; ixodes woodi; ixodes rugosus; ixodes gregsoni; ixodes conepati; ixodes acuminatus; ixodes redikorzevi; ixodes ventalloi; ixodes apronophorus; ixodes eldaricus; ixodes ovatus; ixodes pavlovskyi; ixodes nipponensis; ixodes sinensis; ixodes granulatus; ixodes schillingsi; ixodes daveyi; ixodes kaiseri | The genus has well over 200 species, most of them tied to a few wild hosts.
o | Sour veld tick | ixodes pilosus; russet tick; ixodes pilosus group | It lives in the sour grassland and bush of South Africa.
o | Echidna tick | amblyomma echidnae; amblyomma australiense; bothriocroton concolor; bothriocroton oudemansi | Spines are no defense against it.
o | Platypus tick | ixodes ornithorhynchi | It feeds only on the platypus, often around the back legs.
o | Kangaroo tick | ornate kangaroo tick; amblyomma triguttatum | It also bites people and dogs in dry parts of Australia.
o | Wombat tick | bothriocroton auruginans | Wombats keep this heavy tick in their burrows and fur.
o | Southern paralysis tick | ixodes cornuatus; tasmanian paralysis tick | It takes the place of the better-known paralysis tick in Tasmania.
o | Tortoise tick | hyalomma aegyptium; gopher tortoise tick; amblyomma tuberculatum; african tortoise tick; amblyomma marmoreum; amblyomma sparsum; giant tortoise tick; amblyomma geochelone; amblyomma chabaudi; amblyomma nuttalli | Several kinds bear the name, and they have traveled the world on pet tortoises.
q | Penguin tick | seabird tick; ixodes uriae; seabird ticks; puffin and penguin tick; I. uriae; circumpolar seabird tick; antarctic tick; guillemot tick; ceratixodes uriae; subantarctic seabird tick; puffin tick | It lives on seabirds in the cold north and south. In king penguin colonies it needs three years to grow up.
x | Sheep ked | bed bug; flea; louse; lice; kissing bug; deer ked; bedbug; head louse; louse fly; swallow bug; deer fly; mosquito; melophagus; conenose bug; human louse | That is an insect with six legs as an adult, not a tick.
x | Mite | chigger; sarcoptes; demodex; ear mite; varroa; red mite; scabies mite; dermanyssus; spider mite; ornithonyssus; clover mite; cheyletiella; dust mite; water mite; otodectes; velvet mite; northern fowl mite; harvest mite; psoroptes; varroa mite | Ticks are a special group of large mites, and these smaller mites are not in it.
x | Spider | scorpion; brown recluse; black widow; pseudoscorpion; tarantula; daddy longlegs; harvestman; camel spider; solifugid; spider beetle; crab spider; opilionid | An arachnid like a tick, though it does not live by attaching to hosts.
x | Lyme disease | ehrlichia; anaplasma; babesia; rocky mountain spotted fever; borrelia; tick paralysis; tularemia; borrelia burgdorferi; anaplasmosis; babesiosis; ehrlichiosis; hepatozoon; powassan virus; rickettsia; ixodiphagus; alpha-gal syndrome; cytauxzoon; relapsing fever; heartwater; east coast fever | That is a disease or germ that ticks carry, not a tick.
`),
  prompt("adult-male-female-animal-name", "A name for an adult male, female or neutered animal", "Give the word itself, such as the special name for the male, female or castrated form of any animal. Names for babies and young animals do not count.", `
h | Mare | brood mare; broodmare; mares; mother horse; dry mare; maiden mare; zebra mare | The female horse, and the first word most horse people learn.
h | Stallion | stud horse; entire; stallions; intact male horse; entire horse; zebra stallion; zebra stud | The intact male horse, full of romance in books and films.
h | Bull | bulls; bull elephant; bull moose; bull whale; herd bull; bull seal; bull elk; bull alligator; bull giraffe; toro; bull camel; bull shark; bull bison; bull hippo; bull rhino; bull walrus; bull dolphin; male elephant | Males of cattle, elephants, whales, moose and even alligators share it.
h | Cow | cows; cow elephant; milk cow; cow moose; cow whale; dairy cow; elephant cow; cow elk; beef cow; cow seal; nurse cow; cow giraffe; cow buffalo; cow bison; cow manatee; camel cow; cow camel; cow hippo; cow rhino; giraffe cow | It names female elephants, whales and seals as well as cattle.
h | Rooster | roosters; chanticleer | The noisy male chicken that wakes the farm.
p | Vixen | she-fox; vixens; female fox; foxess | The female fox feels like the clever pick, and nearly everyone knows it.
m | Hen | hens; laying hen; turkey hen; hen pheasant; biddy; layer; broody hen; hen bird; jenny turkey; hen turkey; brood hen; hen salmon; hen lobster; hen canary; hen sparrow; hen linnet; hen wren; mother hen | Female chickens have it, and so do lobsters and salmon.
m | Gelding | geldings; castrated horse; gelded horse; cut horse | A castrated male horse, and the calm choice for many riders.
m | Ram | rams; tup; ram sheep; bighorn ram; tups; teaser ram | The male sheep, called a tup in much of Britain.
m | Ewe | ewes; ewe sheep; yow; draft ewe; cull ewe; cast ewe; draught ewe; milk ewe; yowe | The female sheep, spelled in a way that trips people up.
m | Boar | boars; stud boar; boar pig; guinea pig boar; boar hog; boar bear; he-bear; boar badger; boar raccoon; boar hedgehog | Male pigs, bears, badgers and guinea pigs all go by it.
m | Sow | sows; brood sow; sow bear; she-bear; guinea pig sow; sow pig; gestating sow; brood pig; sow badger; sow raccoon; sow hedgehog | Female pigs share the name with bears and guinea pigs.
m | Buck | bucks; buck rabbit; roebuck; buck goat; buck deer; billy buck; buck rat; buck kangaroo; buck antelope; stud buck; buck mouse | Deer, rabbits, goats and rats all have one.
m | Doe | does; doe rabbit; doe goat; doe deer; doe rat; female deer; doe kangaroo; doe hare; roe doe; doe mouse | The female counterpart of a buck, thanks to a famous song.
m | Steer | steers; feeder steer; castrated bull; beef steer; feedlot steer | A male calf castrated young and raised for beef.
m | Ox | oxen; draft ox; working ox; draught ox; plough ox | Usually an adult castrated male trained to pull.
m | Tom | tomcat; tom cat; king; toms; intact male cat; tom turkey; king cat; turkey cock; turkeycock; unneutered tom | Both cats and turkeys have toms.
m | Queen | queen cat; queen bee; queens; breeding queen; queen ant; queen wasp; queen termite; female cat | Cats, bees, ants and wasps all have one.
m | Bitch | female dog; brood bitch; she-dog; breeding bitch; bitch fox; bitch wolf; she-wolf; female wolf; bitch otter | The correct kennel word, however rude it sounds elsewhere.
m | Stud | stud dog; studs; stud male; breeding male; stud cat; stud bull | A male kept for breeding, whether horse, dog or cat.
m | Billy goat | billy; billies; he-goat; billygoat; billy goats | The everyday male goat, though breeders prefer buck.
m | Nanny goat | nanny; nannies; nannygoat; she-goat; nanny goats | The everyday female goat, though breeders prefer doe.
m | Stag | stags; red deer stag; royal stag; imperial stag; hummel; deer stag; royal; staggard; staggart; stag deer; bull stag; stag steer; staggy steer; stag cattle | A male red deer, and also a farm animal castrated late in life.
m | Hind | hinds; red deer hind | The female red deer, a word most people meet in stories.
m | Jenny | jennet; jennies; jenny donkey; female donkey; jenny ass; she-ass; jinny; donkey mare; jenny wren; jenny bird | The female donkey, and jennet is an old variation.
m | Jack | jackass; jack donkey; jackstock; jacks; jack ass; mammoth jack; male donkey; breeding jack; jack hare; donkey stallion; merlin jack; jack merlin; male merlin; jack salmon; possum jack; jack opossum | The male donkey that sires mules.
m | Drake | drakes; mallard drake; greenhead; male duck; duck drake; mallard greenhead; sprig; bull sprig; muscovy drake | The male duck, often the brighter one, such as a greenhead mallard.
m | Duck | ducks; suzie; duck hen; hen duck; female duck; hen mallard; susie | Strictly speaking, the plain word means the female.
m | Gander | ganders; male goose; goose gander; stag goose | A male goose, although few people can tell by looking.
m | Goose | geese; female goose; goose hen; dame goose | Strictly the female, while the male has his own name.
m | Peacock | peacocks; pea cock; male peafowl; cock peafowl | The male with the train, though people use the word for both sexes.
m | Peahen | peahens; pea hen; female peafowl | The plain brown female peafowl that does the choosing.
m | Lioness | lionesses; female lion; she-lion | She does most of the hunting for the pride.
m | Sire | sires; father; daddy; dad; herd sire; male parent; herdsire | The father on a pedigree in nearly every farm species.
m | Dam | dams; mother; mama; female parent; mom; brood dam; mother animal | The mother on a pedigree, not a wall across a river.
m | Cock | cocks; cock bird; cock pheasant; cock robin; cock sparrow; cock pigeon; cock canary; cock wren; cocksparrow; cock blackbird; cock linnet; cock finch; cock sparrer; cockbird; cock lobster; cock crab; cockerel | The male of nearly any bird, from chickens to robins.
m | Hart | harts; hart royal; hart of ten | An old word for a male red deer, found on many English pub signs.
m | Gobbler | turkey gobbler; gobblers; longbeard; tom turkey gobbler | A male turkey, named for the sound that carries through spring woods.
m | Tod | todd; tod fox; reynard; male fox; dog fox; dogfox; fox dog | The male fox, as in the story of Tod and Copper.
m | Neuter | neutered; altered; altered male; altered female; desexed; fixed; neuters; neutered male; neutered female; altered cat; desexed cat; neutered cat; desexed dog; neutered dog; altered dog | The everyday word for an animal that can no longer breed.
m | Spayed female | spayed; spays; spayed cat; spayed bitch; spayed dog; speyed heifer; spay | The surgery itself becomes the name on a clinic record.
z | Wether | wethers; bellwether; castrated sheep; bell wether; castrated ram; castrated goat; wedder; goat wether; pet wether; wether goat; castrated buck | A castrated sheep or goat, and the leader's bell gave us bellwether.
z | Barrow | barrows; castrated pig; barrow hog; barrow pig; castrated boar; hog; market hog; hogs; butcher hog | A male pig castrated while young, and pet pig owners know it well.
z | Capon | capons; castrated rooster; caponized rooster; caponized cock; castrated cockerel; capon chicken | A castrated rooster raised for tender meat.
z | Hob | hobs; ferret hob; male ferret; intact male ferret | The intact male ferret, larger and muskier than his mate.
z | Jill | jills; female ferret; gill; ferret jill; jill ferret; intact female ferret; jill kangaroo | The intact female ferret, who can fall ill if left in heat.
z | Sprite | spayed ferret; ferret sprite; spayed female ferret; sprites; spayed jill | A cute name for a female ferret after her spay.
z | Hoblet | vasectomized ferret; hobblet; vasectomised hob; vasectomised ferret; vasectomized hob; hoblets | A vasectomized male ferret used to bring jills out of heat.
z | Cob | cobs; male swan; cob swan | The male swan, with the larger knob on his bill.
z | Pen | female swan; pens; pen swan | The female swan, and a trap for crossword solvers.
z | Tigress | tigresses; female tiger; she-tiger | The female tiger, better known than her leopard cousin's name.
z | Leopardess | leopardesses; female leopard | The female leopard, who raises her cubs alone.
z | Lion | lions; male lion | The maned male, though people use the word for both sexes.
z | Dog | dogs; dog otter; male dog; dog wolf; he-wolf; entire dog; he-dog | At shows and in pedigrees, a dog means a male.
z | Heifer | first-calf heifer; heifers; bred heifer; springing heifer; springer; replacement heifer; heiferette; spayed heifer; open heifer; in-calf heifer; quey | A female that has not had a calf, often fully grown by then.
z | Bullock | bullocks; bullock steer | In Britain a castrated male, while some US sale lists mean a young bull.
z | Gilt | gilts; replacement gilt; bred gilt; breeding gilt; maiden sow; maiden gilt; open gilt | A female pig that has not yet farrowed, though she may be old enough to breed.
z | Drone | drones; drone bee; male bee; drone honey bee; male honey bee; drone wasp | The male bee has no sting and one job.
z | Worker | worker bee; worker ant; workers; worker wasp; forager bee; forager; nurse bee; major worker; honey bee worker | Worker bees and ants are females that rarely lay eggs.
z | Boomer | old man kangaroo; boomer kangaroo; boomers; jack kangaroo; old man; buck roo | A big male kangaroo, as in the Australian Christmas song.
z | Flyer | blue flyer; flier; flyers; doe roo; roo flyer; blue flier | A female kangaroo, sometimes called a blue flyer for her gray coat.
z | Silverback | silver back; silverback gorilla; blackback; silverbacks; blackback gorilla; black-back | A mature male gorilla earns this saddle of pale hair.
z | Ridgling | rig; cryptorchid; ridgeling; rigling; monorchid; rig horse; high flanker; ridgel; cryptorchid stallion; ridgil | A male with a testicle that never came down, which makes him act like a stallion.
z | Teaser | gomer; gomer bull; teaser bull; teaser stallion; vasectomized bull; sidewinder; vasectomised ram; teaser buck; vasectomised bull; marker bull; vasectomized ram; teaser tom; vasectomized buck; vasectomized tom; penectomized bull; detector bull; vasectomised tom; vasectomized male | A male that finds females in heat but cannot make them pregnant.
z | John | horse mule; male mule; johns; horse mules; jack mule; john mule | The male mule, usually gelded because he is sterile but still stallion-tempered.
z | Macho | llama macho; male llama; machos; alpaca macho; male alpaca | Llama and alpaca breeders borrow this Spanish word for an intact male.
z | Blackcock | heathcock; heath cock; black cock | The glossy male black grouse, famous for his spring dance.
z | Molly | mollie; molly cat; molly mule; mare mule; mollie mule; female mule | It names a female mule, and many people use it for a female cat too.
z | Tiger | male tiger; tigers | Used strictly, the plain word means the male.
z | Leopard | male leopard; leopards | Strictly the male, and not often sorted from his mate by name.
z | Hembra | hembras; llama hembra; female alpaca; alpaca hembra; female llama | Spanish for female, and the usual word for a female llama or alpaca.
z | Proud cut | proud-cut gelding; false rig; riggish gelding | Horse people say it of a gelding who still acts like a stallion.
z | Castrate | castrated male; castrated; gelded; geld; castrated dog; castrates | It serves as a noun for any castrated male.
z | Dry cow | dry doe; dry ewe | A dairy cow having her rest between milking seasons.
z | Open cow | farrow cow; gast cow | The cattle term for a cow that is not pregnant.
z | Soldier | soldier ant | A large-headed female worker ant that defends the nest.
o | Tiercel | tercel; tarcel; terzel; tassel; tercel falcon; tiercel gentle; male falcon; male hawk; tercel-gentle; tercels; tiercels; male goshawk; tercel goshawk | A male falcon, about a third smaller than his mate.
o | Falcon | female falcon; female peregrine; falcon-gentle | To a falconer, only the female peregrine deserves the plain name.
o | Musket | musket sparrowhawk; male sparrowhawk; spar jack | The male sparrowhawk, small enough that the gun may have been named after him.
o | Reeve | ree; reeves; female ruff | The female of the ruff, a wading bird.
o | Jimmy | jimmy crab; male crab; jimmies; whale jimmy; jimmie | The male blue crab, whose narrow apron looks a bit like a monument.
o | Beachmaster | seecatch; harem bull; sea catch; harem master; beach master; seacatch; sea bull; seecatchie | A bull seal that holds a stretch of beach and its females.
o | Poularde | poulard; spayed hen; poulardes; poulard hen; poulards; french poularde | A fattened hen that has been spayed or kept from laying.
o | Seg | bull seg; segg; late-castrated male | Northern English and Scottish farmers used it for a bull or boar cut after maturing.
o | Lapin | castrated rabbit; lapins; neutered rabbit; neutered buck; rabbit lapin | A name used by rabbit keepers for a castrated buck.
o | Havier | castrated deer; haviers; hevier; heavier; haver; hevier deer; haviour | An old word for a castrated stag on a deer park.
o | Crone | old ewe; broken-mouthed ewe; gummer; crones; broken mouth ewe; kebbie; crock; gummy; short-mouthed ewe; crock ewe; broker; kebber; full mouth; broken mouth; gummer ewe | A ewe so old that her teeth are failing.
o | Freemartin | martin heifer; freemartin heifer | A usually sterile heifer born as twin to a bull calf.
o | Seastallion | sea stallion | The male seahorse, and the one who gets pregnant.
o | Naga | she-camel; female camel | One of the many Arabic words for a female camel.
o | Brawner | stag pig; boar stag; stag boar; stag hog | A boar castrated late and fattened for the table.
o | Pantheress | female panther; black pantheress | Rare in biology books, but easy to find in adventure stories.
o | Jaguaress | female jaguar | Adding -ess works for one more big cat.
o | Cheetahess | female cheetah | An uncommon word, even though it follows the usual -ess pattern.
o | Greyhen | grayhen; gray hen; heath hen; grey hen | The mottled brown female of the black grouse.
o | Moorcock | moor cock; gorcock; gor-cock | The male red grouse of the British moors.
o | Formel | formal; formel eagle | A medieval word for a female hawk or eagle, used by Chaucer.
o | Jerkin | male gyrfalcon | The smaller mate of the gyrfalcon.
o | Lanneret | male lanner falcon; male lanner | The male of the lanner falcon.
o | Sakret | sakeret; saker male; male saker | The male of the saker, a big desert falcon.
o | Robin | male hobby; robin hobby | Falconers use it for the male of a small falcon called the hobby.
o | Ruff | ruffs; male ruff; ruff bird | The male of a wading bird that grows a showy collar each spring.
o | Sook | sooks; female crab; she-crab; sally crab; sally; hen crab; jenny crab; blue crab sook | The mature female blue crab, with a wide rounded apron.
o | Berried hen | berried female; sponge crab; berried lobster | A female crab or lobster carrying her eggs outside her body.
o | Matka | matkah; matka seal | A female fur seal, from the Russian for mother.
o | Barrener | barren cow; barren mare; barren ewe; barren doe; barrens; empty ewe; drape cow; drape | A cow or other female that did not get pregnant this season.
o | Yeld | geld ewe; yeld ewe; yeld mare; yell; eild; eild ewe; yeld hind | A Scottish word for a female that is barren or not giving milk.
o | Milter | cock fish; buckfish; milt fish; cock salmon; buck salmon; cockfish; male fish; male salmon | A male fish in breeding season, named for his milt.
o | Spawner | hen fish; roe fish; henfish; doe fish; roe salmon; female fish | A female fish that is ready to lay her eggs.
o | Baggit | rawner; baggot | A female salmon that has not shed her eggs by the usual time.
o | Seamare | sea mare; female seahorse | The female seahorse, who hands her eggs to the male.
o | She-elephant | elephantess; female elephant | An old storybook word for a cow elephant.
o | Hobble | castrated hob; neutered hob; ferret hobble | British sources use it for a castrated ferret, while American ones say gib.
o | Gimmer | theave; two-tooth ewe; shearling ewe; shearling | A young ewe between her first and second shearing.
o | Stot | stott; stot cattle | A Scottish and northern English word for a young castrated ox.
o | Dinmont | dinmont wether | A Border word for a wether between his first and second shearing.
o | Matriarch | lead cow elephant; elephant matriarch | The senior female who leads a family of elephants.
o | Gyne | queen-caste ant; female reproductive ant | The scientific word for a female ant able to become a queen.
q | Gib | gibbed cat; gib cat; neutered tomcat; castrated cat; castrated tomcat; neutered male cat; gibs; neutered male ferret; gib ferret; castrated male cat; neutered tom; castrated ferret; gibbe; ferret gib; neutered ferret; gibb | A castrated tomcat, from a short form of the name Gilbert. Ferret keepers use the same word for a neutered male.
x | Foal | puppy; kitten; calf; lamb; piglet; chick; kid; filly; colt; fawn; cub; duckling; joey; kit; leveret; pup; pullet; gosling; cygnet; jake; poult; shoat; hogget; yearling; weanling; cria; eyas; whelp; squab | That is the word for a young animal, not an adult.
x | Mule | hinny; pony; zorse; liger; donkey; horse; burro; zonkey; cattle; geep; cattalo; beefalo; sheep; pig; goat; deer; chicken; swine; cat; rabbit; tigon; bear; fox; zebra; swan; ferret; elephant; kangaroo; turkey; poultry; pheasant | That names the kind of animal, not its sex.
x | Herd | pride; flock; gaggle; murder; pack; litter; pod; clowder; colony; mob; harem; school; sounder; drove; troop; swarm; band; brood; covey; business | That is a word for a group of animals.
x | Mammoth | bobcat; thoroughbred; angus; holstein; mouser; bronco; mustang; nag; warmblood; draft horse; hound; tabby; stray; charger; maverick; hack; palfrey; destrier; gaited horse; pointer; steed; feral cat; barn cat; broiler | That is a breed, a job or a type, and it says nothing about sex.
`),
];
