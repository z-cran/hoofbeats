// DRAFT CONTENT: not yet reviewed by a veterinarian. See README, "Editing answers".
import { prompt } from "./parse.ts";

export const set9 = [
  prompt("dog-swollen-abdomen-cause", "A cause of a swollen abdomen in dogs", "Fluid, gas, blood, fat, a mass, an enlarged organ or weak muscles. Sudden or slow, any age.", `
h | GDV | gastric dilatation volvulus; gastric dilatation-volvulus; bloat; gastric torsion; twisted stomach; stomach torsion; gastric dilation; gastric dilatation; gastric dilation volvulus; torsion; gastric volvulus; stomach bloat; GD | Everyone fears the twisted stomach of a big, deep-chested dog.
h | Pregnancy | pregnant; gestation; puppies; gravid; whelping; gravid uterus; dystocia | The happiest reason, and an easy one to think of.
h | Ascites | abdominal effusion; peritoneal effusion; abdominal fluid; free abdominal fluid; belly fluid; fluid in the abdomen; effusion; abdominal effusions; hydroperitoneum; fluid | The word itself means belly fluid, so it comes up at once.
h | Obesity | overweight; fat; being overweight; excess fat; weight gain | A common look-alike that owners notice first.
h | Cushing's disease | hyperadrenocorticism; cushings; pot belly; potbelly; HAC; pituitary dependent hyperadrenocorticism; hypercortisolism; pot-bellied appearance; cushingoid | The classic pot belly on an older dog that drinks a lot.
p | Hemoabdomen | hemoperitoneum; abdominal bleeding; internal bleeding; blood in the abdomen; ruptured splenic mass; hemabdomen; ruptured spleen; bleeding into the abdomen; intra-abdominal hemorrhage; blood; hemorrhage | The collapsed older retriever with a belly full of blood is an emergency room legend.
m | Roundworms | toxocara; toxocara canis; ascarids; worms; intestinal worms; intestinal parasites; roundworm; ascariasis; toxocariasis; wormy puppy; toxascaris; parasites; tapeworm | The potbellied puppy with worms is in every textbook.
m | Right-sided heart failure | heart failure; congestive heart failure; right heart failure; CHF; right sided congestive heart failure; RCHF; right sided CHF; heart disease; cardiac ascites | Backed-up blood leaks into the belly rather than the lungs.
m | Pyometra | uterine infection; pus filled uterus; infected uterus; closed pyometra; pyo; metritis; cystic endometrial hyperplasia | A uterus full of pus can stretch the belly of an unspayed female.
m | Splenic tumor | splenic mass; splenic masses; tumor of the spleen; splenic neoplasia; splenic nodules; spleen tumor | A large spleen mass is often felt before it bleeds.
m | Hemangiosarcoma | HSA; splenic hemangiosarcoma; hepatic hemangiosarcoma | The most dreaded name behind a sudden swollen belly in an old dog.
m | Abdominal tumor | abdominal mass; neoplasia; cancer; tumor; neoplasm; abdominal neoplasia; abdominal cancer; intra-abdominal mass; mass | A broad answer that clinicians would want narrowed down.
m | Liver disease | liver failure; hepatic disease; hepatic failure; chronic hepatitis; end stage liver disease; hepatopathy; hepatitis; chronic liver disease | Low protein and high portal pressure both push fluid into the belly.
m | Peritonitis | septic peritonitis; septic abdomen; ruptured intestine; perforated bowel; bacterial peritonitis; intestinal perforation; GI perforation; peritoneal inflammation; perforated ulcer; sepsis | Fluid and pain together point here, often after a gut leak.
m | Hypoalbuminemia | low albumin; hypoproteinemia; low protein; protein loss; hypoalbuminaemia; low blood protein | Without albumin, water slips out of the vessels.
m | Protein-losing enteropathy | PLE; protein losing enteropathies; intestinal protein loss | Known in Yorkies and Wheatens, though its belly fluid surprises owners.
m | Uroabdomen | uroperitoneum; ruptured bladder; bladder rupture; urine in the abdomen; urinary bladder rupture; ruptured urinary bladder; ruptured urethra; ruptured ureter; urine leakage | A classic after being hit by a car.
m | Urinary obstruction | distended bladder; full bladder; large bladder; urethral obstruction; blocked bladder; urinary retention; enlarged bladder; bladder distension; blocked urethra; urinary blockage; distended urinary bladder; bladder distention; bladder stones | A huge bladder can pass for a mass until it is emptied.
m | Food bloat | overeating; gorging; engorgement; dietary indiscretion; food engorgement; ate too much; food bloat syndrome; gluttony; big meal | Every emergency vet has met the Labrador that broke into the food bag.
m | Splenic torsion | twisted spleen; torsion of the spleen; torsed spleen | Another twist of big, deep-chested breeds that hides behind GDV.
m | Pericardial effusion | cardiac tamponade; pericardial tamponade; tamponade; fluid around the heart; pericardial disease; pericardial bleeding | Squeezes the right heart, so fluid collects in the abdomen.
m | Intestinal obstruction | foreign body; intestinal foreign body; GI obstruction; ileus; bowel obstruction; gastrointestinal obstruction; small intestinal obstruction; foreign body obstruction; gastrointestinal foreign body; blockage | Gas and fluid build up behind whatever was swallowed.
z | Hepatomegaly | enlarged liver; big liver; liver enlargement; hypertrophied liver | A finding rather than a diagnosis, but it does push the belly out.
z | Splenomegaly | enlarged spleen; splenic enlargement; big spleen | A swollen spleen is easier to feel than to explain.
z | Organomegaly | enlarged organs; enlarged organ; organ enlargement; visceromegaly | A textbook heading that few people say aloud.
z | Liver tumor | hepatocellular carcinoma; hepatic neoplasia; hepatic mass; liver mass; liver cancer; hepatoma; hepatic tumor; massive hepatocellular carcinoma; HCC; liver tumors | One liver lobe can grow a melon-sized mass before anyone notices.
z | Portal hypertension | non-cirrhotic portal hypertension; noncirrhotic portal hypertension; idiopathic noncirrhotic portal hypertension; high portal pressure | The mechanism behind much liver ascites, and usually named only by internists.
z | Cirrhosis | liver cirrhosis; hepatic cirrhosis; hepatic fibrosis; liver scarring; liver fibrosis | Scarred livers are less often discussed in dogs than in people.
z | Portal vein thrombosis | portal vein thrombus; PVT; portal vein obstruction; portal thrombosis | A clot that turns the abdomen into a slow leak.
z | Copper storage disease | copper hepatopathy; copper associated hepatitis; copper-associated chronic hepatitis; copper toxicosis | Bedlingtons and Labradors can end up with fluid from copper damage.
z | Hepatic arteriovenous malformation | hepatic arteriovenous fistula; hepatic AV fistula; arterioportal fistula; hepatic AV malformation; intrahepatic arteriovenous fistula; AV fistula; arteriovenous fistula | A rare plumbing error that gives a young dog ascites.
z | Glomerular disease | protein-losing nephropathy; PLN; nephrotic syndrome; glomerulonephritis; protein losing nephropathies; amyloidosis; kidney disease | Protein lost in the urine leads to swelling and belly fluid.
z | Lymphangiectasia | intestinal lymphangiectasia; IL; primary lymphangiectasia | Leaky gut lymph vessels in Yorkies and Norwegian Lundehunds.
z | Chylous effusion | chyloabdomen; chylous ascites; chyloperitoneum; chylous abdomen | Milky fluid is rare enough to startle whoever taps the belly.
z | Bile peritonitis | ruptured gallbladder; gallbladder rupture; bile leakage; biliary rupture; ruptured mucocele; ruptured gall bladder; ruptured bile duct; bilious effusion; bile | Green-brown fluid follows a burst gallbladder.
z | Pancreatitis | acute pancreatitis; inflamed pancreas; pancreatic abscess; pancreatic pseudocyst | Brings pain first, and only a little fluid.
z | Peritoneal carcinomatosis | carcinomatosis; malignant effusion; abdominal carcinomatosis; neoplastic effusion; malignant ascites; sarcomatosis | Cancer cells seeded over the belly lining weep fluid.
z | Mesothelioma | peritoneal mesothelioma; mesotheliomas | A rare tumor of the lining itself, linked with asbestos in people.
z | Lymphoma | lymphosarcoma; abdominal lymphoma; hepatosplenic lymphoma; multicentric lymphoma; LSA; intestinal lymphoma; lymphadenopathy; lymph node enlargement; enlarged lymph nodes | Big organs and nodes can fill the belly before lumps are noticed outside.
z | Ovarian tumor | ovarian mass; granulosa cell tumor; ovarian carcinoma; ovarian neoplasia; ovarian cyst; ovarian teratoma; granulosa-theca cell tumor; ovarian cancer | Spaying is so common that ovary tumors are seldom considered.
z | Uterine tumor | uterine mass; leiomyoma; uterine leiomyoma; uterine cancer; uterine neoplasia | A fibroid the size of a ball can hide in an unspayed old female.
z | Mucometra | hydrometra; hematometra; mucometra or hydrometra; hydrometra mucometra; fluid filled uterus | A uterus full of sterile fluid looks just like pyometra from outside.
z | Prostatic cyst | paraprostatic cyst; prostatic abscess; prostate enlargement; prostatomegaly; enlarged prostate; paraprostatic cysts; benign prostatic hyperplasia; BPH; prostatic disease | A paraprostatic cyst can look like a second bladder.
z | Kidney tumor | renal tumor; renal carcinoma; renal mass; kidney mass; kidney cancer; nephroblastoma; renal cell carcinoma; enlarged kidney; renomegaly | Belly shape changes late because the kidneys sit high.
z | Hydronephrosis | hydronephrotic kidney; distended kidney | A blocked kidney can balloon without any other sign.
z | Perinephric pseudocyst | perirenal pseudocyst; urinoma; perinephric cyst; perirenal cyst; paraureteral urinoma; uriniferous pseudocyst | Better known in old cats, but dogs can get one after an injury.
z | Trauma | hit by car; HBC; blunt trauma; abdominal trauma; blunt abdominal trauma; vehicular trauma; road traffic accident; gunshot wound | An open-ended cause that covers bleeding, burst organs and hernias.
z | Coagulopathy | rodenticide toxicosis; rat poison; anticoagulant rodenticide; brodifacoum; warfarin; bleeding disorder; clotting disorder; anticoagulant rodenticide toxicosis; rat bait; hemophilia; DIC | Rat bait bleeds into any body space, including the belly.
z | Ruptured hematoma | splenic hematoma; splenic hematoma rupture; hematoma; ruptured splenic hematoma; benign splenic mass; nodular hyperplasia of the spleen | The benign outcome that every owner of a bleeding spleen hopes for.
z | Anaphylaxis | anaphylactic shock; bee sting; allergic reaction; severe allergic reaction | Allergic shock can cause belly fluid or bleeding, which was recognized only fairly recently.
z | Mesenteric volvulus | mesenteric torsion; intestinal volvulus; mesenteric root torsion; intestinal torsion; small intestinal volvulus | Faster and deadlier than GDV, and mostly in German Shepherds.
z | Intussusception | telescoping intestine; telescoped intestine; intestinal intussusception; bowel intussusception | A sausage-shaped lump in a puppy with worms or parvo.
z | Constipation | obstipation; megacolon; fecal impaction; impacted colon; feces in the colon; colonic impaction | More a cat problem, so it feels odd to list for dogs.
z | Aerophagia | swallowing air; swallowed air; gas; intestinal gas; flatulence; excess gas; gassy stomach | Flat-faced dogs gulp air until the stomach drums.
z | Pneumoperitoneum | free abdominal gas; air in the abdomen; free gas; gas in the abdomen; free air in the abdomen; laparoscopy gas | Air after surgery or a burst gut lifts the belly wall.
z | Abdominal hernia | hernia; ventral hernia; umbilical hernia; inguinal hernia; body wall hernia; incisional hernia; abdominal wall hernia; body wall rupture | Lets belly contents bulge out in the wrong place.
z | Postoperative dehiscence | abdominal dehiscence; dehiscence; incision breakdown; surgical complication; evisceration; eviscerated abdomen; wound dehiscence | A swollen belly after a spay should never be ignored.
z | Steroid use | prednisone; steroids; corticosteroids; glucocorticoids; prednisolone; iatrogenic cushings; iatrogenic hyperadrenocorticism; steroid treatment; dexamethasone; long term steroids | Long courses of prednisone copy the Cushing's pot belly.
z | Weak abdominal muscles | muscle weakness; abdominal muscle weakness; abdominal muscle atrophy; loss of abdominal tone; muscle wasting; muscle atrophy | Sagging muscle looks like swelling, although nothing inside has grown.
z | Vena cava obstruction | caudal vena cava obstruction; budd-chiari syndrome; vena caval syndrome; caudal vena cava thrombosis; budd chiari; caudal vena caval obstruction; kinked vena cava; hepatic venous outflow obstruction; vena cava thrombus | A block above the liver floods the abdomen with fluid.
z | Heartworm disease | heartworm; dirofilaria; caval syndrome; dirofilaria immitis; dirofilariasis; heartworms; heartworm infection | Advanced cases strain the right heart and fill the belly.
z | Pulmonary hypertension | pulmonary arterial hypertension; cor pulmonale; high lung pressure; PH | Lung vessel pressure ends as belly fluid when the right heart tires.
z | Tricuspid valve dysplasia | tricuspid dysplasia; TVD; tricuspid regurgitation; ebstein anomaly; tricuspid valve disease; tricuspid insufficiency; tricuspid endocardiosis | A birth defect of Labradors that can appear as a big-bellied young dog.
z | Dilated cardiomyopathy | DCM; cardiomyopathy; diet-associated dilated cardiomyopathy; cardiomyopathies | Giant breeds may show belly fluid along with weakness.
z | Pulmonic stenosis | pulmonary stenosis; pulmonic valve stenosis | A tight valve in a Bulldog can end in right heart failure.
z | Constrictive pericarditis | restrictive pericarditis; constrictive pericardial disease | A stiff heart sac is a cause cardiologists enjoy and others forget.
z | False pregnancy | pseudopregnancy; pseudocyesis; phantom pregnancy; false pregnancies; pseudocyesis in dogs | Mimics the real thing, with milk and nesting but no puppies.
z | Fetal death | mummified fetus; dead puppies; retained fetus; mummified puppies; ectopic fetus; ectopic pregnancy | Retained dead puppies are a sad reason for a belly that never shrinks.
z | Abdominal abscess | intra-abdominal abscess; splenic abscess; liver abscess; abdominal granuloma; peritoneal abscess; hepatic abscess; abscess | Pockets of pus are rare in the canine abdomen.
z | Postoperative bleeding | postoperative swelling; ligature failure; ovarian pedicle hemorrhage; bleeding after spay; slipped ligature; postoperative hemorrhage; surgical bleeding; ovarian pedicle bleeding; post-spay bleeding | A slipped ligature is the call every surgeon dreads.
o | Liver lobe torsion | hepatic lobe torsion; twisted liver lobe; torsion of a liver lobe | Even a liver lobe can twist, a diagnosis made at surgery.
o | Glycogen storage disease | von gierke disease; pompe disease; GSD; cori disease; von gierkes disease | Maltese puppies with it have huge livers and very low sugar.
o | Lysosomal storage disease | mucopolysaccharidosis; gangliosidosis; storage disease; gaucher disease; MPS; storage diseases | Inherited enzyme gaps pack organs with waste.
o | Peritoneopericardial diaphragmatic hernia | PPDH; diaphragmatic hernia; peritoneal pericardial hernia; pericardial diaphragmatic hernia | Usually empties the belly, but a trapped liver lobe can weep fluid into it.
o | Congenital portosystemic shunt | PSS; liver shunt; portosystemic shunt; acquired portosystemic shunts; hepatic microvascular dysplasia; portosystemic shunts | Ascites is unusual with the birth defect and more likely with acquired shunts.
o | Portal vein hypoplasia | primary hypoplasia of the portal vein; PHPV; portal vein atresia; primary portal vein hypoplasia | An underbuilt portal vein causes liver ascites in a young dog.
o | Congenital hepatic fibrosis | ductal plate malformation; ductal plate malformations; caroli disease | A developmental liver disease, easily mistaken for cirrhosis.
o | Lobular dissecting hepatitis | dissecting hepatitis; juvenile hepatitis | Strikes young dogs, and ascites is often the first sign.
o | Infectious canine hepatitis | ICH; canine adenovirus; canine adenovirus 1; CAV-1; adenovirus; adenovirus type 1 | Vaccination made it so rare that many vets have never seen it.
o | Leptospirosis | lepto; leptospira; weils disease | Usually filed under kidney failure, but the injured liver and vessels can leak.
o | Leishmaniasis | leishmania; leishmania infantum; leishmaniosis; visceral leishmaniasis | A big spleen and leaking kidneys can round out the belly.
o | Ehrlichiosis | ehrlichia; ehrlichia canis | Enlarges the spleen and makes vessels leak in severe cases.
o | Hepatozoonosis | hepatozoon; hepatozoon canis | A swallowed tick is how a dog catches this spleen enlarger.
o | Tuberculosis | mycobacteriosis; mycobacterium; TB; mycobacterium bovis; mycobacterial infection | Dogs rarely catch it, and usually from people or cattle.
o | Histoplasmosis | histoplasma; histoplasma capsulatum; fungal infection; systemic fungal infection; disseminated histoplasmosis | A river valley fungus that swells the liver, spleen and nodes.
o | Actinomycosis | actinomyces | A slow, gritty infection that often rides in on a grass awn.
o | Schistosomiasis | heterobilharzia; heterobilharzia americana; canine schistosomiasis; schistosome; schistosoma | A swimming-water fluke of the Gulf states that scars the liver.
o | Echinococcosis | alveolar echinococcosis; hydatid disease; echinococcus multilocularis; echinococcus; fox tapeworm; hydatid cyst; alveolar hydatid disease | Dogs usually carry the adult worm, but some grow liver masses themselves.
o | Parvovirus | parvo; canine parvovirus; CPV; parvoviral enteritis; enteritis | Fluid pools in a paralyzed puppy gut.
o | Exocrine pancreatic insufficiency | EPI; pancreatic insufficiency; pancreatic acinar atrophy | Undigested food ferments into gas in a thin German Shepherd.
o | Inflammatory bowel disease | IBD; chronic enteropathy; food allergy; food intolerance; chronic inflammatory enteropathy | Gas, or fluid when protein is lost, though most cases show neither.
o | Myelolipoma | splenic myelolipoma | A harmless fatty spleen mass that can still grow large.
o | Gastrointestinal tumor | GIST; leiomyosarcoma; intestinal tumor; intestinal adenocarcinoma; gastric carcinoma; stomach cancer; intestinal mass; intestinal cancer; gastric cancer; gastrointestinal stromal tumor | Gut wall tumors can hang into the abdomen and bleed.
o | Adrenal tumor | pheochromocytoma; adrenal mass; adrenocortical carcinoma; adrenal carcinoma; adrenocortical adenoma; ruptured adrenal tumor; adrenal adenoma | Small and deep, yet it can rupture and flood the belly.
o | Testicular tumor | sertoli cell tumor; cryptorchid tumor; undescended testicle; cryptorchid testicle; testicular torsion; seminoma; abdominal testicle; cryptorchidism; retained testicle; retained testicle tumor; retained testicle torsion | A hidden testicle can grow into a belly mass or twist.
o | Pansteatitis | steatitis; mesenteric steatitis; sclerosing mesenteritis; sclerosing encapsulating peritonitis; encapsulating peritonitis; nodular panniculitis; abdominal cocoon | A strange inflammation that can wrap the bowel in scar tissue.
o | Fluid overload | overhydration; excess IV fluids; iatrogenic fluid overload; volume overload; IV fluid overload; hypervolemia | A reminder to check the pump rate.
o | Gastroparesis | delayed gastric emptying; pyloric stenosis; pyloric obstruction; gastric outflow obstruction; pyloric hypertrophy; pyloric outflow obstruction | The stomach stays full because the exit is slow or tight.
o | Yeast dough ingestion | bread dough; rising dough; raw dough; bread dough toxicosis; bread; yeast dough; bread dough ingestion; eating dough | Dough keeps rising in a warm stomach and makes alcohol too.
o | Expanding glue ingestion | polyurethane glue; gorilla glue; glue; expanding foam; polyurethane adhesive; wood glue; diisocyanate glue | Swallowed wood glue swells into a hard cast of the stomach.
o | Retroperitoneal hemorrhage | retroperitoneal bleeding; adrenal hemorrhage; retroperitoneal fluid; retroperitoneal effusion; hemoretroperitoneum | Bleeding behind the belly lining is easy to miss.
o | Malnutrition | protein malnutrition; starvation; kwashiorkor; protein deficiency; underfeeding | A starving puppy can have a round belly on a bony frame.
o | Hypothyroidism | myxedema; low thyroid; underactive thyroid; hypothyroid | Fat gain is typical, while true belly fluid is a rare extra.
o | Retained surgical sponge | gossypiboma; textiloma; retained sponge; retained swab; surgical sponge; surgical swab; left behind sponge | A mistake with its own name, gossypiboma, which comes from the word for cotton.
o | Omental torsion | omental infarction | A twisted sheet of fat that is found only at surgery.
o | Hookworms | hookworm; hookworm disease; ancylostoma; ancylostomiasis | Known for anemia, though a wormy puppy's belly may bulge too.
o | Giardiasis | giardia; giardia duodenalis | Gassy, bloated guts are a side note to its soft stool.
o | Babesiosis | babesia; babesia gibsoni; tick fever; piroplasmosis | Red cells burst, the spleen swells, and the belly may follow.
o | Sparganosis | spirometra; proliferative sparganosis; spirometra mansoni; plerocercoids | A Melbourne dog's belly was found full of these larval tapeworms.
o | Migrating foreign body | grass awn; foxtail; grass awn migration; migrating grass awn; grass seed; migrating stick; bamboo skewer; skewer | A swallowed skewer or grass awn can wander into the belly.
o | Nocardiosis | nocardia; nocardia infection | A soil germ that now and then causes a pus-filled belly.
o | Intestinal dysbiosis | small intestinal bacterial overgrowth; SIBO; dysbiosis; malabsorption; antibiotic responsive diarrhea | Overgrown bacteria make extra gas, although loose stool gets the attention.
o | Abdominal lipoma | lipoma; intra-abdominal lipoma; infiltrative lipoma; liposarcoma; omental lipoma; abdominal liposarcoma; falciform fat | A fatty lump inside the belly can weigh more than expected.
o | Acromegaly | hypersomatotropism; growth hormone excess | Excess growth hormone enlarges the organs, a change taught mostly in cats.
o | Dysautonomia | canine dysautonomia; key-gaskell syndrome | Nerve failure leaves the stomach and bladder stretched and slack.
o | Abdominal cyst | mesenteric cyst; peritoneal cyst; omental cyst; peritoneal inclusion cyst; splenic cyst; mesenteric cysts; abdominal cysts | Usually a surprise on an ultrasound done for something else.
o | Liver cyst | hepatic cyst; biliary cystadenoma; hepatic cysts; liver cysts; polycystic liver disease; biliary cyst | Bubbles of clear fluid that rarely grow big enough to show.
o | Polycystic kidney disease | PKD; polycystic kidneys; polycystic kidney; kidney cysts; renal cysts | Seen in Bull Terriers, but better known in Persian cats.
o | Cor triatriatum dexter | cor triatriatum | An extra wall in the right atrium dams blood back into the liver and belly.
o | Restrictive cardiomyopathy | | A stiff heart backs up blood, though this form is mostly a cat disease.
o | Pythiosis | pythium; pythium insidiosum | A swamp organism that builds thick masses in the gut of southern dogs.
o | Diabetes mellitus | diabetes | A fatty, enlarged liver can round out the belly a little.
o | Water intoxication | drinking too much water; water toxicity | Dogs that gulp lake water can swell and then turn dangerously low in sodium.
o | Abdominal compartment syndrome | | Pressure inside the belly climbs high enough to choke the kidneys.
q | Peritoneal larval cestodiasis | mesocestoides; mesocestoides infection; larval tapeworm; larval tapeworms; abdominal tapeworm larvae; canine peritoneal larval cestodiasis; mesocestoidiasis; CPLC; tetrathyridia; larval cestodiasis; tapeworm larvae; cestodiasis | Tapeworm larvae can multiply loose in a dog's belly. Studies describe them breaking through the gut wall and causing peritonitis.
x | Feline infectious peritonitis | FIP; wet FIP; feline coronavirus; effusive FIP | That is a disease of cats.
x | Hardware disease | ruminal bloat; frothy bloat; displaced abomasum; traumatic reticuloperitonitis; vagal indigestion; rumen acidosis; LDA; frothy rumen bloat; reticuloperitonitis | That happens in cattle and other ruminants. Dogs have no rumen.
x | Dehydration | vomiting; diarrhea; coughing; itching; anorexia; not eating | That tends to shrink or tuck the belly, or is only a sign, not a cause of swelling.
x | Pneumonia | pleural effusion; pneumothorax; kennel cough; pyothorax; hemothorax; chylothorax; tracheal collapse | That is a chest problem.
`),
  prompt("pig-breed", "A pig breed", "Domestic pigs from any country. Farm, pet, laboratory, feral-origin and extinct breeds count.", `
h | Yorkshire | american yorkshire; yorkshire pig; yorkshires; york; yorkshire white | The leading white mother breed on American farms.
h | Duroc | durocs; duroc pig; duroc-jersey; duroc jersey | The red breed behind much of the world's marbled pork.
h | Hampshire | hampshires; hampshire pig; american hampshire | Black with a white belt, and a fixture of county fairs.
h | Landrace | landraces; landrace pig; american landrace | Long, white and droop-eared, and raised around the world.
h | Vietnamese pot-bellied pig | potbelly; pot-bellied pig; potbellied pig; vietnamese potbelly; pot belly pig; vietnamese potbellied pig; pot bellied pigs; potbelly pig; potbellied pigs; VPB; vietnamese pig; potbelly pigs; vietnamese pot belly pig; vietnamese pot bellied; vietnamese pot-bellied; pot bellied | The pet pig that vets are most likely to meet.
p | Mangalica | mangalitsa; mangalitza; woolly pig; mangalitsa pig; sheep pig; hungarian mangalica; mangalicas; mangalitsas; hairy pig; curly-hair hog; wooly pig; swallow-bellied mangalica; mangalica pig; swallow-bellied mangalitsa; swallow-bellied mangalitza; blonde mangalitsa; red mangalitsa; mangulica; hungarian | The curly-coated Hungarian pig that looks like a sheep is everyone's fun answer.
m | Berkshire | berkshires; berkshire pig; kurobuta; black berkshire; kagoshima berkshire | Sold on menus as kurobuta, so food lovers know it.
m | Pietrain | pietrains; pietrain pig; piétrain | The heavily muscled Belgian breed tied to porcine stress syndrome.
m | Tamworth | tamworths; tamworth pig; tammies; tamworth two | A ginger British pig, made famous by two that escaped slaughter.
m | Large White | english large white; large whites; large white pig; large white yorkshire; english yorkshire | The British source of the Yorkshire, and the white pig of Europe.
m | Kunekune | kune kune; kune-kune; kunekunes; kune kunes; kunekune pig; kuni kuni; kune | A small, round New Zealand grazer now popular on hobby farms.
m | Gloucestershire Old Spots | gloucester old spots; gloucestershire old spot; old spots; GOS; gloucester old spot; gloucester; orchard pig; gloucestershire | Folklore says its spots are bruises from falling apples.
m | Poland China | poland-china; poland chinas; poland china pig | An old American breed that comes from Ohio, not from Poland or China.
m | Chester White | chester whites; chester; ohio chester white; chester county white | A white show pig from Chester County, Pennsylvania.
m | Spotted | spotted swine; spots; american spotted; spotted poland china; spotted pig; spot; spot pig; spotted hog | A plain name for a US breed, so people assume it is only a description.
m | Meishan | meishans; meishan pig; mei shan | A wrinkled Chinese breed known for very large litters.
m | Iberian | black iberian; iberico; iberian pig; pata negra; iberian black; iberico pig; cerdo iberico; black iberian pig; iberians | The acorn-fed pig behind Spain's costly ham.
m | Hereford | hereford pig; hereford hog; hereford hogs; herefords | Most people think of the cow, but the pig wears the same colors.
m | Mini pig | miniature pig; minipig; teacup pig; micro pig; micro mini pig; miniature pigs; teacup pigs; mini pigs; pocket pig; micropig; royal dandie; dandie extreme; micromini; micro mini | A sales label more than a breed, but pet owners use it daily.
m | Large Black | large blacks; large black pig; cornwall black; devon pig; large black hog; cornish black; lop-eared black | England's only all-black pig, with ears that cover its eyes.
z | Saddleback | british saddleback; saddlebacks; saddleback pig; british saddlebacks | A belted British sow that is easily taken for a Hampshire.
z | Essex | essex pig; essex saddleback; british essex | One half of the British Saddleback, and nearly forgotten on its own.
z | Wessex Saddleback | wessex; wessex pig | Merged into the British Saddleback, though some survive in Australia.
z | Red Wattle | red wattle hog; red wattles; red wattle pig | Fleshy tassels hang from its throat like a turkey's.
z | Ossabaw Island hog | ossabaw; ossabaw pig; ossabaw hog; ossabaw island; ossabaw island pig; ossabaws | A Georgia island pig used in diabetes research.
z | Mulefoot | mulefoot hog; mule foot; mulefoots; mulefoot pig; mule-foot; american mulefoot | Its two toes are fused into one hoof.
z | Guinea hog | american guinea hog; guinea hogs; guinea forest hog; pineywoods guinea; AGH; acorn eater; american guinea; american guinea hogs | A small black homestead pig that nearly died out in the American South.
z | Choctaw hog | choctaw; choctaw pig; choctaw hogs | A rare Oklahoma hog that descends from Spanish pigs.
z | Juliana | juliana pig; painted miniature pig; julianas; juliana mini pig | A spotted pet breed sold as a friendlier potbelly.
z | Göttingen minipig | gottingen; gottingen mini pig; goettingen minipig; gottingen miniature pig; gottingen minipigs; goettingen miniature pig | Bred in Germany for the laboratory, so researchers know it best.
z | Yucatan | yucatan minipig; yucatan miniature pig; mexican hairless pig; yucatan pig; yucatan micropig; yucatan miniature swine; mexican hairless | A nearly hairless research pig used in skin and heart studies.
z | Hanford | hanford miniature pig; hanford minipig; hanford miniature swine | A lab breed developed in Washington State.
z | Sinclair | sinclair miniature pig; hormel miniature pig; sinclair minipig; hormel; minnesota minipig; sinclair miniature swine | Known for skin melanomas that often vanish on their own.
z | Danish Landrace | danish landrace pig; danbred landrace | Denmark guarded this bacon pig closely for years.
z | British Landrace | english landrace | Britain's version of the long white Landrace.
z | Belgian Landrace | belgian landraces | A stockier, more muscular Landrace.
z | German Landrace | deutsche landrasse; german landraces | The most common Landrace of German farms.
z | Dutch Landrace | nederlands landvarken | A national Landrace that mostly breeders would name.
z | Norwegian Landrace | norsvin landrace; norsvin | Behind the efficient sows that Norway exports.
z | Swedish Landrace | swedish landrace pig | Less famous than the Danish and Norwegian strains.
z | Finnish Landrace | finnish landrace pig | A Nordic Landrace, not to be confused with the Finnsheep.
z | French Landrace | french landrace pig | A partner of the Large White in French breeding pyramids.
z | Italian Landrace | italian landrace pig | Raised for the heavy hams of Parma.
z | Welsh | welsh pig; welsh pigs | A pear-shaped white pig that shares its roots with the Landrace.
z | Middle White | middle whites; middle white pig; middle yorkshire; middle white yorkshire | Its squashed nose once made it London's favorite pork pig.
z | British Lop | british lops; lop; lop pig; british lop pig; devon lop; national long white lop-eared; cornish white | So plain and white that Britain nearly overlooked its rarity.
z | Oxford Sandy and Black | oxford sandy; plum pudding pig; OSB; sandy and black; oxford sandy and blacks; oxford forest pig; plum pudding | Its nickname, plum pudding pig, describes the coat well.
z | Lincolnshire Curly Coat | curly coat; lincolnshire curly-coated; baston pig; lincolnshire curly coated pig; lincolnshire curly-coat | England's own woolly pig, extinct since the 1970s.
z | Cumberland | cumberland pig; cumberlands | The pig behind the coiled Cumberland sausage died out around 1960.
z | Bazna | basna; bazna pig; porc de bazna | A belted Romanian pig with a trace of Mangalica in it.
z | Lacombe | lacombe pig; lacombes | Canada's own breed, made at a research station in Alberta.
z | Swabian-Hall | swabian hall; schwabisch-hallisches; swabian hall swine; schwabisch hall; schwabisch-hallisches landschwein; mohrenkopfle; swabian-hall swine; swabian | A black-and-white German pig with a protected regional name.
z | Angeln Saddleback | angler sattelschwein; angeln; german saddleback; angler saddleback | The belted parent of the red Danish Protest Pig.
z | Bentheim Black Pied | bunte bentheimer; bentheim; bentheimer; bentheim black pied pig; bentheim pig | One farmer is credited with saving this spotted German breed.
z | Cinta Senese | cinta; siena belted; cinta senese pig; sienese belted pig | A belted Tuscan pig that appears in a medieval Siena fresco.
z | Mora Romagnola | mora; mora romagnola pig | An almost black Italian pig that charcuterie makers brought back.
z | Nero Siciliano | sicilian black; nebrodi; nero dei nebrodi; nebrodi black pig; black sicilian; nebrodi pig; sicilian black pig | Lives half wild in the forests of Sicily.
z | Calabrian | nero di calabria; calabrese; apulo-calabrese; calabrian black; black calabrian; calabrian black pig; calabrese pig | The black pig of southern Italy's spicy sausage country.
z | Casertana | caserta; casertana pig; pelatella; neapolitan | A nearly hairless pig that helped shape the English breeds.
z | Sarda | sardinian; sardinian pig; sarda pig | Sardinia's hardy pig, mostly unknown outside the island.
z | Gascon | gascony pig; noir de bigorre; gascon pig; gascony; noir de bigorre pig; porc noir de bigorre; noir gascon | One of France's oldest pigs, prized for black ham.
z | Limousin | cul noir limousin; cul noir; limousin pig; cul noir du limousin | Its French name means black bottom.
z | Basque | pie noir du pays basque; kintoa; basque pig; euskal txerria; pie noir; basque black pied; pays basque; porc basque | A black-headed mountain pig sold as Kintoa ham.
z | Bayeux | bayeux pig; porc de bayeux; porc bayeux | A spotted Normandy pig hit hard by the 1944 fighting.
z | Celta | celtic; galician celtic; porco celta; celtic pig; galician celta | A lop-eared pig from the chestnut woods of Galicia.
z | Chato Murciano | murciana; murcian pig; chato; chato murciano pig | A short-nosed Spanish pig from Murcia.
z | Black Canarian | black canary pig; canarian black; cochino negro; canary black pig; canarian black pig; negro canario | The dark pig of the Canary Islands.
z | Bisaro | bisara; bisaro pig; bisaro portugal; porco bisaro | A tall, thin Portuguese pig used for smoked sausages.
z | Alentejano | alentejana; alentejo pig; porco preto; alentejo; porco alentejano | The Portuguese sister of Spain's Iberian pig.
z | Jinhua | jinhua pig; two-end-black; jinhua two-end-black pig; two-end black; jinhua pigs | Black at both ends, and cured into a famous Chinese ham.
z | Taihu | taihu pig; tai hu | The lake region group that includes the prolific Meishan.
z | Minzhu | min pig; min; minzhu pig | A cold-proof black pig from northeast China.
z | Mong Cai | mong cai pig; mongcai | A saddle-patterned village pig of northern Vietnam.
z | Jeju Black | jeju black pig; black jeju pig; heukdwaeji; jeju; jeju native pig; jeju pig | The black pork of Korea's holiday island.
z | Okinawan Agu | agu; agu pig; okinawan pig; aguu | A small black pig that Okinawa nearly lost after the war.
z | Turopolje | turopolje pig; turopoljska svinja; turopoljska | A Croatian marsh pig that swims and dives for food.
z | Black Slavonian | crna slavonska; fajferica; black slavonian pig; slavonian black | A Croatian breed that a count created from several others.
z | Krskopolje | krskopolje pig; black belted krskopolje; krskopoljski; krskopolje black belted; krskopoljski prasic | Slovenia's only native pig, with a white belt.
z | Creole | creole pig; haitian creole; kreyol pig; haitian creole pig; cochon creole; haitian pig | Haiti's pigs were killed off in the early 1980s to stop African swine fever.
z | Pelon | pelon mexicano; cerdo pelon; mexican hairless creole; pelon pig; cerdo pelon mexicano | Mexico's hairless village pig, kept in hot lowlands.
z | Cuino | cuino pig; mexican cuino; cuinos | A tiny Mexican corn-crib pig, now hard to find.
z | Brazilian native pig | caruncho; canastrao; pereira; brazilian pig | Brazil keeps several old farm pigs that few outsiders have heard of.
z | Mukota | mukota pig; rhodesian indigenous | A tough, small pig of Zimbabwe that copes with worms.
z | Kolbroek | kolbroek pig; kolbroeck | South African legend says it swam ashore from a shipwreck.
z | Windsnyer | windsnyer pig; wind cutter; windsnyer pigs | Its Afrikaans name means wind cutter, for a razor-thin back.
z | Bantu | bantu pig | A brown village pig of southern Africa.
z | Ashanti | ashanti dwarf pig; ghana dwarf; west african dwarf pig; ashanti black; ashanti dwarf | A small black forest pig of Ghana.
z | Arapawa Island pig | arapawa; arapawa pig; arapawa island; arapawa island pigs | Feral on a New Zealand island that also has its own goats and sheep.
z | Auckland Island pig | auckland islands pig; auckland island; auckland island pigs; auckland islands | Prized as clean donors for transplant research after long isolation.
z | Captain Cooker | captain cooker pig; captain cookers; cooker | New Zealand's wild pigs, named after the explorer.
z | Razorback | feral pig; feral hog; pineywoods rooter; razorbacks; wild hog; piney woods rooter; pineywoods; arkansas razorback; feral | A feral type rather than a true breed, but Arkansas would object.
z | Idaho Pasture Pig | IPP; idaho pasture; idaho pasture pigs; idaho pastured pig | A small modern grazer mixed from Kunekune and other breeds.
z | Pennywell | pennywell miniature pig; pennywell pig; pennywell miniature | An English miniature that became a pet and farm-park star.
o | Beltsville No. 1 | beltsville number one; maryland no 1; beltsville; beltsville no. 2 | Government scientists numbered this breed instead of naming it.
o | Ohio Improved Chester | OIC; oic pig; O.I.C.; ohio improved chesters; o i c | A Chester White line that small farms still keep.
o | Tibetan pig | hezuo pig; tibetan; hezuo tibetan; diqing; hezuo; diqing tibetan; tibetan miniature pig | Small, high-altitude pigs that forage with yaks.
o | Wuzhishan | wuzishan; hainan; wuzhishan pig; wuzishan pig | A tiny pig from Hainan Island that is used as a laboratory animal.
o | Chinese local pig | guizhou; congjiang; dahuabai; cantonese; wannan spotted; daweizi; liangguang; fengling; heibei; hubei white; sutai; sushan; sushan pig; lingao; chinese pig; yanan | China has dozens of local breeds that rarely appear in Western books.
o | Beijing Black | beijing black pig | A modern Chinese city breed made by crossing.
o | Vietnamese local pig | thuoc nhieu; muong khuong; soc; meo; ban pig; heo co | Village breeds from the hills and the delta are overshadowed by the potbelly.
o | Thai native pig | raad pig; hailum; kwai; chiangmai blackpig; pakchong 5; khamyai; pak chong; phuphan; raad; thai pig | Native and new Thai breeds are seldom heard of abroad.
o | Indonesian native pig | babi kampung; batak pig; javanese pig; surabaya babi; toraja pig | Sway-backed Indonesian pigs with bellies near the ground.
o | Philippine native pig | baboy ramo; black tiaong; philippine native; berkjala; benguet pig; markaduke; native pig; ilocos; jalajala | Local black pigs roasted for Filipino feasts.
o | Indian native pig | doom pig; desi; tenyi vo; zovawk; agonda goan; ghurrah; gurrah; mali; indian desi pig | India has registered several village pigs that few outsiders can name.
o | Nepalese native pig | dharane kalo sungur; bampudke; hurrah; chwanche; bangur; dharane | Hurrah and Chwanche pigs are small dark village animals of the Himalayan foothills.
o | Korean native pig | korean native; korean native black pig | Once lived under outhouses on farms across Korea.
o | Mirgorod | myrhorod; mirgorod pig; myrhorod pig | A spotted Ukrainian lard pig from the home region of the writer Gogol.
o | Ukrainian Steppe White | ukrainian white steppe; ukrainian spotted steppe; ukrainian steppe; white steppe ukrainian; dnieper; ukrainian meat | Bred by Mikhail Ivanov to stand the hot, dry south.
o | Russian regional pig | north siberian; siberian black pied; north caucasian; russian pig | Russian regional breeds built for cold winters and potatoes.
o | Belarus Black Pied | belorussian black pied; white-russian black-pied; minsk black pied | A black-and-white meat pig from Belarus.
o | Kazakh pig | aksai black pied; kazakh hybrid; semirechensk pig; aksay black pied; semirechensk | Kazakh pigs with some wild boar in the pedigree.
o | East Balkan | east balkan pig; east balkan swine; iztochnobalkanska | A Bulgarian forest pig that lives outdoors almost like a boar.
o | Serbian native pig | resavka; sumadinka; siska; shumadinka | Old Serbian lard pigs, now rare.
o | Prestice | prestice black pied; prestice black-pied pig; prestik; presticke; presticke cernostrakate; prestice black pied pig | The Czech Republic's native spotted pig.
o | Pulawska | pulawska pig; pulawy | A black, white and red Polish pig kept in a conservation program.
o | Linderodssvin | linderod; linderod pig; linderodsvin | Sweden's last old farm pig, often spotted.
o | Danish Black Pied | sortbroget; danish black-pied; sortbroget dansk landrace; black spotted danish landrace; old danish landrace; danish black spotted pig | Denmark's old spotted pig, kept alive by hobbyists.
o | Leicoma | leicoma pig | An East German composite with an acronym for a name.
o | Commercial hybrid line | tempo; genesus; choice genetics; dalland; hybrid pig; crossbred pig | Big genetics companies sell branded lines rather than classic breeds.
o | Grice | grice pig; highland pig; shetland pig; grices | A small, fierce Scottish pig that vanished in the 1800s.
o | Irish Greyhound Pig | greyhound pig; irish greyhound; old irish pig; greyhound pigs | Long-legged and wattled, and said to be able to jump.
o | Extinct English pig | black dorset; suffolk; small yorkshire | Fancy Victorian show pigs, now all gone.
o | Iron Age pig | iron age pigs; iron-age pig; iron age hog; boar cross; wild boar cross; boar pig hybrid | A Tamworth and wild boar cross made for a museum farm.
o | Japanese pig breed | tokyo x; satsuma; minokawa buta; japanese landrace; ibaraki pig; x-pig; ibaraki; japanese pig; tokyo x pig | Gourmet pigs from Japan's prefecture breeders.
o | Laboratory minipig | mini-lewe; vita vet lab minipig; minisib; czech miniature; mini lewe; berlin miniature pig; laboratory pig; research pig; lab pig | Lab and zoo minipigs with little fame outside research.
o | Minnesota No. 1 | minnesota no 2; minnesota number one; minnesota no 3; minnesota | A Tamworth and Landrace cross from the era of numbered university pigs.
o | Montana No. 1 | montana number one; hamprace; montana no 1 | A black Landrace and Hampshire cross, also called the Hamprace.
o | Bama miniature pig | bama; bama xiang; bama minipig; bamaxiang; bama xiang pig; xiang pig | A two-toned South Chinese dwarf used in research.
o | Lanka pig | sri lankan village pig; sri lankan pig | Sri Lanka's small scavenging village pig.
o | Kakhetian | kakhetian pig; georgian pig; svanetian; svan pig | Georgian pigs that roam oak woods and look a lot like boar.
o | Forest Mountain | forest mountain pig; armenian forest mountain | Armenia's outdoor breed, almost unknown elsewhere.
o | Lithuanian Native | vietine; lithuanian indigenous wattle pig; lithuanian native pig; lithuanian wattle pig | A small spotted pig, sometimes with neck tassels.
o | Bulgarian White | danube white; dermantsi pied; bulgarian landrace | A modern farm pig, unlike its wild-looking Balkan neighbor.
o | Czech Improved White | czech large white; ceske vyslechtile; bile uslechtile; czech | The Czech version of the Large White.
o | Zlotnicka | zlotnicka spotted; zlotnicka white; zlotnicka biala; zlotnicka pstra; zlotnicka pig | A Polish pair, one white and one spotted, bred from village pigs.
o | Polish Landrace | polish large white; polska biala zwisloucha | A standard white pig of Polish farms.
o | German Large White | edelschwein; deutsches edelschwein; german yorkshire; german edelschwein | Its German name means noble pig.
o | West French White | blanc de l'ouest; porc blanc de l'ouest; french white; porc blanc | A lop-eared white pig from Brittany and Normandy.
o | Malhado de Alcobaca | malhado; alcobaca | A spotted Portuguese pig with very few animals left.
o | Blue Butt | blue butt pig; blue butt hog | A blue-gray farm cross of a Hampshire and a white pig, loved at youth shows.
o | Swiss Landrace | | Switzerland's own branch of the Landrace family.
o | Large White Ulster | ulster white; ulster pig; ulster | A Northern Irish bacon pig that died out in the last century.
o | Manchado de Jabugo | jabugo; manchado | A spotted Iberian pig from Huelva that nearly vanished.
o | Dahe | dahe pig | A Yunnan pig known mostly to Chinese ham makers.
o | Pampa Rocha | pampa; pampa rocha pig | Uruguay's black outdoor pig with white points.
o | Ningxiang | ningxiang pig | A fat black-and-white pig from Hunan province.
o | Neijiang | neijiang pig | A black pig from Sichuan with a deeply wrinkled face.
o | Rongchang | rongchang pig | A white pig with dark eye patches, a bit like a panda.
o | Tongcheng | tongcheng pig | A Hubei pig that gene researchers like to study.
o | Luchuan | luchuan pig | A small swaybacked pig of southern China, black above and white below.
o | Laiwu | laiwu pig | A black Shandong pig known for heavily marbled meat.
o | Bamei | bamei pig | Its name means eight eyebrows, for the wrinkles on its forehead.
o | Kele | kele pig | A mountain pig from Guizhou that few outsiders have met.
o | Shanghai White | shanghai white pig | A city-raised Chinese breed with European blood.
o | Erhualian | erhualian pig | Famous for huge litters, like its cousin the Meishan.
o | Fengjing | fengjing pig; fengjing swine | Came to American research farms in 1989 along with the Meishan.
o | I pig | vietnamese i pig; lon i | A lard pig of northern Vietnam with a one-letter name.
o | Ba Xuyen | ba xuyen pig | A black-and-white spotted pig of the Mekong Delta.
o | Bali pig | balinese pig; balinese; babi bali | A swaybacked island pig used for spit-roasted babi guling.
o | Ghungroo | ghoongroo; ghungroo pig | A West Bengal pig with an upturned, bulldog-like face.
o | Niang Megha | niang megha pig | A bristly village pig from the hills of Meghalaya.
o | Ankamali | ankamali pig | Kerala's old village pig, now scarce.
o | Breitovo | breitov pig; breitov; breitovo pig | A Russian bacon pig from the Yaroslavl region.
o | Livny | liven; livenskaya; livenskay; livny pig | A Russian pig from the Oryol region.
o | Kemerovo | kemerov; kemerovo pig | Bred in Siberia to handle hard cold.
o | Urzhum | urzhum pig | A white Russian pig from the Kirov region.
o | Murom | muromskaya; murom pig | Carries the name of an old Russian city near Vladimir.
o | Tsivilsk | tsivilsk pig | A white pig from Chuvashia on the Volga.
o | Piau | piau pig | A spotted Brazilian lard pig.
o | Canastra | canastra pig | An old Brazilian pig with Portuguese roots.
o | Nilo | nilo pig | A nearly hairless black pig of Brazil.
o | Moura | moura pig | A roan pig of southern Brazil.
o | Small White | small white pig; small whites | A squash-faced Victorian show pig behind the Middle White.
o | Small Black | small black pig; improved essex | A fat little black show pig that fashion left behind.
o | Dorset Gold Tip | dorset gold tip pig | Its lost red coat had bristles with golden tips.
o | Yorkshire Blue and White | yorkshire blue and white pig; blue and white | A patchy northern English farm pig that no longer exists.
o | PIC | PIC pig; PIC 337; pig improvement company | A genetics company whose name serves as a breed on many hog farms.
o | Camborough | camborough sow | A crossbred mother line made for big commercial herds.
o | DanBred | danbred duroc | Danish export genetics known for very large litters.
o | Topigs Norsvin | topigs; TN70 | A Dutch and Norwegian company with its own sow lines.
o | Hypor | hypor pig | A hybrid brand that began in the Netherlands.
o | Munich minipig | munich miniature; munich miniature swine; munich mini pig; troll | A German laboratory minipig also called the Troll.
o | Pitman-Moore | pitman-moore miniature; pitman moore minipig | An early American lab minipig that carries a company name.
o | Panepinto | panepinto minipig; panepinto miniature pig | A small American research pig named for its breeder.
o | Moravka | moravka pig | A black Serbian pig from the Morava valley.
o | Lithuanian White | lithuanian white pig | Lithuania's bacon pig from the days of the English export trade.
o | Latvian White | latvian; latvian white pig | Latvia's own white bacon breed.
o | Estonian Bacon | estonian bacon pig; estonian | Its name says exactly what Estonia bred it for.
q | Husum Red Pied | danish protest pig; husumer; protest pig; husum; husumer protestschwein; red pied husum; husum protest pig; husumer rotbuntes; protestschwein; german red pied husum; husum red pied pig; husumer pig | Legend says Danes under Prussian rule could not fly their flag. So they bred a red pig with a white stripe that looked like it.
x | Warthog | wild boar; bushpig; peccary; javelina; red river hog; babirusa; giant forest hog; pygmy hog; boar; bearded pig; visayan warty pig; eurasian wild boar | That is a wild species, not a domestic breed.
x | Guinea pig | cavy; hedgehog; capybara; groundhog; porcupine | That is a rodent or another small animal, not a pig.
x | Angus | holstein; jersey; suffolk sheep; boer; dorset sheep; merino; nubian; brahman; charolais | That is a breed of cattle, sheep or goat.
x | Barrow | gilt; sow; hog; piglet; swine; shoat; weaner; farrow; stag | That names pigs in general, or by sex or age, not a breed.
`),
  prompt("gastrointestinal-drug", "A gastrointestinal drug", "Drugs that treat vomiting, ulcers, diarrhea, constipation, poor motility, poor appetite, bloat or bowel inflammation. Any species, generic or brand names.", `
h | Maropitant | cerenia; maropitant citrate; emeprev; prevomax; vetemex | The go-to nausea drug, so its brand name comes out first.
h | Metronidazole | flagyl; metro; metronidazole benzoate; likmez | Long the reflex choice for diarrhea, though its use is now questioned.
h | Omeprazole | prilosec; gastrogard; ulcergard; losec; omeprazole paste; gastro gard; ulcer gard | Horse owners know the paste, and pet owners know the pill.
h | Famotidine | pepcid; pepcid ac | An over-the-counter acid reducer that many owners already have.
h | Ondansetron | zofran | Hospitals, human and animal, reach for it when vomiting will not stop.
p | Cisapride | propulsid | Pulled for people over heart rhythm problems, but still compounded for constipated cats.
m | Sucralfate | carafate; sucralfate slurry; sulcrate | The pink or white slurry that coats an ulcer like a bandage.
m | Metoclopramide | reglan; emeprid; metomotyl; vomend; maxolon | An older nausea drug that many vets still run as a drip.
m | Tylosin | tylan; tylan powder; tylosin tartrate | A bitter powder with a special fame for chronic dog diarrhea.
m | Lactulose | enulose; kristalose; generlac | A sweet syrup shared by constipated cats and dogs with liver shunts.
m | Polyethylene glycol 3350 | miralax; polyethylene glycol; PEG 3350; golytely; colyte; movicol; restoralax; PEG; macrogol | A tasteless powder that human medicine lent to cats.
m | Capromorelin | entyce; elura | The first drugs made to boost appetite in dogs and in thin cats.
m | Mirtazapine | mirataz; remeron | An antidepressant that made its name as a cat appetite aid.
m | Apomorphine | clevor; apokyn | Makes a dog vomit within minutes, a favorite emergency room tool.
m | Bismuth subsalicylate | pepto-bismol; pepto; pepto bismol; bismuth; kaopectate; peptobismol; bismusal; corrective mixture | The pink bottle owners ask about, which is risky for cats.
m | Probiotic | probiotics; fortiflora; proviable; visbiome; enterococcus faecium; synbiotic; lactobacillus; saccharomyces boulardii; bifidobacterium; pro-kolin; prostora; synbiotics; prebiotic; yogurt; prebiotics | A supplement rather than a classic drug, but it is sold with every upset stomach.
m | Pantoprazole | protonix; pantoloc | The injectable acid blocker of the intensive care unit.
m | Prednisone | prednisolone; pred; prednisolone acetate; corticosteroid; steroids; steroid; glucocorticoid; corticosteroids; millipred | The backbone of bowel inflammation treatment, though people think of itch first.
m | Loperamide | imodium; imodium AD | Famous for being unsafe in Collies with the MDR1 mutation.
m | Budesonide | entocort; uceris | A steroid that mostly stays in the gut and is named by internists.
m | Antiemetic | antiemetics; anti-nausea drug; antinausea drug; anti-nausea medication | The class name for vomiting drugs, which most people replace with a brand.
m | Proton pump inhibitor | PPI; PPIs; proton pump inhibitors | The strongest acid blockers as a class, with omeprazole as the usual example.
m | Laxative | laxatives | A broad word that covers everything from fiber to enemas.
m | Antibiotic | antibiotics | Once given freely for diarrhea, and now used far more carefully.
z | Misoprostol | cytotec; misoprostol tablets | Protects stomachs from NSAIDs, but it can end a pregnancy.
z | Ranitidine | zantac; ranitidine hydrochloride | Once in every cupboard, until it was withdrawn over an impurity.
z | Cimetidine | tagamet; zitac | The first big acid blocker, now better known for drug interactions.
z | Nizatidine | axid | An acid blocker with a mild push on gut movement.
z | Esomeprazole | nexium | The purple pill, which is used in animals mainly by specialists.
z | Lansoprazole | prevacid | A human acid blocker with little veterinary use.
z | Rabeprazole | aciphex | Another member of the omeprazole family that few vets name.
z | Dexlansoprazole | dexilant | Studied in dogs, but almost never thought of.
z | Vonoprazan | voquezna; takecab | A new type of acid blocker that vets are only starting to study.
z | Butorphanol | torbugesic; torbutrol; dolorex; torb | Better known as a cough and pain drug, but it helps chemo nausea and colic too.
z | Dolasetron | anzemet | The ondansetron cousin that went out of supply.
z | Granisetron | kytril; sancuso | A cousin of ondansetron used mostly in human oncology.
z | Chlorpromazine | thorazine; largactil | An old tranquilizer that also calms vomiting.
z | Prochlorperazine | compazine; stemetil; darbazine | A dated nausea shot that older vets remember.
z | Acepromazine | ace; promace | A sedative first, although it does reduce motion sickness.
z | Meclizine | antivert; bonine; dramamine less drowsy; meclozine | For a spinning old dog that is seasick on dry land.
z | Dimenhydrinate | dramamine; gravol | The car-sick puppy's old standby.
z | Diphenhydramine | benadryl | An allergy pill that has a weak effect on motion sickness.
z | Aprepitant | emend; fosaprepitant | The human sibling of maropitant, for chemotherapy patients.
z | Scopolamine | hyoscine; transderm scop | A motion sickness patch for people that is seldom right for pets.
z | Domperidone | equidone; motilium; equidone gel | Horse vets use it for fescue problems, while human doctors use it for the gut.
z | Erythromycin | erythromycin lactobionate; e-mycin | An antibiotic that also kicks the gut into motion at low levels.
z | Azithromycin | zithromax | An antibiotic with a small motility effect that few people recall.
z | Bethanechol | urecholine | Usually a bladder drug, but horse vets use it to empty a foal's stomach.
z | Neostigmine | prostigmin; neostigmine methylsulfate | Restarts a stalled gut, from cattle to colicky horses.
z | Lidocaine | lidocaine infusion; lidocaine CRI; xylocaine; lignocaine | A numbing drug that is also run by vein in horses after colic surgery.
z | Prucalopride | motegrity; resolor | A newer motility drug that cat specialists have begun to try.
z | Hyoscine butylbromide | buscopan; n-butylscopolammonium bromide; butylscopolamine; n-butylscopolammonium; buscopan compositum; spasmolytic | The spasm shot of every horse vet's colic call.
z | Flunixin | banamine; flunixin meglumine; finadyne | A pain drug that horse owners link with colic more than with anything else.
z | Aluminum hydroxide | antacid; antacids; amphojel; alternagel | An antacid that now does most of its work binding phosphorus.
z | Calcium carbonate | tums; rolaids | A chalky human antacid that pets rarely need.
z | Magnesium hydroxide | milk of magnesia; magnalax; carmilax; maalox; mylanta; pink pills; rumalax | Cattle vets know it as a rumen antacid and laxative.
z | Mineral oil | liquid paraffin; paraffin oil; white oil | Tubed into the stomach of a horse with an impaction.
z | Hairball laxative | laxatone; cat lax; petromalt; petrolatum; hairball remedy; catlax; vaseline; petroleum jelly; hairball gel; white petrolatum | The malt-flavored goo that cats lick off a paw.
z | Psyllium | metamucil; psyllium husk; sandclear; fiber; sand clear; vetasyl; fiber supplement; ispaghula | Fed to horses for sand, and to dogs with colitis.
z | Docusate | DSS; docusate sodium; dioctyl sodium sulfosuccinate; colace; docusate enema; disposaject; stool softener | A detergent stool softener that horse vets call DSS.
z | Bisacodyl | dulcolax | A stimulant laxative used now and then for cat constipation.
z | Senna | sennosides; senokot; ex-lax | A plant laxative that is more human than veterinary.
z | Magnesium sulfate | epsom salts; epsom salt; magnesium sulphate | Better known for foot soaks, yet it also draws water into a horse's gut.
z | Suppository | glycerin; micro-enema; pet-ema; suppositories; microenema; glycerin suppository | A glycerin bullet for a constipated pet.
z | Sulfasalazine | azulfidine; salazopyrin | An old colitis drug that can dry out a dog's eyes.
z | Mesalamine | mesalazine; asacol; pentasa; 5-ASA; lialda; 5-aminosalicylic acid | The active half of sulfasalazine without the sulfa.
z | Olsalazine | dipentum | Two mesalamines joined together, and very rarely used.
z | Chlorambucil | leukeran | Added for stubborn bowel inflammation or lymphoma in cats.
z | Cyclosporine | atopica; ciclosporin; neoral; modulis | An allergy drug that also calms severe bowel disease and anal fistulas.
z | Azathioprine | imuran | A slow immune drug held back for hard dog cases.
z | Dexamethasone | dex; azium; dexamethasone sodium phosphate | Not a gut drug at heart, but it is used when swallowed steroids will not absorb.
z | Cyanocobalamin | vitamin B12; cobalamin; B12; hydroxocobalamin; vitamin b-12 | A vitamin that cats with sick intestines often lack.
z | Pancreatic enzymes | viokase; pancrelipase; pancreatin; pancrezyme; viokase-v; creon; panakare; digestive enzymes; pancreazyme; pancreatic enzyme powder; epizyme | The powder that saves dogs with a failed pancreas.
z | Fuzapladib | panoquell; panoquell-CA1; fuzapladib sodium | A conditionally approved drug for sudden pancreatitis in dogs.
z | Amoxicillin | amoxi; amoxicillin-clavulanate; clavamox; augmentin | Part of the triple therapy against stomach Helicobacter.
z | Clarithromycin | biaxin | Another piece of the Helicobacter cocktail.
z | Ampicillin | ampicillin-sulbactam; unasyn | An injectable for gut bacteria that slip into the blood.
z | Enrofloxacin | baytril | Clears the bacteria behind a Boxer's granulomatous colitis.
z | Neomycin | biosol; neomycin sulfate | Stays in the gut, where it lowers ammonia from bacteria.
z | Rifaximin | xifaxan | A gut-only antibiotic that is costly for pets.
z | Oxytetracycline | terramycin; tetracycline | Once a standard choice for so-called antibiotic-responsive diarrhea.
z | Kaolin-pectin | kaolin and pectin; kaolin; pectin; kaopectolin; kaolin pectin; prokolin; kao-pec; pro-pectalin; endosorb; diagel | White clay paste that older vets grew up with.
z | Activated charcoal | charcoal; toxiban; universal animal antidote; carbon; actidose | Binds poisons in the gut, so many file it under toxicology.
z | Biosponge | di-tri-octahedral smectite; smectite; platinum performance biosponge; clay; diosmectite; bentonite; bio-sponge | A clay that soaks up toxins in horses with colitis.
z | Hydrogen peroxide | peroxide; h2o2; 3% hydrogen peroxide | The kitchen emetic for dogs, and dangerous in cats.
z | Dexmedetomidine | dexdomitor | A sedative that is also the usual way to make a cat vomit.
z | Xylazine | rompun; anased | Once the standard for making cats vomit, besides sedating cattle.
z | Ropinirole | clevor eye drops; ropinirole hydrochloride | An eye drop that makes dogs vomit.
z | Ipecac | syrup of ipecac; ipecac syrup | An emetic that has fallen out of favor everywhere.
z | Diphenoxylate | lomotil; diphenoxylate and atropine; diphenoxylate-atropine; diphenoxylate atropine | An opioid gut slower that few vets still prescribe.
z | Paregoric | tincture of opium; camphorated tincture of opium; opium; laudanum | Opium for diarrhea belongs to another century.
z | Propantheline | pro-banthine; propantheline bromide | An old cramp drug that slows the gut and bladder.
z | Aminopentamide | centrine; aminopentamide sulfate | A cramp drug for pets that older formularies still list.
z | Glycopyrrolate | robinul; glycopyrronium | Better known in anesthesia, though it was made to dry stomach acid.
z | Atropine | atropine sulfate | Slows the gut so well that it is avoided in horses.
z | Dicyclomine | bentyl; dicycloverine; merbentyl | A human bowel cramp drug seldom used in pets.
z | Cyproheptadine | periactin | An antihistamine that used to be the main cat appetite pill.
z | Diazepam | valium | A few cats eat within seconds of a dose, but liver failure ended the habit.
z | Ursodiol | ursodeoxycholic acid; actigall; UDCA; urso; destolit | Thins the bile, so it sits between gut and liver drugs.
z | S-adenosylmethionine | denosyl; denamarin; zentonil | A liver supplement in a foil pack, given on an empty stomach.
z | Poloxalene | therabloat; bloat guard; bloatguard; bloat block; poloxamer | The bloat drench for cattle on lush alfalfa.
z | Simethicone | gas-x; dimethicone; simeticone; dimeticone; gasx; infacol | Pops gas bubbles, and owners ask about it when a dog looks bloated.
z | Fenbendazole | panacur; safe-guard; safeguard | A dewormer that also treats Giardia diarrhea.
z | Enema | warm water enema; soapy water enema; phosphate enema; fleet enema; enemas | Phosphate types can kill a cat, so vets stick to warm water or safe brands.
z | Milk thistle | silymarin; silybin; marin | A plant extract that is sold as a liver helper more than a gut drug.
z | H2 blocker | H2 blockers; H2 receptor antagonist; H2 antagonist | The older acid-blocker class that includes famotidine.
z | Antidiarrheal | antidiarrheals; anti-diarrheal; antidiarrhoeal | A class name that players usually swap for a specific product.
z | Prokinetic | prokinetics; prokinetic drug; motility drug | The class that gets a lazy gut moving again.
z | Appetite stimulant | appetite stimulants | A handy class name, though most vets go straight to a drug.
z | Antispasmodic | antispasmodics | The class for cramping guts, met mostly in horse colic.
z | Emetic | emetics | A drug class that makes a pet vomit on purpose.
z | Gastroprotectant | gastroprotectants; stomach protectant | An umbrella word for acid blockers, coatings and other ulcer drugs.
z | Pumpkin | canned pumpkin; pumpkin puree | The kitchen-shelf fiber that owners reach for first.
z | Anticholinergic | anticholinergics; antimuscarinic | A class that slows the gut, sometimes too much.
z | Opioid | opiate; opioids; narcotic | Old-style diarrhea control that works by slowing the gut.
z | Immunosuppressant | immunosuppressants; immunosuppressive drug | The class for inflamed bowels that shrug off a diet change.
z | NK1 antagonist | neurokinin antagonist; neurokinin-1 antagonist; NK1 receptor antagonist | The pharmacologist's name for how Cerenia works.
z | 5-HT3 antagonist | serotonin antagonist; 5HT3 antagonist; serotonin receptor antagonist | The class behind ondansetron.
z | Dopamine antagonist | dopamine antagonists; D2 antagonist | The class of metoclopramide, which can also make pets restless.
z | Ghrelin agonist | ghrelin receptor agonist | The hunger-hormone mimic class that holds capromorelin.
z | Dewormer | anthelmintic; pyrantel; praziquantel; drontal; ivermectin; strongid; dewormers | Often the real cure for a puppy's diarrhea.
z | Amprolium | corid | Treats coccidia, the parasite behind many bloody calf stools.
z | Electrolytes | oral rehydration; oral rehydration solution; fluids; fluid therapy; oral electrolytes | Replacing losses saves more scouring calves than any drug.
z | Rumen stimulant | rumenatoric; ruminotoric | An old cattle remedy meant to wake up a quiet rumen.
o | Fecal microbiota transplant | FMT; fecal transplant; poop transplant; transfaunation; rumen transfaunation; faecal transplant; fecal transplantation; rumen fluid | Healthy stool as medicine is a clever answer and works across species.
o | Linaclotide | linzess | A human constipation drug that acts on the bowel lining.
o | Lubiprostone | amitiza | A human laxative that opens chloride channels.
o | Methylnaltrexone | relistor | Undoes the gut-slowing side of opioids and little else.
o | Tegaserod | zelnorm | A cisapride replacement that was tested in dogs and then faded.
o | Mosapride | pronamid; mosapride citrate | Sold for dogs and studied in horses, mostly in Japan.
o | Itopride | ganaton | A motility drug used in some Asian countries.
o | Tacrolimus | protopic | An ointment for painful fistulas around a Shepherd's tail.
o | Mycophenolate | cellcept; mycophenolate mofetil | An immune drug whose usual side effect is diarrhea.
o | Olanzapine | zyprexa | An antipsychotic borrowed for stubborn chemo nausea in people.
o | Megestrol | megace; megestrol acetate; ovaban; ovarid | A hormone that makes cats hungry, at too high a price.
o | Octreotide | sandostatin | Quiets hormone-making tumors that flood the stomach with acid.
o | Cholestyramine | questran; colestyramine | Binds bile and toxins, even algae poison in a dog.
o | Bismuth subnitrate | | A less familiar bismuth salt than the pink one.
o | Pirenzepine | gastrozepin | An ulcer drug that never caught on in the US.
o | Trimebutine | debridat; timotor | A gut regulator used in France and some other countries.
o | Metopimazine | vogalene | A European nausea drug that Americans have never heard of.
o | Trimethobenzamide | tigan | An old nausea shot that works poorly in cats.
o | Phenobarbital | phenobarb | A seizure drug that also stops a rare drooling and retching disorder.
o | Aloe | aloes; aloin; aloe vera | A harsh purgative from the old horse doctor's bag.
o | Castor oil | castor-oil | Grandmother's laxative, not a modern choice for pets.
o | Dantron | danthron; istizin | A laxative for horses that was dropped over cancer worries.
o | Nux vomica | strychnine tonic; gentian; rumen tonic; rumatorics; ruminatorics | An old bitter tonic to wake up a lazy rumen.
o | Turpentine | oil of turpentine | An old farm cure for gassy cattle, and best left in the past.
o | Zinc carnosine | polaprezinc; gastricalm; zinc | A stomach-lining supplement more than a prescription drug.
o | Teduglutide | glucagon-like peptide 2; GLP-2; gattex | A gut-growth hormone drug studied in dogs with shortened bowels.
o | Infliximab | remicade | Human bowel disease antibodies that pets almost never receive.
o | Ponazuril | marquis; ponazuril paste | Stops coccidia, the parasites behind much puppy diarrhea.
o | Sulfadimethoxine | albon; di-methox; sulfa | The banana-flavored coccidia liquid from puppyhood.
o | Paromomycin | humatin | An old antibiotic tried against Cryptosporidium.
o | Mebeverine | alverine | Human cramp relief that is mostly unknown to vets.
o | Metamizole | dipyrone; zimeta; novalgin; metamizol | A fever and colic drug that is common in Europe.
o | Ronidazole | ronidazole capsules | The drug for Tritrichomonas diarrhea in cats, and little else.
o | Tinidazole | tindamax | A longer-lasting relative of metronidazole.
o | Nitazoxanide | alinia | A human drug for gut protozoa that upsets cats' stomachs.
o | Vegetable oil | peanut oil; cooking oil; soybean oil | A farmyard way to break the foam in a bloated cow.
o | Ginger | ginger root; ginger tonic; ginger tablets | A kitchen remedy for car sickness.
o | Cascara | cascara sagrada; anthraquinone laxative | A bark laxative that has dropped out of use.
o | Glutamine | l-glutamine | An amino acid that feeds gut cells, sold as a supplement.
o | Slippery elm | slippery elm bark | A soothing tree bark that owners read about online.
o | Drotaverine | no-spa | A cramp drug popular with vets in Eastern Europe.
o | Hyoscyamine | levsin | A plant-derived cramp drug for people.
o | Alvimopan | entereg | Human surgeons use it to wake the gut after operations.
o | Toltrazuril | baycox; diclazuril; protazil | Used in piglets and pups against coccidia, mainly outside the US.
o | Trimethoprim-sulfa | TMS; trimethoprim-sulfamethoxazole; trimethoprim sulfa; bactrim; SMZ-TMP; trimethoprim-sulfadiazine; tribrissen | A general antibiotic that also treats coccidia.
o | Monensin | rumensin; monensin capsule; kexxtone; ionophore | A feed additive for cattle that cuts down on bloat, and kills horses.
o | Sodium bicarbonate | baking soda; bicarb; sodium bicarb; rumen buffer | Neutralizes the acid rumen of a cow that broke into the grain.
o | Phenylephrine | neo-synephrine; phenylephrine hydrochloride | Shrinks a horse's spleen so that trapped colon can slip free.
o | Racecadotril | acetorphan | Slows fluid loss into the gut, and is used for diarrhea in people.
o | Prifinium | prifinium bromide; riabal | An antispasmodic sold for pets in parts of Europe and Asia.
o | Acotiamide | acofide | A Japanese drug for slow, uncomfortable human stomachs.
o | Oxazepam | serax | A Valium relative once used to make cats eat.
o | Peppermint | peppermint oil; chamomile; fennel | A kitchen herb for gas that few vets would prescribe.
q | Crofelemer | canalevia; canalevia-CA1; neonorm; mytesi; dragons blood; croton lechleri; sangre de drago | It is purified from the blood-red sap of a South American tree, called dragon's blood. A dog version is labeled for diarrhea caused by chemotherapy.
x | Carprofen | rimadyl; aspirin; ibuprofen; naproxen; deracoxib | An NSAID can cause stomach ulcers, not treat them.
x | Furosemide | lasix; pimobendan; vetmedin; enalapril; benazepril; atenolol | That is a heart drug.
x | Levothyroxine | methimazole; insulin; trilostane; vetoryl; felimazole; thyroxine; vetsulin | That treats a hormone disease.
x | Gabapentin | trazodone; fluoxetine; levetiracetam; keppra; prozac; tramadol; bonqat; pregabalin | That works on nerves, mood or pain, not the gut.
`),
  prompt("dog-cat-liver-gallbladder-disease", "A liver or gallbladder disease of dogs or cats", "Liver, bile ducts or gallbladder. Infections, toxins, tumors, inherited and metabolic problems all count.", `
h | Hepatic lipidosis | fatty liver; fatty liver disease; hepatic lipidosis syndrome; feline hepatic lipidosis; lipidosis; fatty liver syndrome; FHL; steatosis; hepatic steatosis | Every cat vet warns about the big cat that stops eating.
h | Portosystemic shunt | liver shunt; PSS; portosystemic shunts; congenital portosystemic shunt; portacaval shunt; shunt; CPSS; extrahepatic shunt; intrahepatic shunt; portosystemic vascular anomaly; PSVA; portocaval shunt; hepatic shunt | The stunted Yorkie puppy makes it an early answer.
h | Hepatitis | acute hepatitis; liver inflammation; inflamed liver; hepatitides; inflammation of the liver | The plain word that everyone knows from human medicine.
h | Liver cancer | hepatocellular carcinoma; liver tumor; hepatic neoplasia; HCC; hepatic tumor; liver mass; massive hepatocellular carcinoma; hepatic carcinoma; hepatocellular tumor; hepatic cancer; hepatic mass; tumor; cancer | A general answer that owners also think of quickly.
h | Liver failure | hepatic failure; acute liver failure; fulminant hepatic failure; acute hepatic failure; hepatic insufficiency; end-stage liver disease; ALF; acute liver injury | A broad label for the end result of many liver diseases.
p | Gallbladder mucocele | mucocele; biliary mucocele; GBM; gall bladder mucocele; kiwi gallbladder; gallbladder mucoceles | The kiwi fruit picture on ultrasound makes this one memorable.
m | Gallstones | cholelithiasis; choleliths; gallstone; cholelith; biliary calculi; choledocholithiasis; bile stones; choledocholiths; gall stones; cholecystolithiasis; gallbladder stones; hepatolithiasis | Familiar from people, though pets rarely suffer from them.
m | Cholangiohepatitis | cholangitis; feline cholangitis; triaditis; CCHS; cholangitis cholangiohepatitis syndrome; suppurative cholangitis; neutrophilic cholangitis; cholangitis/cholangiohepatitis; lymphocytic cholangitis; lymphocytic plasmacytic cholangitis; lymphocytic plasmacytic; choledochitis; feline triaditis | The classic inflamed bile ducts of a yellow cat.
m | Cholecystitis | gallbladder inflammation; infected gallbladder; bacterial cholecystitis; gallbladder infection; inflamed gallbladder; emphysematous cholecystitis; necrotizing cholecystitis | An obvious word once a player starts on the gallbladder.
m | Chronic hepatitis | canine chronic hepatitis; chronic active hepatitis; CH; idiopathic chronic hepatitis; immune-mediated hepatitis; autoimmune hepatitis; chronic liver disease; labrador hepatitis; idiopathic hepatitis | The slow liver disease of Dobermans, Labradors and Cockers.
m | Cirrhosis | hepatic cirrhosis; liver cirrhosis; liver fibrosis; hepatic fibrosis; fibrosis; bridging fibrosis; scarred liver | Known from human drinkers, and an end stage in dogs.
m | Copper storage disease | copper hepatopathy; copper-associated hepatitis; copper associated chronic hepatitis; copper toxicosis; copper-associated chronic hepatitis; copper accumulation; wilsons disease; copper hepatitis; CuCH; bedlington | Bedlington Terriers made it famous.
m | Infectious canine hepatitis | ICH; canine adenovirus 1; CAV-1; adenovirus; canine adenovirus; blue eye; canine infectious hepatitis; rubarth's disease; adenovirus type 1; rubarths | It is the H in the old dog vaccine letters.
m | Leptospirosis | lepto; leptospira; leptospires; weils disease; leptospira interrogans | Best known for hurting kidneys, with the liver a close second.
m | Hepatic encephalopathy | HE; hepatoencephalopathy; hepatic coma; encephalopathy from liver disease | The brain effects of a liver that cannot clear ammonia.
m | Bile duct obstruction | extrahepatic biliary obstruction; EHBO; blocked bile duct; EHBDO; extrahepatic bile duct obstruction; biliary obstruction; post-hepatic obstruction; bile duct blockage; obstructive jaundice; common bile duct obstruction | Often a side effect of a swollen pancreas next door.
m | Xylitol toxicosis | xylitol; xylitol-induced liver failure; birch sugar; xylitol gum; sugar-free gum; birch sugar toxicosis | Sugar-free gum can destroy a dog's liver as well as drop its sugar.
m | Acetaminophen toxicosis | tylenol; acetaminophen; paracetamol; tylenol toxicosis; paracetamol toxicosis | Hits the dog's liver, while cats show blood changes first.
m | Hemangiosarcoma | hepatic hemangiosarcoma; HSA; angiosarcoma; liver hemangiosarcoma | Better known in the spleen, but the liver is a common second site.
m | Lymphoma | hepatic lymphoma; lymphosarcoma; hepatosplenic lymphoma; LSA; liver lymphoma; hepatocytotropic lymphoma | Slips into the liver and makes it large but smooth.
z | Metastatic cancer | liver metastasis; metastasis; metastases; metastatic neoplasia; metastatic liver cancer; secondary liver tumor; liver metastases; hepatic metastasis; metastatic disease | Spread from elsewhere is more common than cancer that begins in the liver.
z | Bile duct carcinoma | cholangiocarcinoma; biliary carcinoma; bile duct cancer; cholangiocellular carcinoma; bile duct tumor; biliary tumor; bile duct adenocarcinoma; biliary adenocarcinoma | The malignant bile duct tumor, usually found late.
z | Biliary cystadenoma | bile duct adenoma; hepatobiliary cystadenoma; cholangiocellular adenoma; biliary adenoma; cystadenoma | A bubbly, benign liver growth of older cats.
z | Hepatocellular adenoma | hepatoma; benign liver tumor; liver adenoma; hepatic adenoma | The benign cousin of liver cancer, seen mostly in dogs.
z | Nodular hyperplasia | hepatic nodular hyperplasia; liver nodules; nodular regenerative hyperplasia; regenerative nodules; hepatic nodules; benign nodules; vacuolar nodules; nodules | Harmless lumps in most old dogs' livers that worry everyone.
z | Vacuolar hepatopathy | steroid hepatopathy; glycogen hepatopathy; steroid-induced hepatopathy; glucocorticoid hepatopathy; VH; canine vacuolar hepatopathy; corticosteroid hepatopathy; glycogen-type vacuolar hepatopathy; glycogenosis; cushings; cushings disease; vacuolar | The swollen, sugar-stuffed liver of a dog on steroids.
z | Hepatocutaneous syndrome | superficial necrolytic dermatitis; SND; necrolytic migratory erythema; metabolic epidermal necrosis; hepatocutaneous disease; aminoaciduric canine hypoaminoacidemic hepatopathy syndrome; ACHES | A honeycomb liver announced by crusty, painful paws.
z | Portal hypertension | non-cirrhotic portal hypertension; noncirrhotic portal hypertension; idiopathic noncirrhotic portal hypertension; high portal pressure | Pressure in the portal vein that leads to belly fluid.
z | Acquired portosystemic shunts | multiple acquired shunts; acquired shunts; APSS; multiple acquired portosystemic shunts; MAPSS; acquired shunt | A tangle of escape vessels that forms when liver pressure rises.
z | Portal vein hypoplasia | microvascular dysplasia; hepatic microvascular dysplasia; MVD; HMD; primary hypoplasia of the portal vein; PHPV; PVH; primary portal vein hypoplasia | Looks like a shunt on blood tests, but no shunt is found.
z | Portal vein thrombosis | portal vein thrombus; PVT; portal thrombosis; portal vein thromboembolism; portal venous thrombosis; portal vein | A clot in the vein that feeds the liver.
z | Hepatic arteriovenous malformation | hepatic arteriovenous fistula; arterioportal fistula; hepatic AV fistula; hepatic AV malformation; hepatic arterioportal fistula; arteriovenous fistula; AV fistula | An artery empties straight into the portal vein in a pup.
z | Budd-Chiari syndrome | hepatic venous outflow obstruction; budd chiari; hepatic vein obstruction; hepatic vein thrombosis; budd-chiari-like syndrome; hepatic vein outflow obstruction | Blood cannot leave the liver, so it swells.
z | Passive congestion of the liver | hepatic congestion; congestive hepatopathy; nutmeg liver; chronic passive congestion; cardiac cirrhosis; liver congestion; passive congestion; cardiac liver; congestion; heart failure | The nutmeg liver of right heart failure, beloved by pathologists.
z | Liver abscess | hepatic abscess; hepatic abscesses; liver abscesses; abscess of the liver; emphysematous liver abscess; abscess | Common in feedlot cattle but unusual in pets.
z | Bacterial hepatitis | bacterial cholangiohepatitis; septic hepatitis; bacterial infection of the liver; ascending infection; sepsis-associated cholestasis; bacterial cholangitis; salmonella; salmonellosis; sepsis; infection | Usually gut bacteria that climbed the bile duct.
z | Lobular dissecting hepatitis | dissecting hepatitis; juvenile hepatitis | A fast-scarring hepatitis of young dogs, including Standard Poodles.
z | Toxic hepatopathy | drug-induced liver injury; hepatotoxicity; toxic hepatitis; DILI; hepatotoxicosis; drug-induced hepatopathy; drug reaction; toxic liver injury; hepatotoxicities; liver toxicity; toxic liver disease; idiosyncratic drug reaction; toxin; toxicity; poisoning; toxins | An umbrella for harm from drugs, plants and chemicals.
z | Aflatoxicosis | aflatoxin; aspergillus flavus; aflatoxin poisoning; moldy dog food; moldy corn; aflatoxins; mycotoxin; mycotoxicosis | Moldy dog food recalls bring it back to memory.
z | Sago palm toxicosis | cycad; cycad toxicosis; cycasin; cycas revoluta; sago palm; sago palm seeds; cycas | The yard plant that destroys a dog's liver.
z | Death cap mushroom toxicosis | amanita; mushroom toxicosis; amanita phalloides; amatoxin; death cap; amanitin; mushrooms; mushroom; hepatotoxic mushroom; amanita toxicosis; destroying angel; mushroom poisoning | Dogs look better for a day, and then the liver fails.
z | Blue-green algae toxicosis | cyanobacteria; microcystin; blue-green algae; blue green algae; microcystins; algae; microcystis; cyanotoxin; algal bloom; microcystin toxicosis | A summer lake swim can end in liver failure.
z | Carprofen hepatotoxicity | rimadyl; carprofen; NSAID hepatotoxicity; carprofen toxicity; NSAID; NSAIDs; rimadyl toxicity; carprofen toxicosis | A rare, unpredictable reaction first described mostly in Labradors.
z | Phenobarbital hepatotoxicity | phenobarbital; phenobarbital hepatopathy; anticonvulsant hepatotoxicity; phenobarbital toxicity; primidone; anticonvulsant-associated liver disease; phenobarbital toxicosis | The reason that dogs on seizure pills need liver tests.
z | Diazepam-associated hepatic necrosis | diazepam; diazepam hepatotoxicity; valium; oral diazepam; diazepam-induced hepatic necrosis; diazepam toxicity; diazepam toxicosis | A rare, deadly reaction to the tablet form in cats.
z | Lomustine hepatotoxicity | CCNU; lomustine; CCNU hepatotoxicity; lomustine toxicity; CCNU toxicity; lomustine toxicosis | Cancer vets watch liver values because of it.
z | Methimazole hepatotoxicity | methimazole; methimazole toxicity; methimazole reaction; methimazole toxicosis | An uncommon side effect in hyperthyroid cats.
z | Feline infectious peritonitis | FIP; feline coronavirus; FIPV; coronavirus | A cat killer that can inflame the liver along with everything else.
z | Toxoplasmosis | toxoplasma; toxoplasma gondii; hepatic toxoplasmosis; toxo | Can kill liver tissue in a cat with weak defenses.
z | Liver fluke | opisthorchis; clonorchis; liver flukes; trematode; hepatobiliary flukes; hepatic fluke; metorchis; opisthorchiasis; clonorchiasis; flukes | A worm in the bile ducts sounds like a sheep disease, but cats and dogs get it too.
z | Bile peritonitis | ruptured gallbladder; gallbladder rupture; biliary rupture; ruptured gall bladder; bile leak; bile duct rupture; biliary tree rupture; ruptured bile duct; burst gallbladder | Leaking bile burns the belly and becomes an emergency.
z | Gallbladder infarction | gallbladder necrosis; gallbladder infarct; infarcted gallbladder; necrotic gallbladder | Dead gallbladder wall with little inflammation, found at surgery.
z | Biliary sludge | gallbladder sludge; sludge; bile sludge; cholestasis; gall bladder sludge; inspissated bile; gallbladder debris; bile stasis; biliary stasis | An ultrasound finding in many healthy dogs, so its meaning is debated.
z | Gallbladder cancer | gallbladder tumor; gallbladder carcinoma; gallbladder neoplasia; gallbladder neuroendocrine carcinoma; gallbladder adenocarcinoma | Far rarer than mucocele in dogs.
z | Hepatic cyst | liver cyst; biliary cyst; hepatic cysts; liver cysts; bile duct cyst; polycystic liver disease; hepatobiliary cyst; biliary cysts; polycystic liver; cysts; cyst | Often travels with kidney cysts in Persian cats.
z | Hepatomegaly | enlarged liver; big liver; liver enlargement | Describes a big liver without saying why.
z | Liver lobe torsion | hepatic lobe torsion; twisted liver lobe; liver torsion; torsion of a liver lobe; torsion | A twisted lobe is a surgical surprise in large dogs.
z | Liver trauma | liver laceration; hepatic trauma; liver fracture; hepatic laceration; liver rupture; ruptured liver; hepatic contusion; hepatic hemorrhage; hepatic rupture; trauma | The liver is a big, fragile target when a car hits a dog.
z | Diaphragmatic hernia liver entrapment | hepatic herniation; diaphragmatic hernia; liver herniation; liver entrapment; herniated liver | The liver is one of the organs that slides into the chest.
z | Reactive hepatopathy | nonspecific reactive hepatitis; reactive hepatitis; secondary hepatopathy; nonspecific hepatopathy | The liver reacting to trouble elsewhere, such as bad teeth or gut disease.
z | Diabetic hepatopathy | diabetes-related hepatic lipidosis; diabetic liver disease | Fat and sugar both build up in a diabetic dog's liver.
z | Hyperthyroid hepatopathy | thyrotoxic hepatopathy; hyperthyroid liver disease; hyperthyroidism-associated liver disease; hyperthyroidism | Raised liver tests that settle once the thyroid is treated.
z | Glycogen storage disease | von gierke disease; GSD; von gierkes disease; glycogen storage disease type Ia; cori disease; glycogenoses; glucose-6-phosphatase deficiency; type I glycogen storage disease | An inherited disease that gives Maltese puppies huge livers.
z | Hepatic amyloidosis | amyloidosis; liver amyloidosis; familial amyloidosis; hepatic amyloid; amyloid; hereditary amyloidosis; AA amyloidosis | Fragile livers in Oriental cats and Shar-Peis can burst and bleed.
z | Hepatic necrosis | acute hepatic necrosis; massive hepatic necrosis; liver necrosis | A biopsy term for dead liver cells, whatever toxin or germ did it.
o | Tyzzer's disease | clostridium piliforme; bacillus piliformis; tyzzers; tyzzer disease | More a foal and lab animal disease, though puppies and kittens can die of it.
o | Canine herpesvirus | CHV; CHV-1; canine herpes; neonatal herpesvirus; canine herpesvirus 1; fading puppy syndrome; herpesvirus | Kills newborn puppies with spots of dead liver and kidney.
o | Virulent systemic calicivirus | VS-FCV; virulent systemic feline calicivirus; calicivirus; VSFCV; feline calicivirus | The severe form of a common cat flu virus.
o | Domestic cat hepadnavirus | hepadnavirus; DCH; feline hepatitis B virus; domestic cat hepatitis B; cat hepatitis B; feline hepadnavirus; DCHBV | A cat relative of hepatitis B that was discovered in 2018.
o | Ductal plate malformation | congenital hepatic fibrosis; caroli disease; caroli's disease; ductal plate malformations; von meyenburg complex; caroli syndrome; caroli malformation; von meyenburg complexes; ductal plate | Bile ducts that formed wrongly before birth.
o | Biliary atresia | bile duct atresia; congenital biliary atresia; extrahepatic biliary atresia | A yellow puppy born without working bile ducts.
o | Choledochal cyst | choledochal cysts; choledochocele; bile duct dilation; choledochal cyst in cats | A pouch on the bile duct, seen mostly in cats.
o | Gallbladder agenesis | absent gallbladder; missing gallbladder; agenesis of the gallbladder; no gallbladder | Some dogs are born without a gallbladder and never notice.
o | Bilobed gallbladder | double gallbladder; duplex gallbladder; bilobate gallbladder; gallbladder duplication; septated gallbladder; split gallbladder; accessory gallbladder | A harmless split sac that cats show now and then.
o | Cystic mucosal hyperplasia of the gallbladder | cystic mucinous hyperplasia; cystic mucosal hyperplasia; gallbladder hyperplasia; mucinous cholecystitis; cystic mucinous hypertrophy | A thickened lining that comes before many mucoceles.
o | Gallbladder dysmotility | biliary dyskinesia; gallbladder stasis; delayed gallbladder emptying | A gallbladder that will not squeeze is a fairly new idea in dogs.
o | Cholecystocutaneous fistula | cholecystoenteric fistula; biliary fistula; cholecystoduodenal fistula; gallbladder fistula | A strange tunnel leading out of the gallbladder.
o | Hepatic lobe infarction | liver infarct; hepatic infarction; liver infarction; hepatic infarct; hepatic artery thrombosis; hepatic ischemia | The double blood supply makes this rare.
o | Peliosis hepatis | bacillary peliosis; peliosis; telangiectasis; hepatic telangiectasia; telangiectasia; bacillary angiomatosis | Blood-filled holes in the liver, a term from pathology class.
o | Sinusoidal obstruction syndrome | veno-occlusive disease; hepatic veno-occlusive disease; VOD; sinusoidal occlusion syndrome | Tiny liver vessels close after toxins or strong chemotherapy.
o | Extramedullary hematopoiesis | hepatic extramedullary hematopoiesis; EMH | The liver goes back to making blood, as it did before birth.
o | Hepatic myelolipoma | myelolipoma; liver myelolipoma | A benign lump of fat and marrow, found by chance in cats.
o | Hepatic carcinoid | neuroendocrine carcinoma; neuroendocrine tumor; carcinoid; hepatic neuroendocrine carcinoma; liver carcinoid | A rare and aggressive hormone-cell cancer of the liver.
o | Histiocytic sarcoma | malignant histiocytosis; disseminated histiocytic sarcoma; hemophagocytic histiocytic sarcoma; hepatic histiocytic sarcoma | Bernese Mountain Dogs carry this into the liver too often.
o | Mast cell tumor | mastocytosis; visceral mastocytosis; hepatic mast cell tumor; systemic mastocytosis; mast cell disease; mastocytoma | Spreads to the liver after it leaves the skin or spleen.
o | Hepatic sarcoma | leiomyosarcoma; liver sarcoma; osteosarcoma; fibrosarcoma of the liver; hepatic fibrosarcoma; primary hepatic sarcoma; hepatic leiomyosarcoma | Connective tissue cancers that rarely start in the liver.
o | Leukemia | leukemic infiltration; lymphocytic leukemia; lymphoid leukemia; myeloid leukemia; leukemic liver infiltration | Blood cancers can pack the liver with abnormal cells.
o | Histoplasmosis | hepatic histoplasmosis; histoplasma; histoplasma capsulatum; fungal hepatitis; mycotic hepatitis; systemic mycosis | A soil fungus that favors the liver, spleen and gut.
o | Leishmaniasis | leishmania; hepatic leishmaniasis; leishmaniosis; leishmania infantum | A sand fly disease that settles in the liver's immune cells.
o | Bartonellosis | bartonella; bartonella henselae; cat scratch disease; bartonella hepatitis | A flea-borne germ suspected in some grainy liver inflammations.
o | Hepatozoonosis | hepatozoon; hepatozoon canis | Its name points to the liver, where an early form was first found in rats.
o | Cytauxzoonosis | cytauxzoon felis; cytauxzoon; bobcat fever | Plugs the liver's vessels in cats bitten by a lone star tick.
o | Schistosomiasis | heterobilharzia; canine schistosomiasis; heterobilharzia americana; schistosoma; heterobilharziasis | A blood fluke of swamp-swimming dogs leaves eggs in the liver.
o | Capillaria hepatica | calodium hepaticum; capillaria; hepatic capillariasis; capillariasis; calodium hepatica; hepatic capillariosis | A rat liver worm that sometimes shows up in a dog.
o | Visceral larva migrans | toxocara migration; ascarid migration; larva migrans; toxocara larval migration | Roundworm larvae pass through the liver on their way to the lungs.
o | Alveolar echinococcosis | echinococcus multilocularis; hydatid disease; alveolar hydatid disease; hydatid cyst; echinococcosis; echinococcus | A fox tapeworm that can grow like a tumor in a dog's liver.
o | Ehrlichiosis | ehrlichia; ehrlichia canis | A tick infection that bumps up liver enzymes.
o | Mycobacterial hepatitis | mycobacteriosis; mycobacterium; tuberculosis; mycobacterium avium; feline tuberculosis; mycobacterial infection | Grainy liver lesions in cats that hunt, or in dogs with weak immunity.
o | Protothecosis | prototheca | An alga without color that very rarely reaches the liver.
o | Bordetella vaccine injected under the skin | parenteral bordetella vaccine; injected intranasal vaccine; misinjected bordetella vaccine; bordetella vaccine; bordetella vaccine-induced hepatitis; injected intranasal bordetella vaccine | A nasal vaccine given by needle can kill liver tissue.
o | Porphyria | feline porphyria; hepatic porphyria; acute intermittent porphyria | An enzyme error of blood pigment that turns a cat's teeth brown.
o | Urea cycle enzyme deficiency | hyperammonemia; OTC deficiency; argininosuccinate synthetase deficiency; ornithine transcarbamylase deficiency; urea cycle disorder; urea cycle disorders; congenital hyperammonemia | A missing liver enzyme leaves ammonia high with no shunt in sight.
o | Lysosomal storage disease | niemann-pick disease; mucopolysaccharidosis; gangliosidosis; niemann-pick; cholesteryl ester storage disease; storage disease; niemann pick; wolman disease; gaucher disease | Cats with Niemann-Pick can have big livers and shaky legs.
o | Hyperlipidemia hepatopathy | idiopathic hyperlipidemia; hyperlipidemia; hypertriglyceridemia; hyperlipidemia of miniature schnauzers; hypertriglyceridemia-associated hepatopathy | Miniature Schnauzers with fatty blood often have high liver values.
o | Herbal hepatotoxicity | pennyroyal oil; tea tree oil; essential oils; pennyroyal oil toxicosis; pennyroyal; chaparral; essential oil toxicosis; usnic acid; germander; germander toxicosis; herbal supplement toxicosis; herbal toxicosis | Natural does not mean safe for the liver.
o | Alpha lipoic acid toxicosis | lipoic acid; alpha lipoic acid; alpha-lipoic acid; ALA; alpha-lipoic acid toxicosis | A human supplement that cats handle very badly.
o | Iron toxicosis | iron; iron poisoning; iron supplements; ferrous sulfate; iron overdose; prenatal vitamins | A swallowed bottle of prenatal vitamins attacks gut and liver.
o | Phosphorus toxicosis | white phosphorus; yellow phosphorus; elemental phosphorus; fireworks | Old rat poisons and fireworks can kill liver cells.
o | Phenol toxicosis | pine oil; phenols; coal tar; pine-sol; creosote; coal tar toxicosis; phenol; clay pigeon; cresol; clay pigeons | Pine and tar products are hard on a cat's liver.
o | Azole hepatotoxicity | ketoconazole; itraconazole; ketoconazole hepatotoxicity; itraconazole hepatotoxicity; fluconazole; azole antifungal toxicity; azole toxicity | The reason for blood tests during long antifungal courses.
o | Sulfonamide hepatotoxicity | trimethoprim-sulfa hepatotoxicity; sulfa hypersensitivity; TMS; sulfonamide; trimethoprim-sulfa; sulfonamide hypersensitivity; potentiated sulfonamide; sulfa | An unlucky allergy-like reaction to a common antibiotic.
o | Azathioprine hepatotoxicity | azathioprine; imuran; azathioprine toxicity; azathioprine toxicosis; imuran toxicity | Shows up within weeks in some dogs on this immune drug.
o | Zonisamide hepatotoxicity | zonisamide; zonegran; zonisamide toxicity; zonisamide toxicosis | A rare reaction to a seizure drug once thought gentle on the liver.
o | Amiodarone hepatotoxicity | amiodarone; amiodarone toxicity; amiodarone toxicosis | Cardiologists watch for it, especially in Dobermans.
o | Halothane hepatitis | halothane; halothane hepatotoxicity; anesthetic hepatitis | An anesthetic gas from the past with a human liver reputation.
o | Heatstroke hepatopathy | heatstroke; heat stroke; hypoxic hepatopathy; shock liver; ischemic hepatitis; hyperthermia; hypoxic liver injury; hypoxic hepatitis | Overheating and shock starve the liver of oxygen.
o | Iron overload | hemochromatosis; hemosiderosis; iron storage disease | Known from mynah birds and repeated transfusions, not from everyday dogs.
o | Mitotane hepatotoxicity | mitotane; lysodren; mitotane toxicity | An older Cushing's drug that can injure more than the adrenal glands.
o | Stanozolol hepatotoxicity | stanozolol; anabolic steroid hepatotoxicity; winstrol; stanozolol toxicity | A muscle-building steroid that proved risky in cats.
o | Tetracycline hepatotoxicity | doxycycline hepatotoxicity; doxycycline; tetracycline; minocycline; doxycycline toxicity | Enzymes may climb during a doxycycline course, usually without drama.
o | Opportunistic fungal infection | disseminated aspergillosis; phaeohyphomycosis; disseminated candidiasis; aspergillosis; candidiasis; opportunistic mycosis | German Shepherds are the usual victims of spread-out Aspergillus.
o | Babesiosis | babesia; babesia canis; babesia gibsoni | Burst red cells and poor oxygen supply injure the liver.
o | Rocky Mountain spotted fever | RMSF; rickettsia rickettsii | Inflamed vessels reach every organ, the liver included.
o | Hepatoblastoma | hepatoblastomas | A childhood tumor in people, and barely reported in pets.
o | Multiple myeloma | plasma cell tumor; plasmacytoma; myeloma | A marrow cancer that often involves the liver in cats.
o | Granulomatous hepatitis | pyogranulomatous hepatitis; granulomas of the liver | A biopsy pattern that sends vets looking for a germ.
o | Zinc phosphide toxicosis | zinc phosphide; gopher bait; mole bait | A gopher bait that makes toxic gas in the stomach and can hurt the liver.
o | Neosporosis | neospora; neospora caninum | A dog parasite that sometimes inflames the liver along with muscle and brain.
o | Hepatic hemangioma | hemangioma; liver hemangioma | A benign blood-vessel tumor that is far rarer than its malignant twin.
o | Gallbladder polyp | gallbladder polyps; gall bladder polyp | A small growth in the gallbladder wall, often found by accident.
o | Alpha-1 antitrypsin deficiency | alpha 1 antitrypsin; alpha-1 antitrypsin | Studied in Cocker Spaniels with liver disease.
q | Lizard poisoning | platynosomiasis; platynosomosis; lizard toxicity; platynosomum infection; lizard fluke; cat liver fluke; lizard disease; lizard poisoning in cats; platynosomum; platynosomum fastosum | An old nickname for liver flukes in tropical cats. They catch the worm by eating lizards or frogs.
x | Pancreatitis | EPI; exocrine pancreatic insufficiency; diabetes; diabetes mellitus; insulinoma | That starts in the pancreas, although it can pinch the bile duct.
x | Jaundice | icterus; ascites; high ALT; elevated liver enzymes; high ALP; bilirubinemia; vomiting; hyperbilirubinemia; elevated bilirubin; bilirubinuria | That is a sign or a lab result, not a disease of the liver itself.
x | Splenic torsion | kidney failure; pyelonephritis; megacolon; gastric ulcer; GDV; colitis; splenic hematoma; chronic kidney disease; renal failure | That involves a different organ.
x | Fasciola hepatica in cattle | black disease; bacillary hemoglobinuria; ragwort toxicosis; hyperlipemia; theiler's disease; ovine white liver disease; redwater | That is a livestock disease.
`),
  prompt("ruminant-abortion-infectious-cause", "An infectious cause of abortion in cattle, sheep or goats", "Bacteria, viruses, protozoa or fungi, by disease or organism. One of the three species is enough.", `
h | Brucellosis | brucella; brucella abortus; bangs disease; bangs; contagious abortion; undulant fever | The textbook abortion disease, and the reason that heifers wear an orange ear tag.
h | BVD | bovine viral diarrhea; BVDV; bovine viral diarrhea virus; pestivirus; mucosal disease; bovine viral diarrhoea; bovine pestivirus; BVD virus; bvd type 2; bvd type 1 | Any cattle vet starts a virus list with it.
h | Leptospirosis | lepto; leptospira; leptospira hardjo; leptospira pomona; hardjo; hardjo bovis; leptospira borgpetersenii; leptospires; pomona | A standard vaccine and a standard suspect for late abortions.
h | Toxoplasmosis | toxoplasma; toxoplasma gondii; toxo | Cat droppings in the hay make every sheep farmer think of it.
h | IBR | infectious bovine rhinotracheitis; bovine herpesvirus; BoHV-1; BHV-1; red nose; bovine herpesvirus 1; bovine herpesvirus-1; bovine rhinotracheitis; infectious pustular vulvovaginitis; herpes; herpesvirus | A respiratory virus whose abortions come weeks after the cough.
p | Q fever | coxiella; coxiella burnetii; coxiellosis; query fever | A goat abortion that can make the whole neighborhood ill, so clever players love it.
m | Neosporosis | neospora; neospora caninum; neospora abortion | Passed from dog to cow, and a top finding in dairy herds.
m | Chlamydiosis | chlamydia; chlamydia abortus; enzootic abortion of ewes; EAE; chlamydophila abortus; enzootic abortion; chlamydophila; chlamydial abortion; ovine enzootic abortion; chlamydia psittaci; OEA | The leading lambing-shed abortion in many flocks.
m | Campylobacteriosis | campylobacter; vibriosis; vibrio; campylobacter fetus; campylobacter jejuni; campylobacter fetus venerealis; bovine genital campylobacteriosis; vibrionic abortion; campylobacter fetus fetus; campylobacter abortion; campy | Older vets still call it vibrio.
m | Trichomoniasis | tritrichomonas; tritrichomonas foetus; trich; trichomonosis; trichomonas; tritrichomoniasis; trichomonas foetus | A venereal disease of beef bulls that causes early losses.
m | Listeriosis | listeria; listeria monocytogenes; listeria ivanovii; circling disease; silage disease | People link it to circling first and abortion second.
m | Salmonellosis | salmonella; salmonella abortus ovis; salmonella dublin; salmonella abortusovis; salmonella typhimurium; salmonella montevideo; salmonella brandenburg; paratyphoid abortion | Known for diarrhea, yet a storm of abortions can come first.
m | Mycotic abortion | fungal abortion; aspergillus; aspergillus fumigatus; aspergillosis; fungal placentitis; mycotic placentitis; mold; fungus; fungi; fungal infection; fungal | Moldy winter feed leaves a leathery, thickened placenta.
m | Bluetongue | bluetongue virus; BTV; BTV-8; blue tongue; BTV-3 | Midges spread it, and damaged lamb brains gave it extra notoriety.
m | Border disease | border disease virus; hairy shaker disease; hairy shakers; BDV; hairy shaker lambs; fuzzy lamb disease; barkers | The sheep cousin of BVD, remembered for fuzzy, trembling lambs.
m | Schmallenberg virus | SBV; schmallenberg; schmallenberg disease | Named for a German town where it appeared in 2011.
m | Bacterial infection | bacteria; bacterial | True for many cases, but a lab would want the name of the germ.
m | Viral infection | virus; viral; viruses | A fair group answer that covers BVD, IBR and bluetongue.
m | Protozoal infection | protozoa; protozoal; protozoan | Neospora, Toxoplasma and trichomonads all fit under this heading.
z | Akabane disease | akabane; akabane virus; akabane virus infection; congenital arthrogryposis hydranencephaly syndrome; enzootic bovine arthrogryposis; curly calf virus | Midge-borne and known for crooked, stiff calves.
z | Cache Valley virus | cache valley; CVV; cache valley fever; cache valley virus infection | A mosquito virus that American sheep vets see after warm falls.
z | Rift Valley fever | RVF; rift valley fever virus; RVFV; rift valley | Storms of abortion in Africa are often the first warning of it.
z | Wesselsbron disease | wesselsbron; wesselsbron virus | A quieter African neighbor of Rift Valley fever.
z | Nairobi sheep disease | nairobi sheep disease virus; NSD; ganjam virus; ganjam | A tick-borne virus of East African sheep.
z | Foot-and-mouth disease | FMD; aphthovirus; foot and mouth; hoof and mouth; FMDV; foot and mouth disease virus | Famous for blisters, though pregnant animals may also abort.
z | Peste des petits ruminants | PPR; goat plague; PPRV; sheep and goat plague; small ruminant morbillivirus; pseudorinderpest | Goat plague kills so many adults that its abortions get less notice.
z | Rinderpest | cattle plague; rinderpest virus | An eradicated plague that also ended pregnancies.
z | Lumpy skin disease | LSD; lumpy skin disease virus; neethling virus; lumpy skin | Skin lumps steal attention from the lost calves.
z | Sheeppox | goatpox; sheep pox; capripox; goat pox; capripoxvirus; sheep and goat pox | High fever from pox can cost a ewe her lamb.
z | Epizootic hemorrhagic disease | EHD; EHDV; epizootic haemorrhagic disease; EHD virus; ibaraki virus; ibaraki disease | Mostly a deer killer, but cattle may lose pregnancies.
z | Bovine ephemeral fever | three day sickness; three-day fever; BEF; three day stiff sickness; bovine ephemeral fever virus; three-day sickness; ephemeral fever | The fever passes in three days, but the pregnancy may not last.
z | Caprine herpesvirus | CpHV-1; caprine herpesvirus 1; goat herpesvirus; CpHV1; caprine herpesvirus-1; caprine alphaherpesvirus 1; caprine herpes | A goat relative of IBR with late, sudden abortion.
z | Tick-borne fever | anaplasma phagocytophilum; ehrlichia phagocytophila; pasture fever; TBF; granulocytic anaplasmosis; granulocytic ehrlichiosis; tickborne fever | Ewes moved onto ticky British hills lose their lambs.
z | Anaplasmosis | anaplasma; anaplasma marginale; gall sickness; bovine anaplasmosis | Severe anemia starves a calf of oxygen.
z | Babesiosis | babesia; redwater; texas fever; babesia bovis; babesia bigemina; cattle tick fever; babesia divergens; redwater fever; tick fever | High fever and burst red cells can end a pregnancy.
z | Theileriosis | theileria; east coast fever; theileria orientalis; theileria annulata; theileria parva; tropical theileriosis; theileria ikeda | Late-pregnant cows fare worst when Theileria strikes.
z | Trypanosomiasis | trypanosoma; nagana; trypanosoma vivax; trypanosomosis; trypanosoma congolense; surra; trypanosoma brucei; trypanosoma evansi; african animal trypanosomiasis | Tsetse country's wasting disease also empties the womb.
z | Sarcocystosis | sarcocystis; sarcocystis cruzi; sarcocystis infection; sarcosporidiosis; sarcocystis tenella | A muscle parasite passed in dog droppings, and usually silent.
z | Besnoitiosis | besnoitia; besnoitia besnoiti; elephant skin disease; bovine besnoitiosis | Better known for elephant skin and infertile bulls.
z | Ureaplasmosis | ureaplasma; ureaplasma diversum; ureaplasma infection | Hard to grow and hard to prove, so few people name it.
z | Mycoplasmosis | mycoplasma; mycoplasma bovis; mycoplasma bovigenitalium; mycoplasma mycoides; contagious agalactia; mycoplasma agalactiae; mycoplasma capricolum | Usually blamed for lungs, udders and joints.
z | Histophilosis | histophilus somni; haemophilus somnus; histophilus; histophilus somni infection; haemophilus; somnus; TEME; histophilus infection | A feedlot germ that sometimes reaches the placenta.
z | Trueperella pyogenes | arcanobacterium pyogenes; trueperella; corynebacterium pyogenes; actinomyces pyogenes; T pyogenes; arcanobacterium | A pus-forming germ that slips from the cow's blood to the womb.
z | Bacillus licheniformis | bacillus; b licheniformis; bacillus cereus; bacillus abortion; bacillus licheniformis infection | Wet hay and spoiled silage carry this soil germ.
z | Escherichia coli | e coli; e. coli; colibacillosis; coliform; coliforms; coliform infection | An opportunist that labs find more often than vets suspect.
z | Yersiniosis | yersinia pseudotuberculosis; yersinia; yersinia enterocolitica; pseudotuberculosis | Better known for diarrhea in goats and young sheep.
z | Brucella melitensis | malta fever; mediterranean fever; caprine brucellosis; caprine and ovine brucellosis | The goat and sheep form that gave people Malta fever.
z | Placentitis | infectious placentitis; bacterial placentitis; ascending placentitis; uterine infection; metritis | The lesion rather than the germ, so it earns less certainty.
z | Brucella ovis | ovine brucellosis; ram epididymitis; contagious epididymitis | Famous for swollen testicles in rams, and less so for lost lambs.
z | Orthobunyavirus | bunyavirus; bunyaviruses | The virus group that holds Akabane, Schmallenberg and Cache Valley.
o | Bovine herpesvirus 4 | BoHV-4; BHV-4; bovine herpesvirus-4; movar virus; bovine gammaherpesvirus 4 | A quiet herpesvirus found with womb infections after calving.
o | Bovine parvovirus | BPV; bovine parvovirus 1; bocavirus; HADEN virus; bocaparvovirus; parvovirus; parvo | Few labs even look for it.
o | Bovine enterovirus | enterovirus; bovine enteric virus; ECBO virus | Turns up in fetuses now and then, with its role unsure.
o | Aino virus | aino; aino virus infection; aino disease | A close cousin of Akabane from Japan and Australia.
o | Simbu group virus | peaton virus; tinaroo virus; shuni; simbu serogroup virus; simbu virus; simbu; shuni virus | African and Australian cousins of Schmallenberg virus.
o | HoBi-like pestivirus | BVDV-3; hobi virus; atypical bovine pestivirus; BVD type 3; hobi-like virus; pestivirus h; atypical pestivirus; BVDV3 | A newer branch of the BVD family.
o | Parachlamydia | parachlamydia acanthamoebae; parachlamydiosis | Lives inside amoebas, and labs only recently began to look for it.
o | Waddlia | waddlia chondrophila | First found in an aborted calf, and still debated.
o | Tularemia | francisella tularensis; francisella; rabbit fever; tularaemia | Western range ewes with heavy ticks may abort from it.
o | Helicobacter abortion | flexispira rappini; helicobacter; helicobacter bilis; flexispira; helicobacter rappini | Mimics Campylobacter in aborted lambs.
o | Arcobacter | arcobacter cryaerophilus; arcobacter butzleri; arcobacter skirrowii; aliarcobacter | A cold-tolerant relative of Campylobacter.
o | Mortierella wolfii | mortierella; mortierellosis | New Zealand cows can get fatal pneumonia right after this fungal abortion.
o | Mucormycosis | zygomycosis; mucor; rhizopus; absidia; lichtheimia; zygomycetes; mucorales; phycomycosis; rhizomucor | Bread-mold relatives that sometimes invade the placenta.
o | Candidiasis | candida; yeast; candida albicans; yeast infection; candida tropicalis | Yeasts are a rare finding, sometimes after breeding work.
o | Nocardiosis | nocardia; nocardia asteroides; nocardia farcinica | A soil germ better known for hard udders.
o | Streptococcus | strep; streptococcal infection; streptococcus uberis; streptococcal placentitis; streptococci; streptococcus dysgalactiae | Usually an udder germ that wandered.
o | Staphylococcus | staph; staphylococcus aureus; staphylococcal infection; staphylococci | Another udder germ that is sometimes cultured from a fetus.
o | Pasteurellosis | pasteurella; mannheimia; pasteurella multocida; mannheimia haemolytica; bibersteinia; bibersteinia trehalosi; mannheimiosis | A lung germ that can spill into the blood.
o | Fusobacterium | fusobacterium necrophorum; necrobacillosis | The foot rot germ very rarely turns up in a fetus.
o | Caseous lymphadenitis | corynebacterium pseudotuberculosis; CLA; CL; corynebacterium; cheesy gland | Abscesses are its trademark, with abortion a footnote.
o | Bovine tuberculosis | mycobacterium bovis; tuberculosis; TB; bovine TB; mycobacterium | A chronic lung disease that can also infect the womb.
o | Heartwater | ehrlichia ruminantium; cowdriosis; cowdria ruminantium; cowdria | An African tick disease known mostly for its brain signs.
o | Pseudomonas | pseudomonas aeruginosa | A water germ and a rare guest in the womb.
o | Klebsiella | klebsiella pneumoniae | A gut and udder germ that labs isolate only now and then.
o | Serratia | serratia marcescens | A red-pigmented water germ, and an unusual lab result.
q | Foothill abortion | epizootic bovine abortion; pajaroellobacter abortibovis; pajaroello tick; EBA; pajahuello tick; ornithodoros coriaceus; pajaroellobacter; foothill | A soft tick bites cows in California, Oregon and Nevada foothills. The cow looks fine, and months later she loses the calf.
x | Pine needles | nitrate toxicosis; locoweed; ponderosa pine; moldy sweet clover; nitrates; broomweed; ergot; fescue; mycotoxin; zearalenone; nitrate; ergotism; ponderosa pine needles | A real cause of lost pregnancies, but it is a toxin and not an infection.
x | Equine herpesvirus | EHV-1; equine viral arteritis; EVA; MRLS; contagious equine metritis; EHV; equine rhinopneumonitis | That causes problems in mares.
x | PRRS | porcine reproductive and respiratory syndrome; porcine parvovirus; pseudorabies; classical swine fever; aujeszkys disease; hog cholera; blue ear disease; PRRSV | That causes lost pregnancies in sows.
x | Heat stress | prostaglandin; dexamethasone; steroids; twins; trauma; selenium deficiency; lutalyse; twinning; inbreeding; vitamin A deficiency; genetic defect; rough handling; stress | That can end a pregnancy, but it is not infectious.
`),
  prompt("digestive-tract-part", "A part of the digestive tract in any animal", "From mouth to vent. Regions, layers, sphincters and attached digestive glands count, for vertebrates and invertebrates.", `
h | Stomach | tummy; belly; simple stomach | The first organ that comes to anyone's mind.
h | Small intestine | intestine; intestines; gut; small bowel; bowel; small intestines; guts; bowels | A basic answer that covers three separate segments.
h | Esophagus | gullet; oesophagus; food pipe; foodpipe | The food pipe is well known from grade school.
h | Colon | large intestine; large bowel; large intestines | The last long stretch, and a household word.
h | Mouth | oral cavity; buccal cavity; oral; vestibule | Where digestion starts, though some people forget that it counts.
p | Rumen | paunch; ruminal sac; dorsal sac of the rumen; ventral sac of the rumen; first stomach; ventral sac; cranial sac; atrium | The giant fermentation tank of a cow is every animal lover's favorite answer.
m | Reticulum | honeycomb; honeycomb stomach; second stomach | The honeycomb chamber where swallowed wire ends up.
m | Omasum | manyplies; butchers bible; bible; book stomach; third stomach; many plies; psalterium | The chamber with leaves like a book.
m | Abomasum | true stomach; fourth stomach; abomasal; rennet bag; maw | The cow's true stomach, familiar from displaced abomasum surgery.
m | Cecum | caecum; ceca; caeca; blind gut; cecal; cecae | Huge in horses and rabbits, and forgotten in dogs.
m | Duodenum | duodenal; descending duodenum; ascending duodenum; duodenal bulb | The first loop of the small intestine is standard exam material.
m | Jejunum | jejunal | The longest segment, though hard to spell.
m | Ileum | ileal; terminal ileum | The short last segment, often confused with the hip bone.
m | Rectum | rectal | Vets visit it often, if only with a thermometer.
m | Anus | anal canal; anal opening; butthole; anal | The far end always gets a laugh.
m | Gizzard | ventriculus; muscular stomach; grinding stomach | A bird's grinding stomach, known to anyone who has cooked giblets.
m | Crop | ingluvies; craw | The bird's storage pouch, which many people have seen bulging.
m | Cloaca | vent; cloacal | One exit for everything in birds and reptiles.
m | Liver | hepatic | A digestive gland that people list without a second thought.
m | Pancreas | pancreatic; islets; islets of langerhans | Makes the enzymes, and usually comes up right after the liver.
m | Gallbladder | gall bladder; gallbladders | Known to dog vets, and missing in horses.
m | Tongue | lingual; tongue base; base of the tongue | Used for tasting and swallowing, though it is easy to overlook as gut.
m | Teeth | tooth; incisor; molar; molars; incisors; canine tooth; premolar; dentition; canine teeth; premolars; fangs; carnassial tooth; cheek teeth; canines | Mechanical digestion is digestion too.
m | Pharynx | throat; oropharynx; laryngopharynx; pharyngeal | The throat is shared with the airway, so it feels like a trick answer.
m | Salivary gland | parotid gland; salivary glands; mandibular salivary gland; sublingual gland; zygomatic salivary gland; parotid salivary gland; mandibular gland; parotid; submandibular gland; molar gland; saliva gland; zygomatic gland | Attached glands that pour in the first digestive fluid.
m | Hindgut | hind gut | Cecum plus colon, where horses and rabbits ferment their food.
z | Proventriculus | glandular stomach; proventricular; true stomach of birds; avian glandular stomach | The bird's acid stomach, remembered mainly by people who treat parrots.
z | Appendix | vermiform appendix; appendices; cecal appendix | Everyone knows the word, but few pets have one.
z | Pylorus | pyloric; pyloric antrum; pyloric sphincter; pyloric canal; antrum | The gate out of the stomach, where swallowed toys get stuck.
z | Cardia | cardiac sphincter; lower esophageal sphincter; LES; gastroesophageal junction; cardiac region; cardiac part of the stomach; esophageal sphincter | Its one-way valve in horses is why they cannot vomit.
z | Fundus | gastric fundus; fundic region | The domed part of the stomach, usually named with a diagram in hand.
z | Body of the stomach | corpus; gastric body; stomach body | A plain name for the middle of the stomach.
z | Greater curvature | curvature of the stomach | The long outer edge of the stomach, where the omentum hangs.
z | Margo plicatus | | The line in a horse's stomach where many ulcers form.
z | Ascending colon | right colon; ascending; large colon; left dorsal colon; right dorsal colon; right ventral colon; left ventral colon; great colon; dorsal colon; ventral colon | Short in dogs, but folded into the horse's enormous large colon.
z | Transverse colon | transverse | The short crossing piece in the middle of the colon.
z | Descending colon | small colon; left colon | Horse vets call theirs the small colon.
z | Sigmoid colon | sigmoid flexure of the colon; sigmoid | An S-shaped bend in people that dogs and cats lack.
z | Spiral colon | centripetal coils; centrifugal coils; spiral loop of the colon; spiral loop; coiled colon; ansa spiralis | Pigs and cattle coil part of the colon like a snail.
z | Pelvic flexure | sternal flexure; diaphragmatic flexure; pelvic flexure of the colon | The hairpin turn where horses get impacted.
z | Ileocecal valve | ileocolic valve; ileocecal junction; ileocecocolic junction; ileocolic junction; ileal papilla; ileocaecal valve; ICJ; ileocolic sphincter | A small gate that endoscopists look for.
z | Anal sphincter | external anal sphincter; internal anal sphincter; anal sphincters | The muscle ring that surgeons guard with care.
z | Anal sac | anal gland; anal sacs; anal glands; perianal gland; circumanal gland; anal gland sacs; scent gland | Famous for its smell, although it does no digesting.
z | Bile duct | common bile duct; cystic duct; hepatic duct; biliary tree; bile ducts; hepatic ducts; choledochus; biliary system | The green pipe from the liver to the gut.
z | Pancreatic duct | accessory pancreatic duct; duct of wirsung; duct of santorini; pancreatic ducts | Dogs and cats plumb theirs differently, which matters for cats with three sick organs.
z | Duodenal papilla | major duodenal papilla; minor duodenal papilla; ampulla of vater; sphincter of oddi; hepatopancreatic ampulla; hepatopancreatic sphincter | The tiny bump where bile drips in.
z | Lips | lip; labia oris; upper lip; lower lip | The front door of the gut, so plain that people skip it.
z | Cheek | buccal; cheeks | A wall of the mouth that nobody thinks of as gut.
z | Hard palate | palate; roof of the mouth; palatine rugae | The ridged roof of the mouth, noticed mostly when it is cleft.
z | Soft palate | velum; soft palates | Known more for snoring Bulldogs than for eating.
z | Tonsil | tonsils; palatine tonsil; palatine tonsils | Immune tissue that sits right at the gut's entrance.
z | Gums | gingiva; gum; gingivae; alveolar mucosa | Vets look at them all day for color, not for digestion.
z | Intestinal villi | villi; villus; microvilli; brush border; microvillus; lacteals; lacteal | Finger-like folds that students draw but rarely list.
z | Crypts of Lieberkuhn | intestinal crypt; intestinal glands; crypts; crypt; crypt cells; intestinal crypts; crypts of lieberkühn; crypt of lieberkuhn | Parvo attacks here, deep between the villi.
z | Peyer's patches | GALT; peyers patch; gut-associated lymphoid tissue; lymphoid follicles of the ileum; peyer patches | Immune spots in the gut wall, remembered from pathology.
z | Mucosa | gastric mucosa; intestinal mucosa; epithelium; stomach lining; intestinal lining; lining; mucous membrane; gut lining | The inside lining, named by anyone who scopes for a living.
z | Submucosa | submucosal layer; submucous layer | The holding layer for every good intestinal stitch.
z | Muscularis | muscularis externa; tunica muscularis; muscular layer; muscularis propria; circular muscle; longitudinal muscle; smooth muscle layer | The gut's muscle coat, which does the squeezing.
z | Serosa | tunica serosa; visceral peritoneum; serosal layer | The shiny outer wrap that the esophagus lacks.
z | Goblet cell | goblet cells | A mucus maker that most people met in a histology lab.
z | Gastric gland | gastric glands; gastric pits; fundic gland; fundic glands | Tiny pits that pour out acid, enzymes and mucus.
z | Mesentery | mesocolon; mesenteric root; mesoduodenum; root of the mesentery; mesojejunum; peritoneum | The sheet that hangs the bowel, attached but not strictly in the tube.
z | Rumen papillae | ruminal papillae; ruminal mucosa; papillae; ruminal papilla; rumen papilla | A shag carpet that soaks up fatty acids.
z | Reticular groove | esophageal groove; oesophageal groove; sulcus reticuli; gastric groove | The shortcut that sends milk past a calf's rumen.
z | Taenia coli | haustra; taeniae coli; teniae; haustrum; teniae coli; taenia; sacculations; tenia; taeniae; haustrations | Bands and pouches that help colic surgeons tell one gut loop from another.
z | Rugae | gastric folds; stomach folds; rugal folds; gastric rugae; ruga; mucosal folds | Stomach wrinkles that flatten out after dinner.
z | Colic flexure | flexure; hepatic flexure; splenic flexure; right colic flexure; left colic flexure; dorsal diaphragmatic flexure | Bends and borders that radiologists point to.
z | Beak | bill; keratin beak; rhamphotheca | Birds and turtles start a meal with it, in place of teeth and lips.
z | Dental pad | dental pads; toothless pad | Cattle bite grass against this pad because they have no upper front teeth.
z | Lesser curvature | incisura angularis; angular notch; angular incisure | The short inner bend that endoscopists steer around.
z | Squamous stomach | nonglandular stomach; non-glandular stomach; squamous mucosa; squamous portion of the stomach; nonglandular mucosa | The pale upper lining of a horse's stomach, with little protection from acid.
z | Glandular mucosa | glandular portion of the stomach; glandular region | The acid-making lining of the stomach, named mainly in ulcer reports.
z | Omentum | greater omentum; lesser omentum; omental bursa | A lacy apron that surgeons call the policeman of the abdomen.
z | Parietal cell | parietal cells; oxyntic cell; oxyntic cells | Makes acid, so every antacid lecture mentions it.
z | Enterocyte | enterocytes; absorptive cell; intestinal epithelial cell | The absorbing cell that viruses like coronavirus destroy.
z | Cheek pouch | cheek pouches; buccal pouch; buccal pouches | A hamster stuffs groceries here, and it can fall inside out.
z | Reticulorumen | reticulo-rumen; ruminoreticulum; ruminoreticular fold; rumenoreticular fold | The first two chambers work as one, so textbooks join the names.
z | Gastrointestinal tract | GI tract; alimentary canal; digestive tract; digestive system; gut tube; alimentary tract | The whole tube at once, which is a fair but lazy answer.
z | Tripe | | The butcher's word for the stomach wall of a cow.
z | Uvula | | It hangs from the human soft palate, and most animals do without it.
z | Jaw | jaws; lower jaw | It does the chewing, though most people file it under the skeleton.
z | Upper esophageal sphincter | cricopharyngeal sphincter; cranial esophageal sphincter | The gate at the top of the gullet that fails in cricopharyngeal disease.
o | Forestomach | forestomachs | Covers the chambers before the true stomach, in cattle, kangaroos and hamsters.
o | Blind sac of the stomach | saccus caecus; saccus cecus; blind sac | The dome of a horse's stomach that holds a cap of gas.
o | Torus pyloricus | pyloric torus; torus | A bump at the pig's stomach exit, and a favorite anatomy exam pin.
o | Sublingual caruncle | sublingual papilla | A little bump under the tongue where saliva drips out.
o | Koilin | cuticle of the gizzard; koilin layer; gizzard lining; gizzard cuticle; koilin membrane | The tough yellow sheet that cooks peel from a chicken gizzard.
o | Isthmus of the bird stomach | intermediate zone; gastric isthmus; isthmus | A narrow waist between a bird's two stomachs.
o | Meckel's diverticulum | vitelline diverticulum; meckels; yolk sac remnant; meckel diverticulum | The leftover stalk of the yolk sac, which stays visible in birds.
o | Cecal tonsils | cecal tonsil; caecal tonsils; caecal tonsil | Every poultry necropsy checks them for bleeding.
o | Sacculus rotundus | ileocecal tonsil; round sac | A round sac at the rabbit's cecum that no other pet has.
o | Base, body or apex of the cecum | cecal base; cecal apex; apex of the cecum; base of the cecum; body of the cecum; cecal body; base of cecum; apex of cecum; body of cecum | Horse vets divide the giant cecum into base, body and apex.
o | Bursa of Fabricius | cloacal bursa; bursa | An immune pouch on the bird's vent, named for an Italian anatomist.
o | Spiral valve | spiral intestine; valvular intestine; spiral valve intestine; scroll valve | A corkscrew inside a shark's short gut slows the food down.
o | Pyloric ceca | pyloric caeca; pyloric cecum; pyloric caecum; pyloric appendages | Finger-like pouches in trout and salmon that nobody meets in mammals.
o | Hepatopancreas | digestive gland; midgut gland; tomalley | A two-in-one gland in shrimp, crabs and some fish.
o | Foregut | stomodeum | An embryo and insect term for the front third of the gut.
o | Honey stomach | honey crop; honey sac; honey gut; crop of the bee; nectar crop | The bee's nectar tank is separate from its true stomach.
o | Insect proventriculus | insect gizzard; bee proventriculus; ventriculus of the bee | A valve in a bee keeps nectar from being digested.
o | Malpighian tubules | malpighian tubule | They empty into an insect's gut, although their work is like a kidney's.
o | Radula | radular teeth; radulae | A snail's sandpaper tongue scrapes algae off your aquarium glass.
o | Crystalline style | style sac; style | A spinning enzyme rod inside clams and mussels.
o | Typhlosole | earthworm typhlosole | An earthworm's gut fold that adds surface.
o | Gastrovascular cavity | coelenteron; gastroderm; gastrodermis | A jellyfish has one sac with one opening for everything.
o | Aristotle's lantern | sea urchin teeth; aristotles lantern | The five-toothed chewing machine of a sea urchin.
o | Mouthparts | mandibles; chelicerae; maxillae; labium; stylet; mandible; stylets; labrum; proboscis; insect mouthparts | Insects and spiders start the digestive tract with tools.
o | Sucking stomach | pumping stomach; pharyngeal pump; cibarial pump; cibarium | A spider drinks its dinner with a pump in the body.
o | Cardiac stomach | pyloric stomach; pyloric stomach of the starfish; eversible stomach; starfish stomach | A sea star pushes this stomach out of its mouth to eat.
o | Pharyngeal jaws | pharyngeal teeth; pharyngeal mill; pharyngeal tooth; pharyngeal pad | A second set of jaws deep in the throat of many fish.
o | Esophageal papillae | throat spines; esophageal spines; leatherback papillae; esophageal papilla | Sea turtles have throat spikes that hold slippery food.
o | Venom gland | duvernoys gland; venom glands; poison gland; duvernoy's gland | A snake's venom gland began as a salivary gland.
o | Myenteric plexus | auerbachs plexus; enteric nervous system; submucosal plexus; meissners plexus; myenteric ganglia; enteric plexus | The gut's own nerve net, often called its second brain.
o | Muscularis mucosae | lamina muscularis mucosae | A thin layer that only histology students name.
o | Choana | choanae; choanal slit; palatal fissure; infundibular cleft | Birds have a slit in the roof of the mouth that vets check.
o | Adventitia | tunica adventitia | Wraps the parts of the esophagus that have no serosa.
o | Chief cell | chief cells; peptic cell; zymogenic cell | Makes pepsinogen, and is overshadowed by its acid-making neighbor.
o | Paneth cell | paneth cells | A defense cell deep in the crypts that dogs are said to lack.
o | Brunner's glands | duodenal glands; brunner's gland; duodenal gland | Alkaline glands just past the stomach.
o | Frenulum | lingual frenulum; tongue frenulum; tongue tie | The fold under the tongue where cats hide string.
o | Tongue papillae | filiform papilla; filiform papillae; fungiform papillae; vallate papillae; circumvallate papillae; foliate papillae; lingual papillae | They make a cat's tongue feel like sandpaper.
o | Taste buds | taste bud; taste receptor | Cats lack a working sweet taste, a fact people repeat.
o | Torus linguae | lingual torus; lingual fossa | The hump on a cow's tongue, with a groove where hay awns lodge.
o | Lyssa | lyssa of the tongue | A cartilage-like rod in a dog's tongue, once blamed for rabies.
o | Fusus coli | ampulla coli; ampulla caecalis coli | The pacemaker of a rabbit's colon, which sorts the two kinds of droppings.
o | Midgut | midguts; mesenteron | The middle piece of the embryo's gut, and the main one in insects.
o | Peritrophic membrane | peritrophic matrix | A disposable sleeve that lines an insect's gut.
o | Lamina propria | propria | The loose layer that swells with cells in bowel disease.
o | Omasal canal | reticulo-omasal orifice; reticuloomasal orifice; omasal groove | The narrow passage where vagal indigestion causes a jam.
o | Camelid stomach compartment | C1; compartment one; compartment 1; C2; compartment 2; C3; compartment 3; third compartment; C-1; glandular saccules; first compartment | Camels and llamas have three compartments and not four.
o | Gastric diverticulum | diverticulum ventriculi; pig stomach pouch | A small pointed pouch at the top of a pig's stomach.
o | Coprodeum | | The first chamber of the cloaca, where droppings arrive.
o | Urodeum | | The middle chamber of the cloaca, where urine and eggs arrive.
o | Proctodeum | | The last chamber of the cloaca, just inside the vent.
o | Rumen pillar | ruminal pillars; ruminal pillar; rumen pillars | Thick folds that divide the rumen and squeeze its contents around.
o | Hepatocyte | liver cell; kupffer cell; hepatocytes | The working cell of the liver.
o | Baleen | baleen plates; whalebone | A whale's filter for straining food, made of keratin like a hoof.
o | Rectal gland | rectal glands | In sharks it dumps salt instead of helping with food.
q | Gastric mill | gastric teeth; gastric mill teeth; crab stomach teeth; teeth in the stomach; ossicles of the stomach; lobster stomach teeth | Crabs and lobsters chew with teeth inside the stomach. Ghost crabs even use them to growl.
x | Trachea | lung; larynx; bronchus; windpipe; lungs; diaphragm; epiglottis; nose; voice box; bronchi; air sac | That belongs to the airway or the chest.
x | Kidney | bladder; ureter; urethra; kidneys; urinary bladder; nephron | That belongs to the urinary system.
x | Spleen | heart; thymus; adrenal gland; thyroid; thyroid gland; lymph node; aorta; hepatic portal vein; portal vein | It sits near the gut or shares its blood, but it is not part of the digestive tract.
x | Uterus | ovary; testicle; vagina; oviduct; prostate; testis; penis; vulva | That is reproductive.
`),
  prompt("primate-species", "A primate", "Apes, monkeys, lemurs, lorises, galagos and tarsiers. Common or scientific names of species or groups, living or extinct.", `
h | Chimpanzee | chimp; chimps; pan troglodytes; common chimpanzee; chimpanzees | Our closest relative, together with the bonobo, comes to mind first.
h | Gorilla | gorillas; western gorilla; gorilla gorilla; lowland gorilla; silverback | The biggest living primate is hard to forget.
h | Orangutan | orangutans; orang-utan; pongo; orang utan; orang; orangatang | The red ape of Borneo and Sumatra.
h | Human | human being; homo sapiens; person; people; man; humans; woman; us; me; homo | We are primates too, and many players start there with a smile.
h | Monkey | monkeys; old world monkey; new world monkey; simian; old world monkeys; new world monkeys | A loose word that covers hundreds of species, but it counts.
p | Aye-aye | aye aye; daubentonia; daubentonia madagascariensis; ayeaye; aye-ayes; aye ayes | A lemur with one skeletal finger, so naming it feels like a trump card.
m | Baboon | baboons; papio; savanna baboon; savannah baboon; kinda baboon; papio kindae | Loud, bold and known to every safari visitor.
m | Rhesus macaque | rhesus monkey; macaca mulatta; rhesus; rhesus macaques; rhesus monkeys | The laboratory macaque that gave the Rh blood factor its name.
m | Macaque | macaca; macaques; tonkean macaque; booted macaque; hecks macaque; macaca tonkeana; white-cheeked macaque; arunachal macaque | A broad group that vets link with herpes B.
m | Lemur | lemurs; lemuridae | Madagascar's whole branch of the family, helped along by a cartoon.
m | Ring-tailed lemur | lemur catta; ringtailed lemur; ring tailed lemurs; ring-tailed lemurs; king julien; ringtail lemur | The striped-tailed zoo star and the lemur most people picture.
m | Gibbon | gibbons; hylobates; lesser ape; hylobatidae; lesser apes; muellers gibbon; kloss gibbon; bornean gibbon; hylobatid | The swinging, singing lesser ape.
m | Bonobo | pan paniscus; pygmy chimpanzee; bonobos; pygmy chimp | The peaceful cousin of the chimp, often named right after it.
m | Capuchin | capuchin monkey; cebus; sapajus; organ grinder monkey; capuchins; capuchin monkeys; weeper capuchin; robust capuchin; gracile capuchin; golden-bellied capuchin; blond capuchin; wedge-capped capuchin | The movie monkey, and the old organ grinder's partner.
m | Marmoset | marmosets; callithrix; marmoset monkey; geoffroys marmoset; white-headed marmoset; buffy-tufted marmoset; callithrix geoffroyi | A tiny pet and lab monkey that is prone to bone disease.
m | Spider monkey | ateles; spider monkeys; black spider monkey; red-faced spider monkey; brown spider monkey; white-bellied spider monkey; ateles paniscus; ateles fusciceps; white-fronted spider monkey | A fifth limb of a tail makes it a playground favorite.
m | Howler monkey | alouatta; howler; howlers; howler monkeys; howling monkey; brown howler; brown howler monkey | Its roar carries for miles across the forest.
m | Squirrel monkey | saimiri; squirrel monkeys; common squirrel monkey; saimiri sciureus; black-capped squirrel monkey | Small and yellow-legged, and one of the first monkeys in space.
m | Mandrill | mandrillus sphinx; mandrills; rafiki; mandrillus | The painted face that people know from a lion film.
m | Vervet | vervet monkey; green monkey; african green monkey; chlorocebus; vervets; grivet; vervet monkeys; chlorocebus pygerythrus; sabaeus monkey; malbrouck; tantalus monkey | A common African monkey, and the source of a famous lab cell line.
m | Tamarin | tamarins; saguinus; white-lipped tamarin; red-bellied tamarin; bare-faced tamarin | The mustached, squirrel-sized cousin of the marmoset.
m | Bushbaby | galago; bush baby; bushbabies; galagos; bush babies; galagidae; nagapie; squirrel galago; allens galago; sciurocheirus | A night leaper with huge eyes and a baby-like cry.
m | Ape | apes; great ape; great apes; hominoid; hominid; hominidae | The tailless group, too broad to feel like a full answer.
m | Slow loris | nycticebus; slow lorises; sunda slow loris; bengal slow loris; javan slow loris; nycticebus coucang; bornean slow loris; nycticebus bengalensis; nycticebus javanicus; greater slow loris | An internet star whose bite is venomous.
m | Tarsier | tarsiers; tarsius; tarsiidae; spectral tarsier; horsfields tarsier; western tarsier; pygmy tarsier; tarsius pumilus; siau island tarsier; cephalopachus; bornean tarsier; tarsius spectrum; cephalopachus bancanus | Each of its eyes is about as big as its brain.
z | Mountain gorilla | gorilla beringei beringei; mountain gorillas | One of the few great apes whose numbers have been rising.
z | Cross River gorilla | gorilla gorilla diehli | The rarest gorilla, hidden on the Nigeria and Cameroon border.
z | Siamang | symphalangus syndactylus; siamangs; symphalangus | The largest gibbon inflates a throat balloon to sing.
z | Lar gibbon | white-handed gibbon; hylobates lar; white handed gibbon; lar | The gibbon seen most often in zoos.
z | Hoolock gibbon | hoolock; hoolocks; skywalker hoolock gibbon | One species was named after Luke Skywalker in 2017.
z | Crested gibbon | nomascus; white-cheeked gibbon; black crested gibbon; northern white-cheeked gibbon; yellow-cheeked gibbon; hainan gibbon; buff-cheeked gibbon | Males are black and females gold in this Asian group.
z | Silvery gibbon | javan gibbon; hylobates moloch | A gray gibbon of Java's shrinking forests.
z | Japanese macaque | snow monkey; macaca fuscata; snow monkeys; japanese snow monkey; japanese macaques | The one that soaks in hot springs.
z | Long-tailed macaque | crab-eating macaque; cynomolgus; macaca fascicularis; cynomolgus monkey; cynomolgus macaque; crab eating macaque; cyno; java monkey; long tailed macaque; cynos | Lab people say cyno, and tourists meet it at temples.
z | Barbary macaque | barbary ape; macaca sylvanus; gibraltar monkey; rock ape; gibraltar ape; barbary macaques | The tailless monkey of Gibraltar is often called an ape by mistake.
z | Pig-tailed macaque | macaca nemestrina; pigtail macaque; southern pig-tailed macaque; pigtailed macaque; northern pig-tailed macaque; pig-tailed monkey | Trained in Southeast Asia to pick coconuts.
z | Crested macaque | celebes crested macaque; black ape; macaca nigra; sulawesi crested macaque; black crested macaque; celebes ape; celebes macaque | One of them pressed the shutter for the famous monkey selfie.
z | Lion-tailed macaque | macaca silenus; wanderoo; lion tailed macaque; lion-tailed macaques | A silver mane makes this Indian macaque stand out.
z | Stump-tailed macaque | macaca arctoides; bear macaque; stumptail macaque; stump tailed macaque | A red-faced, nearly tailless macaque that goes bald with age.
z | Bonnet macaque | macaca radiata; bonnet monkey | South Indian towns know its center-parted hair.
z | Tibetan macaque | macaca thibetana | The heavy, shaggy macaque of Chinese mountain temples.
z | Moor macaque | macaca maura | One of several macaques found only on Sulawesi.
z | Hamadryas baboon | papio hamadryas; sacred baboon; hamadryas; hamadryas baboons | Sacred to the ancient Egyptians.
z | Olive baboon | papio anubis; anubis baboon; olive baboons | The most widespread baboon, and a common research animal.
z | Chacma baboon | papio ursinus; cape baboon; chacma; chacma baboons | Cape Town's bold kitchen raider.
z | Yellow baboon | papio cynocephalus | A slim East African baboon studied for decades at Amboseli.
z | Gelada | theropithecus; theropithecus gelada; bleeding heart monkey; gelada baboon; geladas; gelada monkey; bleeding-heart baboon | An Ethiopian grass eater with a red patch on its chest.
z | Drill | mandrillus leucophaeus; drill monkey; drills | The black-faced, forgotten twin of the mandrill.
z | Mangabey | sooty mangabey; collared mangabey; cercocebus; red-capped mangabey; mangabeys; cercocebus atys; cherry-crowned mangabey; tana river mangabey; white-naped mangabey; golden-bellied mangabey | HIV-2 came to people from the sooty mangabey.
z | Crested mangabey | lophocebus; gray-cheeked mangabey; grey-cheeked mangabey; black crested mangabey; lophocebus albigena | A tree-dwelling mangabey that is closer to baboons.
z | Guenon | cercopithecus; guenons; crested mona monkey; wolfs mona monkey; dents mona monkey; sclaters guenon; white-throated guenon; red-eared guenon; red-eared monkey | An African group with some of the best faces in the monkey world.
z | Blue monkey | cercopithecus mitis; samango monkey; sykes monkey; diademed monkey; sykes' monkey; samango; blue monkeys; silver monkey | More gray than blue, and common in East African forests.
z | De Brazza's monkey | cercopithecus neglectus; de brazzas monkey; debrazzas monkey; de brazza monkey; debrazza monkey; de brazza | A white beard and orange brow make it look like a professor.
z | Diana monkey | cercopithecus diana; roloway monkey; diana monkeys | Its white brow is shaped like the moon goddess's bow.
z | Mona monkey | cercopithecus mona; mona guenon; lowes mona monkey | An African monkey that also lives on the Caribbean island of Grenada.
z | L'Hoest's monkey | allochrocebus lhoesti; cercopithecus lhoesti; mountain monkey; allochrocebus | A white-bibbed ground walker of Uganda and Rwanda.
z | Patas monkey | erythrocebus patas; patas; erythrocebus; hussar monkey; military monkey; patas monkeys; red monkey | The fastest monkey on the ground.
z | Talapoin | miopithecus; talapoin monkey; talapoins; gabon talapoin; angolan talapoin | The smallest Old World monkey.
z | Allen's swamp monkey | allenopithecus; swamp monkey; allenopithecus nigroviridis; allens swamp monkey | A web-toed monkey that wades and swims.
z | Colobus | colobus monkey; black-and-white colobus; guereza; colobus guereza; mantled guereza; angola colobus; black and white colobus; king colobus; colobus monkeys; colobuses | A caped leaf eater that has no thumbs.
z | Proboscis monkey | nasalis larvatus; long-nosed monkey; nasalis; proboscis; proboscis monkeys; long nosed monkey; bekantan | The nose that made a thousand memes.
z | Langur | gray langur; hanuman langur; semnopithecus; grey langur; sacred langur; langurs; hanuman monkey; semnopithecus entellus; gray langurs; nilgiri langur; leaf monkey; tufted gray langur | The long-tailed temple monkey of India.
z | Lutung | trachypithecus; silvered leaf monkey; javan lutung; phayres leaf monkey; silvery lutung; cat ba langur; lutungs; silver leaf monkey; capped langur; delacours langur; popa langur | Many of these leaf monkeys are born bright orange.
z | Surili | presbytis; presbytis monkey; banded leaf monkey; banded surili; maroon leaf monkey; raffles banded langur; mitred leaf monkey; javan surili; surilis; sumatran surili | A slim leaf monkey of the Malay forests.
z | Douc langur | douc; red-shanked douc; pygathrix; doucs; red-shanked douc langur; gray-shanked douc; pygathrix nemaeus; black-shanked douc; red shanked douc | Dressed in red knee socks and white sleeves.
z | Snub-nosed monkey | golden snub-nosed monkey; rhinopithecus; snub nosed monkey; golden snub nosed monkey; yunnan snub-nosed monkey; myanmar snub-nosed monkey; tonkin snub-nosed monkey; rhinopithecus roxellana; black snub-nosed monkey | A blue-faced monkey that lives in Chinese snow.
z | Golden lion tamarin | leontopithecus rosalia; golden marmoset; lion tamarin; leontopithecus; golden lion tamarins | Zoo breeding brought this orange fluff ball back to Brazil's forest.
z | Cotton-top tamarin | saguinus oedipus; cottontop; cotton top tamarin; cotton-headed tamarin; cottontop tamarin; cotton top tamarins; cotton-top tamarins | A punk-haired species prone to colitis and colon cancer.
z | Emperor tamarin | saguinus imperator; emperor tamarins; bearded emperor tamarin | Named for a mustache like a German emperor's.
z | Pied tamarin | saguinus bicolor | A bald-faced tamarin that lives around the city of Manaus.
z | Common marmoset | callithrix jacchus; white-tufted-ear marmoset; white-tufted marmoset; cotton-eared marmoset; common marmosets | The marmoset that nearly every lab and pet keeper means.
z | Pygmy marmoset | cebuella; cebuella pygmaea; finger monkey; pocket monkey; pygmy marmosets; finger monkeys; callithrix pygmaea | The world's smallest monkey could sit on your finger.
z | Silvery marmoset | mico; mico argentatus; black-tailed marmoset; santarem marmoset; roosmalens dwarf marmoset; amazonian marmoset | A pale Amazon marmoset that few people can name.
z | Goeldi's monkey | callimico; goeldis marmoset; callimico goeldii; goeldi's marmoset; goeldi monkey | An all-black oddball that has one baby and not twins.
z | Night monkey | owl monkey; aotus; douroucouli; owl monkeys; night monkeys; aotidae; azaras night monkey | The only truly nocturnal monkey, used in malaria research.
z | Titi monkey | titi; callicebus; plecturocebus; titis; coppery titi; cheracebus; titi monkeys; red titi; dusky titi; callicebinae | Couples sit with their tails twined together.
z | Saki | saki monkey; white-faced saki; pithecia; pithecia pithecia; guianan saki; sakis; white faced saki; saki monkeys; monk saki; golden-faced saki; pale-headed saki | The male's pale face sits in a black hood like a mask.
z | Bearded saki | chiropotes; black bearded saki; white-nosed saki; cuxiu; bearded sakis; brown-backed bearded saki | A seed cracker with a bushy beard and a puffy hairdo.
z | Uakari | bald uakari; cacajao; red uakari; uacari; cacajao calvus; ouakari; uakaris; white uakari; black-headed uakari; black uakari | Its bright red bald head is said to be a sign of health.
z | Woolly monkey | lagothrix; humboldts woolly monkey; wooly monkey; common woolly monkey; yellow-tailed woolly monkey; woolly monkeys; brown woolly monkey | Vets know this thick-furred Amazon monkey for high blood pressure in captivity.
z | Muriqui | brachyteles; woolly spider monkey; northern muriqui; southern muriqui; muriquis | The largest monkey of the Americas, and a very gentle one.
z | Geoffroy's spider monkey | black-handed spider monkey; ateles geoffroyi; central american spider monkey; mexican spider monkey | The spider monkey that visitors to Costa Rica see.
z | Mantled howler | golden-mantled howler; alouatta palliata; mantled howler monkey | The Central American howler, which is very sensitive to yellow fever.
z | Tufted capuchin | brown capuchin; sapajus apella; black-capped capuchin; bearded capuchin; cebus apella; black-striped capuchin | Some wild ones crack nuts with stone tools.
z | Ruffed lemur | black-and-white ruffed lemur; red ruffed lemur; varecia; varecia variegata; varecia rubra; black and white ruffed lemur; ruffed lemurs | The biggest pollinator in the world, thanks to its sticky snout.
z | Brown lemur | common brown lemur; eulemur; red-fronted lemur; eulemur fulvus; eulemur rufifrons; white-headed lemur; true lemur; collared brown lemur; sanford's brown lemur; brown lemurs; collared lemur | The everyday lemur group that sits behind its ring-tailed star.
z | Blue-eyed black lemur | eulemur flavifrons; sclaters lemur; sclater's lemur; blue eyed black lemur | One of the few primates besides us with blue eyes.
z | Sifaka | propithecus; coquerels sifaka; verreauxs sifaka; silky sifaka; diademed sifaka; sifakas; dancing lemur; propithecus coquereli; golden-crowned sifaka; propithecus verreauxi; zoboomafoo; coquerel's sifaka; verreaux's sifaka | Bounces sideways across open ground as if dancing.
z | Indri | indri indri; babakoto; indris; indriidae | The largest living lemur sings like a whale.
z | Mouse lemur | microcebus; gray mouse lemur; madame berthes mouse lemur; microcebus murinus; mouse lemurs; grey mouse lemur; pygmy mouse lemur; brown mouse lemur; microcebus berthae; goodmans mouse lemur; margot marshs mouse lemur | The group that holds the smallest primate alive.
z | Bamboo lemur | gentle lemur; hapalemur; greater bamboo lemur; golden bamboo lemur; prolemur simus; prolemur; lac alaotra bamboo lemur; bamboo lemurs; eastern lesser bamboo lemur; hapalemur aureus; lesser bamboo lemur; alaotran gentle lemur; broad-nosed gentle lemur | The golden species eats enough cyanide each day to kill most animals.
z | Lorisid | lorisidae | The family name for lorises and pottos, which only zoo people use.
z | Eastern lowland gorilla | grauers gorilla; eastern gorilla; gorilla beringei; gorilla beringei graueri | The largest gorilla of all, from the forests of eastern Congo.
z | Agile gibbon | hylobates agilis; black-handed gibbon | A quick Sumatran gibbon that zoos sometimes hold.
z | Pileated gibbon | hylobates pileatus; capped gibbon | Females wear a black cap and vest.
z | Toque macaque | macaca sinica | A small Sri Lankan macaque with a swirl of hair like a hat.
z | Assam macaque | macaca assamensis | A Himalayan foothill macaque that few travelers can name.
z | Formosan rock macaque | macaca cyclopis; formosan macaque; taiwanese macaque | Taiwan's only native monkey, often met on hiking trails.
z | Guinea baboon | papio papio; western baboon | The smallest baboon, from the far west of Africa.
z | Golden monkey | cercopithecus kandti; golden guenon | Shares its volcano home with mountain gorillas.
z | Campbell's monkey | cercopithecus campbelli; campbells mona monkey; campbells guenon | Combines alarm calls in a way that interests language researchers.
z | Sun-tailed monkey | allochrocebus solatus; cercopithecus solatus | A Gabon monkey with an orange tail tip, described only in the 1980s.
z | Preuss's monkey | allochrocebus preussi; cercopithecus preussi; preuss's guenon | A dark mountain monkey of Cameroon and Bioko Island.
z | Saddleback tamarin | saddle-back tamarin; leontocebus; brown-mantled tamarin; saguinus fuscicollis; andean saddle-back tamarin | Often travels with other tamarins in mixed troops.
z | Red-handed tamarin | golden-handed tamarin; midas tamarin; saguinus midas | Looks as if it dipped its hands in gold paint.
z | Geoffroy's tamarin | saguinus geoffroyi; panamanian tamarin; rufous-naped tamarin | Panama's only tamarin, with a rusty patch on its neck.
z | Mustached tamarin | moustached tamarin; saguinus mystax | Wears a white mustache smaller than its emperor cousin's.
z | Black-tufted marmoset | callithrix penicillata; black-pencilled marmoset; black tufted-ear marmoset | A Brazilian pet-trade marmoset with dark ear tufts.
z | Black howler | alouatta caraya; black howler monkey; guatemalan black howler; alouatta pigra; yucatan black howler; black-and-gold howler | Only the males of the South American species are black.
z | Red howler | red howler monkey; venezuelan red howler; alouatta seniculus; colombian red howler | A rust-colored voice of the Amazon at dawn.
z | White-faced capuchin | white-headed capuchin; white-throated capuchin; cebus capucinus; cebus imitator; panamanian white-faced capuchin | The clever thief of Costa Rican picnic tables.
z | Red-bellied lemur | eulemur rubriventer | Fathers often carry the infants in this small-family lemur.
z | Mongoose lemur | eulemur mongoz | A sweet-toothed lemur that drinks nectar and lives in small families.
z | Crowned lemur | eulemur coronatus | Named for an orange crown-shaped patch on its head.
z | Black lemur | eulemur macaco; eulemur macaco macaco | Bites millipedes and rubs the juice on its fur, perhaps against insects.
z | Golden-headed lion tamarin | leontopithecus chrysomelas; golden headed lion tamarin | A black tamarin with a blazing mane, from Bahia in Brazil.
z | Black lion tamarin | leontopithecus chrysopygus; golden-rumped lion tamarin | Thought extinct until it was found again in 1970.
z | Slender loris | loris tardigradus; loris; red slender loris; gray slender loris; loris lydekkerianus; slender lorises; lorises | A banana on stilts from India and Sri Lanka.
z | Prosimian | prosimians; strepsirrhine | An older group name for lemurs, lorises and tarsiers.
z | Bornean orangutan | pongo pygmaeus; bornean orangutans | The more common red ape, whose big males grow wide cheek pads.
z | Sumatran orangutan | pongo abelii; sumatran orangutans | Rarer than its Bornean cousin and seldom seen on the ground.
z | Western lowland gorilla | gorilla gorilla gorilla; western lowland gorillas | The kind of gorilla in nearly every zoo.
o | Pygmy slow loris | xanthonycticebus; nycticebus pygmaeus; pygmy loris | A small loris from Vietnam and its neighbors that is sold illegally as a pet.
o | Potto | perodicticus; perodicticus potto; west african potto; pottos; bosmans potto; central african potto; softly-softly; perodicticinae | Has a spiny neck shield and an extremely slow walk.
o | Angwantibo | arctocebus; golden angwantibo; golden potto; calabar angwantibo; angwantibos; arctocebus calabarensis | A golden, almost tailless potto cousin that few people can spell.
o | Dwarf lemur | fat-tailed dwarf lemur; cheirogaleus; cheirogaleus medius; greater dwarf lemur; dwarf lemurs; cheirogaleidae | Hibernates for months on fat stored in its tail.
o | Fork-marked lemur | phaner; fork-crowned lemur; masoala fork-marked lemur; phaner furcifer; pale fork-marked lemur | Wears a Y-shaped stripe on its head and lives on tree gum.
o | Sportive lemur | lepilemur; weasel lemur; lepilemurs; red-tailed sportive lemur; sahamalaza sportive lemur; lepilemuridae; northern sportive lemur; white-footed sportive lemur; sportive lemurs | Stands like a boxer when it is upset.
o | Woolly lemur | avahi; eastern woolly lemur; avahis; cleeses woolly lemur; western woolly lemur; bemaraha woolly lemur; avahi laniger; avahi cleesei | One species is named after the comedian John Cleese.
o | Greater galago | thick-tailed bushbaby; otolemur; otolemur crassicaudatus; thick-tailed galago; brown greater galago; greater bushbaby; garnetts greater galago; thick tailed bushbaby; northern greater galago; otolemur garnettii; thick-tailed greater galago; small-eared galago; silvery greater galago | The cat-sized bushbaby that wails at night.
o | Needle-clawed bushbaby | euoticus; southern needle-clawed bushbaby; elegant needle-clawed galago; needle-clawed galago | Hooks into bark with pointed nails to drink sap.
o | Philippine tarsier | carlito syrichta; carlito | Calls in ultrasound that people cannot hear.
o | Kipunji | rungwecebus kipunji; rungwecebus; highland mangabey | An African monkey unknown to science until the early 2000s.
o | Lesula | cercopithecus lomamiensis | Stared soulfully out of news pages when it was described in 2012.
o | Red-tailed monkey | red-tailed guenon; schmidts guenon; cercopithecus ascanius | A long copper tail and a white nose mark this common African climber.
o | Red colobus | piliocolobus; western red colobus; ugandan red colobus; tana river red colobus; miss waldrons red colobus; piliocolobus badius; udzungwa red colobus; red colobuses; red colobus monkey | A favorite prey of hunting chimpanzees.
o | Olive colobus | procolobus; procolobus verus; van benedens colobus | The mother carries her baby in her mouth.
o | Purple-faced langur | semnopithecus vetulus; purple-faced leaf monkey; trachypithecus vetulus; bear monkey | A Sri Lankan leaf monkey with a loud morning bark.
o | Pig-tailed langur | simakobu; simias concolor; simias; pig tailed langur; pig-tailed snub-nosed monkey | A stubby-tailed monkey from the Mentawai Islands.
o | Dryas monkey | cercopithecus dryas; chlorocebus dryas; salonga monkey | One of Africa's least-known monkeys.
o | Early hominin | sahelanthropus; early human ancestor | The first upright walkers left more teeth than whole skeletons.
o | Neanderthal | homo neanderthalensis; neandertal; neanderthals; neanderthal man | An extinct human whose genes live on in many of us.
o | Gigantopithecus | gigantopithecus blacki; giant ape | The largest ape ever, known only from jaws and teeth.
o | Giant lemur | archaeolemur; subfossil lemur; pachylemur; hadropithecus; babakotia; giant lemurs | Madagascar once held lemurs far bigger than any alive now.
o | Extinct Caribbean monkey | jamaican monkey; xenothrix mcgregori; antillothrix; hispaniola monkey; caribbean monkey; paralouatta; xenothrix | Jamaica, Cuba and Hispaniola once had monkeys of their own.
o | Prehistoric primate | adapis; notharctus; purgatorius; archicebus; ekembo; pierolapithecus; omomys; smilodectes; teilhardina; danuvius; eosimias; ramapithecus; dinopithecus; victoriapithecus | Fossil names for people who love museums.
o | Giant mouse lemur | mirza; coquerels giant mouse lemur; mirza coquereli; northern giant mouse lemur; mirza zaza | Has remarkably large testicles for its size, a sign of a promiscuous mating system.
o | Hairy-eared dwarf lemur | allocebus; allocebus trichotis; hairy-eared mouse lemur | Lost to science until it was found again in 1989.
o | Lesser bushbaby | senegal bushbaby; galago senegalensis; mohol bushbaby; galago moholi; south african galago; northern lesser galago; lesser galago; senegal galago | The small galago that is sometimes kept as a pet.
o | Dwarf galago | galagoides; demidoffs galago; prince demidoffs bushbaby; rondo dwarf galago; demidoffs dwarf galago; thomass dwarf galago | Told apart from its relatives mostly by voice.
o | Owl-faced monkey | cercopithecus hamlyni; hamlyns monkey; owl faced monkey; owl-faced guenon | A white stripe runs straight down its long nose.
o | Mustached monkey | moustached monkey; moustached guenon; cercopithecus cephus; mustached guenon | A blue-faced Central African guenon with a white lip bar.
o | Putty-nosed monkey | cercopithecus nictitans; greater spot-nosed monkey; spot-nosed monkey | Looks as if someone stuck a white blob on its nose.
o | Lesser spot-nosed monkey | cercopithecus petaurista; lesser white-nosed monkey; lesser spot nosed guenon | A West African guenon with a small white heart for a nose.
o | Bale monkey | chlorocebus djamdjamensis; bale mountains vervet | An Ethiopian mountain monkey that lives mostly on bamboo.
o | Homo erectus | java man; peking man; upright man | The first human relative known to spread far beyond Africa.
o | Homo floresiensis | the hobbit; hobbit; flores man | A three-foot-tall island human nicknamed the hobbit.
o | Extinct human species | archaic human | Our genus once had many branches, and only one is left.
o | Tapanuli orangutan | pongo tapanuliensis; tapanuli | Named as a species in 2017, from one small forest in Sumatra.
o | Francois' langur | francois langur; francois leaf monkey; trachypithecus francoisi | A black leaf monkey whose babies are bright orange.
o | Dusky leaf monkey | spectacled langur; spectacled leaf monkey; trachypithecus obscurus | White rings around its eyes look like glasses.
o | Golden langur | gees golden langur; trachypithecus geei | A cream-gold monkey found only near the border of India and Bhutan.
o | Australopithecus | lucy; australopithecus afarensis; australopithecine; australopithecus africanus; taung child; australopith | Lucy, its star fossil, walked upright more than three million years ago.
o | Paranthropus | paranthropus boisei; paranthropus robustus; nutcracker man | A side branch with huge chewing teeth.
o | Ardipithecus | ardi; ardipithecus ramidus | An Ethiopian fossil older than Lucy, with a grasping big toe.
o | Proconsul | proconsul africanus | An early African ape named after a performing chimp called Consul.
o | Plesiadapis | | A squirrel-like fossil from near the root of the primate tree.
o | Darwinius | ida; darwinius masillae | Ida, a beautifully kept German fossil, was oversold as a missing link.
o | Aegyptopithecus | aegyptopithecus zeuxis | An early monkey-like fossil from Egypt's Fayum desert.
o | Dryopithecus | | An extinct European ape first described in France in 1856.
o | Sivapithecus | | An Asian fossil ape whose face looks like an orangutan's.
o | Oreopithecus | oreopithecus bambolii | An extinct ape of ancient Italian islands, nicknamed the cookie monster.
o | Homo habilis | habilis; handy man | Its nickname is handy man, for the stone tools found nearby.
o | Homo naledi | naledi | Found deep in a South African cave by slim climbers in 2013.
o | Denisovan | denisovans; homo longi; dragon man | Known first from the DNA in a finger bone in a Siberian cave.
o | Homo heidelbergensis | heidelberg man; heidelbergensis | Named after a jaw dug up near Heidelberg in 1907.
o | Archaeoindris | archaeoindris fontoynontii | A lost lemur of Madagascar about as big as a gorilla.
o | Megaladapis | koala lemur; koala lemurs | An extinct lemur with a long face and a koala-like build.
o | Palaeopropithecus | sloth lemur; sloth lemurs | An extinct lemur that hung from branches like a sloth.
q | Zanzibar red colobus | piliocolobus kirkii; kirks red colobus; kirk's red colobus; zanzibar colobus; procolobus kirkii; zanzibar monkey | This monkey eats charcoal along with its leafy diet. Charcoal is also what vets give to bind a swallowed poison.
x | Raccoon | coati; kinkajou; ringtail; red panda; ring-tailed cat; olingo | That is a carnivoran, however handy its paws look.
x | Sloth | anteater; koala; sugar glider; possum; opossum; tree kangaroo; cuscus; two-toed sloth; three-toed sloth | It lives in trees but it is not a primate.
x | Colugo | flying lemur; treeshrew; tree shrew; tupaia; squirrel; bat; flying fox; sunda flying lemur; pen-tailed treeshrew; tree shrews; tupaiidae | Close to primates on the family tree, or named after them, but not one.
`),
];
