// Grammatik-Spickzettel. Eigener, statischer Inhalt (kein Fremdtext), deshalb als HTML.
const GRAMMAR = [
  {
    id: "aussprache",
    title: { de: "Aussprache", en: "Pronunciation" },
    de: `<p>Betont wird <b>immer die erste Silbe</b>. Ein Strich (á, é, í, ó, ú/ů, ý) macht den Vokal nur <b>länger</b>, nicht betont.</p>
<table><tr><th>Buchstabe</th><th>klingt wie</th><th>Beispiel</th></tr>
<tr><td>c</td><td>z in „Zeit“</td><td><b>c</b>esta</td></tr>
<tr><td>č</td><td>tsch</td><td><b>č</b>as</td></tr>
<tr><td>š</td><td>sch</td><td><b>š</b>kola</td></tr>
<tr><td>ž</td><td>j in „Journal“</td><td><b>ž</b>ena</td></tr>
<tr><td>ř</td><td>gerolltes r + ž gleichzeitig</td><td><b>ř</b>eka, dvo<b>ř</b>ák</td></tr>
<tr><td>ch</td><td>ch in „Bach“</td><td><b>ch</b>tít</td></tr>
<tr><td>h</td><td>stimmhaftes h</td><td><b>h</b>lava</td></tr>
<tr><td>j</td><td>j in „ja“</td><td><b>j</b>ít</td></tr>
<tr><td>v</td><td>w</td><td><b>v</b>oda</td></tr>
<tr><td>z</td><td>stimmhaftes s in „Sonne“</td><td><b>z</b>ima</td></tr>
<tr><td>ě</td><td>je (nach b, p, v, f); ň-e nach n; ď/ť-e nach d, t</td><td>b<b>ě</b>žet, n<b>ě</b>co</td></tr>
<tr><td>ň, ď, ť</td><td>weiches nj, dj, tj</td><td>ko<b>ň</b>, <b>d</b>ívka</td></tr>
</table>
<p>Tipp: <b>di, ti, ni</b> werden automatisch weich gesprochen (wie ďi, ťi, ňi).</p>`,
    en: `<p>Stress is <b>always on the first syllable</b>. An accent (á, é, í, ó, ú/ů, ý) only makes the vowel <b>longer</b>, not stressed.</p>
<table><tr><th>Letter</th><th>sounds like</th><th>Example</th></tr>
<tr><td>c</td><td>ts in "cats"</td><td><b>c</b>esta</td></tr>
<tr><td>č</td><td>ch in "church"</td><td><b>č</b>as</td></tr>
<tr><td>š</td><td>sh</td><td><b>š</b>kola</td></tr>
<tr><td>ž</td><td>s in "measure"</td><td><b>ž</b>ena</td></tr>
<tr><td>ř</td><td>rolled r + ž at the same time</td><td><b>ř</b>eka, dvo<b>ř</b>ák</td></tr>
<tr><td>ch</td><td>ch in Scottish "loch"</td><td><b>ch</b>tít</td></tr>
<tr><td>h</td><td>voiced h</td><td><b>h</b>lava</td></tr>
<tr><td>j</td><td>y in "yes"</td><td><b>j</b>ít</td></tr>
<tr><td>v</td><td>v</td><td><b>v</b>oda</td></tr>
<tr><td>ě</td><td>ye (after b, p, v, f); softens n, d, t before it</td><td>b<b>ě</b>žet, n<b>ě</b>co</td></tr>
<tr><td>ň, ď, ť</td><td>soft ny, dy, ty</td><td>ko<b>ň</b>, <b>d</b>ívka</td></tr>
</table>
<p>Tip: <b>di, ti, ni</b> are always pronounced soft (like ďi, ťi, ňi).</p>`,
  },
  {
    id: "verwechslungen",
    title: { de: "Häufige Verwechslungen", en: "Common confusions" },
    de: `<p><b>tady / tu / zde</b> – alle heißen „hier“. <b>tady</b> ist das normale Alltagswort, <b>tu</b> ist kürzer und genauso umgangssprachlich, <b>zde</b> ist förmlich (Schilder, Behörden). <b>sem</b> heißt „hierher“ (Richtung): <i>Pojď sem!</i></p>
<p><b>jít / jet</b> – <b>jít</b> = zu Fuß gehen, <b>jet</b> = mit einem Fahrzeug fahren. <i>Jdu do školy. Jedu do Prahy.</i></p>
<p><b>jít / chodit</b> – <b>jít</b> = jetzt, einmal, in eine Richtung. <b>chodit</b> = regelmäßig oder hin und her. <i>Jdu do kina. Chodím do kina každý týden.</i></p>
<p><b>vědět / znát</b> – <b>vědět</b> = eine Tatsache wissen, <b>znát</b> = jemanden oder etwas kennen. <i>Vím, kde bydlí. Znám ho.</i></p>
<p><b>moct / umět</b> – <b>moct</b> = können (dürfen, Möglichkeit), <b>umět</b> = können (Fähigkeit). <i>Můžu jít? Umím plavat.</i></p>
<p><b>mít rád / líbit se</b> – <b>mám rád</b> = ich mag (dauerhaft), <b>líbí se mi</b> = es gefällt mir (Eindruck). Frauen sagen <b>mám ráda</b>.</p>`,
    en: `<p><b>tady / tu / zde</b> – all mean "here". <b>tady</b> is the normal everyday word, <b>tu</b> is shorter and just as colloquial, <b>zde</b> is formal (signs, offices). <b>sem</b> means "(to) here" (direction): <i>Pojď sem!</i></p>
<p><b>jít / jet</b> – <b>jít</b> = to go on foot, <b>jet</b> = to go by vehicle. <i>Jdu do školy. Jedu do Prahy.</i></p>
<p><b>jít / chodit</b> – <b>jít</b> = now, once, one direction. <b>chodit</b> = regularly or back and forth. <i>Jdu do kina. Chodím do kina každý týden.</i></p>
<p><b>vědět / znát</b> – <b>vědět</b> = to know a fact, <b>znát</b> = to know someone or something. <i>Vím, kde bydlí. Znám ho.</i></p>
<p><b>moct / umět</b> – <b>moct</b> = can (may, possibility), <b>umět</b> = can (skill). <i>Můžu jít? Umím plavat.</i></p>
<p><b>mít rád / líbit se</b> – <b>mám rád</b> = I like (in general), <b>líbí se mi</b> = I like it (impression). Women say <b>mám ráda</b>.</p>`,
  },
  {
    id: "byt",
    title: { de: "být (sein) und mít (haben)", en: "být (to be) and mít (to have)" },
    de: `<table><tr><th></th><th>být</th><th>verneint</th><th>mít</th></tr>
<tr><td>já</td><td>jsem</td><td>nejsem</td><td>mám</td></tr>
<tr><td>ty</td><td>jsi</td><td>nejsi</td><td>máš</td></tr>
<tr><td>on/ona/ono</td><td>je</td><td>není</td><td>má</td></tr>
<tr><td>my</td><td>jsme</td><td>nejsme</td><td>máme</td></tr>
<tr><td>vy</td><td>jste</td><td>nejste</td><td>máte</td></tr>
<tr><td>oni</td><td>jsou</td><td>nejsou</td><td>mají</td></tr></table>
<p>Das Pronomen lässt man meist weg: <i>Jsem unavený.</i> = Ich bin müde. Verneinung: <b>ne-</b> wird direkt vors Verb geschrieben: <i>nemám, nevím, nechci</i>.</p>`,
    en: `<table><tr><th></th><th>být</th><th>negative</th><th>mít</th></tr>
<tr><td>já</td><td>jsem</td><td>nejsem</td><td>mám</td></tr>
<tr><td>ty</td><td>jsi</td><td>nejsi</td><td>máš</td></tr>
<tr><td>on/ona/ono</td><td>je</td><td>není</td><td>má</td></tr>
<tr><td>my</td><td>jsme</td><td>nejsme</td><td>máme</td></tr>
<tr><td>vy</td><td>jste</td><td>nejste</td><td>máte</td></tr>
<tr><td>oni</td><td>jsou</td><td>nejsou</td><td>mají</td></tr></table>
<p>The pronoun is usually dropped: <i>Jsem unavený.</i> = I'm tired. Negation: <b>ne-</b> is written directly in front of the verb: <i>nemám, nevím, nechci</i>.</p>`,
  },
  {
    id: "praesens",
    title: { de: "Verben im Präsens", en: "Verbs in the present tense" },
    de: `<p>Die meisten Verben folgen einem von vier Mustern:</p>
<table><tr><th></th><th>-at<br>dělat</th><th>-it/-et<br>mluvit</th><th>-ovat<br>pracovat</th><th>-e-<br>číst</th></tr>
<tr><td>já</td><td>dělám</td><td>mluvím</td><td>pracuju</td><td>čtu</td></tr>
<tr><td>ty</td><td>děláš</td><td>mluvíš</td><td>pracuješ</td><td>čteš</td></tr>
<tr><td>on/ona</td><td>dělá</td><td>mluví</td><td>pracuje</td><td>čte</td></tr>
<tr><td>my</td><td>děláme</td><td>mluvíme</td><td>pracujeme</td><td>čteme</td></tr>
<tr><td>vy</td><td>děláte</td><td>mluvíte</td><td>pracujete</td><td>čtete</td></tr>
<tr><td>oni</td><td>dělají</td><td>mluví</td><td>pracujou</td><td>čtou</td></tr></table>
<p>Wichtige Unregelmäßige: <b>jít</b> – jdu, jdeš, jde … jdou · <b>chtít</b> – chci, chceš, chce … chtějí · <b>moct</b> – můžu, můžeš, může … můžou</p>`,
    en: `<p>Most verbs follow one of four patterns:</p>
<table><tr><th></th><th>-at<br>dělat</th><th>-it/-et<br>mluvit</th><th>-ovat<br>pracovat</th><th>-e-<br>číst</th></tr>
<tr><td>já</td><td>dělám</td><td>mluvím</td><td>pracuju</td><td>čtu</td></tr>
<tr><td>ty</td><td>děláš</td><td>mluvíš</td><td>pracuješ</td><td>čteš</td></tr>
<tr><td>on/ona</td><td>dělá</td><td>mluví</td><td>pracuje</td><td>čte</td></tr>
<tr><td>my</td><td>děláme</td><td>mluvíme</td><td>pracujeme</td><td>čteme</td></tr>
<tr><td>vy</td><td>děláte</td><td>mluvíte</td><td>pracujete</td><td>čtete</td></tr>
<tr><td>oni</td><td>dělají</td><td>mluví</td><td>pracujou</td><td>čtou</td></tr></table>
<p>Key irregulars: <b>jít</b> – jdu, jdeš, jde … jdou · <b>chtít</b> – chci, chceš, chce … chtějí · <b>moct</b> – můžu, můžeš, může … můžou</p>`,
  },
  {
    id: "geschlecht",
    title: { de: "Geschlecht und Adjektive", en: "Gender and adjectives" },
    de: `<p>Am Wortende erkennt man meist das Geschlecht:</p>
<ul><li><b>maskulin</b>: endet auf Konsonant – <i>dům, stůl, pes</i></li>
<li><b>feminin</b>: endet auf -a (oft auch -e, -ost) – <i>žena, ulice, radost</i></li>
<li><b>neutrum</b>: endet auf -o, -e, -í – <i>město, moře, nádraží</i></li></ul>
<p>Adjektive passen sich an: <b>dobrý</b> muž · <b>dobrá</b> žena · <b>dobré</b> město. Adjektive auf -í bleiben gleich: <i>moderní dům, moderní žena</i>.</p>`,
    en: `<p>The ending usually tells you the gender:</p>
<ul><li><b>masculine</b>: ends in a consonant – <i>dům, stůl, pes</i></li>
<li><b>feminine</b>: ends in -a (often -e, -ost) – <i>žena, ulice, radost</i></li>
<li><b>neuter</b>: ends in -o, -e, -í – <i>město, moře, nádraží</i></li></ul>
<p>Adjectives agree: <b>dobrý</b> muž · <b>dobrá</b> žena · <b>dobré</b> město. Adjectives in -í stay the same: <i>moderní dům, moderní žena</i>.</p>`,
  },
  {
    id: "faelle",
    title: { de: "Die 7 Fälle", en: "The 7 cases" },
    de: `<p>Nomen ändern ihre Endung je nach Rolle im Satz. Merkhilfe sind die Fragen und typischen Präpositionen:</p>
<table><tr><th>Fall</th><th>Frage</th><th>wann?</th><th>žena</th><th>hrad</th><th>město</th></tr>
<tr><td>1 Nominativ</td><td>kdo? co?</td><td>Subjekt</td><td>žena</td><td>hrad</td><td>město</td></tr>
<tr><td>2 Genitiv</td><td>koho? čeho?</td><td>bez, do, od, z, u</td><td>ženy</td><td>hradu</td><td>města</td></tr>
<tr><td>3 Dativ</td><td>komu? čemu?</td><td>k, díky, proti</td><td>ženě</td><td>hradu</td><td>městu</td></tr>
<tr><td>4 Akkusativ</td><td>koho? co?</td><td>Objekt; pro, na (wohin)</td><td>ženu</td><td>hrad</td><td>město</td></tr>
<tr><td>5 Vokativ</td><td>–</td><td>Anrede</td><td>ženo!</td><td>hrade!</td><td>město!</td></tr>
<tr><td>6 Lokativ</td><td>o kom? o čem?</td><td>v, na (wo), o, po</td><td>ženě</td><td>hradě</td><td>městě</td></tr>
<tr><td>7 Instrumental</td><td>kým? čím?</td><td>s, před, za, mezi</td><td>ženou</td><td>hradem</td><td>městem</td></tr></table>
<p>Beispiele: <i>Jdu <b>do města</b>.</i> (2) · <i>Bydlím <b>ve městě</b>.</i> (6) · <i>Mluvím <b>s ženou</b>.</i> (7) · <i>Vidím <b>ženu</b>.</i> (4)</p>
<p>Tipp: Lern die Fälle nicht auswendig, sondern präge dir ganze Sätze ein. Die Sätze des Tages helfen dabei.</p>`,
    en: `<p>Nouns change their ending depending on their role in the sentence. Use the questions and typical prepositions as a guide:</p>
<table><tr><th>Case</th><th>Question</th><th>when?</th><th>žena</th><th>hrad</th><th>město</th></tr>
<tr><td>1 Nominative</td><td>kdo? co?</td><td>subject</td><td>žena</td><td>hrad</td><td>město</td></tr>
<tr><td>2 Genitive</td><td>koho? čeho?</td><td>bez, do, od, z, u</td><td>ženy</td><td>hradu</td><td>města</td></tr>
<tr><td>3 Dative</td><td>komu? čemu?</td><td>k, díky, proti</td><td>ženě</td><td>hradu</td><td>městu</td></tr>
<tr><td>4 Accusative</td><td>koho? co?</td><td>object; pro, na (to where)</td><td>ženu</td><td>hrad</td><td>město</td></tr>
<tr><td>5 Vocative</td><td>–</td><td>addressing</td><td>ženo!</td><td>hrade!</td><td>město!</td></tr>
<tr><td>6 Locative</td><td>o kom? o čem?</td><td>v, na (where), o, po</td><td>ženě</td><td>hradě</td><td>městě</td></tr>
<tr><td>7 Instrumental</td><td>kým? čím?</td><td>s, před, za, mezi</td><td>ženou</td><td>hradem</td><td>městem</td></tr></table>
<p>Examples: <i>Jdu <b>do města</b>.</i> (2) · <i>Bydlím <b>ve městě</b>.</i> (6) · <i>Mluvím <b>s ženou</b>.</i> (7) · <i>Vidím <b>ženu</b>.</i> (4)</p>
<p>Tip: don't memorise the cases as tables; learn whole sentences. The sentences of the day help with that.</p>`,
  },
  {
    id: "zeiten",
    title: { de: "Vergangenheit und Zukunft", en: "Past and future" },
    de: `<p><b>Vergangenheit</b>: Verb auf <b>-l</b> (Frau: -la, Plural: -li) + Form von být (nur bei ich, du, wir, ihr):</p>
<table><tr><td>já</td><td>dělal(a) jsem</td></tr><tr><td>ty</td><td>dělal(a) jsi</td></tr><tr><td>on / ona</td><td>dělal / dělala</td></tr>
<tr><td>my</td><td>dělali jsme</td></tr><tr><td>vy</td><td>dělali jste</td></tr><tr><td>oni</td><td>dělali</td></tr></table>
<p><b>Zukunft</b>: <b>budu, budeš, bude, budeme, budete, budou</b> + Infinitiv: <i>Budu pracovat.</i> = Ich werde arbeiten.</p>
<p><b>Aspekt</b>: Viele Verben gibt es doppelt. <b>Unvollendet</b> (Vorgang, Wiederholung): <i>dělat, psát, kupovat</i>. <b>Vollendet</b> (einmal, abgeschlossen): <i>udělat, napsat, koupit</i>. Achtung: Vollendete Verben im Präsens bedeuten Zukunft: <i>Napíšu ti.</i> = Ich werde dir schreiben. Mit <i>budu</i> stehen nur unvollendete Verben.</p>`,
    en: `<p><b>Past</b>: verb in <b>-l</b> (women: -la, plural: -li) + a form of být (only for I, you, we, you pl.):</p>
<table><tr><td>já</td><td>dělal(a) jsem</td></tr><tr><td>ty</td><td>dělal(a) jsi</td></tr><tr><td>on / ona</td><td>dělal / dělala</td></tr>
<tr><td>my</td><td>dělali jsme</td></tr><tr><td>vy</td><td>dělali jste</td></tr><tr><td>oni</td><td>dělali</td></tr></table>
<p><b>Future</b>: <b>budu, budeš, bude, budeme, budete, budou</b> + infinitive: <i>Budu pracovat.</i> = I will work.</p>
<p><b>Aspect</b>: many verbs come in pairs. <b>Imperfective</b> (process, repetition): <i>dělat, psát, kupovat</i>. <b>Perfective</b> (once, completed): <i>udělat, napsat, koupit</i>. Note: perfective verbs in the present tense mean future: <i>Napíšu ti.</i> = I'll write to you. Only imperfective verbs go with <i>budu</i>.</p>`,
  },
  {
    id: "pronomen",
    title: { de: "Pronomen und Fragewörter", en: "Pronouns and question words" },
    de: `<p><b>já</b> ich · <b>ty</b> du · <b>on/ona/ono</b> er/sie/es · <b>my</b> wir · <b>vy</b> ihr / Sie · <b>oni</b> sie</p>
<p>Besitz: <b>můj</b> mein · <b>tvůj</b> dein · <b>jeho</b> sein · <b>její</b> ihr · <b>náš</b> unser · <b>váš</b> euer/Ihr · <b>jejich</b> ihr (Plural)</p>
<p>Fragen: <b>kdo</b> wer · <b>co</b> was · <b>kde</b> wo · <b>kam</b> wohin · <b>odkud</b> woher · <b>kdy</b> wann · <b>proč</b> warum · <b>jak</b> wie · <b>kolik</b> wie viel · <b>který</b> welcher</p>
<p><b>Sie</b>-Form: <b>vy</b> + 2. Person Plural: <i>Máte čas?</i> = Haben Sie Zeit?</p>`,
    en: `<p><b>já</b> I · <b>ty</b> you · <b>on/ona/ono</b> he/she/it · <b>my</b> we · <b>vy</b> you (pl./formal) · <b>oni</b> they</p>
<p>Possessive: <b>můj</b> my · <b>tvůj</b> your · <b>jeho</b> his · <b>její</b> her · <b>náš</b> our · <b>váš</b> your (pl./formal) · <b>jejich</b> their</p>
<p>Questions: <b>kdo</b> who · <b>co</b> what · <b>kde</b> where · <b>kam</b> where to · <b>odkud</b> where from · <b>kdy</b> when · <b>proč</b> why · <b>jak</b> how · <b>kolik</b> how much · <b>který</b> which</p>
<p>Formal "you": <b>vy</b> + 2nd person plural: <i>Máte čas?</i> = Do you have time?</p>`,
  },
];
