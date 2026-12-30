// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set28 = [
  prompt("horse-tack-equipment", "A piece of tack or equipment worn by or used on a horse", "Riding, driving, handling, grooming, protective and training gear, and named parts of a saddle or bridle. Vet instruments, drugs, liquids, vehicles, stable supplies and rider clothing do not count.", `
h | Saddle | saddles; riding saddle; horse saddle; pony saddle | The seat that comes to mind before any other piece of tack.
h | Bridle | bridles; horse bridle; headstall and reins; snaffle bridle; english bridle; western bridle; riding bridle | It holds the bit and reins on the horse's head.
h | Halter | headcollar; head collar; rope halter; halters; nylon halter; leather halter; breakaway halter; show halter; stable halter; foal halter; head-collar; bronc halter | Worn for leading and tying, and usually the first thing a foal learns.
h | Bit | bits; mouthpiece; horse bit; bit mouthpiece; mouth bit | The metal or rubber piece in the gap between the front and back teeth.
h | Stirrup | stirrups; stirrup iron; stirrup irons; irons; oxbow stirrup; peacock stirrup; safety stirrup; peacock iron | It gives the rider's foot a place to rest and push.
p | Martingale | running martingale; standing martingale; tie-down; tiedown; irish martingale; bib martingale; german martingale; tie down; training fork; martingales; running fork | A strap that limits head tossing, and a word riders love to produce.
m | Girth | cinch; girths; saddle girth; western cinch; back cinch; dressage girth; cincha; flank cinch; cinches; belly strap; rear cinch; girth strap; mohair cinch; fleece girth; girth cover; string girth; elastic girth | It holds the saddle on, so everybody checks it twice.
m | Reins | rein; split reins; bridle reins; roping reins; laced reins; rubber reins; barrel reins; romal; romal reins; side rope reins; bronc rein | The rider's line to the horse's mouth.
m | Lead rope | lead; lead shank; leadrope; lead line; leading rein; chain shank; stud chain; stud shank; lead chain; lead rein; halter rope; tie rope; cotton lead rope; lunge shank | Clipped to the halter for every walk to the paddock.
m | Saddle pad | saddle blanket; numnah; saddlecloth; navajo blanket; half pad; saddle cloth; dressage pad; riser pad; saddle pads; sheepskin pad; gel pad; wool pad; shabrack; shabraque; pommel pad; wither pad; navajo pad; corrective pad; sheepskin; sheepskin half pad | It protects the back and soaks up sweat.
m | Horseshoe | shoe; shoes; horse shoes; egg bar shoe; bar shoe; heart bar shoe; aluminum shoe; keg shoe; racing plate; glue-on shoe; plastic shoe; steel shoe; hoof shoe; glue-on shoes; horseshoes; racing plates; rocker shoe; wedge shoe; sliding plate; slide shoe | A luck charm for people and hard-wearing footwear for hooves.
m | Blanket | horse blanket; turnout blanket; rug; turnout rug; stable blanket; winter blanket; sheet; rain sheet; horse rug; turnout sheet; stable rug; blankets; new zealand rug; stable sheet; rugs; quilted blanket; heavyweight blanket; turnout; jute rug | From light sheets to thick winter rugs, there is one for every season.
m | Lunge line | longe line; lunge rein; longeing line; lungeline; longe rope; lunging line; lunge rope; longe rein; longe; lunge; lungeing rein | A long line lets a horse work in circles around the handler.
m | Hackamore | mechanical hackamore; jaquima; bosal hackamore; german hackamore; hackamores | It steers by pressure on the nose and jaw with no bit in the mouth.
m | Fly mask | fly masks; fly hood; fly fringe; UV mask; guardian mask; fly mask with ears; fly browband; eye shield | Fine mesh keeps flies and sun off the eyes.
m | Leg boots | Splint boots; boots; brushing boots; horse boots; sport boots; tendon boots; open-front boots; galloping boots; fetlock boots; splint boot; sport medicine boots; skid boots; jumping boots; SMB; ankle boots; protective boots; brushing boot; cross country boots; tendon boot; shin boots | Guards such as splint and tendon boots soften the knock of a stray hoof.
m | Bell boots | overreach boots; over-reach boots; bell boot; overreach boot; no-turn bell boots; petal boots | Rubber cuffs shield the heels from a hind toe.
m | Leg wraps | Polo wraps; polo wrap; bandage; standing wraps; bandages; polo bandage; stable bandage; exercise bandages; stable wraps; polos; quilts; stable bandages; standing bandages; leg wrap; exercise bandage; leg bandages; no-bow wraps; pillow wraps; standing wrap; track bandages; vetrap; polo wraps | Polos, standing bandages and track wraps are neat only after much practice.
m | Harness | driving harness; work harness; draft harness; horse harness; carriage harness; plow harness; racing harness; cart harness; harnesses; fine harness | The set of straps that lets a horse pull a load.
m | Breastplate | breast collar; breastcollar; breast plate; breastgirth; breast girth; roping breast collar; breast strap; five-point breastplate; hunting breastplate; pulling collar; polo breastplate; breastcollars; breaststrap; hunter breastplate | It stops the saddle from slipping back on hills and over jumps.
m | Blinkers | blinders; winkers; blinder hood; blinker hood; eye cups; blinders on bridle; pacifiers; blinker; blinkered hood; racing blinkers; race hood; pacifier hood | Eye cups keep a racing or driving horse looking ahead.
m | Curry comb | curry; currycomb; rubber curry; metal curry comb; curry glove; grooming mitt; grooming glove; jelly scrubber; grooming gloves; rubber curry comb | Rubbed in circles, it lifts mud and loose hair.
m | Hoof pick | hoofpick; hoof picks; foot pick; hoof cleaner; pick; folding hoof pick | A small hook for digging out stones and packed dirt.
m | Whip | crop; riding crop; dressage whip; lunge whip; longe whip; carriage whip; driving whip; jumping bat; bat; racing whip; stick; whips; buggy whip; carrot stick; training stick; training whip; quirt; schooling whip; horsemans stick; in-hand whip | An extension of the rider's leg or the handler's arm.
m | Snaffle bit | snaffle; loose ring snaffle; eggbutt; eggbutt snaffle; d-ring snaffle; d-ring; full cheek snaffle; o-ring snaffle; french link; hanging cheek snaffle; baucher; twisted wire snaffle; dr bristol; happy mouth; fulmer; french link snaffle; full cheek; dee ring; loose ring; jointed snaffle; o ring; mullen mouth snaffle; single-jointed snaffle; french snaffle; baucher snaffle; dee ring snaffle; lozenge snaffle; rubber snaffle; twisted wire; twisted wire bit | Pressure passes straight to the mouth with no lever shanks.
m | Bosal | bosalito; bosal noseband; rawhide noseband | The braided rawhide noseband of the traditional California hackamore.
z | Curb bit | curb; shank bit; weymouth; western curb bit; tom thumb bit; weymouth bit; leverage bit; grazing bit; tom thumb; bit with shanks; correction bit; shanked bit; walking horse bit; myler bit; port mouth bit; ported bit; western bit | Its shanks act as levers on the mouth, chin and poll.
z | Pelham bit | pelham; rugby pelham; mullen mouth pelham | One mouthpiece with two rein rings mixes snaffle and curb action.
z | Gag bit | gag; elevator bit; american gag; dutch gag; three-ring bit; bubble bit; wonder bit; continental gag; cheltenham gag; gag snaffle; draw gag; gag bridle; three ring gag; pessoa bit; 3-ring; pessoa gag; elevator | The cheek slides or levers upward, adding pressure on the poll.
z | Double bridle | weymouth bridle; full bridle; bridoon; bradoon; weymouth set; two-bit bridle; bridoon and curb; bradoon bit; bridoon bit | High-level dressage horses may carry two bits and two sets of reins.
z | Noseband | cavesson; flash noseband; figure eight noseband; crank noseband; drop noseband; grackle; flash; figure-8 noseband; mexican noseband; nosebands; flash strap; figure 8 noseband; caveson; flash cavesson; hanoverian noseband; crank cavesson; grackle noseband; kineton noseband; micklem bridle; lever noseband; noseband with crank; micklem; australian cheeker; plain cavesson; figure eight; figure 8 | Different patterns help to keep the mouth closed or steady the bit.
z | Browband | brow band; forehead band; crystal browband; bling browband | It stops the bridle from sliding back over the neck.
z | Headstall | split ear headstall; bridle path strap; browband headstall; slip ear headstall; one-ear headstall; ear piece | The strap assembly over the head that holds the bit in place.
z | Throatlatch | throat lash; throatlash; throat latch; throat strap; throat latch strap | A loose strap under the jowl keeps the bridle from being rubbed off.
z | Curb chain | curb strap; chin strap; curb chain hook; curb hook; curb chain cover; curb guard; polo curb chain; chin chain | It tightens in the chin groove when a curb bit is used.
z | Crupper | tail strap; tail crupper; cruppers; crouper; back strap; backstrap; saddle crupper | A loop beneath the tail keeps mule and pony saddles from sliding forward.
z | Breeching | britching; breaching; breech strap; britchen; brichen; kicking strap; holdback strap; breeching strap; hip strap | The strap around the haunches lets a driving horse brake the cart.
z | Horse collar | collar; hames; neck collar; hames and collar; draft collar; full collar; hame straps; collar and hames; work collar; collar pad; hame; pulling neck collar | A padded collar spreads the load, so horses can plow without choking.
z | Surcingle | lunging surcingle; roller; training surcingle; anti-cast roller; vaulting surcingle; lungeing roller; longeing surcingle; overgirth; surcingle belt; overgirth strap; vaulting roller | A band around the barrel for training, vaulting or holding blankets.
z | Side reins | side rein; elastic side reins; vienna reins; sliding side reins; donut side reins; lauffer reins; vienna side reins | Fixed reins used mainly on the lunge to encourage steady contact.
z | Draw reins | draw rein; running reins; german reins; draw rein set; sliding reins; running rein; german running reins; balancing rein | A pulley-style rein that multiplies the rider's hand, so it is debated.
z | Hoof boot | hoof boots; easyboot; cavallo boots; easy boot; medicine boot; soaking boot; poultice boot; scoot boots; barrier boot; davis boot; trail boot; cavallo; renegade boots; hoof soaking boot; easyboots; therapy boot; soft ride boots; softride boots; hoof slipper | A removable shoe for barefoot horses and for soaking sore feet.
z | Shipping boots | travel boots; shipping wraps; trailer boots; transport boots; travel bandages; traveling boots; shipping bandages; shipping boot; travel wraps | Tall padded boots guard the legs during a trailer ride.
z | Tail wrap | tail bandage; tail bag; tail guard; tail wraps; tail bandages; tail sleeve; tail tie | It keeps the tail clean for shows, breeding, foaling or travel.
z | Twitch | nose twitch; humane twitch; rope twitch; chain twitch; lip twitch; lip chain; nose clamp; twitches; shoulder twitch; kendal twitch; stallion chain | Pressure on the upper lip distracts a horse during brief procedures.
z | Hobbles | hobble; breeding hobbles; grazing hobbles; sideline; picket line hobbles; leg hobbles; picket hobble; hopples; casting hobbles; kicking hobbles; hopple; scotch hobble; pacing hobbles; one-leg hobble; pacer hopples; knee hobble | Straps on the legs limit straying, kicking or a change of gait.
z | Grooming brush | Body brush; dandy brush; brush; soft brush; finishing brush; stiff brush; face brush; hard brush; horsehair brush; flick brush; dandybrush; brushes; medium brush; rice root brush; wisp; water brush; hoof brush | Each grooming box has several, from stiff mud brushes to soft finishers.
z | Mane and tail comb | Mane comb; mane pulling comb; pulling comb; tail comb; mane and tail brush; thinning comb; mane brush; detangling brush; tail brush | Used to thin, shorten or tidy manes before braiding.
z | Sweat scraper | scraper; water scraper; loop scraper | It squeegees water off a horse after a bath.
z | Clippers | body clippers; hair clippers; horse clippers; trimmers; bridle path clippers; clipper; clipper blades; electric clippers; horse trimmer | Winter coats, bridle paths and surgical sites all call for a set.
z | Cooler | sweat sheet; wool cooler; fleece cooler; anti-sweat sheet; irish knit; scrim; fleece rug; fleece sheet; anti-sweat rug; dress sheet; paddock sheet; show sheet; cooler sheet; jersey rug | A breathable cover draws moisture away after exercise.
z | Fly sheet | fly rug; mesh sheet; fly blanket; sweet itch rug; summer sheet; bug armor; bug sheet; sweet itch blanket; belly band; fly gear; boett rug | Mesh covers spare itchy horses from biting midges and flies.
z | Grazing muzzle | muzzle; grazing mask; muzzles; bucket muzzle; greenguard; bite muzzle; anti-graze muzzle; easy breathe muzzle | It slows grass intake for ponies prone to founder.
z | Cribbing collar | cribbing strap; crib strap; miracle collar; windsucking collar; cribbing muzzle; anti-cribbing strap; dare collar; miracle cribbing collar; crib collar; cribbing collars; french cribbing strap; cribbing ring | Pressure behind the jaw discourages gripping wood and gulping air.
z | Stirrup leathers | stirrup leather; leathers; stirrup strap; stirrup straps | The straps that hang the stirrups and set the rider's leg length.
z | Saddle horn | horn; roping horn; western horn; pommel horn; horn wrap; dally horn | Cowboys wind a rope around it to hold a roped steer.
z | Saddle tree | tree; saddle tree frame; ralide tree; flex tree; bars of the saddle; wooden tree; steel tree | The hidden frame decides whether a saddle fits the horse's back.
z | Pommel | swell; saddle pommel; saddle swells; fork of the saddle; saddle fork; front arch | The raised front of the saddle clears the withers.
z | Western saddle | stock saddle; roping saddle; barrel saddle; barrel racing saddle; cutting saddle; trail saddle; cowboy saddle; reining saddle; stockman's saddle; australian stock saddle; ranch saddle; australian saddle; aussie saddle; wade saddle; pleasure saddle; charro saddle | Made for long days and roped cattle, with a horn in front.
z | English saddle | dressage saddle; jumping saddle; close contact saddle; all-purpose saddle; hunt seat saddle; hunter saddle; cross country saddle; jump saddle; general purpose saddle; forward seat saddle; monoflap saddle; GP saddle; event saddle; polo saddle; show saddle; lane fox saddle; cutback saddle; close-contact saddle | Light and hornless, with styles for jumping, dressage and show.
z | Overcheck | bearing rein; check rein; overcheck rein; checkrein; overdraw; sidecheck; side check; check reins; bearing reins | It keeps a driving horse's head up, and Black Beauty campaigned against it.
z | Bit guard | bit guards; bit burr; rubber bit guard; bit converter; bit butterflies; pelham converter; bit loops; bit wrap; bit tape; bit hobble; cheekers; pelham rounding; bit keeper; bit warmer; tongue port; bit cover; roundings; bit lifter; rubber cheekers; cheek guards; cheek guard | Rubber rings stop a bit from pinching the corners of the lips.
z | Horseshoe studs | studs; caulks; calks; borium; ice studs; screw-in studs; ice nails; road studs; borium tips; stud plugs; drill tech | Screwed into the shoe for grip on grass or ice.
z | Spurs | spur; prince of wales spurs; rowel; western spurs; roller spurs; rowels; english spurs; spur straps; swan neck spurs; bumper spurs; hammerhead spurs; dummy spurs | Worn by the rider but used on the horse to sharpen a leg aid.
z | Lunging cavesson | longeing cavesson; lungeing cavesson; lunge cavesson; serreta; lunge caveson; longe cavesson; kappzaum; lunging caveson; lungeing headcollar | A sturdy noseband with rings gives control without pulling on a bit.
z | Chambon |  | A cord from girth to poll to bit asks a lunged horse to lower its head.
z | Pack saddle | sawbuck; decker saddle; packsaddle; pack saddles; decker pack saddle; crossbuck saddle; pack rig; sawbuck pack saddle; sawbuck saddle; mule pack; pack saddle bags | Its frame carries loads instead of a rider into the backcountry.
z | Sidesaddle | side saddle; side-saddle; ladies saddle; leaping horn; sidesaddles | Queens and Downton Abbey riders kept both legs on one side.
z | Lariat | lasso; rope; catch rope; reata; riata; ranch rope; roping rope; horn knot | Horses learn young to accept rope swinging near their ears.
z | Cross ties | crossties; bungee tie; trailer tie; cross tie; crosstie; breakaway tie; trailer ties | Two ropes from opposite walls hold a horse still for grooming.
z | Feed bag | nosebag; nose bag; feedbag; hay bag mask | Hung over the nose so a working horse can eat its grain anywhere.
z | Racing saddle | race saddle; exercise saddle; jockey saddle; flat saddle; racing tack | Some weigh less than a pound, to save every ounce.
z | Bronc saddle | rodeo saddle; association saddle; bronc riding saddle | Rodeo gear built for staying on a horse that would rather you did not.
z | Treeless saddle | bareback saddle; flexible saddle | It bends with the back because it has no rigid frame.
z | Highline | picket line; high line; picket pin; tether; stake line; picket rope; tie line | Campers tie horses to a rope strung between trees to spare the bark.
z | Grass reins | anti-grazing reins; daisy reins; anti-grazing rein; daisy rein; grass rein | A child's best defense against a pony diving for grass.
z | Billet | billets; billet straps; girth straps; off billet; girth billet | These straps hold the girth or cinch to the saddle.
z | Saddle flap | flap; saddle flaps | This leather panel sits between the rider's leg and the horse's side.
z | Hoof rasp | rasp; hoof file; farrier's rasp; farrier rasp; hoof buffer | A long two-sided file that levels the trimmed foot.
z | Hoof nippers | nippers; hoof trimmers; hoof nipper; farrier nippers; hoof cutters | Long-handled jaws trim away extra hoof wall.
z | Hoof knife | farrier's knife; loop knife; drawing knife; hoof loop knife | Its curled tip pares away dead sole and frog.
z | Hoof stand | hoof jack; hoofjack; farrier stand; hoof cradle; hoof sling | It holds the foot up to save the farrier's back.
z | Hoof testers | hoof tester; hoof tongs | Large pincers that find a sore spot in the foot.
z | Hoof pad | hoof pads; snow pads; wedge pad; shoe pads; snowball pads; wedge pads; pour-in pads; frog support pad; rim pads; leather hoof pad | Fitted under a shoe to cushion the sole or shed snow.
z | Shedding blade | shedding comb; shedding tool; shedding block; sleekez; grooming block; shedding rake; shedding edge | A toothed loop that brings out clouds of spring hair.
z | Sponge | grooming sponge; body sponge | Simple gear for faces, sweat marks and a last polish.
z | Cantle | saddle cantle; back of the saddle | The raised back edge keeps a rider from sliding off behind.
z | Bitless bridle | bitless; sidepull; side pull; cross-under bitless bridle; crossunder bitless bridle; bitless headstall | Side-pulls and cross-under designs suit horses with sore mouths.
z | Mecate | mecate reins; mecate rein; horsehair rope reins | A single long horsehair rope forms both reins and a lead.
z | Kimblewick | kimberwick; kimberwicke; kimblewick bit; kimberwick bit; uxeter | A mild curb with D-shaped cheeks and only one pair of reins.
z | Crownpiece | crown piece; headpiece; bridle headpiece; monocrown; poll strap; bridle crown; poll pad; poll guard | It lies behind the ears and carries the weight of the bridle.
z | Cheekpiece | cheekpieces; cheek pieces; cheek strap; cheek piece | A pair of buckled straps sets how high the bit hangs.
z | Long lines | long reins; driving lines; driving reins; long line; ground driving lines; plow lines | Two lines let a trainer steer from the ground or the carriage seat.
z | Bareback pad | vaulting pad; bareback riding pad | It gives some cushion and grip without a saddle tree.
z | Ear bonnet | fly bonnet; fly veil; ear net; fly bonnets; fly cap | A crocheted ear cover keeps out gnats and looks smart in the jumping ring.
z | Shadow roll | sheepskin noseband; fleece noseband | A fluffy noseband hides ground shadows that make racehorses jump.
z | De Gogue | gogue; degogue | A cousin of the chambon with cords forming a triangle at the poll.
z | Pessoa training system | pessoa; pessoa rig; pessoa lunging system; lunging system; lunging aid; training aid; equiami; equiband | Ropes and pulleys behind the haunches encourage a rounded frame.
z | Neck stretcher | neck stretchers; elastic neck stretcher; bungee training aid; balancing reins; poll-pressure training rig; headsetter; head setter | Elastic cord over the poll asks the horse to reach down.
z | Saddlebags | saddlebag; saddle bag; cantle bag; pommel bag; horn bag | Trail riders stow lunch and a slicker in them.
z | Panniers | pannier; pack boxes; pack bags; manty | Paired boxes or bags hang on each side of a pack animal.
z | Quarter sheet | exercise rug; exercise sheet; rump rug | It keeps the big hindquarter muscles warm under saddle in winter.
z | Fly boots | fly leggings; fly wraps; leg fly wraps; fly boot | Mesh leg covers cut down on stomping at flies.
z | Hock boots | hock boot; hock shields; hock shield | They prevent rubs when horses lie down or bump the trailer.
z | Knee boots | knee pads; knee boot; skeleton knee boots | Pads protect the front of the carpus on the road or in the trailer.
z | Fender | fenders; stirrup fender; western fenders | A wide leather panel shields the rider's leg on a western saddle.
z | Gullet | gullet plate; adjustable gullet; saddle gullet; saddle channel | The arch or channel that keeps weight off the withers and spine.
z | Tie ring | blocker tie ring; magnetic tie ring; tie rings | Some let the rope slip slowly so a panicked horse cannot fight it.
z | Panic snap | quick release snap; quick-release snap; safety snap; snaps; snap; bull snap; bolt snap; snap hook | A pull frees the horse even when the rope is tight.
z | Saddle skirt | skirt; saddle skirts | The broad leather base of a western saddle spreads out the tree.
z | Latigo | latigo strap; tie strap; cinch strap | A long leather strap knots or buckles the western cinch in place.
z | Bareback rigging | rodeo rigging; bareback bronc rigging; bareback riggin | A leather handhold on a cinch is all a bareback bronc rider gets.
z | Saddle seat | seat; seat of the saddle | Its size in inches is the first thing a saddle buyer checks.
z | Grooming cloth | rub rag; grooming towel; cactus cloth; stable rubber; towel; rubbing cloth | A last rub with a cloth lifts dust and brings out the shine.
z | Braiding kit | braiding comb; braiding bands; braiding elastics; mane bands; braiding yarn; plaiting kit; plaiting bands | Yarn, bands and a pull-through hook turn out a show-ring mane.
z | Thinning shears | pulling knife; thinning scissors; mane rake; solocomb; mane thinner; scissors | They shorten or thin a mane without the tugging of pulling it.
o | Traces | trace; trace chain; trace chains; trace strap | The long straps or chains join a harness to the load.
o | Harness saddle | back pad; gig saddle; harness pad; driving saddle; cart saddle; driving pad | A small pad supports the shafts and guides the lines through rings.
o | Horse brass | horse brasses; fly terret; phalera; brasses | Shiny plates still decorate the harness of heavy show horses.
o | Neck strap | neck rope; cordeo; grab strap; oh crap strap; bucking strap; balance strap; neckrope; neck ring; liberty ring; neck reining strap; grab handle; monkey strap; bridleless rope; jumping strap; handhold strap | A simple loop gives nervous riders something to hold other than reins.
o | Tapaderos | tapadero; hooded stirrups; taps; stirrup hood; stirrup cover; stirrup covers; stirrup pads; toe cage; stirrup cage; toestoppers; stirrup caps; toe stoppers; stirrup guard; caged stirrup | Leather covers keep brush away and stop boots from sliding through.
o | Breeding equipment | stallion ring; stallion support; stallion shield; breeding cape; teasing shield; love cape; breeding bridle; breeding boots; bite cape; mare breeding boots; breeding shield; neck cape; mare neck guard; breeding roll | Stud farms have their own gear to protect mares, stallions and people.
o | Ice boots | ice wraps; ice wrap; cold therapy boots; compression boots; ice boot; cooling boots; hot spot wrap; gameready; game ready; cooling wraps | Cold therapy boots are popular with sport horse crews after a hard run.
o | Horse hood | hood; full neck hood; neck cover; neck rug; hoods; lycra hood; horse pajamas; snuggy hood; hood with ears; sleazy; sleazy sleepwear; stretch hood; slinky; slinky hood; hair hood | Stretchy or quilted, it warms the neck and keeps the mane clean.
o | Horse armor | barding; chanfron; crinet; caparison; peytral; shaffron; chamfron; trapper; crupper armor; champron; croupiere; flanchard; barded armor; criniere; horse armour; criniere armor | Medieval knights dressed their mounts in steel plates and cloth.
o | Spade bit | spade; half-breed bit; santa barbara spade; cathedral bit; santa barbara bit; half breed bit; vaquero bit; bridle horse bit; frentera; spade mouth; salinas mouthpiece; las cruces bit; cricket | Vaquero horses train for years before carrying this tall mouthpiece.
o | Driving bit | Liverpool bit; buxton bit; butterfly bit; overcheck bit; half-cheek snaffle; ashleigh elbow bit; military elbow bit; liverpool; half cheek driving bit; elbow bit; buxton; mccarty bit; crit davis; wilson snaffle; half cheek snaffle; harness bit; military reversible bit; arch mouth driving bit | Liverpool and Buxton bits have several rein slots to change the leverage.
o | Fiador | bosal hanger; theodore; mecate knot; hackamore hanger; fiador knot; bosal hanger strap; get-down rope; get down rope | A rope throatlatch steadies the heavy noseband of a hackamore.
o | Action devices | Action chains; chains; soring chains; ankle chains; pads and action devices; action device; ankle rattlers; rattlers; stretchies; developers; pastern wraps; pastern chains | Gear on some gaited horses is regulated under US soring rules.
o | Flank strap | rodeo flank strap; bucking cinch; flank rope; bucking flank strap | A strap at the flank is standard in bronc riding.
o | Shaft bow | duga; russian harness bow; yoke bow; troika bow; russian shaft bow | The painted wooden arch over a troika horse holds the shafts apart.
o | Neck cradle | bib; e-collar; elizabethan collar; neck brace; cradle; horse bib; cradle collar | It stops a horse from chewing bandages and blankets.
o | Endurance saddle | mclellan saddle; cavalry saddle; military saddle; trooper saddle; war saddle | Long-distance and army riders wanted light saddles with a wide bearing surface.
o | Weight cloth | weight pad; lead pad; saddle weights; lead weights | Pockets of lead even out the load carried by racehorses.
o | Chifney bit | anti-rearing bit; anti rearing bit; chifney; stallion bridle; anti-rear bit; colt bit; stallion bit | A ring bit for leading horses that tend to stand up on their hind legs.
o | Tail set | tail brace; tail jack; tail harness | Worn in the stall by some show horses to train a high tail.
o | Tongue tie | tongue strap; tongue-tie; tongue ties | It keeps a racehorse's tongue from slipping over the bit.
o | Nasal strip | flair strip; flair; flair nasal strip; breathe right strip for horses; nose strip; nose tape | California Chrome made this sticky nose band famous in 2014.
o | Head pole | gaiting pole; pacing pole; gaiting strap; lugging pole | This rod keeps a harness racer from turning its head to one side.
o | Run-out bit | run out bit; anti-run-out bit; lugging bit; regulator bit; ring bit for racing | A racing bit for horses that drift sideways on turns.
o | Heart rate monitor | GPS tracker; girth sensor; heart monitor; equimetre; stride sensor; activity tracker; horse tracker; fitness tracker | Electronics under the girth track heartbeats and speed in training.
o | Foaling alarm | foal alert; foaling monitor; halter alarm; birth alarm | It wakes the owner when a mare lies flat or the birth begins.
o | ID tag | bridle tag; brand tag; neck tag; bridle number; halter plate; name plate; halter nameplate; id band; medical arm band | A name or phone number helps a loose horse get home.
o | Neck sweat | throat sweat; jowl wrap; jowl sweat; jowl strap; neck wrap; neck sweater; throatlatch sweat | Show barns use it to try to slim a thick throatlatch.
o | Ear plugs | earplugs; ear pom poms; pompoms; ear puffs; ear pompoms; ear muffs; ear covers; race ear hood; silent ear hood; equine ear plugs | They dull crowd noise and may be pulled out late in a race.
o | Head bumper | trailer head bumper; bumper cap; poll cap; helmet for horses; leather head bumper; poll protector; head protector; poll guard for trailering | Padding over the poll saves tall horses from trailer roofs.
o | Blindfold | fire hood; eye cover; eye patch | Covering the eyes may help to lead a frightened horse from danger.
o | Mane tamer | mane bag; mane sleeve; mane braids | It trains an unruly mane to lie on one side.
o | Knee roll | knee block; thigh block; thigh roll; calf block; knee rolls; bucking rolls | Padding that steadies the rider's leg on an English saddle.
o | Saddle strings |  | Leather ties hold ropes and rain gear on a western saddle.
o | Farrier tools | clinchers; pull-offs; hoof gauge; clinch cutter; pritchel; creaser; farriers hammer; crease nail puller; shoe pullers; driving hammer; anvil; shoe spreader | Shoeing calls for a box of small specialist tools.
o | Horseshoe nail | horseshoe nails; shoe nail; hoof nail | Driven through insensitive hoof wall and bent over to hold.
o | Singletree | swingletree; whippletree; evener; doubletree; whiffletree; swingle tree | A pivoting bar evens the pull between the horse's two sides.
o | Terret | terrets; terret ring; water hook; turret; rein ring; driving turret | Metal rings on harness that have guided driving lines since ancient times.
o | Sleigh bells | rhythm beads; bells; harness bells; harness bell; bear bells; jingle bells | Quiet sleighs on snow needed a warning sound.
o | Bot knife | bot egg knife; bot egg remover; bot comb; bot block | It scrapes yellow bot fly eggs from leg hair.
o | Lip strap | bit lip strap | A thin strap keeps the curb chain from being flipped up and lost.
o | Bitting rig | bitting harness; bitting up rig | A surcingle, crupper and reins teach a young horse to accept the bit.
o | Market Harborough | market harborough martingale; market harborough reins; abbot-davies balancing rein | It acts like a draw rein only when the head goes too high.
o | War bridle | war bridle rope; emergency rope bridle | A loop of rope around the jaw or poll gives quick, firm control.
o | Saddle panel | panel; saddle panels; flocked panel | A wool or foam cushion on the underside rests along the back.
o | Sweat flap | sudadero; under flap | This inner leather layer keeps sweat and buckles off the rider and horse.
o | Tugs | tug; hame tugs; shaft tug; shaft loop; tug stop; breast collar tug; tug strap | These loops and heavy straps tie the shafts or traces to the harness.
o | Bellyband | belly band harness; backband; girth band of the harness | It passes under the harness horse and stops the shafts from tipping up.
o | Plume | feather plume; plumes; horse plume; head plume; tassels | Circus and funeral horses wear these tall feathers on the bridle.
o | Rosette | bridle rosette; bridle rosettes; browband rosettes; tack jewelry | A small round ornament sits where the browband meets the cheek.
o | Concho | conchos; saddle conchos | Silver discs decorate western tack and anchor the saddle strings.
o | Therapy blanket | magnetic blanket; massage blanket; back on track sheet; ceramic blanket; pemf blanket; bemer blanket; bemer; magnetic wraps; magnetic boots; back on track wraps; ceramic wraps; magna wave | Magnets, massage and heat-reflecting cloth are popular, with mixed evidence.
o | Whirlpool boots | jacuzzi boots; hydrotherapy boots; turbulator boots | Bubbling cold water cools tired tendons at the racetrack.
o | Weighted shoes | weighted boots; padded shoes; stacks; big lick shoes; big lick pads; performance package; toe weights; toe weight; leg weights; quarter boots | Extra weight on the foot exaggerates a gaited horse's step.
o | Murphy blind | murphy hood | A leather flap blocks one eye so a pacer will straighten its head.
o | Head burr | burr; brush burr; brush pricker; burrs | Bristles on one side of the bridle discourage a racer from leaning.
o | Stirrup bar | stirrup bars; safety bar; stirrup leather bar | The metal hook under an English saddle can release the leather in a fall.
o | Saddle ring | d-ring of saddle; saddle rigging; rigging; rigging ring; saddle dee; dee | Riders hang breastplates, crops and spare gear from it.
o | Neck yoke | yoke; pole strap; pole straps; yoke bar | A bar across the horses' chests holds up the wagon pole.
o | Horse vacuum | grooming vacuum; vacuum | Big show barns suck dust from winter coats with one.
o | Nose net | nose nets; muzzle net; nostril net | A mesh cover over the nostrils helps some horses that toss their heads.
o | Running W | running w hobble; trip rope; trip wire | An old rope rig that tripped horses is remembered with shame from early films.
o | False tail | tail extension; fake tail; tail extensions | Show riders tie in extra hair, sometimes weighted, for a fuller look.
o | Bridle keeper | keepers; keeper; runners; bridle keepers; strap keeper | Small leather loops hold strap ends flat.
o | Rein stop | rein stops; martingale stop; martingale stopper; martingale stops | It keeps the martingale ring from catching on the bit.
o | Reflective gear | high visibility gear; hi-viz sheet; reflective leg bands; reflective sheet; tail light; leg lights | Bright bands help drivers to see a horse at dusk.
o | Butt rope | rump rope; come-along rope; come along; foal rope | A loop around the hindquarters teaches a foal to lead forward.
o | Stocks | horse stocks; grooming stocks; palpation stocks; restraint stocks; crush | This narrow frame holds a horse still for clipping, bathing or an exam.
q | Horse diaper | bun bag; manure bag; equine diaper; poop bag; manure catcher; horse nappy; diaper; carriage horse diaper; horse nappies; nappy; bunbag; poop catcher; dung bag; manure diaper; horse poop bag; catch bag; bun-bag | A sling behind a carriage horse catches the droppings. In the 1970s Charleston, South Carolina, made national news by demanding its tour horses be diapered.
x | Stethoscope | float; endoscope; nasogastric tube; syringe; dental speculum; gag speculum; catheter; dental float; x-ray; thermometer; power float; hoof x-ray; needle; ultrasound; speculum; mouth speculum; hoof x-ray machine; bandage scissors | That is a veterinary instrument, not tack.
x | Riding helmet | helmet; breeches; jodhpurs; riding boots; chaps; gloves; half chaps; body protector; cowboy hat; cowboy boots; air vest; jockey silks; hard hat; paddock boots; safety vest; hairnet; stock tie; riding gloves | That is worn by the rider.
x | Horse trailer | stall; hay net; barn; water bucket; feed bucket; hay; salt lick; cart; mounting block; wheelbarrow; manure fork; pitchfork; jump; carriage; trailer; salt block; fence; saddle rack; sulky; hay bag; pasture; bedding; shavings; stable; arena; hay feeder; wagon; buggy; bucket; saddle cover; horse walker; treadmill; tack trunk; bridle hook; wash rack | That is a vehicle or stable equipment, not something used on the horse itself.
x | Dog collar | cat harness; dog harness; prong collar; goat collar; ox yoke; milking machine; dehorner; dog leash; retractable leash; cow halter; litter box; bird hood; chicken saddle | That is for a different animal.
x | Withers | fetlock; hoof; mane; tail; frog; hock; pastern; forelock; coronet; stifle; croup; gaskin; cannon; chestnut; poll | That is a part of the horse itself.
x | Fly spray | shampoo; hoof oil; mane detangler; detangler; liniment; saddle soap; hoof polish; show sheen; leather conditioner; hoof dressing; conditioner; coat spray; poultice | That is a liquid or cleaning product, not a piece of equipment.
`),
  prompt("dog-cat-low-blood-sugar-cause", "A cause of low blood sugar in dogs or cats", "Anything that lowers blood glucose, or makes the reading falsely low. Diseases, tumors, drugs, poisons, life stages and sample errors count.", `
h | Insulin overdose | too much insulin; insulin; insulin shock; double dose of insulin; vetsulin; excess insulin; insulin injection; overdose of insulin; glargine; insulin therapy; iatrogenic insulin overdose; insulin treatment; accidental insulin injection; insulin toxicity; lantus; prozinc; exogenous insulin; wrong insulin syringe; U-40 U-100 mix-up; insulin syringe mix-up; wrong syringe | The classic emergency of a treated diabetic pet.
h | Insulinoma | insulin-secreting tumor; pancreatic tumor; beta cell tumor; islet cell tumor; pancreatic beta cell tumor; islet cell carcinoma; pancreatic cancer; pancreatic islet cell tumor; insulin-producing tumor; functional islet cell tumor; insulin secreting pancreatic tumor; beta-cell carcinoma | A small pancreatic tumor that pours out insulin even when sugar is low.
h | Not eating | fasting; starvation; malnutrition; anorexia; skipping meals; missed meal; starving; lack of food; inappetence; undernutrition; prolonged fasting; poor nutrition; hunger; not eating enough; malnourishment; missed meals; skipped meal; decreased appetite; skipped meal after insulin | The commonsense answer, although healthy adults cope with a fast very well.
h | Toy breed puppy | toy breed hypoglycemia; juvenile hypoglycemia; toy breed; chihuahua puppy; small breed puppy; yorkie puppy; puppy hypoglycemia; toy breed puppies; teacup puppy; small breed; young puppy; small puppy; toy breed dog; transient juvenile hypoglycemia; toy dog hypoglycemia; tiny puppy; small size | Tiny bodies store little sugar and burn it quickly.
p | Xylitol | sugar-free gum; xylitol poisoning; birch sugar; xylitol toxicosis; sugar free gum; sugarless gum; sugar-free peanut butter; xylitol gum; artificial sweetener; sugar-free candy; birch sap sugar; sugar alcohol; gum; sweetener; chewing gum | A sugar-free sweetener that tricks a dog's pancreas into releasing insulin.
m | Sepsis | septicemia; septic shock; severe bacterial infection; bacterial infection; blood infection; bacteremia; septic peritonitis; infection; severe infection; endotoxemia; SIRS; blood poisoning; pyothorax; pneumonia; peritonitis; systemic infection; endotoxic shock; systemic inflammatory response syndrome; pyometra; infected uterus | Inflamed, infected tissues burn sugar faster than the liver can replace it.
m | Liver failure | hepatic failure; liver disease; acute liver failure; cirrhosis; hepatic insufficiency; end-stage liver disease; chronic hepatitis; hepatitis; hepatic necrosis; severe liver disease; liver damage; fulminant hepatic failure; hepatic cirrhosis; hepatic disease; acute hepatic necrosis; copper storage disease; copper hepatopathy; copper storage hepatopathy | The liver makes and stores most of the body's sugar between meals.
m | Portosystemic shunt | liver shunt; PSS; portosystemic vascular anomaly; congenital portosystemic shunt; shunt; portacaval shunt; hepatic microvascular dysplasia; portosystemic shunts | Blood that bypasses the liver leaves it small and short of stored sugar.
m | Addison's disease | hypoadrenocorticism; addisons; adrenal insufficiency; cortisol deficiency; low cortisol; glucocorticoid deficiency; atypical addison's; addisonian crisis; addisonian; adrenal gland failure; hypocortisolism; atypical hypoadrenocorticism | Without cortisol, the liver struggles to make new sugar.
m | Newborn puppies and kittens | neonatal hypoglycemia; neonate; newborn puppy; neonatal puppy; fading puppy syndrome; orphaned puppy; neonatal kitten; newborn; fading puppy; weak neonate; fading kitten; orphan kitten; neonates; newborn kitten; young kitten; premature birth; low birth weight; being newborn; kitten; prematurity; puppies; runt; small litter runt; runt of the litter | Newborns have immature livers and must nurse often.
m | Heavy exercise | Hunting dog hypoglycemia; hunting dog; exercise-induced hypoglycemia; exertional hypoglycemia; strenuous exercise; working dog; excessive exercise; exercise; extreme exercise; overexertion; exertion; hunting; over-exercise; sled dog racing; prolonged exercise; intense exercise; endurance exercise; field trial | Lean, excited gundogs can crash after hours in the field.
m | Parvovirus | parvo; canine parvovirus; parvoviral enteritis; panleukopenia; feline panleukopenia; feline distemper; CPV; parvovirus enteritis; canine parvoviral enteritis; feline parvovirus | Sick, unfed puppies with a leaking gut often need sugar in their fluids.
m | Liver tumor | hepatoma; hepatocellular carcinoma; liver cancer; hepatocellular adenoma; massive liver tumor; hepatic neoplasia; hepatic tumor; hepatic carcinoma; liver neoplasia | Some big liver tumors release hormone-like factors that act like insulin.
m | Cancer | tumor; neoplasia; malignancy; large tumor; metastatic cancer | Tumors outside the pancreas can use up sugar or mimic insulin.
m | Sulfonylurea | Glipizide; oral hypoglycemic drug; glyburide; diabetes pills; diabetes medication; glimepiride; oral hypoglycemic; glucotrol; sulfonylureas; diabetes drug; human diabetes medication; oral diabetes medication; oral hypoglycemic agent; sulfonylurea ingestion; hypoglycemic drugs; glibenclamide | A dropped human pill such as glipizide makes the pancreas release insulin.
m | Non-islet cell tumor | extrapancreatic tumor; non-islet cell tumor hypoglycemia; NICTH; IGF-2; IGF-2 secreting tumor; insulin-like growth factor secretion; insulin-like growth factor 2; IGF-II; extrapancreatic neoplasia; paraneoplastic hypoglycemia; paraneoplastic syndrome; paraneoplastic | Some tumors outside the pancreas release IGF-2, a stand-in for insulin.
z | Diabetic remission | diabetic cat remission; remission; feline diabetic remission; diabetes remission; change in insulin needs; reduced insulin requirement | A cat may stop needing insulin while its owner keeps giving it.
z | Hepatic lipidosis | fatty liver; feline hepatic lipidosis; fatty liver disease; fatty liver syndrome; FHL | A cat that stops eating can overwhelm its liver with fat.
z | Glycogen storage disease | von gierke's disease; glycogen storage disease type I; von gierke; pompe disease; glycogenosis; glucose-6-phosphatase deficiency; glycogen storage disorder; cori's disease; type III glycogen storage disease; GSD; debranching enzyme deficiency; GSD Ia; GSD IIIa; glycogen storage disease type III; inborn error of metabolism; cori disease; enzyme deficiency; storage disease | Curly-Coated Retrievers and Maltese are among breeds with an inherited form.
z | Polycythemia | erythrocytosis; polycythemia vera; high red blood cell count; high PCV; secondary erythrocytosis; increased red blood cells; hemoconcentration; high hematocrit | Extra red cells eat sugar in the body and in the tube.
z | Leukocytosis | high white blood cell count; severe leukocytosis; extreme leukocytosis; high white cell count | A huge crowd of white cells can use up the sugar in a sample.
z | Leiomyosarcoma or leiomyoma | Leiomyosarcoma; leiomyoma; smooth muscle tumor; intestinal leiomyosarcoma; smooth muscle cancer; gastric leiomyoma; splenic leiomyosarcoma; intestinal tumor; GIST; gastrointestinal stromal tumor; gastric leiomyosarcoma; uterine leiomyoma | Smooth muscle tumors are well-known makers of insulin-like growth factor.
z | Lymphoma | hepatic lymphoma; lymphosarcoma; LSA | Widespread cancer cells or liver invasion can drag sugar down.
z | Hemangiosarcoma | splenic hemangiosarcoma; HSA; hepatic hemangiosarcoma; splenic tumor | Occasionally reported among the tumors that lower blood sugar.
z | Babesiosis | babesia; babesia rossi; canine babesiosis; babesia canis; piroplasmosis; tick fever | Severe cases, especially in southern Africa, may arrive collapsed with low sugar.
z | Growth hormone deficiency | pituitary dwarfism; pituitary dwarf; hyposomatotropism; dwarfism; lack of growth hormone | German Shepherd dwarfs may lack a hormone that opposes insulin.
z | Glucagon deficiency | lack of glucagon; low glucagon | Research dogs whose glucagon was shut off ran low, but natural cases are hardly known.
z | Pregnancy | pregnancy hypoglycemia; pregnancy toxemia; gestational hypoglycemia; pregnancy ketosis; late pregnancy; whelping; lactation; pregnant; pregnancy toxaemia; nursing a litter; periparturient hypoglycemia; prolonged labor; large litter; dystocia | A bitch with a big litter who stops eating may run short late in gestation.
z | Hypothermia | cold stress; chilling; low body temperature; cold; chilled puppy; being cold; shivering; chilled neonate | Chilled newborns stop nursing, and shivering uses up fuel.
z | Seizures | status epilepticus; prolonged seizure; prolonged seizures; seizure activity; cluster seizures; grand mal seizure; muscle tremors; tremors; seizure | Low sugar causes seizures, but long seizures also use up sugar.
z | Beta-blocker | propranolol; beta blocker; beta blockers; atenolol; beta-blockers; beta blocker overdose; metoprolol; propranolol overdose; esmolol | These drugs block adrenaline's ability to raise sugar and hide warning signs.
z | Alcohol poisoning | ethanol; alcohol; ethanol toxicosis; alcohol toxicity; raw bread dough; rising bread dough; hand sanitizer; beer; ethanol toxicity; bread dough; vodka; wine; alcoholic drinks; drunk | Alcohol stops the liver from making new sugar.
z | Intestinal parasites | hookworms; roundworms; worms; parasites; heavy parasite load; intestinal worms; parasitism; heavy worm burden; toxocara; endoparasites; giardia; coccidia; gastrointestinal parasites; hookworm; roundworm; ascarids; parasite infestation; heavy parasitism | Wormy toy puppies have even less energy in reserve.
z | Vomiting and diarrhea | diarrhea; vomiting; gastroenteritis; GI disease; gastrointestinal disease; acute gastroenteritis; stomach upset; hemorrhagic gastroenteritis; enteritis; AHDS; acute hemorrhagic diarrhea syndrome | Food that will not stay down gives small pets no fuel.
z | Stress | Stress in small puppies; travel; transport stress; shipping stress; weaning; car ride; weaning stress; moving to a new home; rehoming; shipping; new home; environmental stress; overexcitement | For a tiny puppy, a new home, missed meals and excitement come together.
z | Sago palm poisoning | sago palm; cycad; cycad poisoning; cycad palm; cycas; cycasin; cycas revoluta; sago palm toxicosis | The liver damage it causes can end in low sugar.
z | Leptospirosis | leptospira; lepto | This bacterium damages the liver and kidneys and can trigger sepsis.
z | Islet cell hyperplasia | nesidioblastosis; beta cell hyperplasia; pancreatic islet hyperplasia; islet cell adenoma; congenital hyperinsulinism; hyperinsulinism; hyperinsulinemia; islet hyperplasia; islet adenoma; beta-cell adenoma; insulin excess; high insulin | Too many insulin cells can act like a tumor without being one.
z | Critical illness | severe illness; multiple organ failure; multi-organ failure; MODS; SIRS and MODS; multiple organ dysfunction syndrome; critical care patient; organ failure; cardiac arrest | When many organs fail at once, sugar supply may fail too.
z | Glucometer error | meter error; human glucometer; lab error; wrong test strip code; analyzer error; expired test strips; machine error; glucose meter error; laboratory error; test strip error; continuous glucose monitor error; libre error; human glucose meter; wrong glucometer; libre compression low | Human meters tend to read low on dog and cat blood.
z | Leukemia | acute leukemia; chronic lymphocytic leukemia; lymphocytic leukemia; myeloid leukemia; chronic myeloid leukemia; CLL | Huge numbers of cancerous white cells use sugar in the body and the tube.
z | Infectious canine hepatitis | canine adenovirus; canine adenovirus type 1; CAV-1; ICH; canine hepatitis; canine infectious hepatitis; adenovirus; adenovirus hepatitis | A vaccine-preventable virus attacks the liver of young dogs.
z | Hypopituitarism | hypopituitary; panhypopituitarism; pituitary insufficiency; pituitary failure; ACTH deficiency; secondary hypoadrenocorticism | A failing pituitary gland can leave a pet short of cortisol and growth hormone.
z | Heatstroke | heat stroke; hyperthermia; heat stress; overheating; hot car | Overheated dogs burn sugar while the liver is being damaged.
z | Shock | hypovolemic shock; cardiogenic shock; severe trauma; trauma; circulatory collapse | Tissues starved of oxygen switch to a wasteful way of burning sugar.
z | Malabsorption | exocrine pancreatic insufficiency; EPI; maldigestion; protein-losing enteropathy; inflammatory bowel disease; IBD | Food passes through without giving up enough of its energy.
z | Chocolate or caffeine poisoning | chocolate; caffeine; methylxanthine; theobromine; methylxanthines; theophylline; coffee; aminophylline; chocolate toxicosis; caffeine pills | Toxicologists list it, since these stimulants may raise insulin release.
z | NSAID overdose | ibuprofen; NSAIDs; NSAID; carprofen; rimadyl; ibuprofen toxicosis; NSAID toxicosis; advil; deracoxib; celecoxib; carprofen overdose | Poison center data link very large overdoses, mostly ibuprofen, to low sugar.
z | Amanita mushroom poisoning | mushroom poisoning; mushroom; amanita; death cap; death cap mushroom; amatoxin; mushrooms; mushroom toxicity; galerina; poisonous mushroom; wild mushrooms | Death caps destroy the liver a day or two after an upset stomach.
z | Blue-green algae poisoning | blue-green algae; blue green algae; cyanobacteria; microcystin; algae toxicity; harmful algal bloom | Pond toxins can wreck a swimming dog's liver within hours.
o | Oleander poisoning | oleander; nerium oleander; nerium; cardiac glycoside; oleander toxicosis | Better known for its heart effects, this garden shrub is on published lists.
o | Alpha-lipoic acid | lipoic acid; ALA; alpha lipoic acid; thioctic acid; antioxidant supplement; lipoic acid supplement; alpha lipoic acid toxicosis | Cats are especially sensitive to this human antioxidant supplement.
o | Ethylene glycol | antifreeze; antifreeze poisoning; ethylene glycol poisoning; ethylene glycol toxicosis | Listed as a rare toxic cause, while kidney failure steals attention.
o | Amphetamine poisoning | amphetamines; ADHD medication; stimulant overdose; adderall; lisdexamfetamine; vyvanse; amphetamine toxicosis; stimulants; methamphetamine; amphetamine overdose; dextroamphetamine | Overheated, racing dogs burn sugar after eating a human stimulant.
o | Aspirin poisoning | aspirin; salicylate; salicylates; salicylate toxicity; aspirin overdose; salicylate toxicosis; acetylsalicylic acid | Salicylates interfere with how cells make energy.
o | ACE inhibitor | enalapril; benazepril; ACE inhibitors; angiotensin-converting enzyme inhibitor | Listed for people, with little proof that it happens in dogs or cats.
o | SGLT2 inhibitor | bexagliflozin; velagliflozin; bexacat; senvelgo; gliflozin; canagliflozin; SGLT2 inhibitors; dapagliflozin; empagliflozin; jardiance; sodium-glucose cotransporter inhibitor | Cats lose sugar in urine on these, though severe lows are uncommon.
o | Metformin | biguanide; glucophage | Seldom enough alone, but it can add to the effect of insulin.
o | Overtreated Cushing's disease | Mitotane; trilostane; lysodren; vetoryl; adrenalectomy; trilostane overdose; iatrogenic hypoadrenocorticism; adrenal necrosis; cushing's treatment; cushings treatment overdose | Mitotane or trilostane can push a patient into a cortisol shortage.
o | Stopping steroids suddenly | steroid withdrawal; prednisone withdrawal; abrupt steroid withdrawal; iatrogenic adrenal insufficiency; glucocorticoid withdrawal; stopping prednisone; sudden steroid withdrawal; steroid withdrawal syndrome | Sleeping adrenal glands may not supply enough cortisol on their own.
o | Kidney failure | chronic kidney disease; renal failure; kidney disease; acute kidney injury; CKD; uremia; renal disease; renal insufficiency | The kidneys also make sugar and clear insulin, so failure can matter.
o | Heart failure | congestive heart failure; cardiac disease; CHF; severe heart disease; heart disease; passive hepatic congestion; cardiac failure | A congested liver and poor appetite may lower sugar in the sickest pets.
o | Rebound hypoglycemia | dextrose withdrawal; stopping TPN; reactive hypoglycemia; stopping dextrose infusion; abrupt discontinuation of dextrose; dextrose bolus rebound; stopping parenteral nutrition suddenly; glucose bolus; IV dextrose bolus; dextrose bolus | Insulin stays high for a while after a sugar drip suddenly stops.
o | Insulin for high potassium | hyperkalemia treatment; insulin and dextrose; treatment of hyperkalemia; insulin dextrose therapy; blocked cat treatment; regular insulin for hyperkalemia | A blocked cat given insulin for potassium also needs sugar.
o | Bartonellosis | bartonella; bartonella infection | An unusual infection that a published list of causes does mention.
o | Aflatoxin poisoning | aflatoxin; aflatoxicosis; moldy food; mold toxin; moldy dog food | A mold poison in spoiled dog food can destroy the liver within days.
o | Hemolysis or lipemia in the sample | lipemia; hemolysis; interfering substances; bilirubin interference; icteric sample; interference; high dose vitamin C interference; hemolyzed sample; lipemic sample | Some lab methods are thrown off by the color or cloudiness of serum.
o | Idiopathic hypoglycemia | idiopathic; unknown cause; idiopathic juvenile hypoglycemia; spontaneous hypoglycemia; unknown | Sometimes every test comes back without an explanation.
o | Low glycogen stores | glycogen depletion; depleted glycogen; reduced glycogen stores; lack of glycogen | Thin, tiny or liverless patients have little stored starch to draw on.
o | Acetaminophen poisoning | acetaminophen; tylenol; paracetamol; acetaminophen toxicosis | A human painkiller that damages dog livers and cat red blood cells.
o | Rodenticide phosphide poisoning | zinc phosphide; aluminum phosphide; zinc phosphide toxicosis; phosphide; mole bait; gopher bait; phosphine gas | Mole and gopher bait releases phosphine gas and can upset sugar making.
o | Baclofen poisoning | baclofen; baclofen toxicosis; muscle relaxant | This human muscle relaxant may hold back the release of glucagon.
o | Metaldehyde poisoning | metaldehyde; slug bait; snail bait; metaldehyde toxicosis | Slug bait causes nonstop shaking that burns through sugar.
o | Decongestant poisoning | pseudoephedrine; phenylpropanolamine; proin; PPA; decongestant; sudafed; sympathomimetics | Stimulants in cold pills and a bladder drug speed up the use of sugar.
o | Cocaine | cocaine toxicosis; MDMA; ecstasy; street drugs; crack cocaine | Street stimulants are on a toxicology list of low sugar causes.
o | Amantadine | amantadine side effect; NMDA antagonist | One old Labrador's low readings stopped after this pain drug was withdrawn.
o | Quinolone antibiotic | fluoroquinolone; quinolones; enrofloxacin; baytril; fluoroquinolones; marbofloxacin | It shifts sugar both ways in people, with little evidence in pets.
o | GLP-1 drug | exenatide; ozempic; semaglutide; GLP-1 agonist; liraglutide; GLP-1 receptor agonist; wegovy; mounjaro | These weight loss shots curb appetite and boost insulin after a meal.
o | Other diabetes pills | acarbose; repaglinide; pioglitazone; nateglinide; meglitinide | Less common human pills may add to insulin in a treated diabetic.
o | Fanconi syndrome | fanconi; renal glucosuria; glucosuria; primary renal glucosuria | Leaky kidney tubules lose sugar in urine, though blood levels mostly hold.
o | Pancreatitis | acute pancreatitis; severe pancreatitis; necrotizing pancreatitis; feline pancreatitis | Sugar is usually normal or high, but severely ill cats can run low.
o | Melanoma | metastatic melanoma; oral melanoma; malignant melanoma | It appears on review lists of tumors tied to low sugar in dogs.
o | Mammary carcinoma | mammary tumor; mammary cancer; breast cancer; mammary gland tumor | One diabetic Labrador's fast-growing mammary tumor was found to make IGF-2.
o | Kidney tumor | renal carcinoma; renal adenocarcinoma; renal cell carcinoma; nephroblastoma; renal tumor; kidney cancer | Removing the affected kidney cured low sugar in one reported dog.
o | Salivary gland tumor | salivary adenocarcinoma; salivary gland adenocarcinoma; salivary carcinoma | A clinical review names this rare tumor among the culprits.
o | Reduced sugar making by the liver | reduced gluconeogenesis; decreased gluconeogenesis; impaired gluconeogenesis; lack of gluconeogenesis; impaired glycogenolysis; alanine deficiency; decreased glucose production | Less new sugar is made when the liver, cortisol or raw material is lacking.
o | Increased sugar use | increased glucose use; increased glucose consumption; excess glucose utilization; increased glucose utilization; high glucose demand | Fever, tumors, seizures and hard work can all outpace the supply.
q | An old blood sample | delayed serum separation; blood sitting too long; delayed sample processing; serum sitting on the clot; unspun blood tube; sample left out; delayed separation of serum; red cells using glucose in the tube; in vitro glycolysis; old sample; artifact; pseudohypoglycemia; not spinning the tube; sample handling error; delayed centrifugation; sample error; spurious hypoglycemia; prolonged contact with red cells; artifactual hypoglycemia; blood sat too long; lab artifact; late sample; delayed processing; sample artifact; artefact; delayed spinning; red top tube sat out; red cell glycolysis; glycolysis in the tube; red blood cells eating glucose | Red blood cells keep eating sugar in the tube. A healthy pet can look dangerously low if the blood sits too long before it is spun.
x | Diabetic ketoacidosis | cushing's disease; hyperadrenocorticism; dexamethasone; prednisone; steroids; acromegaly; stress hyperglycemia; ketamine; dextrose; xylazine; DKA; dexmedetomidine; growth hormone; hyperthyroidism; progesterone; megestrol; glucagon; obesity; fear in a cat; eating too much sugar; candy; karo syrup; epinephrine; diazoxide; diabetes mellitus; diabetes; untreated diabetes; somogyi effect; somogyi | That usually goes with high or normal blood sugar, unless insulin is given.
x | Weakness | collapse; ataxia; lethargy; coma; blindness; trembling; disorientation; fainting; stumbling; wobbliness; facial twitching; confusion; sleepiness; dullness | That is a sign of low blood sugar, not its cause.
x | Grapes | onions; raisins; lilies; garlic; macadamia nuts; marijuana; lily; grape; onion; bromethalin; ivermectin; stevia; erythritol; aspartame; sucralose | Dangerous or not, it is not a recognized cause of low blood sugar.
`),
  prompt("camelid-disease", "A disease or problem of llamas, alpacas or camels", "Any camelid, including vicunas and guanacos. Infections, parasites, birth defects, nutrition, injuries, poisonings and behavior problems count.", `
h | Mange | sarcoptic mange; scabies; mites; sarcoptes; chorioptic mange; chorioptes; psoroptic mange; sarcoptes scabiei; itch mites; camel mange; mange mites; demodex; psoroptes; chorioptes bovis; demodectic mange | Crusty, itchy skin that spoils fleece and can spread to handlers.
h | Intestinal worms | worms; barber pole worm; haemonchus; haemonchus contortus; internal parasites; gastrointestinal parasites; parasites; roundworms; gastrointestinal nematodes; haemonchosis; parasitism; stomach worms; strongyles; nematodes; trichostrongylus; ostertagia; camelostrongylus; parasitic gastroenteritis | The barber pole worm drains blood from alpacas much as it does from sheep.
h | Heat stress | heat stroke; hyperthermia; heatstroke; overheating; heat exhaustion | Built for cool mountains, a wooled llama can overheat in a humid summer.
h | Diarrhea | scours; cria diarrhea; neonatal diarrhea; enteritis; cria scours; loose stool; soft stool; gastroenteritis | A common cria call, whether from milk, worms or infection.
p | Meningeal worm | parelaphostrongylus tenuis; brain worm; deer worm; brainworm; meningeal worm infection; P tenuis; parelaphostrongylus; meningeal worms; cerebrospinal nematodiasis; parelaphostrongylosis; deer brainworm; deer meningeal worm; aberrant parasite migration | A deer worm carried by slugs wanders into the spinal cord, a favorite board question.
m | Coccidiosis | eimeria; e mac; eimeria macusaniensis; coccidia; eimeria lamae; E mac infection; eimeria ivitaensis; eimeria alpacae; eimeria punoensis; eimeria mac; e macusaniensis; emac | Camelids have a giant species of their own, nicknamed E. mac.
m | Hepatic lipidosis | fatty liver; fatty liver disease; hyperlipemia; hyperlipidemia; ketosis; lipidosis; hypertriglyceridemia; pregnancy toxemia; fat mobilization; hyperketonemia | Llamas and alpacas that stop eating quickly flood the liver with fat.
m | Third compartment ulcer | stomach ulcer; gastric ulcer; C3 ulcer; ulcers; C3 ulcers; gastric ulcers; perforated ulcer; ulcer; third compartment ulcers; stomach ulcers; perforated C3 ulcer; peptic ulcer | Stress ulcers hide in the acid-making part of the stomach.
m | Failure of passive transfer | FPT; failure of transfer of passive immunity; colostrum deficiency; no colostrum; low IgG; hypogammaglobulinemia; FTPI; lack of colostrum; poor colostrum; inadequate colostrum; failure of passive immunity | A cria is born without antibodies and relies on early colostrum.
m | Choanal atresia | choanal atresia in crias; blocked nasal passage; bilateral choanal atresia; choanal defect; blocked choanae; unilateral choanal atresia | Crias must breathe through the nose, so closed passages are an emergency.
m | Tooth root abscess | tooth abscess; dental abscess; jaw abscess; tooth root infection; mandibular abscess; tooth infection; abscessed tooth | A hard lump on the lower jaw is the usual first clue.
m | Rickets | vitamin D deficiency; hypophosphatemic rickets; vitamin D deficiency rickets; low vitamin D; hypophosphatemia; phosphorus deficiency; hypovitaminosis D; metabolic bone disease | Dark-fleeced crias born in fall miss out on strong mountain sunlight.
m | Overgrown teeth | long teeth; malocclusion; fighting teeth; overgrown incisors; overbite; underbite; tooth overgrowth; dental malocclusion; overgrown fighting teeth; long incisors; bad bite | Incisors that miss the dental pad grow long, and male fangs need blunting.
m | Overgrown toenails | long toenails; overgrown nails; foot problems; long nails; toenail overgrowth; toenail problems; nail overgrowth | They walk on soft pads with two nails, which need regular trimming.
m | Clostridial enterotoxemia | enterotoxemia; clostridium perfringens; overeating disease; clostridium perfringens type A; clostridial disease; clostridium; clostridial enteritis; clostridium perfringens type C; CDT; clostridial infection; pulpy kidney; clostridium perfringens type D | Crias in South American herds may die from it before looking sick.
m | Lice | pediculosis; sucking lice; biting lice; microthoracius; damalinia; bovicola breviceps; louse infestation; chewing lice; damalinia breviceps; microthoracius cameli; bovicola; lepikentron breviceps | The camelid sucking louse has a long, spindle-shaped head.
m | Liver flukes | fasciola hepatica; liver fluke; fascioliasis; fasciola; fluke; flukes; fasciolosis; dicrocoelium; fascioloides magna; fasciola gigantica; dicrocoelium dendriticum; lancet fluke; liver rot | Grazing near snails puts them at real risk, since they resist fluke poorly.
m | Middle East respiratory syndrome | MERS; MERS-CoV; MERS coronavirus; middle east respiratory syndrome coronavirus; coronavirus infection of camels; camel coronavirus | Mild sniffles in camels, but the virus can be deadly in people.
z | Camelpox | camel pox; camelpox virus; pox; orthopoxvirus; camel pox virus | A close relative of smallpox that mostly stays in camels.
z | Surra | trypanosomiasis; trypanosoma evansi; trypanosomosis; trypanosoma; camel trypanosomiasis; camel trypanosomosis; trypanosomes; nagana; t evansi; guffar; mbori | Biting flies spread this wasting blood parasite through camel country.
z | Tuberculosis | TB; bovine tuberculosis; mycobacterium bovis; mycobacterium; mycobacterium microti; mycobacterium tuberculosis; mycobacterium pinnipedii | British alpacas have died of it and occasionally passed it on.
z | Johne's disease | paratuberculosis; johnes; mycobacterium avium paratuberculosis; mycobacterium paratuberculosis; MAP | Long-term weight loss comes from the same germ that affects cattle.
z | Caseous lymphadenitis | corynebacterium pseudotuberculosis; CL; CLA; cheesy gland; pseudotuberculosis; lymph node abscess; contagious lymphadenitis | Thick, pus-filled lymph nodes affect both alpacas and camels.
z | Bovine viral diarrhea | BVD; BVDV; persistently infected cria; bovine viral diarrhea virus; pestivirus; BVD PI cria; persistent infection; PI cria; mucosal disease | Alpaca breeders began to test traveling animals after persistently infected crias appeared.
z | Mycoplasma haemolamae infection | mycoplasma haemolamae; hemoplasmosis; eperythrozoonosis; MHL; blood parasite; candidatus mycoplasma haemolamae; hemotropic mycoplasma; eperythrozoon; haemolamae; mycoplasma; hemoplasma; eperythrozoon haemolamae; mycoplasmosis | Tiny bacteria on red cells bring anemia when an animal is stressed.
z | Juvenile llama immunodeficiency syndrome | JLIDS; immunodeficiency; JLIDS syndrome; immune deficiency; juvenile immunodeficiency; juvenile llama immune deficiency syndrome; immunodeficiency syndrome | Young llamas lack B cells and catch one infection after another.
z | Zinc-responsive dermatosis | hyperkeratosis; zinc deficiency; idiopathic hyperkeratosis; zinc responsive dermatitis; zinc-responsive skin disease; parakeratosis; skin crusting; zinc responsive dermatosis | Thick crusts on bare skin may improve with zinc.
z | Munge | necrolytic hyperkeratosis; mouth crud; idiopathic nasal hyperkeratotic dermatosis; idiopathic necrolytic neutrophilic hyperkeratosis; nasal crusting; perioral dermatitis | An odd llama-world nickname for crusts around nose and lips.
z | Difficult birth | dystocia; stuck cria; malpresentation; uterine torsion; difficult labor; hard birth; twisted uterus; torsion of the uterus; prolonged labor; retained neck | Long necks and legs can fold the wrong way in the birth canal.
z | Premature birth | prematurity; premature cria; dysmature cria; weak cria; dysmaturity; fading cria; low birth weight; unerupted incisors | Floppy ears and uncut incisors tell breeders a cria came too soon.
z | Neonatal septicemia | sepsis; septicemia; septic cria; bacteremia; neonatal sepsis; e coli septicemia; blood infection | Crias may be septic without the fever people expect.
z | Colic | intestinal obstruction; spiral colon obstruction; torsion; intestinal torsion; spiral colon impaction; impaction; intussusception; abdominal pain; mesenteric torsion; intestinal blockage; volvulus; phytobezoar; bezoar; trichobezoar; intestinal volvulus; hairball | They suffer quietly, sitting with legs tucked rather than rolling like horses.
z | Megaesophagus | mega-esophagus; esophageal dilation; esophageal dysfunction; dilated esophagus | Cud and saliva pool in a stretched gullet and the animal slowly thins.
z | Choke | esophageal obstruction; choking on pellets; esophageal choke; choking | Greedy pellet eaters can block the long gullet.
z | Pneumonia | respiratory infection; pasteurellosis; aspiration pneumonia; bacterial pneumonia; respiratory disease; pasteurella; bronchopneumonia; lung infection; mannheimia; upper respiratory infection; camel pneumonia; pleuropneumonia | Shipping, dust and bottle feeding accidents may all set it off.
z | Alpaca respiratory coronavirus | snots; alpaca snots; the snots; alpaca cough; ACoV; alpaca coronavirus; respiratory coronavirus; alpaca respiratory syndrome; coronavirus | Show barns nicknamed it the snots when it swept the US in 2007.
z | Alpaca fever | streptococcus zooepidemicus; streptococcus equi zooepidemicus; strep zoo; streptococcosis; streptococcus equi subsp zooepidemicus; strep zooepidemicus; polyserositis; streptococcus | A strep usually carried by horses fills the chest and belly with pus.
z | Cryptosporidiosis | cryptosporidium; crypto; cryptosporidium parvum | A gut parasite of young crias that also sickens their caretakers.
z | Rotavirus | viral diarrhea; viral enteritis; rotavirus infection; rotaviral diarrhea | Viruses familiar from calves can upset young crias too.
z | Giardiasis | giardia; giardia duodenalis; giardia lamblia | A frequent finding in crias with loose stool.
z | E. coli infection | escherichia coli; colibacillosis; e coli; E coli scours; ecoli; enteropathogenic e coli | It can cause scours or invade the blood of a cria short on colostrum.
z | Salmonellosis | salmonella; salmonella typhimurium; salmonella infection | Feared in young racing camels as well as crias.
z | Tetanus | lockjaw; clostridium tetani | Castration and wounds let it in, so CDT vaccine is routine.
z | Rabies | rabies virus; rabid; derrienge; vampire bat rabies; hydrophobia | A camel or llama with it can bite, spit and strike.
z | West Nile virus | WNV; west nile; west nile encephalitis; west nile disease; west nile fever | Mosquitoes have brought this fatal brain disease to alpacas.
z | Listeriosis | listeria; listeria monocytogenes; circling disease | Circling and a droopy face follow spoiled hay or silage.
z | Anemia | low red blood cells; iron deficiency anemia; blood loss anemia; iron deficiency; pale mucous membranes; regenerative anemia | Worms are the main suspect when the inner eyelids look white.
z | Copper poisoning | copper toxicity; copper toxicosis; copper overload; copper; copper accumulation; chronic copper poisoning | Feed or minerals made for cattle or horses may carry too much for them.
z | Plant poisoning | rhododendron poisoning; oleander poisoning; toxic plants; rhododendron; azalea; oleander; yew poisoning; azalea poisoning; toxic plant ingestion; ragwort; ragwort poisoning; lantana; acorn poisoning; yew; bracken; bracken fern | Curious browsers sample garden shrubs that can stop the heart.
z | Snakebite | snake bite; envenomation; rattlesnake bite; nose snake bite; viper bite | A swollen nose is dangerous in an animal that breathes only through it.
z | Predator attack | dog attack; dog bite; bite wounds; coyote attack; dog bites; bite wound; cougar attack | Llamas guard sheep, yet a pack of dogs can still bring one down.
z | Fracture | broken leg; leg fracture; fractures; fractured leg; broken bone; long bone fracture; mandibular fracture; jaw fracture; fractured jaw; femur fracture; broken jaw | Light bones and a calm nature make them good fracture patients.
z | Crooked legs | angular limb deformity; carpal valgus; angular limb deformities; knock knees; limb deformity; bent legs; valgus; rotated legs; bowed legs | Crias may be knock-kneed, especially when short of vitamin D.
z | Luxating patella | patellar luxation; dislocated kneecap; luxated patella; upward fixation of the patella | Kneecaps slip in some camelids, from birth or injury.
z | Heart defect | ventricular septal defect; VSD; congenital heart defect; heart murmur; congenital heart disease; patent ductus arteriosus; tetralogy of fallot; cardiac defect; transposition of the great vessels; congenital cardiac defect; cardiac defects | A hole between the ventricles is the most often reported flaw.
z | Wry face | campylorrhinus lateralis; crooked face; wry nose; twisted face; maxillofacial dysgenesis; campylognathia; crooked jaw; facial deformity | The upper jaw bends sideways from birth.
z | Cleft palate | palatoschisis; cleft lip | Milk at the nostrils of a cria is the first hint.
z | Cataracts | cataract; juvenile cataracts | They may be present at a young age and sometimes run in families.
z | Hernia | Umbilical hernia; navel hernia; inguinal hernia; diaphragmatic hernia; scrotal hernia | A soft navel bulge is among the defects breeders check for.
z | Atresia ani | atresia coli; imperforate anus; no anus; intestinal atresia; atresia; blocked anus; rectal atresia; colonic atresia | A cria that never passes its first manure needs a quick look under the tail.
z | Retained testicle | cryptorchidism; cryptorchid; ectopic testicle; undescended testicle; ectopic testis; retained testicles | A testicle may stay in the belly or end up under the skin.
z | Infertility | repeat breeder; early embryonic death | Females ovulate only after mating, so timing and tract defects both matter.
z | Abortion | pregnancy loss; miscarriage; stillbirth; fetal loss; stillborn cria; abortion storm; stillborn | Infection, stress and twin pregnancies are all on the list of causes.
z | Lymphoma | malignant round cell tumor; lymphosarcoma; juvenile lymphoma; round cell tumor; leukemia; primitive malignant round cell tumor | An aggressive form strikes surprisingly young llamas and alpacas.
z | Obesity | overweight; fat llama; overconditioning; obese; overfeeding | Lean mountain eaters gain weight fast on rich pasture under all that wool.
z | Weight loss | emaciation; ill thrift; failure to thrive; poor body condition; thin alpaca; wasting; unthriftiness | Fleece hides a bony back, so owners must feel rather than look.
z | Ringworm | dermatophytosis; trichophyton; fungal dermatitis; dermatophyte; trichophyton verrucosum; microsporum; fungal skin infection; dermatomycosis; camel ringworm | Young camels especially get round, crusty patches.
z | Rain rot | dermatophilosis; dermatophilus; wool rot; fleece rot; rain scald; dermatophilus congolensis; streptothricosis; moist dermatitis; camel dermatophilosis; lumpy wool | Wet fleece mats into crusts full of bacteria.
z | Fly strike | myiasis; maggots; screwworm; blowfly strike; new world screwworm; flystrike; wohlfahrtia; screwworms; old world screwworm; wound myiasis | Dirty tails and wounds attract egg-laying flies.
z | Nasal bots | camel nasal bot; cephalopina titillator; nose bots; nasal bot; cephenemyia; oestrus ovis; nasal bot fly; cephalopina; nasal myiasis; nose bot; bot fly; bots; nasal bot flies | One bot fly lives just in camels, with grubs deep in the nose.
z | Ticks | tick infestation; spinous ear tick; hyalomma; tick; ear ticks | Ear ticks can lead to infection and even paralysis.
z | Whipworm | trichuris; whipworms; trichuriasis; trichuris tenuis | It hides in the lower bowel and may cause bloody stool.
z | Lungworm | dictyocaulus; dictyocaulus filaria; dictyocaulus viviparus; muellerius; lungworms; verminous pneumonia; dictyocaulus cameli | Damp pasture may expose them to a coughing disease.
z | Ear infection | otitis media; otitis; otitis interna; vestibular disease; middle ear infection; inner ear infection; otitis externa; head tilt | A drooping banana ear is the alpaca sign to notice.
z | Hypothermia | cold stress; chilling; cold cria; cold exposure; hypothermic cria | Freshly shorn animals and wet crias chill first.
z | Sunburn | Sunburn or skin sores | Freshly shorn backs can burn in strong sun.
z | Dehydration | electrolyte imbalance; metabolic acidosis; lack of water; hypovolemia; thirst | Camels cope for days without water, but sick crias cannot.
z | Arthritis | osteoarthritis; degenerative joint disease | Old llamas slow down as their joints wear.
z | Tapeworm | tapeworms; moniezia; moniezia expansa; monieziasis; stilesia; thysaniezia | Owners notice the segments, although adults seldom do much harm.
z | Corneal ulcer | keratitis; corneal ulcers; fungal keratitis | Large, protruding eyes are easily scratched by hay.
z | Lumpy jaw | actinomycosis; jaw osteomyelitis; mandibular osteomyelitis; osteomyelitis of the jaw; jaw infection | Bone infection swells the lower jaw, often starting from a bad tooth.
z | Dental disease | bad teeth; periodontal disease; sharp teeth; tooth problems | Dropping cud or slow weight loss can start in the mouth.
z | Retained baby teeth | retained deciduous teeth; retained deciduous incisors; retained caps | Baby incisors that stay put can crowd the adult ones.
z | Foot infection | foot rot; footrot; pododermatitis; pad infection; footpad infection; foot abscess; interdigital infection; immersion foot | Wet, dirty ground softens the pads and lets germs in.
z | Eastern equine encephalitis | EEE; triple E; western equine encephalitis; venezuelan equine encephalitis; equine encephalitis | This mosquito-borne brain virus kills camelids as well as horses.
z | Poisoning | toxins; toxicity; intoxication | Garden plants, feed additives and excess minerals are the usual culprits.
z | Wounds | trauma; laceration; lacerations; fighting wounds; fight wounds; injury; cuts | Rival males aim their fangs at ears, legs and testicles.
z | Shearing injury | shearing cut; shearing cuts; clipper burn; shearing burn; thermal shearing burn | Hot or careless clippers nick and burn the skin.
z | Dropped fetlocks | tendon laxity; down in the pasterns; hyperextended fetlocks; dropped pasterns; fallen pasterns | Older or heavy animals may sink until the ankles near the ground.
z | Jaw deformity | brachygnathia; mandibular brachygnathia; short jaw; parrot mouth; undershot jaw | A jaw that is too short or long leaves the incisors off the pad.
z | Blindness | congenital blindness; vision loss | Cataracts, viruses and vitamin shortages are all possible reasons.
z | Small testicles | testicular hypoplasia; hypoplastic testicles; hypoplastic testes | Undersized testicles are among the common reasons to reject a stud.
z | Uterine infection | metritis; endometritis; pyometra; uterus infection | Rough or repeated breeding can carry bacteria into the uterus.
z | Ovarian hypoplasia | hypoplastic ovaries; small ovaries; minute chromosome; minute chromosome syndrome | Tiny inactive ovaries in some alpacas go with an unusually small chromosome.
z | Reproductive tract defect | segmental aplasia; uterus unicornis; double cervix; persistent hymen; imperforate hymen; uterine aplasia | Part of the tube from ovary to vulva may be missing or doubled.
z | Cancer | tumor; neoplasia; malignancy; adenocarcinoma; sarcoma; carcinoma | Lymphoma leads the list, but glands, skin and uterus can be affected.
z | Malnutrition | starvation; undernutrition; poor nutrition; protein-energy malnutrition; inanition; underfeeding | Winter hay may be too poor for a female nursing one cria and carrying the next.
z | Loss of appetite | anorexia; not eating; off feed; inappetence | A llama that skips meals is at risk of fat flooding its liver.
z | Skin infection | bacterial dermatitis; pyoderma; folliculitis; staph infection; dermatitis; dermatosis | Staph and other bacteria move in where fleece is dirty or skin is broken.
z | Tick paralysis | ascending paralysis from ticks; dermacentor paralysis | One feeding tick can leave a llama unable to stand until it is found.
z | Facial nerve paralysis | facial paralysis; droopy lip; bell's palsy; horner's syndrome | One droopy ear, lid or lip often traces back to the middle ear.
z | Ear mites | otodectes; psoroptic ear mites; ear mange | Head shaking and flaky ears are the usual tip-off.
z | Frostbite | frost-bitten ears; frozen ear tips; frozen ears | Wet newborn ears lose their tips on bitter nights.
z | Saddle sores | saddle sore; friction sores; pressure sores; pack sores; harness sore; pack saddle sores; gall | Badly balanced loads rub raw spots over a camel's ribs and hump.
z | Lameness | limping; joint disease | Look at the pads first, then the nails, joints and nerves.
z | Uveitis | moon blindness; eye inflammation | Inflammation inside the eye may follow injury or infection.
z | Conjunctivitis | pinkeye; eye infection; keratoconjunctivitis; infectious keratoconjunctivitis; pink eye | Flies and dust spread it through a herd.
z | Eye injury | scratched eye; corneal edema; glaucoma; eye problems; eye disease | Large, protruding eyes meet a lot of hay stems.
z | Urinary stones | urolithiasis; urinary obstruction; urethral obstruction; blocked urethra; bladder stones; ruptured bladder; water belly; bladder rupture; urinary blockage; blocked male; blocked; urethral stones | Males have a long, narrow urethra that small stones can block.
z | Fiber loss | alopecia; hair loss; wool loss; fleece loss; wool break; fiber break; wool slip | Fever or stress can make a whole coat come away weeks later.
z | Grain overload | forestomach acidosis; acidosis; lactic acidosis; compartment one acidosis; C1 acidosis; ruminal acidosis; carbohydrate overload; grain poisoning; grain engorgement; rumen acidosis | Raiding the grain bin turns the first stomach chamber sour.
z | Navel infection | navel ill; omphalitis; umbilical infection; umbilical abscess | A dirty navel cord is an open door to the bloodstream.
z | Septic arthritis | joint ill; joint infection; infected joint; polyarthritis | Bacteria from the blood settle in a cria's joints and make them swell.
z | Bovine coronavirus | coronavirus diarrhea; enteric coronavirus | It is found in both crias and adults during diarrhea outbreaks.
z | Abscess | abscesses; pus pocket | A firm lump calls for a needle sample to see which germ is inside.
z | Behavior problem | spitting; aggression; spitting at people; kicking; biting; barn sour; behavioral problem | Spitting is mostly llama-to-llama talk, but some learn to aim it at people.
o | Blue-eyed deafness | deafness; blue-eyed white deafness; blue eyed white; congenital deafness; BEW; blue eyed deafness; deaf alpaca; BEW syndrome; white blue-eyed alpaca | White alpacas with blue eyes usually hear nothing.
o | Extra toes | polydactyly; polydactylism; supernumerary toes; polydactyl | An added toe is an inherited quirk that breeders avoid.
o | Gopher ears | short ears; fused ears; microtia; curled ears; short pinnae; fused pinnae; ear defect | Tiny ears run in some llama lines.
o | Crooked tail | tail defect; bent tail; kinked tail; wry tail; taillessness; short tail; tail defects; absent tail; tail deformity | A sideways or missing tail costs points at a show.
o | Arthrogryposis | contracted tendons; joint contracture | Joints fixed in place at birth can make delivery hard as well.
o | Kidney or urinary tract disease | kidney disease; kidney failure; renal failure; nephritis | A bladder infection or failing kidneys may show only as dullness and weight loss.
o | Dark nose syndrome | dorsal nasal alopecia; nasal alopecia; nose hair loss; dark nose | Darker animals may lose hair along the bridge of the nose.
o | Pemphigus | pemphigus foliaceus; autoimmune skin disease; bullous pemphigoid; pemphigus vulgaris | This immune disease causes crusts and has been reported but is unusual.
o | Stomach atony | C1 atony; indigestion; gastric atony; dysbiosis; stomach stasis; rumen stasis | The three-chambered stomach slows down in many sick camelids.
o | Eosinophilic enteritis | idiopathic eosinophilic enteritis; IEE; inflammatory bowel disease; eosinophilic enterocolitis; malabsorption | Allergy-type white cells thicken the gut for unknown reasons.
o | Selenium deficiency | white muscle disease; vitamin E deficiency; nutritional myopathy; selenium; nutritional myodegeneration; low selenium; nutritional muscular dystrophy | Too little of it weakens muscle in fast-growing crias.
o | Polioencephalomalacia | thiamine deficiency; PEM; polio; cerebrocortical necrosis; thiamine responsive disease; vitamin B1 deficiency; stargazing | Sudden blindness and seizures may respond to vitamin B1.
o | High blood sugar syndrome | hyperglycemia; insulin resistance; diabetes; diabetes mellitus; stress hyperglycemia | Camelids handle sugar poorly, and sick crias can become dangerously syrupy.
o | Mastitis | udder infection; staphylococcal mastitis; subclinical mastitis | Milk camels get it more often than alpacas with their tiny udders.
o | Blackleg | clostridium chauvoei; blackquarter | Bruised or wounded muscle lets this toxin-maker grow.
o | Anthrax | bacillus anthracis | Soil spores can kill grazing camels within hours.
o | Brucellosis | brucella; brucella melitensis; brucella abortus; brucella infection; malta fever | Raw camel milk is a real source of human infection.
o | Foot and mouth disease | FMD; FMDV; hoof and mouth disease; foot-and-mouth | South American camelids can catch it, while dromedaries largely resist.
o | Bluetongue | bluetongue virus; BTV | It has killed llamas and alpacas in Europe and America.
o | Rift Valley fever | RVF; RVFV; rift valley fever virus | Outbreaks in Africa follow floods, with camels aborting.
o | Contagious ecthyma | orf; parapoxvirus; contagious pustular dermatitis; soremouth; auzdyk; ausdyk; sore mouth; scabby mouth; camel contagious ecthyma; camel orf; parapox | Scabby lips in young camels are often confused with camelpox.
o | Camel prion disease | mad camel disease; CPrD; prion disease; camel spongiform encephalopathy; mad camel; transmissible spongiform encephalopathy; prion; CPD; camel mad cow disease | First reported in Algerian dromedaries in 2018, later in Tunisia.
o | Hydatid disease | echinococcosis; hydatidosis; echinococcus; echinococcus granulosus; hydatid cyst; hydatid cysts | Camels are important hosts for this dog tapeworm's cysts.
o | Toxoplasmosis | toxoplasma; toxoplasma gondii | This cat parasite was blamed when a zoo camel in Greece lost her pregnancy.
o | Leptospirosis | leptospira; lepto; leptospira interrogans | Often found by blood test, with abortion the main worry.
o | Equine herpesvirus infection | equine herpesvirus; EHV-1; EHV1; herpesvirus; equine herpesvirus 1 | A horse virus blinded some imported alpacas and llamas in a well-known outbreak.
o | Valley fever | coccidioidomycosis; coccidioides; coccidioides immitis; coccidioides posadasii | Llamas in Arizona are notably prone to this desert soil fungus.
o | Filariasis | Camel filariasis; dipetalonema evansi; deraeophoronema evansi; onchocerciasis; onchocerca; heartworm; onchocerca fasciata; dirofilaria; filarial worms | A long worm lives in camel hearts, lungs and testicles.
o | Hemorrhagic disease of dromedaries | haemorrhagic disease of camels; bacillus cereus intoxication; bacillus cereus; DIC; bleeding disorder; hemorrhagic diathesis; haemorrhagic diathesis of dromedaries; disseminated intravascular coagulation; camel hemorrhagic disease | Racing camels on rich feed bleed internally from bacterial toxins.
o | Soft palate prolapse | dulla injury; prolapsed dulla; dulaa; dulla obstruction; soft palate obstruction; dulla impaction; dulla abscess; dulla | A bull camel blows this pink pouch out of his mouth and can injure it.
o | Vaccine or drug reaction | Vaccine reaction; anaphylaxis; injection site abscess; allergic reaction; injection site reaction; injection site infection; drug reaction; nerve damage from injection; ivermectin toxicity | Injections occasionally cause swelling, collapse or a lame leg.
o | Low calcium | hypocalcemia; milk fever | Weakness from low calcium is less common than in dairy cows but does happen.
o | Low magnesium | hypomagnesemia; grass tetany; grass staggers | Lush pasture can leave grazing animals short of this mineral.
o | Copper deficiency | swayback; enzootic ataxia; low copper; hypocuprosis | Camels on poor ranges may develop faded coats and wobbly young.
o | Goiter | iodine deficiency; hypothyroidism; congenital goiter; enlarged thyroid | A swollen thyroid in newborns suggests the diet lacked iodine.
o | Vitamin or mineral deficiency | Mineral deficiency; cobalt deficiency; vitamin A deficiency; vitamin B12 deficiency; trace mineral deficiency; vitamin deficiency; salt deficiency | Forage alone may not meet every vitamin or mineral need.
o | Ryegrass staggers | perennial ryegrass staggers; ryegrass staggers toxicity; ryegrass toxicosis; lolitrem B poisoning; phalaris staggers | A fungus in ryegrass gives alpacas a head tremor and wobble.
o | Plague | yersinia pestis; camel plague; bubonic plague | People have caught this from butchering or eating infected camels.
o | Yersiniosis | yersinia; yersinia pseudotuberculosis; yersinia enterocolitica | Gut bacteria spread by rodents and birds now and then sicken camelids.
o | Crimean-Congo hemorrhagic fever | CCHF; CCHFV; crimean congo fever | Camels show little illness but carry the ticks and antibodies.
o | Hepatitis E | camel hepatitis E; HEV | A camel type of this liver virus has infected at least one person.
o | Vesicular stomatitis | vesicular stomatitis virus; VSV; vesicular disease | Mouth blisters look like foot and mouth disease and set off testing.
o | Peste des petits ruminants | PPR; PPRV; goat plague; small ruminant morbillivirus | This goat and sheep virus has been linked to outbreaks in African camels.
o | Renal agenesis | missing kidneys; missing kidney; unilateral renal agenesis; single kidney; absent kidney | A cria can be born without one or both kidneys.
o | Birth defects | congenital defect; congenital defects; congenital abnormality; genetic defect; inherited defects | Narrow breeding lines are blamed for a wide range of them.
o | Crooked spine or neck | scoliosis; vertebral malformation; kyphosis; hemivertebra; spinal deformity; cervical vertebral malformation; vertebral deformity; crooked neck; crooked spine | Misshapen vertebrae can curve the back or that very long neck.
o | Hydrocephalus | water on the brain; hydranencephaly; domed head | A domed skull is a rare finding in crias.
o | Sarcocystosis | sarcocystis; sarcocyst; sarcocystis aucheniae; rice meat; arrocillo | Rice-like grains in llama meat make it hard to sell in the Andes.
o | Fungal infection | aspergillosis; aspergillus; candidiasis; histoplasmosis; cryptococcosis; candida; systemic fungal infection; cryptococcus; thrush; fungal pneumonia; mucormycosis; conidiobolomycosis | Yeasts and molds take hold mostly in weak or long-treated animals.
o | Lack of milk | agalactia; no milk; low milk supply; poor milk production; poor milk supply; hypogalactia | Crias that fail to gain may have a mother who is nearly dry.
o | Retained placenta | retained fetal membranes; retained afterbirth | Uncommon, since the afterbirth usually drops within hours.
o | Uterine prolapse | prolapse; prolapsed uterus | A hard birth can be followed by the uterus turning inside out.
o | Llama adenovirus | adenovirus; adenovirus infection | First found in the 1980s in llamas with lung and liver disease.
o | Influenza | equine influenza; respiratory virus | Camels have been found carrying flu viruses of horses and people.
o | Low blood sugar | hypoglycemia; hypoglycaemic cria | A weak, chilled cria that has not nursed can run out of fuel.
o | Anaplasmosis | anaplasma; anaplasma phagocytophilum; tick-borne disease; anaplasma marginale; candidatus anaplasma camelii | Blood tests often find this tick-borne germ in healthy camels.
o | Nematodirus | nematodirosis; nematodirus battus | Tough-shelled eggs survive winter to infect young stock in spring.
o | Blocked tear duct | nasolacrimal duct obstruction; blocked tear ducts; nasolacrimal duct atresia; watery eye; tear duct atresia | Some crias are born with no opening for the tears to drain.
o | Hemorrhagic septicemia | haemorrhagic septicaemia; pasteurella multocida type b; pasteurella multocida | Camels appear in reports of this rainy-season cattle plague of Asia and Africa.
o | Epizootic hemorrhagic disease | EHD; EHDV | This midge-borne virus of deer can also reach alpacas.
o | Chlamydiosis | chlamydia; chlamydophila abortus; chlamydia abortus; chlamydial infection | Known mainly from sheep, it is one test in an abortion workup.
o | Q fever | coxiella; coxiella burnetii; coxiellosis | Camels in dry regions often carry antibodies to this dusty germ.
o | Papillomatosis | camel papillomatosis; camel papillomavirus; warts; papilloma; papillomavirus; fibropapilloma; mucocutaneous fibropapilloma | Wart viruses cause growths on the lips of young camels and older alpacas.
o | Ionophore toxicity | monensin; monensin poisoning; ionophore poisoning; monensin toxicity; salinomycin poisoning; rumensin poisoning | Cattle or poultry feed additives can destroy camelid muscle.
o | Nitrate poisoning | nitrate toxicity; nitrite poisoning | Stressed forage loaded with nitrate stops blood from carrying oxygen.
o | Insect or scorpion sting | bee sting; insect sting; scorpion sting; wasp sting | A sting on the nose or face swells quickly.
o | Heart failure | heart disease; congestive heart failure; cardiomyopathy | Swelling under the skin and dullness may be its only signs.
o | Patent urachus | persistent urachus; leaky navel | Urine drips from the navel because a fetal tube stayed open.
o | Vulvar atresia | atresia vulvi; imperforate vulva; vulvar deformity | A female cria born with a closed vulva cannot pass urine properly.
o | Penis defect | hypospadias; corkscrew penis; persistent frenulum; persistent penile frenulum | An abnormal opening, twist or tether can keep a male from breeding.
o | Testicular cyst | testicular cysts; rete testis cyst | Ultrasound often finds these fluid pockets in alpaca males.
o | Intersex condition | intersex; hermaphrodite; hermaphroditism; XY sex reversal; freemartin; pseudohermaphrodite; clitoral hypertrophy | An animal that looks female may carry male chromosomes or tissue.
o | Ovarian cyst | ovarian cysts; cystic ovaries; follicular cyst; hydrobursitis; ovarian hydrobursitis; hydrosalpinx | Fluid-filled swellings on or around the ovary interfere with breeding.
o | Retained corpus luteum | persistent corpus luteum; retained CL; luteal cyst; corpus luteum persistence | A lingering corpus luteum makes a female act pregnant when she is not.
o | Twin pregnancy | twins; twinning | Twins are rarely carried to term, since pregnancy nearly always sits in the left horn.
o | Squamous cell carcinoma | SCC; skin cancer | Sun and long-term irritation may play a part in this skin cancer.
o | Fibroma or fibrosarcoma | fibroma; fibrosarcoma | Fibrous lumps turn up on the lips, nose and legs.
o | Melanoma | melanocytic tumor; melanocytoma | Pigment cell tumors are reported now and then in camelids.
o | Fly bite dermatitis | fly bites; fly allergy; insect hypersensitivity; sweet itch; midge allergy | Biting flies raise crusts on the ears, belly and legs.
o | Photosensitization | photosensitivity; hepatic photosensitization; solar dermatitis; photosensitivity dermatitis | A damaged liver lets plant pigments build up until sunlight burns the skin.
o | Nose peg injury | nose peg wound; torn nostril; nose plug infection | The peg used to steer a riding camel can tear or infect the nostril.
o | Hip dysplasia | hip luxation; hip dislocation; joint luxation; coxofemoral luxation; hip problems | A shallow or slipped hip gives a swinging hind gait.
o | Fused toes | syndactyly; syndactylism; syndactylous foot | The two normal toes can be joined from birth.
o | Allergic skin disease | allergic dermatitis; atopy; allergy; allergies | Itch without mites sends owners hunting for an allergy.
o | Bloat | tympany; gas bloat; C1 tympany; abdominal distension | Gas distension is much less common than in cattle.
o | Selenium toxicity | selenium poisoning; selenosis; selenium overdose | An overdose by injection or supplement can kill within days.
o | Capture myopathy | exertional myopathy; rhabdomyolysis; myopathy; muscle disease; tying up | Wild vicunas chased for shearing may suffer muscle breakdown.
o | High sodium | hypernatremia; hyperosmolar syndrome; hyperosmolar disorder; hyperosmolar cria; salt poisoning; hyperosmolarity | Sick crias that stop drinking can develop dangerously concentrated blood.
o | Malignant edema | clostridium septicum; gas gangrene; clostridium sordellii; clostridial myositis; clostridial myonecrosis | A dirty wound or injection fills the tissue with gas and fluid.
o | Black disease | infectious necrotic hepatitis; clostridium novyi | Migrating flukes wake up spores that are resting in the liver.
o | Bacillary hemoglobinuria | red water; clostridium haemolyticum; redwater | Red urine and sudden death follow this fluke-linked liver infection.
o | Botulism | clostridium botulinum; botulinum toxin | Camels chewing old bones for phosphorus can swallow the toxin.
o | Neosporosis | neospora; neospora caninum | This parasite shed by dogs can cause a pregnancy loss.
o | Parainfluenza | PI3; parainfluenza-3; parainfluenza virus | Many camels carry antibodies to this common cattle airway virus.
o | Bovine respiratory syncytial virus | BRSV; respiratory syncytial virus | Camels with pneumonia have tested positive for this calf virus.
o | Bovine herpesvirus | IBR; infectious bovine rhinotracheitis; BHV-1; bovine herpesvirus 1 | Camelids kept with cattle may pick up the red nose virus.
o | Influenza D | influenza D virus | Kenyan camels were found with antibodies to this cattle flu.
o | Babesiosis | babesia; babesia caballi; piroplasmosis | This tick-borne parasite bursts red blood cells and darkens the urine.
o | Theileriosis | theileria; theileria camelensis | Ticks carry this small blood parasite among camels.
o | Threadworm | strongyloides; strongyloides papillosus; strongyloidiasis | Larvae can burrow through skin in damp bedding.
o | Capillaria | capillariasis; capillaria worms | Its eggs look like whipworm eggs under the microscope.
o | Lamanema chavezi | lamanema; lamanemiasis | Larvae of this Andean worm tunnel through the liver.
o | Schmallenberg virus | schmallenberg; schmallenberg disease | Antibodies turned up in European alpacas after the 2011 outbreak.
o | Vaginal prolapse | vaginal hyperplasia; prolapsed vagina | Pressure in late pregnancy can push the vagina out.
o | Rectal prolapse | prolapsed rectum | Straining from diarrhea or worms may turn the rectum outward.
o | Neck injury | neck dislocation; cervical luxation; cervical fracture; vertebral luxation; neck fracture; broken neck; wobbler syndrome | A halter accident or fight can damage that long neck.
o | Cerebellar hypoplasia | small cerebellum | Crias infected with BVD virus in the womb may be born wobbly.
o | Meningitis | bacterial meningitis; encephalitis; meningoencephalitis | A septic cria that arches back its neck may have infected brain linings.
o | Cowpox | cowpox virus; CPXV; generalized cowpox | Fatal outbreaks struck several German alpaca herds between 2012 and 2017.
o | Borna disease | borna disease virus; BoDV-1; borna virus | A shrew-borne virus causes deadly brain inflammation in central European alpacas.
o | Louping ill | louping ill virus | A British tick virus of sheep has also infected an alpaca.
o | Glanders | burkholderia mallei; farcy | Known as a horse disease, though camels can be infected too.
o | Strangles | streptococcus equi equi; streptococcus equi subspecies equi | The horse strangles germ was isolated from an Ethiopian camel in the 1990s.
o | Hardware disease | traumatic reticuloperitonitis; traumatic gastroperitonitis; swallowed wire; hardware | A swallowed wire pierced the second stomach chamber of an alpaca.
o | Displaced third compartment | displaced abomasum; LDA; left displacement of the third compartment; displaced stomach; displaced C3 | An extremely rare problem, first described in a Chinese alpaca in 2022.
o | Bovine leukemia virus | bovine leukemia; BLV; enzootic bovine leukosis | Natural infection was found in llamas that lived alongside cattle.
o | Adult camel leukosis | camel leukosis; ACL; leukosis | An emerging blood cancer of dromedaries whose cause is not known.
q | Berserk male syndrome | berserk llama syndrome; berserk llama; aberrant behavior syndrome; novice handler syndrome; berserk male; imprinting; human imprinting; aberrant behavior; berserk; aggressive male; berserk alpaca; bottle baby aggression; imprinted llama; overimprinting; BMS | A hand-raised male may grow up thinking people are fellow llamas, then charge and bite them as rivals.
x | Navicular disease | bone spavin; heaves; sidebone; roaring; thrush of the hoof; hoof crack; EPM; thoroughpin; quittor; white line disease | That is a horse or hoof problem, and camelids walk on pads rather than hooves.
x | Cherry eye | feline leukemia; canine distemper; kennel cough; FIV; parvo; feline infectious peritonitis; atrophic rhinitis; hog cholera | That is a problem of dogs, cats, pigs or other species.
x | Hump | humps; cud chewing; long neck; three stomach compartments; induced ovulation; spit; oval red blood cells; split lip; wool; pads; chewing cud; no gallbladder; kushing; normal hump | That is a normal camelid feature.
`),
  prompt("hormone-endocrine-drug", "A hormone drug or hormone-blocking drug given to animals", "Hormones used as medicine, man-made versions, and drugs that copy, block, release or lower a hormone. Adrenaline and angiotensin count as hormones. Painkillers do not count.", `
h | Insulin | vetsulin; insulin glargine; prozinc; lantus; caninsulin; NPH; NPH insulin; protamine zinc insulin; PZI; glargine; regular insulin; insulin detemir; humulin; insulin lispro; toujeo; novolin; lente insulin; insulin degludec; levemir; human insulin; tresiba; basaglar; porcine insulin zinc; humalog; insulin aspart; insulin icodec; detemir; insulin analog | The daily shot of diabetic cats and dogs.
h | Levothyroxine | thyroxine; T4; thyro-tabs; thyrotabs; soloxine; L-thyroxine; synthroid; thyroid hormone; leventa; thyroid supplement; thyrosyn; forthyron; canithroid; levothyroxine sodium; thyroid pills; thyroid medication | A common lifelong pill for hypothyroid dogs.
h | Prednisone | pred; prednicortone | Many owners just say steroids, and this copy of cortisol does a hundred jobs.
h | Methimazole | felimazole; tapazole; thiamazole; felidale; felimazole coated tablets; transdermal methimazole; antithyroid drug; thyronorm; methimazole gel | It stops an overactive cat thyroid from making hormone.
h | Oxytocin | pitocin; pit; oxytocin injection; syntocinon; oxoject | The labor and milk letdown shot found in every barn fridge.
h | Corticosteroid | steroid; steroids; corticosteroids; glucocorticoid; glucocorticoids; cortisone; cortisone shot | The whole family of cortisol copies, used from itchy skin to crises.
p | Trilostane | vetoryl; adrestan | It blocks cortisol production and is the clever answer for Cushing's disease.
m | Dexamethasone | dex; azium; dexamethasone sodium phosphate; dex SP; dexasone; dexamethasone SP; dexamethasone acetate; dexium | A strong cortisol relative used for treatment and for testing adrenal glands.
m | Epinephrine | adrenaline; epi; epipen; racemic epinephrine | The adrenal gland's emergency hormone comes in a crash cart vial.
m | Desoxycorticosterone pivalate | DOCP; percorten; zycortal; percorten-V; desoxycorticosterone; deoxycorticosterone; mineralocorticoid; desoxycortone pivalate; desoxycortone | A roughly monthly shot replaces the salt hormone missing in Addison's disease.
m | Prostaglandin | dinoprost; lutalyse; prostaglandin F2 alpha; PGF2a; PGF2alpha; PGF; dinoprost tromethamine; prostamate; prostaglandins; dinoprost trometamol; in-synch; prostaglandin F2a; highcon lutalyse; enzaprost | It brings cows and mares back into heat by ending the corpus luteum.
m | Progesterone | CIDR; CIDR insert; progesterone in oil; eazi-breed CIDR; PRID; progestin; controlled internal drug release; progestogen; vaginal progesterone insert; progestagen; P4; cue-mate; progesterone implant; prid delta | Vaginal inserts release it to line up breeding dates in cattle and sheep.
m | Altrenogest | regumate; matrix; regu-mate; altren; swinemate; allyl trenbolone; ovumate; altresyn | Gloves on, since this mare heat suppressant is absorbed through human skin.
m | Gonadotropin-releasing hormone | GnRH; gonadorelin; cystorelin; factrel; fertagyl; LHRH; gonabreed; ovacyst; GnRH agonist; LHRH agonist; gonadorelin acetate; luteinizing hormone-releasing hormone; gonadorelin hydrochloride; GnRH analog | The first shot in most timed breeding plans for dairy cows.
m | Human chorionic gonadotropin | hCG; chorulon; chorionic gonadotropin; novarel; follutein; pregnyl; chorionic gonadotrophin | Purified from pregnant women's urine and used to make mares ovulate.
m | Deslorelin | suprelorin; ovuplant; sucromate; suprelorin F; deslorelin implant; deslorelin acetate; ferret implant; sucromate equine | An implant for ferret adrenal disease and, in some countries, chemical neutering.
m | Estradiol | estrogen; estradiol cypionate; ECP; estradiol benzoate; estradiol valerate; synovex; compudose; estradiol implant; E2; encore implant; oestradiol benzoate; estrogens; synovex S | Found in cattle implants, while its use as a dog mismating shot faded over marrow damage.
m | Testosterone | testosterone cypionate; testosterone propionate; androgen; synovex H; component TE-H; testosterone enanthate; testosterone implant; androgens; durateston; testosterone undecanoate | Used in some implants, and to prepare teaser animals.
m | Bovine somatotropin | rBST; posilac; BST; rBGH; bovine growth hormone; recombinant bovine somatotropin; bGH; recombinant bovine growth hormone; sometribove | The milk-boosting dairy shot behind many carton labels.
m | Mitotane | lysodren; o,p'-DDD; op-DDD; opDDD; o p DDD | A relative of DDT that destroys cortisol-making adrenal tissue.
m | Fludrocortisone | florinef; fludrocortisone acetate | Daily tablets that do two hormone jobs in dogs with Addison's disease.
m | Desmopressin | DDAVP; noctiva; desmopressin acetate | Eye drops of it can stop the endless drinking of diabetes insipidus.
m | Prednisolone | prednis-tab; temaril-P; pred forte; prednisolone acetate; pediapred | The form cats need, because many of them convert prednisone poorly.
m | Methylprednisolone | depo-medrol; medrol; methylprednisolone acetate; solu-medrol; depo medrol | Its long-acting shot has been given to countless itchy cats.
z | Pergolide | prascend; pergolide mesylate; permax | It restores the dopamine brake on the pituitary in horses with PPID.
z | Cloprostenol | estrumate; estroplan; prostaglandin analog; juramate; synchsure; cloprostenol sodium; bioestrovet; planate; pg analog; dalmazin; d-cloprostenol | A stronger man-made cousin of dinoprost, used heavily in cattle.
z | ACTH | cosyntropin; cortrosyn; tetracosactide; synacthen; adrenocorticotropic hormone; corticotropin; ACTH gel; acthar; synthetic ACTH; tetracosactrin; ACTH stimulation agent; cortrosyn injection | Given to test how well adrenal glands respond.
z | Glucagon | glucagon infusion; glucagon injection; dasiglucagon; gvoke | The anti-insulin hormone is an uncommon emergency choice in insulinoma dogs.
z | Medroxyprogesterone acetate | MPA; depo-provera; medroxyprogesterone; provera; depo provera; promone; perlutex; depo-promone | An older birth control hormone now avoided in cats because of mammary lumps.
z | Megestrol acetate | ovaban; megace; megestrol; ovarid; ovaban tablets | Once handed out for many cat troubles, until diabetes and mammary tumors followed.
z | Melengestrol acetate | MGA; melengestrol; heifermax; MGA feed; melengesterol acetate; HeifermaX 500; MGA 200 | Mixed into feed to keep feedlot heifers from coming into heat.
z | Diethylstilbestrol | DES; stilbestrol; stilbesterol; diethylstilboestrol; stilbene | An early man-made estrogen for leaky spayed dogs that is banned in food animals.
z | Estriol | incurin; oestriol | A short-acting estrogen approved for urine leaking in spayed dogs.
z | Trenbolone acetate | trenbolone; revalor; finaplix; TBA; component TE; synovex plus; finaplix-H; tren; synovex choice; revalor-S; component T-H; revalor-XS | A growth implant steroid for beef cattle that also turns up in sports doping.
z | Zeranol | ralgro; ralgro implant; zearalanol; ralabol | A mold-derived estrogen copy implanted behind the ears of beef cattle.
z | Stanozolol | winstrol; winstrol-V; winstrol V | Once a tonic for horses, now better known from doping scandals.
z | Boldenone undecylenate | equipoise; boldenone; EQ; boldenone undecenoate; equi-gan | An anabolic steroid made for horses, and its brand name shows it.
z | Nandrolone | nandrolone decanoate; deca-durabolin; durabolin; laurabolin; nandrolone laurate; nandrolone phenylpropionate; deca | Sometimes given in the past to stimulate red cells or appetite.
z | Equine chorionic gonadotropin | eCG; PMSG; pregnant mare serum gonadotropin; folligon; PG600; pregnecol; P.G. 600; pregnant mare serum; novormon; PG 600; PMS; pregnant mare's serum gonadotropin; PMSG hCG combination | Drawn from pregnant mares' blood and used to start ovaries in pigs and sheep.
z | Follicle-stimulating hormone | FSH; folltropin; folltropin-V; ovagen; pluset; porcine FSH; pFSH; reFSH; follicle stimulating hormone; bovine FSH; recombinant equine FSH; pluset FSH; super-OV; FSH-P; urofollitropin; follistim; follitropin; gonal-f | It coaxes donor cows to release many eggs for embryo transfer.
z | Luteinizing hormone | LH; porcine LH; pLH; lutropin; lutropin-V; porcine luteinizing hormone; pituitary LH | Used in some breeding plans to time ovulation.
z | Buserelin | receptal; buserelin acetate; porceptal; buserelin; veterelin; buserelin injection; ovarelin | A strong GnRH copy used in Europe for cows, mares, rabbits and fish.
z | Leuprolide | lupron; lupron depot; leuprorelin; leuprolide acetate; leuprolide depot | A human prostate cancer drug used in egg-bound birds and adrenal ferrets.
z | Cabergoline | galastop; dostinex; velactis; cabergolin; kelactin; finilac | It drops prolactin to end false pregnancy in dogs.
z | Bromocriptine | parlodel; bromocryptine; dopamine agonist; prolactin inhibitor | An older prolactin blocker that tends to make dogs vomit.
z | Aglepristone | alizin; alizine; progesterone receptor blocker; antiprogestin; progesterone blocker; progesterone receptor antagonist | It blocks progesterone to end pregnancy or treat an infected uterus.
z | Finasteride | proscar; propecia; dutasteride; 5-alpha reductase inhibitor | The human baldness pill shrinks an enlarged dog prostate.
z | Osaterone acetate | osaterone; ypozane | A week-long European course for enlarged prostates in dogs.
z | Delmadinone acetate | delmadinone; tardak; tardastrex | An older anti-male-hormone shot for prostates and behavior in dogs.
z | Selegiline | anipryl; L-deprenyl; deprenyl; selgian; eldepryl | A brain dopamine drug approved for Cushing's disease in dogs, with mixed results.
z | Ketoconazole | nizoral; ketoconazole for cushings | This antifungal also slows cortisol making, so it was once used for Cushing's.
z | Melatonin | melatonin implant; dermatonin; regulin; prime-X; melovine; melatonin tablets; ferretonin; melatonin implants; melatonin supplement | The darkness hormone is used for hair loss, ferrets and out-of-season lambing.
z | Hydrocortisone | cortisol; hydrocortisone sodium succinate; solu-cortef; hydrocortisone aceponate; cortavance; HCA spray; solu cortef; cortef; hydrocortisone cream | This is cortisol itself, used in crises and in skin sprays.
z | Liothyronine | T3; triiodothyronine; cytomel; thyroid extract; armour thyroid; desiccated thyroid; cytobin; L-triiodothyronine; tertroxin; triostat | The active thyroid hormone, sometimes used in a test for hidden cat hyperthyroidism.
z | Thyrotropin-releasing hormone | TRH; protirelin; thyrotropin releasing hormone; synthetic TRH | Given before a blood sample to look for early PPID in horses.
z | Calcitriol | active vitamin D; rocaltrol; 1,25-dihydroxyvitamin D; 1,25-dihydroxycholecalciferol | The active form of vitamin D raises calcium after parathyroid surgery.
z | Erythropoietin | epogen; EPO; epoetin alfa; procrit; epoetin; recombinant erythropoietin | Copies of this kidney hormone treat the anemia of long-term kidney disease.
z | GLP-1 agonist | exenatide; bydureon; semaglutide; ozempic; liraglutide; exenatide extended-release; GLP-1; okava implant; incretin; GLP-1 receptor agonist; byetta; GLP1; tirzepatide; mounjaro; wegovy | Gut hormone copies like Ozempic are being studied in diabetic cats.
z | Capromorelin | entyce; elura; ghrelin agonist; ghrelin receptor agonist; ghrelin mimetic; anamorelin; ghrelin | It imitates the hunger hormone ghrelin in dogs and cats.
z | Octreotide | somatostatin analog; sandostatin; octreotide acetate | It can hush insulin from tumors that carry the right receptors.
z | Spironolactone | aldactone; prilactone; aldosterone antagonist; cardalis; mineralocorticoid receptor antagonist; cardalis tablets; aldosterone blocker; tempora; mineralocorticoid antagonist | It blocks aldosterone at the kidney and heart.
z | Glipizide | glucotrol | A pill that pushes the pancreas to release its own insulin.
z | GnRH vaccine | improvac; improvest; bopriva; equity; gonacon; immunocastration; immunocastration vaccine; GnRF vaccine; equity vaccine; anti-GnRH vaccine; canine GnRH vaccine; bopriva vaccine; GnRF analog-diphtheria toxoid conjugate | It trains a boar's immune system to switch off his own sex hormones.
z | Radioactive iodine | I-131; radioiodine; iodine-131; radioactive iodine therapy; I131; I-131 therapy; 131I | It destroys overactive thyroid tissue in cats after a single dose.
z | Norepinephrine | noradrenaline; levophed; norepinephrine CRI | A close relative of adrenaline that tightens vessels in septic shock.
z | Vasopressin | antidiuretic hormone; ADH; arginine vasopressin; pitressin; vasostrict; AVP | The natural water-saving hormone doubles as a CPR and shock drug.
z | Metergoline | contralac; metergolin; antiserotonergic prolactin blocker | A European tablet for false pregnancy that lowers prolactin indirectly.
z | Triamcinolone | vetalog; triamcinolone acetonide; kenalog; panalog; genesis spray | It is a favorite steroid for injecting into horses' joints.
z | Isoflupredone | predef; predef 2x; isoflupredone acetate | A cattle and horse steroid that can drain potassium.
z | Betamethasone | betasone; celestone; betavet; otomax | This strong steroid hides in many ear ointments and joint shots.
z | Budesonide | entocort; tarpeyo; budesonide capsules | Mostly destroyed by the liver, it is chosen for bowel disease.
z | Fluticasone | flovent; flonase; fluticasone propionate; inhaled steroid; inhaled fluticasone | Asthmatic cats breathe this steroid through a mask.
z | Anabolic steroid | anabolic steroids; anabolics | This muscle-building family includes several old horse tonics.
z | Growth hormone | GH; somatotropin; somatropin; porcine somatotropin; reporcin; pST; recombinant growth hormone | Pig and human versions exist, and dwarf dogs have been treated with them.
z | Hormonal contraceptive | birth control; contraceptive; birth control pill; birth control shot; heat suppressant; estrus suppressing; spay shot; levonorgestrel; norethindrone; estrus suppressant | Zoos rely on hormone implants and shots to limit births.
z | Vitamin D3 | cholecalciferol; vitamin D; hydroxyvitamin D; calcifediol | The raw material that the body turns into a calcium hormone.
z | Darbepoetin | aranesp; darbepoetin alfa | Longer action and fewer immune reactions made it preferred in cats.
z | Glyburide | glibenclamide; glimepiride | Like glipizide, it only works when some insulin-making cells remain.
z | Sulfonylurea | sulfonylureas; oral hypoglycemic; oral diabetes drug | Pills of this class squeeze more insulin out of the pancreas.
z | Metoclopramide | reglan | This anti-vomiting drug also raises prolactin.
z | Beta-agonist | beta agonist; beta agonists; beta-2 agonist | They copy adrenaline at the airways, womb or muscle.
z | Albuterol | salbutamol; proventil; ventolin; torpex; levalbuterol | Inhaled by asthmatic cats, it copies adrenaline in the airways.
z | Terbutaline | brethine | Another adrenaline copy that opens airways or quiets early labor.
z | Dopamine | dopamine CRI; intropin | The body makes it on the way to adrenaline, and drips raise blood pressure.
z | Dobutamine | dobutrex; dobutamine CRI | This adrenaline relative strengthens the beat of a horse under anesthesia.
z | Phenylephrine | neo-synephrine; neosynephrine | It squeezes vessels as adrenaline does, and may shrink a horse's spleen.
z | Phenylpropanolamine | proin; PPA; ephedrine; pseudoephedrine; propalin | It tightens a leaky bladder outlet through adrenaline's receptors.
z | Cyproheptadine | periactin | Tried in horses with PPID to lower ACTH, with less success than pergolide.
o | Mibolerone | cheque drops; cheque; cheque drop | Androgen drops once kept female dogs out of heat.
o | Proligestone | delvosteron; covinan; proligesterone | A European shot that delays heat with fewer uterine problems than older ones.
o | Norgestomet | syncro-mate-B; crestar; syncromate-B; norgestomet implant; syncro-mate B; synchromate b | An ear implant of this progestin was once used to group cattle.
o | Chlormadinone | chlormadinone acetate | Used in Japan and elsewhere for enlarged prostates in dogs.
o | Aromatase inhibitor | Anastrozole; arimidex; fadrozole; aromatase inhibitors; exemestane; formestane | Anastrozole and its relatives stop estrogen making and have been tried in ferrets, fish and mares.
o | Tamoxifen | selective estrogen receptor modulator; SERM; nolvadex | It works oddly in dogs and can cause estrogen-like effects.
o | Oxymetholone | anadrol; anapolon; oxymetholone tablets | An old anemia tonic from the anabolic steroid family.
o | Clenbuterol | ventipulmin | It copies adrenaline to open horses' airways and can relax the womb.
o | Alpha-blocker | Phenoxybenzamine; phentolamine; prazosin; dibenzyline; minipress | These block adrenaline's squeeze on vessels before removal of an adrenal tumor.
o | Telmisartan | semintra; angiotensin receptor blocker; ARB | Blocking angiotensin II lowers pressure and protects cat kidneys.
o | Growth hormone-releasing hormone gene therapy | GHRH; lifetide; GHRH plasmid; lifetide SW5; sermorelin; GHRH gene therapy | A DNA shot that prompts sows to make more growth hormone was licensed in Australia.
o | Insulin-like growth factor 1 | IGF-1; increlex; IGF1; mecasermin; IGF | Researchers have infused this growth hormone messenger into fetal sheep.
o | Kisspeptin | kisspeptin-10; kisspeptin analog; kisspeptin-54 | Man-made versions of this brain peptide made ewes ovulate in trials.
o | Carp pituitary extract | CPE; carp pituitary; carp pituitary gland extract; dried carp pituitary | Fish farmers inject this ground gland to make reluctant broodfish spawn.
o | Domperidone | equidone; dopamine antagonist; prolactin stimulator; equidone gel; motilium | It lifts prolactin so mares on bad fescue make milk.
o | Dinoprostone | PGE2; prostaglandin E2; cervidil; prepidil; PGE; prostin | A prostaglandin gel can soften a mare's cervix before labor.
o | Secretin | secretin stimulation | This gut hormone is used in pancreas tests rather than as treatment.
o | Parathyroid hormone | PTH; teriparatide; forteo; recombinant parathyroid hormone; natpara; abaloparatide; palopegteriparatide | Seldom used in pets, since vitamin D does the job at lower cost.
o | Metyrapone | metyrapone capsules; metycor; metopirone | It has briefly controlled high cortisol in cats before surgery.
o | Diazoxide | proglycem; diazoxide suspension | It quiets insulin release in dogs with insulinoma.
o | Dehydroepiandrosterone | DHEA | Obese dogs lost weight on this adrenal steroid in trials around 1990.
o | Etomidate | amidate | This anesthetic induction drug also shuts down cortisol for hours.
o | Mifepristone | RU-486; RU486; korlym; mifeprex | The human pregnancy-ending pill also blocks progesterone in dogs.
o | Thyroid-stimulating hormone | TSH; thyrotropin; recombinant human TSH; rhTSH; thyrogen; thyrotropin alfa; bovine TSH | A costly test shot that shows whether a dog's thyroid can respond.
o | Ipodate | iopanoic acid; ipodate calcium; calcium ipodate | Iodine compounds can slow thyroid hormone for a short time before surgery.
o | Flugestone acetate | fluorogestone; chronogest; cronolone; FGA; fluorogestone acetate; chronogest sponge; progestin sponge; vaginal sponge; intravaginal sponge | Soaked into a vaginal sponge, it lines up breeding in ewes.
o | Flutamide |  | This male hormone blocker has been tried in ferrets and in dogs' prostates.
o | Danazol | danocrine | A weak androgen once added to treatment for immune blood diseases.
o | Ractopamine | paylean; optaflexx; ractopamine hydrochloride; topmax; actogain | Not a true hormone, this feed additive copies adrenaline to build lean pork and beef.
o | Misoprostol | cytotec | A stomach-protecting prostaglandin copy that can also cause abortion.
o | Prostaglandin eye drops | Latanoprost; xalatan; travoprost; bimatoprost; travatan | Latanoprost can drop eye pressure fast in dogs with glaucoma.
o | Cinacalcet | sensipar; calcimimetic; etelcalcetide | It tricks parathyroid glands into making less hormone, mostly in people.
o | Histrelin | histrelin acetate; supprelin; vantas | This relative of GnRH prompts ovulation in mares.
o | Molidustat | varenzin; varenzin-CA1 | It prompts a cat's own body to make more erythropoietin.
o | ACE inhibitor | ACE inhibitors; benazepril; enalapril; fortekor; enacard; lisinopril; ramipril; vasotop; angiotensin-converting enzyme inhibitor | These heart and kidney pills cut the supply of angiotensin II.
o | Beta-blocker | beta blocker; beta blockers; propranolol; atenolol; esmolol; carvedilol; sotalol | They shield the heart from adrenaline, as in cats with overactive thyroids.
o | Flumethasone | flucort; flumethasone acetate | An older strong steroid once common in horse practice.
o | Mometasone | mometasone furoate; mometamax; posatex; claro | A once-daily steroid inside several dog ear medicines.
o | Fluocinolone | synotic; fluocinolone acetonide | Mixed with DMSO in drops for angry, swollen ear canals.
o | Beclomethasone | QVAR; beclomethasone dipropionate | An inhaled steroid that horses with heaves may take through a mask.
o | Ciclesonide | aservo equihaler; aservo | A soft-mist inhaler made for horses delivers this steroid.
o | Difluprednate | durezol; loteprednol; lotemax; steroid eye drops | Strong steroid drops calm inflammation inside the eye.
o | Methyltestosterone | methyl testosterone; 17-alpha methyltestosterone | Tilapia hatcheries feed it to fry to get nearly all male fish.
o | Oxandrolone | anavar | A human weight-gain steroid seldom seen in animal practice.
o | Methandrostenolone | dianabol; methandienone; dianabol tablets | An old bodybuilding steroid that also turned up in racehorses.
o | Carbimazole | vidalta | The body turns this European cat tablet into methimazole.
o | Propylthiouracil | PTU; propyl-thyracil | An older thyroid blocker dropped in cats for serious blood side effects.
o | Carbetocin | depotocin; reprocine; hypophysin | A longer-lasting oxytocin copy used in sows and cows outside the US.
o | Luprostiol | prosolvin; fluprostenol; equimate; alfaprostol; prostaglandin analogs | Less common dinoprost relatives that also end the corpus luteum.
o | Conjugated estrogens | premarin; estrone; equine estrogens; ethinyl estradiol; estropipate | Premarin's name comes from pregnant mares' urine.
o | Dihydrotachysterol | hytakerol; paricalcitol; alfacalcidol; doxercalciferol | A man-made vitamin D relative once used for low parathyroid patients.
o | Pasireotide | signifor; signifor LAR; pasireotide LAR; lanreotide | A long-acting shot that has controlled growth hormone in acromegalic cats.
o | Eplerenone | finerenone; inspra | It blocks aldosterone with fewer sex hormone effects than spironolactone.
o | Lecirelin | dalmarelin; fertirelin | A GnRH copy given to cows and rabbits in parts of Europe.
o | Triptorelin | ovugel; triptorelin gel | Placed in the vagina as a gel, it times ovulation in sows.
o | Peforelin | maprelin | It mainly prompts FSH and brings weaned sows into heat.
o | Goserelin | zoladex; nafarelin; synarel | Human GnRH implants and sprays that are rarely borrowed for animals.
o | Letrozole | femara | A human breast cancer pill studied as a breeding tool in cattle.
o | Clomiphene | clomid; clomiphene citrate; enclomiphene | The human fertility pill has done little for infertile mares and dogs.
o | Fulvestrant | raloxifene; toremifene; estrogen receptor blocker; antiestrogen | Tested against mammary and uterine disease without a routine role.
o | Losartan | cozaar | A human cousin of telmisartan that dogs handle differently.
o | Sulpiride | levosulpiride | Used to boost milk and to bring mares into season early.
o | Cholecystokinin | CCK; sincalide; kinevac | A shot of this gut hormone makes the gallbladder squeeze during imaging.
o | Osilodrostat | isturisa | A newer human Cushing's pill now being looked at in dogs.
o | Aminoglutethimide | cytadren | An old cortisol blocker tried in dogs before trilostane.
o | Cyproterone | cyproterone acetate; androcur | A European antiandrogen that calms some hypersexual males.
o | Bicalutamide | casodex; nilutamide; antiandrogen; anti-androgen | A human prostate cancer pill used now and then in adrenal ferrets.
o | Alprostadil | prostaglandin E1; PGE1 | It can keep a fetal heart vessel open in newborns that depend on it.
o | Roxadustat | HIF-PH inhibitor; HIF-PHI; enarodustat | Human pills of this class raise the body's own erythropoietin.
o | Terlipressin | vasopressin analog; vasopressin analogue | It narrows vessels in stubborn low blood pressure.
o | Fish spawning hormone | ovaprim; ovopel; salmon GnRH; sGnRHa; ovaRH; domperidone with GnRH; salmon gonadotropin-releasing hormone analog | Ready-made GnRH kits get koi and food fish to release eggs.
o | Pituitary extract | posterior pituitary extract; pituitrin | Crude gland extracts came before today's purified hormones.
o | Zilpaterol | zilmax | Fed to finishing cattle, it copies adrenaline to add muscle.
o | Isoxsuprine | isoxsuprine hydrochloride | An old navicular remedy for horses that acts partly on adrenaline receptors.
o | Isoproterenol | isoprenaline; isuprel | A man-made adrenaline cousin that speeds a very slow heart.
o | Corticotropin-releasing hormone | CRH; corticorelin; CRF; corticotropin-releasing factor | A research test shot that asks the pituitary to release ACTH.
o | Methoprene | s-methoprene; pyriproxyfen; insect growth regulator; juvenile hormone analog; IGR | Flea products use this copy of an insect hormone to stop larvae from growing up.
o | Potassium iodide | oral iodine; stable iodine; lugol's iodine; iodide | A big dose of iodine briefly slows thyroid hormone before surgery.
o | Gastrin | pentagastrin | A test shot of it can unmask some thyroid and stomach tumors.
o | Somatostatin | somatotropin release-inhibiting hormone; SRIF | The natural hormone fades within minutes, so longer-lasting copies are used.
q | Salmon calcitonin | calcitonin; miacalcin; calcitonin-salmon; calcimar; fish calcitonin; salcatonin; calcitonin salmon; miacalcin injection; calcitonin of salmon | This version of a salmon hormone is far stronger in people than their own. Vets have used it when dogs ate vitamin D rat poison and their calcium soared.
x | Rimadyl | carprofen; meloxicam; gabapentin; apoquel; cerenia; trazodone; amoxicillin; aspirin; bute; banamine; flunixin; cyclosporine; phenylbutazone; atopica; fluoxetine; ivermectin; furosemide; omeprazole; pimobendan; metronidazole; librela; phenobarbital; cytopoint; heartgard; penicillin; maropitant; mirtazapine; acepromazine; grapiprant; galliprant; reconcile; prozac; palladia; toceranib; adequan | That drug does not work by copying or blocking a hormone, or is not usually counted.
x | Ovary | pituitary; thyroid gland; spay; neuter; adrenal gland; thyroidectomy; hypophysectomy; adrenalectomy; castration; hormone; testicle; low iodine diet; y/d diet; pancreas; spay surgery; ovariectomy | That is a gland, an operation or a diet, not a drug.
x | SGLT2 inhibitor | velagliflozin; senvelgo; bexacat; bexagliflozin; SGLT2 inhibitors; metformin; acarbose; gliflozin | It lowers blood sugar without copying, releasing or blocking a hormone.
`),
  prompt("dog-limb-bone", "A bone of the dog's front or hind limbs", "From the shoulder blade and pelvis down to the toes, sesamoid bones included. Named bones, numbered toe bones and group names all count. Joints and parts of a bone do not.", `
h | Femur | thigh bone; thighbone; femoral bone; upper hind leg bone; os femoris | The thigh bone is the one everybody can name.
h | Humerus | upper arm bone; arm bone; upper foreleg bone; humeral bone | The upper arm bone runs from shoulder to elbow.
h | Tibia | shin bone; shinbone; shin; tibial bone | It carries most of the weight between the knee and hock.
h | Radius | radial bone; front forearm bone | The main weight bearer of the forearm.
h | Ulna | ulnar bone | Its upper end makes the point of the elbow.
p | Fabella | fabellae; fabellas; lateral fabella; medial fabella; sesamoid of the gastrocnemius; gastrocnemius sesamoid; sesamoids of the gastrocnemius | Two small beads behind the knee make a clever quiz answer.
m | Fibula | calf bone; fibular bone | A thin splint beside the tibia that shares little weight.
m | Scapula | shoulder blade; shoulderblade; scapular bone | The flat blade joins the body by muscle rather than a true joint.
m | Patella | kneecap; knee cap; patellar bone | The kneecap is a big sesamoid that slips in many toy breeds.
m | Pelvis | hip bone; os coxae; hip; pelvic bone; hemipelvis; innominate bone; coxal bone; hipbone; pelvic girdle; innominate; coxae | It anchors the hind legs, and both halves meet at the bottom.
m | Metacarpal bone | metacarpal; metacarpals; metacarpus; front paw long bone; metacarpal bones | Five of these sit in the front paw, counting the small dewclaw one.
m | Metatarsal bone | metatarsal; metatarsals; metatarsus; hind paw long bone; metatarsal bones; hind foot bones | The hind paw normally has four full-length ones.
m | Phalanx | phalanges; toe bone; digit; toe bones; digital bone; toe; finger bone; toes; digits; digital bones | Each main toe has three, and the dewclaw has two.
m | Calcaneus | heel bone; calcaneum; fibular tarsal bone; calcaneal bone; os calcis; calcaneous; heel | The heel bone is the lever for the Achilles tendon.
m | Talus | tibial tarsal bone; astragalus; talar bone; ankle bone; talus bone; anklebone | Its pulley-shaped ridges let the hock hinge smoothly.
m | Carpal bone | carpus; wrist bone; carpals; carpal bones; wrist bones; wrist | Seven small bones make up the dog's wrist.
m | Tarsal bone | tarsus; hock; tarsals; tarsal bones; hock bones | Seven small bones stack up in the hock.
m | Ilium | iliac bone; iliac; ilial bone | The long front part of the pelvis, often used for marrow samples.
z | Ischium | ischial bone; ischiatic bone; seat bone | The rear part of the pelvis is the bone a dog sits on.
z | Pubis | pubic bone; os pubis; pubic | It forms the front of the pelvic floor.
z | Acetabular bone | os acetabuli; acetabulum; acetabular; hip socket; os acetabulum; acetabular bone of puppies; cotyloid bone | A tiny fourth piece in a puppy's hip socket fuses by about three months.
z | Accessory carpal bone | accessory carpal; pisiform; pisiform bone; accessory; os carpi accessorium | It juts out behind the wrist, and racing Greyhounds may chip it.
z | Radial carpal bone | radial carpal; scaphoid; radiocarpal bone; intermedioradial carpal bone; intermedioradial; scapholunate; scapholunar bone; scaphoid bone; os carpi radiale; intermedioradial bone; lunate; os carpi intermedioradiale; fused radial intermediate; fused radial and intermediate carpal bone; central carpal bone; radial intermediate carpal bone | The largest wrist bone in dogs is three bones joined into one.
z | Ulnar carpal bone | ulnar carpal; triquetrum; cuneiform of the carpus; triquetral bone; triquetral; os carpi ulnare | It lies below the ulna on the outer side of the wrist.
z | First carpal bone | carpal bone 1; trapezium; C1 carpal; first carpal; carpal I; os carpale 1; first distal carpal bone | The smallest in its row, just above the dewclaw.
z | Second carpal bone | carpal bone 2; trapezoid; second carpal; carpal II; os carpale 2; trapezoid bone | A small wedge that rests on the second metacarpal.
z | Third carpal bone | carpal bone 3; capitate; third carpal; carpal III; os carpale 3; capitate bone; os magnum | Better known to horse vets, yet dogs have one as well.
z | Fourth carpal bone | carpal bone 4; hamate; fourth carpal; carpal IV; os carpale 4; hamate bone; unciform | The biggest of the lower wrist row meets two metacarpals.
z | Central tarsal bone | navicular; navicular bone; central tarsal; os tarsi centrale; tarsal navicular bone; tarsal navicular; scaphoid of the hock; CTB | The famous Greyhound break, usually in the right hock.
z | First tarsal bone | tarsal bone 1; medial cuneiform; first tarsal; tarsal I; os tarsale 1; medial cuneiform bone; T1 tarsal; tarsal bone I | A little bone on the inner hock that may join the first metatarsal.
z | Second tarsal bone | tarsal bone 2; intermediate cuneiform; second tarsal; tarsal II; os tarsale 2; middle cuneiform; intermediate cuneiform bone; tarsal bone II | The smallest wedge of the lower hock row.
z | Third tarsal bone | tarsal bone 3; lateral cuneiform; third tarsal; tarsal III; os tarsale 3; lateral cuneiform bone; tarsal bone III | It can crack when a sprinting dog breaks the central tarsal bone.
z | Fourth tarsal bone | tarsal bone 4; cuboid; fourth tarsal; tarsal IV; os tarsale 4; cuboid bone; tarsal bone IV; T4 | Tall enough to span two rows on the outer hock.
z | Proximal phalanx | first phalanx; P1; long pastern bone; proximal phalanges; phalanx 1; pastern; pastern bone; P1 of digit 1; P1 of the first digit; proximal phalanx of digit 1; proximal phalanx of the first digit; P1 of digit 2; P1 of the second digit; proximal phalanx of digit 2; proximal phalanx of the second digit; P1 of digit 3; P1 of the third digit; proximal phalanx of digit 3; proximal phalanx of the third digit; P1 of digit 4; P1 of the fourth digit; proximal phalanx of digit 4; proximal phalanx of the fourth digit; P1 of digit 5; P1 of the fifth digit; proximal phalanx of digit 5; proximal phalanx of the fifth digit | The longest of the three toe bones.
z | Middle phalanx | second phalanx; P2; middle phalanges; intermediate phalanx; short pastern bone; phalanx 2; P2 of digit 2; P2 of the second digit; middle phalanx of digit 2; middle phalanx of the second digit; P2 of digit 3; P2 of the third digit; middle phalanx of digit 3; middle phalanx of the third digit; P2 of digit 4; P2 of the fourth digit; middle phalanx of digit 4; middle phalanx of the fourth digit; P2 of digit 5; P2 of the fifth digit; middle phalanx of digit 5; middle phalanx of the fifth digit | The dewclaws go without this one.
z | Distal phalanx | third phalanx; P3; ungual process; coffin bone; toe tip bone; ungual bone; distal phalanges; nail bone; pedal bone; ungual crest; last toe bone; phalanx 3; unguicular process; terminal phalanx; end toe bone; P3 of digit 1; P3 of the first digit; distal phalanx of digit 1; distal phalanx of the first digit; P3 of digit 2; P3 of the second digit; distal phalanx of digit 2; distal phalanx of the second digit; P3 of digit 3; P3 of the third digit; distal phalanx of digit 3; distal phalanx of the third digit; P3 of digit 4; P3 of the fourth digit; distal phalanx of digit 4; distal phalanx of the fourth digit; P3 of digit 5; P3 of the fifth digit; distal phalanx of digit 5; distal phalanx of the fifth digit | The claw grows over its beak-shaped tip.
z | Sesamoid bone | sesamoid; sesamoids; sesamoid bones; paw sesamoid | Small bones inside tendons ease the pull around a joint.
z | Palmar sesamoid bone | plantar sesamoid; proximal sesamoid; palmar sesamoid; proximal sesamoid bone; plantar sesamoid bone; paired sesamoid; sesamoid 2 and 7; palmar sesamoids; proximal sesamoids; metacarpophalangeal sesamoid; sesamoid bones 2 and 7; volar sesamoid; metatarsophalangeal sesamoid | Rottweilers are known for trouble in numbers two and seven.
z | Dewclaw bone | dewclaw; dew claw; first digit; digit 1; pollex; hallux; thumb bone; dewclaw bones; digit I; first toe; thumb; big toe; rear dewclaw | The dog's thumb, and some breeds have double ones behind.
z | First metacarpal bone | metacarpal 1; metacarpal I; first metacarpal; MC1; mc I; dewclaw metacarpal | The short one that carries the front dewclaw.
z | Second metacarpal bone | metacarpal 2; metacarpal II; second metacarpal; MC2; mc II | The inner full-length bone of the front paw.
z | Third metacarpal bone | metacarpal 3; metacarpal III; third metacarpal; MC3; mc III | A central front paw bone that shares the largest load.
z | Fourth metacarpal bone | metacarpal 4; metacarpal IV; fourth metacarpal; MC4; mc IV | It pairs with the third as a middle support.
z | Fifth metacarpal bone | metacarpal 5; metacarpal V; fifth metacarpal; MC5; mc V | The outer front paw bone, cracked by some Greyhounds on turns.
z | Second metatarsal bone | metatarsal 2; metatarsal II; second metatarsal; MT2; mt II | The inner full-length bone of the hind paw.
z | Third metatarsal bone | metatarsal 3; metatarsal III; third metatarsal; MT3; mt III | One of the two long middle bones of the hind paw.
z | Fourth metatarsal bone | metatarsal 4; metatarsal IV; fourth metatarsal; MT4; mt IV | Often slightly the longest in the hind paw.
z | Fifth metatarsal bone | metatarsal 5; metatarsal V; fifth metatarsal; MT5; mt V | The outer hind paw bone, with a bump where a tendon attaches.
z | Forearm bones | antebrachium; forearm; radius and ulna; antebrachial bones; forearm bone | The radius and ulna share the work, with the radius carrying more weight.
z | Lower hind leg bones | crus; tibia and fibula; crural bones; gaskin bones; lower leg bones | The strong tibia and slender fibula run from knee to hock.
z | Paw bones | manus; pes; forepaw bones; hind paw bones; foot bones; paw bone; front paw bones; bones of the paw | The paws hold most of the dog's limb bones, including many tiny ones.
z | Numbered toe | digit 2; digit 3; digit 4; digit 5; second digit; third digit; fourth digit; fifth digit; digit II; digit III; digit IV; digit V; second toe; third toe; fourth toe; fifth toe; middle toe | Toes are counted from the inside, so three and four are the long middle pair.
z | Cuneiform bone | cuneiforms; cuneiform tarsal bones | In human terms, the first three tarsal bones are the cuneiforms.
o | First metatarsal bone | metatarsal 1; metatarsal I; first metatarsal; MT1; mt I | Many dogs have only a scrap of it, unless a hind dewclaw is present.
o | Clavicle | collarbone; collar bone; clavicular bone; rudimentary clavicle; clavicular remnant | Dogs keep just a sliver, mostly cartilage, within a shoulder muscle.
o | Dorsal sesamoid bone | dorsal sesamoid; dorsal sesamoids; extensor sesamoid; dorsal metacarpophalangeal sesamoid; dorsal digital sesamoid | One tiny bead sits on top of each main knuckle.
o | Distal sesamoid | distal sesamoid bone; distal interphalangeal sesamoid; distal palmar sesamoid; distal digital sesamoid; sesamoid cartilage of the claw | In dogs this toe-tip sesamoid is generally cartilage, not bone.
o | Supinator sesamoid | sesamoid of the supinator muscle; supinator muscle sesamoid; radial sesamoid; elbow sesamoid; sesamoid of the supinator; sesamoid of the lateral collateral ligament; supinator sesamoid bone | Seen beside the radial head in some dogs and mistaken for a chip.
o | Abductor sesamoid | sesamoid of the abductor pollicis longus; sesamoid bone of the abductor digiti primi longus; abductor pollicis longus sesamoid; carpal sesamoid; medial carpal sesamoid; first digit abductor sesamoid; palmaromedial sesamoid; sesamoid of the carpus | A small bead on the inner wrist, inside a tendon that moves the dewclaw.
o | Tarsometatarsal sesamoid | Tarsal sesamoid; intratarsal sesamoid; lateral plantar tarsometatarsal sesamoid; plantar tarsal sesamoid; plantar tarsometatarsal sesamoid; intra-articular tarsometatarsal sesamoid; dorsal tarsometatarsal sesamoid | A Greyhound study found one on the outer hock in half of the legs.
q | Popliteal sesamoid | popliteal sesamoid bone; sesamoid of the popliteal muscle; popliteus sesamoid; cyamella; sesamoid of the popliteus; sesamoid bone of the popliteus muscle; third fabella; popliteal fabella; popliteal tendon sesamoid | A pea of bone behind the knee, also called the cyamella. If it sits too low on a bent-knee x-ray, a torn cruciate ligament is likely.
x | Greater trochanter | anconeal process; ununited anconeal process; coronoid process; medial coronoid process; olecranon; femoral head; trochanter; trochlea; femoral condyle; tibial tuberosity; tibial crest; malleolus; medial malleolus; lateral malleolus; greater tubercle; acromion; glenoid; humeral condyle; humeral head; styloid process; tibial plateau; deltoid tuberosity; scapular spine; growth plate; ischial tuberosity; ischiatic tuberosity; tuber ischiadicum; pin bone; tuber calcanei; point of the hock; wing of the ilium; iliac wing; ilial wing; point of the elbow; iliac crest; lesser trochanter; femoral neck | That is a part of a larger bone, not a bone of its own.
x | Rib | sternum; vertebra; skull; mandible; spine; tail; sacrum; ribs; coccyx; maxilla; atlas; axis; vertebrae; lumbar vertebra; tail bone; cervical vertebra; jaw; hyoid; xiphoid; caudal vertebra; tailbone; breastbone; manubrium; thoracic vertebra; hyoid bone; cheekbone; zygomatic; zygomatic arch; stapes; jawbone; backbone | That is in the head, trunk or tail, not a limb.
x | Os penis | baculum; penis bone; penile bone; os clitoridis; baubellum | Dogs do have this bone, but it is not part of a leg.
x | Splint bone | small metacarpal; small metatarsal; dewclaw pad; rostral bone; pygostyle; lateral splint bone; medial splint bone; tibiotarsus; tarsometatarsus; keel; coracoid; furcula; carpometacarpus; wishbone; os cordis; cannon bone | That belongs to horses, birds or other animals.
x | Cruciate ligament | achilles tendon; meniscus; quadriceps; biceps; elbow; knee; shoulder; stifle; cartilage; triceps; patellar ligament; calcanean tendon; shoulder joint; paw pad; ACL; claw; foot pad; tendon; ligament; gastrocnemius; elbow joint | That is a joint or soft tissue, not a bone.
`),
  prompt("foodborne-illness-cause", "A germ, parasite or toxin people can get from food", "Bacteria, viruses, parasites, molds, prions and natural or chemical toxins spread by eating or drinking. Germ names and illness names both count.", `
h | Salmonella | salmonellosis; salmonella enterica; salmonella poisoning; salmonella typhimurium; salmonella enteritidis; nontyphoidal salmonella; salmonella infection; salmonella heidelberg | Eggs, chicken and pet turtles made this name famous.
h | E. coli | escherichia coli; E coli O157:H7; O157:H7; STEC; shiga toxin-producing E coli; ecoli; EHEC; O157; verotoxigenic E coli; enterohemorrhagic E coli; ETEC; shiga toxin; E coli infection; hemolytic uremic syndrome; VTEC | Undercooked burgers and leafy greens keep it in the headlines.
h | Listeria | listeriosis; listeria monocytogenes; listeria infection | The deli meat and soft cheese warning given to pregnant women.
h | Norovirus | norwalk virus; stomach flu; norwalk; noro; winter vomiting bug; cruise ship virus; viral gastroenteritis; winter vomiting disease; norwalk-like virus; stomach bug | The top cause of foodborne illness in the United States.
p | Botulism | clostridium botulinum; botulinum toxin; botulinum; botulin; infant botulism; C botulinum; foodborne botulism; botox; honey infant botulism; honey botulism | Home canning and honey for babies make this rare toxin the clever pick.
m | Campylobacter | campylobacter jejuni; campylobacteriosis; campylobacter coli; campy; C jejuni; campylobacter infection | A leading bacterial cause, mostly from chicken and raw milk.
m | Trichinella | trichinosis; trichinellosis; trichinella spiralis; pork worm; trichina; trichina worm; undercooked pork worm | Once blamed on pork, now more often on bear and other game.
m | Toxoplasma | toxoplasmosis; toxoplasma gondii; T gondii; toxo | People may catch it from undercooked meat as well as cat litter.
m | Hepatitis A | hepatitis A virus; HAV; hep A; infectious hepatitis | Frozen berries, shellfish and infected food workers have spread it.
m | Staphylococcus aureus | staph; staph food poisoning; staphylococcal enterotoxin; staph toxin; staphylococcus; staph aureus; staphylococcal food poisoning; staph enterotoxin; staphylococcal intoxication | Its heat-proof toxin causes sudden vomiting after a picnic.
m | Clostridium perfringens | C perfringens; perfringens; cafeteria germ; clostridium; clostridium welchii; perfringens food poisoning; clostridial food poisoning | Large pots of meat and gravy that cool slowly suit it well.
m | Bacillus cereus | fried rice syndrome; B cereus; reheated rice syndrome; cereulide; bacillus; emetic toxin | Leftover rice earned it the name fried rice syndrome.
m | Pork tapeworm | taenia solium; cysticercosis; neurocysticercosis; T solium | Eating cysts gives you a worm, and eating eggs can put cysts in the brain.
m | Vibrio | vibrio parahaemolyticus; vibrio vulnificus; vibriosis; oyster bacteria; vibrio infection; V vulnificus | Raw oysters in warm months are the classic source.
m | Cholera | vibrio cholerae; V cholerae; cholera toxin | Contaminated water is best known, but seafood carries it too.
m | Cryptosporidium | cryptosporidiosis; crypto; cryptosporidium parvum; C parvum; cryptosporidium hominis | Unpasteurized cider and calf-contaminated water have caused outbreaks.
m | Giardia | giardiasis; giardia lamblia; beaver fever; giardia duodenalis; giardia intestinalis | Better known from streams, though food can carry the cysts.
m | Shigella | shigellosis; bacillary dysentery; dysentery; shigella sonnei; shigella dysenteriae; shigella flexneri | Just a few germs from unwashed hands can start dysentery.
m | Brucella | brucellosis; undulant fever; malta fever; brucella melitensis; brucella abortus; mediterranean fever; brucella suis; bang's disease | Raw milk and fresh soft cheese pass on this up-and-down fever.
m | Mad cow disease | variant creutzfeldt-jakob disease; vCJD; BSE; prion; bovine spongiform encephalopathy; prions; mad cow; creutzfeldt-jakob disease; CJD; prion disease | Cooking does not destroy the prions in infected beef.
m | Ciguatera | ciguatera poisoning; ciguatoxin; ciguatera fish poisoning; ciguatera toxin; reef fish poisoning; gambierdiscus; CFP | A reef fish toxin that can make cold things feel hot.
m | Tetrodotoxin | pufferfish poisoning; fugu; puffer fish; fugu poisoning; TTX; pufferfish; pufferfish toxin; blowfish; puffer fish poisoning; blowfish poisoning | Licensed chefs in Japan cut around it when serving fugu.
m | Mushroom poisoning | death cap; amanita; amanita phalloides; poisonous mushrooms; amatoxin; toxic mushrooms; amanitin; destroying angel; mushroom toxin; mushrooms; wild mushrooms; alpha-amanitin; galerina; false morel; gyromitrin; muscarine; gyromitra | Foragers can mistake a death cap for an edible species.
m | Aflatoxin | aflatoxins; aspergillus flavus; moldy peanuts; aflatoxicosis; aspergillus; aflatoxin B1; aflatoxin M1 | A mold poison on peanuts and corn that can cause liver cancer.
m | Tapeworm | tapeworms; taeniasis; taenia; cestode | Pork, beef and fish each have their own kind.
m | Mold toxin | mycotoxin; mycotoxins; mold; mold poisoning; moldy food; moldy grain; fungal toxin | Molds on grain, nuts and fruit make dozens of different poisons.
z | Yersinia | yersiniosis; yersinia enterocolitica; Y enterocolitica; yersinia pseudotuberculosis; chitterlings germ | Raw pork intestines are a known source, and pain may mimic appendicitis.
z | Anisakis | anisakiasis; sushi worm; herring worm; anisakid; whale worm; cod worm; pseudoterranova; fish worm; herringworm disease; anisakidosis; sashimi worm; seal worm; anisakis simplex; contracaecum | A sushi worm that belongs in whales and tries to burrow into us.
z | Cyclospora | cyclosporiasis; cyclospora cayetanensis | Summer outbreaks often trace back to cilantro, berries or salad mix.
z | Tuberculosis | mycobacterium bovis; bovine tuberculosis; TB; bovine TB; mycobacterium; M bovis; mycobacterium tuberculosis | Milk pasteurization was a victory over this one.
z | Q fever | coxiella burnetii; coxiella; coxiellosis | Usually breathed in, but raw milk is a possible route.
z | Hepatitis E | hepatitis E virus; HEV; hep E | Undercooked pork liver and wild boar are sources in Europe and Japan.
z | Rotavirus | rotaviral gastroenteritis; rotavirus infection; group A rotavirus | It spreads mainly among infants, with food as an occasional carrier.
z | Typhoid fever | typhoid; salmonella typhi; enteric fever; typhoid mary | The cook called Typhoid Mary gave it to dozens of diners.
z | Scombroid poisoning | scombroid; histamine poisoning; histamine; scombrotoxin; histamine fish poisoning; scombroid fish poisoning; scombrotoxic fish poisoning; tuna poisoning; histamine toxicity; mahi mahi poisoning; scombrotoxicosis | Warm tuna builds up histamine, so it can look like a fish allergy.
z | Paralytic shellfish poisoning | saxitoxin; red tide; PSP; red tide toxin; paralytic shellfish toxin; alexandrium; gonyautoxin; paralytic shellfish | Red tide algae load clams and mussels with a nerve poison.
z | Beef tapeworm | taenia saginata; T saginata; taenia asiatica; asian tapeworm | Rare steak can carry a worm that grows many feet long.
z | Fish tapeworm | diphyllobothrium; diphyllobothrium latum; broad tapeworm; diphyllobothriasis; dibothriocephalus; dibothriocephalus latus; broad fish tapeworm; salmon tapeworm; dibothriocephalus nihonkaiensis; adenocephalus | It steals vitamin B12 from lovers of raw freshwater fish.
z | Roundworm | ascaris; ascaris lumbricoides; ascariasis; ascaris suum; roundworms | The human kind, Ascaris, spreads as eggs on unwashed vegetables.
z | Entamoeba histolytica | amebiasis; amoebic dysentery; amoebiasis; entamoeba; ameba; amebic dysentery; amoeba; entameba | It can travel from the bowel to form a liver abscess.
z | Liver fluke | clonorchis; opisthorchis; chinese liver fluke; clonorchis sinensis; opisthorchis viverrini; opisthorchiasis; clonorchiasis; opisthorchis felineus | Raw freshwater fish brings a worm linked to bile duct cancer.
z | Solanine | green potatoes; green potato; potato poisoning; glycoalkaloids; solanine poisoning; chaconine; sprouted potatoes; tomatine; glycoalkaloid; potato sprouts | Green, sprouting potatoes make this bitter defense chemical.
z | Ergot | ergotism; claviceps purpurea; st anthony's fire; ergot alkaloids; claviceps; rye fungus; ergotamine; ergot poisoning; saint anthonys fire | Moldy rye caused burning limbs and visions in the Middle Ages.
z | Kidney bean lectin | phytohemagglutinin; raw kidney beans; lectin; red kidney bean poisoning; kidney beans; undercooked kidney beans; lectins; red kidney beans; phytohaemagglutinin; raw beans; lectin poisoning | A handful of undercooked red beans may cause hours of vomiting.
z | Cyanide | cassava; bitter almonds; cassava poisoning; apricot kernels; cyanogenic glycosides; amygdalin; konzo; apricot pits; bitter cassava; linamarin; cyanide poisoning; cyanogenic glycoside; apple seeds | Badly prepared cassava and bitter apricot kernels release it.
z | Streptococcus | strep; group A streptococcus; streptococcus pyogenes; streptococcus suis; strep throat; strep suis; group B streptococcus; streptococcus zooepidemicus; streptococcal infection; scarlet fever; streptococcus agalactiae; strep zoo | Raw pork dishes in Asia pass on one species that can cause deafness.
z | Mercury | methylmercury; minamata disease; mercury poisoning; methyl mercury; mercury in fish; swordfish mercury | Big predatory fish collect the most of it.
z | Lead | lead poisoning; lead contamination; lead chromate; lead-tainted applesauce | Lead-tainted cinnamon applesauce poisoned US toddlers in 2023.
z | Cronobacter | cronobacter sakazakii; enterobacter sakazakii; infant formula bacteria; cronobacter infection | A drought-hardy germ of powdered infant formula.
z | Anthrax | bacillus anthracis; gastrointestinal anthrax; intestinal anthrax | People can catch the gut form from meat of an animal that died of it.
z | Domoic acid | amnesic shellfish poisoning; ASP; pseudo-nitzschia; domoic acid poisoning; amnesic shellfish toxin; amnesic shellfish | Contaminated mussels in Canada left some 1987 diners with lost memories.
z | Avian influenza | bird flu; H5N1; influenza; avian flu; highly pathogenic avian influenza; HPAI; influenza A | Raw milk from infected cows raised fresh worries in 2024.
z | Milk sickness | tremetol; white snakeroot; tremetone; tremetol poisoning; snakeroot poisoning; ageratina altissima; snakeroot; trembles | Milk from cows that ate snakeroot is said to have killed Lincoln's mother.
z | Pesticide | organophosphate; insecticide; pesticides; pesticide residue; aldicarb; rat poison; carbamate; pesticide poisoning; organophosphates; insecticides; DDT; methomyl | Mislabeled or misused farm chemicals have poisoned whole meals.
z | Arsenic | inorganic arsenic; arsenic poisoning; arsenic in rice; arsenic in drinking water; hijiki arsenic | Rice takes it up from flooded soil and wells can hold it.
z | Tick-borne encephalitis | TBE; tick-borne encephalitis virus; TBEV; biphasic milk fever; tickborne encephalitis; milk-borne encephalitis | Raw goat milk can carry this tick virus in Europe.
z | Astrovirus | human astrovirus | A small star-shaped virus that mostly gives young children diarrhea.
z | Lung fluke | paragonimus; paragonimiasis; paragonimus westermani; crab lung fluke; paragonimus kellicotti; lung flukes | Raw crab or crayfish can lead to a cough that mimics tuberculosis.
z | Whipworm | trichuris; trichuriasis; trichuris trichiura; whipworms | Eggs from soil may ride on poorly washed vegetables.
z | Sapovirus | calicivirus; sapporo virus | A cousin of norovirus that hits children hardest.
z | Paratyphoid fever | paratyphoid; salmonella paratyphi | A milder relative of typhoid from another human-adapted Salmonella.
z | Toxocara | toxocariasis; toxocara canis; toxocara cati; visceral larva migrans; dog roundworm; cat roundworm | Undercooked liver or gritty salad can bring the dog and cat roundworm to people.
z | Fluke | flukes; trematode; trematodes; flatworm | Liver, lung and intestinal kinds arrive with raw fish, crab or water plants.
z | Heavy metal | heavy metals; heavy metal poisoning; metal poisoning | Lead, mercury, cadmium and arsenic all find their way into food.
z | Shellfish poisoning | shellfish toxin; toxic algae; algal toxin; marine biotoxin | At least four different toxin illnesses come from filter-feeding shellfish.
z | Ricin | castor beans; castor bean; ricinus communis; ricin poisoning; abrin; rosary pea | Chewed castor beans release one of the strongest plant poisons.
o | Rat lungworm | angiostrongylus cantonensis; angiostrongyliasis; angiostrongylus; eosinophilic meningitis; slug parasite; snail parasite; rat lungworm disease | A tiny slug in the salad can deliver a brain-invading worm.
o | Gnathostoma | gnathostomiasis; gnathostoma spinigerum; larva migrans profundus | Raw freshwater fish dishes such as ceviche may hide its wandering larvae.
o | Sarcocystis | sarcocystosis; sarcocystis hominis; sarcocystis suihominis; sarcosporidiosis; sarcocystis nesbitti | Rice-grain cysts in raw beef or pork may cause a brief upset.
o | Hydatid disease | echinococcus; echinococcosis; hydatid cyst; echinococcus granulosus; echinococcus multilocularis; hydatidosis; alveolar echinococcosis; fox tapeworm | Dog or fox tapeworm eggs can arrive on food or unwashed hands.
o | Trypanosoma cruzi | chagas disease; chagas; american trypanosomiasis; kissing bug disease; T cruzi; acai chagas | Juice pressed with kissing bugs in it has caused outbreaks in Brazil.
o | Intestinal fluke | fasciolopsis buski; heterophyes; metagonimus; heterophyes heterophyes; fasciolopsis; haplorchis; echinostoma; intestinal flukes; fasciolopsiasis; metagonimus yokogawai; nanophyetus; nanophyetus salmincola; heterophyiasis; echinostomiasis; metagonimiasis; alaria | Water chestnuts and raw fish bring these small worms to the table.
o | Capillaria philippinensis | capillaria; capillariasis; intestinal capillariasis; capillaria hepatica | Small raw fish pass on this wasting worm in Asia.
o | Sparganosis | spirometra; sparganum; spirometra erinaceieuropaei; frog tapeworm; spargana | Raw frog or snake meat can bring a tapeworm larva that roams the body.
o | Dwarf tapeworm | hymenolepis nana; hymenolepis; hymenolepiasis; rodentolepis; hymenolepis diminuta; rodentolepis nana; rat tapeworm | Swallowed grain beetles can be the hidden source.
o | Cystoisospora | cystoisospora belli; isospora; isospora belli; cystoisosporiasis; isosporiasis; coccidiosis; coccidia | A human coccidian of warm places, close kin to the ones in puppies.
o | Balantidium | balantidiasis; balantidium coli; balantioides coli; neobalantidium | A large hairy protozoan that people can pick up from pigs.
o | Microsporidia | microsporidiosis; enterocytozoon bieneusi; encephalitozoon; encephalitozoon cuniculi; encephalitozoon intestinalis; enterocytozoon; microsporidium | Spores on fresh produce matter most to people with weak immunity.
o | Kudoa | kudoa septempunctata; kudoa food poisoning; olive flounder parasite; kudoa parasite; myxozoa | A star-shaped parasite in raw flounder causes brief illness in Japan.
o | Pentastomiasis | tongue worm; armillifer; pentastomid; linguatula; halzoun; linguatula serrata; tongue worms; marrara syndrome; armillifer armillatus | Eating undercooked snake or raw goat liver can bring this odd parasite.
o | Eustrongylides | eustrongylidosis; eustrongyloides | Swallowing live bait minnows has given anglers this red worm.
o | Hookworm | ancylostoma duodenale; ancylostoma; necator; oesophagostomum; ancylostoma ceylanicum; hookworms; necator americanus | Mostly it enters through skin, but one species can also be swallowed.
o | Aeromonas | aeromonas hydrophila; aeromonas caviae; aeromonas infection; aeromonas sobria | A water bacterium found on fish and produce.
o | Plesiomonas | plesiomonas shigelloides; plesiomonas infection | Raw oysters and warm water are the usual link.
o | Arcobacter | arcobacter butzleri; aliarcobacter; aliarcobacter butzleri | Campylobacter's lesser-known cousin turns up on poultry.
o | Clostridioides difficile | C diff; clostridium difficile; C difficile; cdiff; c diff infection | Spores occur in some meats, and spread by food is suspected but not proven.
o | Tularemia | francisella tularensis; rabbit fever; francisella; tularaemia; oropharyngeal tularemia | Undercooked rabbit or tainted water can bring a badly sore throat.
o | Diphtheria | corynebacterium ulcerans; corynebacterium diphtheriae; corynebacterium; diphtheria toxin | Raw milk used to spread it, and a related germ of cattle still can.
o | Streptobacillus | haverhill fever; rat bite fever; streptobacillus moniliformis; rat-bite fever | Milk tainted by rats sickened Haverhill, Massachusetts, in 1926.
o | Bongkrekic acid | burkholderia gladioli; tempeh bongkrek; burkholderia cocovenenans; tempe bongkrek; pseudomonas cocovenenans; bongkrekic acid poisoning; fermented corn poisoning; burkholderia; coconut tempeh poisoning | Badly fermented coconut or corn can hold this deadly bacterial poison.
o | Leptospirosis | leptospira; lepto; weils disease; leptospira interrogans | Food or water fouled by rat urine is an occasional route.
o | Nipah virus | nipah; henipavirus; nipah encephalitis; date palm sap virus | Bats contaminate raw date palm sap that people then drink in Bangladesh.
o | Lassa fever | lassa virus; lassa | Rodent droppings on stored food can start it in West Africa.
o | Rift Valley fever | RVF; rift valley fever virus | Raw milk or blood from sick livestock is a suspected route.
o | Middle East respiratory syndrome | MERS; MERS-CoV; MERS coronavirus | Drinking raw camel milk is discouraged because of it.
o | Diarrhetic shellfish poisoning | okadaic acid; DSP; dinophysis toxin; dinophysistoxin; dinophysis; pectenotoxin; yessotoxin; diarrhetic shellfish; DSP toxin | A mussel toxin that sends people running to the bathroom.
o | Neurotoxic shellfish poisoning | brevetoxin; NSP; karenia brevis; florida red tide; brevetoxins; neurotoxic shellfish | Florida's red tide gives shellfish a tingling poison.
o | Blue-green algae toxin | Microcystin; blue-green algae; cyanobacteria; cyanotoxin; harmful algal bloom; blue green algae; cyanotoxins; microcystins; microcystis | Pond scum toxins can enter drinking water and fish.
o | Palytoxin | clupeotoxism; palytoxin poisoning; parrotfish poisoning; clupeotoxin; ostreocin; sardine poisoning | Rare, severe poisonings follow certain tropical crabs and fish.
o | Haff disease | haff; buffalo fish poisoning; crayfish rhabdomyolysis; haff disease toxin | An unknown fish or crayfish toxin breaks down muscle within a day.
o | Escolar oil | gempylotoxin; escolar; oilfish; wax esters; keriorrhea; butterfish; gempylid fish poisoning; white tuna | People cannot digest its waxy oil, which leaks out as orange diarrhea.
o | Deoxynivalenol | vomitoxin; DON | The name vomitoxin tells what this wheat mold poison does.
o | Ochratoxin | ochratoxin A; ochratoxins; balkan nephropathy; penicillium; OTA; balkan endemic nephropathy | A kidney-harming mold product found in grain, coffee and wine.
o | Patulin | patulin toxin; apple mold toxin; penicillium expansum; moldy apple toxin | Rotten spots on apples can carry it into juice.
o | Moldy sugarcane poisoning | 3-nitropropionic acid; nitropropionic acid; arthrinium; moldy sugarcane; 3-NPA | Stored cane has caused lasting brain damage in Chinese children.
o | Pyrrolizidine alkaloids | comfrey; crotalaria; ragwort; pyrrolizidine alkaloid; veno-occlusive disease; ragwort honey; pyrrolizidine; comfrey tea | Weed seeds in flour or herbal teas can scar the liver.
o | Ackee poisoning | hypoglycin A; ackee; jamaican vomiting sickness; hypoglycin; lychee poisoning; unripe ackee; lychee; litchi; MCPG; unripe lychee | Unripe fruit from Jamaica's national dish can drop blood sugar.
o | Lathyrism | grass pea; ODAP; lathyrus sativus; neurolathyrism; lathyrus; BOAA; khesari dal; grass pea toxin | Living on grass peas through a famine can leave legs paralyzed.
o | Favism | fava beans; vicine; broad beans; fava bean; convicine; G6PD deficiency beans; divicine; fava bean anemia | Broad beans break down red cells in people with an inherited enzyme gap.
o | Goitrogens | raw cabbage goiter; goitrin; thiocyanate; raw cabbage | Raw cassava, cabbage and turnips can interfere with iodine use.
o | Pine mouth | pine nut syndrome; pine nuts; pine nut mouth | A few pine nuts can make everything taste metallic for days.
o | Myristicin | nutmeg; nutmeg poisoning | Spoonfuls of nutmeg cause a very unpleasant day-long trip.
o | Clenbuterol residue | clenbuterol; clenbuterol poisoning; clenbuterol in meat | Liver from illegally treated cattle has given diners racing hearts.
o | Nitrite | sodium nitrite; nitrates; nitrite poisoning; nitrate; methemoglobinemia; nitrates in vegetables; nitrosamines; nitrites; blue baby syndrome | Curing salt mistaken for table salt has poisoned families.
o | Dioxin | dioxins; TCDD | Contaminated animal feed has put it in eggs, pork and milk.
o | Copper or zinc poisoning | copper; zinc; copper poisoning; zinc poisoning; metallic food poisoning; copper leaching | Lemonade kept in the wrong metal pot can upset a crowd's stomachs.
o | Johne's bacterium | mycobacterium avium paratuberculosis; johne's disease; MAP; paratuberculosis; mycobacterium avium; johnes; crohn's link | It has been found in retail milk, though a link to human illness is unproven.
o | Vitamin A in polar bear liver | hypervitaminosis A; polar bear liver; vitamin A poisoning; vitamin A toxicity; seal liver; husky liver; vitamin A; dog liver | Arctic explorers learned that some livers carry too much vitamin A.
o | Adenovirus | enteric adenovirus; adenovirus 41 | Two of its many types prefer the gut to the throat.
o | Enterovirus | poliovirus; polio; coxsackievirus; echovirus | Milk carried polio in outbreaks before pasteurization and vaccines.
o | Pinworm | enterobius; enterobiasis; enterobius vermicularis | The CDC notes that its sticky eggs can end up on food and be swallowed.
o | Helicobacter | helicobacter pylori; h pylori; helicobacter pullorum | The ulcer germ has been found in food and water, a suspected route.
o | Oxalate | oxalic acid; rhubarb leaves; rhubarb | Rhubarb leaves were wrongly promoted as a wartime vegetable.
o | Hamburger thyrotoxicosis | thyrotoxicosis from ground beef; thyroid in ground beef; thyroid hormone in meat | Neck trimmings with thyroid gland once gave burger eaters racing hearts.
o | Star fruit poisoning | star fruit; starfruit; caramboxin; carambola | It is a nerve poison to people whose kidneys are failing.
o | Coprine | inky cap; inky cap mushroom; coprinus | This mushroom compound makes people ill if they also drink alcohol.
o | Cucurbitacin | toxic squash syndrome; bitter zucchini; toxic squash; bitter squash | A very bitter zucchini is a warning to stop eating.
o | Tropane alkaloids | jimsonweed; atropine; scopolamine; belladonna; datura; jimson weed; deadly nightshade | Weed seeds in grain or tea can cause a dry mouth and delirium.
o | Lupin alkaloids | lupini beans; lupin; lupin poisoning; lupine beans | Lupini beans must be soaked for days to rinse out their bitter poison.
o | Methanol | bootleg alcohol; wood alcohol; tainted liquor; moonshine | Bad homemade liquor can blind or kill whole groups of drinkers.
o | Melamine | melamine milk; melamine in formula | Added to fake protein, it harmed pets in 2007 and Chinese infants in 2008.
o | Sulfites | sulfite; sulfur dioxide | A preservative that can trigger asthma in sensitive people.
o | PCBs | PCB; polychlorinated biphenyls; yusho disease; polybrominated biphenyls; PBB | Leaking coolant in rice oil sickened many Japanese families in 1968.
o | Acrylamide | acrylamide in fries | It forms when starchy foods are fried or baked very hot.
o | PFAS | forever chemicals; PFOA; PFOS | These long-lasting chemicals build up through water, fish and packaging.
o | Toxic oil syndrome | toxic rapeseed oil; adulterated oil | Bad cooking oil sickened about 20,000 people in Spain in 1981.
o | Cadmium | itai-itai disease; cadmium poisoning; itai itai | Polluted rice fields in Japan caused brittle, painful bones.
o | Citrinin | yellow rice toxin | Red yeast rice supplements may contain this kidney toxin.
o | Alternaria toxin | alternaria; alternariol; tenuazonic acid; altertoxin | Black mold on tomatoes and grain makes this little-studied group.
o | Tremorgenic mycotoxin | penitrem A; tremorgenic mycotoxins; roquefortine | Moldy cheese and nuts can carry it, and dogs suffer more often.
o | Strongyloides | threadworm; strongyloidiasis; strongyloides stercoralis; strongyloides fuelleborni | Mainly a skin invader, yet unwashed greens are a possible route.
o | Blastocystis | blastocystis hominis; blasto | Often found in stool tests, but its role in illness is debated.
o | Dientamoeba | dientamoeba fragilis; dientamoebiasis | An often overlooked bowel protozoan of uncertain importance.
o | Bolivian hemorrhagic fever | machupo virus; machupo; arenavirus | Mouse urine on food is one route for this rare virus.
o | Crimean-Congo hemorrhagic fever | CCHF; crimean congo fever | Butchering fresh meat is the bigger risk than eating it cooked.
o | Fasciola | fasciola hepatica; fascioliasis; sheep liver fluke; watercress fluke; fasciola gigantica | Wild watercress from sheep pasture is the usual source.
o | Triorthocresyl phosphate | TOCP; ginger jake; jake leg | It paralyzed thousands who drank a doctored ginger extract during Prohibition.
o | Epidemic dropsy | argemone oil; mexican poppy; sanguinarine | Mustard oil tainted with prickly poppy seed swells the legs.
o | Trichostrongylus | trichostrongyliasis | A sheep and goat worm that people pick up from manure-tainted vegetables.
o | Giant kidney worm | dioctophyma; dioctophyma renale | Raw fish or frog can carry it, though human cases are very rare.
o | T-2 toxin | trichothecene; trichothecenes; T2 toxin; alimentary toxic aleukia; diacetoxyscirpenol; nivalenol | Overwintered moldy grain killed many people in the Soviet Union in the 1940s.
o | Fumonisin | fumonisins; fumonisin B1; fusarium | Corn mold makes this toxin, which also causes fatal brain disease in horses.
o | Zearalenone | zearalenol; F-2 toxin | It is a mold product in corn that acts like estrogen.
o | Azaspiracid | azaspiracid shellfish poisoning; AZP; azaspiracids | Irish mussels eaten in the Netherlands revealed this toxin in 1995.
o | Cylindrospermopsin | anatoxin; BMAA; saxitoxin-like cyanotoxin | Lesser-known products of blue-green algae can foul drinking water.
o | Angiostrongylus costaricensis | abdominal angiostrongyliasis | A Central American slug-borne worm that lodges in gut arteries.
o | Aichi virus | kobuvirus; parechovirus; aichivirus | First found after an oyster-linked outbreak in Japan.
o | Drug residue | veterinary drug residue; antibiotic residue; antibiotic residues; penicillin residue; residues; hormone residue | Withdrawal times exist to keep medicines out of meat and milk.
o | Ractopamine | beta-agonist; beta agonist residue; beta agonist | Some countries ban pork that contains this growth promoter.
o | Tin or antimony poisoning | tin; antimony; tin poisoning | Acidic juice in an unlined can or cheap enamel jug picks up the metal.
o | Cyclopiazonic acid | CPA | It often travels with aflatoxin on corn, peanuts and cheese.
o | Sterigmatocystin | aspergillus versicolor | A chemical forerunner of aflatoxin that forms on aging cheese rinds.
o | Hemlock | coniine; poison hemlock; water hemlock; cicutoxin; coturnism; quail poisoning | Foragers mistake it for wild parsnip or carrot, and quail can carry it.
o | Aconite | monkshood; aconitine; wolfsbane | Herbal soups with badly prepared roots have stopped hearts.
o | Bracken fern | ptaquiloside; bracken; fiddleheads | This cancer-linked fern toxin can pass into cow's milk.
o | Gossypol | cottonseed oil; cottonseed | Crude cottonseed oil was linked with infertility in Chinese villages.
o | Diethylene glycol | ethylene glycol; antifreeze | Sweet-tasting and toxic, it has been slipped into wine and syrups.
o | Tetramine | whelk poisoning; red whelk; neptunea | The spit glands of some sea snails give diners double vision.
o | Turtle poisoning | chelonitoxism; sea turtle meat; chelonitoxin | Sea turtle meat has killed whole groups of island diners.
o | Citreoviridin | yellow rice disease; penicillium citreonigrum | Yellowed moldy rice was tied to heart failure in old Japan.
o | Free-living ameba | acanthamoeba; naegleria; brain-eating ameba; balamuthia | Water is the usual source, though lists of foodborne parasites include them.
o | Gongylonema | gongylonemiasis; gullet worm | A thread-like worm crawls under the lips after an insect is swallowed.
o | Lancet fluke | dicrocoelium; dicrocoelium dendriticum; dicrocoeliasis | A person must swallow an infected ant to truly catch it.
o | Edwardsiella | edwardsiella tarda | A fish and reptile germ that now and then upsets human guts.
o | Citrobacter | klebsiella; proteus; enterobacter; providencia; enterobacteriaceae | Gut bacteria of this family are occasionally blamed for outbreaks.
o | Enterococcus | enterococci; fecal strep; enterococcus faecalis | Once suspected in cheese outbreaks, it is more a marker of poor hygiene.
o | Pseudomonas | pseudomonas aeruginosa; pseudomonas fluorescens | Better known for spoiling food, it can harm frail people through water.
o | Hantavirus | puumala virus; andes virus; sin nombre virus | Breathing rodent dust is the main route, with fouled food a lesser one.
q | Mad honey | grayanotoxin; rhododendron honey; mad honey disease; deli bal; grayanotoxin poisoning; honey intoxication; honey poisoning; andromedotoxin; toxic honey; mad honey poisoning; rhododendron poisoning; hallucinogenic honey; grayanotoxins; himalayan honey; rhododendron nectar | Bees working rhododendrons can make honey that slows the heart. Xenophon told of Greek soldiers laid low by it in 401 BC.
x | Rabies | ringworm; heartworm; lyme disease; malaria; west nile virus; HIV; common cold; tetanus; scabies; head lice; monkeypox; zika; hepatitis B; hepatitis C; dengue; herpes; lice; athletes foot; covid; measles; chickenpox; legionella; hepatitis D; AIDS; swine flu; ebola; mpox | That spreads by bites, skin contact, blood or air, not normally by food.
x | Lactose intolerance | celiac disease; food allergy; peanut allergy; gluten; choking; diabetes; peanuts; gout; gluten intolerance; lactose; irritable bowel syndrome; milk allergy; heartburn; shellfish allergy; egg allergy; obesity; acid reflux; crohn's disease; hangover; MSG; monosodium glutamate; chinese restaurant syndrome | That is a personal reaction or health condition, not a germ or a true food poison.
x | Chicken | eggs; raw milk; sushi; oysters; romaine lettuce; spinach; undercooked meat; raw oysters; raw eggs; pork; rice; cantaloupe; ground beef; raw chicken; deli meat; soft cheese; sprouts; cookie dough; ice cream; cheese; beef; fish; seafood; shellfish; milk; peanut butter; hamburger | That is a food that may carry a germ, not the germ or toxin.
x | Parvovirus | feline leukemia; kennel cough; foot and mouth disease; african swine fever; canine distemper; PRRS; blackleg; mastitis; bluetongue; FIV; classical swine fever; hog cholera | That affects animals and does not make people sick through food.
x | Bacteria | virus; parasite; toxin; germs; food poisoning; gastroenteritis; protozoa; protozoan; bug; bad food; spoiled food; worm; fungus; chemical; poison; worms; food borne illness; diarrhea; contamination | Too general, so name a particular germ or toxin.
`),
  prompt("waterfowl-species", "A species or domestic breed of duck, goose or swan", "Members of the waterfowl family Anatidae plus the magpie goose, living or extinct. Farm breeds, common names and scientific names all count.", `
h | Mallard | anas platyrhynchos; mallard duck; greenhead; common mallard; wild duck; mallards | The green-headed park duck, and ancestor of nearly all farm ducks.
h | Canada goose | canadian goose; branta canadensis; canada geese; honker; canadian geese; giant canada goose; branta | Golf courses know this honking grazer all too well.
h | Pekin duck | pekin; american pekin; white pekin; peking duck; german pekin; long island duck; aflac duck; jumbo pekin; pekins | The big white farm duck with an orange bill.
h | Mute swan | cygnus olor; cygnus; white swan; royal swan; polish swan | The orange-billed park swan of ballets and royal rivers.
h | Wood duck | aix sponsa; carolina duck; woodie; wood ducks; carolina wood duck; summer duck; woody | A brightly painted drake whose chicks leap from tree holes.
p | Mandarin duck | aix galericulata; mandarin; mandarins; aix; mandarin drake | One stray in Central Park made this ornate Asian duck a celebrity.
m | Snow goose | anser caerulescens; blue goose; chen caerulescens; snow geese; greater snow goose; lesser snow goose; snows; chen | White clouds of them have overgrazed the Arctic tundra.
m | Muscovy duck | cairina moschata; muscovy; barbary duck; cairina; domestic muscovy; muscovy ducks; scovy; moscovy; musky duck; muskovy; muskovy duck | Red warty face, quiet voice, and not descended from the mallard.
m | Trumpeter swan | cygnus buccinator; trumpeter | North America's heaviest native bird came back from near extinction.
m | Black swan | cygnus atratus; australian black swan | An Australian bird that became a byword for the unexpected.
m | Tundra swan | cygnus columbianus; whistling swan; bewick's swan; bewicks swan; cygnus bewickii; whistler swan | It migrates in long lines, and Europeans call their form Bewick's swan.
m | Northern pintail | anas acuta; pintail; pintail duck; sprig; common pintail; pintails | A slim long-necked duck that hunters call the sprig.
m | Northern shoveler | spatula clypeata; shoveler; spoonbill duck; anas clypeata; spoonbill; spoony; shoveller; common shoveler | Its spoon-shaped bill strains food from the surface.
m | Teal | green-winged teal; anas carolinensis; anas crecca; common teal; greenwing; eurasian teal; greenwing teal; teal duck; green winged teal | A pint-size dabbler whose name became a color.
m | Blue-winged teal | spatula discors; anas discors; bluewing; bluewing teal; blue winged teal | One of the first ducks to head south each fall.
m | Canvasback | aythya valisineria; canvasback duck; can; canvasbacks | The sloping forehead sets apart this once favorite restaurant duck.
m | Eider | common eider; somateria mollissima; eider duck; somateria; cuddy duck; st cuthberts duck; eiders | Its nest down fills the finest quilts.
m | Bufflehead | bucephala albeola; butterball duck; butterball; buffleheads; buffalo-head duck | A tiny diver that nests in old flicker holes.
m | Merganser | common merganser; mergus merganser; goosander; mergus; sawbill; mergansers; fish duck; sawbills | A saw-toothed bill helps it hold slippery fish.
m | Khaki Campbell | campbell duck; campbell; khaki campbell duck; white campbell; khaki campbells; dark campbell | It can outlay many hens and was bred by an English farmer's wife.
m | Indian Runner duck | runner duck; indian runner; runner ducks; runner; bowling pin duck; runners; penguin duck; fawn and white runner; chocolate runner; blue runner; trout runner; fawn runner; fawn and white; white runner; black runner; trout indian runner | It stands up like a bowling pin and runs rather than waddles.
m | Barnacle goose | branta leucopsis; barnacle geese; barnacle | People once believed that it hatched from barnacles.
m | Embden goose | emden goose; embden; emden; bremen goose; embden geese | The large white farm goose of storybooks.
m | Toulouse goose | toulouse; grey toulouse goose; dewlap toulouse; production toulouse; toulouse geese; giant dewlap toulouse | Its heavy gray body is tied to French foie gras.
m | Redhead | aythya americana; redhead duck; redheads | It often slips eggs into other ducks' nests.
m | Chinese goose | white chinese goose; brown chinese goose; chinese geese; chinese swan goose; white chinese; brown chinese; white china; brown china | A slender, knobbed goose loud enough to serve as a guard dog.
m | African goose | african geese; brown african goose; brown african; african | A heavy farm goose with a knob and a throat pouch, bred from an Asian bird.
z | Greylag goose | anser anser; graylag; greylag; graylag goose; wild goose; anser; domestic goose; western greylag goose; tame goose; farmyard goose | Ancestor of most farm geese, and the birds that followed Konrad Lorenz.
z | Swan goose | anser cygnoides | The wild Asian ancestor of the knobbed farm geese.
z | Egyptian goose | alopochen aegyptiaca; alopochen; egyptian geese; nile goose | Sacred in ancient Egypt and now a noisy settler in Europe and Florida.
z | Brant | brant goose; brent goose; branta bernicla; black brant; pacific brant; brent geese; dark-bellied brent goose; atlantic brant; light-bellied brent goose | A small sea goose that depends on eelgrass.
z | Hawaiian goose | nene; branta sandvicensis; nene goose; nēnē | Hawaii's state bird recovered from about 30 birds.
z | Bar-headed goose | anser indicus; bar headed goose; himalayan goose | It crosses the Himalayas on thin air.
z | Greater white-fronted goose | anser albifrons; white-fronted goose; specklebelly; speckle-belly goose; tule goose; specklebelly goose; specks; greenland white-fronted goose; white fronted | Hunters call it the specklebelly, for its barred belly.
z | Lesser white-fronted goose | anser erythropus | Conservationists used light aircraft to teach young ones a safer route.
z | Pink-footed goose | anser brachyrhynchus; pinkfoot; pink footed goose; pink-foot; pink footed | Most winter in Britain and Denmark, and pink legs give the name.
z | Bean goose | anser fabalis; taiga bean goose; tundra bean goose; anser serrirostris; middendorff's bean goose | Named for its taste for bean stubble in harvested fields.
z | Ross's goose | anser rossii; ross goose; chen rossii; rosss goose; ross' goose | A mallard-sized version of the snow goose.
z | Emperor goose | anser canagicus; chen canagica; beach goose; painted goose | An Alaskan beach goose with scalloped silver feathers.
z | Cackling goose | branta hutchinsii; cackler; richardson's goose; aleutian goose; aleutian cackling goose | Split from the Canada goose in 2004 because it is so small.
z | Red-breasted goose | branta ruficollis; red breasted goose | Its chestnut and white pattern looks painted by hand.
z | Whooper swan | cygnus cygnus; whooper; common swan | Finland's national bird has a trumpet voice and yellow bill.
z | Black-necked swan | cygnus melancoryphus; black necked swan | South American parents carry their cygnets on their backs.
z | Coscoroba swan | coscoroba coscoroba; coscoroba | The smallest swan may not be a true swan at all.
z | American wigeon | mareca americana; baldpate; wigeon; anas americana; widgeon; american widgeon; wigeons | Its white crown gave it the name baldpate.
z | Eurasian wigeon | mareca penelope; european wigeon; anas penelope; eurasian widgeon | The whistling grazer of European marshes.
z | Gadwall | mareca strepera; gray duck; anas strepera; gadwalls; gadwall duck; mareca | A plain gray duck known for stealing food from coots.
z | Cinnamon teal | spatula cyanoptera; anas cyanoptera | The rust-red drake of western American marshes.
z | American black duck | anas rubripes; black duck; black mallard; red-legged black duck | A dark eastern cousin that interbreeds with the mallard.
z | Mottled duck | anas fulvigula; florida duck; florida mottled duck; florida mallard | Released mallards are crowding out this Gulf Coast resident.
z | Lesser scaup | aythya affinis; scaup; bluebill; little bluebill; scaups | Hunters call it the bluebill, and lead and flukes have killed many.
z | Greater scaup | aythya marila; broadbill; big bluebill; greater bluebill; bay scaup | The larger, rounder-headed of a confusing pair.
z | Ring-necked duck | aythya collaris; ringneck duck; ringbill; ring-billed duck; ringneck; ring necked duck | The ring is on the neck, but the bill band is what you see.
z | Tufted duck | aythya fuligula; tufted pochard; tuftie | A ponytailed diver of European park lakes.
z | Common pochard | aythya ferina; pochard; european pochard; aythya | Europe's red-headed counterpart of the canvasback.
z | Common goldeneye | bucephala clangula; goldeneye; whistler; goldeneyes; bucephala | Whistling wings announce it, and it shares a name with a Bond film.
z | Barrow's goldeneye | bucephala islandica; barrows goldeneye | A crescent on the face separates it from the common kind.
z | Hooded merganser | lophodytes cucullatus; hoodie; lophodytes; hooded merganser duck | The drake opens a white fan on his head.
z | Red-breasted merganser | mergus serrator; red breasted merganser | A shaggy-crested coastal fish hunter and very fast flier.
z | Smew | mergellus albellus; white nun; mergellus | A small white merganser with cracked-ice markings.
z | Harlequin duck | histrionicus histrionicus; harlequin; histrionicus; lords and ladies; harlequins | It lives in pounding surf and raging rivers.
z | Long-tailed duck | clangula hyemalis; oldsquaw; clangula; old squaw; long tailed duck | A noisy sea duck renamed in North America in 2000.
z | King eider | somateria spectabilis; king eider duck | An orange shield crowns the drake's bill.
z | Steller's eider | polysticta stelleri; stellers eider; polysticta | The smallest eider nests in Siberia and Alaska.
z | Spectacled eider | somateria fischeri; fischer's eider; spectacled eider duck | Its winter home in Bering Sea ice was found only in 1995.
z | Surf scoter | melanitta perspicillata; scoter; skunk-headed coot; skunkhead; skunk duck; melanitta; scoters | The drake's painted bill earned it rude hunters' nicknames.
z | White-winged scoter | melanitta deglandi; white winged scoter | A white wing flash gives away this dark sea duck.
z | Black scoter | melanitta americana; american scoter; butterbill | Coal black except for a yellow knob on the bill.
z | Ruddy duck | oxyura jamaicensis; stifftail; stiff-tailed duck; ruddy; oxyura; stiff-tail; stifftail duck | It has a sky-blue bill and lays enormous eggs for its size.
z | Shelduck | common shelduck; tadorna tadorna; tadorna; shelducks; shellduck | A goose-like duck that nests in rabbit burrows.
z | Ruddy shelduck | tadorna ferruginea; brahminy duck; chakwa; ruddy shellduck; brahminy | An orange Asian shelduck sacred to many Buddhists.
z | Red-crested pochard | netta rufina; red crested pochard; netta | An orange-headed diver popular in collections.
z | Garganey | spatula querquedula; anas querquedula; garganey teal; cricket teal; garganey duck | A European teal that winters in Africa.
z | Black-bellied whistling duck | dendrocygna autumnalis; whistling duck; tree duck; black-bellied tree duck; mexican squealer; dendrocygna; red-billed whistling duck; whistling ducks; black bellied whistling duck; black bellied | Long-legged and pink-billed, it perches in trees and is spreading north from Texas.
z | Fulvous whistling duck | dendrocygna bicolor; fulvous tree duck; fulvous whistling-duck; fulvous | The same species lives in the Americas, Africa and Asia.
z | Rouen duck | rouen; rouen clair; rouen clair duck; rouens | A bulky mallard lookalike bred in France for the table.
z | Cayuga duck | cayuga; cayugas; black cayuga | A New York breed with beetle-green black feathers.
z | Call duck | white call duck; decoy duck; call ducks; dutch call duck; calls; coy duck; australian call; australian call duck | A tiny loud decoy that is now a sought-after pet.
z | Crested duck | domestic crested duck; white crested duck; crested pekin; tufted domestic duck; pom pom duck; crested ducks; white crested; crested | The pom-pom comes with a skull gap, and two copies of the gene kill.
z | Welsh Harlequin | welsh harlequin duck; welsh harlequins | A calm, heavy-laying breed that began as Campbell sports.
z | Swedish Blue duck | blue swedish; swedish duck; swedish blue; swedish; black swedish; blue swedish duck | A slate farm duck with a white bib.
z | Buff Orpington duck | orpington duck; buff duck; orpington; buff orpington; buff orpington ducks | William Cook of chicken fame created it too.
z | Silver Appleyard | silver appleyard duck; appleyard; miniature appleyard; appleyard duck; silver appleyards; miniature silver appleyard | Reginald Appleyard set out to build a beautiful all-round duck.
z | Aylesbury duck | aylesbury; aylesbury ducks; english aylesbury | Beatrix Potter's Jemima Puddle-Duck was one.
z | Sebastopol goose | sebastopol; danubian goose; sebastopol geese; curly goose; frizzle goose; danube goose | Its trailing curls make it look like it is wearing a wedding dress.
z | Pilgrim goose | pilgrim; pilgrim geese | You can tell the sexes by color, even on hatching day.
z | American Buff goose | buff goose; american buff; buff geese; american buff geese | An apricot-colored American farm goose.
z | Magpie duck | magpie ducks; domestic magpie duck; magpie | A mostly white breed with a dark cap and cape.
z | Ancona duck | ancona; ancona ducks | Like broken-colored cows, no two of these layers match.
z | Mulard | moulard; mule duck; mullard; muscovy pekin cross; moulard duck; hinny duck; mulard duck; muscovy pekin hybrid | A sterile Muscovy-Pekin cross raised for foie gras.
o | East Indie duck | black east indian duck; east indies duck; black east indie; east indian duck; black east india duck; east indie | A bantam duck in shining beetle green.
o | Saxony duck | saxony; saxony ducks | War nearly wiped out this buff and blue German breed.
o | Hook Bill duck | dutch hookbill; hookbill duck; hook-billed duck; dutch hook bill; hookbill; hook bill | A curved bill helped hunters to tell it from wild ducks.
o | Pomeranian duck | pomeranian; pommern duck; pommerenduck; pomeranian ducks | An old north German breed with a dark body and white bib.
o | Golden Cascade duck | golden cascade; golden cascade ducks | A fast American laying strain from the 1980s.
o | Silver Bantam duck | silver bantam | A small show duck with the pattern of an Abacot Ranger.
o | Bali duck | balinese duck; crested runner; bali; crested indian runner | A crested runner from Indonesia with a tiny topknot.
o | Tsaiya duck | tsaiya; brown tsaiya; kaiya duck; white tsaiya | Taiwan's small brown layer supplies eggs for salting.
o | Duclair duck | duclair | The Rouen region's white-bibbed duck is tied to pressed duck.
o | Swedish Yellow duck | gul svensk anka | A golden northern farm duck kept going by a conservation group.
o | Tufted Roman goose | roman goose; roman tufted goose; roman; roman geese; tufted roman; roman tufted | Tradition says geese like these warned Rome of attackers.
o | Cotton Patch goose | cotton patch; cotton patch geese; choctaw goose | It weeded cotton rows in the American South before herbicides.
o | Shetland goose | shetland geese | The smallest autosexing goose copes with harsh northern grazing.
o | Pomeranian goose | pomeranian geese; rügen goose; pomeranian saddleback goose; saddleback goose; saddleback pomeranian; saddleback pomeranian goose; rugen goose | A saddle-marked goose of the Baltic coast.
o | Steinbacher goose | steinbacher; steinbacher fighting goose; fighting goose | A proud little German goose descended from fighting stock.
o | Czech goose | bohemian goose; czech crested goose | A short, round white goose that lays well for its size.
o | Shitou goose | lion head goose; lionhead goose | A giant knob-faced goose from Guangdong, China.
o | Orinoco goose | neochen jubata; neochen; oressochen jubatus; orinoco | A tree-nesting river goose of South America.
o | Andean goose | chloephaga melanoptera; oressochen melanopterus; huallata | It grazes high plateaus and seldom swims.
o | Upland goose | magellan goose; chloephaga picta; magellanic goose; chloephaga; chloephaga leucoptera; falkland upland goose; sheldgoose | In the Falklands it shares grass with the sheep.
o | Kelp goose | chloephaga hybrida; caranca | White ganders stand out against seaweed-covered rocks.
o | Ashy-headed goose | chloephaga poliocephala; ashy headed goose; ashy headed | A small Patagonian goose with a gray head and chestnut breast.
o | Ruddy-headed goose | chloephaga rubidiceps; ruddy headed goose; ruddy headed | Scarce on the mainland, it is safer in the Falklands.
o | Blue-winged goose | cyanochen cyanoptera; cyanochen; abyssinian blue-winged goose | Found just in the Ethiopian highlands.
o | Spur-winged goose | plectropterus gambensis; plectropterus; spurwing goose; spur winged goose | A bony wing spur and toxic beetles in its diet make it a bird to respect.
o | Cape Barren goose | cereopsis novaehollandiae; cereopsis; cereopsis goose; pig goose; cape barren geese | This pale Australian grazer can drink salty water.
o | Magpie goose | anseranas semipalmata; anseranas; semipalmated goose; pied goose | The only living member of its family, and close kin to ducks and geese.
o | African pygmy goose | nettapus auritus; nettapus; pygmy goose; pygmy geese | Despite the name, they are tiny perching ducks.
o | Knob-billed duck | sarkidiornis melanotos; comb duck; sarkidiornis; sarkidiornis sylvicola; african comb duck; nakta | The drake wears a big fleshy knob on his bill.
o | Hartlaub's duck | pteronetta hartlaubii; hartlaubs duck; pteronetta; hartlaubs; hartlaub | A chestnut duck of central African forest streams.
o | White-winged duck | asarcornis scutulata; white-winged wood duck; asarcornis; cairina scutulata; ghost duck; deohans | An endangered forest duck of Assam and Sumatra with an eerie call.
o | Maned duck | australian wood duck; chenonetta jubata; maned goose; chenonetta | Common on Australian lawns and farm dams.
o | Ringed teal | callonetta leucophrys; callonetta; ring-necked teal | A dainty South American duck found in many aviaries.
o | Brazilian teal | amazonetta brasiliensis; brazilian duck; amazonetta | Red legs and flashing green wings mark this pond duck.
o | Torrent duck | merganetta armata; merganetta | It rides white water in the Andes with a stiff tail for balance.
o | Blue duck | whio; hymenolaimus malacorhynchos; hymenolaimus; mountain duck | Pictured on a New Zealand banknote, it lives in fast mountain streams.
o | Patagonian crested duck | lophonetta specularioides; lophonetta; south american crested duck; andean crested duck | A wild bird, unrelated to the pom-pom farm duck.
o | Bronze-winged duck | speculanas specularis; spectacled duck; speculanas; dog duck; pato perro | Its bark-like call gave it the local name dog duck.
o | Steamer duck | flying steamer duck; tachyeres; falkland steamer duck; tachyeres patachonicus; fuegian steamer duck; magellanic flightless steamer duck; chubut steamer duck; tachyeres brachypterus; tachyeres pteneres; flightless steamer duck; steamerduck; logger duck; tachyeres leucocephalus; white-headed steamer duck | They thrash across the sea like paddle steamers and are fierce fighters.
o | Paradise shelduck | tadorna variegata; putangitangi; paradise duck; parrie | In New Zealand the white-headed bird is the female.
o | Australian shelduck | tadorna tadornoides; chestnut-breasted shelduck; australian mountain duck | A dark-headed shelduck with a white neck ring.
o | South African shelduck | tadorna cana; cape shelduck | Females have a white face and nest in aardvark holes.
o | Radjah shelduck | radjah radjah; burdekin duck; raja shelduck; tadorna radjah; rajah shelduck; radjah; radja shelduck | A white tropical duck of northern Australia and New Guinea.
o | Crested shelduck | tadorna cristata; korean crested shelduck | Known from three specimens and perhaps extinct.
o | Falcated duck | mareca falcata; falcated teal; bronze-capped teal; anas falcata | Curved wing feathers sweep down over the drake's tail.
o | Chiloe wigeon | mareca sibilatrix; chiloe widgeon; southern wigeon; anas sibilatrix | Both sexes are bright and help raise the young.
o | Baikal teal | sibirionetta formosa; bimaculate duck; anas formosa; sibirionetta; formosa teal | Winter flocks in South Korea swirl in the hundreds of thousands.
o | Silver teal | spatula versicolor; versicolor teal; anas versicolor | A dark cap and blue-and-yellow bill adorn this small South American duck.
o | Blue-billed teal | hottentot teal; spatula hottentota; anas hottentota | One of the smallest ducks of African marshes.
o | Red shoveler | spatula platalea; argentine shoveler | A spotted rusty shoveler of southern South America.
o | Cape teal | anas capensis; cape wigeon | A pale gray duck with a pink bill that likes salty African lakes.
o | Red-billed teal | anas erythrorhyncha; red-billed duck; red billed teal | A common African nomad with a dark cap.
o | Yellow-billed duck | anas undulata; african yellowbill; yellowbill; yellow billed duck | Mallards threaten its bloodline in South Africa.
o | Meller's duck | anas melleri; mellers duck | A brown Madagascar relative of the mallard.
o | African black duck | anas sparsa; black river duck | Pairs guard their stretch of fast stream all year.
o | Hawaiian duck | koloa; anas wyvilliana; koloa maoli | Interbreeding with feral mallards is its main threat.
o | Laysan duck | anas laysanensis; laysan teal | It runs open-mouthed through clouds of brine flies.
o | Mexican duck | anas diazi | Recently split from the mallard, with no green-headed drakes.
o | Pacific black duck | anas superciliosa; parera; australian black duck | It has a striped face and is a common dabbler in Australia.
o | Philippine duck | anas luzonica | A gray duck with a rusty head, found only in the Philippines.
o | Spot-billed duck | indian spot-billed duck; anas poecilorhyncha; eastern spot-billed duck; anas zonorhyncha; spotbill; chinese spot-billed duck; spot billed; spotbilled duck | A yellow bill tip makes this Asian duck easy to name.
o | White-cheeked pintail | anas bahamensis; bahama pintail; bahama duck; galapagos pintail; bahama teal; bahamian duck | Popular in collections and native from the Bahamas to the Galapagos.
o | Yellow-billed pintail | anas georgica; brown pintail; south georgia pintail; chilean pintail | On South Georgia it has been seen feeding on seal carcasses.
o | Eaton's pintail | anas eatoni; kerguelen pintail; eatons pintail; crozet pintail; southern pintail | A brown island pintail of the far southern Indian Ocean.
o | Yellow-billed teal | anas flavirostris; speckled teal; chilean teal; sharp-winged teal | It may nest in the huge stick nests of monk parakeets.
o | Gray teal | anas gracilis; grey teal | Rain in the outback sends these wanderers flying long distances.
o | Chestnut teal | anas castanea | A green-headed little drake of southeastern Australia.
o | Brown teal | anas chlorotis; pateke | New Zealand conservationists raise it in captivity to boost numbers.
o | Bernier's teal | anas bernieri; madagascar teal; berniers teal; madagascan teal | It nests in holes in Madagascar mangroves.
o | Salvadori's teal | salvadorina waigiuensis; salvadoris teal; salvadorina | A striped duck of New Guinea mountain streams.
o | Marbled duck | marmaronetta angustirostris; marbled teal; marmaronetta | A freckled gray duck of shallow Mediterranean marshes.
o | Freckled duck | stictonetta naevosa; stictonetta; monkey duck | The drake's bill turns red at breeding time in Australia.
o | Pink-eared duck | malacorhynchus membranaceus; zebra duck; malacorhynchus | Zebra stripes, a flapped bill and a tiny pink ear patch adorn it.
o | Pink-headed duck | rhodonessa caryophyllacea; netta caryophyllacea; rhodonessa | Not surely seen since 1949, although searchers still visit Myanmar.
o | Southern pochard | netta erythrophthalma; african pochard | A dark, red-eyed diver of Africa and South America.
o | Ferruginous duck | aythya nyroca; white-eyed pochard; ferruginous pochard; ferruginous | A mahogany diver with a striking white eye.
o | Baer's pochard | aythya baeri; baers pochard | Fewer than a thousand of these Chinese divers may remain.
o | Madagascar pochard | aythya innotata; onjy | Thought extinct until about two dozen were found in 2006.
o | Hardhead | aythya australis; white-eyed duck; australian white-eyed duck; barwing; brownhead | Taxidermists named it for its tough skull, not its temper.
o | New Zealand scaup | aythya novaeseelandiae; black teal; papango | A small dark diver found on New Zealand lakes.
o | Brazilian merganser | mergus octosetaceus | Critically rare, it needs clear, clean rivers.
o | Scaly-sided merganser | mergus squamatus; chinese merganser; scaly sided merganser | It nests in tree holes in Russia, China and North Korea.
o | White-headed duck | oxyura leucocephala; white headed duck | Ruddy ducks were culled in Europe to protect this one from crossbreeding.
o | Masked duck | nomonyx dominicus; nomonyx | A shy, tropical stifftail that sometimes reaches Texas.
o | Black-headed duck | heteronetta atricapilla; cuckoo duck; heteronetta | It never builds a nest and leaves all its eggs with other birds.
o | White-backed duck | thalassornis leuconotus; thalassornis | An African diver with a hidden white back.
o | White-faced whistling duck | dendrocygna viduata; white-faced duck; white-faced tree duck | Its three-note whistle is heard in both Africa and South America.
o | Labrador duck | camptorhynchus labradorius; pied duck; camptorhynchus; sand shoal duck | North America's lost sea duck was gone by about 1878.
o | Amsterdam wigeon | mareca marecula; amsterdam duck; amsterdam island duck; amsterdam island wigeon; amsterdam island teal | A small, probably flightless island duck known only from bones.
o | Moa-nalo | moa nalo; thambetochen; chelychelynechen; ptaiochen; turtle-jawed moa-nalo | Big flightless Hawaiian ducks browsed plants like goats until people came.
o | Brecon Buff goose | brecon buff; brecon buff geese | A pink-billed buff breed that began on a Welsh hill farm.
o | Velvet scoter | melanitta fusca | The European counterpart of the white-winged scoter.
o | Stejneger's scoter | melanitta stejnegeri; siberian scoter; stejnegers scoter | An East Asian scoter that few birders outside Asia have seen.
o | Common scoter | melanitta nigra | Rafts of these winter off European coasts and suffer in oil spills.
o | Shetland duck | shetland ducks | A rare black island duck with a white bib.
o | Abacot Ranger | abacot ranger duck; streicher duck; streicher; streicher ranger; hooded ranger | An English laying breed saved by keepers in Germany.
o | Australian Spotted duck | australian spotted | Despite its name, this small breed was created in Pennsylvania.
o | Elizabeth duck | elizabeth | A small Australian table breed.
o | Miniature duck | mini duck; bantam duck; snowy call | Bantam ducks as a group are popular with small-yard keepers.
o | Shaoxing duck | shaoxing | Its many eggs supply China's salted and century egg trade.
o | Cherry Valley duck | cherry valley | A British hybrid Pekin behind much of the world's roast duck.
o | Pateros duck | itik pinas; philippine mallard duck; itik | Filipino farmers keep it for eggs to make balut.
o | Alabio duck | itik alabio; alabio | An Indonesian egg layer from southern Borneo.
o | Challans duck | canard de challans; challans; nantais duck | A French marsh duck long served in Paris restaurants.
o | Huttegem duck | huttegem | A Belgian breed kept alive by local poultry fanciers.
o | Venetian duck | germanata veneta | An Italian country duck with mallard-like colors.
o | Ukrainian duck | ukrainian white duck; ukrainian clay duck; ukrainian grey duck | State farms in Ukraine bred several colors for meat and eggs.
o | Faroese duck | faroese ducks | A small local duck from the windy Faroe Islands.
o | West of England goose | west of england; old english goose; west of england geese | Hatchling color shows the sex in this old farm goose.
o | Normandy goose | norman goose; white norman goose | A French autosexing goose with white males and patched females.
o | Buff Back goose | grey back goose; greyback goose; gray back goose; english saddleback goose | British saddle-marked geese named for the patch on the back.
o | Tula goose | russian fighting goose; tula fighting goose; tula | These heavy old Russian birds were once pitted against each other for sport.
o | Hungarian goose | white hungarian goose; hungarian white goose | Prized for its down as well as its liver.
o | Twente goose | twentse landgans; twente; twentse | A Dutch goose that fell from over 100,000 birds in 1900 to about 110 in 2011.
o | Landes goose | gray landes goose; grey landes goose; landaise goose; landes | The gray French goose behind most goose foie gras.
o | Faroese goose | faroe goose; faroes goose | Its ancestors may have arrived with the first Faroe settlers.
o | Scania goose | skane goose; skanegas; vomb goose | Southern Sweden's goose for Saint Martin's Day dinners.
o | Diepholz goose | diepholzer goose; diepholz | A north German landrace that grazes well and broods its own young.
o | Poitou goose | white poitou goose; oie blanche du poitou | Its downy skin was once used for powder puffs.
o | Bilgorey goose | bilgoraj goose; polish goose; bilgoraj | A Polish goose whose fat and down were village staples.
o | Sichuan White goose |  | This small white Chinese goose lays far more eggs than European breeds.
o | Yili goose | ili goose | A hardy Xinjiang breed that descends from the greylag and can fly.
o | Cotton pygmy goose | nettapus coromandelianus; cotton teal; indian pygmy goose; quacky duck | Among the tiniest waterfowl, it nests in tree holes in Asia.
o | Green pygmy goose | nettapus pulchellus | It feeds among water lilies in northern Australia.
o | Puna teal | spatula puna; anas puna | A bright blue bill stands out on high Andean lakes.
o | Cape shoveler | spatula smithii; cape shoveller | A pale-headed shoveler of southern Africa.
o | Australasian shoveler | spatula rhynchotis; australian shoveler; new zealand shoveler; kuruwhengi; southern shoveler | A white crescent marks the drake's blue-gray face.
o | Andean teal | anas andium | A plain, dark-billed teal of the northern Andes.
o | Sunda teal | anas gibberifrons; indonesian teal | A brown teal with a bulging forehead from Indonesia.
o | Andaman teal | anas albogularis | An island teal with a white ring around the eye.
o | Auckland teal | anas aucklandica; auckland island teal; flightless teal; auckland islands teal | Small wings leave it flightless on islands south of New Zealand.
o | Campbell teal | anas nesiotis; campbell island teal | Rat removal let this flightless teal return to its home island.
o | Rosy-billed pochard | netta peposaca; rosybill; rosy-billed duck; rosybill pochard | A bright red-pink bill marks this South American diver.
o | New Zealand merganser | mergus australis; auckland merganser; auckland islands merganser | This lost southern merganser was last collected in 1902.
o | Blue-billed duck | oxyura australis; blue billed; bluebilled duck | An Australian stifftail with a slate-blue bill.
o | Maccoa duck | oxyura maccoa; maccoa | Africa's only stifftail is in steep decline.
o | Andean duck | oxyura ferruginea; andean ruddy duck | A blue-billed stifftail of highland lakes in South America.
o | Lake duck | oxyura vittata; argentine blue-billed duck; argentine ruddy duck; argentine lake duck | A small Argentine stifftail with the longest penis of any bird.
o | Wandering whistling duck | dendrocygna arcuata; water whistle duck | It feeds in water by diving, from Australia to the Philippines.
o | Plumed whistling duck | dendrocygna eytoni; grass whistle duck; plumed tree duck | Long flank plumes and a taste for grass mark this Australian.
o | Lesser whistling duck | dendrocygna javanica; indian whistling duck; lesser tree duck | A common, wheezy-voiced duck of southern Asian wetlands.
o | Spotted whistling duck | dendrocygna guttata | White-spotted flanks distinguish this New Guinea and Indonesian duck.
o | West Indian whistling duck | dendrocygna arborea; cuban whistling duck; black-billed whistling duck | The largest whistling duck roosts in Caribbean mangroves.
o | Mauritius sheldgoose | alopochen mauritiana; mauritius shelduck | Hunted out on Mauritius in the 1690s, soon after the dodo.
o | Reunion sheldgoose | alopochen kervazoi; reunion shelduck | A lost cousin of the Egyptian goose from Reunion Island.
o | Mascarene teal | anas theodori; mauritius duck; sauziers teal | Known from bones and a few travelers' notes on Mauritius.
o | Law's diving duck | chendytes lawi; chendytes; law's diving goose; california flightless sea duck | A flightless Californian sea duck that people hunted for thousands of years.
o | Giant swan | cygnus falconeri | This outsize fossil swan lived on Malta and Sicily.
o | Landrace goose | austrian landrace goose; austrian landrace; drava goose; javakhetian goose; mongolian local goose; mongolian goose | The word means a local farm type shaped by its region rather than by show rules.
o | Bourbourg duck | bourbourg; canard de bourbourg | A French farm breed from the far north, near Dunkirk.
o | Blekinge duck | blekingeanka; blekinge; coast duck; kustanka | Sweden's oldest duck breed was found again in its southern islands in 1994.
o | Danish duck | danish landrace duck; danish; danske and | This Danish farm breed has its own European poultry standard.
o | Termonde duck | dendermonde duck; dendermond duck; termonde; dendermonde | It takes its name from a Belgian town on the river Scheldt.
o | Merchtem duck | merchtem | A white Belgian meat duck from the farm country near Brussels.
o | Semois duck | semois | This Belgian breed is named for a river in the Ardennes.
o | Forest duck | vorst duck; duck of forest | Created around 1890 in a Brussels district, not in the woods.
o | French farm duck | allier duck; blanc d'allier duck; estaires duck; vouille duck; challandais; laplaigne duck; haut-volant duck; grimaud duck | France has many small local breeds beyond the famous Rouen.
o | Gimbsheimer duck | gimbsheimer; gimbsheim duck | A slate-blue German breed named for a village on the Rhine.
o | Hungarian duck | magyar duck; hungarian domestic duck | A hardy old farm duck protected in Hungary's gene banks.
o | Jinding duck | jinding; jending; jending duck | Its blue-green eggs come from a coastal layer of southeastern China.
o | Gaoyou duck | gaoyou | This Jiangsu breed is famous for laying double-yolked eggs.
o | Chinese regional duck | liancheng white duck; shan partridge duck; chinese laying duck; jianchang duck | China keeps dozens of local breeds for eggs, meat and liver.
o | Southeast Asian native duck | bac kinh duck; bau duck; co duck; tea ankam; tea kapa; khaki thai duck; vietnamese duck | Flocks follow the rice harvest and glean fallen grain.
o | Indian native duck | deshi duck; deshi black; deshi white; chara-chemballi duck; chara chemballi; chemballi; pati duck | Kerala and Bengal have long-kept local layers.
o | Golden 300 hybrid | golden 300; metzer white layer; white layer duck; hybrid layer duck; golden layer; white golden layer; metzer hybrid; white layer; hybrid 300 | A California hatchery bred this layer to outpace the Khaki Campbell.
o | Altrheiner Elster duck | altrhein magpie; altrheiner elsterente; altrhein elster | A pied German breed from the old Rhine region.
o | Watervale duck | watervale | Another small Australian breed that is seldom seen abroad.
o | Russian farm duck | bashkir duck; bashkir; moscow white duck; mirror duck | Soviet breeders worked Pekins into several colored meat strains.
o | Leine goose | leinegans | A critically rare landrace from the river meadows near Hanover.
o | Lippe goose | lippegans; lippe | A white goose from a small region of western Germany.
o | Bavarian landrace goose | bavarian goose; bayerische landgans; bavarian landrace | Bavaria's own farm goose comes in gray, pied and white.
o | Franconian goose | frankische landgans; franconian landrace goose | A smallish blue-toned goose from northern Bavaria.
o | Celle goose | celler goose; celler gans; celler | A buff-colored goose from a town in Lower Saxony.
o | German Laying goose | deutsche legegans; german layer goose | A white goose that was bred for more eggs than its cousins.
o | Kholmogory goose | kholmogory; kholmogorskaya goose; kholmogor goose | A Russian heavyweight with a head knob and a big throat fold.
o | Arzamas goose | arzamas | An old Russian breed that shares its name with a city of goose traders.
o | Russian farm goose | adler goose; gorki goose; linda goose; lindovskaya goose; kaluga goose; pskov bald goose; pskov goose; ural goose; shadrin goose; shadrinsk goose; vladimir clay goose; solnechnogorsk goose; krasnozerskoye goose; russian goose; gorky goose; bogdanovski goose | Many towns across Russia gave their names to local breeds.
o | Ukrainian goose | romny goose; pereyaslav goose; obroshino goose; large grey goose; large gray goose; synthetic ukrainian goose | The Large Gray and others were developed on Ukrainian farms.
o | Polish regional goose | lubelska goose; garbonosa goose; kartuzy goose; kielce goose; rypinska goose; suwalska goose; subcarpathian goose; podkarpacka goose; polish oat goose; zatory goose; koluda white goose; white koluda goose; pomorska goose | Poland conserves many local flocks alongside its big white meat geese.
o | Italian goose | white italian goose; padovana goose; padovan goose; romagnola goose; italian white goose | Good laying helped it to spread through central Europe.
o | Bourbon goose | bourbonnais goose; white bourbonnais goose; oie du bourbonnais; bourbon; white bourbon goose | A large white table goose from central France.
o | Touraine goose | oie de touraine; white touraine goose | A white goose from the Loire valley of France.
o | Alsatian goose | alsace goose; oie d'alsace; alsatian | Strasbourg's goose liver tradition grew up with this small bird.
o | Flemish goose | oie flamande; flanders goose | A pied goose from the flat country of Belgium and northern France.
o | Danish Landrace goose | danish goose; danish grey goose; danske gaes; legarth goose; legarth; danish legarth | Gray or pied farm birds supplied Danish Christmas Eve dinners.
o | Norwegian White goose | norwegian goose; smaalens goose; norsk hvit gas | Norway's hardy farm bird is now a rarity.
o | Oland goose | öland goose; olandsgas | An orange-billed pied goose from a Swedish Baltic island.
o | Smalen goose | smålen goose; smaland goose | A pied farm goose of the Norwegian and Swedish border region.
o | Emporda goose | emporda; oca empordanesa; emporda white goose; catalan goose | White geese of this Catalan breed may carry a feather tuft.
o | Euskal Antzara goose | euskal antzara; basque goose | The Basque Country keeps this gray and white farm goose.
o | Slovak White goose | slovak goose; suchovy goose; suchov goose | A white meat goose from Slovakia, listed among Europe's standard breeds.
o | Kuban goose | kuban | A brown, knob-billed layer from Russia's far south.
o | Rhenish goose | rhineland goose; rhineland laying goose; rhenish laying goose | A white laying strain that once supplied goslings to much of Europe.
o | Benkov goose | benkovska goose; benkovska white goose; bulgarian goose | A white Bulgarian goose bred for meat and liver.
o | Turkish goose | kars goose; kars | Around Kars, dried and smoked goose is a winter specialty.
o | Kashmir Anz goose | kashmir anz; anz goose; kashmiri goose | Families in Kashmir keep these geese on lakes and streams.
o | Taihu goose | taihu | A small white layer from the lake country west of Shanghai.
o | Zhedong goose | zhedong white goose; zhejiang white goose; zhedong | A white Zhejiang goose with a strong urge to brood.
o | Huoyan goose | huoyan; wulong goose; wulong | Few geese anywhere lay as many eggs as this small Chinese breed.
o | Wanxi White goose | wanxi goose; wanxi | Its thick white down is a prized export of Anhui province.
o | Magang goose | magang | This Guangdong gray goose is a favorite for Cantonese roasting.
o | Chinese regional goose | zi goose; zie goose; xupu goose; wugang goose; wuzhong goose; changle goose; lingxian goose; xingguo grey goose; daoxian goose; anhui goose; yan goose; wuzong goose; qingyuan goose; minbei white goose; guangfeng goose; yongkang grey goose | China recognizes dozens of local breeds from tiny layers to giants.
o | Philippine domestic goose | philippine goose; filipino goose | Local flocks of mixed origin are kept in Philippine villages.
o | New Zealand swan | cygnus sumnerensis; poūwa; pouwa; chatham island swan | A heavy swan hunted out after people reached New Zealand.
o | Finsch's duck | chenonetta finschi; finschs duck | This nearly flightless New Zealand duck was lost after settlers arrived.
o | New Zealand musk duck | biziura delautouri; de lautour's duck; delautour's duck | Bones show that a larger cousin of Australia's musk duck once lived there.
o | New Zealand goose | cnemiornis; south island goose; north island goose; cnemiornis calcitrans | A lost flightless goose stood about a meter tall.
o | Belgian farm duck | herve duck; idegem duck; belgian duck | Several Belgian towns once had a meat duck of their own.
q | Musk duck | biziura lobata; biziura; lobed duck; musk ducks; ripper the duck; ripper; talking duck; ripper the musk duck | A captive male in Australia called Ripper was recorded making sounds like a slamming door and a phrase much like "you bloody fool."
x | Loon | grebe; coot; cormorant; gallinule; moorhen; pelican; heron; flamingo; gull; penguin; seagull; great blue heron; egret; puffin; common loon; stork; crane; sandhill crane; albatross; anhinga; american coot; ibis; swamphen; auk; kingfisher; tern; rail; dovekie; mudhen; mud hen; crested crane; stanley crane | A water bird, but not a duck, goose or swan.
x | Chicken | turkey; pheasant; quail; guinea fowl; rhode island red; silkie; peacock; ostrich; grouse; pigeon; silkie chicken; partridge; peafowl; leghorn; rhea; emu; dove; plymouth rock; chickens | Poultry or a land bird, but not waterfowl.
x | Decoy | rubber duck; donald duck; daffy duck; duckling; gosling; cygnet; drake; gander; daisy duck; hen; platypus; duck-billed platypus; mother goose; drakes; goslings; ducklings; cygnets; cob; pen; howard the duck; ugly duckling | That is a toy, a cartoon, a different animal or a name for age or sex.
x | Duck | goose; geese; ducks; waterfowl; anatidae; anas; dabbling duck; diving duck; sea duck; white duck; dabbler; anseriformes; farm duck; domestic duck; brown duck; park duck; puddle duck; perching duck; swan; swans | Too general, so name a species or breed.
x | Screamer | horned screamer; southern screamer; crested screamer; northern screamer; black-necked screamer | Screamers are kin to waterfowl but are not ducks, geese or swans.
`),
];
