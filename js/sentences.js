// Wichtige Alltagssätze. Format: tschechisch|deutsch|englisch
// Reihenfolge = Reihenfolge, in der sie als „Satz des Tages“ freigeschaltet werden.
const SENTENCES_RAW = `Dobrý den!|Guten Tag!|Hello! (formal)
Ahoj, jak se máš?|Hallo, wie geht es dir?|Hi, how are you?
Mám se dobře, děkuju.|Mir geht es gut, danke.|I'm fine, thank you.
Jak se jmenuješ?|Wie heißt du?|What's your name?
Jmenuju se Jan.|Ich heiße Jan.|My name is Jan.
Těší mě.|Freut mich.|Nice to meet you.
Odkud jsi?|Woher kommst du?|Where are you from?
Jsem z Německa.|Ich komme aus Deutschland.|I'm from Germany.
Mluvíte anglicky?|Sprechen Sie Englisch?|Do you speak English?
Mluvím jen trochu česky.|Ich spreche nur ein bisschen Tschechisch.|I only speak a little Czech.
Nerozumím.|Ich verstehe nicht.|I don't understand.
Můžete to zopakovat, prosím?|Können Sie das bitte wiederholen?|Can you repeat that, please?
Mluvte pomaleji, prosím.|Sprechen Sie bitte langsamer.|Please speak more slowly.
Co to znamená?|Was bedeutet das?|What does that mean?
Jak se řekne česky „danke“?|Wie sagt man „danke“ auf Tschechisch?|How do you say "thank you" in Czech?
Děkuju moc!|Vielen Dank!|Thank you very much!
Není zač.|Gern geschehen.|You're welcome.
Promiňte.|Entschuldigung.|Excuse me. / Sorry.
To nevadí.|Das macht nichts.|That's alright.
Prosím.|Bitte.|Please. / Here you are.
Ano, samozřejmě.|Ja, natürlich.|Yes, of course.
Ne, děkuju.|Nein, danke.|No, thank you.
Nevím.|Ich weiß nicht.|I don't know.
Myslím, že ano.|Ich glaube schon.|I think so.
To je pravda.|Das stimmt.|That's true.
Máš pravdu.|Du hast recht.|You're right.
Kde je nádraží?|Wo ist der Bahnhof?|Where is the train station?
Kde je záchod?|Wo ist die Toilette?|Where is the toilet?
Je to daleko?|Ist das weit?|Is it far?
Jděte rovně a pak doleva.|Gehen Sie geradeaus und dann nach links.|Go straight and then left.
Kolik to stojí?|Wie viel kostet das?|How much does it cost?
To je moc drahé.|Das ist zu teuer.|That's too expensive.
Můžu platit kartou?|Kann ich mit Karte zahlen?|Can I pay by card?
Jedno pivo, prosím.|Ein Bier, bitte.|One beer, please.
Chtěl bych kávu s mlékem.|Ich hätte gern einen Kaffee mit Milch.|I'd like a coffee with milk.
Zaplatíme, prosím.|Wir möchten bitte zahlen.|The bill, please.
Dobrou chuť!|Guten Appetit!|Enjoy your meal!
Na zdraví!|Prost! / Gesundheit!|Cheers! / Bless you!
Mám hlad.|Ich habe Hunger.|I'm hungry.
Mám žízeň.|Ich habe Durst.|I'm thirsty.
To je moc dobré!|Das ist sehr lecker!|That's very good!
Kolik je hodin?|Wie spät ist es?|What time is it?
Je osm hodin.|Es ist acht Uhr.|It's eight o'clock.
Uvidíme se zítra.|Wir sehen uns morgen.|See you tomorrow.
Na shledanou!|Auf Wiedersehen!|Goodbye!
Dobrou noc!|Gute Nacht!|Good night!
Dobré ráno!|Guten Morgen!|Good morning!
Mějte se hezky!|Machen Sie es gut!|Have a nice day!
Co děláš?|Was machst du?|What are you doing?
Pracuju doma.|Ich arbeite zu Hause.|I work from home.
Učím se česky.|Ich lerne Tschechisch.|I'm learning Czech.
Čeština je těžká, ale krásná.|Tschechisch ist schwer, aber schön.|Czech is difficult but beautiful.
Kde bydlíš?|Wo wohnst du?|Where do you live?
Bydlím v Praze.|Ich wohne in Prag.|I live in Prague.
Mám bratra a sestru.|Ich habe einen Bruder und eine Schwester.|I have a brother and a sister.
Máš rád hudbu?|Magst du Musik?|Do you like music?
Mám rád dobré jídlo.|Ich mag gutes Essen.|I like good food.
Líbí se mi to.|Das gefällt mir.|I like it.
To se mi nelíbí.|Das gefällt mir nicht.|I don't like that.
Chci jít domů.|Ich will nach Hause gehen.|I want to go home.
Musím jít.|Ich muss gehen.|I have to go.
Počkej chvilku!|Warte kurz!|Wait a moment!
Pojď sem!|Komm her!|Come here!
Pomoc!|Hilfe!|Help!
Můžete mi pomoct?|Können Sie mir helfen?|Can you help me?
Je mi zima.|Mir ist kalt.|I'm cold.
Dnes je hezky.|Heute ist schönes Wetter.|The weather is nice today.
Prší.|Es regnet.|It's raining.
Jsem unavený.|Ich bin müde.|I'm tired.
Jsem moc rád.|Ich freue mich sehr.|I'm very glad.
To je skvělý nápad!|Das ist eine tolle Idee!|That's a great idea!
Nemám čas.|Ich habe keine Zeit.|I don't have time.
Máš chvilku?|Hast du kurz Zeit?|Do you have a minute?
Co se stalo?|Was ist passiert?|What happened?
Všechno je v pořádku.|Alles ist in Ordnung.|Everything is fine.
Nedělej si starosti.|Mach dir keine Sorgen.|Don't worry.
Je mi to jedno.|Das ist mir egal.|I don't care.
Kam jdeš?|Wohin gehst du?|Where are you going?
Jdu do obchodu.|Ich gehe in den Laden.|I'm going to the shop.
Jedu vlakem do Brna.|Ich fahre mit dem Zug nach Brünn.|I'm going to Brno by train.
V kolik hodin to začíná?|Um wie viel Uhr fängt es an?|What time does it start?
Zavolám ti zítra.|Ich rufe dich morgen an.|I'll call you tomorrow.
Napiš mi zprávu.|Schreib mir eine Nachricht.|Send me a message.
Jaké je tvoje číslo?|Wie ist deine Nummer?|What's your number?
Máte volný stůl?|Haben Sie einen freien Tisch?|Do you have a free table?
Co doporučujete?|Was empfehlen Sie?|What do you recommend?
Bez masa, prosím.|Ohne Fleisch, bitte.|Without meat, please.
Ještě jednou, prosím.|Noch einmal, bitte.|Once more, please.
Kde můžu koupit lístek?|Wo kann ich eine Fahrkarte kaufen?|Where can I buy a ticket?
Jede tenhle autobus do centra?|Fährt dieser Bus ins Zentrum?|Does this bus go to the centre?
Je tady volno?|Ist hier frei?|Is this seat free?
Můžu tady parkovat?|Kann ich hier parken?|Can I park here?
Hledám lékárnu.|Ich suche eine Apotheke.|I'm looking for a pharmacy.
Bolí mě hlava.|Ich habe Kopfschmerzen.|I have a headache.
Potřebuju doktora.|Ich brauche einen Arzt.|I need a doctor.
Mám rezervaci na jméno Novák.|Ich habe eine Reservierung auf den Namen Novák.|I have a reservation under the name Novák.
Kdy je snídaně?|Wann gibt es Frühstück?|When is breakfast?
Jaké je heslo na wifi?|Wie lautet das WLAN-Passwort?|What's the wifi password?
Mám dotaz.|Ich habe eine Frage.|I have a question.
To je dobrá otázka.|Das ist eine gute Frage.|That's a good question.
Nevím, co mám dělat.|Ich weiß nicht, was ich tun soll.|I don't know what to do.
Zkusím to.|Ich versuche es.|I'll try.
Už to chápu.|Jetzt verstehe ich es.|Now I get it.
Úplně jsem to zapomněl.|Das habe ich völlig vergessen.|I completely forgot.
Nemůžu najít klíče.|Ich finde die Schlüssel nicht.|I can't find the keys.
Mám dobrou náladu.|Ich habe gute Laune.|I'm in a good mood.
Těším se na víkend.|Ich freue mich aufs Wochenende.|I'm looking forward to the weekend.
Co děláš o víkendu?|Was machst du am Wochenende?|What are you doing at the weekend?
Půjdeme na pivo?|Gehen wir auf ein Bier?|Shall we go for a beer?
Rád bych tě znovu viděl.|Ich würde dich gern wiedersehen.|I'd like to see you again.
Všechno nejlepší k narozeninám!|Alles Gute zum Geburtstag!|Happy birthday!
Veselé Vánoce!|Frohe Weihnachten!|Merry Christmas!
Hodně štěstí!|Viel Glück!|Good luck!
To je škoda.|Das ist schade.|That's a pity.
Nemáš zač.|Keine Ursache.|Don't mention it.
Jak se to píše?|Wie schreibt man das?|How do you spell that?
Můžeš mi to ukázat?|Kannst du mir das zeigen?|Can you show me?
Já taky.|Ich auch.|Me too.
Já ne.|Ich nicht.|Not me.
Proč ne?|Warum nicht?|Why not?
Je to možné.|Das ist möglich.|It's possible.
To je jasné.|Das ist klar.|That's clear.
Mluvíš moc rychle.|Du sprichst sehr schnell.|You speak very fast.
Každý den se učím nová slova.|Jeden Tag lerne ich neue Wörter.|Every day I learn new words.`;

const SENTENCES = SENTENCES_RAW.split("\n").map((line, i) => {
  const [cz, de, en] = line.split("|");
  return { id: "s" + (i + 1), cz, de, en };
});

// Dieselben Sätze für den Kurs „Deutsch lernen“ (Ziel: Deutsch, Übersetzung: Tschechisch/Englisch).
// Ein paar Sätze passen wir an, damit sie aus Sicht einer Tschechin stimmen.
const SENTENCES_DE_FIX = {
  s8: ["Ich komme aus Tschechien.", "Jsem z Česka.", "I'm from Czechia."],
  s10: ["Ich spreche nur ein bisschen Deutsch.", "Mluvím jen trochu německy.", "I only speak a little German."],
  s15: ["Wie sagt man „děkuju“ auf Deutsch?", "Jak se řekne německy „děkuju“?", "How do you say \"thank you\" in German?"],
  s51: ["Ich lerne Deutsch.", "Učím se německy.", "I'm learning German."],
  s52: ["Deutsch ist schwer, aber schön.", "Němčina je těžká, ale krásná.", "German is difficult but beautiful."],
};
const SENTENCES_DE = SENTENCES.map((s) => {
  const f = SENTENCES_DE_FIX[s.id];
  return f ? { id: "d" + s.id.slice(1), tg: f[0], cs: f[1], en: f[2] } : { id: "d" + s.id.slice(1), tg: s.de, cs: s.cz, en: s.en };
});
SENTENCES.forEach((s) => { s.tg = s.cz; });
