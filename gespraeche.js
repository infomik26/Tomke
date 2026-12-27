// Alltagsgespräche A1/A2.
// Je Runde: [Partner englisch, Partner deutsch, deine Aufgabe, "Antwort|weitere gültige Antworten"]
const GESPRAECHE=[
{t:"Sich kennenlernen",n:"A1",e:"👋",r:[
["Hello! What is your name?","Hallo! Wie heißt du?","Sag, dass du Tomke heißt.","My name is Tomke.|I am Tomke.|Hello, my name is Tomke.|Hi, I am Tomke."],
["Nice to meet you. Where are you from?","Freut mich. Woher kommst du?","Sag, dass du aus Deutschland kommst.","I am from Germany.|I come from Germany."],
["Where do you live now?","Wo wohnst du jetzt?","Sag, dass du in Schweden wohnst.","I live in Sweden.|I live in Sweden now.|Now I live in Sweden."],
["Do you speak English?","Sprichst du Englisch?","Sag: Ja, ein bisschen.","Yes, a little.|Yes, a little bit.|Yes, I speak a little English.|Yes, I do a little."],
["Great! See you later.","Super! Bis später.","Verabschiede dich: Tschüss, bis später.","Bye, see you later.|Goodbye, see you later.|See you later.|Bye, see you."]]},
{t:"Im Café",n:"A1",e:"☕",r:[
["Good morning! What would you like?","Guten Morgen! Was hätten Sie gern?","Sag, dass du gern einen Tee hättest.","I would like a tea, please.|I would like a cup of tea, please.|A tea, please.|Can I have a tea, please?"],
["With milk?","Mit Milch?","Sag: Nein, danke.","No, thank you.|No, thanks."],
["Would you like something to eat?","Möchten Sie etwas essen?","Sag: Ja, ein Stück Kuchen, bitte.","Yes, a piece of cake, please.|Yes, I would like a piece of cake, please."],
["That is five pounds, please.","Das macht fünf Pfund, bitte.","Frag, ob du mit Karte bezahlen kannst.","Can I pay by card?|Can I pay with card?|Can I pay by card, please?|Can I pay with a card?"],
["Of course. Enjoy your tea!","Natürlich. Lassen Sie sich den Tee schmecken!","Bedanke dich.","Thank you.|Thanks.|Thank you very much."]]},
{t:"Beim Einkaufen",n:"A1",e:"🛍️",r:[
["Hello, can I help you?","Hallo, kann ich Ihnen helfen?","Sag, dass du ein T-Shirt suchst.","Yes, I am looking for a T-shirt.|I am looking for a T-shirt."],
["What size are you?","Welche Größe haben Sie?","Sag, dass du Größe M hast.","I am size M.|I am a medium.|Size M, please.|Medium, please."],
["Here is a blue one. Do you like it?","Hier ist ein blaues. Gefällt es Ihnen?","Sag: Ja, ich mag es.","Yes, I like it.|Yes, I do.|Yes, I like it very much."],
["Would you like to try it on?","Möchten Sie es anprobieren?","Frag, wo die Umkleidekabine ist.","Where is the changing room?|Yes, where is the changing room?|Where is the fitting room?"],
["It is over there, on the left.","Dort drüben, links.","Bedanke dich.","Thank you.|Thanks.|Thank you very much."]]},
{t:"Nach dem Weg fragen",n:"A1",e:"🗺️",r:[
["You look lost. Can I help you?","Du siehst aus, als hättest du dich verlaufen. Kann ich helfen?","Frag: Wo ist der Bahnhof?","Where is the station, please?|Yes, where is the station?|Where is the train station?"],
["Go straight on and then turn right.","Geh geradeaus und dann rechts.","Frag, ob es weit ist.","Is it far?|Is it far from here?"],
["No, it is about five minutes.","Nein, ungefähr fünf Minuten.","Frag, ob du zu Fuß gehen kannst.","Can I walk there?|Can I walk?|Can I go on foot?"],
["Yes, it is a nice walk.","Ja, es ist ein schöner Spaziergang.","Bedanke dich für die Hilfe.","Thank you for your help.|Thanks for your help."],
["You are welcome. Goodbye!","Gern geschehen. Auf Wiedersehen!","Verabschiede dich.","Goodbye.|Bye.|Goodbye, have a nice day."]]},
{t:"Über die Familie",n:"A1",e:"👨‍👩‍👧",r:[
["Do you have any brothers or sisters?","Hast du Geschwister?","Sag, dass du eine Schwester hast.","Yes, I have a sister.|I have a sister.|Yes, I have one sister."],
["How old is she?","Wie alt ist sie?","Sag, dass sie zehn Jahre alt ist.","She is ten years old.|She is ten.|She is 10.|She is 10 years old."],
["Do you have a pet?","Hast du ein Haustier?","Sag: Ja, wir haben eine Katze.","Yes, we have a cat.|Yes, we have got a cat."],
["What is its name?","Wie heißt sie?","Sag, dass sie Luna heißt.","Her name is Luna.|Its name is Luna.|It is called Luna.|She is called Luna."],
["That is a lovely name!","Das ist ein schöner Name!","Sag: Danke, das finde ich auch.","Thank you, I think so too.|Thanks, I think so too."]]},
{t:"Die Uhrzeit",n:"A1",e:"🕒",r:[
["Excuse me, what time is it?","Entschuldige, wie spät ist es?","Sag, dass es drei Uhr ist.","It is three o'clock.|It is three.|It is 3 o'clock."],
["When does the bus come?","Wann kommt der Bus?","Sag, dass er um halb vier kommt.","It comes at half past three.|At half past three.|The bus comes at half past three."],
["Are you waiting for the bus too?","Wartest du auch auf den Bus?","Sag: Ja, ich fahre in die Stadt.","Yes, I am going to town.|Yes, I am going into town.|Yes, I am going to the city."],
["Is the bus usually on time?","Ist der Bus normalerweise pünktlich?","Sag: Nein, er ist oft zu spät.","No, it is often late.|No, the bus is often late."],
["Oh no! Here it comes now.","Oh nein! Da kommt er ja.","Wünsche einen schönen Tag.","Have a nice day.|Have a good day."]]},
{t:"Beim Essen zu Hause",n:"A1",e:"🍝",r:[
["Dinner is ready! Are you hungry?","Das Essen ist fertig! Hast du Hunger?","Sag: Ja, ich habe großen Hunger.","Yes, I am very hungry.|Yes, I am really hungry."],
["We have pasta today. Do you like it?","Heute gibt es Nudeln. Magst du sie?","Sag: Ja, ich liebe Nudeln.","Yes, I love pasta.|Yes, I love it."],
["Can you set the table, please?","Kannst du bitte den Tisch decken?","Sag: Ja, natürlich.","Yes, of course.|Of course.|Yes, sure.|Sure."],
["What would you like to drink?","Was möchtest du trinken?","Sag, dass du Wasser möchtest.","I would like some water, please.|I would like water, please.|Water, please.|Some water, please."],
["How is the food?","Wie schmeckt das Essen?","Sag, dass es köstlich ist.","It is delicious.|It is very good.|The food is delicious."]]},
{t:"Das Wetter",n:"A1",e:"🌦️",r:[
["What is the weather like today?","Wie ist das Wetter heute?","Sag, dass es regnet.","It is raining.|It is rainy.|It is raining today."],
["Is it cold outside?","Ist es draußen kalt?","Sag: Ja, sehr kalt.","Yes, it is very cold.|Yes, very cold."],
["Do you like winter?","Magst du den Winter?","Sag: Nein, ich mag den Sommer lieber.","No, I like summer better.|No, I prefer summer.|No, I like summer more."],
["What do you do when it rains?","Was machst du, wenn es regnet?","Sag, dass du ein Buch liest.","I read a book.|When it rains, I read a book."],
["Good idea. Don't forget your umbrella!","Gute Idee. Vergiss deinen Schirm nicht!","Bedanke dich.","Thank you.|Thanks."]]},
{t:"In der Schule",n:"A1",e:"🏫",r:[
["Hi, are you new here?","Hallo, bist du neu hier?","Sag: Ja, das ist mein erster Tag.","Yes, it is my first day.|Yes, this is my first day."],
["What is your favourite subject?","Was ist dein Lieblingsfach?","Sag, dass dein Lieblingsfach Englisch ist.","My favourite subject is English.|It is English."],
["We have maths now. Do you have a pen?","Wir haben jetzt Mathe. Hast du einen Stift?","Sag: Nein, kannst du mir einen leihen?","No, can you lend me one?|No, can you lend me a pen?|No, could you lend me a pen?"],
["Sure, here you are.","Klar, bitte schön.","Bedanke dich sehr.","Thank you very much.|Thanks a lot.|Thank you so much."],
["Do you want to have lunch with me?","Willst du mit mir zu Mittag essen?","Sag: Ja, gern.","Yes, I would love to.|Yes, I would like to.|Yes, please."]]},
{t:"Am Telefon",n:"A1",e:"📞",r:[
["Hello, this is Sam. Who is speaking?","Hallo, hier ist Sam. Wer spricht da?","Sag, dass hier Tomke ist.","This is Tomke.|Hello, this is Tomke.|It is Tomke.|Hi Sam, it is Tomke."],
["Hi Tomke! What are you doing?","Hallo Tomke! Was machst du gerade?","Sag, dass du Englisch lernst.","I am learning English."],
["Do you want to meet today?","Wollen wir uns heute treffen?","Sag: Ja, wann?","Yes, when?|Yes, what time?|Yes. When shall we meet?"],
["At five o'clock in the park?","Um fünf Uhr im Park?","Sag: Das passt gut.","That is fine.|That sounds good.|That is good for me.|Sounds good."],
["Great, see you then!","Super, bis dann!","Sag: Bis dann.","See you then.|See you.|Bye, see you then."]]},
{t:"Beim Arzt",n:"A2",e:"🩺",r:[
["Good afternoon. What is the matter?","Guten Tag. Was fehlt Ihnen?","Sag, dass du Halsschmerzen hast.","I have a sore throat.|I have got a sore throat."],
["How long have you had it?","Wie lange haben Sie das schon?","Sag: Seit zwei Tagen.","For two days.|I have had it for two days.|Since two days ago."],
["Do you have a temperature too?","Haben Sie auch Fieber?","Sag: Ja, ich glaube schon.","Yes, I think so.|I think so."],
["You should stay in bed and drink a lot.","Sie sollten im Bett bleiben und viel trinken.","Frag, ob du Medizin brauchst.","Do I need any medicine?|Do I need medicine?|Do I need some medicine?"],
["No, just rest. Get well soon!","Nein, nur Ruhe. Gute Besserung!","Bedanke dich und verabschiede dich.","Thank you, goodbye.|Thanks, bye.|Thank you very much, goodbye."]]},
{t:"Im Hotel",n:"A2",e:"🏨",r:[
["Good evening. How can I help you?","Guten Abend. Wie kann ich helfen?","Sag, dass du ein Zimmer reserviert hast.","I have booked a room.|I have a reservation.|I booked a room."],
["What name is it, please?","Auf welchen Namen, bitte?","Sag, dass dein Name Tomke ist.","My name is Tomke.|It is Tomke.|The name is Tomke."],
["How many nights are you staying?","Wie viele Nächte bleiben Sie?","Sag: Drei Nächte.","Three nights.|I am staying for three nights.|For three nights."],
["Here is your key. Room twelve.","Hier ist Ihr Schlüssel. Zimmer zwölf.","Frag, wann es Frühstück gibt.","What time is breakfast?|When is breakfast?"],
["From seven until ten.","Von sieben bis zehn.","Sag: Super, vielen Dank.","Great, thank you very much.|Great, thank you.|Great, thanks a lot."]]},
{t:"Am Bahnhof",n:"A2",e:"🚉",r:[
["Next, please! Where would you like to go?","Der Nächste, bitte! Wohin möchten Sie?","Sag, dass du eine Fahrkarte nach London möchtest.","I would like a ticket to London, please.|A ticket to London, please.|Can I have a ticket to London, please?"],
["Single or return?","Einfach oder hin und zurück?","Sag: Hin und zurück, bitte.","Return, please.|A return, please.|A return ticket, please."],
["That is thirty pounds.","Das macht dreißig Pfund.","Frag, wann der nächste Zug fährt.","When does the next train leave?|What time is the next train?|When is the next train?"],
["At quarter past nine.","Um Viertel nach neun.","Frag, von welchem Gleis.","Which platform is it?|Which platform?|From which platform?|Which platform does it leave from?"],
["Platform two. Have a good trip!","Gleis zwei. Gute Reise!","Bedanke dich.","Thank you.|Thanks.|Thank you very much."]]},
{t:"Wochenende erzählen",n:"A2",e:"🌳",r:[
["How was your weekend?","Wie war dein Wochenende?","Sag, dass es toll war.","It was great.|It was very good.|My weekend was great."],
["What did you do?","Was hast du gemacht?","Sag, dass du deine Großmutter besucht hast.","I visited my grandmother.|I visited my grandma."],
["Did you stay there all day?","Bist du den ganzen Tag geblieben?","Sag: Nein, nur am Nachmittag.","No, only in the afternoon.|No, just in the afternoon.|No, I only stayed in the afternoon."],
["And what did you do on Sunday?","Und was hast du am Sonntag gemacht?","Sag, dass du schwimmen gegangen bist.","I went swimming.|On Sunday I went swimming."],
["That sounds like fun. I stayed at home.","Das klingt lustig. Ich war zu Hause.","Frag, was er oder sie zu Hause gemacht hat.","What did you do at home?"]]},
{t:"Sich verabreden",n:"A2",e:"🎬",r:[
["Are you free on Friday evening?","Hast du am Freitagabend Zeit?","Sag: Ja, warum?","Yes, why?|Yes, I am. Why?"],
["Would you like to go to the cinema?","Möchtest du ins Kino gehen?","Sag: Gern. Welchen Film?","I would love to. Which film?|Yes, I would love to. Which film?|Sure. Which film?|Yes. What film?"],
["There is a new comedy. Do you like comedies?","Es gibt eine neue Komödie. Magst du Komödien?","Sag: Ja, ich mag lustige Filme.","Yes, I like funny films.|Yes, I like funny movies."],
["It starts at eight. Shall we meet before?","Er beginnt um acht. Treffen wir uns vorher?","Schlag vor, sich um sieben am Kino zu treffen.","Let's meet at the cinema at seven.|Let's meet at seven at the cinema.|Shall we meet at the cinema at seven?"],
["Perfect. I will buy the tickets.","Perfekt. Ich kaufe die Karten.","Sag, dass du dich darauf freust.","I am looking forward to it."]]},
{t:"Ein Problem melden",n:"A2",e:"🔧",r:[
["Reception, can I help you?","Rezeption, kann ich helfen?","Sag, dass die Dusche nicht funktioniert.","The shower doesn't work.|The shower is not working.|My shower doesn't work."],
["I am very sorry. Is there hot water?","Das tut mir sehr leid. Gibt es warmes Wasser?","Sag: Nein, nur kaltes.","No, only cold water.|No, there is only cold water.|No, only cold."],
["I will send someone. What is your room number?","Ich schicke jemanden. Ihre Zimmernummer?","Sag: Zimmer zwölf.","Room twelve.|It is room twelve.|My room number is twelve.|Room 12."],
["He will be there in ten minutes.","Er ist in zehn Minuten da.","Sag, dass du warten wirst.","I will wait.|OK, I will wait.|Okay, I will wait."],
["Thank you for your patience.","Danke für Ihre Geduld.","Sag: Kein Problem.","No problem.|That is no problem."]]},
{t:"Über Hobbys",n:"A2",e:"🎨",r:[
["What do you like doing in your free time?","Was machst du gern in der Freizeit?","Sag, dass du gern liest.","I like reading.|I enjoy reading.|I like to read."],
["Do you do any sport?","Machst du Sport?","Sag: Ja, ich gehe zweimal pro Woche schwimmen.","Yes, I go swimming twice a week.|I go swimming twice a week."],
["Can you play an instrument?","Spielst du ein Instrument?","Sag: Nein, aber ich möchte Gitarre lernen.","No, but I would like to learn the guitar.|No, but I want to learn the guitar.|No, but I would like to learn guitar."],
["I play the guitar. I could show you.","Ich spiele Gitarre. Ich könnte es dir zeigen.","Sag: Das wäre toll.","That would be great.|That would be nice.|That would be fantastic."],
["How about next week?","Wie wäre es nächste Woche?","Sag: Ja, am Montag habe ich Zeit.","Yes, I am free on Monday.|Yes, I have time on Monday."]]},
{t:"Im Restaurant",n:"A2",e:"🍽️",r:[
["Good evening. Do you have a reservation?","Guten Abend. Haben Sie reserviert?","Sag: Nein. Haben Sie einen Tisch für zwei?","No. Do you have a table for two?|No, do you have a table for two people?"],
["Yes, by the window. Here is the menu.","Ja, am Fenster. Hier ist die Karte.","Frag, was er empfehlen kann.","What can you recommend?|What do you recommend?|What would you recommend?"],
["The fish is very good today.","Der Fisch ist heute sehr gut.","Sag, dass du den Fisch nimmst.","I will have the fish, please.|I will take the fish.|I would like the fish, please."],
["Was everything all right?","War alles in Ordnung?","Sag, dass das Essen ausgezeichnet war.","The food was excellent.|Yes, the food was excellent."],
["Would you like anything else?","Darf es noch etwas sein?","Sag: Nein danke, nur die Rechnung.","No, thank you. Just the bill, please.|No thanks, just the bill, please.|Just the bill, please."]]},
{t:"Am Flughafen",n:"A2",e:"✈️",r:[
["Good morning. Can I see your passport, please?","Guten Morgen. Darf ich Ihren Pass sehen?","Sag: Hier, bitte.","Here you are.|Yes, here you are.|Here it is."],
["How many bags do you have?","Wie viele Gepäckstücke haben Sie?","Sag, dass du einen Koffer hast.","I have one suitcase.|I have a suitcase.|Just one suitcase."],
["Would you like a window seat?","Möchten Sie einen Fensterplatz?","Sag: Ja, bitte.","Yes, please.|Yes, please, a window seat."],
["Boarding starts at ten o'clock.","Das Einsteigen beginnt um zehn.","Frag, zu welchem Flugsteig du gehen musst.","Which gate do I have to go to?|Which gate do I need?|What gate is it?|Which gate is it?"],
["Gate five. Have a nice flight!","Flugsteig fünf. Guten Flug!","Bedanke dich.","Thank you.|Thanks.|Thank you very much."]]},
{t:"Um Hilfe bitten",n:"A2",e:"🤝",r:[
["You look busy. Is everything OK?","Du wirkst beschäftigt. Alles okay?","Sag: Nein, ich habe meine Schlüssel verloren.","No, I have lost my keys.|No, I lost my keys."],
["Oh dear. Where did you last see them?","Oje. Wo hast du sie zuletzt gesehen?","Sag, dass sie auf dem Tisch waren.","They were on the table."],
["Have you looked in your bag?","Hast du in deiner Tasche nachgesehen?","Sag: Ja, da sind sie nicht.","Yes, they are not there.|Yes, but they are not there."],
["Wait, what is that on the chair?","Warte, was ist das auf dem Stuhl?","Sag: Das sind meine Schlüssel!","Those are my keys!|They are my keys!|It is my keys!|These are my keys!"],
["There you are!","Na also!","Bedanke dich für die Hilfe.","Thank you for your help.|Thanks for your help.|Thank you for helping me."]]}
];
