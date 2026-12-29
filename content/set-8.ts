// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set8 = [
  prompt("herding-dog-breed", "A herding dog breed", "Bred or traditionally used to move livestock, anywhere in the world. Guardian breeds that only protect the flock do not count.", `
h | Border Collie | border collies; bordercollie; working collie; bordercollies; working collies; border | The breed that most people picture working sheep, with its low crouch and stare.
h | Australian Shepherd | aussie; aussies; aussie shepherd; australian shepherds; aussy; aussie shepherds | Hugely popular in the US, so it is usually the second breed named.
h | German Shepherd | german shepherd dog; GSD; alsatian; german shepherds; deutscher schaferhund; german shepherd dogs; alsatians | Shepherd is in the name, though police work now hides its sheep-tending past.
h | Australian Cattle Dog | blue heeler; red heeler; queensland heeler; ACD; heeler; cattle dog; heelers; australian cattle dogs; cattle dogs | Known to every clinic as the heeler, which nips cattle to move them.
p | Corgi | welsh corgi; corgis | The crowd-pleasing answer: those short legs belong to a real cattle dog.
m | Pembroke Welsh Corgi | pembroke; pembroke corgi; pembrokes | Everyone says corgi, but fewer give the full name of the queen's breed.
m | Cardigan Welsh Corgi | cardigan; cardigan corgi; cardigans | The corgi with the long tail, which is often forgotten beside the Pembroke.
m | Shetland Sheepdog | sheltie; shelties; shetland collie; miniature collie; shetland sheepdogs; shelty; shetland collies; miniature collies | Familiar as a small collie look-alike, but kept mostly as a pet today.
m | Rough Collie | collie; lassie; collies; scotch collie; rough coated collie; scottish collie; rough collies; lassies; colly; scotch collies; rough coated collies; scottish collies | Lassie made it famous, though many simply say collie.
m | Old English Sheepdog | OES; bobtail; sheepdog; english sheepdog; dulux dog; old english sheepdogs; bobtails; sheepdogs; english sheepdogs; dulux dogs | The shaggy face is known from films and paint ads more than from farms.
m | Belgian Malinois | malinois; mal; maligator; malinois shepherd; maligators; malinois shepherds | So linked with police and military work that people forget the herding.
m | Australian Kelpie | kelpie; kelpies; working kelpie; kelpy | An Australian sheep station star that is less common elsewhere.
m | Miniature American Shepherd | mini aussie; miniature australian shepherd; mini australian shepherd; MAS; mini american shepherd; miniature american shepherds; miniature australian shepherds; mini australian shepherds; mini american shepherds; toy aussie; toy australian shepherd | Most owners still call it a mini Aussie, so the official name is missed.
m | Belgian Tervuren | tervuren; terv; belgian shepherd tervuren; tervurens; tervs | The long-coated, tawny Belgian that dog show fans know best.
m | Belgian Sheepdog | groenendael; belgian shepherd; belgian shepherd dog; belgian groenendael; belgian sheepdogs; groenendaels; belgian shepherds; belgian shepherd dogs; belgian | The black Belgian, whose name differs between kennel clubs.
m | Bearded Collie | beardie; beardies; bearded collies; beardy; bearded | A shaggy Scottish drover that is often mistaken for an Old English Sheepdog.
m | English Shepherd | farm collie; english shepherds; old farm collie; farm collies; old farm collies | A classic American farm dog that many people have never seen named.
m | Bouvier des Flandres | bouvier; flanders cattle dog; bouviers; flanders cattle dogs | A big Belgian cattle driver that looks more like a guard dog.
m | Briard | berger de brie; briards | A long-haired French sheepdog known mainly to show fans.
m | Puli | pulik; pulis; hungarian puli; puli dog; puliks; puli dogs | The corded coat is unforgettable, but the name is not always.
m | Catahoula Leopard Dog | catahoula; louisiana catahoula leopard dog; catahoula cur; catahoulas; louisiana catahoula; catahoula leopard dogs; louisiana catahoula leopard dogs; leopard cur | Louisiana's hog and cattle dog, which is familiar in the South.
z | Smooth Collie | smooth coated collie; short haired collie; smooth collies; smooth coated collies; short haired collies | The short-coated collie that most people do not recognize as one.
z | Beauceron | berger de beauce; bas rouge; beaucerons | A French shepherd that is easily taken for a Doberman mix.
z | Pumi | hungarian pumi; pumik; pumiks | A curly Hungarian with tipped ears that joined the AKC only in 2016.
z | Mudi | hungarian mudi | A rare Hungarian that agility fans tend to know.
z | Belgian Laekenois | laekenois; belgian shepherd laekenois; laeken; laekens | The wiry fourth Belgian variety, and the one people forget.
z | Berger Picard | picardy shepherd; picard; picardy sheepdog; picardy shepherds; picards; picardy sheepdogs | Starred in Because of Winn-Dixie, where viewers took it for a mutt.
z | Bergamasco | bergamasco sheepdog; bergamasco shepherd; cane da pastore bergamasco; bergamasco shepherd dog; bergamascos; bergamasco sheepdogs; bergamasco shepherds; bergamasco shepherd dogs | An Italian mountain dog whose coat felts into flat mats.
z | Pyrenean Shepherd | pyrenean sheepdog; berger des pyrenees; pyr shep; labrit; pyrenean shepherds; pyrenean sheepdogs; labrits | The small partner of the Great Pyrenees: it herds while the big dog guards.
z | Polish Lowland Sheepdog | PON; polski owczarek nizinny; polish sheepdog; polish lowland; polish lowland sheepdogs; polish sheepdogs | A shaggy Polish breed often shortened to PON.
z | Canaan Dog | canaan; canaan dogs; canaans | Israel's national dog, which most people see as a pariah type and not a herder.
z | Finnish Lapphund | lapphund; lappie; lapphunds; lappies | Herded reindeer, a job that few people picture for a dog.
z | Swedish Vallhund | vallhund; viking dog; vastgotaspets; vastgotaspitz; vallhunds; viking dogs; vastgotaspet; vastgotaspitzs | Looks like a gray corgi and moved cattle in Sweden.
z | Icelandic Sheepdog | icelandic dog; icelandic spitz; icelandic sheep dog; icelandic sheepdogs; icelandic dogs; icelandic sheep dogs; icelandic | Iceland's only native dog breed, and a rare sight elsewhere.
z | Norwegian Buhund | buhund; norwegian sheepdog; norsk buhund; buhunds; norwegian sheepdogs | A Norwegian farm spitz that often gets lost among other Nordic breeds.
z | Spanish Water Dog | perro de agua espanol; SWD; turco andaluz; spanish water dogs | People assume it is a gundog, but it herded sheep and goats too.
z | Portuguese Sheepdog | cao da serra de aires; portuguese shepherd; portuguese sheepdogs; portuguese shepherds | A long-haired Portuguese drover nicknamed the monkey dog.
z | Dutch Shepherd | hollandse herder; dutchie; dutch shepherd dog; dutch herder; dutch shepherds; dutchies; dutch shepherd dogs | A brindle working dog that is usually noticed in police units.
z | Entlebucher Mountain Dog | entlebucher; entlebucher sennenhund; entle; entlebuch cattle dog; entlebucher mountain dogs; entlebuchers; entles; entlebuch cattle dogs | The smallest Swiss mountain dog, bred to drive cattle.
z | Appenzeller Sennenhund | appenzeller; appenzell cattle dog; appenzeller mountain dog; appenzell mountain dog; appenzellers; appenzell cattle dogs; appenzeller mountain dogs; appenzell mountain dogs | A Swiss cattle dog that hides in the Bernese's shadow.
z | Lancashire Heeler | ormskirk heeler | A small English cattle dog that the AKC only fully recognized in 2024.
z | White Swiss Shepherd | berger blanc suisse; white shepherd; white german shepherd; white swiss shepherd dog; american white shepherd; white swiss shepherds; white shepherds; white german shepherds; white swiss shepherd dogs; american white shepherds; swiss shepherd | Often assumed to be just a white German Shepherd.
z | McNab | mcnab dog; mcnab shepherd; mcnab collie; mcnab border collie; mcnabs; mcnab dogs; mcnab shepherds; mcnab collies; mcnab border collies | A California ranch dog that is hardly known outside the West.
z | Koolie | australian koolie; german koolie; coolie; koolies; coolies; german coolie | An Australian working dog often mistaken for a merle Border Collie.
z | Australian Stumpy Tail Cattle Dog | stumpy; smithfield heeler; stumpy tail cattle dog; stumpy tail; stumpy tail heeler; australian stumpy tail cattle dogs; stumpies; stumpy tail cattle dogs | The naturally bobtailed cousin of the blue heeler.
z | Schapendoes | dutch schapendoes; dutch sheepdog; schapendoe; dutch sheepdogs | A shaggy Dutch breed whose name is hard to recall.
z | Texas Heeler | aussie heeler; cattle dog shepherd cross | A cattle dog and Aussie cross that is common on Texas ranches.
z | Hangin' Tree Cowdog | hanging tree cowdog; hangin tree; hangin tree cowdogs; hanging tree cowdogs | A modern American cow dog that ranchers know far better than vets.
z | Black Mouth Cur | black mouth cur dog; southern black mouth cur; black mouth cur dogs | People file it under hunting, but it also works cattle.
z | Blue Lacy | lacy dog; lacy; texas lacy; lacy dogs; lacies | The state dog of Texas, used on hogs and cattle.
z | Tibetan Terrier | tsang apso; tibetan terriers | Not a true terrier, and it once helped herders in Tibet.
z | Samoyed | samoyeds; sammy; samoyede; sammies; samoyedes | Better known for sledding and smiling, though it also herded reindeer.
z | Rottweiler | rottie; rottweilers; rotties | A former butcher's cattle drover that everyone now sees as a guard dog.
z | Giant Schnauzer | riesenschnauzer; munich schnauzer; riesenschnauzers | Drove Bavarian cattle to market long before its police career.
z | Bernese Mountain Dog | berner; bernese; berner sennenhund; bernese mountain dogs; berners; berneses | Thought of as a cart puller, though it moved cattle on Swiss farms too.
z | Greater Swiss Mountain Dog | swissy; greater swiss; grosser schweizer sennenhund; greater swiss mountain dogs; swissies; swiss mountain dog | A powerful farm dog that both pulled carts and drove cattle.
o | Kerry Blue Terrier | kerry blue; irish blue terrier; kerry blue terriers; irish blue terriers | An Irish farm terrier that did a little of everything, herding included.
o | Soft Coated Wheaten Terrier | wheaten terrier; wheaten; soft-coated wheaten; irish soft coated wheaten terrier; soft coated wheaten terriers; wheaten terriers; wheatens; soft coated wheatens; irish soft coated wheaten terriers | An all-purpose Irish farm dog that few people link with stock.
o | Schipperke | schipperkes; little shepherd; little shepherds | The FCI lists this little black Belgian with the sheepdogs, though most people picture a boat dog.
o | Bohemian Shepherd | chodsky pes; czech sheepdog; chodenhund; chodsky; bohemian shepherds; czech sheepdogs; chodenhunds; chodskies | A Czech breed that resembles a small, early German Shepherd.
o | Croatian Sheepdog | hrvatski ovcar; croatian shepherd; croatian shepherd dog; croatian sheepdogs; croatian shepherds; croatian shepherd dogs; croatian | A curly black herder that is seldom seen outside Croatia.
o | Catalan Sheepdog | gos d'atura catala; gos datura; catalan shepherd; perro de pastor catalan; catalan sheepdogs; catalan shepherds; catalan; gos | Barcelona chose one as its Olympic mascot, Cobi, in 1992.
o | Majorca Shepherd Dog | ca de bestiar; perro de pastor mallorquin; majorcan shepherd; mallorquin shepherd; mallorcan shepherd; majorca shepherd dogs; majorcan shepherds; mallorquin shepherds; mallorcan shepherds; majorca shepherd | An all-black farm dog from Spain's Balearic Islands.
o | Basque Shepherd Dog | euskal artzain txakurra; basque shepherd; basque sheepdog; basque shepherd dogs; basque shepherds; basque sheepdogs | A red Basque farm dog with little fame abroad.
o | Lapponian Herder | lapinporokoira; lapponian shepherd; lapland reindeer dog; reindeer herder; lapponian shepherds; lapland reindeer dogs; lapponian | Finland's dedicated reindeer worker, less known than the Lapphund.
o | Swedish Lapphund | svensk lapphund | One of Sweden's oldest breeds, and easy to confuse with the Finnish one.
o | Bouvier des Ardennes | ardennes cattle dog; bouvier ardennes; ardennes cattle dogs | A rough Belgian cattle dog that nearly vanished.
o | Welsh Sheepdog | ci defaid cymreig; welsh collie; welsh shepherd; welsh sheepdogs; welsh collies; welsh shepherds | Works by going around loose stock, and is rarely seen beyond Wales.
o | New Zealand Heading Dog | heading dog; eye dog; NZ heading dog; new zealand heading dogs; heading dogs; eye dogs; nz heading dogs | Moves sheep in silence with its eyes, as the Huntaway's quiet partner.
o | Smithfield | smithfield dog; tasmanian smithfield; smithfield collie; smithfields; smithfield dogs; smithfield collies | A bobtailed drover's dog that survives mainly in Tasmania.
o | Halls Heeler | hall's heeler | The nineteenth-century ancestor of today's Australian Cattle Dog.
o | Corsican Dog | cursinu; corsican cursinu; corsican dogs; cursinus; corsican | Corsica's brindle farm and hunting dog, recognized in France.
o | Majorero | perro majorero; presa majorero; bardino; majoreros; bardinos | A brindle goat dog from the Canary Islands.
o | Garafian Shepherd | pastor garafiano; garafiano shepherd; garafian shepherds; garafiano shepherds | A golden shepherd from the island of La Palma.
o | Leonese Sheepdog | carea leones; perro leones de pastor; leonese shepherd; leonese sheepdogs; leonese shepherds | A small merle herder from northwest Spain.
o | Can de Palleiro | galician shepherd; galician palleiro; galician shepherds | The farm dog of Galicia, close in looks to a shepherd dog.
o | Azores Cattle Dog | saint miguel cattle dog; cao de fila de sao miguel; fila de sao miguel; sao miguel cattle dog; azores cow dog; azores cattle dogs; saint miguel cattle dogs; sao miguel cattle dogs; azores cow dogs | A tough cow dog from a Portuguese island.
o | East European Shepherd | vostochnoevropejskaya ovcharka; byelorussian shepherd; east european sheepdog; east european shepherds; byelorussian shepherds; east european sheepdogs | A larger Soviet development of the German Shepherd.
o | King Shepherd | king shepherds | A modern large American shepherd that few registries accept.
o | Patagonian Sheepdog | ovejero magallanico; magellan sheepdog; barboucho; patagonian shepherd; patagonian sheepdogs; magellan sheepdogs; barbouchos; patagonian shepherds | Shaggy descendants of British dogs at the tip of South America.
o | Gaucho Sheepdog | ovelheiro gaucho; brazilian sheepdog; ovelheiro; gaucho sheepdogs; brazilian sheepdogs; ovelheiros | Brazil's own collie type, unknown to most people elsewhere.
o | Mantiqueira Shepherd | pastor da mantiqueira; policialzinho; mantiqueira shepherds; policialzinhos | A Brazilian mountain cattle dog with a small following.
o | Cumberland Sheepdog | cumberland sheep dog; cumberland sheepdogs; cumberland sheep dogs; cumberland | An extinct English breed that was absorbed into the Border Collie.
o | Old Welsh Grey | old welsh grey sheepdog; welsh grey sheepdog; old welsh grey sheepdogs; welsh grey sheepdogs | A shaggy Welsh type that has all but vanished.
o | Welsh Hillman | hillman; hillmans | An old Welsh upland dog that lived on through a few enthusiasts.
o | Armant | egyptian sheepdog; ermenti; hawara dog; armants; egyptian sheepdogs; hawara dogs | An Egyptian farm dog said to have European ancestors.
o | Lessinia and Lagorai Shepherd | pastore della lessinia e del lagorai; lagorai shepherd; lagorai; lessinia and lagorai shepherds; lagorai shepherds | A northeast Italian herder that its own country only recently took notice of.
o | Medimurje Shepherd Dog | small medimurje dog; medi; medimurje dog; mali medimurski pas; medimurje shepherd dogs; small medimurje dogs; medimurje dogs | A small Croatian yard dog that also moves stock.
o | Himalayan Sheepdog | bhotia; bhutia; bhote kukur; himalayan shepherd dog; himalayan sheepdogs; himalayan shepherd dogs | Mostly a guardian in Nepal and India, but also used to herd.
o | Romanian Carpathian Shepherd | carpathian shepherd dog; carpathian shepherd; romanian shepherd; romanian carpathian shepherds; carpathian shepherd dogs; carpathian shepherds; romanian shepherds; carpathian; romanian | Mainly a guardian, although shepherds use it with moving flocks.
o | Old German Herding Dog | tiger dog; harzer fuchs; altdeutscher schaferhund; altdeutsche hutehunde; old german sheepdog; schafpudel; strobel; gelbbacke; old german shepherd dog; altdeutscher hutehund; old german herding dogs; tiger dogs; old german sheepdogs; schafpudels; strobels; gelbbackes; old german shepherd dogs; old german shepherd; tiger; hutespitz | Regional German working dogs that predate the standardized shepherd.
o | Can de Chira | chira dog; chira dogs | A Galician farm dog that even Spanish fanciers rarely mention.
o | Cane Paratore | paratore; italian cane paratore; toccatore; paratores; toccatores | An Italian drover's dog that exists as a landrace.
o | Shiloh Shepherd | shiloh; shiloh shepherds; shilohs | An American giant developed from German Shepherds for size and a calm nature.
o | Standard Schnauzer | mittelschnauzer; standard schnauzers | A German farm dog that guarded, killed rats and helped drive stock.
o | Barbado da Terceira | barbado; terceira | A shaggy cattle and sheep dog from the Azores.
o | Savoy Sheepdog | berger de savoie; savoy; berger des savoie; savoy shepherd | A rare herder from the French Alps.
o | Nenets Herding Laika | nenets; reindeer herding laika; reindeer laika; nenets laika | Moves reindeer on the Siberian tundra and shares its roots with the Samoyed.
o | Stock cur | cur; cur dog; stock curs | Southern farm dogs that catch and push rough cattle.
o | Carea Manchego | manchego shepherd; carea | A sheepdog from La Mancha in central Spain.
o | Czechoslovakian Wolfdog | czech wolfdog; czechoslovakian vlcak; vlcak | FCI files it with the sheepdogs, though it was bred from wolves for border patrol.
o | Saarloos Wolfdog | saarloos; saarlooswolfhond; saarloos wolfhound | A Dutch wolf cross that sits in the FCI sheepdog section but does not herd.
q | Huntaway | new zealand huntaway; huntaways; NZ huntaway | This New Zealand sheepdog works by voice. It drives flocks across big hill country with a deep, steady bark.
x | Great Pyrenees | pyrenean mountain dog; pyrenees; kuvasz; komondor; maremma; maremma sheepdog; akbash; kangal; anatolian shepherd; anatolian shepherd dog; tibetan mastiff; caucasian shepherd; livestock guardian dog; polish tatra sheepdog; caucasian ovcharka; sarplaninac; estrela mountain dog; aidi; atlas mountain dog; atlas shepherd; south russian ovcharka; south russian shepherd; slovensky cuvac; slovak cuvac; central asian shepherd; spanish mastiff | A livestock guardian. It protects the flock instead of moving it.
x | Labrador Retriever | golden retriever; labrador; siberian husky; beagle; husky; poodle; doberman; hovawart | Not a herding breed.
`),
  prompt("dog-cough-cause", "A cause of coughing in dogs", "Airway, lung, heart, infectious or irritant. Organisms and specific diseases both count.", `
h | Kennel cough | infectious tracheobronchitis; canine infectious respiratory disease; CIRD; CIRDC; canine infectious respiratory disease complex; canine cough; ITB; infectious canine tracheobronchitis; canine tracheobronchitis; canine respiratory disease complex; tracheobronchitis; upper respiratory infection; URI; respiratory infection; CITRD; cold | The first thing vets suspect when a boarding dog starts honking.
h | Collapsing trachea | tracheal collapse; collapsed trachea; tracheomalacia; airway collapse; trachea collapse | The goose honk of a small older dog is a sound every clinic knows.
h | Congestive heart failure | heart failure; CHF; left sided heart failure; pulmonary edema; cardiogenic pulmonary edema; left heart failure; lung edema; fluid in the lungs; cardiac failure | Fluid in the lungs is a lesson learned early, so it comes up fast.
h | Pneumonia | bacterial pneumonia; bronchopneumonia; lung infection; pneumonitis; infectious pneumonia; lobar pneumonia; bacterial bronchopneumonia; pulmonary infection; pulmonary infiltrates; lung inflammation | An obvious lung infection, especially when the cough is wet and the dog feverish.
p | Heartworm disease | heartworm; heartworms; dirofilaria; dirofilaria immitis; HWD; dirofilariasis; dirofilariosis | The classic clever answer, since the worms mostly live in the lung arteries.
m | Bordetella | bordetella bronchiseptica; bordetellosis; bordetella infection | Known from the vaccine, though many people simply say kennel cough.
m | Chronic bronchitis | bronchitis; canine chronic bronchitis; COPD; chronic obstructive pulmonary disease; inflammatory airway disease; chronic airway disease; airway inflammation; bronchial disease | A daily cough for months in an older small dog, found by ruling out the rest.
m | Canine influenza | dog flu; canine flu; H3N8; H3N2; influenza; flu; CIV; canine influenza virus | Outbreaks make headlines, but most clinics rarely confirm a case.
m | Mitral valve disease | MMVD; myxomatous mitral valve disease; left atrial enlargement; mitral regurgitation; enlarged heart; endocardiosis; cardiomegaly; mitral insufficiency; valvular disease; degenerative valve disease; left mainstem bronchus compression; enlarged left atrium; mainstem bronchial compression; heart enlargement | The big left atrium sits under the airways, though its role in cough is debated.
m | Heart disease | cardiac disease; cardiac cough; heart condition; endocarditis; pericardial effusion; congenital heart disease; arrhythmia; heart murmur; PDA; patent ductus arteriosus | A good general answer that most people sharpen to heart failure.
m | Dilated cardiomyopathy | DCM; cardiomyopathy | Dobermans can cough once failure sets in, but weakness often comes first.
m | Lung cancer | lung tumor; primary lung tumor; pulmonary neoplasia; pulmonary carcinoma; lung mass; bronchogenic carcinoma; lung neoplasia; pulmonary adenocarcinoma; pulmonary mass; lung carcinoma; bronchial tumor; pulmonary tumor; pulmonary cancer; cancer of the lung; bronchoalveolar carcinoma; lung nodule; primary pulmonary neoplasia | Expected on the list for any old dog with a new cough.
m | Cancer | neoplasia; tumor; malignancy; neoplastic disease; mass | Correct in several places, from lung to heart base, but broad.
m | Metastatic lung disease | pulmonary metastasis; metastasis; lung metastases; lung metastasis; metastatic cancer; lung mets; mets; metastatic neoplasia; pulmonary metastases | Many dogs with spread to the lungs do not cough until late.
m | Allergies | allergy; allergic airway disease; asthma; allergic bronchitis; allergic pneumonitis; hypersensitivity; allergic respiratory disease; hypersensitivity pneumonitis; pollen; mold; mold spores | Owners say it often, though allergic dogs scratch more than they cough.
m | Foreign body | airway foreign body; foreign object; inhaled foreign body; bronchial foreign body; tracheal foreign body; something stuck in the throat; foreign bodies; tracheobronchial foreign body; choking; stick; bone; bone fragment | A sudden cough in a healthy dog makes a stuck object easy to imagine.
m | Aspiration pneumonia | aspiration; aspirated food; aspiration pneumonitis; inhaled vomit; aspiration of vomit; dysphagia | Follows vomiting, anesthesia or regurgitation, so it needs one extra step of thought.
m | Distemper | canine distemper; canine distemper virus; CDV | Vaccination has made it rare in many clinics, though its cough was once routine.
m | Smoke | smoke inhalation; cigarette smoke; secondhand smoke; second hand smoke; irritants; airborne irritants; inhaled irritant; dust; irritant; air pollution; fumes; pollution; wildfire smoke; tobacco smoke; irritant inhalation; environmental irritants; air quality; air freshener; chemical irritation; allergens; perfume; aerosol; vaping | An everyday irritant that clinicians ask about but seldom blame first.
m | Lungworm | lungworms; lung worm; lung worms; verminous pneumonia; parasitic pneumonia; parasitic bronchitis; crenosoma; crenosoma vulpis; fox lungworm; filaroides; filaroides hirthi; verminous bronchitis; lungworm infection; parasites; lung parasites; worms; nematodes; pulmonary nematodes; pulmonary parasites | A clear fit by name, but one that many regions seldom diagnose.
m | Viral infection | virus; viral respiratory infection; viral; viral pneumonia; respiratory virus | True for many short-lived coughs, but few dogs are tested to learn which one.
m | Bacterial infection | bacteria; bacterial respiratory infection; streptococcus; klebsiella; pasteurella; E coli; pseudomonas | A broad answer that covers everything from Bordetella to Strep zoo in shelters.
m | Lung disease | pulmonary disease; lower airway disease; respiratory disease; parenchymal disease; airway disease | A safe general answer that a clinician would immediately want narrowed.
m | Tracheal disease | tracheal irritation; tracheal inflammation; irritated trachea; trachea | Points at the right organ, since cough receptors are dense in the large airways.
z | Canine parainfluenza virus | parainfluenza; CPIV; parainfluenza virus; canine parainfluenza; CPI | The P in many vaccines, but seldom named by itself.
z | Canine adenovirus type 2 | adenovirus; canine adenovirus; CAV2; CAV-2; adenovirus 2; canine adenovirus 2 | Part of the core vaccine, yet people link adenovirus with hepatitis.
z | Mycoplasma | mycoplasma cynos; mycoplasmosis; mycoplasma pneumonia; mycoplasma canis | A kennel cough player that needs PCR to show itself.
z | Canine respiratory coronavirus | respiratory coronavirus; CRCoV; coronavirus; canine coronavirus | Different from the gut coronavirus, and unknown to many owners.
z | Laryngeal paralysis | lar par; larpar; geriatric onset laryngeal paralysis polyneuropathy; GOLPP; laryngeal disease; laryngeal dysfunction | Noisy breathing gets the attention, but coughing at meals is common.
z | Bronchiectasis | dilated bronchi | A scarred, widened airway that usually follows years of bronchitis.
z | Eosinophilic bronchopneumopathy | EBP; pulmonary infiltrates with eosinophils; PIE; eosinophilic pneumonia; eosinophilic bronchitis; eosinophilic lung disease; eosinophilic pneumonitis | An allergic-type lung disease that favors young Huskies.
z | Bronchomalacia | bronchial collapse; mainstem bronchus collapse; tracheobronchomalacia; collapsing bronchi | Collapse deeper than the trachea, usually found by endoscopy.
z | Pulmonary fibrosis | idiopathic pulmonary fibrosis; interstitial lung disease; westie lung disease; IPF; canine idiopathic pulmonary fibrosis; westie lung; interstitial fibrosis | Strongly tied to Westies, which breathe with crackles.
z | Fungal pneumonia | fungal infection; systemic mycosis; mycotic pneumonia; fungal disease; pulmonary mycosis; deep mycosis; fungal; fungus; pulmonary fungal infection; mycosis | Expected in the Ohio valley or Arizona, but easily missed elsewhere.
z | Blastomycosis | blasto; blastomyces; blastomyces dermatitidis | Dogs near Midwestern waterways get it, so travel history matters.
z | Coccidioidomycosis | valley fever; cocci; coccidioides; coccidioides immitis; coccidioides posadasii | Every Arizona vet says it at once, while others need a hint.
z | Histoplasmosis | histo; histoplasma; histoplasma capsulatum | Affects lungs and gut, so coughing is only part of the picture.
z | Pulmonary hypertension | high blood pressure in the lungs; cor pulmonale; PH | More often the result of lung disease than the first thing suspected.
z | Tracheal stenosis | hypoplastic trachea; tracheal hypoplasia; narrow trachea; narrowed trachea; tracheal stricture | Bulldogs are born with small tracheas, but noise comes to mind before cough.
z | Endotracheal intubation | intubation; intubation trauma; recent anesthesia; endotracheal tube irritation; post intubation tracheitis; anesthesia; endotracheal tube; ET tube irritation; recent intubation; tracheal intubation | A mild cough after surgery is common, and owners often call about it.
z | Pulling on collar | collar; collar pressure; leash pulling; tight collar; pulling on the leash; collar pulling; tracheal pressure; choke collar; pulling on leash | Easy to see on any walk, yet it rarely makes a formal list.
z | Megaesophagus | regurgitation; mega esophagus; esophageal disease; ME; esophageal dysfunction | The cough comes from aspirated food, so it takes a two-step answer.
z | Acid reflux | gastroesophageal reflux; GERD; GER; reflux; laryngopharyngeal reflux; esophageal reflux; heartburn; esophagitis | A recognized trigger in people that is still being studied in dogs.
z | Tracheal tumor | laryngeal tumor; laryngeal cancer; tracheal mass; tracheal cancer; laryngeal mass; tracheal neoplasia; tracheal granuloma | Tumors of the windpipe itself are rare.
z | Heart base tumor | chemodectoma; heart base mass; aortic body tumor | Pushes on the airway from below, mainly in flat-faced breeds.
z | Lymph node enlargement | hilar lymphadenopathy; tracheobronchial lymphadenopathy; enlarged lymph nodes; perihilar lymphadenopathy; tracheobronchial lymph node enlargement; lymphadenopathy; bronchial compression; airway compression; tracheal compression | Swollen nodes squeeze the main airways, a cause that needs an x-ray to see.
z | Lymphoma | pulmonary lymphoma; lymphosarcoma; mediastinal lymphoma | Usually presents as big nodes, with cough only if the chest is involved.
z | Pleural effusion | fluid around the lungs; pleural disease; chylothorax; pyothorax; hemothorax; pleuritis; pleurisy; empyema | Causes labored breathing far more than cough, so it comes up late.
z | Canine tuberculosis | tuberculosis; TB; mycobacterium; mycobacteriosis; mycobacterium bovis; mycobacterium tuberculosis | Rare in dogs, but owners and vets both know the disease from people.
z | Pulmonary contusion | bruised lung; bruised lungs; chest trauma; pulmonary hemorrhage; trauma; thoracic trauma; bleeding in the lungs; lung contusion; lung bleeding | A hit-by-car dog may cough blood, though breathing effort dominates.
z | Pulmonary thromboembolism | PTE; blood clot in lung; pulmonary embolism; pulmonary embolus; PE; pulmonary thromboembolus; PTEs | Sudden breathlessness is the usual sign, with cough a minor one.
z | Lung lobe torsion | LLT; twisted lung lobe; lung torsion | Deep-chested dogs and Pugs are typical, but few vets see many cases.
z | Lung abscess | pulmonary abscess; pulmonary cyst; pulmonary bulla; lung cyst; abscess | A walled-off infection that is uncommon enough to be forgotten.
z | Rhinitis | postnasal drip; post nasal drip; nasal discharge; sinusitis; rhinosinusitis; nasal disease | Mucus running back into the throat can set off a cough.
z | Tonsillitis | pharyngitis; sore throat; laryngitis; tracheitis; tonsil infection; laryngotracheitis; inflamed larynx; tonsillar disease | Throat inflammation often looks like gagging instead of a true cough.
z | Drowning | near drowning; water inhalation; water aspiration; inhaled water; submersion injury | The cause is obvious at the time, so it is seldom listed.
z | Dental disease | bad teeth; periodontal disease; oronasal fistula; dental infection; tooth | Bacteria from a bad mouth can be inhaled, or pass through a hole into the nose.
z | Bronchial capillariasis | capillaria; eucoleus; eucoleus aerophilus; capillaria aerophila; eucoleus aerophila; whipworm of the lungs; lung whipworm | A fox parasite that lives in the airway lining and is often missed on fecals.
z | French heartworm | angiostrongylus; angiostrongylus vasorum; angiostrongylosis | A major concern in Britain and Europe but not yet in most of the US.
z | Roundworm migration | roundworms; toxocara; larval migration; toxocara canis; roundworm; ascarids; ascarid migration; hookworm migration; hookworms; ancylostoma; puppy worms; strongyloides; larva migrans | Larvae cross a puppy's lungs and are coughed up, a neat life-cycle detail.
z | Brachycephalic airway syndrome | BOAS; brachycephalic syndrome; elongated soft palate; brachycephalic obstructive airway syndrome; BAS; everted laryngeal saccules; everted saccules | Snoring and gagging are the usual signs, but some affected dogs cough too.
z | Primary ciliary dyskinesia | ciliary dyskinesia; PCD; immotile cilia syndrome; kartageners syndrome; kartagener syndrome; immotile cilia | Young dogs with endless infections turn out to have faulty cilia.
z | Tracheal rupture | tracheal tear; tracheal avulsion; tracheal laceration; tracheal injury; tracheal trauma | Usually a bite wound or tube injury, where swelling under the skin leads.
z | Streptococcus zooepidemicus | strep zoo; streptococcus equi subspecies zooepidemicus; streptococcus equi zooepidemicus; hemorrhagic streptococcal pneumonia | A shelter outbreak germ that can kill within a day or two.
z | Noncardiogenic pulmonary edema | electric cord bite; electrocution; ARDS; acute respiratory distress syndrome; negative pressure pulmonary edema; neurogenic pulmonary edema; NCPE | Fluid without heart disease, for example after a puppy chews a cord.
z | Rodenticide poisoning | rodenticide; rat poison; coagulopathy; anticoagulant rodenticide; bleeding disorder; bleeding into the lungs; bleeding | Bleeding into the lungs or windpipe can show up first as a cough.
z | Excitement | exercise; barking; excited; exertion | It does not cause the disease, but it sets off a cough in a weak windpipe.
z | Obesity | overweight; being overweight; excess weight | Extra fat squeezes the chest and makes a collapsing trachea louder.
z | Nasal tumor | nasal cancer; sinus infection | Mucus dripping from the nose into the throat can start a cough.
o | Lung fluke | paragonimus; paragonimiasis; paragonimus kellicotti; lung flukes | Picked up by eating crayfish, so few dogs are ever exposed.
o | Nasal mites | pneumonyssoides; nasal mite; pneumonyssoides caninum; pneumonyssus caninum | Known for reverse sneezing, which owners often describe as a cough.
o | Canine herpesvirus | herpesvirus; canine herpes; CHV; CHV-1 | Kills newborn puppies, so its mild adult cough gets ignored.
o | Canine pneumovirus | pneumovirus; CnPnV | Found in shelter dogs in recent years and new to most clinicians.
o | Pneumocystis pneumonia | pneumocystis; pneumocystosis; pneumocystis carinii; pneumocystis canis; PCP | Seen in young Miniature Dachshunds and Cavaliers with weak immunity.
o | Cryptococcosis | cryptococcus; crypto; cryptococcus neoformans | Prefers the nose, brain and eyes over the lungs in dogs.
o | Aspergillosis | aspergillus; pulmonary aspergillosis; disseminated aspergillosis | Expected in the nose, and only rarely in a dog's lungs.
o | Bronchoesophageal fistula | broncho esophageal fistula; tracheoesophageal fistula; esophageal fistula; tracheoesophageal fistulas | An abnormal tunnel that makes a dog cough whenever it drinks.
o | Actinomycosis | actinomyces | Follows inhaled grass seeds, mostly in field dogs.
o | Bronchial grass awn | grass awn; foxtail; grass seed; inhaled grass seed; inhaled foxtail; plant awn; plant awn migration; foxtails | Sporting dogs inhale them at a run, well known in California and Australia.
o | Lipid pneumonia | mineral oil aspiration; lipoid pneumonia; hydrocarbon aspiration; mineral oil; gasoline aspiration; hydrocarbon pneumonitis | Results from oily liquids going down the wrong way.
o | Paraquat poisoning | paraquat; paraquat toxicity | A weedkiller that scars the lungs, but coughing is not its main sign.
o | Leptospirosis | lepto; leptospiral pulmonary hemorrhage; leptospira; leptospiral pulmonary hemorrhage syndrome | Can bleed into the lungs, though everyone watches the kidneys.
o | Pulmonary calcification | bronchial calcification; broncholithiasis; pulmonary mineralization; bronchial mineralization | Cushing's can stiffen the lungs, a link few people make.
o | Lymphomatoid granulomatosis | pulmonary granulomatosis; granulomatosis; granulomatous pneumonia; granulomatous lung disease; pulmonary lymphomatoid granulomatosis; granulomatous disease; pulmonary granuloma | A rare lung disease that sits between inflammation and lymphoma.
o | Histiocytic sarcoma | malignant histiocytosis; pulmonary histiocytic sarcoma; pulmonary histiocytosis | Often forms a big lung mass in Bernese and miniature Schnauzers.
o | Toxoplasmosis | toxoplasma; toxoplasma gondii | Lung disease is possible, but muscle and brain signs come first.
o | Rocky Mountain spotted fever | RMSF; rickettsia; rickettsial disease | Inflamed vessels leak into the lungs, a minor part of a severe illness.
o | ACE inhibitor | enalapril; ACE inhibitors | A famous side effect in people that is rarely blamed in dogs.
o | Potassium bromide | bromide; KBr | Lung inflammation is well known in treated cats and only suspected in dogs.
o | Pulmonary eosinophilic granulomatosis | eosinophilic granuloma; eosinophilic pulmonary granulomatosis | Forms lung nodules, sometimes in dogs that also have heartworm.
o | Diaphragmatic hernia | hiatal hernia; diaphragm hernia; hernia | Organs in the chest cause hard breathing, with cough an occasional extra.
o | Pneumothorax | collapsed lung; atelectasis | Air around the lung limits breathing more than it triggers cough.
o | Mediastinal mass | thymoma; thymic mass; thymic tumor; mediastinal tumor; cranial mediastinal mass; thyroid tumor; thyroid carcinoma; thyroid mass | A mass in the front of the chest or neck can press on the trachea.
o | Plague | yersinia pestis; pneumonic plague; bubonic plague | A western wildlife disease in which a coughing dog can endanger people.
o | Nocardiosis | nocardia | A soil bacterium that causes stubborn chest infection in outdoor or weakened dogs.
o | Cushing's disease | hyperadrenocorticism; cushings syndrome; HAC | Brings airway calcification, clots and infection risk, but thirst gets the attention.
o | Neosporosis | neospora; neospora caninum | Known for stiff-legged puppies, and only rarely for lung disease.
o | Ehrlichiosis | ehrlichia; tick-borne disease; ehrlichia canis; anaplasmosis | A tick infection in which cough is a minor and variable sign.
o | Uremic pneumonitis | kidney failure; uremia; renal failure | Severe kidney failure can inflame the lungs, a link few people make.
o | Esophageal stricture | vascular ring anomaly; esophageal obstruction | Food that cannot go down may end up in the airway.
o | COVID-19 | SARS-CoV-2; covid | Dogs can catch it from people, but few get more than mild signs.
q | Tracheal worm | oslerus; oslerus osleri; filaroides osleri; oslerus infection; oslerosis; tracheal worms; tracheobronchial worm | This worm lives in small nodules right where the windpipe splits. Endoscopy shows them as bumps on the airway wall.
x | Feline asthma | feline bronchial asthma; FeLV; FIV; aelurostrongylus; feline calicivirus; feline herpesvirus | That is a disease of cats.
x | Strangles | equine asthma; heaves; bovine respiratory disease; shipping fever | That is a disease of horses or cattle.
x | Gapeworm | syngamus; air sac mites; syngamus trachea | That is a parasite of birds.
x | Reverse sneezing | reverse sneeze; backwards sneezing | That is a noisy inhale that people mistake for a cough, not a cause of one.
`),
  prompt("horse-infectious-disease", "An infectious disease of horses", "Bacterial, viral, fungal or parasitic. Pathogen names count, and foals are included.", `
h | Strangles | streptococcus equi; strep equi; bastard strangles; streptococcus equi equi; equine distemper; streptococcus; strep | The abscessed throat and strict quarantine make it the one every horse person knows.
h | Equine influenza | influenza; flu; equine flu; EIV; H3N8 | A routine show-horse vaccine keeps it at the front of everyone's mind.
h | West Nile virus | west nile; west nile fever; WNV; west nile encephalitis | Its sweep across the US from 1999 made it a core vaccine.
h | Tetanus | lockjaw; clostridium tetani | Horses are famously sensitive, so every wound raises the question.
h | Rabies | rabies virus | Rare in horses, but the core vaccine and the human risk keep it in mind.
p | Equine infectious anemia | EIA; swamp fever; equine infectious anemia virus; EIAV; coggins; coggins disease | Every traveling horse needs a Coggins test, so this is the answer people are proud of.
m | Equine herpesvirus | EHV-1; EHV1; rhinopneumonitis; rhino; equine herpesvirus 1; equine herpesvirus 4; EHV; EHV-4; equine rhinopneumonitis; equine herpes; herpesvirus; herpes; viral abortion; EHV4; equine viral rhinopneumonitis | Goes by so many names that people hesitate over which to type.
m | Equine herpesvirus myeloencephalopathy | EHM; neurologic herpes; neurologic EHV; equine herpes myeloencephalopathy; neurologic EHV-1; neurotropic herpes | The neurologic form that closes showgrounds when it appears.
m | Equine protozoal myeloencephalitis | EPM; sarcocystis neurona; opossum disease; neospora hughesi; sarcocystis; possum disease | The opossum disease is a leading suspect in a wobbly American horse.
m | Potomac horse fever | PHF; neorickettsia risticii; equine monocytic ehrlichiosis; equine neorickettsiosis; neorickettsia; equine ehrlichial colitis; neorickettsia findlayensis | Tied to rivers and mayflies, and to severe laminitis.
m | Eastern equine encephalitis | EEE; triple E; sleeping sickness; eastern equine encephalomyelitis; eastern encephalitis; EEEV | Known as the deadliest of the mosquito-borne brain infections.
m | Western equine encephalitis | WEE; western equine encephalomyelitis; WEEV; western encephalitis | Still in the vaccine, although North America rarely sees it now.
m | Equine encephalitis | encephalitis; encephalomyelitis; viral encephalitis; equine encephalomyelitis; arboviral encephalitis; equine encephalitides | A general term that most people split into eastern, western and West Nile.
m | Rhodococcus equi pneumonia | rhodococcus; rhodococcus equi; R equi; foal pneumonia; rattles; prescottella equi; rhodococcosis | Any foal over a month old with pneumonia brings it to mind on breeding farms.
m | Botulism | clostridium botulinum; shaker foal syndrome; shaker foal; forage poisoning | Known from round bales and shaker foals, especially in Kentucky.
m | Pigeon fever | dryland distemper; corynebacterium pseudotuberculosis; false strangles; ulcerative lymphangitis; dryland strangles; corynebacterium | Chest abscesses make it vivid in the West, but it is spreading elsewhere.
m | Lyme disease | borrelia burgdorferi; borreliosis; borrelia; lyme borreliosis; neuroborreliosis | A constant debate in the Northeast, where many healthy horses test positive.
m | Salmonellosis | salmonella; salmonella typhimurium; salmonella enterocolitis | The hospital outbreak everyone fears, though people often just say colitis.
m | Rain rot | dermatophilosis; rain scald; dermatophilus; dermatophilus congolensis; mud fever; streptothricosis; mud rash; pastern dermatitis; scratches; greasy heel; dew poisoning | So common that owners treat it as a nuisance and not an infection.
m | Ringworm | dermatophytosis; trichophyton; trichophyton equinum; microsporum; dermatophyte; tinea; girth itch; microsporum gypseum | Shared tack spreads it, but people think of cats and cattle first.
m | Thrush | fusobacterium; fusobacterium necrophorum; hoof thrush | The smelly hoof is familiar, but few people count it as an infection.
m | Leptospirosis | lepto; leptospira; leptospira pomona; leptospira interrogans | Linked with moon blindness and abortion, though dogs own the name.
m | Pneumonia | pleuropneumonia; shipping fever; bacterial pneumonia; pleuritis; transport pneumonia; pleurisy; respiratory infection; lung infection; bronchopneumonia; pulmonary abscess | Long trailer rides are a known trigger, but the term covers many germs.
m | Internal parasites | worms; parasites; strongyles; intestinal parasites; strongyle; helminths; helminthiasis; strongylosis; worm infestation; gut worms | Every horse has some, so people may not think of them as a disease.
m | Small strongyles | cyathostomins; cyathostomes; cyathostominosis; cyathostomiasis; small redworm; redworm; larval cyathostominosis; small red worms | The main target of modern deworming plans, known to most equine vets.
z | Equine viral arteritis | EVA; equine arteritis virus; EAV; viral arteritis; pinkeye fever | Stallions can carry it silently, so breeders know it better than riders.
z | Anaplasmosis | equine granulocytic anaplasmosis; anaplasma phagocytophilum; anaplasma; EGA; equine granulocytic ehrlichiosis; equine ehrlichiosis; EGE; ehrlichia equi; ehrlichiosis; ehrlichia | A tick fever that is easily mistaken for a virus.
z | Venezuelan equine encephalitis | VEE; venezuelan equine encephalomyelitis; VEEV | Reached Texas in 1971, and has stayed south of the border since.
z | Contagious equine metritis | CEM; taylorella equigenitalis; taylorella | A venereal infection that drives strict import testing of breeding stock.
z | Metritis | endometritis; uterine infection; bacterial endometritis; septic metritis; infectious endometritis | Breeding vets treat it weekly, but others leave it out.
z | Piroplasmosis | equine piroplasmosis; babesia caballi; theileria equi; babesiosis; babesia; babesia equi; equine babesiosis; theileriosis; theileria | A blood parasite that keeps many foreign horses from entering the US.
z | Glanders | burkholderia mallei; farcy; malleus | An ancient war-horse disease that also infects people.
z | African horse sickness | AHS; african horse sickness virus; AHSV; dunkop | Kills most horses it infects, but has never reached North America.
z | Vesicular stomatitis | VS; VSV; vesicular stomatitis virus; sore mouth | Blisters close down southwestern shows every few summers.
z | Hendra virus | hendra; HeV; hendra virus infection; equine morbillivirus | An Australian bat virus that has killed vets and horses alike.
z | Japanese encephalitis | JEV; japanese encephalitis virus; japanese B encephalitis | Vital in Asia and now Australia, but remote to most American vets.
z | Clostridial colitis | clostridium difficile; clostridium perfringens; clostridioides difficile; clostridial enterocolitis; colitis X; C diff; C perfringens; clostridial diarrhea; clostridial enteritis | Often blamed when antibiotics upset a horse's gut.
z | Infectious colitis | colitis; enterocolitis; bacterial colitis; enteritis; infectious diarrhea | Describes the diseased gut, leaving the germ still to be named.
z | Clostridial myositis | gas gangrene; malignant edema; clostridial myonecrosis; clostridium septicum; clostridium sordellii; clostridium chauvoei; clostridial myonecrosis; blackleg | Can follow a muscle injection, which is why vets avoid some of them.
z | Tyzzer's disease | clostridium piliforme; tyzzers; bacillus piliformis | Kills young foals so fast that many cases are found on necropsy.
z | Lawsonia | lawsonia intracellularis; equine proliferative enteropathy; EPE; proliferative enteropathy; lawsoniosis | Thickens the gut of weanlings, but is better known in pigs.
z | Rotavirus | rotaviral diarrhea; foal scours; foal diarrhea; rotaviral enteritis; equine rotavirus; rotavirus B | The usual viral cause of foal diarrhea, known on breeding farms.
z | Equine coronavirus | coronavirus; ECoV; equine enteric coronavirus | Recognized fairly recently as a cause of fever and mild gut upset in adults.
z | Neonatal sepsis | septicemia; sepsis; foal septicemia; bacteremia; blood poisoning; neonatal septicemia | The top worry in a weak newborn foal, but not a germ with a name.
z | Joint ill | septic arthritis; joint infection; infectious arthritis; joint sepsis; septic joint; navel and joint ill; infected joint | Swollen joints in a lame foal, usually spread from the navel.
z | Osteomyelitis | septic physitis; septic osteitis; bone infection; infectious osteitis; septic pedal osteitis | Named as a complication of another infection more often than by itself.
z | Actinobacillosis | sleepy foal disease; actinobacillus equuli; actinobacillus; shigellosis; actinobacillus equuli infection | An old name for a rapid kidney and joint infection in newborns.
z | Foal E. coli infection | e coli; escherichia coli; colibacillosis; coliform infection | A frequent culprit in foal sepsis that people think of in calves.
z | Guttural pouch mycosis | guttural pouch infection; aspergillus; aspergillosis; fungal infection of the guttural pouch; guttural pouch fungal infection; emericella nidulans | Fungus on an artery can cause a fatal nosebleed, which is a surgeon's nightmare.
z | Guttural pouch empyema | empyema; chondroids | A pus-filled pouch that often stays after strangles.
z | Fungal keratitis | keratomycosis; ulcerative keratitis; infected corneal ulcer; equine keratomycosis; mycotic keratitis; bacterial keratitis; fungal ulcer; keratitis; infectious keratitis | A sight-threatening eye infection of warm, humid regions.
z | Pythiosis | swamp cancer; pythium; pythium insidiosum; florida horse leeches; kunkers; bursattee; phycomycosis; leeches | Gulf Coast vets know its gritty kunkers, and others rarely see it.
z | Sporotrichosis | sporothrix; sporothrix schenckii; rose gardeners disease | Beads of nodules climb the leg, though cats are the bigger worry today.
z | Equine sarcoid | sarcoid; bovine papillomavirus; sarcoids; BPV; bovine papillomavirus infection | Bovine papillomavirus drives it, so a skin tumor counts as infectious.
z | Papillomatosis | warts; papilloma; viral papilloma; papillomavirus; equine papillomavirus; aural plaques; ear plaques; milk warts; grass warts | Young horses get muzzle warts that vanish by themselves.
z | Coital exanthema | equine coital exanthema; EHV-3; EHV3; equine herpesvirus 3; genital herpes; genital horse pox | A herpes of the breeding shed that heals within weeks.
z | Anthrax | bacillus anthracis | Horses do get it, but everyone thinks of cattle.
z | Tuberculosis | TB; mycobacterium bovis; mycobacterium avium; mycobacterium; mycobacteriosis; avian tuberculosis | Horses resist it well, so it is a textbook entry.
z | Brucellosis | brucella; brucella abortus; bangs disease | Older vets connect it with draining withers and shared cattle pasture.
z | Listeriosis | listeria; listeria monocytogenes | A silage disease of ruminants that only rarely strikes horses.
z | Bacterial folliculitis | staphylococcus; staph; MRSA; pyoderma; staph infection; staphylococcus aureus; staphylococcal dermatitis; skin infection; methicillin resistant staphylococcus aureus; saddle sores; saddle boils | Everyday skin and leg infections are easy to forget as named diseases.
z | Hoof abscess | foot abscess; abscess; subsolar abscess; pus in the foot; gravel; sole abscess | A bacterial infection hidden inside a lameness.
z | Ascarid infection | parascaris; ascarids; roundworms; parascaris equorum; roundworm; ascariasis; parascaris univalens | A worm of foals that can block the gut after deworming.
z | Tapeworm infection | tapeworms; anoplocephala; anoplocephala perfoliata; tapeworm; tapeworm infestation; cestodiasis | A quiet cause of colic that standard fecal tests often miss.
z | Bots | bot flies; gasterophilus; bot fly larvae; gasterophilosis; bot; gasterophilus intestinalis; bot fly | Yellow eggs on the legs are familiar, while the disease itself is mild.
z | Pinworms | oxyuris; oxyuris equi; pinworm; oxyuriasis | An itchy tail gives it away, though many suspect lice or allergy.
z | Lice | pediculosis; louse; bovicola; damalinia; haematopinus; werneckiella; lice infestation; haematopinus asini | A winter coat problem that quickly shows on poorly kept horses.
z | Mange | mites; chorioptic mange; sarcoptic mange; chorioptes; psoroptic mange; leg mange; scabies; sarcoptes; psoroptes; leg mites; feather mites; demodex; demodicosis | Draft horses with feathered legs get it, but riding-horse owners rarely do.
z | Lungworm | dictyocaulus; dictyocaulus arnfieldi; lungworms | Donkeys carry it silently and pass it to horses that share pasture.
z | Summer sores | habronemiasis; habronema; cutaneous habronemiasis; draschia; habronema muscae | Fly-borne stomach worm larvae that stray into wounds.
z | Onchocerciasis | onchocerca; neck threadworm; onchocerca cervicalis; neck threadworms | Common before ivermectin, and now largely a history lesson.
z | Threadworms | strongyloides; strongyloides westeri; threadworm; strongyloidosis; strongyloidiasis | Passed through milk to foals, and usually without signs.
z | Liver fluke | fasciola; fasciola hepatica; fascioliasis; liver flukes; fasciolosis; fluke; flukes | Horses near wet cattle or sheep pasture can catch it.
z | Cryptosporidiosis | cryptosporidium; crypto; cryptosporidium parvum | More a calf disease, but it also strikes foals and their handlers.
z | Equine rhinitis virus | rhinitis virus; equine rhinovirus; ERAV; ERBV; equine rhinitis A virus; equine rhinitis B virus; erbovirus | A mild respiratory virus overshadowed by flu and herpes.
z | Equine adenovirus | adenovirus; equine adenovirus 1 | Remembered for killing Arabian foals that lack an immune system.
z | Streptococcus zooepidemicus infection | streptococcus zooepidemicus; strep zoo; streptococcus equi zooepidemicus; strep zooepidemicus | A normal resident that turns on stressed horses, and is confused with strangles.
z | Mastitis | udder infection | Common in cows, so people forget that mares get it too.
z | Placentitis | infectious placentitis; bacterial abortion; infectious abortion; nocardioform placentitis; ascending placentitis | A leading infectious cause of late abortion that breeding vets screen for.
z | Peritonitis | infectious peritonitis; septic peritonitis; abdominal infection | A belly infection that usually follows another problem.
z | Theiler's disease | equine parvovirus hepatitis; equine parvovirus; serum hepatitis; EqPV-H; hepatitis; equine serum hepatitis; acute hepatic necrosis; viral hepatitis; parvovirus; parvo | Long a mystery after antiserum use, and now linked with a parvovirus.
z | Canker | hoof canker; equine canker | A foul overgrowth of the frog that few younger vets have treated.
z | White line disease | seedy toe; onychomycosis | A crumbling hoof wall invaded by bacteria and fungi, which farriers find first.
z | Large strongyles | bloodworms; strongylus vulgaris; bloodworm; verminous arteritis; strongylus; strongylus edentatus | The feared artery-damaging worm of the past, now uncommon on dewormed farms.
z | Cellulitis | lymphangitis; big leg; septic cellulitis; fat leg | A hugely swollen hind leg, which owners know as big leg disease.
z | Navel ill | navel infection; omphalophlebitis; umbilical infection; infected umbilicus; patent urachus infection; umbilical abscess; omphalitis | The infected stump that horse breeders dip to prevent.
z | Sinusitis | sinus infection; paranasal sinusitis; bacterial sinusitis | One-sided nasal discharge, often traced to a bad tooth.
z | Uveitis from leptospirosis | moon blindness; equine recurrent uveitis; leptospiral uveitis; ERU; recurrent uveitis | Often triggered by Leptospira, though the eye disease itself is immune-driven.
z | Conjunctivitis | pinkeye; pink eye; eye infection; infectious keratoconjunctivitis | Runny eyes are usually blamed on flies and dust, not on germs.
z | Proximal enteritis | duodenitis proximal jejunitis; DPJ; anterior enteritis | Suspected to be clostridial, but the cause is still argued.
z | Bacterial meningitis | septic meningitis; meningoencephalitis | Seen mostly in septic foals, so it is rarely a first answer.
z | Wound infection | infected wound; bacterial skin infection | Horses injure their legs so often that every barn has seen one.
z | Septic tenosynovitis | infected tendon sheath; synovial sepsis | A small puncture near a tendon sheath can become an emergency.
z | Fungal infection | fungal; fungus; mycosis | A group word for ringworm, eye fungus and the deeper kinds.
z | Bacterial infection | bacteria; bacterial | A broad answer that names no germ.
z | Viral infection | virus; viral | A broad answer when fever and cough sweep through a barn.
o | Surra | trypanosoma evansi; trypanosomiasis; trypanosomosis; mal de caderas; nagana; trypanosoma; trypanosoma brucei | Biting flies spread it through Asia, Africa and South America.
o | Epizootic lymphangitis | histoplasma farciminosum; histoplasmosis; equine histoplasmosis; histoplasma capsulatum farciminosum; african farcy; pseudofarcy | A fungal disease of working horses, seen mostly in Ethiopia.
o | Borna disease | borna; bornavirus; borna disease virus | A central European brain infection carried by shrews.
o | Getah virus | getah; getah virus infection; getah fever | A mosquito-borne fever that appears on Japanese training farms.
o | Ross River virus | ross river; ross river fever | Causes sore joints in Australian horses and people.
o | Murray Valley encephalitis | murray valley encephalitis virus; MVE; MVEV | An Australian relative of West Nile that flares in wet summers.
o | Louping ill | tick-borne encephalitis; louping ill virus; TBE; tick borne encephalitis | A sheep disease of British hills that occasionally reaches a horse.
o | Horsepox | horse pox; equine poxvirus | Nearly gone from the wild, yet it may have helped make early smallpox vaccine.
o | Equine encephalosis | equine encephalosis virus; EEV | A mostly mild midge-borne virus of southern Africa.
o | Equine multinodular pulmonary fibrosis | EMPF; equine herpesvirus 5; EHV-5; EHV5 | A scarring lung disease that is strongly associated with a herpesvirus.
o | Asinine herpesvirus | EHV-2; equine herpesvirus 2; EHV2; asinine herpesvirus 5; donkey herpesvirus | Found in many horses and donkeys, with an unclear role in illness.
o | Nipah virus | nipah | Horses fell ill in a Philippine outbreak, a fact few people know.
o | Melioidosis | burkholderia pseudomallei; pseudoglanders | A tropical soil infection related to glanders.
o | Coccidioidomycosis | valley fever; coccidioides; cocci | A desert fungus that causes abscesses and abortion in some horses.
o | Cryptococcosis | cryptococcus; cryptococcus gattii; cryptococcus neoformans | Western Australian horses get it near certain gum trees.
o | Blastomycosis | blastomyces; blasto | Extremely rare in horses, unlike in dogs.
o | Zygomycosis | conidiobolomycosis; conidiobolus; basidiobolus; basidiobolomycosis; entomophthoromycosis; conidiobolus coronatus | Forms fungal lumps in the nostrils that resemble pythiosis.
o | Candidiasis | candida; thrush of the mouth; yeast infection | A yeast overgrowth of sick foals on antibiotics.
o | Phaeohyphomycosis | eumycotic mycetoma; mycetoma; maduromycosis | Dark skin nodules caused by pigmented molds.
o | Pneumocystis pneumonia | pneumocystis; pneumocystis carinii; pneumocystosis | Strikes foals with weak immunity, often beside Rhodococcus.
o | Q fever | coxiella burnetii; coxiella; coxiellosis | Horses may carry it, but it is a goat and sheep topic.
o | Tularemia | francisella tularensis; francisella | Recorded in horses only a handful of times.
o | Halicephalobus infection | halicephalobus; halicephalobus gingivalis; micronema deletrix; micronemiasis; verminous encephalitis; halicephalobiasis | A soil worm that invades the brain and is found after death.
o | Setariasis | setaria; setaria equina; setaria digitata; kumri | A belly worm whose larvae sometimes stray into the spinal cord or eye.
o | Parafilariasis | parafilaria; parafilaria multipapillosa; bloody sweat; summer bleeding | Makes horses appear to sweat blood in summer.
o | Eyeworm | thelazia; thelazia lacrymalis; eye worm; eyeworms | Lives in the tear ducts, usually without anyone noticing.
o | Echinococcosis | hydatid disease; echinococcus; echinococcus equinus; hydatid cyst; hydatid cysts | Horses host their own Echinococcus species, usually found by chance.
o | Trichinellosis | trichinella; trichinosis; trichinella spiralis | Horse meat has caused human outbreaks in France and Italy.
o | Besnoitiosis | besnoitia; besnoitia bennetti | Pinpoint skin cysts that are seen mostly in donkeys.
o | Giardiasis | giardia; giardia duodenalis | Turns up in foal fecals but is seldom the culprit.
o | Klossiellosis | klossiella equi; klossiella | A kidney protozoan that is almost always harmless.
o | Aeromonas infection | aeromonas; aeromonas colitis | Cultured from some diarrheic horses, though blame is uncertain.
o | Klebsiella infection | klebsiella; klebsiella pneumoniae; klebsiella metritis | Some capsule types spread by breeding, a detail for reproduction vets.
o | Enterococcal diarrhea | enterococcus; enterococcus durans | Isolated from foals with scours, but rarely tested for.
o | Mycoplasma infection | mycoplasma; mycoplasma felis; mycoplasma equirhinis | An uncommon cause of chest infection in horses.
o | Erysipelas | erysipelothrix; erysipelothrix rhusiopathiae | Everyone thinks of pigs, though horses are occasionally affected.
o | Equine spirochetal dermatitis | treponema; digital dermatitis | Spiral bacteria better known from cattle hooves.
o | Screwworm | myiasis; screwworm myiasis; cochliomyia hominivorax; new world screwworm; fly strike; maggots; maggot infestation; screwworms; wohlfahrtia | Its northward return through Mexico has put it back in the news.
o | Tick infestation | ticks; tick paralysis; spinose ear tick; otobius megnini; otobius; ear ticks; tick | Ear ticks can make a horse look colicky or stiff.
o | Chiggers | trombiculosis; harvest mites; trombiculiasis; straw itch mites; harvest mite; trombicula | A brief seasonal itch on the muzzle and legs.
o | Purpura hemorrhagica | purpura; streptococcal vasculitis | An immune reaction after strangles, so it is infectious only at one remove.
o | St. Louis encephalitis | st louis encephalitis virus; SLE; SLEV | A human mosquito disease that infects horses without obvious illness.
o | California serogroup encephalitis | california encephalitis; snowshoe hare virus; main drain virus; cache valley virus; bunyavirus; jamestown canyon virus | Mosquito-borne bunyaviruses that seldom get tested for in horses.
o | Highlands J virus | highlands j | An American bird virus close to WEE that has been found in a few horses.
o | Powassan virus | powassan; powassan encephalitis | A tick-borne brain virus with only scattered horse reports in Canada.
o | Uasin Gishu disease | uasin gishu; uasin gishu virus | A poxvirus skin disease of horses in Kenya and nearby highlands.
o | Molluscum contagiosum | equine molluscum contagiosum | A human skin virus that produces small waxy bumps in the odd horse.
o | Coccidiosis | eimeria leuckarti; coccidia; eimeria | Large brown cysts in foal fecals that rarely mean disease.
o | Neosporosis | neospora caninum; neospora | A cattle abortion parasite whose cousin can mimic EPM.
o | Toxoplasmosis | toxoplasma; toxoplasma gondii | Horses often carry antibodies but almost never fall ill.
o | Campylobacteriosis | campylobacter; campylobacter jejuni | A gut bacterium found in some foals but seldom blamed.
o | Pseudomonas infection | pseudomonas; pseudomonas aeruginosa | Shows up in eye ulcers and stubborn uterine infections.
o | Bacteroides infection | bacteroides fragilis; bacteroides; enterotoxigenic bacteroides fragilis | An anaerobe tied to some foal diarrhea and lung abscesses.
o | Malassezia dermatitis | malassezia; malassezia equina | A yeast that makes some mares rub their tails.
o | Kunjin virus | kunjin; kunjin virus infection | The Australian strain of West Nile virus, which sickened many horses in 2011.
o | Quittor | infection of the lateral cartilage; septic lateral cartilage | An old farrier's word for an infected cartilage in the foot.
o | Fistulous withers | poll evil; supraspinous bursitis; septic supraspinous bursitis | An infected bursa over the withers, a sight from the carriage era.
o | Equine hepacivirus | hepacivirus; nonprimate hepacivirus; NPHV | A horse relative of human hepatitis C that usually causes little trouble.
o | Chlamydial infection | chlamydia; chlamydiosis; chlamydia psittaci; psittacosis | This parrot germ has been tied to lost pregnancies in Australian mares.
o | Torovirus | equine torovirus; berne virus | Found by chance in a Swiss horse and first named Berne virus.
o | Stomach hairworm | trichostrongylus axei; trichostrongylus; trichostrongylosis | Horses pick it up when they share grazing with cattle and sheep.
o | Peruvian horse sickness | peruvian horse sickness virus; elsey virus | An insect-borne nervous disease known from Peru and northern Australia.
o | Shuni virus | shuni | An African insect-borne virus found in horses with nervous signs.
o | Middelburg virus | middelburg | An African mosquito virus found in horses with fever or nervous signs.
o | Cystitis | UTI; urinary tract infection; bladder infection; pyelonephritis | Uncommon in horses, and usually secondary to stones or a weak bladder.
o | Endocarditis | bacterial endocarditis; pericarditis; infected heart valve | A rare heart infection that hides behind fever and weight loss.
o | Leishmaniasis | leishmania; leishmania martiniquensis | Sand flies or midges give a few horses skin nodules.
o | Trypanosoma cruzi infection | chagas disease; chagas; trypanosoma cruzi | The kissing-bug parasite has turned up in horses in Texas.
q | Dourine | trypanosoma equiperdum; covering sickness; mal du coit | Unlike its fly-borne relatives, this trypanosome passes directly between horses during mating.
x | Laminitis | founder; colic; navicular disease; cushings disease; PPID; tying up; exertional rhabdomyolysis; equine metabolic syndrome; heaves; equine asthma; wobbler syndrome; gastric ulcers; COPD; recurrent airway obstruction | A common horse problem, but not an infection.
x | Foot and mouth disease | FMD; bluetongue; bovine viral diarrhea; BVD; distemper; caprine arthritis encephalitis | Horses do not get this disease.
x | Neonatal isoerythrolysis | dummy foal; neonatal maladjustment syndrome; HYPP; severe combined immunodeficiency; SCID; failure of passive transfer; HERDA; PSSM | That is an immune, genetic or birth problem, not an infection.
`),
  prompt("vaccine-preventable-animal-disease", "A disease that animals are vaccinated against", "Any species and country, current or past vaccines. Pathogen names count.", `
h | Rabies | rabies virus; hydrophobia | Often the only pet vaccine required by law, so everyone says it.
h | Parvovirus | parvo; canine parvovirus; CPV; canine parvo; canine parvoviral enteritis; CPV-2 | The puppy killer that sells puppy shots better than any lecture.
h | Distemper | canine distemper; CDV; canine distemper virus | The D in the puppy vaccine, known to every tech.
h | Kennel cough | bordetella; bordetella bronchiseptica; infectious tracheobronchitis; canine infectious respiratory disease; bordetellosis; ITB; bronchitis | Boarding kennels demand it, so owners know it well.
h | Feline leukemia | FeLV; feline leukemia virus; feline leukemia virus infection | A standard talk at every kitten visit.
p | Anthrax | bacillus anthracis; splenic fever | Pasteur's public sheep trial in 1881 made it the history buff's pick.
m | Leptospirosis | lepto; leptospira; leptospira interrogans; leptospira hardjo; leptospira pomona; lepto pomona; hardjo; pomona | Now a recommended core vaccine for dogs in North America.
m | Lyme disease | lyme; borreliosis; borrelia burgdorferi; borrelia; lyme borreliosis | A routine shot in tick country and rarely discussed elsewhere.
m | Canine influenza | dog flu; canine flu; canine influenza virus; H3N8; H3N2; CIV | Known from boarding outbreaks, but fewer dogs actually get the vaccine.
m | Infectious canine hepatitis | adenovirus; canine adenovirus; CAV-1; canine hepatitis; CAV-2; canine adenovirus 1; canine adenovirus 2; adenovirus 1; adenovirus 2; hepatitis; adenovirus type 2; ICH | Hides behind the letter A in the combination shot.
m | Parainfluenza | canine parainfluenza; CPIV; canine parainfluenza virus; parainfluenza virus | The final P in DHPP that people forget to spell out.
m | Panleukopenia | feline distemper; feline panleukopenia; FPV; feline parvovirus; feline parvo; panleuk; feline panleukopenia virus; FPLV | A core cat vaccine whose long name slows people down.
m | Feline herpesvirus | feline viral rhinotracheitis; rhinotracheitis; FHV; FVR; feline herpes; feline rhinotracheitis; FHV-1; herpesvirus; FVRCP; herpes | Better known as the first letters of the FVRCP shot.
m | Feline calicivirus | calicivirus; FCV; calici | The C in FVRCP, usually named after panleukopenia.
m | Cat flu | feline upper respiratory infection; feline upper respiratory disease | A British name that bundles herpesvirus and calicivirus.
m | Tetanus | clostridium tetani; lockjaw | A standard for horses and lambs, but rarely given to dogs or cats.
m | West Nile virus | west nile; WNV; west nile fever | Horses got a vaccine quickly, while people still have none.
m | Equine influenza | equine flu; EIV; equine influenza virus | Competition rules keep horses on a strict schedule.
m | Eastern equine encephalitis | EEE; eastern equine encephalomyelitis; triple E; EEEV | Paired with WEE in one core horse shot.
m | Western equine encephalitis | WEE; western equine encephalomyelitis; WEEV | Rides along with EEE, although the disease has nearly vanished.
m | Equine herpesvirus | EHV; EHV-1; EHV-4; rhinopneumonitis; equine rhinopneumonitis; rhino; equine herpesvirus 1; equine viral rhinopneumonitis; EHV1; EHV4; equine abortion virus | Pregnant mares get repeated doses to prevent abortion.
m | Strangles | streptococcus equi; strep equi | Owners debate this one because reactions and timing matter.
m | Bovine viral diarrhea | BVD; BVDV; bovine viral diarrhea virus; mucosal disease; bovine virus diarrhea | Every beef and dairy program includes it, though pet vets may skip it.
m | Infectious bovine rhinotracheitis | IBR; red nose; bovine herpesvirus 1; BHV-1; bovine rhinotracheitis; BoHV-1 | Usually given in the same shot as BVD.
m | Blackleg | clostridium chauvoei; blackquarter; black leg; black quarter | Ranchers know the seven-way calf shot by this one disease.
m | Brucellosis | brucella; brucella abortus; bangs disease; bangs; strain 19; RB51; brucella melitensis; undulant fever | Orange ear tags mark vaccinated heifers, a sight most cattle vets know.
m | Clostridial disease | clostridium; clostridial infection; clostridiosis; seven way; clostridia | A whole family that is covered by one combination shot.
m | Newcastle disease | newcastle; newcastle disease virus; paramyxovirus; APMV-1; avian paramyxovirus 1; exotic newcastle disease; virulent newcastle disease | The best known poultry vaccine after Marek's.
m | Marek's disease | mareks; marek; mareks disease virus; fowl paralysis; MDV; gallid herpesvirus 2 | Chicks are vaccinated in the egg or on hatching day.
m | Foot and mouth disease | FMD; hoof and mouth disease; foot-and-mouth; FMDV; hoof and mouth | Vaccinated widely abroad, but not in the US, which stays free of it.
m | Avian influenza | bird flu; HPAI; H5N1; avian flu; highly pathogenic avian influenza; fowl plague; H5N1 influenza | Some countries vaccinate flocks while others fear trade bans.
m | Porcine circovirus | PCV2; circovirus; porcine circovirus 2; PCVAD; PMWS; porcine circovirus associated disease; postweaning multisystemic wasting syndrome; porcine circovirus type 2; circovirus disease | One of the most used pig vaccines, but unknown in pet practice.
m | Porcine reproductive and respiratory syndrome | PRRS; PRRSV; blue ear disease; blue ear pig disease; PRRS virus; mystery swine disease | The costliest pig disease in the US, and a hard one to vaccinate against.
z | Bovine respiratory syncytial virus | BRSV; bovine respiratory syncytial; RSV | The hard-to-spell part of cattle respiratory vaccines.
z | Bovine parainfluenza | PI3; parainfluenza 3; parainfluenza-3; BPIV3; bovine parainfluenza 3 | Part of the usual cattle five-way and seldom named alone.
z | Bovine respiratory disease | BRD; shipping fever; mannheimia; mannheimia haemolytica; pasteurella haemolytica; bovine pneumonic pasteurellosis; pneumonia; mannheimiosis; bovine pneumonia; pneumonic pasteurellosis | A complex of germs, so several vaccines share the job.
z | Pasteurellosis | pasteurella; pasteurella multocida; ovine pasteurellosis | Covers snuffly calves, lambs and pigs under one bacterial name.
z | Hemorrhagic septicemia | haemorrhagic septicaemia | A monsoon-season killer of Asian cattle and buffalo.
z | Vibriosis | campylobacter; campylobacter fetus; campylobacteriosis; bovine genital campylobacteriosis; vibrio; campylobacter jejuni; bovine venereal campylobacteriosis; ovine campylobacteriosis | A breeding-herd vaccine that goes by an outdated name.
z | Trichomoniasis | trich; tritrichomonas foetus; trichomonosis; tritrichomonas; bovine trichomoniasis; tritrichomoniasis | A venereal disease whose vaccine only partly protects cows.
z | Scours | calf scours; rotavirus; neonatal calf diarrhea; bovine rotavirus; rotavirus diarrhea; coronavirus diarrhea; neonatal diarrhea; piglet scours; equine rotavirus; diarrhea | Usually given to the mother, so protection arrives in the first milk.
z | E. coli infection | e coli; colibacillosis; escherichia coli; coliform mastitis; K99; edema disease; E coli scours; colisepticemia; coliform diarrhea; post weaning diarrhea; avian colibacillosis | Covers calves, piglets, chickens and udders with different products.
z | Mastitis | staphylococcus aureus; staph aureus; bovine mastitis; staph mastitis; streptococcus uberis; staphylococcus aureus mastitis | The vaccines reduce severity rather than prevent it, so many forget them.
z | Salmonellosis | salmonella; salmonella dublin; salmonella typhimurium; salmonella enteritidis; fowl typhoid; salmonella gallinarum; paratyphoid; salmonella newport | Used in dairy herds, pigs and laying hens for animal and food safety.
z | Bovine coronavirus | bovine enteric coronavirus; winter dysentery | Part of scours vaccines, though the name now suggests something else.
z | Canine coronavirus | CCoV; canine enteric coronavirus; coronavirus; canine coronavirus infection | A puppy vaccine that most experts no longer recommend.
z | Enterotoxemia | overeating disease; pulpy kidney; clostridium perfringens; clostridium perfringens type D; clostridium perfringens type C; pulpy kidney disease; lamb dysentery; clostridium perfringens type A; CDT; struck; CD and T; hemorrhagic enteritis; clostridial enteritis | The heart of the CDT shot for sheep and goats.
z | Pinkeye | infectious bovine keratoconjunctivitis; moraxella bovis; IBK; pink eye; moraxella; moraxella bovoculi; keratoconjunctivitis | Cattle producers buy it each spring despite mixed results.
z | Malignant edema | gas gangrene; clostridium septicum; clostridial myositis; braxy | Tucked inside multi-way clostridial vaccines.
z | Black disease | infectious necrotic hepatitis; clostridium novyi; clostridium oedematiens | Goes with liver flukes, and is covered by the same clostridial shots.
z | Bacillary hemoglobinuria | red water; clostridium haemolyticum; redwater disease; clostridium novyi type D; redwater; clostridium hemolyticum | An eight-way shot adds it where wet pasture makes it likely.
z | Foot rot | footrot; dichelobacter nodosus; fusobacterium necrophorum; fusobacterium; ovine footrot; foot abscess | Sheep and cattle versions exist, with limited reach.
z | Caseous lymphadenitis | CL; CLA; corynebacterium pseudotuberculosis; cheesy gland; pigeon fever; caseous | Helps control abscesses in sheep, but few hobby owners use it.
z | Orf | contagious ecthyma; sore mouth; soremouth; contagious pustular dermatitis; scabby mouth; orf virus | A live vaccine that is scratched on the skin and can infect the handler.
z | Johne's disease | johnes; paratuberculosis; mycobacterium avium paratuberculosis; mycobacterium paratuberculosis; MAP; map infection | Sheep in Australia commonly get it, while US use is rare.
z | Tuberculosis | TB; bovine tuberculosis; mycobacterium bovis; BCG; badger tuberculosis; bovine TB; mycobacterium tuberculosis | British badgers receive BCG, which is a surprise to most people.
z | Anaplasmosis | anaplasma; anaplasma marginale; bovine anaplasmosis; anaplasma centrale | Live vaccine is used abroad, with only limited use in the US.
z | Babesiosis | babesia; tick fever; babesia bovis; babesia canis; redwater fever; cattle tick fever; babesia bigemina; texas fever; piroplasmosis | Live cattle vaccines protect Australian herds, and European dogs had one too.
z | Bluetongue | bluetongue virus; BTV; blue tongue | European sheep and cattle get it when midges spread new strains.
z | Lumpy skin disease | LSD; lumpy skin disease virus | Mass vaccination stopped its march through the Balkans.
z | Peste des petits ruminants | PPR; PPRV; goat plague; small ruminant morbillivirus | The target of a global eradication plan that relies on vaccine.
z | Rift Valley fever | RVF; RVFV; rift valley fever virus | African livestock are vaccinated because outbreaks also harm people.
z | Rinderpest | cattle plague; rinderpest virus | Vaccination wiped it out by 2011, which makes it a proud past example.
z | Sheep pox | sheeppox; goatpox; goat pox; capripox; sheep and goat pox | Routine in parts of Asia and Africa but foreign to Western vets.
z | Contagious bovine pleuropneumonia | CBPP; mycoplasma mycoides; lung plague | An African cattle priority with an old live vaccine.
z | Contagious caprine pleuropneumonia | CCPP; mycoplasma capricolum | The goat version, protected with an inactivated vaccine.
z | East Coast fever | theileriosis; theileria; theileria parva; theileria annulata; tropical theileriosis | Calves are infected and treated at the same time to build immunity.
z | Heartwater | cowdriosis; ehrlichia ruminantium; cowdria | South African farmers use infected blood as a crude vaccine.
z | African horse sickness | AHS; AHSV; african horse sickness virus | Southern African horses get it yearly, and most others never do.
z | Venezuelan equine encephalitis | VEE; venezuelan equine encephalomyelitis; VEEV; venezuelan | Added for horses near the Mexican border.
z | Botulism | clostridium botulinum; shaker foal syndrome | Foaling farms in Kentucky and cattle in Australia rely on it.
z | Potomac horse fever | PHF; neorickettsia risticii; equine neorickettsiosis; neorickettsia | The vaccine exists, but its protection is patchy.
z | Equine viral arteritis | EVA; equine arteritis virus; EAV | Mainly given to breeding stallions under state rules.
z | Equine protozoal myeloencephalitis | EPM; sarcocystis neurona | A vaccine was sold in the US for a time and then withdrawn.
z | Hendra virus | hendra; HeV; hendra virus infection | An Australian horse shot that also protects vets and owners.
z | Feline infectious peritonitis | FIP; feline coronavirus; FCoV | A nasal vaccine exists but is not generally recommended.
z | Feline immunodeficiency virus | FIV; feline AIDS; feline immunodeficiency | Its vaccine left the North American market years ago.
z | Chlamydiosis | chlamydia; chlamydia felis; feline chlamydiosis; chlamydophila; chlamydophila felis; feline chlamydia; chlamydia psittaci; pneumonitis | An optional cat vaccine for crowded catteries.
z | Enzootic abortion of ewes | chlamydial abortion; EAE; chlamydia abortus; ovine enzootic abortion; enzootic abortion; chlamydia abortion; ovine abortion; abortion | A flock vaccine that shepherds know better than vets in towns.
z | Toxoplasmosis | toxoplasma; toxoplasma gondii; toxovax | Ewes in Britain and New Zealand get a live vaccine, not cats.
z | Q fever | coxiella burnetii; coxiella; coxiellosis; query fever | Goats and cattle are vaccinated in parts of Europe.
z | Rabbit hemorrhagic disease | RHD; RHDV2; rabbit haemorrhagic disease; viral hemorrhagic disease of rabbits; RHDV; VHD; RVHD; rabbit hemorrhagic disease virus; RHDV-2; rabbit calicivirus; viral hemorrhagic disease; RVHD2 | A newer US vaccine for pet rabbits, and long standard in Europe.
z | Myxomatosis | myxoma virus; myxoma; myxo | Pet rabbits in Britain get it yearly, but Americans cannot buy it.
z | Swine erysipelas | erysipelas; erysipelothrix; erysipelothrix rhusiopathiae; diamond skin disease; turkey erysipelas | An old, reliable sow vaccine that turkeys also receive.
z | Porcine parvovirus | PPV; swine parvovirus; SMEDI; parvovirus of pigs; PPV1 | Given to gilts before breeding, but overshadowed by the dog version.
z | Mycoplasma pneumonia of pigs | mycoplasma hyopneumoniae; enzootic pneumonia; mycoplasma; mycoplasmal pneumonia; porcine enzootic pneumonia; mycoplasmosis; swine enzootic pneumonia; M hyo | Nearly every commercial pig gets it, yet pet vets never think of it.
z | Swine influenza | swine flu; influenza; influenza A; flu; swine influenza virus; SIV; pig flu; H1N1 | Sow farms use it, while people think of the human pandemic.
z | Actinobacillus pleuropneumonia | APP; actinobacillus pleuropneumoniae; porcine pleuropneumonia; actinobacillosis; swine pleuropneumonia | A fast, deadly pig pneumonia with mainly herd-level vaccines.
z | Glasser's disease | haemophilus parasuis; glaesserella parasuis; glassers; glaesserella; glaesser disease | Hits young pigs hard, but its name puzzles outsiders.
z | Atrophic rhinitis | progressive atrophic rhinitis; toxigenic pasteurella | Crooked pig snouts were common before herds were vaccinated.
z | Ileitis | lawsonia intracellularis; proliferative enteropathy; lawsonia; porcine proliferative enteropathy; equine proliferative enteropathy; porcine proliferative enteritis; proliferative enteritis | Pigs get the vaccine by mouth in drinking water.
z | Transmissible gastroenteritis | TGE; TGEV; transmissible gastroenteritis virus; swine transmissible gastroenteritis | An old pig coronavirus that has faded from view.
z | Porcine epidemic diarrhea | PED; PEDV; PED virus; porcine epidemic diarrhea virus | Arrived in the US in 2013 and killed millions of piglets.
z | Classical swine fever | hog cholera; swine fever; CSF; CSFV; classical swine fever virus | Vaccination ended in the US once the disease was eradicated.
z | African swine fever | ASF; ASFV; african swine fever virus | Vietnam licensed the first vaccines only in 2022, amid debate.
z | Pseudorabies | aujeszkys disease; aujeszky disease; PRV; mad itch; suid herpesvirus 1; aujeszky; pseudorabies virus | Marker vaccines helped US farms get rid of it.
z | Streptococcus suis infection | streptococcus suis; strep suis; streptococcal meningitis | Pig farms often use custom-made vaccines for it.
z | Greasy pig disease | exudative epidermitis; staphylococcus hyicus | Handled with farm-specific vaccines, so few people think of it.
z | Infectious bronchitis | IB; IBV; avian infectious bronchitis; infectious bronchitis virus; avian coronavirus | A chicken coronavirus that needed vaccines long before COVID-19.
z | Infectious bursal disease | gumboro; gumboro disease; IBD; IBDV; infectious bursal disease virus; infectious bursitis | Poultry vets call it Gumboro, and others draw a blank.
z | Infectious laryngotracheitis | ILT; laryngotracheitis; avian infectious laryngotracheitis; LT; ILTV | A respiratory herpesvirus of chickens that backyard owners rarely know.
z | Fowl pox | fowlpox; avian pox; pigeon pox; canary pox; fowl poxvirus; avipox; canarypox; pigeonpox; turkey pox | Given by poking the wing web, a method few forget once seen.
z | Fowl cholera | avian cholera; avian pasteurellosis | Pasteur's chicken cholera work began the science of weakened vaccines.
z | Coccidiosis | eimeria; coccidia; avian coccidiosis; coccivac; cocci | Chicks swallow live parasites, one of the few protozoal vaccines.
z | Avian encephalomyelitis | AE; epidemic tremor; AEV | Breeder hens are vaccinated so that chicks do not tremble.
z | Infectious coryza | avibacterium paragallinarum; coryza; haemophilus paragallinarum; fowl coryza | Causes swollen faces in layers, and is common in warmer regions.
z | Mycoplasma gallisepticum | MG; chronic respiratory disease; mycoplasma synoviae; avian mycoplasmosis; CRD; mycoplasma gallisepticum infection | Layer farms use it to protect egg production.
z | Egg drop syndrome | EDS; EDS76; egg drop syndrome 76 | Shell-less eggs are the clue in this duck-derived virus.
z | Avian metapneumovirus | turkey rhinotracheitis; swollen head syndrome; aMPV; avian pneumovirus; metapneumovirus; TRT | Its arrival in US turkeys has raised new interest in vaccines.
z | Reovirus | avian reovirus; viral arthritis; tenosynovitis; viral tenosynovitis; reovirus arthritis | Protects broiler tendons, a concern only poultry vets have.
z | Chicken infectious anemia | CAV; chicken anemia virus; CIA; chicken anemia; chicken infectious anemia virus; blue wing disease | Breeders are vaccinated so that chicks start with antibodies.
z | Turkey hemorrhagic enteritis | hemorrhagic enteritis of turkeys; marble spleen disease; hemorrhagic enteritis virus | A turkey adenovirus given in the drinking water.
z | Leishmaniasis | leishmania; leishmaniosis; canine leishmaniosis; canine leishmaniasis; leishmania infantum | Mediterranean dogs can be vaccinated, while US dogs cannot.
z | Melanoma | canine melanoma; oncept; oral melanoma; malignant melanoma | A treatment vaccine for a cancer, so many people think it does not count.
z | Warts | papillomatosis; papilloma; papillomavirus; bovine papillomavirus; bovine papillomatosis; canine papillomavirus; canine oral papilloma; wart | Cattle wart vaccines are sold over the counter, but few vets mention them.
z | Ringworm | dermatophytosis; trichophyton verrucosum; trichophyton; microsporum canis; dermatophyte; tinea | Norway largely cleared its cattle of it by vaccinating.
z | Epizootic hemorrhagic disease | EHD; EHDV; epizootic haemorrhagic disease | Spain and France began using a cattle vaccine after its recent spread.
z | Canine herpesvirus | canine herpes; CHV; CHV-1; canine herpesvirus infection; eurican herpes | European breeders can protect puppies through the pregnant mother.
z | Rattlesnake envenomation | rattlesnake bite; snake bite; snakebite; rattlesnake; snake venom; crotalus atrox; crotalus atrox toxoid; rattlesnake venom | A toxoid for dogs exists, though proof that it works is thin.
z | Histophilosis | histophilus somni; haemophilus somnus; TEME; thromboembolic meningoencephalitis; histophilus; hemophilus somnus; haemophilus somni | Feedlot vets know it as the brain and heart infection of calves.
z | Neosporosis | neospora; neospora caninum | A cattle vaccine was sold for a while and then taken off the market.
z | Schmallenberg virus | schmallenberg; SBV; schmallenberg disease | European sheep got a vaccine soon after deformed lambs appeared in 2011.
z | Akabane disease | akabane virus; akabane | Used in Japan and Korea to prevent deformed calves.
z | Bovine ephemeral fever | three day sickness; BEF; three day fever; bovine ephemeral fever virus; ephemeral fever | A subtropical cattle fever covered by vaccines in Asia and Australia.
z | Japanese encephalitis | JEV; japanese encephalitis virus; JE; japanese B encephalitis | Asian horses and sows are vaccinated, not only people.
z | COVID-19 | covid; SARS-CoV-2; coronavirus disease 2019; sars cov 2; feline covid | Zoo tigers and mink received an animal vaccine during the pandemic.
z | Haemophilus infection | haemophilus; hemophilus | An older germ name behind several pig, cattle and chicken vaccines.
z | Streptococcal infection | streptococcus; strep; strep infection | Horses, pigs and farmed fish all have strep vaccines, so the word is broad.
z | Hookworm | canine hookworm; ancylostoma; ancylostoma caninum | A dog vaccine was sold briefly in the 1970s and then withdrawn.
o | Louping ill | ovine encephalomyelitis; louping ill virus; louping-ill | A tick-borne disease of British hill sheep with its own old vaccine.
o | Malignant catarrhal fever | MCF; alcelaphine herpesvirus 1; wildebeest MCF | African researchers developed a weakened virus to protect cattle near wildebeest.
o | Vesicular stomatitis | VSV; VS; vesicular stomatitis virus | Vaccines have been used in Latin America for this blistering disease.
o | Border disease | border disease virus; BDV; hairy shaker disease | A European sheep cousin of BVD that few producers vaccinate for.
o | Barber's pole worm | haemonchus contortus; haemonchus; barbervax; wirevax; haemonchosis; hemonchosis; barber pole worm; barbers pole worm infection | Barbervax, made from the worm's own gut, is one of very few worm vaccines.
o | Lungworm | dictyocaulus viviparus; husk; huskvac; bovine lungworm; dictyocaulus; hoose; dictyocaulosis; parasitic bronchitis | British calves drink live, irradiated larvae, a trick from the 1950s.
o | Cysticercosis | taenia solium; taenia ovis; pork tapeworm; taenia; sheep measles; porcine cysticercosis | A pig vaccine now helps to protect people from brain cysts.
o | Hydatid disease | echinococcosis; echinococcus granulosus; EG95; cystic echinococcosis; echinococcus; hydatidosis | Livestock can be vaccinated with EG95, which few people have heard of.
o | Cattle tick infestation | rhipicephalus microplus; cattle tick; tickgard; gavac; boophilus; boophilus microplus; cattle fever tick; bm86; ticks; tick infestation; tick | A vaccine aimed at the tick's gut, used in Australia and Cuba.
o | Giardiasis | giardia; giardiavax; giardia duodenalis | A dog vaccine was sold in the past and then dropped.
o | Canine periodontal disease | porphyromonas; periodontal disease; dental disease; periodontitis | A conditional dog vaccine disappeared when it failed to prove itself.
o | Osteosarcoma | canine osteosarcoma; bone cancer | A Listeria-based cancer vaccine gained conditional approval, then was withdrawn.
o | Lymphoma | canine lymphoma | A treatment vaccine has been licensed for dogs with B-cell lymphoma.
o | Allergies | atopic dermatitis; allergen immunotherapy; allergy shots; allergy | Allergy shots work like vaccines, though most people would not call them one.
o | Plague | sylvatic plague; yersinia pestis; bubonic plague; prairie dog plague | Black-footed ferrets are vaccinated because plague kills them and their prey.
o | Phocine distemper | phocine distemper virus; seal distemper; PDV; phocine morbillivirus; morbillivirus; monk seal morbillivirus; cetacean morbillivirus; measles; canine measles | Endangered Hawaiian monk seals are vaccinated against related viruses.
o | Mink enteritis | mink enteritis virus; MEV; mink viral enteritis; mink parvovirus | A fur farm staple that small-animal vets never see.
o | Elephant herpesvirus | EEHV; elephant endotheliotropic herpesvirus; EEHV hemorrhagic disease | The Houston Zoo gave the first trial dose to an elephant in 2024.
o | Koala chlamydia | koala chlamydiosis; chlamydia pecorum; chlamydia in koalas | Australia approved a koala vaccine in 2025 after years of trials.
o | Camelpox | camel pox; camelpox virus | A Middle Eastern camel vaccine that Western schools barely mention.
o | Duck viral enteritis | duck plague; DVE; duck enteritis virus; duck virus enteritis | Protects farmed ducks, and is remembered by waterfowl vets.
o | Duck viral hepatitis | duck hepatitis; DHV; duck hepatitis virus; duck virus hepatitis | Ducklings need it in their first days of life.
o | Riemerella infection | riemerella anatipestifer; new duck disease; riemerella; infectious serositis; duck septicemia | Another duck farm vaccine with a hard-to-guess name.
o | Goose parvovirus | derzsys disease; derzsy disease; muscovy duck parvovirus; goose plague; gosling plague; goose hepatitis | Known mainly in Europe and Asia, where geese are farmed.
o | Pacheco's disease | psittacid herpesvirus; pachecos; pacheco disease; psittacine herpesvirus | A parrot vaccine that fell out of favor because of reactions.
o | Polyomavirus | avian polyomavirus; budgerigar fledgling disease; APV; parrot polyomavirus | Used by parrot breeders to protect chicks.
o | Pigeon paramyxovirus | PMV-1; pigeon paramyxovirus 1; PPMV-1; pigeon PMV | Racing pigeon clubs in Europe often require it.
o | Inclusion body hepatitis | hydropericardium syndrome; angara disease; fowl adenovirus; IBH; hepatitis hydropericardium syndrome | A chicken adenovirus that matters in Asia and Latin America.
o | Necrotic enteritis | netb; clostridial necrotic enteritis; necrotic enteritis of chickens | Hens can be vaccinated so that chicks inherit protection.
o | Ornithobacterium infection | ORT; ornithobacterium rhinotracheale; ornithobacteriosis; ornithobacterium | A turkey respiratory germ with a tongue-twisting name.
o | Furunculosis of salmon | furunculosis; aeromonas salmonicida; aeromonas | Salmon are vaccinated by injection before they go to sea.
o | Enteric redmouth disease | ERM; yersinia ruckeri; yersiniosis; redmouth disease; enteric redmouth | One of the first fish vaccines, simply given as a dip.
o | Fish vibriosis | cold water vibriosis; vibrio anguillarum; listonella anguillarum; vibrio salmonicida; hitra disease; aliivibrio salmonicida | Its vaccine let Norwegian salmon farms cut antibiotic use sharply.
o | Infectious pancreatic necrosis | IPN; IPNV; pancreas disease; salmonid alphavirus; pancreas disease of salmon | A salmon virus known only in fish medicine.
o | Infectious salmon anemia | ISA; ISAV; infectious salmon anemia virus | Sounds like a cattle or horse disease until you see the fish.
o | Infectious hematopoietic necrosis | IHN; IHNV; viral hemorrhagic septicemia; VHS; infectious haematopoietic necrosis | Canadian salmon were given an early DNA vaccine for it.
o | Enteric septicemia of catfish | ESC; edwardsiella ictaluri; columnaris; flavobacterium columnare; columnaris disease; edwardsiella; columnaris of catfish | Protects Mississippi catfish, so it is a very regional answer.
o | Koi herpesvirus | KHV; koi herpesvirus disease; cyprinid herpesvirus 3; koi herpes; CyHV-3 | Used in Israel and Asia to protect prized carp.
o | Streptococcosis of tilapia | streptococcus iniae; streptococcus agalactiae; lactococcosis; lactococcus garvieae; streptococcosis; tilapia lake virus | Warm-water fish farms vaccinate against it.
o | Contagious agalactia | mycoplasma agalactiae | A Mediterranean goat and sheep disease that dries up milk.
o | Equine infectious anemia | EIA; swamp fever; EIAV | China once vaccinated widely with a live strain, a rarely told story.
o | Getah virus | getah | Japanese racehorses receive it with their encephalitis shot.
o | Porcine rotavirus | swine rotavirus; rotavirus of pigs | Sows are vaccinated to protect piglets through colostrum.
o | Ibaraki disease | ibaraki; ibaraki virus | A Japanese cattle relative of EHD that is covered by local vaccines.
o | Cryptosporidiosis | cryptosporidium; crypto; cryptosporidium parvum | A European vaccine for pregnant cows protects calves through the first milk.
o | Pseudomonas pneumonia of mink | pseudomonas; pseudomonas aeruginosa; hemorrhagic pneumonia | Mink farmers vaccinate against this fast-killing lung infection.
o | Tasmanian devil facial tumor | devil facial tumor disease; tasmanian devil facial tumor disease; DFTD | Trial vaccines have been given to devils facing a contagious cancer.
o | White-nose syndrome | white nose syndrome; pseudogymnoascus destructans | Wild bats have received trial vaccines against this winter fungus.
o | MERS | camel MERS; MERS coronavirus | Trial camel vaccines aim to protect the people who handle them.
o | Swine dysentery | brachyspira; brachyspira hyodysenteriae | Bacterin vaccines exist, but protection has been modest.
o | Listeriosis | listeria | Some European flocks have used a live sheep vaccine.
q | American foulbrood | paenibacillus larvae; foulbrood; AFB; honeybee foulbrood; honey bee foulbrood | The first honeybee vaccine won a conditional US license in 2023. It is fed to the bees that make royal jelly, and the queen passes protection to her young.
x | Heartworm | heartworms; heartworm disease; dirofilaria; fleas; flea infestation; flea allergy; dirofilaria immitis | Prevented with regular medication, not a vaccine.
x | Mad cow disease | BSE; scrapie; chronic wasting disease; CWD; bovine spongiform encephalopathy; prion disease | No licensed vaccine exists for prion diseases.
x | Pancreatitis | diabetes; hip dysplasia; kidney disease; bloat; hyperthyroidism; diabetes mellitus; laminitis; milk fever; ketosis; GDV | Not an infection, and no vaccine prevents it.
`),
  prompt("dog-muscle", "A muscle of the dog", "Any named muscle or muscle group in the body. Human names for the same muscle count.", `
h | Biceps brachii | biceps; biceps brachii muscle; bicep | Everyone knows the biceps, on two legs or four.
h | Triceps brachii | triceps; triceps brachii muscle; tricep; long head of the triceps; medial head of the triceps; lateral head of the triceps; accessory head of the triceps; triceps long head; lateral head of triceps; medial head of triceps; accessory head of triceps | A big, easy muscle behind the upper arm, also used for injections.
h | Quadriceps femoris | quadriceps; quads; quadriceps femoris muscle; quad; quadriceps muscle | The front thigh group is common knowledge and a standard injection site.
h | Gluteal muscles | gluteals; glutes; gluteus; gluteal; gluteal muscle; gluteus muscle | A plain-language answer that gym-goers and vets both know.
h | Diaphragm | diaphragm muscle; diaphragma; thoracic diaphragm | The breathing muscle is so familiar that it slips out easily.
p | Cutaneous trunci | panniculus; panniculus carnosus; cutaneus trunci; cutaneous trunci muscle; panniculus muscle; cutaneous muscle; twitch muscle; cutaneous | The skin-twitch muscle behind a favorite neuro reflex, so it feels clever.
m | Semitendinosus | semitendinosus muscle; semi-T; semi T | One of the hamstrings that every anatomy student has to tell apart.
m | Semimembranosus | semimembranosus muscle; semi-M; semi M | Paired in memory with the semitendinosus, and usually second.
m | Biceps femoris | biceps femoris muscle | The largest hamstring, and an exam favorite on the outer thigh.
m | Hamstrings | hamstring; hamstring muscles; hamstring group; caudal thigh; caudal thigh muscles; hams | A group name that vets usually split into three muscles.
m | Gastrocnemius | calf muscle; gastroc; calf; gastrocnemius muscle; lateral head of gastrocnemius; medial head of gastrocnemius; triceps surae | Known for its Achilles tendon injuries.
m | Latissimus dorsi | lats; latissimus; latissimus dorsi muscle; lat | A broad back muscle that also appears in reconstructive flaps.
m | Supraspinatus | supraspinatus muscle | Sits above the scapular spine, where forelimb wasting shows first.
m | Infraspinatus | infraspinatus muscle | Remembered for the contracture that hits hunting dogs.
m | Trapezius | trapezius muscle; traps; cervical trapezius; thoracic trapezius | Common gym vocabulary that carries over to dogs.
m | Deltoideus | deltoid; deltoideus muscle; deltoids; deltoid muscle; delts | The shoulder muscle people know from their own vaccines.
m | Pectoral muscles | pectorals; pecs; pectoralis; pectoral; pectoral muscle; pectoralis muscle | Named easily as a group, and less easily as superficial and deep.
m | Sartorius | sartorius muscle; cranial sartorius; caudal sartorius | The long strap along the front of a dog's thigh, met early in dissection.
m | Gracilis | gracilis muscle | The inner thigh sheet known for contracture in German Shepherds.
m | Pectineus | pectineus muscle | A small groin muscle once cut to ease hip dysplasia pain.
m | Masseter | masseter muscle; cheek muscle; chewing muscle | The jaw closer that wastes away in masticatory myositis.
m | Temporalis | temporalis muscle; temporal muscle; temporal | Gives broad-headed dogs their shape, and thins visibly with disease.
m | Iliopsoas | iliopsoas muscle; psoas muscle; hip flexor | Strains in agility dogs have made it a household word in sports medicine.
m | Epaxial muscles | epaxial; epaxials; back muscles; paraspinal muscles; epaxial muscle; paraspinals; lumbar muscles; erector spinae; erector spinae muscles | A daily injection and block site, though it is a group.
m | Longissimus | longissimus dorsi; longissimus muscle; longissimus thoracis; longissimus lumborum; longissimus thoracis et lumborum; longissimus cervicis; loin muscle | The loin muscle, which is better known to butchers.
m | Superficial gluteal | gluteus superficialis; gluteus maximus; superficial gluteal muscle; gluteus superficialis muscle | People say maximus, but in dogs it is smaller than the middle gluteal.
m | Middle gluteal | gluteus medius; middle gluteal muscle; medial gluteal | The dog's main gluteal, important in hip surgery.
m | Intercostal muscles | intercostals; external intercostals; internal intercostals; intercostal; external intercostal; internal intercostal; intercostal muscle | Between the ribs and easy to picture, but often forgotten.
m | Tongue | tongue muscle; lingual muscles; intrinsic tongue muscles; lingualis; lingualis proprius | Mostly muscle, although few people count it as one.
m | Heart | cardiac muscle; myocardium; heart muscle; papillary muscle; papillary muscles; cardiac | A fair answer that literal-minded players enjoy.
z | Deep gluteal | gluteus minimus; gluteus profundus; deep gluteal muscle | Its tendon is cut in the usual approach to the hip.
z | Tensor fasciae latae | TFL; tensor fascia lata; tensor fasciae latae muscle; tensor fascia latae | A thigh muscle whose Latin plural trips people up.
z | Adductor | adductor magnus; adductor longus; adductor magnus et brevis; adductors; adductor muscle; adductor muscles | The inner thigh group that tears when dogs do the splits.
z | Vastus lateralis | vastus lateralis muscle | The quadriceps head seen in every lateral femur repair.
z | Vastus medialis | vastus medialis muscle | The inner quadriceps head, which matters in kneecap luxation.
z | Vastus intermedius | vastus intermedius muscle | Hidden under the other quadriceps heads, so it gets skipped.
z | Rectus femoris | rectus femoris muscle | The only quadriceps head that also crosses the hip.
z | Popliteus | popliteus muscle; popliteal muscle | Known more for the small bone in its tendon on stifle x-rays.
z | Cranial tibial | tibialis cranialis; cranial tibial muscle; tibialis anterior; tibialis cranialis muscle; anterior tibial | On the front of the shin, and named for reflexes and EMG tests.
z | Caudal tibial | tibialis caudalis; caudal tibial muscle; tibialis posterior; tibialis caudalis muscle | A slender leg muscle that hides behind the tibia.
z | Superficial digital flexor | SDF; flexor digitorum superficialis; superficial digital flexor muscle; superficial flexor | Horse people know its tendon better than dog people know the muscle.
z | Deep digital flexor | DDF; flexor digitorum profundus; deep digital flexor muscle; deep flexor | Bends the toes, and is torn or cut in some paw injuries.
z | Long digital extensor | extensor digitorum longus; long digital extensor muscle; LDE | Its tendon of origin shows up in stifle surgery.
z | Lateral digital extensor | extensor digitorum lateralis; lateral digital extensor muscle | A smaller toe extensor that is usually learned from equine surgery.
z | Common digital extensor | extensor digitorum communis; common digital extensor muscle; digital extensor | The forelimb's main toe extender, more famous in horses.
z | Extensor carpi radialis | ECR; extensor carpi radialis muscle | The extensor carpi radialis reflex makes it familiar to neurologists.
z | Flexor carpi radialis | FCR; flexor carpi radialis muscle | Its name states its job, but few people volunteer it.
z | Flexor carpi ulnaris | FCU; flexor carpi ulnaris muscle | Known from tendon injuries near the accessory carpal bone.
z | Ulnaris lateralis | extensor carpi ulnaris; ulnaris lateralis muscle; ECU; lateral ulnar | Carries two names, which adds to the confusion.
z | Pronator teres | pronator teres muscle | A small forearm turner that is sometimes swapped for the supinator.
z | Pronator quadratus | pronator quadratus muscle | Lies between radius and ulna, where only surgeons see it.
z | Supinator | supinator muscle | Turns the paw up, which dogs can do only a little.
z | Brachialis | brachialis muscle | Works under the biceps and gets none of the credit.
z | Brachiocephalicus | brachiocephalicus muscle; cleidobrachialis; cleidocephalicus; brachiocephalic muscle; cleidocervicalis; cleidomastoideus; cleidomastoid | A long neck-to-arm muscle that forms the edge of the jugular groove.
z | Sternocephalicus | sternocephalicus muscle; sternomastoideus; sternocephalic; sternocleidomastoid; sternooccipitalis; sternomastoid | The other border of the jugular groove, which gets named less often.
z | Sternohyoideus | sternohyoid; sternohyoideus muscle; sternohyoid muscle | Split along the midline in every tracheostomy.
z | Sternothyroideus | sternothyroid; sternothyroideus muscle; sternothyroid muscle | Partner of the sternohyoid, and rarely named by itself.
z | Omotransversarius | omotransversarius muscle | Covers the superficial cervical lymph node, a palpation landmark.
z | Teres major | teres major muscle | Joins the latissimus near the armpit, a detail from dissection.
z | Teres minor | teres minor muscle | A small shoulder stabilizer that is easy to forget.
z | Subscapularis | subscapularis muscle | Lines the inner scapula and matters when the shoulder is unstable on its inner side.
z | Rhomboideus | rhomboid; rhomboids; rhomboideus muscle; rhomboideus cervicis; rhomboideus thoracis; rhomboideus capitis; rhomboid muscle | Pulls the shoulder blade up, and is known to many from the gym.
z | Serratus ventralis | serratus anterior; ventral serrate; serratus ventralis muscle; serratus ventralis cervicis; serratus ventralis thoracis; serratus | The sling that hangs the chest between the front legs.
z | Superficial pectoral | superficial pectoral muscle; pectoralis superficialis; pectoralis major; transverse pectoral; descending pectoral; pectoralis transversus; pectoralis descendens | Two short bands that people lump together as pecs.
z | Deep pectoral | pectoralis profundus; pectoralis minor; ascending pectoral; deep pectoral muscle; pectoralis ascendens | The larger pectoral, cut in some approaches to the shoulder.
z | External abdominal oblique | external oblique; obliquus externus abdominis; obliques; abdominal obliques; external abdominal oblique muscle; oblique | Part of the belly wall that surgeons mostly name when they miss the midline.
z | Internal abdominal oblique | internal oblique; obliquus internus abdominis; internal abdominal oblique muscle | The middle layer of the flank, used in perineal and hernia talks.
z | Transversus abdominis | transverse abdominal; transverse abdominis; transversus abdominis muscle; TA; transverse abdominal muscle | Its nerve plane has made it popular for the TAP block.
z | Rectus abdominis | abs; abdominals; rectus abdominis muscle; abdominal muscles; six pack | Runs beside the linea alba, so every spay passes next to it.
z | Psoas major | psoas; psoas major muscle | Half of the iliopsoas, usually named as the pair.
z | Psoas minor | psoas minor muscle | A thin neighbor of the psoas major that few people list.
z | Iliacus | iliacus muscle | The other half of the iliopsoas, which almost never stands alone.
z | Internal obturator | obturator internus; internal obturator muscle; obturator | Moved over to patch perineal hernias.
z | External obturator | obturator externus; external obturator muscle | Lies under the pelvis, and is a hip rotator few recall.
z | Gemelli | gemellus; gemelli muscles; gemellus muscle | Twin slips beside the hip that surgeons meet in caudal approaches.
z | Quadratus femoris | quadratus femoris muscle | A deep hip rotator that is easily mixed up with the quadriceps.
z | Levator ani | levator ani muscle; medial coccygeus | Its weakness lets a perineal hernia form in old intact males.
z | Coccygeus | coccygeus muscle; lateral coccygeus; ischiococcygeus | Learned with the levator ani as the wall of the pelvic diaphragm.
z | External anal sphincter | anal sphincter; anal sphincter muscle; sphincter ani externus; external anal sphincter muscle | Tested in every perineal reflex, but rarely thought of as a muscle.
z | Digastricus | digastric; digastricus muscle; digastric muscle | Opens the jaw, the one job the big chewing muscles cannot do.
z | Pterygoid | medial pterygoid; lateral pterygoid; pterygoid muscles; pterygoideus; pterygoid muscle; pterygoideus medialis; pterygoideus lateralis | A deep chewing muscle that hides inside the jaw.
z | Orbicularis oculi | orbicularis oculi muscle | Shuts the eyelids in a blink test.
z | Orbicularis oris | orbicularis oris muscle | Rings the lips, though dogs cannot pucker much with it.
z | Extraocular muscles | dorsal rectus; ventral rectus; medial rectus; lateral rectus; dorsal oblique; ventral oblique; eye muscles; extraocular muscle; superior rectus; inferior rectus; superior oblique; inferior oblique | The eye movers are usually learned with cranial nerves, not with muscles.
z | Retractor bulbi | retractor bulbi muscle | Pulls the eyeball back, and people do not have it.
z | Iliocostalis | iliocostalis muscle; iliocostalis thoracis; iliocostalis lumborum | The outer column of the back, usually lost under the word epaxial.
z | Multifidus | multifidus muscle; multifidi; multifidus lumborum | Stripped off the spine in back surgery and rebuilt in rehab.
z | Spinalis | spinalis et semispinalis; spinalis muscle; spinalis thoracis | The inner back column that fuses with its neighbors in dogs.
z | Splenius | splenius muscle; splenius capitis | A flat neck muscle seen only after the trapezius is lifted.
z | Scalenus | scalene; scalenes; scalene muscle; scalenus muscle; scalenus medius; scalenus dorsalis; scalene muscles | The brachial plexus passes right by it.
z | Anconeus | anconeus muscle | Tiny, but it covers the elbow joint that surgeons need to enter.
z | Coracobrachialis | coracobrachialis muscle | A short inner shoulder muscle that most people drop after the exam.
z | Cremaster | cremaster muscle | Lifts the testicle, so it comes up at castration time.
z | Urethralis | urethral sphincter; urethralis muscle; external urethral sphincter | The voluntary urine valve, usually discussed with incontinence drugs.
z | Detrusor | detrusor muscle; bladder muscle; detrusor urinae | The bladder's own muscle, known from urinary retention cases.
z | Platysma | platysma muscle | A thin skin muscle of the neck and face.
z | Buccinator | buccinator muscle | Keeps food out of the cheeks, and is remembered from human anatomy.
z | Hypaxial muscles | hypaxial; hypaxials; sublumbar muscles; hypaxial muscle | The less famous partner of the epaxials, below the spine.
z | Rotator cuff | rotator cuff muscles | A human term for four shoulder muscles that dogs have too.
z | Muscles of mastication | chewing muscles; jaw muscles; jaw muscle; masticatory muscles | The group that swells and wastes in masticatory myositis.
z | Facial muscles | muscles of facial expression; mimetic muscles; face muscles | They go slack on one side when the facial nerve fails.
z | Laryngeal muscles | intrinsic laryngeal muscles; larynx muscles | Old Labradors lose their voice and breath when these fail.
z | Neck muscles | cervical muscles; neck muscle | A plain group answer covering many straps between head and shoulder.
z | Pelvic diaphragm | pelvic floor; pelvic floor muscles | The sling around the rectum that gives way in a perineal hernia.
z | Flexor muscles | flexors; digital flexors; digital flexor muscles; flexor digitorum | A group answer for the muscles that curl the toes and bend joints.
z | Extensor muscles | extensors; digital extensors; digital extensor muscles | They straighten the toes, on the front of the limb.
z | Core muscles | core; core stabilizers | A rehab word for the belly and back muscles that steady the trunk.
o | Peroneus longus | fibularis longus; peroneus longus muscle; peroneal muscles; fibularis longus muscle; peroneus | Crosses the hock on the outside, and its new name splits opinion.
o | Peroneus brevis | fibularis brevis; peroneus brevis muscle | A short outer leg muscle that is almost never singled out.
o | Extensor hallucis longus | long digital extensor of digit one; extensor digiti I longus; extensor digiti I | A sliver of muscle running to a toe that many dogs lack.
o | Short digital extensor | extensor digitorum brevis; short digital extensor muscle | Sits on top of the hind paw, too small for most lists.
o | Interosseous muscles | interossei; interosseus; interosseous; interosseous muscle | Little paw muscles that became the suspensory ligament in horses.
o | Lumbricals | lumbrical; lumbricales; lumbrical muscles; lumbricalis | Tiny toe muscles that take their name from earthworms.
o | Abductor pollicis longus | abductor digiti I longus; abductor digiti primi longus; extensor carpi obliquus; abductor pollicis longus muscle | Runs to the dewclaw and causes a wrist tendon strain in dogs.
o | Brachioradialis | brachioradialis muscle | Thin and sometimes missing in dogs, but obvious in cats.
o | Articularis genus | articularis genus muscle | A scrap of muscle that keeps the joint capsule from pinching.
o | Caudal crural abductor | abductor cruris caudalis; tenuissimus; caudal crural abductor muscle; abductor cruris caudalis muscle | A ribbon under the biceps femoris that surprises first-year students.
o | Piriformis | piriformis muscle | Famous for sciatica in people, but a quiet hip muscle in dogs.
o | Quadratus lumborum | quadratus lumborum muscle; QL | Human massage clients know it, and the QL block is bringing it to dogs.
o | Quadratus plantae | quadratus plantae muscle | A small sole muscle that joins a deep flexor tendon.
o | Longus colli | longus colli muscle | Split in the ventral slot approach to neck discs.
o | Longus capitis | longus capitis muscle | Runs under the neck to the skull, close to the carotid.
o | Suboccipital muscles | rectus capitis dorsalis major; rectus capitis dorsalis minor; obliquus capitis caudalis; obliquus capitis cranialis; rectus capitis dorsalis intermedius; rectus capitis dorsalis | Deep head movers that neurosurgeons and dissectors know.
o | Intertransversarii | intertransversarius; intertransverse muscles; intertransversarii muscles | Tiny slips between the vertebral wings.
o | Interspinales | interspinalis; interspinous muscles; interspinales muscles | Join neighboring spines, and usually go unmentioned.
o | Rotatores | rotators; rotatores muscles; rotator muscles | Among the deepest and shortest muscles in the back.
o | Serratus dorsalis | serratus dorsalis cranialis; serratus dorsalis caudalis; serratus posterior; dorsal serrate | Thin breathing helpers that sit over the ribs.
o | Transversus thoracis | transverse thoracic; transversus thoracis muscle; triangularis sterni | Lines the inside of the breastbone.
o | Levatores costarum | levator costarum; levatores costarum muscles | Small muscles that lift the ribs during a breath.
o | Retractor costae | retractor costae muscle | A small muscle behind the last rib that few anatomy students remember.
o | Mylohyoideus | mylohyoid; mylohyoid muscle; mylohyoideus muscle | A sling under the tongue that is part of the jaw floor.
o | Geniohyoideus | geniohyoid; geniohyoid muscle; geniohyoideus muscle | Pulls the hyoid forward when a dog swallows.
o | Genioglossus | genioglossus muscle | Sticks the tongue out, and is known from human sleep apnea.
o | Hyoglossus | hyoglossus muscle | A tongue muscle that flattens and pulls it back.
o | Styloglossus | styloglossus muscle | Draws the tongue backward from the skull base.
o | Stylohyoideus | stylohyoid; stylohyoid muscle; stylohyoideus muscle | A thin strap that crosses the digastric.
o | Thyrohyoideus | thyrohyoid; thyrohyoid muscle; thyrohyoideus muscle | Links the larynx to the hyoid during swallowing.
o | Cricothyroideus | cricothyroid; cricothyroid muscle; cricothyroideus muscle | Tenses the vocal cords and has its own nerve supply.
o | Cricoarytenoideus dorsalis | dorsal cricoarytenoid; cricoarytenoideus dorsalis muscle; CAD; posterior cricoarytenoid; dorsal cricoarytenoid muscle | The only muscle that opens the larynx, so its loss means laryngeal paralysis.
o | Thyroarytenoideus | thyroarytenoid; vocalis; ventricularis; vocalis muscle; vocal muscle | Closes the vocal folds for barking.
o | Cricopharyngeus | cricopharyngeal; cricopharyngeal muscle; upper esophageal sphincter; cricopharyngeus muscle | Fails to relax in a rare swallowing disorder of puppies.
o | Levator nasolabialis | levator nasolabialis muscle; levator nasolabial | Raises the lip in a snarl.
o | Zygomaticus | zygomaticus muscle; zygomatic muscle | Pulls back the corner of the mouth.
o | Frontalis | frontalis muscle; frontal muscle | Moves the forehead and ears in expressive dogs.
o | Ear muscles | auricular muscles; auricularis; auricular muscle; parotidoauricularis; ear muscle; rostral auricular muscles; scutuloauricularis | Dogs have many of them, which is why the ears say so much.
o | Levator palpebrae superioris | levator palpebrae; levator palpebrae superioris muscle | Lifts the upper lid and fails in oculomotor nerve damage.
o | Muller's muscle | mullers muscle; superior tarsal muscle | A smooth muscle that fails in Horner's syndrome.
o | Iris sphincter | pupillary sphincter; sphincter pupillae; iris sphincter muscle; iris muscle; pupillary constrictor; iris constrictor | Shrinks the pupil in the light reflex, though few people picture a muscle there.
o | Tensor tympani | tensor tympani muscle | Pulls on the eardrum to dampen loud sound.
o | Soft palate muscles | levator veli palatini; tensor veli palatini muscle; palatinus; palatine muscle; tensor veli palatini; muscles of the soft palate; soft palate muscle | They lift and tighten the palate, which matters most in flat-faced dogs.
o | Bulbospongiosus | bulbospongiosus muscle; bulbocavernosus | Contracts in the bulbocavernosus reflex and at ejaculation.
o | Ischiocavernosus | ischiocavernosus muscle | Helps maintain an erection, and is cut in some perineal surgery.
o | Retractor penis | retractor penis muscle | A smooth muscle strap met in scrotal urethrostomy.
o | Ischiourethralis | ischiourethralis muscle | A small pelvic muscle that hardly anyone can place.
o | Rectococcygeus | rectococcygeus muscle; rectococcygeal | Smooth muscle that ties the rectum to the tail.
o | Tail muscles | sacrocaudalis; sacrocaudalis dorsalis lateralis; sacrocaudalis dorsalis medialis; tail muscle; sacrocaudalis ventralis; intertransversarii caudae; sacrococcygeus; sacrocaudalis dorsalis | Raises and wags the tail, so it earns a smile more than a mention.
o | Trachealis | trachealis muscle; tracheal muscle | The soft roof of the windpipe that sags in tracheal collapse.
o | Pyloric sphincter | pyloric muscle | A ring of gut muscle that people file under stomach.
o | Myometrium | uterine muscle | The muscle of the uterus, which most people call an organ.
o | Arrector pili | arrector pili muscle; arrectores pilorum; piloerector muscle; arrector pili muscles; piloerector | Raises the hackles, one tiny bundle per hair follicle.
o | Internal anal sphincter | internal anal sphincter muscle; sphincter ani internus | The smooth muscle ring that works without a dog thinking about it.
o | Articularis coxae | articularis coxae muscle | A tiny slip over the hip capsule, seen only in careful dissections.
o | Rectus capitis ventralis | rectus capitis lateralis; rectus capitis ventralis muscle | A short muscle between the atlas and the base of the skull.
o | Rectus thoracis | rectus thoracis muscle | A flat chest-wall strap that continues the line of the rectus abdominis.
o | Lateral cricoarytenoid | cricoarytenoideus lateralis; cricoarytenoideus lateralis muscle | Swings the vocal folds shut, opposite to its famous dorsal partner.
o | Pharyngeal muscles | thyropharyngeus; hyopharyngeus; pterygopharyngeus; palatopharyngeus; pharyngeal constrictors; stylopharyngeus; pharyngeal muscle | Squeeze food toward the esophagus, a step nobody thinks about.
o | Levator labii maxillaris | levator labii superioris; levator labii maxillaris muscle | Lifts the upper lip beside the nose, next to the better-known snarl muscle.
o | Malaris | malaris muscle | A thin facial strip below the eye that even anatomists skip.
o | Ciliary muscle | ciliary body muscle; ciliaris | Changes the shape of the lens, and spasms painfully in uveitis.
o | Iris dilator | dilator pupillae; iris dilator muscle; pupillary dilator; pupil dilator | Opens the pupil under sympathetic control, the job lost in Horner's syndrome.
o | Stapedius | stapedius muscle | The smallest skeletal muscle, attached to a stirrup-shaped ear bone.
o | Constrictor vestibuli | constrictor vulvae; constrictor vestibuli muscle | Rings the vestibule, and helps hold the tie during mating.
o | Lower esophageal sphincter | cardiac sphincter; LES; gastroesophageal sphincter; cardia | Better known for reflux than as a muscle.
o | Semispinalis | semispinalis capitis; semispinalis cervicis; semispinalis muscle; biventer cervicis; complexus | Holds up the head and neck beneath the splenius.
o | Extensor pollicis longus | extensor indicis proprius; extensor pollicis longus et indicis proprius; extensor digiti I et II; extensor pollicis | A thread-like forearm muscle with a name longer than its belly.
o | Lateral digital flexor | flexor hallucis longus; flexor digitorum lateralis; flexor digiti I longus; lateral digital flexor muscle | The larger of the two hindlimb deep flexors.
o | Medial digital flexor | flexor digitorum longus; flexor digitorum medialis; medial digital flexor muscle | Joins its lateral partner to form the deep flexor tendon behind the hock.
o | Short digital flexor | flexor digitorum brevis; interflexorius; flexor digitorum brevis muscle; interflexorius muscle | A small paw flexor that is usually left off the list.
o | Sphincter colli | sphincter colli superficialis; sphincter colli profundus; sphincter colli muscle | Thin bands in the skin of the throat, cut without a thought in neck surgery.
o | Mentalis | mentalis muscle | A bit of muscle in the chin.
o | Transversospinalis | transversospinalis system; transversospinal muscles | The deepest group of the back, running from side bumps to midline spines.
o | Dartos | dartos muscle | Smooth muscle that wrinkles the scrotum in the cold.
q | Levator anguli oculi medialis | LAOM; puppy dog eyes muscle; puppy eyes muscle; eyebrow muscle; inner eyebrow muscle; eyebrow raiser | It lifts the inner brow into puppy-dog eyes. In a 2019 study every dog dissected had this muscle, while the wolves did not have it as a regular muscle.
x | Soleus | soleus muscle | Cats have a soleus, but dogs do not.
x | Peroneus tertius | fibularis tertius; fibularis tertius muscle; peroneus tertius muscle | Part of the horse's reciprocal apparatus. Dogs lack it.
x | Achilles tendon | common calcanean tendon; cruciate ligament; patellar tendon; nuchal ligament; patella; femur; common calcaneal tendon; linea alba; CCL; calcaneal tendon | That is a tendon, ligament or bone.
`),
  prompt("veterinary-surgical-procedure", "A surgical procedure done on animals", "Any species. Formal names, everyday names and eponyms all count.", `
h | Spay | ovariohysterectomy; OHE; spaying; OVH; spays; ovario-hysterectomy; flank spay; lap spay | The operation every vet student learns first.
h | Castration | neuter; orchiectomy; orchidectomy; neutering; gelding; cryptorchidectomy; cryptorchid castration; geld; castrate; cryptorchid surgery; desexing; fixing; gonadectomy; banding; burdizzo; elastration; caudal castration; cryptorchid; proud cut | Done in nearly every species, by nearly every vet.
h | Cystotomy | bladder stone removal; bladder stone surgery; bladder surgery; cystolithectomy; urinary bladder surgery | Bladder stones are common, so this comes quickly to small animal vets.
h | Amputation | limb amputation; leg amputation; hindlimb amputation; forelimb amputation; forequarter amputation; coxofemoral disarticulation; disarticulation | Tripod pets are so familiar that everyone can name it.
h | C-section | cesarean section; caesarean; cesarean; caesarean section; hysterotomy; C section | Bulldogs and heifers keep this one in every vet's mind.
p | Declaw | onychectomy; declawing; claw removal; deungulation; nail removal | The most argued-about operation, and now banned in many places.
m | Gastropexy | GDV surgery; stomach tacking; preventive gastropexy; incisional gastropexy; prophylactic gastropexy; belt loop gastropexy; laparoscopic gastropexy; pexy; derotation | Offered to Great Danes at spay time to prevent a twisted stomach.
m | Enterotomy | foreign body removal; intestinal foreign body removal; foreign body surgery | Socks and toys make this a weekly job in some hospitals.
m | Gastrotomy | stomach foreign body removal; stomach surgery | Opening the stomach, which is easily confused with gastrostomy.
m | Splenectomy | spleen removal; removal of the spleen; partial splenectomy | A bleeding splenic mass is the emergency people remember.
m | Enucleation | eye removal; eyeball removal; removal of the eye; subconjunctival enucleation; transpalpebral enucleation | Easy to picture, and common in every type of practice.
m | Intestinal resection and anastomosis | R and A; enterectomy; resection and anastomosis; bowel resection; intestinal resection; anastomosis; intestinal anastomosis; jejunectomy; R&A | The step beyond enterotomy, when bowel has died.
m | Exploratory laparotomy | laparotomy; celiotomy; exploratory; ex lap; abdominal exploratory; exploratory celiotomy; abdominal exploration; flank laparotomy; ex-lap; exploratory surgery; abdominal surgery; coeliotomy | The look-around surgery that goes by many names.
m | Tooth extraction | dental extraction; extractions; exodontia; extraction; dental surgery; full mouth extraction; surgical extraction; exodontics; oral surgery; tooth removal | Done daily, though many people do not think of it as surgery.
m | Mass removal | lumpectomy; tumor removal; skin mass removal; mass excision; lump removal; excisional biopsy; lipoma removal; tumor excision; wide excision; marginal excision; nodulectomy; goldfish tumor removal; mast cell tumor removal | A plain phrase that covers a large share of small animal surgery.
m | TPLO | tibial plateau leveling osteotomy; cruciate repair; ACL surgery; cruciate surgery; CCL repair; CCL surgery; ACL repair; cranial cruciate ligament repair; tibial plateau levelling osteotomy | The famous knee surgery for dogs with torn cruciates.
m | Femoral head ostectomy | FHO; femoral head and neck excision; FHNE; femoral head and neck ostectomy; excision arthroplasty; femoral head excision; FHNO | A simple hip salvage that general practitioners do as well.
m | Perineal urethrostomy | PU; PU surgery; perineal urethrostomies | The last resort for the repeatedly blocked tomcat.
m | Hernia repair | herniorrhaphy; hernioplasty; umbilical hernia repair; diaphragmatic hernia repair; inguinal hernia repair; perineal hernia repair; perineal herniorrhaphy; diaphragmatic herniorrhaphy; scrotal hernia repair; hernia; inguinal hernia; umbilical hernia; perineal hernia; hiatal hernia repair; hiatal hernia | Often added to a puppy spay, so it feels minor.
m | Fracture repair | internal fixation; ORIF; plating; bone plating; external fixation; IM pinning; open reduction and internal fixation; bone plate; intramedullary pinning; fracture fixation; external skeletal fixation; osteosynthesis; pinning; IM pin; cerclage; cerclage wire; external fixator | A broad answer that surgeons would split by bone and implant.
m | Cherry eye repair | third eyelid gland replacement; morgan pocket; pocket technique; cherry eye surgery; gland replacement; cherry eye replacement; nictitans gland replacement | Bulldog clinics do it all the time.
m | Entropion repair | hotz-celsus; hotz celsus; eyelid surgery; blepharoplasty; entropion surgery; entropion correction; hotz-celsus procedure; eyelid tacking; entropion | Rolled-in eyelids are a Shar-Pei classic.
m | Mastectomy | mammectomy; mammary gland removal; lumpectomy of the mammary gland; mammary chain removal; mastectomies; radical mastectomy; regional mastectomy; mammary chain excision | Linked with late-spayed dogs and with cats, whose tumors are often malignant.
m | Dehorning | cornuectomy; disbudding; horn removal; cosmetic dehorning; dehorn | A routine calf chore that small animal people forget.
m | Tail docking | caudectomy; tail amputation; docking; partial caudectomy; tail dock; tail removal | Banned for looks in many countries, but still done for injuries.
m | Ear cropping | cosmetic otoplasty; ear crop; otoplasty; cropping | A debated cosmetic procedure that many vets refuse to do.
m | Displaced abomasum surgery | LDA surgery; omentopexy; abomasopexy; pyloropexy; DA surgery; right flank omentopexy; toggle pin; LDA repair; toggle; displaced abomasum repair; roll and toggle; pyloro-omentopexy; RDA | Every dairy vet's bread and butter, but unseen in cities.
m | Rumenotomy | hardware surgery; rumen surgery | Reaching into the rumen for wire is a story cattle vets love.
m | Orthopedic surgery | orthopaedic surgery; bone surgery | A whole specialty, so a surgeon would ask which operation.
z | Ovariectomy | OVE; oophorectomy; ovary removal; laparoscopic ovariectomy; laparoscopic spay; standing ovariectomy | Standard in much of Europe, where the uterus is left in place.
z | Vasectomy | vasectomies; teaser surgery | Used to make teaser rams and tomcats rather than for birth control.
z | Nephrectomy | kidney removal; ureteronephrectomy; nephroureterectomy | Possible because one good kidney is enough, though few cases need it.
z | Nephrotomy | nephrolithotomy; kidney stone removal | Cutting into a kidney risks its function, so it is chosen rarely.
z | Ureterotomy | ureteral surgery | Blocked ureters in cats made this a specialist's field.
z | Urethrotomy | prescrotal urethrotomy; perineal urethrotomy; urethral surgery; ischial urethrotomy | Opens a blocked urethra when flushing fails.
z | Tube cystostomy | cystostomy; cystostomy tube | A drain for the bladder that buys time in steers, goats and pets.
z | Cystectomy | partial cystectomy; bladder resection | Removes part of the bladder wall, usually for a tumor or dead tissue.
z | Cholecystectomy | gallbladder removal; gall bladder removal; gallbladder surgery | Mucoceles have made it more common, but it is still a referral job.
z | Cholecystotomy | biliary surgery | Opens the gallbladder but leaves it in, so it is rarely the choice.
z | Liver lobectomy | hepatectomy; partial hepatectomy; hepatic lobectomy; liver lobe removal; liver resection | A single liver tumor can be removed, which surprises many owners.
z | Lung lobectomy | pulmonary lobectomy; partial lung lobectomy; lung lobe removal | Dogs manage well without a lung lobe, but few surgeons open the chest.
z | Lobectomy | lobe removal | A half-answer, since lung, liver and thyroid all have lobes.
z | Thoracotomy | median sternotomy; sternotomy; chest surgery; intercostal thoracotomy; lateral thoracotomy; exploratory thoracotomy | The approach to the chest, not the repair itself.
z | Pericardiectomy | pericardectomy; subtotal pericardiectomy; pericardial window; subphrenic pericardiectomy; pericardiotomy | Relieves fluid that keeps coming back around the heart.
z | PDA ligation | patent ductus arteriosus ligation; ductal ligation; PDA repair; PDA surgery; PDA occlusion; amplatz canine duct occluder; PDA closure; ductus arteriosus ligation | One of the few heart defects that surgery can cure.
z | Pacemaker implantation | pacemaker; pacemaker placement; pacing | Dogs can wear pacemakers, a fact clients enjoy more than quizzes do.
z | Mitral valve repair | open heart surgery; heart surgery; valve repair; TEER; mitral valve surgery; mitral clamp; transcatheter edge-to-edge repair | Offered in only a handful of centers around the world.
z | Portosystemic shunt ligation | shunt ligation; ameroid constrictor; liver shunt surgery; shunt surgery; cellophane banding; PSS surgery; ameroid ring placement; shunt attenuation; ameroid constrictor placement; PSS ligation; portosystemic shunt attenuation; PSSS; shunt; ameroid | Small puppies with liver shunts go to specialists for this.
z | Adrenalectomy | adrenal gland removal; adrenal removal | Risky beside the great vein in dogs, and more common in ferrets.
z | Thyroidectomy | thyroid removal; thyroid gland removal; bilateral thyroidectomy | Once the usual cure for hyperthyroid cats, before radioiodine.
z | Parathyroidectomy | parathyroid gland removal; parathyroid removal | Removes a pea-sized culprit behind high calcium.
z | Pancreatectomy | partial pancreatectomy; insulinoma removal; insulinoma resection | Chosen for insulinoma, although surgeons dislike touching the pancreas.
z | Hypophysectomy | pituitary gland removal; pituitary surgery; transsphenoidal hypophysectomy | Pituitary surgery for Cushing's is offered in very few hospitals.
z | Lymphadenectomy | lymph node removal; lymph node excision; lymph node extirpation; sentinel lymph node removal | Part of cancer staging that people rarely call a surgery.
z | Anal sacculectomy | anal gland removal; anal sac removal; anal sacculectomies; anal sac excision | Ends years of anal gland trouble, but leaks are the feared risk.
z | Total ear canal ablation | TECA; TECA-BO; TECALBO; ear canal ablation; TECA BO; total ear canal ablation and bulla osteotomy; TECA-LBO | The end point for a Cocker Spaniel's ruined ears.
z | Lateral ear canal resection | zepp procedure; zepp; lateral wall resection; lateral ear resection; ear surgery | An older ear operation that has fallen from favor.
z | Ventral bulla osteotomy | VBO; bulla osteotomy; lateral bulla osteotomy | Mostly done for cats with middle ear polyps.
z | Aural hematoma repair | hematoma repair; ear hematoma surgery; aural hematoma surgery; ear hematoma repair; aural hematoma drainage; ear hematoma | Common in floppy-eared dogs, but it feels too small to list.
z | Tracheostomy | tracheotomy; temporary tracheostomy; permanent tracheostomy; trach | The emergency airway that most vets hope never to need.
z | Laryngeal tieback | tieback; tie back; tie-back; arytenoid lateralization; laryngoplasty; prosthetic laryngoplasty; unilateral arytenoid lateralization; cricoarytenoid lateralization; laryngeal paralysis surgery | Done in old Labradors and in racehorses that roar.
z | Soft palate resection | staphylectomy; palatoplasty; elongated soft palate resection; airway surgery; BOAS surgery; brachycephalic airway surgery; folded flap palatoplasty | Flat-faced fashions have created steady demand for it.
z | Nares resection | rhinoplasty; alarplasty; alaplasty; wedge resection of the nares; stenotic nares surgery; stenotic nares repair; nares widening; nose job; stenotic nares correction | A nose job with a purpose for Pugs and Frenchies.
z | Debarking | devocalization; vocal cordectomy; bark softening; cordectomy | Rarely taught now, and illegal in some places.
z | Tracheal stenting | tracheal stent | A wire tube holds open a collapsing windpipe.
z | Hemilaminectomy | back surgery; disc surgery; IVDD surgery; spinal surgery; decompressive surgery; spinal decompression; disk surgery; mini-hemilaminectomy | The rescue operation for a paralyzed Dachshund.
z | Laminotomy | dorsal laminotomy | A window in the roof of the spine that removes less bone than a laminectomy.
z | Laminectomy | dorsal laminectomy; deep dorsal laminectomy | Opens the roof of the spine, often for lumbosacral disease.
z | Ventral slot | ventral slot decompression; ventral slotting | The underside route to a slipped neck disc.
z | Disc fenestration | fenestration; intervertebral disc fenestration | Scoops out disc material so that it cannot slip again.
z | Craniotomy | craniectomy; brain surgery; brain tumor removal; trephination of the skull | Neurosurgeons do it for tumors, and everyone else refers it.
z | Total hip replacement | hip replacement; THR; total hip arthroplasty; total joint replacement; THA | The gold-plated answer to bad hips, and expensive.
z | Triple pelvic osteotomy | TPO; double pelvic osteotomy; DPO; pelvic osteotomy | Reshapes a young dog's hip before arthritis sets in.
z | Lateral suture stabilization | extracapsular repair; lateral fabellar suture; lateral suture; extracapsular suture; tightrope; fishing line repair; ELSS; extracapsular stabilization; lateral fabellotibial suture | The nylon-line cruciate repair that general practices offer.
z | TTA | tibial tuberosity advancement | The other bone-cutting knee surgery, named less often than TPLO.
z | Patellar luxation repair | MPL repair; patella luxation repair; trochleoplasty; tibial tuberosity transposition; MPL surgery; luxating patella surgery; medial patellar luxation repair; trochlear wedge recession; sulcoplasty; TTT; trochlear groove deepening; MPL | Small dogs with slipping kneecaps keep surgeons busy.
z | Osteotomy | corrective osteotomy; ulnar osteotomy; ulnar ostectomy; wedge osteotomy; ostectomy; proximal ulnar osteotomy; distal ulnar ostectomy; deangulation; CORA based leveling osteotomy; CBLO | Bone cutting in general, which most people name by joint.
z | Arthrodesis | joint fusion; pancarpal arthrodesis; carpal arthrodesis; tarsal arthrodesis; pastern arthrodesis; proximal interphalangeal arthrodesis; partial tarsal arthrodesis | Fuses a hopeless joint so that it stops hurting.
z | Arthroscopy | joint surgery; arthroscopic surgery; arthroscopic chip removal; bone chip removal; FCP removal; OCD surgery; chip fracture removal; elbow arthroscopy | Horses get chips removed by scope, a staple of equine hospitals.
z | Arthrotomy | joint exploration; stifle exploration | Opening a joint the traditional way, now often replaced by scopes.
z | Tenotomy | tendon cutting; deep digital flexor tenotomy; biceps tenotomy; cunean tenotomy | Cuts a tendon to free a limb, from founder to clubbed feet.
z | Tendon repair | tenorrhaphy; achilles tendon repair; tendon suture | Slow to heal and long in a splint, so few people think of it.
z | Neurectomy | digital neurectomy; palmar digital neurectomy; nerving; heel nerving; sciatic neurectomy; denervation; posterior digital neurectomy; neurotomy | Equine vets once ended heel pain by cutting the nerve.
z | Conjunctival graft | conjunctival flap; conjunctival pedicle graft; conjunctival hood graft; pedicle graft | Saves an eye with a deep ulcer, usually by an ophthalmologist.
z | Keratectomy | superficial keratectomy; corneal debridement; sequestrum removal; lamellar keratectomy; corneal sequestrum removal | Scrapes or shaves the cornea, for sores that will not heal.
z | Cataract surgery | phacoemulsification; lens removal; phaco; lensectomy; intracapsular lens extraction; lens extraction; cataract removal; intraocular lens implantation | Diabetic dogs see again, but only specialists do it.
z | Evisceration | intrascleral prosthesis; intraocular prosthesis; intraocular silicone prosthesis; evisceration of the eye | Empties the eye but keeps its shell, often to hold a cosmetic ball.
z | Skin graft | reconstructive surgery; plastic surgery; full thickness skin graft; skin grafting; mesh graft; wound reconstruction; punch graft; pinch graft; graft | Covers a wound that is too large to stitch shut.
z | Wound closure | laceration repair; wound repair; stitches; suturing; suturing a wound; abscess surgery; delayed primary closure; suture; wound suturing | So everyday that people hardly call it surgery.
z | Abscess drainage | lancing; lancing an abscess; incision and drainage; I and D; abscess lancing; drain placement; penrose drain placement; lancing abscess; lance abscess | Cat bites make it common, but it sounds too simple.
z | Mandibulectomy | jaw removal; hemimandibulectomy; rostral mandibulectomy; partial mandibulectomy | Dogs eat well with half a jaw, which surprises owners.
z | Maxillectomy | partial maxillectomy; hemimaxillectomy | The upper jaw version, usually for oral tumors.
z | Gingivectomy | gingivoplasty; gum surgery; gingival flap | Dental specialists count these, while others think of cleanings.
z | Tonsillectomy | tonsil removal | Children made it famous, but dogs rarely need it.
z | Feeding tube placement | esophagostomy; E tube placement; esophagostomy tube; gastrostomy; PEG tube; jejunostomy; esophagostomy tube placement; gastrostomy tube; PEG tube placement; jejunostomy tube; percutaneous endoscopic gastrostomy; e-tube | Quick and life-saving, but often seen as nursing care.
z | Colectomy | subtotal colectomy; colon resection; colonic resection; typhlocolectomy | The answer for cats whose colon no longer works.
z | Colic surgery | equine colic surgery; enterolith removal; large colon resection; colon torsion surgery; nephrosplenic space closure; nephrosplenic ablation; colic | The big night-time operation of every equine hospital.
z | Pyloroplasty | pyloromyotomy; pyloromyotomies; y-u pyloroplasty | Widens a narrow stomach outlet in flat-faced dogs.
z | Esophagotomy | esophageal surgery; esophageal foreign body removal | Avoided when possible because the esophagus heals poorly.
z | Intussusception reduction | intussusception repair | Slides telescoped bowel back out, a classic puppy emergency.
z | Rectal prolapse repair | rectal prolapse surgery; purse string suture; rectal prolapse amputation | Farm and shelter vets see it, and others hope not to.
z | Uterine prolapse repair | uterine prolapse replacement; uterine prolapse; prolapse repair | Messy midnight work that cattle vets never forget.
z | Caslick's procedure | caslicks; caslick; vulvoplasty; caslick's operation; caslick procedure; vulvar suture; vulvar surgery | Broodmare vets do it constantly, and hardly anyone else does.
z | Episiotomy | episiotomies | Widens the vulva for a stuck puppy or a vaginal mass.
z | Penile amputation | penectomy; phallectomy; penis amputation | A last step for tumors or paralysis, seen most in horses.
z | Scrotal ablation | scrotectomy; scrotum removal | Tidies up after older dogs are neutered.
z | Prostatectomy | prostate removal; prostatic abscess drainage; prostatic surgery | High risk of incontinence keeps it rare in dogs.
z | Sinus trephination | sinusotomy; sinus flap; trephination; sinus surgery; sinus trephine; frontonasal bone flap | Drains a horse's sinuses through a small hole in the face.
z | Periosteal stripping | periosteal transection and elevation; periosteal elevation; angular limb deformity correction; hemicircumferential periosteal transection | Straightens crooked foal legs while they still grow.
z | Laparoscopy | keyhole surgery; minimally invasive surgery; laparoscopic surgery; laparoscopic assisted surgery; endoscopic surgery | A way of operating more than an operation itself.
z | Biopsy | liver biopsy; surgical biopsy; intestinal biopsy; incisional biopsy; punch biopsy; bone biopsy; wedge biopsy; kidney biopsy; skin biopsy; bone marrow biopsy | Often done under the same anesthetic, so it is overlooked.
z | Marsupialization | cyst marsupialization; abscess marsupialization | Turns a pocket into an open pouch that can drain.
z | Teat surgery | teat repair; teat laceration repair; teat amputation; supernumerary teat removal; theloscopy; extra teat removal | Dairy cows depend on it, so it is a true farm answer.
z | Claw amputation | digit amputation; toe amputation; bovine claw amputation; phalangectomy; digital amputation; claw removal in cattle; toe removal | Covers a dog's cancerous toe and a cow's infected claw.
z | Sialoadenectomy | salivary gland removal; sialocele surgery; mandibular sialoadenectomy; salivary mucocele surgery; salivary gland excision; mandibular and sublingual sialoadenectomy | Ends salivary mucoceles, and few vets can spell it.
z | Fistulotomy | fistulectomy; perianal fistula surgery; draining tract exploration; fistula repair; rectovaginal fistula repair; sinus tract exploration | Opens or removes an abnormal tunnel.
z | Organ transplant | kidney transplant; renal transplant; renal transplantation; transplant; transplantation | Cats can receive kidneys, but at only a few hospitals.
z | Caponization | poultry castration; caponizing | Castrating a rooster is old farm craft that few vets learn.
z | Wing amputation | | Wildlife rehabbers face it when a wing cannot be saved.
z | Ectropion repair | V-Y plasty; ectropion surgery; ectropion correction; V to Y plasty | The droopy-lid counterpart of entropion, and it needs surgery far less often.
z | Hysterectomy | ovary-sparing spay; ovary sparing spay; partial spay; uterus removal | Takes only the uterus, so it is requested by a small but vocal group.
z | Colpotomy | vaginotomy | Reaches a mare's ovaries through the vaginal wall.
z | Epididymectomy | tail of the epididymis removal; caudal epididymectomy | A quick way to make a teaser ram or bull.
z | Pyelolithotomy | pyelotomy; pyelolithotomies | Takes a stone from the renal pelvis without cutting the kidney itself.
z | Subcutaneous ureteral bypass | SUB; SUB placement; ureteral bypass; SUB device | An implanted detour around a cat's blocked ureter.
z | Ureteral stenting | ureteral stent; ureteral stent placement | Threads a soft tube down the ureter, which is easier in dogs than in cats.
z | Neoureterocystostomy | ureteroneocystostomy; ureteral reimplantation; ectopic ureter repair; ureter reimplantation; ectopic ureter surgery | Moves a ureter to the right place, often in a puppy that dribbles.
z | Urethrostomy | scrotal urethrostomy; prepubic urethrostomy; ischial urethrostomy; subischial urethrostomy; antepubic urethrostomy | Makes a permanent new opening, usually for dogs that keep forming stones.
z | Choledochotomy | choledochal stenting; bile duct surgery; common bile duct exploration; bile duct stenting | Opens the bile duct itself, which is delicate and avoided when possible.
z | Cholecystoenterostomy | cholecystojejunostomy; cholecystoduodenostomy; biliary diversion; biliary rerouting | Sews the gallbladder to the gut when the bile duct is blocked.
z | Balloon valvuloplasty | valvuloplasty; pulmonic stenosis repair; balloon dilation | Stretches a tight pulmonic valve through a catheter.
z | Polyp removal | nasopharyngeal polyp removal; polypectomy; ear polyp removal; traction avulsion; polyp traction | Often one firm pull is enough in a young cat.
z | Vertical ear canal ablation | vertical canal ablation; VECA | Removes only half of the canal, so it is mentioned far less than TECA.
z | Cleft palate repair | palatoplasty for cleft palate; cleft palate surgery; hard palate repair; palate repair | Tiny patients and fragile tissue make it a specialist job.
z | Laryngeal sacculectomy | sacculectomy; everted saccule removal; laryngeal saccule resection; everted laryngeal saccule removal | Part of airway surgery in Bulldogs, and usually bundled with the palate.
z | Ventriculectomy | hobday procedure; hobday; laryngeal ventriculectomy; hobday operation; laser ventriculectomy; ventriculocordectomy | Named after Frederick Hobday, who treated roaring horses with it.
z | Discectomy | diskectomy; disc removal; disk removal | Takes out the slipped disc itself.
z | Juvenile pubic symphysiodesis | JPS; pubic symphysiodesis | Seals a puppy's pelvic growth plate early to improve the hips.
z | Meniscectomy | partial meniscectomy; meniscal release; meniscal surgery; meniscus removal; caudal pole meniscectomy | Usually done during cruciate surgery, so it rarely gets its own mention.
z | Desmotomy | check ligament desmotomy; inferior check ligament desmotomy; medial patellar ligament desmotomy; annular ligament desmotomy; patellar desmotomy; accessory ligament desmotomy; superior check ligament desmotomy; check desmotomy | Cuts a ligament, for example to straighten a foal's club foot.
z | Tenectomy | tendonectomy; digital flexor tendonectomy; flexor tendonectomy; deep digital flexor tendonectomy; tendonectomies; lateral digital extensor tenectomy | Removes a bit of tendon, as in a declaw alternative or for stringhalt.
z | Third eyelid flap | nictitating membrane flap; TEF; nictitans flap | An old general practice cover for ulcers that ophthalmologists discourage.
z | Tarsorrhaphy | temporary tarsorrhaphy; eyelid suturing; blepharorrhaphy | Stitches the lids shut to protect an eye.
z | Corneal graft | corneoconjunctival transposition; CCT; corneal transplant; keratoplasty; corneal surgery; corneal repair; corneal laceration repair | Borrows clear tissue to patch a cornea, a job for ophthalmologists.
z | Keratotomy | grid keratotomy; striate keratotomy; multifocal keratotomy; diamond burr debridement; punctate keratotomy | Scratches a stubborn Boxer ulcer so that it can heal.
z | Exenteration | orbital exenteration | Clears the whole eye socket, usually for cancer, as in Hereford cattle.
z | Skin flap | axial pattern flap; advancement flap; rotational flap; subdermal plexus flap; caudal superficial epigastric flap; thoracodorsal flap; rotation flap | Slides nearby skin over a gap while keeping its blood supply.
z | Debridement | wound debridement; surgical debridement | Cutting away dead tissue is the dull half of wound surgery.
z | Root canal | root canal therapy; pulpectomy; endodontic surgery; endodontics | Saves a police dog's broken canine tooth.
z | Vital pulpotomy | pulpotomy; vital pulp therapy; pulp capping | Keeps a freshly broken tooth alive, if it is done fast.
z | Crown amputation | coronectomy; crown reduction | Used for a cat's resorbing tooth when the root has turned to bone.
z | Colopexy | right ventral colopexy; colopexies | Tacks the colon down so that it cannot prolapse or twist again.
z | Gastrectomy | partial gastrectomy; billroth I; billroth; billroth II; gastroduodenostomy; gastric resection; pylorectomy | Cuts out dead stomach wall after a bad twist, or a tumor.
z | Rectal resection | rectal pull-through; rectal pull through; proctectomy; rectal polyp removal | Removes a rectal mass, with leakage the main worry.
z | Vaginal prolapse repair | buhner suture; vaginal prolapse surgery; vaginal prolapse replacement; buhner stitch | A thick stitch around the vulva holds things in until lambing or calving.
z | Episioplasty | vulvar fold resection; recessed vulva surgery; vulvar fold removal | Trims the skin over a hooded vulva that keeps getting infected.
z | Transphyseal bridging | growth plate stapling; transphyseal screw; screw and wire; transphyseal stapling; growth retardation surgery | Slows one side of a foal's growth plate so that the leg straightens.
z | Thoracoscopy | VATS; video assisted thoracic surgery; thoracoscopic surgery | Keyhole surgery for the chest, and less familiar than the belly version.
z | Dewclaw removal | dew claw removal; dewclaw amputation; dewclaws | Breeders have it done in the first days of life.
z | Chest tube placement | thoracostomy; tube thoracostomy; thoracostomy tube; chest drain placement | An emergency skill that hovers between procedure and surgery.
z | Pinioning | pinion; deflighting; tenectomy of the wing | Zoo and waterfowl keepers know it, and pet vets hardly ever do.
z | Fasciotomy | fascia release | Cutting tight fascia gives swollen muscle room before it dies.
z | Stent placement | stent; stenting; stents | Stents open tracheas, ureters and urethras, so specialists would ask which one.
z | Coronoidectomy | subtotal coronoidectomy; coronoid removal; fragmented coronoid removal | Removes a broken piece of bone from a young dog's elbow.
z | Third eyelid removal | third eyelid excision; nictitating membrane removal | Reserved for cancer, because the third eyelid makes tears.
z | Kissing spines surgery | kissing spine surgery; interspinous ligament desmotomy; dorsal spinous process resection | Gives crowded back bones room in riding horses.
o | Thymectomy | thymoma removal; mediastinal mass removal; thymus removal | Relieves chest masses that can cause muscle weakness.
o | Omentectomy | omental resection; partial omentectomy | Removes a sheet of fat that surgeons usually prefer to keep.
o | Rib resection | chest wall resection; costectomy; rib removal; thoracic wall resection | Done for rib tumors and for some infected cattle chests.
o | Thoracic duct ligation | TDL; chylothorax surgery | A tricky operation for milky fluid in the chest.
o | Vascular ring repair | PRAA surgery; ligamentum arteriosum ligation; persistent right aortic arch surgery; vascular ring anomaly surgery; PRAA repair; PRAA ligation | Frees a puppy's trapped esophagus.
o | Embolectomy | thrombectomy; clot removal; thromboembolectomy | Clot removal is rarely tried in cats with saddle thrombus.
o | Carotid artery ligation | carotid ligation; guttural pouch surgery; carotid artery occlusion | Stops deadly bleeding from a horse's guttural pouch, or limits blood loss in head surgery.
o | Ovarian remnant removal | ovarian remnant surgery; ovarian remnant excision; stump pyometra surgery | A second look for a spayed cat that still comes into heat.
o | Pyometra surgery | pyometra spay; emergency spay; pyo surgery; uterine infection surgery; pyo spay | The same steps as a spay, but on a far sicker patient.
o | Embryo transfer | embryo collection; surgical embryo transfer | Breeding surgery that sheep and exotic vets know well.
o | Fetotomy | embryotomy; fetal extraction | Cutting up a dead calf to save the cow is grim and memorable.
o | Mulesing | mules operation | A hotly debated Australian sheep procedure.
o | Cannulation of the rumen | rumen fistulation; rumenostomy; ruminal cannulation; rumen fistula; fistulated cow; rumen cannulation | Makes the cow with a window that every student visits.
o | Abomasotomy | abomasal surgery; abomasal impaction surgery | Opens the cow's true stomach, which is far less common than tacking it.
o | Proventriculotomy | | Opens a bird's glandular stomach, often to remove swallowed metal.
o | Shell repair | turtle shell repair | Reptile vets mend cracked turtles with surprising materials.
o | Hoof wall resection | hoof resection; coffin bone debridement; hoof surgery; solar abscess drainage | Farriers and vets share this work on badly damaged feet.
o | Myectomy | fibrotic myopathy surgery; semitendinosus tenotomy; myotenectomy; pectineal myectomy | Removes a strip of muscle, once a popular fix for hip dysplasia pain.
o | Rhizotomy | nerve root resection; cordotomy | Cuts a nerve root, a move few vets ever make.
o | Vagotomy | | Known from physiology experiments more than from clinics.
o | Vertebral stabilization | spinal stabilization; atlantoaxial stabilization; spinal fusion; vertebral distraction; wobbler surgery; cervical fusion; kerf cut cylinder; bagby basket; lumbosacral stabilization; basket surgery; ventral stabilization | Pins, screws or baskets steady a spine, in small dogs or wobbler horses.
o | Limb sparing | limb salvage; limb-sparing surgery; endoprosthesis; limb spare; bone transport | Replaces cancerous bone so that the dog can keep its leg.
o | Hemipelvectomy | pelvectomy; ischiectomy | Takes part of the pelvis along with a tumor.
o | Scapulectomy | partial scapulectomy | Dogs can walk without a shoulder blade, a well-kept secret.
o | Nosectomy | nasal planectomy; nasal planum resection; planectomy; nosectomies; planum resection; rhinectomy | Cats with sun-caused nose cancer do well after it.
o | Pinnectomy | ear amputation; pinna removal; pinna amputation; auriculectomy; ear flap removal | Mostly for white cats with sun-damaged ears.
o | Glossectomy | tongue amputation; partial glossectomy; tongue removal | Dogs adapt to losing much of the tongue, which few would guess.
o | Cheiloplasty | lip surgery; commissurotomy; commissurorrhaphy; cleft lip repair; cheilorrhaphy | Reshapes the lips of heavy droolers.
o | Parotid duct transposition | PDT; parotid duct surgery | Reroutes saliva to wet a dry eye.
o | Iridectomy | sclerotomy; iridotomy | Removes a piece of iris, sometimes for a pigmented tumor.
o | Distichia removal | cryoepilation; electroepilation; eyelash removal; distichiasis surgery; ectopic cilia removal; electrolysis | Freezes or zaps misplaced lashes.
o | Medial canthoplasty | canthoplasty; lateral canthoplasty; canthal closure; lateral canthal closure | Narrows the gaping eyelids of Pugs.
o | Laser surgery | electrosurgery; laser ablation | Names a tool more than a single operation.
o | Musk gland removal | descenting; descent; ferret descenting; scent gland removal; skunk descenting; anal sacculectomy in ferrets | Done to ferrets and skunks, and to musky goats.
o | Venom gland removal | venomoid surgery; venomoid | Venomoid surgery on pet snakes is condemned by most reptile vets.
o | Fish surgery | pneumocystoplasty; swim bladder repair; buoyancy surgery; swim bladder surgery; goldfish surgery | Yes, goldfish get operations, a delightful surprise to most people.
o | Bladder marsupialization | urinary bladder marsupialization | A last resort for goats with blocked urethras.
o | Colposuspension | colposuspensions; urethral sling | Pulls the bladder neck forward to help a leaky spayed dog.
o | Urethropexy | urethropexies | Tacks the urethra in place for incontinence, and few surgeons mention it.
o | Cystopexy | bladder tacking | Tacks the bladder to the body wall, usually in perineal hernia cases.
o | Myringotomy | tympanotomy; ear drum puncture | A needle hole in the eardrum that dermatologists do more than surgeons.
o | Extraluminal tracheal rings | prosthetic tracheal rings; tracheal ring prosthesis; tracheal rings; tracheoplasty | Props a collapsing windpipe from the outside.
o | Tracheal resection and anastomosis | tracheal resection; tracheal anastomosis | Joins the windpipe after a tear or a tight scar is cut out.
o | Corpectomy | lateral corpectomy; partial corpectomy; partial lateral corpectomy | Carves a slot in the vertebral body to reach an old, hard disc.
o | Foramen magnum decompression | suboccipital decompression; FMD; chiari surgery | Done for Cavaliers with Chiari-like malformation.
o | Ventriculoperitoneal shunt | VP shunt; hydrocephalus surgery; ventriculoperitoneal shunting; VP shunt placement | Drains extra brain fluid into the belly of a hydrocephalic puppy.
o | Elbow replacement | total elbow replacement; total elbow arthroplasty; TER | Far rarer than new hips, and harder to get right.
o | Joint lavage | arthroscopic lavage; joint flush; joint flushing | A race against infection in a foal's joint.
o | Tenodesis | biceps tenodesis | Moves a tendon's anchor, usually the biceps in a sore shoulder.
o | Colotomy | pelvic flexure enterotomy; pelvic flexure colotomy | Avoided in dogs, but routine for emptying a horse's large colon.
o | Gastrojejunostomy | gastroenterostomy | Hooks the stomach to the jejunum, seen in foals with a blocked duodenum.
o | Esophagectomy | esophageal resection; partial esophagectomy; esophageal anastomosis | The esophagus stretches poorly, so surgeons rarely remove any.
o | Esophageal myotomy | heller myotomy; esophagomyotomy; myotomy; cricopharyngeal myotomy; cricopharyngeal myectomy | Cuts tight muscle so that food can pass, borrowed from human surgery.
o | Enteroplication | bowel plication; enteropexy; intestinal plication | Folds the bowel in loops to prevent a repeat intussusception.
o | Vaginoplasty | vaginal septum resection; vestibuloplasty; vaginal surgery; vaginectomy | Fixes birth defects of the vagina that few owners ever notice.
o | Vulvectomy | vulvar resection; partial vulvectomy | Removes vulvar cancer, sometimes in sun-exposed cattle.
o | Pouret procedure | perineal body transection; perineal reconstruction | Goes further than a Caslick's for a mare with a sunken vulva.
o | Phallopexy | bolz procedure; penile fixation; bolz operation | Anchors a paralyzed penis inside a horse's sheath.
o | Posthioplasty | preputial reconstruction; preputioplasty; circumcision; reefing; posthetomy; preputial surgery; phimosis surgery; preputial resection; phimosis repair | Reshapes the sheath, as in bulls with a prolapsed prepuce.
o | Penile translocation | teaser bull surgery; gomer bull surgery; penile deviation; sidewinder surgery | Moves the penis sideways to make a teaser bull, a true cattle vet answer.
o | Omentalization | prostatic omentalization; prostatic omentalisation | Packs a cyst or abscess with omentum, the belly's own bandage.
o | Rhinotomy | dorsal rhinotomy; nasal surgery; ventral rhinotomy; turbinectomy | Opens the nose, a bloody job that vets prefer to avoid.
o | Oronasal fistula repair | oronasal fistula closure; oroantral fistula repair | Closes the hole left behind by a bad canine tooth.
o | Cisterna chyli ablation | cisterna chyli resection | An add-on to thoracic duct ligation that only a surgeon would name.
o | Heartworm extraction | caval syndrome surgery; heartworm removal; heartworm retrieval; heartworm surgery | Fishing worms out through the neck vein is unforgettable to watch.
o | Embolization | coil embolization; transarterial embolization; coil embolisation; vessel occlusion | Plugs a vessel from the inside under x-ray guidance.
o | Laparoscopic insemination | surgical insemination; surgical artificial insemination; laparoscopic AI; intrauterine insemination; surgical AI | Puts frozen ram semen straight into the uterus.
o | Typhlotomy | cecotomy | Opens an impacted cecum in a horse.
o | Ingluviotomy | crop surgery; crop burn repair; ingluvotomy; crop repair; crop fistula repair | Opening the crop, a term that only bird vets use daily.
o | Ventriculotomy | gizzard surgery; gizzard foreign body removal | Opens the gizzard, whose thick muscle is hard to close.
o | Salpingohysterectomy | avian spay; oviduct removal; chicken spay | A bird spay takes the oviduct and leaves the ovary.
o | Air sac cannulation | air sac tube placement; air sac tube | Lets a bird breathe through its side when the windpipe is blocked.
o | Plastron osteotomy | plastronotomy; celiotomy in turtles; turtle surgery | Sawing a window in a turtle's belly shell is a crowd-pleasing story.
o | Streetnail procedure | street nail procedure; streetnail; navicular bursa surgery; navicular bursoscopy | Opens the sole of the foot after a nail reaches the navicular bursa.
o | Forssell's operation | forssells; cribbing surgery; modified forssells; modified forssells procedure; wind sucking surgery; forssells procedure | Cuts neck muscles and nerves to stop a horse from cribbing.
o | Neurorrhaphy | nerve repair; nerve decompression; brachial plexus surgery; nerve suture; nerve graft | Stitching a nerve needs a microscope and a lot of patience.
o | Sympathectomy | adrenergic denervation | Cuts sympathetic nerves, mostly in research papers.
o | Bone graft | bone grafting; cancellous bone graft; autograft; bone allograft | A scoop of marrow bone that helps a slow fracture heal.
o | Skin fold resection | lip fold resection; lip fold removal; tail fold resection; facial fold resection; nasal fold resection; skin fold removal; screw tail surgery; tail fold amputation; nasal fold removal | Takes away damp wrinkles that keep getting infected.
o | Glaucoma surgery | gonioimplant; glaucoma shunt; cyclophotocoagulation; goniovalve; ahmed valve; laser cyclophotocoagulation; cyclocryotherapy; gonioimplantation | Lowers eye pressure with lasers or tiny drains.
o | Vitrectomy | vitreocentesis | Removes the jelly of the eye, usually on the way to the retina.
o | Retinal reattachment | retinopexy; retinal surgery; retinal detachment surgery; laser retinopexy; retinal detachment repair | Only a few eye specialists do it for dogs.
o | Canthotomy | lateral canthotomy | One snip at the corner of the lids gives more room.
o | Proptosis replacement | proptosis repair; proptosed globe replacement; eye replacement; globe replacement; proptosis surgery; replacing a proptosed eye | Popping a Pug's eye back in is a tale every emergency vet tells.
o | Rhytidectomy | face lift; facelift; brow lift; forehead lift; stellate rhytidectomy; brow sling | A real facelift, done so that a wrinkled dog can see.
o | Cryosurgery | cryotherapy; freezing a tumor; cryoablation | Freezes small skin lumps and equine sarcoids.
o | Lithotripsy | laser lithotripsy; stone breaking; shock wave lithotripsy | Shatters stones with a laser or shock waves instead of a scalpel.
o | Ear tipping | ear tip removal; TNR ear tip; eartipping | The quick mark that shows a feral cat is already neutered.
o | Tooth disarming | canine disarming; disarming; tooth shortening | Cutting down canine teeth is now widely discouraged.
o | Arytenoidectomy | partial arytenoidectomy | Removes a diseased throat cartilage in a racehorse when a tieback will not do.
o | Epiglottic entrapment release | epiglottic entrapment surgery; axial division; epiglottic entrapment correction | A quick fix with a hooked blade that racetrack vets know well.
o | Splint bone removal | splint bone resection; splint bone amputation; splint ostectomy; metacarpal ostectomy; metatarsal ostectomy | A broken splint bone can simply be taken out of a horse's leg.
o | Sequestrectomy | bone sequestrum removal; sequestrum removal from bone | Removes dead bone after a kick wound to a horse's cannon.
o | Umbilical resection | omphalectomy; navel surgery; umbilical remnant resection; omphalophlebitis surgery; umbilectomy | Cuts out an infected navel stalk in a foal or calf.
o | Hip toggle | toggle rod stabilization; hip toggle stabilization; toggle pin fixation of the hip; hip luxation repair; open reduction of hip luxation | An artificial ligament holds a dislocated hip in place.
o | Pneumonectomy | lung removal; whole lung removal | Takes out the entire lung on one side, far rarer than a single lobe.
o | Cheek tooth repulsion | tooth repulsion; dental repulsion; repulsion | An older way to drive out a horse's cheek tooth from its root end.
o | Serosal patch | serosal patching; jejunal patch | A loop of healthy gut is sewn over a weak repair like a living bandage.
o | Triple tibial osteotomy | TTO | Three cuts in the shin bone blend the ideas behind TPLO and TTA.
o | Beak repair | beak reconstruction; beak prosthesis | Acrylic and wire can rebuild the broken beak of a parrot or toucan.
o | Tail pocket excision | tail pocket; tail pocket removal | Bulldogs with ingrown tails trap filth in a deep pocket.
o | Feather cyst removal | feather cyst; feather cyst excision | Canaries grow ingrown feathers that must be cut out.
o | Salpingectomy | egg binding surgery | Removes the oviduct of a hen or parrot that keeps laying trouble.
q | Typhlectomy | cecectomy; cecal resection; cecal amputation; cecum removal; partial typhlectomy; caecectomy | This is removal of the cecum. The word comes from the Greek for blind, because the cecum is the blind gut.
x | Abdominocentesis | thoracocentesis; cystocentesis; arthrocentesis; pericardiocentesis; belly tap; fine needle aspirate; FNA; rumenocentesis; CSF tap | A needle procedure, not surgery.
x | Physical exam | ultrasound; radiograph; x-ray; vaccination; endoscopy; blood draw; dental cleaning; microchipping; anesthesia; necropsy; bandaging; splinting; casting; hoof trimming; nail trim; CT; MRI; chemotherapy; radiation therapy; microchip; bandage; vaginoscopy; colonoscopy; cystoscopy | That is not a surgical procedure.
`),
  prompt("amphibian-species", "An amphibian", "Frogs, toads, salamanders, newts and caecilians. Common or scientific names of species or groups.", `
h | Frog | frogs; anura; anuran; rana; true frog; pond frog | The first amphibian that anyone thinks of.
h | Toad | toads; bufo; true toad; garden toad; bufonidae | Close behind the frog, warts and all.
h | Salamander | salamanders; caudata; urodela; caudate | The tailed amphibian most people learn in school.
h | Newt | newts; pond newt; triturus | Remembered from witches' brews and garden ponds.
p | Axolotl | axolotls; ambystoma mexicanum; mexican walking fish; mexican salamander | Pet, lab star and video game character, so everyone feels clever saying it.
m | Bullfrog | american bullfrog; lithobates catesbeianus; rana catesbeiana; bullfrogs; bull frog | The deep voice of the pond, and the classic dissection frog in class.
m | Tree frog | treefrog; tree frogs; hyla; treefrogs; hylidae; hylid | A familiar group, though most people stop before naming a species.
m | Poison dart frog | dart frog; poison frog; poison arrow frog; dendrobatid; dendrobates; poison dart frogs; dart frogs; dendrobatidae | Bright colors and toxic skin make it a zoo favorite.
m | Cane toad | marine toad; rhinella marina; bufo marinus; bufo toad; giant toad; cane toads; giant neotropical toad | Dog owners in Florida and Queensland know it as a poisoner.
m | Red-eyed tree frog | agalychnis callidryas; red eyed treefrog; red eye tree frog; agalychnis | The poster frog of the rainforest.
m | Hellbender | snot otter; cryptobranchus; cryptobranchus alleganiensis; eastern hellbender; hellbenders; ozark hellbender; mud devil; lasagna lizard | A giant American salamander with unforgettable nicknames.
m | Tiger salamander | ambystoma tigrinum; tiger salamanders; barred tiger salamander; eastern tiger salamander; ambystoma mavortium | The common pet salamander of the US.
m | African clawed frog | xenopus; xenopus laevis; clawed frog; african clawed frogs; clawed toad; platanna | Famous in laboratories, and once used as a pregnancy test.
m | Leopard frog | northern leopard frog; lithobates pipiens; rana pipiens; southern leopard frog; leopard frogs; plains leopard frog; rio grande leopard frog | The spotted frog of American ponds and biology labs.
m | Pacman frog | horned frog; ceratophrys; ornate horned frog; argentine horned frog; cranwells horned frog; south american horned frog; pac man frog; pacman frogs; ceratophrys ornata; ceratophrys cranwelli; surinam horned frog; pacman | A round, all-mouth pet that exotic vets see often.
m | Fire salamander | salamandra salamandra; fire salamanders; salamandra; european fire salamander | Black, yellow and tied to old European legend.
m | Caecilian | caecilians; gymnophiona; apoda; cecilian; gymnophione; koh tao caecilian; ichthyophis; sagalla caecilian; dermophis mexicanus; mexican burrowing caecilian; banded caecilian; varagua caecilian | The legless third group, which biology fans love to mention.
m | Fire-bellied toad | fire belly toad; bombina; oriental fire-bellied toad; fire bellied toads; firebelly toad; bombina orientalis; european fire-bellied toad; bombina bombina; fire-bellied frog; yellow bellied toad; yellow-bellied toad; bombina variegata | A cheap pet store favorite with an orange warning belly.
m | White's tree frog | dumpy tree frog; litoria caerulea; australian green tree frog; whites tree frog; dumpy frog; whites treefrog; ranoidea caerulea; smiling frog | A chubby, calm pet that tends to become obese.
m | American toad | anaxyrus americanus; eastern american toad; american toads; bufo americanus; anaxyrus | The usual backyard toad, though people just say toad.
m | Tadpole | tadpoles; pollywog; froglet; polliwog | A life stage and not a species, but certainly an amphibian.
z | Common frog | rana temporaria; european common frog; common frogs; grass frog; european frog | Britain's garden pond frog, the one most children raise from spawn.
z | Common toad | bufo bufo; european toad; common toads; european common toad | Volunteers carry it across British roads each spring.
z | Goliath frog | conraua goliath; giant slippery frog; goliath bullfrog; goliath frogs | The world's largest frog, and rarer than its fame suggests.
z | Green frog | lithobates clamitans; bronze frog; rana clamitans; green frogs | Common in American ponds, but often mistaken for a small bullfrog.
z | Wood frog | lithobates sylvaticus; rana sylvatica; wood frogs | Freezes solid in winter and thaws alive in spring.
z | Pickerel frog | lithobates palustris; rana palustris; pickerel frogs | Has squared spots, and is usually called a leopard frog by mistake.
z | Spring peeper | pseudacris crucifer; peeper; peepers; spring peepers | Its chorus announces spring in the eastern US.
z | Green tree frog | american green tree frog; hyla cinerea; dryophytes cinereus; green treefrog; american green treefrog | A sleek southern frog that clings to porch windows.
z | Gray tree frog | grey tree frog; hyla versicolor; dryophytes versicolor; gray treefrog; copes gray treefrog; eastern gray treefrog | Changes color like bark, so it is heard more than seen.
z | Pacific tree frog | pacific chorus frog; pseudacris regilla; pacific treefrog; northern pacific tree frog | The ribbit of Hollywood films comes from this western frog.
z | Chorus frog | pseudacris; western chorus frog; boreal chorus frog; chorus frogs; upland chorus frog | Tiny callers that people hear but cannot name.
z | Cuban tree frog | osteopilus septentrionalis; cuban treefrog; osteopilus | An invader in Florida that eats the local tree frogs.
z | European tree frog | hyla arborea; european treefrog; common tree frog | The bright little climber of central European reeds.
z | Barking tree frog | hyla gratiosa; barking treefrog | A stout southern frog with a call like a small dog.
z | Milk frog | amazon milk frog; mission golden-eyed tree frog; trachycephalus resinifictrix; blue milk frog; amazon milk frogs; trachycephalus | A blue-and-brown zoo and pet frog named for its toxic white slime.
z | Waxy monkey tree frog | waxy monkey frog; monkey frog; phyllomedusa sauvagii; phyllomedusa; tiger leg monkey frog; waxy tree frog | Rubs wax on its skin to keep from drying out.
z | Glass frog | glass frogs; centrolenidae; centrolenid; glassfrog; hyalinobatrachium | You can see its organs through the belly.
z | Golden poison frog | phyllobates terribilis; golden dart frog; golden poison dart frog; golden poison arrow frog; phyllobates | One of the most toxic animals alive, all in a two-inch frog.
z | Blue poison dart frog | dendrobates tinctorius azureus; dyeing poison dart frog; dendrobates azureus; blue dart frog; dendrobates tinctorius; dyeing dart frog; blue poison frog; okopipi | The electric blue frog on many zoo signs.
z | Strawberry poison dart frog | blue jeans frog; oophaga pumilio; strawberry poison frog; strawberry dart frog; blue jeans dart frog; oophaga | Feeds its tadpoles unfertilized eggs.
z | Green and black poison dart frog | dendrobates auratus; green and black dart frog | A beginner's dart frog in the pet trade.
z | Mantella | golden mantella; mantella aurantiaca; mantellas; mantella frog; malagasy poison frog; mantella frogs | Madagascar's answer to the dart frogs.
z | Tomato frog | dyscophus; dyscophus antongilii; tomato frogs; dyscophus guineti | A plump red frog from Madagascar that keepers enjoy.
z | African bullfrog | pixie frog; pyxicephalus adspersus; pixie bullfrog; giant african bullfrog; pyxie frog; pyxicephalus; african bullfrogs | A dinner-plate pet whose nickname comes from its Latin name.
z | African dwarf frog | hymenochirus; dwarf clawed frog; african dwarf frogs; congo dwarf clawed frog; hymenochirus boettgeri; dwarf frog | Sold in tiny desktop tanks at pet stores.
z | Budgett's frog | lepidobatrachus; lepidobatrachus laevis; hippo frog; budgetts frogs; freddy krueger frog; budgett frog | Screams when annoyed, which made it an internet star.
z | Spadefoot toad | spadefoot; scaphiopus; spea; eastern spadefoot; plains spadefoot; couchs spadefoot; spadefoot toads; great basin spadefoot; common spadefoot; pelobates; spadefoots; spadefoot frog | Hides underground until heavy rain calls it out.
z | Fowler's toad | anaxyrus fowleri; fowlers toads; bufo fowleri | An American toad look-alike with a bleating call.
z | Colorado River toad | sonoran desert toad; incilius alvarius; bufo alvarius; sonoran toad | Its psychoactive venom has drawn unwanted attention.
z | Golden toad | incilius periglenes; monteverde golden toad; bufo periglenes; monte verde toad | Gone since 1989, and a symbol of amphibian decline.
z | Natterjack toad | natterjack; epidalea calamita; bufo calamita; natterjacks; running toad | Britain's rare dune toad with a yellow back stripe.
z | Green toad | european green toad; bufotes viridis; bufotes | A blotched Old World toad that is familiar in warm cities.
z | Panamanian golden frog | atelopus zeteki; panama golden frog | Panama's lucky charm, now surviving mainly in captivity.
z | Surinam toad | pipa pipa; star-fingered toad; suriname toad; pipa; surinam toads | Its young hatch out of the mother's back.
z | Midwife toad | alytes; common midwife toad; alytes obstetricans; midwife toads; mallorcan midwife toad | The father carries the eggs around his hind legs.
z | Purple frog | nasikabatrachus; pignose frog; indian purple frog; nasikabatrachus sahyadrensis; pig nosed frog; mahabali frog | A bloated burrower from India that was described only in 2003.
z | Darwin's frog | rhinoderma; rhinoderma darwinii; southern darwins frog; darwin frog | Fathers raise the tadpoles inside their vocal sacs.
z | Corroboree frog | pseudophryne corroboree; southern corroboree frog; northern corroboree frog; corroboree toadlet | An endangered Australian alpine frog in black and yellow stripes.
z | Gastric-brooding frog | rheobatrachus; gastric brooding frog; platypus frog; southern gastric brooding frog; rheobatrachus silus | An extinct frog that raised its young in its stomach.
z | Coqui | common coqui; eleutherodactylus coqui; coqui frog; eleutherodactylus; coquis; puerto rican coqui; coqui tree frog; golden coqui | Puerto Rico's beloved singer, and a noisy pest in Hawaii.
z | Rain frog | desert rain frog; breviceps; breviceps macrops; black rain frog; common rain frog; breviceps fuscus; rain frogs | The angry squeaking ball from a viral video.
z | Eastern newt | red-spotted newt; red eft; notophthalmus viridescens; eastern red-spotted newt; red spotted newts; notophthalmus; red efts; eastern newts; eft | Its bright orange land stage is easier to spot than the adult.
z | Great crested newt | triturus cristatus; crested newt; northern crested newt; great crested newts; danube crested newt; italian crested newt | Famous for holding up building projects in Britain.
z | Smooth newt | lissotriton vulgaris; common newt; lissotriton; european newt; smooth newts | The everyday newt of British ponds.
z | Fire belly newt | japanese fire belly newt; cynops; chinese fire belly newt; cynops pyrrhogaster; fire-bellied newt; fire belly newts; cynops orientalis; chinese fire-bellied newt; firebelly newt; japanese fire-bellied newt | A pet shop newt with toxic orange skin.
z | Rough-skinned newt | taricha granulosa; taricha; roughskin newt; pacific newt; rough skin newt; rough skinned newts | Its tetrodotoxin can kill a person who swallows one.
z | Alpine newt | ichthyosaura alpestris; triturus alpestris; alpine newts; mesotriton alpestris | A blue-sided newt of European mountain ponds.
z | Spanish ribbed newt | iberian ribbed newt; pleurodeles waltl; sharp-ribbed newt; ribbed newt; sharp ribbed salamander; pleurodeles | Pushes its own ribs through its skin as weapons.
z | Marbled newt | triturus marmoratus | A green-patterned newt prized by hobbyists.
z | Spotted salamander | ambystoma maculatum; yellow-spotted salamander; spotted salamanders; yellow spotted salamander | Migrates on the first warm rainy night, and algae live in its eggs.
z | Marbled salamander | ambystoma opacum; ambystoma | A stocky, banded member of the mole salamander family.
z | Red-backed salamander | redback salamander; plethodon cinereus; eastern red-backed salamander; red back salamander; red backed salamanders; plethodon; woodland salamander | So abundant in eastern forests that it can outweigh the birds.
z | Dusky salamander | desmognathus; northern dusky salamander; desmognathus fuscus; black bellied salamander; seal salamander | A plain stream-side salamander that few people can identify.
z | Red salamander | pseudotriton ruber; northern red salamander; pseudotriton | Bright red and black-spotted, and hidden under stream rocks.
z | Mudpuppy | necturus; necturus maculosus; waterdog; common mudpuppy; mudpuppies; water dog; mud puppy; waterdogs; gulf coast waterdog | Keeps its feathery gills for life in cold American lakes.
z | Siren | greater siren; lesser siren; sirenidae; sirens; siren lacertina; dwarf siren; pseudobranchus | An eel-like salamander with front legs only.
z | Amphiuma | congo eel; two-toed amphiuma; amphiumas; three-toed amphiuma; congo snake; ditch eel | Looks like an eel, has tiny useless legs, and bites hard.
z | Japanese giant salamander | andrias japonicus; andrias; giant salamander; giant salamanders; cryptobranchidae; oosanshouo | A river giant that inspired a figure in Japanese folklore.
z | Chinese giant salamander | andrias davidianus; south china giant salamander | The largest group of living amphibians, now farmed for food.
z | Pacific giant salamander | dicamptodon; coastal giant salamander; california giant salamander; idaho giant salamander | A West Coast stream salamander that can bark.
z | Ensatina | ensatina eschscholtzii; monterey ensatina; ensatinas | A California classic for teaching how species split.
z | Cave salamander | eurycea lucifuga | Lives where light is scarce, just like its better-known European cousin.
z | Cricket frog | northern cricket frog; acris; southern cricket frog; acris crepitans | Its call sounds like two pebbles clicked together.
z | Squirrel tree frog | hyla squirella; squirrel treefrog | A small southern tree frog that drops from trees and porch lights.
z | Pine Barrens tree frog | hyla andersonii; pine barrens treefrog | A green and lavender specialist of New Jersey bogs.
z | Giant monkey frog | kambo frog; phyllomedusa bicolor; kambo | Its skin secretion is burned into people in the kambo ritual.
z | Yellow-banded poison dart frog | bumblebee poison dart frog; bumblebee dart frog; dendrobates leucomelas; yellow banded dart frog; yellow-banded poison frog | Black and yellow like a bee, and a popular captive species.
z | Phantasmal poison frog | epipedobates; epipedobates tricolor; phantasmal poison dart frog; epipedobates anthonyi; phantasmal dart frog | Led chemists to epibatidine, a painkiller far stronger than morphine.
z | Mimic poison frog | ranitomeya; ranitomeya imitator; mimic poison dart frog; thumbnail dart frog; mimic dart frog | Copies its neighbors' colors, and pairs stay faithful.
z | Southern toad | anaxyrus terrestris; bufo terrestris | A knobby-headed backyard toad of the southeastern US.
z | Western toad | boreal toad; anaxyrus boreas; california toad; bufo boreas | A mountain toad that chytrid fungus has pushed back.
z | Great Plains toad | anaxyrus cognatus; bufo cognatus | A prairie toad with a call like a jackhammer.
z | Woodhouse's toad | anaxyrus woodhousii; rocky mountain toad | The big backyard toad of the American West.
z | Houston toad | anaxyrus houstonensis | An endangered Texan that zoos breed and release.
z | Harlequin toad | harlequin frog; atelopus; variable harlequin toad; harlequin toads; atelopus varius; stubfoot toad | A bright group of small toads that chytrid fungus nearly erased.
z | Greenhouse frog | eleutherodactylus planirostris | A tiny stowaway that spreads in potted plants.
z | Palmate newt | lissotriton helveticus | Britain's smallest newt, named for its webbed hind feet.
z | California newt | taricha torosa; orange-bellied newt; coast range newt | A slow, poisonous stroller of California's winter rains.
z | Emperor newt | emperor newts; mandarin newt; mandarin salamander; tylototriton shanjing | Has rows of orange warts that look like a crown and beads.
z | Mole salamander | ambystoma talpoideum; mole salamanders | A big-headed burrower that is seldom seen above ground.
z | Blue-spotted salamander | ambystoma laterale; blue spotted salamanders | Looks like old blue enamel cookware.
z | Slimy salamander | northern slimy salamander; plethodon glutinosus | Its skin glue sticks to hands for days.
z | Two-lined salamander | northern two-lined salamander; eurycea bislineata; southern two-lined salamander; eurycea | A slim yellow salamander under almost any eastern creek stone.
z | Long-tailed salamander | eurycea longicauda | More than half of its length is tail.
z | Spring salamander | gyrinophilus; gyrinophilus porphyriticus; northern spring salamander | A salmon-colored hunter that eats other salamanders.
z | Arboreal salamander | aneides lugubris; aneides; clouded salamander | Climbs oak trees and can give a real bite.
z | Texas blind salamander | eurycea rathbuni; blind salamander; typhlomolge | America's ghostly cave dweller from the San Marcos aquifer.
z | Four-toed salamander | hemidactylium; hemidactylium scutatum; four-toed salamanders | Counting its hind toes is the quick way to identify this small mossy-bog species.
z | Australian tree frog | litoria; ranoidea; australian tree frogs | A big group whose best-known member is the chubby pet-shop White's tree frog.
z | Edible frog | pelophylax esculentus; edible frogs; pelophylax kl. esculentus | A natural hybrid of two water frogs, and the classic source of frog legs.
z | Crocodile newt | tylototriton; vietnamese crocodile newt; crocodile newts | An Asian group with bumpy, ridged backs like a crocodile's.
z | California tiger salamander | ambystoma californiense | A protected vernal-pool animal that often stops building projects.
z | Canyon tree frog | hyla arenicolor; dryophytes arenicolor; canyon treefrog | A desert canyon frog that matches the rock it sits on.
z | Magnificent tree frog | splendid tree frog; litoria splendida; blue mountains tree frog | A big green Australian sometimes confused with White's tree frog.
o | Alpine salamander | salamandra atra; golden alpine salamander; lanzas alpine salamander | A black mountain dweller that gives birth to live young.
o | Tailed frog | ascaphus; coastal tailed frog; ascaphus truei; rocky mountain tailed frog | Its tail is really a mating organ, seen only in fast cold streams.
o | New Zealand frog | leiopelma; hochstetters frog; archeys frog; hamiltons frog; leiopelma hochstetteri; pepeketua | Ancient, silent frogs that hatch without a tadpole stage.
o | Water frog | pelophylax | A loud green group of European frogs that interbreed and puzzle even experts.
o | Agile frog | rana dalmatina | Long-legged European brown frogs that few Americans know.
o | Red-legged frog | california red-legged frog; rana draytonii; rana aurora; northern red-legged frog; red legged frogs | Thought to be Mark Twain's jumping frog of Calaveras County.
o | Yellow-legged frog | rana muscosa; sierra nevada yellow-legged frog; foothill yellow-legged frog; rana boylii; mountain yellow-legged frog; mountain yellow legged frog | Western stream frogs that chytrid fungus has hit hard.
o | Crawfish frog | lithobates areolatus | Spends most of its life down crayfish burrows.
o | Narrow-mouthed toad | eastern narrow-mouthed toad; gastrophryne; microhylid; microhylidae; great plains narrow-mouthed toad | Small-headed, ant-eating frogs with round bodies.
o | Tungara frog | engystomops; engystomops pustulosus; physalaemus; tungara frogs | Studied because its mating call also attracts hungry bats.
o | Hairy frog | trichobatrachus; trichobatrachus robustus; horror frog; wolverine frog; hairy frogs | Breaks its own toe bones to make claws.
o | Vietnamese mossy frog | mossy frog; theloderma; theloderma corticale; mossy frogs; tonkin bug-eyed frog | Looks like a lump of moss until it blinks.
o | Flying frog | wallaces flying frog; rhacophorus; gliding frog; javan gliding frog; rhacophorus nigropalmatus; flying frogs; gliding tree frog; rhacophoridae; chinese gliding frog | Spreads huge webbed feet and glides between trees.
o | Reed frog | hyperolius; african reed frog; painted reed frog; reed frogs; hyperoliidae | Small, colorful climbers of African wetlands.
o | Foam nest frog | grey foam nest frog; chiromantis; gray foam-nest tree frog; foam-nest tree frog; foam nest tree frog | Whips up foam over water to protect its eggs.
o | Titicaca water frog | telmatobius culeus; lake titicaca frog; telmatobius; titicaca frog; scrotum frog; lake titicaca giant frog | Wears baggy skin that takes in oxygen from the lake.
o | Marsupial frog | gastrotheca; horned marsupial frog; andean marsupial frog; marsupial frogs; stefania; gastrotheca riobambae | Carries eggs in a pouch on her back.
o | Malayan horned frog | long-nosed horned frog; megophrys; pelobatrachus nasutus; megophrys nasuta; asian horned frog; malaysian horned frog; malaysian leaf frog | Vanishes among dead leaves on the forest floor.
o | Smoky jungle frog | leptodactylus; leptodactylus pentadactylus | Screams loudly when a predator grabs it.
o | Casque-headed tree frog | casque headed frog; triprion; shovel-headed tree frog; brunos casque-headed frog; helmeted tree frog; corythomantis | Plugs its burrow with its own bony head.
o | Rocket frog | striped rocket frog; litoria nasuta | Its long legs send it leaping several feet at a time.
o | Green and golden bell frog | litoria aurea; growling grass frog; southern bell frog; litoria raniformis; ranoidea aurea; bell frog; golden bell frog | Its colony held up parts of Sydney's Olympic site.
o | Red-crowned toadlet | pseudophryne | A tiny Sydney sandstone frog with a bright red cap.
o | Kihansi spray toad | nectophrynoides; nectophrynoides asperginis; spray toad | Saved in zoos after a dam dried up its waterfall.
o | Mexican burrowing toad | rhinophrynus; rhinophrynus dorsalis; burrowing toad | The only member of its family, shaped like a wet balloon.
o | Puerto Rican crested toad | peltophryne lemur; crested toad; peltophryne | Zoos have bred it and released tadpoles on its home island for decades.
o | Paedophryne | paedophryne amauensis; smallest frog | A New Guinea frog under a third of an inch long.
o | Ghost frog | heleophryne; table mountain ghost frog; heleophrynidae; ghost frogs | A stream specialist from South Africa that few people have seen.
o | Rubber eel | typhlonectes; typhlonectes natans; aquatic caecilian; rio cauca caecilian; atretochoana; penis snake; rubber eels; black eel | A swimming caecilian sold in aquarium shops under a misleading name.
o | Ringed caecilian | siphonops annulatus; siphonops; boulengerula; taita african caecilian | Some mothers feed the young with their own skin.
o | Asiatic salamander | hynobius; hynobiidae; hynobiid; ezo salamander; onychodactylus | An Asian family that is hardly known outside its home range.
o | Lungless salamander | plethodontidae; plethodontid; lungless salamanders; bolitoglossa; mushroom-tongued salamander; web-footed salamander; seepage salamander; shovelnose salamander | The largest salamander family breathes only through skin and mouth.
o | Torrent salamander | olympic torrent salamander; rhyacotriton; torrent salamanders; southern torrent salamander; seep salamander; cascade torrent salamander | Tiny stream dwellers of the Pacific Northwest.
o | Luschan's salamander | lyciasalamandra | A Turkish and Greek island salamander that bears live young.
o | Prehistoric amphibian | labyrinthodont; temnospondyl; prionosuchus; triadobatrachus; karaurus; mastodonsaurus; metoposaurus; eocaecilia; extinct amphibian; prehistoric amphibians | A long-extinct relative that fossil fans will be happy to see accepted.
o | Bird-voiced tree frog | hyla avivoca; bird voiced treefrog | Whistles so sweetly that people look for a bird.
o | Oak toad | anaxyrus quercicus | North America's smallest true toad, peeping like a chick.
o | Wyoming toad | anaxyrus baxteri; bufo baxteri | Once extinct in the wild and kept going by captive breeding.
o | Yosemite toad | anaxyrus canorus | A high-meadow toad where males and females look quite different.
o | Jefferson salamander | ambystoma jeffersonianum | Named after a college that was named after the president.
o | Long-toed salamander | ambystoma macrodactylum; santa cruz long toed salamander | A Pacific Northwest species that breeds in icy ponds.
o | Mud salamander | pseudotriton montanus; eastern mud salamander | Easily mistaken for the red salamander, but with brown eyes.
o | Slender salamander | california slender salamander; batrachoseps; worm salamander; batrachoseps attenuatus | Looks like a worm with tiny legs, and lives under garden pots.
o | Barton Springs salamander | eurycea sosorum | Lives in Austin's city swimming hole and a few nearby springs.
o | Grotto salamander | eurycea spelaea; ozark blind salamander; typhlotriton | Loses its sight as it grows up in Ozark caves.
o | Moor frog | rana arvalis; blue moor frog | Males turn bright blue for a few days each spring.
o | Spotted frog | oregon spotted frog; columbia spotted frog; rana pretiosa; rana luteiventris | The Oregon and Columbia species share western ponds, and few outside the region know them.
o | Cascades frog | rana cascadae | A mountain lake frog of the Pacific Northwest.
o | Gopher frog | dusky gopher frog; lithobates sevosus; mississippi gopher frog; carolina gopher frog; lithobates capito | Shares burrows with gopher tortoises.
o | Pig frog | lithobates grylio; rana grylio | Grunts like a pig in southern swamps.
o | Carpenter frog | lithobates virgatipes | Its call sounds like two hammers hitting nails.
o | Mink frog | lithobates septentrionalis | Smells of mink or rotting onions when handled.
o | River frog | lithobates heckscheri | Known for giant tadpoles that swim in schools.
o | Chubby frog | kaloula pulchra; banded bullfrog; asian painted frog; kaloula; chubby frogs; painted bullfrog | A round Asian pet that puffs up like a ball.
o | Painted frog | discoglossus; discoglossus pictus; hula painted frog; mediterranean painted frog | One Israeli species was declared extinct and then found again in 2011.
o | Running frog | kassina; senegal running frog; red-legged running frog; kassina senegalensis; kassina maculata | Walks or runs instead of hopping.
o | Solomon Island leaf frog | cornufer guentheri; solomon island eyelash frog; ceratobatrachus; eyelash frog | Its eggs hatch straight into tiny frogs.
o | Mountain chicken | leptodactylus fallax; mountain chicken frog; giant ditch frog | A Caribbean frog named for how it tastes, and now nearly gone.
o | Banjo frog | pobblebonk; eastern banjo frog; limnodynastes; limnodynastes dumerilii; striped marsh frog | Australians call it the pobblebonk after its plucked-string call.
o | Barred frog | giant barred frog; mixophyes; great barred frog | A big Australian stream frog that kicks its eggs up the bank.
o | Motorbike frog | litoria moorei; ranoidea moorei | Sounds like a motorcycle changing gears in Perth gardens.
o | Crucifix frog | holy cross frog; notaden; crucifix toad; notaden bennettii | Wears a cross of warts and oozes a strong natural glue.
o | Turtle frog | myobatrachus; myobatrachus gouldii | Looks like a turtle that lost its shell, and eats termites.
o | Water-holding frog | cyclorana; water holding frog; cyclorana platycephala | Stores water underground, and desert people have drunk from it.
o | Leopard toad | western leopard toad; sclerophrys pantherina; eastern leopard toad | Cape Town volunteers help it across roads each August.
o | Raucous toad | sclerophrys capensis; ranger's toad | A South African toad with a duck-like, rasping call.
o | Asian common toad | asian toad; black-spined toad; duttaphrynus melanostictus; duttaphrynus; asian black-spined toad | Poisons predators in Madagascar, where it is an invader.
o | Asiatic toad | bufo gargarizans; chinese toad; chusan island toad | Its dried venom is used in traditional Chinese medicine.
o | Rococo toad | rhinella diptycha; cururu toad; rhinella schneideri | A dinner-plate toad from South America.
o | Brazilian flea toad | flea toad; brachycephalus pulex; gold frog | Rivals Paedophryne for the title of smallest vertebrate.
o | Pumpkin toadlet | brachycephalus; saddleback toad; brachycephalus ephippium; brachycephalus pitanga | An orange thumbnail of a frog that tumbles when it jumps.
o | Seychelles frog | sooglossidae; sooglossus; gardiners seychelles frog; gardiners frog | Has no middle ear and hears through its mouth.
o | Squeaker | arthroleptis; squeaker frog; common squeaker; squeakers; bush squeaker | A small African leaf-litter frog with a high, thin call.
o | Siberian salamander | salamandrella keyserlingii; salamandrella | Survives being frozen in Arctic ground.
o | Green salamander | aneides aeneus | Colored like lichen, and squeezed into cliff cracks.
o | European cave salamander | hydromantes; speleomantes; italian cave salamander | Shoots out a tongue nearly as long as its body.
o | Gold-striped salamander | chioglossa; chioglossa lusitanica; golden-striped salamander | An Iberian stream dweller that can drop its long tail.
o | Spectacled salamander | salamandrina; salamandrina terdigitata; northern spectacled salamander; salamandrina perspicillata | An Italian species with a pale mask between its eyes.
o | Kaiser's newt | luristan newt; neurergus kaiseri; kaisers spotted newt; neurergus; anatolian newt; kaiser newt; emperor spotted newt | An Iranian newt that online trade nearly wiped out.
o | Paddle-tail newt | pachytriton; paddletail newt; pachytriton labiatus | A pet shop newt that bullies its tank mates.
o | Warty newt | paramesotriton; laos warty newt; hong kong warty newt; hong kong newt | Hong Kong has its own species with an orange-blotched belly.
o | Corsican brook salamander | euproctus; pyrenean brook salamander; sardinian brook salamander; euproctus montanus; calotriton | A mountain stream specialist with a small European range.
o | Pool frog | pelophylax lessonae; pool frogs | Died out in England in the 1990s and was brought back from Sweden.
o | Marsh frog | pelophylax ridibundus; laughing frog; marsh frogs | A very large European frog whose call sounds like laughter.
o | San Marcos salamander | eurycea nana | A tiny Texan known from the springs that feed one lake and river.
o | Ichthyostega | ichthyostegas | An early four-legged animal from Greenland that still had a fishlike tail.
o | Diplocaulus | diplocauluses | Its boomerang-shaped head makes it a favorite in fossil books.
o | Eryops | | A bulky, big-mouthed Permian predator on display in many museums.
o | Beelzebufo | devil frog; beelzebufo ampinga | A giant frog of Madagascar that lived beside dinosaurs.
o | Koolasuchus | koolasuchus cleelandi | A giant river predator of Australia in dinosaur times.
o | Zigzag salamander | ozark zigzag salamander; plethodon dorsalis | A small woodland salamander of the eastern United States.
o | Ravine salamander | plethodon richmondi | A short-legged, worm-thin salamander of Ohio Valley slopes.
o | Yonahlossee salamander | plethodon yonahlossee | A large Appalachian salamander with a chestnut back.
o | Jordan's salamander | jordans salamander; red cheeked salamander; red-cheeked salamander; plethodon jordani | The red-cheeked specialty of the Great Smoky Mountains.
o | Dunn's salamander | dunns salamander; plethodon dunni | A streamside salamander of Oregon.
o | Northwestern salamander | ambystoma gracile | A Pacific coast mole salamander with poison glands behind the eyes.
o | Small-mouthed salamander | smallmouth salamander; small mouthed salamander; ambystoma texanum | A Midwestern burrower with a tiny snout.
o | Arroyo toad | anaxyrus californicus | An endangered sand-digger of southern California creeks.
o | Bosca's newt | boscas newt; lissotriton boscai; iberian newt | A small newt of western Spain and Portugal.
o | Carpathian newt | lissotriton montandoni; montandons newt | A newt of mountain pools in central and eastern Europe.
o | Caucasian salamander | mertensiella caucasica; mertensiella | A long-tailed salamander from Georgia and Turkey.
o | Black toad | anaxyrus exsul | Lives only around a few springs in one California desert valley.
o | Amargosa toad | anaxyrus nelsoni | A Nevada toad found along one short desert river.
o | Malagasy rainbow frog | rainbow frog; scaphiophryne gottlebei; red rain frog of madagascar | A painted little digger from canyons in Madagascar.
q | Olm | proteus anguinus; olms; proteus; cave olm; human fish; blind cave salamander; cave dragon; black olm | This pale, blind cave salamander keeps its frilly gills for life. In experiments it has survived up to ten years without food.
x | Horned lizard | horned toad; horny toad; lizard; gecko; skink; chameleon; iguana; bearded dragon; anole; texas horned lizard; monitor lizard; tuatara; horntoad | That is a reptile, even when people call it a toad.
x | Turtle | tortoise; snake; crocodile; alligator; terrapin; caiman; slow worm; boa; box turtle; worm lizard; amphisbaenian | Many live near water, but these are reptiles.
x | Mudskipper | eel; lungfish; frogfish; toadfish; catfish; fish; electric eel | That is a fish.
x | Beaver | otter; hippo; hippopotamus; duck; platypus; penguin; crab; snail; crayfish; seal; duck-billed platypus | It splits its time between land and water, but it is not an amphibian.
`),
];
