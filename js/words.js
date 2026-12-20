// Top 1000 tschechische Wörter (Rang = Zeilennummer).
// Quelle: vocabvoyage.com (Tschechisch + Englisch + Wortart), deutsche Übersetzung ergänzt.
// Format: tschechisch|englisch|deutsch|wortart (v=Verb, n=Nomen, a=Adjektiv, d=Adverb)
const WORDS_RAW = `být|to be|sein|v
jak|how|wie|d
jen|only|nur|d
tu|here|hier|d
jít|to go|gehen|v
tady|here|hier|d
moci|to be able|können|v
chtít|to want|wollen|v
tam|there|dort|d
myslet|to think|denken|v
nebýt|to not be|nicht sein|v
možná|maybe|vielleicht|d
nikdy|never|nie|d
nechat|to let|lassen|v
mluvit|to speak|sprechen|v
dělat|to do|machen, tun|v
najít|to find|finden|v
dobrý|good|gut|a
dostat|to get|bekommen|v
říct|to say|sagen|v
pak|then|dann|d
sem|here|hierher|d
vypadat|to look|aussehen|v
pravda|truth|Wahrheit|n
den|day|Tag|n
život|life|Leben|n
opravdu|really|wirklich|d
asi|probably|wahrscheinlich|d
vzít|to take|nehmen|v
místo|place|Ort, Platz|n
začít|to start|anfangen|v
stát|to stand|stehen|v
trochu|a little|ein bisschen|d
takový|such|solch, so ein|a
žena|woman|Frau|n
slyšet|to hear|hören|v
velký|big|groß|a
další|another|weiterer, nächster|a
vrátit|to return|zurückgeben, zurückkehren|v
pomoci|to help|helfen|v
jenom|only|nur|d
kdy|when|wann|d
zabít|to kill|töten|v
zůstat|to stay|bleiben|v
znát|to know|kennen|v
věřit|to believe|glauben|v
jiný|other|anderer|a
vidět|to see|sehen|v
dnes|today|heute|d
cesta|way|Weg, Reise|n
peníze|money|Geld|n
auto|car|Auto|n
velmi|very|sehr|d
milovat|to love|lieben|v
takhle|like this|so, auf diese Weise|d
hned|immediately|sofort|d
hodina|hour|Stunde|n
zavolat|to call|anrufen|v
rok|year|Jahr|n
otec|father|Vater|n
zpátky|back|zurück|d
chlap|guy|Kerl|n
čekat|to wait|warten|v
matka|mother|Mutter|n
práce|work|Arbeit|n
muset|to have to|müssen|v
pracovat|to work|arbeiten|v
poslouchat|to listen|zuhören|v
vědět|to know|wissen|v
žít|to live|leben|v
nemít|to not have|nicht haben|v
nejlepší|best|bester|a
poslední|last|letzter|a
mrtvý|dead|tot|a
kam|where|wohin|d
uvidět|to see|sehen, erblicken|v
rodina|family|Familie|n
doba|period|Zeit, Zeitraum|n
holka|girl|Mädchen|n
nový|new|neu|a
vždycky|always|immer|d
hlava|head|Kopf|n
znamenat|to mean|bedeuten|v
omlouvat|to apologize|sich entschuldigen|v
zase|again|wieder|d
kluk|boy|Junge|n
hrát|to play|spielen|v
doktor|doctor|Arzt|n
dát|to give|geben|v
jediný|only|einzig|a
noc|night|Nacht|n
přítel|friend|Freund|n
jednou|once|einmal|d
odejít|to leave|weggehen|v
hledat|to search|suchen|v
držet|to hold|halten|v
poslat|to send|schicken|v
fajn|fine|okay, gut|a
spolu|together|zusammen|d
lepší|better|besser|a
fakt|fact|Tatsache|n
doufat|to hope|hoffen|v
město|city|Stadt|n
ráno|morning|Morgen|n
syn|son|Sohn|n
zemřít|to die|sterben|v
říkat|to say|sagen|v
nějaký|some|irgendein|a
promluvit|to speak|sprechen, reden|v
skvělý|great|toll, großartig|a
zjistit|to find out|herausfinden|v
zlato|gold|Gold; Schatz (Kosewort)|n
ukázat|to show|zeigen|v
minuta|minute|Minute|n
chápat|to understand|verstehen, begreifen|v
chodit|to walk|gehen, laufen|v
nemuset|to not have to|nicht müssen|v
škola|school|Schule|n
znovu|again|wieder, erneut|d
měsíc|month|Monat; Mond|n
snad|perhaps|hoffentlich, vielleicht|d
případ|case|Fall|n
svět|world|Welt|n
lidé|people|Leute, Menschen|n
týden|week|Woche|n
vlastní|own|eigen|a
starý|old|alt|a
zkusit|to try|versuchen|v
zastavit|to stop|anhalten|v
konec|end|Ende|n
brát|to take|nehmen|v
ven|out|hinaus, raus|d
zbraň|weapon|Waffe|n
zrovna|just|gerade|d
potom|then|dann, danach|d
láska|love|Liebe|n
celý|whole|ganz|a
pokoj|room|Zimmer|n
slovo|word|Wort|n
malý|small|klein|a
zítra|tomorrow|morgen|d
dál|further|weiter|d
otázka|question|Frage|n
rozumět|to understand|verstehen|v
bratr|brother|Bruder|n
snažit|to try|sich bemühen|v
chlapec|boy|Junge|n
změnit|to change|ändern|v
skončit|to finish|enden, beenden|v
strana|side|Seite|n
tělo|body|Körper|n
cítit|to feel|fühlen|v
jmenovat|to name|nennen, heißen|v
sestra|sister|Schwester|n
přestat|to stop|aufhören|v
zpráva|news|Nachricht|n
voda|water|Wasser|n
volat|to call|rufen, anrufen|v
špatný|bad|schlecht|a
zachránit|to save|retten|v
slečna|miss|Fräulein|n
číslo|number|Nummer, Zahl|n
dcera|daughter|Tochter|n
doma|at home|zu Hause|d
dávat|to give|geben|v
ztratit|to lose|verlieren|v
způsob|way|Art, Weise|n
otevřít|to open|öffnen|v
hra|game|Spiel|n
pamatovat|to remember|sich erinnern|v
domov|home|Zuhause, Heimat|n
tolik|so much|so viel|d
tedy|then|also|d
sledovat|to watch|beobachten, anschauen|v
zvládnout|to manage|schaffen, bewältigen|v
dveře|door|Tür|n
nápad|idea|Idee|n
jídlo|food|Essen|n
chyba|mistake|Fehler|n
zapomenout|to forget|vergessen|v
bůh|god|Gott|n
koupit|to buy|kaufen|v
jistý|certain|sicher, gewiss|a
důvod|reason|Grund|n
znít|to sound|klingen|v
kapitán|captain|Kapitän|n
srdce|heart|Herz|n
spousta|a lot|eine Menge|n
země|country|Land; Erde|n
kámo|buddy|Kumpel|n
spát|to sleep|schlafen|v
šéf|boss|Chef|n
stačit|to be enough|reichen, genügen|v
přímo|directly|direkt|d
přinést|to bring|bringen|v
přijít|to come|kommen|v
umět|to know how|können (Fähigkeit)|v
nějak|somehow|irgendwie|d
pokračovat|to continue|fortfahren, weitermachen|v
počekat|to wait|warten|v
zeptat|to ask|fragen|v
vždy|always|immer|d
získat|to gain|gewinnen, erlangen|v
včera|yesterday|gestern|d
přemýšlet|to think|nachdenken|v
rozhodnout|to decide|entscheiden|v
krev|blood|Blut|n
vyhrát|to win|gewinnen|v
stejný|same|gleich|a
skoro|almost|fast|d
sedět|to sit|sitzen|v
jinak|otherwise|sonst, anders|d
později|later|später|d
zpět|back|zurück|d
dojít|to arrive|hingehen, ankommen|v
poznat|to recognize|erkennen, kennenlernen|v
zničit|to destroy|zerstören|v
umřít|to die|sterben|v
venku|outside|draußen|d
zmizet|to disappear|verschwinden|v
docela|quite|ziemlich|d
nejít|to not go|nicht gehen|v
manžel|husband|Ehemann|n
pozdě|late|spät|d
předtím|before|vorher|d
napsat|to write|schreiben|v
brzy|soon|bald|d
pěkný|nice|schön, hübsch|a
psát|to write|schreiben|v
dovolit|to allow|erlauben|v
dovnitř|inside|hinein|d
dívka|girl|Mädchen|n
strach|fear|Angst|n
jasný|clear|klar|a
zde|here|hier|d
naučit|to teach|beibringen; lernen|v
zajímat|to interest|interessieren|v
hezký|nice|hübsch, schön|a
dáma|lady|Dame|n
přijet|to arrive|ankommen (mit Fahrzeug)|v
zaplatit|to pay|bezahlen|v
krásný|beautiful|schön|a
někde|somewhere|irgendwo|d
aspoň|at least|wenigstens|d
dokonce|even|sogar|d
dřív|earlier|früher|d
super|great|super|a
kamarád|friend|Freund, Kumpel|n
chvilka|moment|Weilchen, Moment|n
bojovat|to fight|kämpfen|v
nevěřit|to not believe|nicht glauben|v
radši|rather|lieber|d
lhát|to lie|lügen|v
projít|to pass|durchgehen|v
nechápat|to not understand|nicht verstehen|v
vybrat|to choose|auswählen|v
opustit|to leave|verlassen|v
tým|team|Team|n
pustit|to let go|loslassen|v
chybět|to be missing|fehlen|v
policie|police|Polizei|n
nesmět|to be forbidden|nicht dürfen|v
fungovat|to function|funktionieren|v
plán|plan|Plan|n
potkat|to meet|treffen, begegnen|v
pes|dog|Hund|n
připravený|prepared|bereit, vorbereitet|a
daleko|far|weit|d
chytit|to catch|fangen|v
smrt|death|Tod|n
hodit|to throw|werfen|v
úžasný|amazing|erstaunlich, wunderbar|a
král|king|König|n
trvat|to last|dauern|v
chovat|to raise|halten (Tiere); sich verhalten|v
bavit|to entertain|unterhalten, Spaß machen|v
příběh|story|Geschichte|n
sranda|fun|Spaß|n
kniha|book|Buch|n
připravit|to prepare|vorbereiten|v
patřit|to belong|gehören|v
nyní|now|jetzt|d
přivést|to bring|herbringen|v
mnohem|much|viel (+ Komparativ)|d
nevadit|to not mind|nichts ausmachen|v
zvláštní|special|seltsam; besonders|a
plný|full|voll|a
povědět|to tell|erzählen, sagen|v
důkaz|evidence|Beweis|n
sehnat|to obtain|besorgen|v
smysl|sense|Sinn|n
sen|dream|Traum|n
představit|to introduce|vorstellen|v
divný|strange|komisch, seltsam|a
vězení|prison|Gefängnis|n
dítě|child|Kind|n
vysvětlit|to explain|erklären|v
zavřít|to close|schließen|v
existovat|to exist|existieren|v
cena|price|Preis|n
koukat|to look|gucken, schauen|v
dlouhý|long|lang|a
vrah|murderer|Mörder|n
bydlet|to live|wohnen|v
číst|to read|lesen|v
pochopit|to understand|verstehen, begreifen|v
agent|agent|Agent|n
požádat|to ask|bitten|v
sex|sex|Sex|n
objevit|to discover|entdecken|v
hlavní|main|Haupt-|a
čas|time|Zeit|n
nahoru|up|nach oben|d
souhlasit|to agree|zustimmen|v
část|part|Teil|n
síla|strength|Kraft, Stärke|n
použít|to use|benutzen|v
uvěřit|to believe|glauben|v
omluvit|to excuse|entschuldigen|v
pouze|only|nur, lediglich|d
používat|to use|benutzen, verwenden|v
obchod|shop|Geschäft, Laden|n
mladý|young|jung|a
možnost|possibility|Möglichkeit|n
vést|to lead|führen|v
informace|information|Information|n
neříkat|to not say|nicht sagen|v
zlý|evil|böse|a
postavit|to build|bauen; hinstellen|v
pomáhat|to help|helfen|v
minulý|last|vergangen, letzter|a
uvnitř|inside|drinnen|d
nakonec|finally|schließlich|d
silný|strong|stark|a
špatně|badly|schlecht|d
lid|people|Volk|n
učit|to teach|lehren; (sich) lernen|v
správný|correct|richtig|a
klíč|key|Schlüssel|n
naprosto|absolutely|absolut, völlig|d
napadnout|to occur|einfallen; angreifen|v
řídit|to drive|fahren, lenken|v
skutečný|real|echt, wirklich|a
půl|half|halb|n
zbytek|rest|Rest|n
společný|common|gemeinsam|a
hlas|voice|Stimme|n
odtud|from here|von hier|d
detektiv|detective|Detektiv|n
film|film|Film|n
těžký|heavy|schwer|a
povídat|to tell|erzählen, plaudern|v
raději|rather|lieber|d
nosit|to wear|tragen|v
osoba|person|Person|n
dole|down|unten|d
vyhodit|to throw out|wegwerfen, rauswerfen|v
skupina|group|Gruppe|n
nejspíš|most likely|höchstwahrscheinlich|d
seznam|list|Liste|n
vyjít|to go out|hinausgehen; klappen|v
stopa|trace|Spur|n
všude|everywhere|überall|d
začátek|beginning|Anfang|n
mrzet|to regret|leidtun|v
největší|biggest|größter|a
provést|to carry out|durchführen|v
říci|to say|sagen|v
ukrást|to steal|stehlen|v
blázen|fool|Verrückter, Narr|n
alespoň|at least|wenigstens|d
máma|mom|Mama|n
velice|very|sehr|d
zbavit|to rid|befreien, loswerden|v
sednout|to sit|sich setzen|v
soud|court|Gericht|n
vzpomínat|to remember|sich erinnern|v
bezpečí|safety|Sicherheit|n
cíl|goal|Ziel|n
letadlo|airplane|Flugzeug|n
navíc|besides|außerdem|d
odjet|to leave|wegfahren|v
svatba|wedding|Hochzeit|n
chystat|to prepare|vorbereiten, vorhaben|v
tajemství|secret|Geheimnis|n
nerozumět|to not understand|nicht verstehen|v
důležitý|important|wichtig|a
nenávidět|to hate|hassen|v
většina|majority|Mehrheit|n
vysoký|high|hoch|a
duch|spirit|Geist|n
zkoušet|to try|probieren|v
hvězda|star|Stern|n
nedat|to not give|nicht geben|v
nenajít|to not find|nicht finden|v
nezapomenout|to not forget|nicht vergessen|v
pít|to drink|trinken|v
černý|black|schwarz|a
překlad|translation|Übersetzung|n
strávit|to spend|verbringen|v
zvíře|animal|Tier|n
najednou|suddenly|plötzlich|d
armáda|army|Armee|n
nelíbit|to dislike|nicht gefallen|v
vztah|relationship|Beziehung|n
odkud|from where|woher|d
vyřešit|to solve|lösen|v
přidat|to add|hinzufügen|v
hudba|music|Musik|n
kousek|piece|Stück|n
lépe|better|besser|d
postel|bed|Bett|n
přežít|to survive|überleben|v
slíbit|to promise|versprechen|v
droga|drugs|Droge|n
šílený|crazy|verrückt|a
normální|normal|normal|a
prodat|to sell|verkaufen|v
dohoda|agreement|Abmachung, Vereinbarung|n
zasloužit|to deserve|verdienen|v
kamera|cameras|Kamera|n
společnost|society|Gesellschaft; Firma|n
lidský|human|menschlich|a
kouknout|to look|einen Blick werfen|v
líbit|to like|gefallen|v
chránit|to protect|schützen|v
právník|lawyer|Anwalt|n
přát|to wish|wünschen|v
zákon|law|Gesetz|n
schůzka|meeting|Treffen, Termin|n
utíkat|to run away|weglaufen, rennen|v
sejít|to meet|sich treffen|v
táta|dad|Papa|n
kancelář|office|Büro|n
jíst|to eat|essen|v
rozhodnutí|decision|Entscheidung|n
ublížit|to hurt|wehtun, verletzen|v
test|test|Test|n
blízko|near|nah|d
příští|next|nächster|a
bílý|white|weiß|a
prezident|president|Präsident|n
náhodou|by chance|zufällig|d
hloupý|stupid|dumm|a
šaty|dress|Kleid; Kleidung|n
dopis|letter|Brief|n
někam|somewhere|irgendwohin|d
vzdát|to give up|aufgeben|v
zastřelit|to shoot|erschießen|v
ulice|street|Straße|n
nehoda|accident|Unfall|n
přicházet|to arrive|kommen, ankommen|v
hlavně|mainly|hauptsächlich|d
kamarádka|female friend|Freundin|n
nahoře|above|oben|d
chytrý|smart|klug|a
rande|date|Date, Verabredung|n
utéct|to escape|fliehen|v
horší|worse|schlechter|a
naštvaný|angry|sauer, verärgert|a
vlasy|hair|Haare|n
tudy|this way|hier entlang|d
rozkaz|order|Befehl|n
bota|shoes|Schuh|n
šance|chance|Chance|n
moment|moment|Moment|n
planeta|planet|Planet|n
užít|to use|genießen; benutzen|v
vzduch|air|Luft|n
vytvořit|to create|erschaffen, erstellen|v
střílet|to shoot|schießen|v
osobní|personal|persönlich|a
prý|reportedly|angeblich|d
kolo|wheel|Rad; Fahrrad|n
položit|to put|hinlegen|v
obličej|face|Gesicht|n
jednoduchý|simple|einfach|a
oběd|lunch|Mittagessen|n
naživu|alive|am Leben|d
odcházet|to leave|weggehen|v
stůl|table|Tisch|n
udržet|to keep|halten, behalten|v
svědek|witness|Zeuge|n
uvědomit|to realize|bewusst werden|v
zábava|fun|Unterhaltung, Spaß|n
vláda|government|Regierung|n
tentokrát|this time|diesmal|d
prachy|money|Kohle (Geld)|n
nemocnice|hospital|Krankenhaus|n
krok|step|Schritt|n
pozvat|to invite|einladen|v
pohyb|movement|Bewegung|n
často|often|oft|d
třída|class|Klasse|n
krk|neck|Hals|n
americký|american|amerikanisch|a
vydržet|to endure|aushalten|v
občas|sometimes|manchmal|d
pivo|beer|Bier|n
předpokládat|to assume|annehmen|v
způsobit|to cause|verursachen|v
klid|peace|Ruhe|n
odpovědět|to answer|antworten|v
tehdy|then|damals|d
člen|member|Mitglied|n
škoda|pity|schade; Schaden|n
hlad|hunger|Hunger|n
odmítnout|to refuse|ablehnen|v
změna|change|Änderung|n
tvrdit|to assert|behaupten|v
bomba|bomb|Bombe|n
počítač|computer|Computer|n
karta|card|Karte|n
přiznat|to admit|zugeben|v
dárek|gift|Geschenk|n
úkol|task|Aufgabe|n
vypadnout|to fall out|herausfallen; abhauen|v
kámoš|buddy|Kumpel|n
pacient|patient|Patient|n
nepřítel|enemy|Feind|n
oheň|fire|Feuer|n
dorazit|to arrive|ankommen|v
dohromady|together|zusammen|d
zkontrolovat|to check|überprüfen|v
zařídit|to arrange|erledigen, arrangieren|v
dnešní|today's|heutig|a
perfektní|perfect|perfekt|a
světlo|light|Licht|n
zpívat|to sing|singen|v
sundat|to take off|abnehmen, ausziehen|v
vytáhnout|to pull out|herausziehen|v
zajít|to go|vorbeigehen, hingehen|v
spojit|to connect|verbinden|v
budoucnost|future|Zukunft|n
zvednout|to lift|heben; abheben|v
otočit|to turn|drehen, umdrehen|v
názor|opinion|Meinung|n
nádherný|beautiful|wunderschön|a
slunce|sun|Sonne|n
brácha|bro|Bruder (ugs.)|n
díra|hole|Loch|n
nemocný|sick|krank|a
podat|to hand|reichen|v
zájem|interest|Interesse|n
nevypadat|to not look|nicht aussehen|v
kočka|cat|Katze|n
nikam|nowhere|nirgendwohin|d
řeka|river|Fluss|n
nejhorší|the worst|schlimmster|a
počkat|to wait|warten|v
dávno|long ago|vor langer Zeit|d
dívat|to look|schauen|v
spadnout|to fall|fallen, hinfallen|v
naposledy|last time|zum letzten Mal|d
letět|to fly|fliegen|v
nabídnout|to offer|anbieten|v
pusa|mouth|Mund; Kuss|n
sexy|sexy|sexy|a
nezajímat|to not interest|nicht interessieren|v
střední|middle|mittlerer|a
potřeba|need|Bedarf, Bedürfnis|n
druh|kind|Art, Sorte|n
klient|client|Kunde, Klient|n
dvakrát|twice|zweimal|d
modrý|blue|blau|a
nebe|sky|Himmel|n
představa|idea|Vorstellung|n
vzhůru|up|nach oben; wach|d
zatknout|to arrest|verhaften|v
mimochodem|by the way|übrigens|d
starat|to take care|sich kümmern|v
večeře|dinner|Abendessen|n
pozice|position|Position|n
slibovat|to promise|versprechen|v
manželka|wife|Ehefrau|n
ležet|to lie|liegen|v
přítelkyně|girlfriend|Freundin|n
pomalu|slowly|langsam|d
nezáležet|to not matter|egal sein|v
dokončit|to finish|beenden, fertigstellen|v
královna|queen|Königin|n
čistý|clean|sauber|a
bohužel|unfortunately|leider|d
poručík|lieutenant|Leutnant|n
firma|company|Firma|n
zlatíčko|darling|Schätzchen|n
tajný|secret|geheim|a
podezřelý|suspicious|verdächtig|a
útok|attack|Angriff|n
sebrat|to collect|aufheben, einsammeln|v
mozek|brain|Gehirn|n
podepsat|to sign|unterschreiben|v
bolest|pain|Schmerz|n
volný|free|frei|a
schovat|to hide|verstecken|v
noční|night|nächtlich, Nacht-|a
děkovat|to thank|danken|v
potíž|troubles|Schwierigkeit, Problem|n
svatý|holy|heilig|a
setkat|to meet|sich treffen, begegnen|v
barva|color|Farbe|n
miláček|darling|Liebling|n
ticho|silence|Stille|n
živý|alive|lebendig|a
žádat|to request|bitten, verlangen|v
ryba|fish|Fisch|n
výsledek|results|Ergebnis|n
přečíst|to read|durchlesen|v
červený|red|rot|a
běžet|to run|laufen, rennen|v
osud|fate|Schicksal|n
milý|dear|lieb, nett|a
zdraví|health|Gesundheit|n
přesvědčit|to convince|überzeugen|v
nedávat|to not give|nicht geben|v
využít|to use|nutzen|v
skočit|to jump|springen|v
přeložit|to translate|übersetzen|v
prodávat|to sell|verkaufen|v
uklidnit|to calm down|beruhigen|v
oblíbený|favorite|beliebt, Lieblings-|a
nabídka|offer|Angebot|n
hrdina|hero|Held|n
pěkně|nicely|schön, hübsch|d
ujistit|to assure|versichern|v
hodný|kind|lieb, brav|a
jezdit|to ride|fahren|v
narozeniny|birthday|Geburtstag|n
rozdíl|difference|Unterschied|n
pozornost|attention|Aufmerksamkeit|n
les|forest|Wald|n
upřímný|sincere|ehrlich, aufrichtig|a
ptát|to ask|fragen|v
vtip|joke|Witz|n
nebezpečný|dangerous|gefährlich|a
zdroj|source|Quelle|n
adresa|address|Adresse|n
čert|devil|Teufel|n
směr|direction|Richtung|n
opravdový|real|echt, wahr|a
vánoce|christmas|Weihnachten|n
vstávat|to get up|aufstehen|v
odpoledne|afternoon|Nachmittag|n
boj|fight|Kampf|n
předstírat|to pretend|vortäuschen|v
dlužit|to owe|schulden|v
neexistovat|to not exist|nicht existieren|v
očekávat|to expect|erwarten|v
mistr|master|Meister|n
probudit|to wake|aufwecken|v
místní|local|örtlich, lokal|a
návštěva|visit|Besuch|n
ostrov|island|Insel|n
čaj|tea|Tee|n
stavět|to build|bauen|v
příležitost|opportunity|Gelegenheit|n
ženská|woman|Frau (ugs.)|n
samý|same|lauter, nur|a
starší|older|älter|a
doktorka|doctor (female)|Ärztin|n
nos|nose|Nase|n
zápas|match|Spiel, Match|n
navštívit|to visit|besuchen|v
typ|type|Typ|n
víkend|weekend|Wochenende|n
osobně|personally|persönlich|d
dýchat|to breathe|atmen|v
radost|joy|Freude|n
přijmout|to accept|annehmen|v
soustředit|to concentrate|sich konzentrieren|v
idiot|idiot|Idiot|n
odvést|to take away|wegführen|v
poté|after|danach|d
odvézt|to take away|wegfahren (jmdn.)|v
pan|mister|Herr|n
probrat|to discuss|besprechen|v
noviny|newspaper|Zeitung|n
svoboda|freedom|Freiheit|n
správně|correctly|richtig|d
podobný|similar|ähnlich|a
málo|little|wenig|d
umírat|to die|sterben|v
situace|situation|Situation|n
strýc|uncle|Onkel|n
babička|grandmother|Großmutter, Oma|n
unavený|tired|müde|a
poznávat|to recognize|erkennen, kennenlernen|v
obrovský|huge|riesig|a
pokaždé|every time|jedes Mal|d
měnit|to change|ändern|v
strom|tree|Baum|n
dno|bottom|Boden, Grund|n
maso|meat|Fleisch|n
mířit|to aim|zielen|v
káva|coffee|Kaffee|n
loď|boat|Schiff, Boot|n
opatrný|careful|vorsichtig|a
profesor|professor|Professor|n
políbit|to kiss|küssen|v
zločin|crime|Verbrechen|n
navždy|forever|für immer|d
vzhled|appearance|Aussehen|n
věc|thing|Sache, Ding|n
partner|partner|Partner|n
velitel|commander|Kommandant|n
volba|choice|Wahl|n
mobil|mobile|Handy|n
zařízení|device|Gerät, Einrichtung|n
vyšetřování|investigation|Ermittlung|n
vyrazit|to set out|aufbrechen|v
sladký|sweet|süß|a
hlídat|to guard|bewachen, aufpassen|v
vydat|to publish|herausgeben|v
duše|soul|Seele|n
pohnout|to move|bewegen|v
samotný|alone|allein; selbst|a
připadat|to seem|vorkommen, scheinen|v
záda|back|Rücken|n
vypnout|to turn off|ausschalten|v
zima|winter|Winter; Kälte|n
signál|signal|Signal|n
manželství|marriage|Ehe|n
litovat|to regret|bereuen|v
smutný|sad|traurig|a
dílo|works|Werk|n
smlouva|contract|Vertrag|n
bod|point|Punkt|n
jazyk|language|Sprache; Zunge|n
vstoupit|to enter|eintreten|v
nebezpečí|danger|Gefahr|n
opět|again|wieder|d
seržant|sergeant|Sergeant|n
křičet|to scream|schreien|v
téměř|almost|fast, beinahe|d
všimnout|to notice|bemerken|v
méně|less|weniger|d
ztráta|loss|Verlust|n
užívat|to use|genießen; einnehmen|v
donutit|to force|zwingen|v
počítat|to count|zählen, rechnen|v
bývat|to be (used to)|zu sein pflegen|v
vyzvednout|to pick up|abholen|v
laskavost|kindness|Gefallen, Freundlichkeit|n
bezpečnostní|security|Sicherheits-|a
poděkovat|to thank|sich bedanken|v
šerif|sheriff|Sheriff|n
ovšem|however|allerdings|d
půjčit|to lend|leihen|v
zkouška|exam|Prüfung|n
dostávat|to receive|bekommen|v
pták|bird|Vogel|n
nefungovat|to not work|nicht funktionieren|v
dokonalý|perfect|vollkommen|a
účet|account|Konto; Rechnung|n
centrum|center|Zentrum|n
zcela|completely|völlig|d
legrace|fun|Spaß|n
kdysi|once|einst|d
dopadnout|to turn out|ausgehen, enden|v
podstata|essence|Wesen, Kern|n
ochránit|to protect|beschützen|v
zajímavý|interesting|interessant|a
nedovolit|to not allow|nicht erlauben|v
tlak|pressure|Druck|n
trpět|to suffer|leiden|v
vzbudit|to wake|wecken|v
procházet|to pass|durchgehen, spazieren|v
stroj|machine|Maschine|n
vadit|to bother|stören|v
ochrana|protection|Schutz|n
zabíjet|to kill|töten|v
zbývat|to remain|übrig bleiben|v
holčička|little girl|kleines Mädchen|n
doopravdy|really|wirklich|d
slib|promise|Versprechen|n
zvuk|sound|Geräusch, Klang|n
riskovat|to risk|riskieren|v
video|video|Video|n
nestane|to not happen|(es) passiert nicht|v
prohrát|to lose|verlieren (Spiel)|v
student|student|Student|n
operace|operation|Operation|n
postarat|to take care|sich kümmern|v
přejít|to cross|überqueren|v
porazit|to defeat|besiegen|v
těžko|hard|schwer|d
tábor|camp|Lager|n
varovat|to warn|warnen|v
tušení|intuition|Ahnung|n
kalhoty|trousers|Hose|n
zabrat|to take up|einnehmen; wirken|v
honem|quickly|schnell|d
kulka|bullet|Kugel (Geschoss)|n
rovnou|straight|direkt, gleich|d
mýlit|to confuse|sich irren|v
setkání|meeting|Treffen|n
zlomit|to break|brechen|v
pokoušet|to try|versuchen|v
dosáhnout|to achieve|erreichen|v
hrozný|terrible|schrecklich|a
nejvíc|most|am meisten|d
oslava|celebration|Feier|n
rozhovor|conversation|Gespräch|n
kostel|church|Kirche|n
pokus|attempt|Versuch|n
obraz|picture|Bild|n
energie|energy|Energie|n
koule|ball|Kugel|n
tvář|face|Gesicht; Wange|n
princ|prince|Prinz|n
unést|to abduct|entführen; tragen können|v
povolení|permission|Erlaubnis|n
umění|art|Kunst|n
potvrdit|to confirm|bestätigen|v
důstojník|officer|Offizier|n
brána|gate|Tor|n
dík|thanks|Dank|n
záchod|toilet|Toilette|n
považovat|to consider|halten für|v
obava|fears|Befürchtung|n
podařit|to succeed|gelingen|v
speciální|special|speziell|a
generál|general|General|n
připomínat|to remind|erinnern an|v
domácí|home|häuslich, Haus-|a
polovina|half|Hälfte|n
těšit|to please|sich freuen; erfreuen|v
chuť|taste|Geschmack; Appetit|n
sám|alone|allein|a
jednat|to act|handeln|v
ředitel|director|Direktor|n
princezna|princess|Prinzessin|n
těhotný|pregnant|schwanger|a
starost|worry|Sorge|n
vydělat|to earn|verdienen|v
sníst|to eat up|aufessen|v
vstát|to get up|aufstehen|v
omluva|apology|Entschuldigung|n
záležitost|matter|Angelegenheit|n
akorát|just|genau, gerade|d
meč|sword|Schwert|n
kontakt|contact|Kontakt|n
paluba|deck|Deck|n
zrušit|to cancel|absagen, stornieren|v
najmout|to hire|einstellen, anheuern|v
kouzlo|magic|Zauber|n
támhle|over there|da drüben|d
ukazovat|to show|zeigen|v
program|program|Programm|n
bezva|great|prima, super|a
bohatý|rich|reich|a
vzadu|at the back|hinten|d
začínat|to begin|anfangen|v
předat|to hand over|übergeben|v
nevinný|innocent|unschuldig|a
gay|gay|schwul|a
možný|possible|möglich|a
většinou|mostly|meistens|d
nepamatovat|to not remember|sich nicht erinnern|v
kód|code|Code|n
rodinný|family|Familien-|a
dar|gift|Gabe, Geschenk|n
menší|smaller|kleiner|a
nevzít|to not take|nicht nehmen|v
východ|east|Osten; Ausgang|n
končit|to finish|enden|v
kariéra|career|Karriere|n
vylézt|to climb out|herausklettern|v
sloužit|to serve|dienen|v
donést|to bring|bringen|v
peklo|hell|Hölle|n
učitel|teacher|Lehrer|n
vyprávět|to tell|erzählen|v
plánovat|to plan|planen|v
soutěž|competition|Wettbewerb|n
sotva|barely|kaum|d
ztrácet|to lose|verlieren|v
uzavřít|to close|schließen, abschließen|v
prsten|ring|Ring|n
státní|state|staatlich|a
výlet|trip|Ausflug|n
nezměnit|to not change|nicht ändern|v
vyměnit|to exchange|austauschen|v
neuvěřitelný|incredible|unglaublich|a
zůstávat|to remain|bleiben|v
bránit|to defend|verteidigen|v
táhnout|to pull|ziehen|v
střecha|roof|Dach|n
naděje|hope|Hoffnung|n
poslechnout|to listen|gehorchen; anhören|v
připojit|to connect|anschließen|v
rychlý|fast|schnell|a
styl|style|Stil|n
postava|figure|Figur, Gestalt|n
cizí|foreign|fremd|a
zloděj|thief|Dieb|n
schovávat|to hide|verstecken|v
falešný|false|falsch, gefälscht|a
hranice|border|Grenze|n
zadržet|to hold|festhalten|v
nesnášet|to hate|nicht ausstehen können|v
drahoušek|darling|Liebling|n
ovládat|to control|beherrschen, steuern|v
dařit|to succeed|gut gehen, gelingen|v
chování|behavior|Verhalten|n
zamilovat|to fall in love|sich verlieben|v
teprve|only|erst|d
vyspat|to sleep off|ausschlafen|v
nést|to carry|tragen|v
ponětí|notion|Ahnung|n
led|ice|Eis|n
dodávka|delivery|Lieferung; Lieferwagen|n
skrývat|to hide|verbergen|v
okamžik|moment|Augenblick|n
taška|bag|Tasche|n
vážný|serious|ernst|a
narazit|to hit|stoßen auf, prallen|v
životní|life|Lebens-|a
vtipný|funny|witzig|a
nálada|mood|Laune|n
řeč|speech|Rede, Sprache|n
podpora|support|Unterstützung|n
sexuální|sexual|sexuell|a
vážit|to weigh|wiegen; schätzen|v
víno|wine|Wein|n
korekce|correction|Korrektur|n
následovat|to follow|folgen|v
padat|to fall|fallen|v
kráva|cow|Kuh|n
scéna|scene|Szene|n
základ|basis|Grundlage|n
pokusit|to attempt|versuchen|v
prázdný|empty|leer|a
ukončit|to finish|beenden|v
policista|policeman|Polizist|n
hrozně|terribly|schrecklich|d
zajistit|to ensure|sicherstellen|v
vítr|wind|Wind|n
tvrdý|hard|hart|a
základna|base|Basis, Stützpunkt|n
píseň|song|Lied|n
skutečně|really|tatsächlich|d
minulost|past|Vergangenheit|n
obyčejný|ordinary|gewöhnlich|a
pochybovat|to doubt|zweifeln|v
objednat|to order|bestellen|v
zázrak|miracle|Wunder|n
bitva|battle|Schlacht|n
krása|beauty|Schönheit|n
sekunda|seconds|Sekunde|n
rychleji|faster|schneller|d
spojený|connected|verbunden|a
vojenský|military|militärisch|a
vařit|to cook|kochen|v
teta|aunt|Tante|n
lehký|light|leicht|a
odměna|reward|Belohnung|n
soukromý|private|privat|a
napravit|to fix|wiedergutmachen|v
pole|field|Feld|n
fér|fair|fair|a
odjíždět|to depart|abfahren|v
půlka|half|Hälfte|n
letiště|airport|Flughafen|n
drahý|expensive|teuer; lieb|a
veškerý|all|sämtlich|a
každopádně|anyway|jedenfalls|d
řešit|to solve|lösen|v
dohodnout|to agree|vereinbaren|v
akce|action|Aktion; Veranstaltung|n
sebevražda|suicide|Selbstmord|n
dům|house|Haus|n
nesmysl|nonsense|Unsinn|n
šťastný|happy|glücklich|a
vracet|to return|zurückgeben, zurückkehren|v
odhalit|to reveal|enthüllen|v
špinavý|dirty|schmutzig|a
stáhnout|to download|herunterladen|v
spustit|to launch|starten|v
kdykoliv|whenever|jederzeit|d
kapela|band|Band|n
kapsa|pocket|Tasche (Kleidung)|n
blížit|to approach|sich nähern|v
řidič|driver|Fahrer|n
nestát|to not stand|nicht stehen|v
kmen|tribe|Stamm|n
představovat|to represent|darstellen|v
rozdělit|to divide|teilen|v
krátký|short|kurz|a
přivézt|to bring|herbringen (mit Fahrzeug)|v
spolupracovat|to cooperate|zusammenarbeiten|v
zelený|green|grün|a
zamilovaný|in love|verliebt|a
stav|state|Zustand|n
slabý|weak|schwach|a
anděl|angel|Engel|n
snít|to dream|träumen|v
vedoucí|leader|Leiter|n
ženský|female|weiblich|a
nedávno|recently|neulich, kürzlich|d`;

const WORDS = WORDS_RAW.split("\n").map((line, i) => {
  const [cz, en, de, t] = line.split("|");
  return { id: "w" + (i + 1), rank: i + 1, cz, en, de, type: t, custom: false };
});
