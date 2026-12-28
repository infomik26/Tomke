// Übungen zu if-Sätzen (A1 bis B1). Format je Zeile:
// Typ|Satz mit ___|Verb in Klammern|richtige Antworten, mit / getrennt (die erste wird angezeigt)|zwei falsche Antworten|Deutsch
const IF_TYPEN={
0:{name:"Typ 0",was:"Ist immer so",regel:"if + Simple Present, Simple Present",bsp:"If you heat ice, it melts."},
1:{name:"Typ 1",was:"Ist möglich, kann passieren",regel:"if + Simple Present, will + Grundform",bsp:"If it rains, we will stay at home."},
2:{name:"Typ 2",was:"Nur gedacht, jetzt nicht so",regel:"if + Simple Past, would + Grundform",bsp:"If I had time, I would help you."},
3:{name:"Typ 3",was:"Vorbei, nicht mehr zu ändern",regel:"if + Past Perfect (had + 3. Form), would have + 3. Form",bsp:"If I had known, I would have called."},
M:{name:"Gemischt",was:"Vergangenheit und Gegenwart in einem Satz",regel:"Früher → heute: if + Past Perfect, would + Grundform. Heute → früher: if + Simple Past, would have + 3. Form",bsp:"If I had eaten, I wouldn't be hungry now."}
};
const IFSAETZE=`0|If you heat ice, it ___.|melt|melts|melted/would melt|Wenn man Eis erhitzt, schmilzt es.
0|If water ___ 100 degrees, it boils.|reach|reaches|reached/will reach|Wenn Wasser 100 Grad erreicht, kocht es.
0|If I ___ too much coffee, I can't sleep.|drink|drink|drank/will drink|Wenn ich zu viel Kaffee trinke, kann ich nicht schlafen.
0|If you mix blue and yellow, you ___ green.|get|get|got/would get|Wenn man Blau und Gelb mischt, bekommt man Grün.
0|Plants die if they ___ any water.|not get|don't get|didn't get/won't get|Pflanzen sterben, wenn sie kein Wasser bekommen.
0|If my dog is hungry, it ___.|bark|barks|barked/would bark|Wenn mein Hund hungrig ist, bellt er.
0|If it ___, the grass gets wet.|rain|rains|rained/will rain|Wenn es regnet, wird das Gras nass.
0|If you press this button, the light ___ on.|go|goes|went/would go|Wenn man diesen Knopf drückt, geht das Licht an.
0|My head hurts if I ___ enough.|not sleep|don't sleep|didn't sleep/won't sleep|Mein Kopf tut weh, wenn ich nicht genug schlafe.
0|If she ___ nuts, she feels sick.|eat|eats|ate/will eat|Wenn sie Nüsse isst, wird ihr schlecht.
0|If people don't eat, they ___ hungry.|get|get|got/would get|Wenn Menschen nicht essen, werden sie hungrig.
0|If you touch fire, it ___.|hurt|hurts|would hurt/has hurt|Wenn man Feuer anfasst, tut es weh.
0|If babies ___ tired, they cry.|be|are|were/will be|Wenn Babys müde sind, weinen sie.
0|If he has time, he always ___ breakfast.|make|makes|made/would make|Wenn er Zeit hat, macht er immer Frühstück.
0|If you ___ sugar in hot tea, it disappears.|put|put|puts/will put|Wenn man Zucker in heißen Tee gibt, verschwindet er.
1|If it rains tomorrow, we ___ at home.|stay|will stay|would stay/stayed|Wenn es morgen regnet, bleiben wir zu Hause.
1|If you ___ hard, you will pass the test.|study|study|will study/studied|Wenn du fleißig lernst, wirst du den Test bestehen.
1|If I see Tom, I ___ him.|tell|will tell|would tell/told|Wenn ich Tom sehe, werde ich es ihm sagen.
1|If she ___ the bus, she will be late.|miss|misses|will miss/missed|Wenn sie den Bus verpasst, wird sie zu spät kommen.
1|We will go swimming if the weather ___ nice.|be|is|will be/were|Wir gehen schwimmen, wenn das Wetter schön ist.
1|If you don't hurry, you ___ the train.|miss|will miss|would miss/missed|Wenn du dich nicht beeilst, wirst du den Zug verpassen.
1|If he ___, I will call him.|not come|doesn't come|won't come/didn't come|Wenn er nicht kommt, rufe ich ihn an.
1|If you eat too much, you ___ sick.|feel|will feel|would feel/felt|Wenn du zu viel isst, wird dir schlecht.
1|I ___ you if you need help.|help|will help|would help/helped|Ich werde dir helfen, wenn du Hilfe brauchst.
1|If they win the match, they ___ a party.|have|will have|would have/had|Wenn sie das Spiel gewinnen, machen sie eine Feier.
1|If we ___ now, we will catch the last train.|leave|leave|will leave/left|Wenn wir jetzt losgehen, erreichen wir den letzten Zug.
1|She ___ angry if you forget her birthday.|be|will be|would be/was|Sie wird wütend sein, wenn du ihren Geburtstag vergisst.
1|If I find your key, I ___ you a message.|send|will send|would send/sent|Wenn ich deinen Schlüssel finde, schicke ich dir eine Nachricht.
1|You won't sleep well if you ___ so much cola.|drink|drink|will drink/drank|Du wirst nicht gut schlafen, wenn du so viel Cola trinkst.
1|If the shop is closed, we ___ any bread.|not get|won't get|wouldn't get/didn't get|Wenn der Laden zu ist, bekommen wir kein Brot.
2|If I ___ rich, I would buy a house.|be|were/was|am/would be|Wenn ich reich wäre, würde ich ein Haus kaufen.
2|If I had more time, I ___ more books.|read|would read|will read/would have read|Wenn ich mehr Zeit hätte, würde ich mehr Bücher lesen.
2|If she ___ here, she would help us.|live|lived|lives/would live|Wenn sie hier wohnen würde, würde sie uns helfen.
2|If I knew the answer, I ___ you.|tell|would tell|will tell/told|Wenn ich die Antwort wüsste, würde ich sie dir sagen.
2|We would buy a dog if we ___ a garden.|have|had|have/would have|Wir würden einen Hund kaufen, wenn wir einen Garten hätten.
2|If I were you, I ___ to the doctor.|go|would go|will go/went|Wenn ich du wäre, würde ich zum Arzt gehen.
2|If he ___ English, he would work in London.|speak|spoke|speaks/would speak|Wenn er Englisch sprechen würde, würde er in London arbeiten.
2|If they ___ so far away, we would see them more often.|not live|didn't live|don't live/wouldn't live|Wenn sie nicht so weit weg wohnen würden, würden wir sie öfter sehen.
2|If we won the lottery, we ___ around the world.|travel|would travel|will travel/travelled|Wenn wir im Lotto gewinnen würden, würden wir um die Welt reisen.
2|What would you do if you ___ a snake?|see|saw|see/would see|Was würdest du tun, wenn du eine Schlange sehen würdest?
2|If it ___ so cold, we would eat outside.|not be|weren't/wasn't|isn't/wouldn't be|Wenn es nicht so kalt wäre, würden wir draußen essen.
2|I ___ that if I were you.|not do|wouldn't do|won't do/didn't do|Ich würde das nicht tun, wenn ich du wäre.
2|If the car were cheaper, I ___ it.|buy|would buy|will buy/bought|Wenn das Auto billiger wäre, würde ich es kaufen.
2|If you ___ more, you would feel better.|sleep|slept|sleep/would sleep|Wenn du mehr schlafen würdest, würdest du dich besser fühlen.
2|She would be happy if you ___ her.|call|called|call/would call|Sie würde sich freuen, wenn du sie anrufen würdest.
3|If I ___ the bus, I would have been late.|miss|had missed|missed/would have missed|Wenn ich den Bus verpasst hätte, wäre ich zu spät gekommen.
3|If you had asked me, I ___ you.|help|would have helped|would help/had helped|Wenn du mich gefragt hättest, hätte ich dir geholfen.
3|If she ___ more, she would have passed the exam.|study|had studied|studied/would have studied|Wenn sie mehr gelernt hätte, hätte sie die Prüfung bestanden.
3|If we had left earlier, we ___ the train.|catch|would have caught|would catch/had caught|Wenn wir früher losgegangen wären, hätten wir den Zug erreicht.
3|If it ___, we would have gone to the beach.|not rain|hadn't rained|didn't rain/wouldn't have rained|Wenn es nicht geregnet hätte, wären wir an den Strand gegangen.
3|If he had seen the car, he ___.|stop|would have stopped|would stop/had stopped|Wenn er das Auto gesehen hätte, hätte er angehalten.
3|I ___ you if I had known your number.|call|would have called|would call/had called|Ich hätte dich angerufen, wenn ich deine Nummer gewusst hätte.
3|If they ___ a map, they would not have got lost.|take|had taken|took/would have taken|Wenn sie eine Karte mitgenommen hätten, hätten sie sich nicht verlaufen.
3|If you had told me the truth, I ___ angry.|not be|wouldn't have been|wouldn't be/hadn't been|Wenn du mir die Wahrheit gesagt hättest, wäre ich nicht wütend gewesen.
3|If I had had more money, I ___ the jacket.|buy|would have bought|would buy/had bought|Wenn ich mehr Geld gehabt hätte, hätte ich die Jacke gekauft.
3|We would have won if Max ___.|play|had played|played/would have played|Wir hätten gewonnen, wenn Max gespielt hätte.
3|If she had worn a coat, she ___ cold.|not get|wouldn't have got/wouldn't have gotten|wouldn't get/hadn't got|Wenn sie einen Mantel getragen hätte, wäre ihr nicht kalt geworden.
3|The cake would have tasted better if you ___ more sugar.|use|had used|used/would have used|Der Kuchen hätte besser geschmeckt, wenn du mehr Zucker benutzt hättest.
3|If I ___ my umbrella, I wouldn't have got wet.|bring|had brought|brought/would have brought|Wenn ich meinen Regenschirm mitgebracht hätte, wäre ich nicht nass geworden.
3|If he had driven more slowly, the accident ___.|not happen|wouldn't have happened|wouldn't happen/hadn't happened|Wenn er langsamer gefahren wäre, wäre der Unfall nicht passiert.
M|If I had eaten breakfast, I ___ hungry now.|not be|wouldn't be|won't be/wouldn't have been|Wenn ich gefrühstückt hätte, wäre ich jetzt nicht hungrig.
M|If she ___ the map, we would know the way now.|not forget|hadn't forgotten|doesn't forget/wouldn't have forgotten|Wenn sie die Karte nicht vergessen hätte, würden wir jetzt den Weg kennen.
M|If you had slept more last night, you ___ so tired now.|not be|wouldn't be|won't be/wouldn't have been|Wenn du letzte Nacht mehr geschlafen hättest, wärst du jetzt nicht so müde.
M|If he had learned French at school, he ___ in Paris today.|work|would work|will work/would have worked|Wenn er in der Schule Französisch gelernt hätte, würde er heute in Paris arbeiten.
M|If I ___ that job last year, I would be rich now.|take|had taken|took/would have taken|Wenn ich den Job letztes Jahr angenommen hätte, wäre ich jetzt reich.
M|If we had taken the train, we ___ there now.|be|would be|will be/would have been|Wenn wir den Zug genommen hätten, wären wir jetzt dort.
M|If they ___ the house last year, they would still live there now.|not sell|hadn't sold|didn't sell/wouldn't have sold|Wenn sie das Haus letztes Jahr nicht verkauft hätten, würden sie jetzt noch dort wohnen.
M|If it had snowed last night, we ___ skiing today.|go|would go|will go/would have gone|Wenn es letzte Nacht geschneit hätte, würden wir heute Ski fahren gehen.
M|If I ___ taller, I would have played basketball at school.|be|were/was/had been|am/would be|Wenn ich größer wäre, hätte ich in der Schule Basketball gespielt.
M|If she ___ better English, she would have got the job last week.|speak|spoke/had spoken|speaks/would speak|Wenn sie besser Englisch sprechen würde, hätte sie letzte Woche den Job bekommen.
M|If he weren't so lazy, he ___ the exam last week.|pass|would have passed|would pass/had passed|Wenn er nicht so faul wäre, hätte er letzte Woche die Prüfung bestanden.
M|If I were braver, I ___ her yesterday.|ask|would have asked|would ask/had asked|Wenn ich mutiger wäre, hätte ich sie gestern gefragt.
M|If you were more careful, you ___ your phone yesterday.|not lose|wouldn't have lost|wouldn't lose/hadn't lost|Wenn du vorsichtiger wärst, hättest du gestern dein Handy nicht verloren.
M|If I didn't have a cat, I ___ on holiday last summer.|go|would have gone|would go/had gone|Wenn ich keine Katze hätte, wäre ich letzten Sommer in den Urlaub gefahren.
M|If he ___ so shy, he would have danced at the party last night.|not be|weren't/wasn't/hadn't been|isn't/wouldn't be|Wenn er nicht so schüchtern wäre, hätte er gestern Abend auf der Party getanzt.`;
