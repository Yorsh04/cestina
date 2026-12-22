// Gramatika němčiny – tahák pro kurz „Deutsch lernen“ (vysvětlení česky a anglicky).
// Vlastní statický obsah, proto jako HTML. Německé příklady v <i> se dají ťuknutím přehrát.
const GRAMMAR_DE = [
  {
    id: "aussprache",
    title: { cs: "Výslovnost", en: "Pronunciation" },
    cs: `<p>Přízvuk je většinou na <b>první slabice</b> (u slov s předponou jako <i>verstehen</i> na kmeni). Podstatná jména se vždy píšou s <b>velkým písmenem</b>.</p>
<table><tr><th>Písmeno</th><th>čte se jako</th><th>Příklad</th></tr>
<tr><td>ei</td><td>aj</td><td><i>mein</i>, <i>drei</i></td></tr>
<tr><td>ie</td><td>dlouhé í</td><td><i>Liebe</i>, <i>vier</i></td></tr>
<tr><td>eu, äu</td><td>oj</td><td><i>neu</i>, <i>Häuser</i></td></tr>
<tr><td>ä</td><td>e</td><td><i>Käse</i></td></tr>
<tr><td>ö</td><td>e se zaokrouhlenými rty</td><td><i>schön</i></td></tr>
<tr><td>ü</td><td>i se zaokrouhlenými rty</td><td><i>für</i></td></tr>
<tr><td>sch</td><td>š</td><td><i>Schule</i></td></tr>
<tr><td>sp-, st- (na začátku)</td><td>šp, št</td><td><i>sprechen</i>, <i>Straße</i></td></tr>
<tr><td>ch</td><td>ch (po a, o, u) / měkké ch (po e, i)</td><td><i>Buch</i>, <i>ich</i></td></tr>
<tr><td>z</td><td>c</td><td><i>Zeit</i></td></tr>
<tr><td>s (před samohláskou)</td><td>z</td><td><i>Sonne</i></td></tr>
<tr><td>ß</td><td>ostré s</td><td><i>groß</i></td></tr>
<tr><td>v</td><td>f</td><td><i>Vater</i></td></tr>
<tr><td>w</td><td>v</td><td><i>Wasser</i></td></tr>
<tr><td>h (po samohlásce)</td><td>nečte se, samohláska je dlouhá</td><td><i>gehen</i></td></tr>
<tr><td>-er na konci</td><td>skoro jako krátké a</td><td><i>Lehrer</i></td></tr>
</table>`,
    en: `<p>Stress is usually on the <b>first syllable</b> (in words with a prefix like <i>verstehen</i>, on the stem). Nouns are always written with a <b>capital letter</b>.</p>
<table><tr><th>Letter</th><th>sounds like</th><th>Example</th></tr>
<tr><td>ei</td><td>"eye"</td><td><i>mein</i>, <i>drei</i></td></tr>
<tr><td>ie</td><td>long "ee"</td><td><i>Liebe</i>, <i>vier</i></td></tr>
<tr><td>eu, äu</td><td>"oy"</td><td><i>neu</i>, <i>Häuser</i></td></tr>
<tr><td>ä</td><td>"e" in "bed"</td><td><i>Käse</i></td></tr>
<tr><td>ö</td><td>"e" with rounded lips</td><td><i>schön</i></td></tr>
<tr><td>ü</td><td>"ee" with rounded lips</td><td><i>für</i></td></tr>
<tr><td>sch</td><td>"sh"</td><td><i>Schule</i></td></tr>
<tr><td>sp-, st- (at the start)</td><td>"shp", "sht"</td><td><i>sprechen</i>, <i>Straße</i></td></tr>
<tr><td>ch</td><td>throaty (after a, o, u) / soft (after e, i)</td><td><i>Buch</i>, <i>ich</i></td></tr>
<tr><td>z</td><td>"ts"</td><td><i>Zeit</i></td></tr>
<tr><td>s (before a vowel)</td><td>"z"</td><td><i>Sonne</i></td></tr>
<tr><td>ß</td><td>sharp "s"</td><td><i>groß</i></td></tr>
<tr><td>v</td><td>"f"</td><td><i>Vater</i></td></tr>
<tr><td>w</td><td>"v"</td><td><i>Wasser</i></td></tr>
<tr><td>h (after a vowel)</td><td>silent, vowel is long</td><td><i>gehen</i></td></tr>
<tr><td>-er at the end</td><td>almost a short "a"</td><td><i>Lehrer</i></td></tr>
</table>`,
  },
  {
    id: "artikel",
    title: { cs: "Rod a členy (der, die, das)", en: "Gender and articles (der, die, das)" },
    cs: `<p>Každé podstatné jméno má rod. Čeština to má taky, ale <b>rod se často neshoduje</b>: <i>der Tisch</i> (stůl, m.), <i>die Sonne</i> (slunce, ž.), <i>das Mädchen</i> (dívka, s.). Uč se proto slovo vždy <b>se členem</b>. V aplikaci ho mají všechna podstatná jména.</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné číslo</th></tr>
<tr><td>určitý (ten)</td><td><i>der</i></td><td><i>die</i></td><td><i>das</i></td><td><i>die</i></td></tr>
<tr><td>neurčitý (nějaký)</td><td><i>ein</i></td><td><i>eine</i></td><td><i>ein</i></td><td>–</td></tr>
<tr><td>zápor (žádný)</td><td><i>kein</i></td><td><i>keine</i></td><td><i>kein</i></td><td><i>keine</i></td></tr>
</table>
<p>Pomůcky: slova na <b>-ung, -heit, -keit, -schaft, -e</b> jsou většinou <i>die</i>. Slova na <b>-chen, -lein</b> jsou vždy <i>das</i>. Dny, měsíce a roční období jsou <i>der</i>.</p>
<p>Čeština nemá členy vůbec, proto je na začátku snadné je vynechat: <i>Ich habe einen Hund.</i> (Mám psa.)</p>`,
    en: `<p>Every noun has a gender, and it is often <b>not logical</b>: <i>der Tisch</i> (table, m.), <i>die Sonne</i> (sun, f.), <i>das Mädchen</i> (girl, n.). So always learn a noun <b>with its article</b>. All nouns in the app include it.</p>
<table><tr><th></th><th>masculine</th><th>feminine</th><th>neuter</th><th>plural</th></tr>
<tr><td>definite (the)</td><td><i>der</i></td><td><i>die</i></td><td><i>das</i></td><td><i>die</i></td></tr>
<tr><td>indefinite (a)</td><td><i>ein</i></td><td><i>eine</i></td><td><i>ein</i></td><td>–</td></tr>
<tr><td>negative (no)</td><td><i>kein</i></td><td><i>keine</i></td><td><i>kein</i></td><td><i>keine</i></td></tr>
</table>
<p>Hints: words ending in <b>-ung, -heit, -keit, -schaft, -e</b> are mostly <i>die</i>. Words ending in <b>-chen, -lein</b> are always <i>das</i>. Days, months and seasons are <i>der</i>.</p>`,
  },
  {
    id: "satzbau",
    title: { cs: "Slovosled", en: "Word order" },
    cs: `<p>Největší rozdíl oproti češtině: německý slovosled je <b>pevný</b>.</p>
<p><b>1. Sloveso je ve větě vždy na 2. místě.</b><br><i>Ich lerne heute Deutsch.</i> · <i>Heute lerne ich Deutsch.</i> (když začneš něčím jiným, podmět jde za sloveso)</p>
<p><b>2. Otázka bez tázacího slova začíná slovesem.</b><br><i>Hast du Zeit?</i> (Máš čas?) · s tázacím slovem: <i>Wann hast du Zeit?</i></p>
<p><b>3. Druhá část slovesa jde na konec (závorka).</b><br><i>Ich <u>kann</u> heute nicht <u>kommen</u>.</i> · <i>Ich <u>rufe</u> dich morgen <u>an</u>.</i> · <i>Ich <u>habe</u> Pizza <u>gegessen</u>.</i></p>
<p><b>4. Ve vedlejší větě (weil, dass, wenn, ob …) je sloveso úplně na konci.</b><br><i>Ich lerne Deutsch, weil mein Freund Deutscher <u>ist</u>.</i></p>
<p><b>5. Zápor <i>nicht</i></b> stojí většinou před tím, co popíráš, nebo na konci: <i>Ich komme nicht.</i> · <i>Das ist nicht gut.</i> Podstatná jména se popírají pomocí <i>kein</i>: <i>Ich habe keine Zeit.</i></p>`,
    en: `<p>German word order is <b>fixed</b>.</p>
<p><b>1. The verb is always in 2nd position.</b><br><i>Ich lerne heute Deutsch.</i> · <i>Heute lerne ich Deutsch.</i> (if you start with something else, the subject goes after the verb)</p>
<p><b>2. Yes/no questions start with the verb.</b><br><i>Hast du Zeit?</i> · with a question word: <i>Wann hast du Zeit?</i></p>
<p><b>3. The second part of the verb goes to the end.</b><br><i>Ich <u>kann</u> heute nicht <u>kommen</u>.</i> · <i>Ich <u>rufe</u> dich morgen <u>an</u>.</i> · <i>Ich <u>habe</u> Pizza <u>gegessen</u>.</i></p>
<p><b>4. In subordinate clauses (weil, dass, wenn, ob …) the verb goes to the very end.</b><br><i>Ich lerne Deutsch, weil mein Freund Deutscher <u>ist</u>.</i></p>
<p><b>5. Negation:</b> <i>nicht</i> usually comes before what you negate or at the end: <i>Ich komme nicht.</i> Nouns are negated with <i>kein</i>: <i>Ich habe keine Zeit.</i></p>`,
  },
  {
    id: "verben",
    title: { cs: "Přítomný čas, sein a haben", en: "Present tense, sein and haben" },
    cs: `<table><tr><th></th><th>sein (být)</th><th>haben (mít)</th><th>lernen (učit se)</th><th>fahren (jet)</th></tr>
<tr><td>ich</td><td><i>bin</i></td><td><i>habe</i></td><td><i>lerne</i></td><td><i>fahre</i></td></tr>
<tr><td>du</td><td><i>bist</i></td><td><i>hast</i></td><td><i>lernst</i></td><td><i>fährst</i></td></tr>
<tr><td>er/sie/es</td><td><i>ist</i></td><td><i>hat</i></td><td><i>lernt</i></td><td><i>fährt</i></td></tr>
<tr><td>wir</td><td><i>sind</i></td><td><i>haben</i></td><td><i>lernen</i></td><td><i>fahren</i></td></tr>
<tr><td>ihr</td><td><i>seid</i></td><td><i>habt</i></td><td><i>lernt</i></td><td><i>fahrt</i></td></tr>
<tr><td>sie/Sie</td><td><i>sind</i></td><td><i>haben</i></td><td><i>lernen</i></td><td><i>fahren</i></td></tr>
</table>
<p>Pravidelné koncovky: <b>-e, -st, -t, -en, -t, -en</b>. Některá slovesa mění samohlásku jen u <i>du</i> a <i>er/sie/es</i>: <i>fahren → fährt</i>, <i>sprechen → spricht</i>, <i>sehen → sieht</i>.</p>
<p>Na rozdíl od češtiny se <b>osobní zájmeno nevynechává</b>: „Mám hlad“ = <i>Ich habe Hunger.</i></p>
<p>Vykání: <i>Sie</i> (s velkým S) + tvar jako „oni“: <i>Haben Sie Zeit?</i> (Máte čas?)</p>
<p>Způsobová slovesa (<i>können, müssen, wollen, dürfen, sollen, möchten</i>) posílají druhé sloveso na konec: <i>Ich möchte einen Kaffee trinken.</i></p>`,
    en: `<table><tr><th></th><th>sein (to be)</th><th>haben (to have)</th><th>lernen (to learn)</th><th>fahren (to drive)</th></tr>
<tr><td>ich</td><td><i>bin</i></td><td><i>habe</i></td><td><i>lerne</i></td><td><i>fahre</i></td></tr>
<tr><td>du</td><td><i>bist</i></td><td><i>hast</i></td><td><i>lernst</i></td><td><i>fährst</i></td></tr>
<tr><td>er/sie/es</td><td><i>ist</i></td><td><i>hat</i></td><td><i>lernt</i></td><td><i>fährt</i></td></tr>
<tr><td>wir</td><td><i>sind</i></td><td><i>haben</i></td><td><i>lernen</i></td><td><i>fahren</i></td></tr>
<tr><td>ihr</td><td><i>seid</i></td><td><i>habt</i></td><td><i>lernt</i></td><td><i>fahrt</i></td></tr>
<tr><td>sie/Sie</td><td><i>sind</i></td><td><i>haben</i></td><td><i>lernen</i></td><td><i>fahren</i></td></tr>
</table>
<p>Regular endings: <b>-e, -st, -t, -en, -t, -en</b>. Some verbs change the vowel only for <i>du</i> and <i>er/sie/es</i>: <i>fahren → fährt</i>, <i>sprechen → spricht</i>, <i>sehen → sieht</i>.</p>
<p>Formal "you": <i>Sie</i> (capital S) + the "they" form: <i>Haben Sie Zeit?</i></p>
<p>Modal verbs (<i>können, müssen, wollen, dürfen, sollen, möchten</i>) send the second verb to the end: <i>Ich möchte einen Kaffee trinken.</i></p>`,
  },
  {
    id: "faelle",
    title: { cs: "Pády (jen 4!)", en: "Cases (only 4!)" },
    cs: `<p>Dobrá zpráva: němčina má jen <b>4 pády</b> a mění se hlavně <b>člen</b>, ne podstatné jméno.</p>
<table><tr><th>pád</th><th>otázka</th><th>m.</th><th>ž.</th><th>s.</th><th>mn. č.</th></tr>
<tr><td>Nominativ (1.)</td><td>wer? was?</td><td><i>der</i></td><td><i>die</i></td><td><i>das</i></td><td><i>die</i></td></tr>
<tr><td>Akkusativ (4.)</td><td>wen? was?</td><td><i>den</i></td><td><i>die</i></td><td><i>das</i></td><td><i>die</i></td></tr>
<tr><td>Dativ (3.)</td><td>wem?</td><td><i>dem</i></td><td><i>der</i></td><td><i>dem</i></td><td><i>den</i> (+n)</td></tr>
<tr><td>Genitiv (2.)</td><td>wessen?</td><td><i>des</i> (+s)</td><td><i>der</i></td><td><i>des</i> (+s)</td><td><i>der</i></td></tr>
</table>
<p>V Akkusativu se mění jen <b>mužský rod</b>: <i>Ich sehe den Mann.</i> · <i>Ich habe einen Bruder.</i></p>
<p>Dativ po: <i>mit, nach, bei, von, zu, aus, seit</i> – <i>mit dem Bus</i>, <i>zu der Arbeit → zur Arbeit</i>.</p>
<p>Akkusativ po: <i>für, ohne, durch, gegen, um</i> – <i>für dich</i>, <i>ohne meinen Freund</i>.</p>
<p>Genitiv se v mluvené řeči často nahrazuje <i>von</i> + Dativ: <i>das Auto von meinem Vater</i>.</p>`,
    en: `<p>Good news: German has only <b>4 cases</b>, and mostly the <b>article</b> changes, not the noun.</p>
<table><tr><th>case</th><th>question</th><th>m.</th><th>f.</th><th>n.</th><th>pl.</th></tr>
<tr><td>Nominative</td><td>wer? was?</td><td><i>der</i></td><td><i>die</i></td><td><i>das</i></td><td><i>die</i></td></tr>
<tr><td>Accusative</td><td>wen? was?</td><td><i>den</i></td><td><i>die</i></td><td><i>das</i></td><td><i>die</i></td></tr>
<tr><td>Dative</td><td>wem?</td><td><i>dem</i></td><td><i>der</i></td><td><i>dem</i></td><td><i>den</i> (+n)</td></tr>
<tr><td>Genitive</td><td>wessen?</td><td><i>des</i> (+s)</td><td><i>der</i></td><td><i>des</i> (+s)</td><td><i>der</i></td></tr>
</table>
<p>In the accusative only the <b>masculine</b> changes: <i>Ich sehe den Mann.</i></p>
<p>Dative after: <i>mit, nach, bei, von, zu, aus, seit</i> – <i>mit dem Bus</i>, <i>zur Arbeit</i>.</p>
<p>Accusative after: <i>für, ohne, durch, gegen, um</i> – <i>für dich</i>, <i>ohne meinen Freund</i>.</p>`,
  },
  {
    id: "perfekt",
    title: { cs: "Minulý čas (Perfekt)", en: "Past tense (Perfekt)" },
    cs: `<p>V mluvené němčině se o minulosti mluví hlavně v <b>Perfektu</b>: <b>haben/sein</b> (na 2. místě) + <b>příčestí</b> (na konci).</p>
<p><i>Ich habe gestern Pizza gegessen.</i> (Včera jsem jedla pizzu.)<br><i>Wir sind nach Prag gefahren.</i> (Jeli jsme do Prahy.)</p>
<p><b>sein</b> se používá u pohybu z místa na místo a změny stavu: <i>gehen, fahren, kommen, fliegen, bleiben, passieren</i>. Jinak <b>haben</b>.</p>
<table><tr><th>druh</th><th>pravidlo</th><th>příklad</th></tr>
<tr><td>pravidelná</td><td>ge- + kmen + -t</td><td><i>machen → gemacht</i>, <i>lernen → gelernt</i></td></tr>
<tr><td>nepravidelná</td><td>ge- + (změna) + -en</td><td><i>sehen → gesehen</i>, <i>trinken → getrunken</i></td></tr>
<tr><td>s odlučitelnou předponou</td><td>předpona + ge + …</td><td><i>anrufen → angerufen</i>, <i>einkaufen → eingekauft</i></td></tr>
<tr><td>na -ieren, be-, ver-, er-</td><td>bez ge-</td><td><i>studieren → studiert</i>, <i>verstehen → verstanden</i></td></tr>
</table>
<p><i>sein</i> a <i>haben</i> se v minulosti většinou říkají v préteritu: <i>Ich war müde.</i> (Byla jsem unavená.) · <i>Ich hatte keine Zeit.</i></p>`,
    en: `<p>Spoken German mainly uses the <b>Perfekt</b> for the past: <b>haben/sein</b> (2nd position) + <b>past participle</b> (at the end).</p>
<p><i>Ich habe gestern Pizza gegessen.</i> (I ate pizza yesterday.)<br><i>Wir sind nach Prag gefahren.</i> (We went to Prague.)</p>
<p><b>sein</b> is used for movement from place to place and change of state: <i>gehen, fahren, kommen, fliegen, bleiben, passieren</i>. Otherwise <b>haben</b>.</p>
<table><tr><th>type</th><th>rule</th><th>example</th></tr>
<tr><td>regular</td><td>ge- + stem + -t</td><td><i>machen → gemacht</i></td></tr>
<tr><td>irregular</td><td>ge- + (change) + -en</td><td><i>sehen → gesehen</i>, <i>trinken → getrunken</i></td></tr>
<tr><td>separable prefix</td><td>prefix + ge + …</td><td><i>anrufen → angerufen</i></td></tr>
<tr><td>-ieren, be-, ver-, er-</td><td>no ge-</td><td><i>studieren → studiert</i>, <i>verstehen → verstanden</i></td></tr>
</table>
<p><i>sein</i> and <i>haben</i> usually use the simple past: <i>Ich war müde.</i> · <i>Ich hatte keine Zeit.</i></p>`,
  },
  {
    id: "pronomen",
    title: { cs: "Zájmena a tázací slova", en: "Pronouns and question words" },
    cs: `<table><tr><th>1. pád</th><th>4. pád</th><th>3. pád</th><th>přivlastňovací</th></tr>
<tr><td><i>ich</i> já</td><td><i>mich</i></td><td><i>mir</i></td><td><i>mein</i> můj</td></tr>
<tr><td><i>du</i> ty</td><td><i>dich</i></td><td><i>dir</i></td><td><i>dein</i> tvůj</td></tr>
<tr><td><i>er</i> on</td><td><i>ihn</i></td><td><i>ihm</i></td><td><i>sein</i> jeho</td></tr>
<tr><td><i>sie</i> ona</td><td><i>sie</i></td><td><i>ihr</i></td><td><i>ihr</i> její</td></tr>
<tr><td><i>wir</i> my</td><td><i>uns</i></td><td><i>uns</i></td><td><i>unser</i> náš</td></tr>
<tr><td><i>ihr</i> vy</td><td><i>euch</i></td><td><i>euch</i></td><td><i>euer</i> váš</td></tr>
<tr><td><i>sie / Sie</i> oni / Vy</td><td><i>sie / Sie</i></td><td><i>ihnen / Ihnen</i></td><td><i>ihr / Ihr</i></td></tr>
</table>
<p>Tázací slova: <i>wer</i> kdo · <i>was</i> co · <i>wo</i> kde · <i>wohin</i> kam · <i>woher</i> odkud · <i>wann</i> kdy · <i>warum</i> proč · <i>wie</i> jak · <i>wie viel</i> kolik · <i>welcher</i> který</p>
<p>Pozor na „zrádná“ slova: <i>Ich liebe dich</i> (miluju tě), ale <i>Ich mag dich</i> (mám tě ráda). <i>bekommen</i> = dostat (ne „stát se“!).</p>`,
    en: `<table><tr><th>nominative</th><th>accusative</th><th>dative</th><th>possessive</th></tr>
<tr><td><i>ich</i> I</td><td><i>mich</i></td><td><i>mir</i></td><td><i>mein</i> my</td></tr>
<tr><td><i>du</i> you</td><td><i>dich</i></td><td><i>dir</i></td><td><i>dein</i> your</td></tr>
<tr><td><i>er</i> he</td><td><i>ihn</i></td><td><i>ihm</i></td><td><i>sein</i> his</td></tr>
<tr><td><i>sie</i> she</td><td><i>sie</i></td><td><i>ihr</i></td><td><i>ihr</i> her</td></tr>
<tr><td><i>wir</i> we</td><td><i>uns</i></td><td><i>uns</i></td><td><i>unser</i> our</td></tr>
<tr><td><i>ihr</i> you (pl.)</td><td><i>euch</i></td><td><i>euch</i></td><td><i>euer</i> your</td></tr>
<tr><td><i>sie / Sie</i> they / you</td><td><i>sie / Sie</i></td><td><i>ihnen / Ihnen</i></td><td><i>ihr / Ihr</i></td></tr>
</table>
<p>Question words: <i>wer</i> who · <i>was</i> what · <i>wo</i> where · <i>wohin</i> where to · <i>woher</i> where from · <i>wann</i> when · <i>warum</i> why · <i>wie</i> how · <i>wie viel</i> how much · <i>welcher</i> which</p>
<p>False friends: <i>bekommen</i> = to get (not "become"!). <i>Ich liebe dich</i> = I love you, <i>Ich mag dich</i> = I like you.</p>`,
  },
];
