/* Mini Missions — Czech A1 vocabulary, spoken practice and unique daily XP. */
const AscensionMissions=(()=>{
 const I=AscensionInsights;
 const packs=[
 ["Greetings",[["ahoj","hi"],["děkuji","thank you"],["prosím","please"],["promiňte","excuse me"],["na shledanou","goodbye"]]],
 ["People",[["muž","man"],["žena","woman"],["dítě","child"],["kamarád","friend"],["soused","neighbor"]]],
 ["Family",[["otec","father"],["matka","mother"],["bratr","brother"],["sestra","sister"],["syn","son"]]],
 ["At home",[["dům","house"],["byt","apartment"],["pokoj","room"],["dveře","door"],["okno","window"]]],
 ["Furniture",[["stůl","table"],["židle","chair"],["postel","bed"],["skříň","wardrobe"],["zrcadlo","mirror"]]],
 ["Food",[["chléb","bread"],["sýr","cheese"],["vejce","egg"],["rýže","rice"],["polévka","soup"]]],
 ["Drinks",[["voda","water"],["mléko","milk"],["káva","coffee"],["čaj","tea"],["džus","juice"]]],
 ["Fruit",[["jablko","apple"],["hruška","pear"],["jahoda","strawberry"],["citron","lemon"],["švestka","plum"]]],
 ["Vegetables",[["mrkev","carrot"],["brambora","potato"],["cibule","onion"],["okurka","cucumber"],["rajče","tomato"]]],
 ["Shopping",[["obchod","shop"],["cena","price"],["peníze","money"],["účtenka","receipt"],["sleva","discount"]]],
 ["Travel",[["vlak","train"],["autobus","bus"],["tramvaj","tram"],["letadlo","airplane"],["nádraží","station"]]],
 ["Around town",[["ulice","street"],["most","bridge"],["náměstí","square"],["park","park"],["zastávka","stop"]]],
 ["Directions",[["vlevo","left"],["vpravo","right"],["rovně","straight ahead"],["blízko","near"],["daleko","far"]]],
 ["Time",[["dnes","today"],["zítra","tomorrow"],["včera","yesterday"],["ráno","morning"],["večer","evening"]]],
 ["Days",[["pondělí","Monday"],["úterý","Tuesday"],["středa","Wednesday"],["čtvrtek","Thursday"],["pátek","Friday"]]],
 ["Weather",[["déšť","rain"],["sníh","snow"],["vítr","wind"],["slunce","sun"],["mrak","cloud"]]],
 ["Clothing",[["košile","shirt"],["kalhoty","trousers"],["bunda","jacket"],["boty","shoes"],["čepice","cap"]]],
 ["Body",[["hlava","head"],["ruka","hand"],["noha","leg"],["záda","back"],["oko","eye"]]],
 ["Study",[["škola","school"],["kniha","book"],["sešit","notebook"],["otázka","question"],["odpověď","answer"]]],
 ["University",[["student","student"],["učitel","teacher"],["zkouška","exam"],["přednáška","lecture"],["úkol","assignment"]]],
 ["Work",[["práce","work"],["kancelář","office"],["kolega","colleague"],["schůzka","meeting"],["plat","salary"]]],
 ["Common verbs",[["být","to be"],["mít","to have"],["dělat","to do"],["jít","to go"],["chtít","to want"]]],
 ["Everyday actions",[["jíst","to eat"],["pít","to drink"],["spát","to sleep"],["číst","to read"],["psát","to write"]]],
 ["Communication",[["mluvit","to speak"],["poslouchat","to listen"],["rozumět","to understand"],["ptát se","to ask"],["odpovídat","to answer"]]],
 ["Movement",[["chodit","to walk"],["běhat","to run"],["plavat","to swim"],["sedět","to sit"],["stát","to stand"]]],
 ["Useful adjectives",[["dobrý","good"],["špatný","bad"],["velký","big"],["malý","small"],["nový","new"]]],
 ["More adjectives",[["rychlý","fast"],["pomalý","slow"],["lehký","light"],["těžký","heavy"],["silný","strong"]]],
 ["Colors",[["červený","red"],["modrý","blue"],["zelený","green"],["černý","black"],["bílý","white"]]],
 ["Numbers one to five",[["jedna","one"],["dva","two"],["tři","three"],["čtyři","four"],["pět","five"]]],
 ["Numbers six to ten",[["šest","six"],["sedm","seven"],["osm","eight"],["devět","nine"],["deset","ten"]]],
 ["Fitness",[["posilovna","gym"],["činka","dumbbell"],["sval","muscle"],["trénink","training"],["síla","strength"]]],
 ["Health",[["lékař","doctor"],["lékárna","pharmacy"],["bolest","pain"],["zdraví","health"],["odpočinek","rest"]]],
 ["Nature",[["les","forest"],["řeka","river"],["hora","mountain"],["strom","tree"],["jezero","lake"]]],
 ["Kitchen",[["talíř","plate"],["vidlička","fork"],["nůž","knife"],["lžíce","spoon"],["hrnek","mug"]]],
 ["Household",[["klíč","key"],["světlo","light (noun)"],["ručník","towel"],["mýdlo","soap"],["hodiny","clock"]]],
 ["At a restaurant",[["jídelní lístek","menu"],["účet","bill"],["snídaně","breakfast"],["oběd","lunch"],["večeře","dinner"]]],
 ["Transport verbs",[["jet","to travel by vehicle"],["čekat","to wait"],["přijít","to arrive on foot"],["odjet","to depart by vehicle"],["nastoupit","to board"]]],
 ["Useful questions",[["kdo","who"],["co","what"],["kde","where"],["kdy","when"],["proč","why"]]],
 ["Location",[["tady","here"],["tam","there"],["doma","at home"],["venku","outside"],["uvnitř","inside"]]],
 ["Daily routine",[["vstávat","to get up"],["učit se","to study"],["pracovat","to work"],["vařit","to cook"],["nakupovat","to shop"]]],
 ["Money and banking",[["banka","bank"],["karta","card"],["hotovost","cash"],["koruna","crown"],["rozpočet","budget"]]],
 ["Emotions",[["radost","joy"],["strach","fear"],["klid","calm"],["smutek","sadness"],["únava","tiredness"]]],
 ["Months",[["leden","January"],["únor","February"],["březen","March"],["duben","April"],["květen","May"]]],
 ["Seasons and dates",[["jaro","spring"],["léto","summer"],["podzim","autumn"],["zima","winter"],["rok","year"]]],
 ["Objects",[["telefon","phone"],["počítač","computer"],["taška","bag"],["láhev","bottle"],["tužka","pencil"]]],
 ["Hobbies",[["šachy","chess"],["hudba","music"],["film","movie"],["sport","sport"],["hra","game"]]],
 ["Useful words",[["ano","yes"],["ne","no"],["možná","maybe"],["také","also"],["ještě","still"]]],
 ["Adverbs",[["vždy","always"],["nikdy","never"],["často","often"],["někdy","sometimes"],["teď","now"]]],
 ["Restaurants and food",[["maso","meat"],["ryba","fish"],["kuře","chicken"],["zelenina","vegetables"],["ovoce","fruit"]]],
 ["Practical verbs",[["otevřít","to open"],["zavřít","to close"],["koupit","to buy"],["platit","to pay"],["najít","to find"]]],
 ["More actions",[["pomoci","to help"],["potřebovat","to need"],["hledat","to look for"],["vidět","to see"],["slyšet","to hear"]]],
 ["Quantities",[["hodně","a lot"],["málo","a little"],["všechno","everything"],["nic","nothing"],["něco","something"]]],
 ["City essentials",[["nemocnice","hospital"],["pošta","post office"],["knihovna","library"],["muzeum","museum"],["restaurace","restaurant"]]],
 ["Weather adjectives",[["teplý","warm"],["studený","cold"],["mokrý","wet"],["suchý","dry"],["jasný","clear"]]],
 ["Travel essentials",[["jízdenka","ticket"],["pas","passport"],["kufr","suitcase"],["hotel","hotel"],["letiště","airport"]]],
 ["Weekend",[["sobota","Saturday"],["neděle","Sunday"],["týden","week"],["víkend","weekend"],["měsíc","month"]]],
 ["Learning essentials",[["slovo","word"],["věta","sentence"],["jazyk","language"],["výslovnost","pronunciation"],["význam","meaning"]]],
 ["More numbers",[["jedenáct","eleven"],["dvanáct","twelve"],["dvacet","twenty"],["třicet","thirty"],["sto","hundred"]]],
 ["Descriptions",[["starý","old"],["mladý","young"],["dlouhý","long"],["krátký","short"],["vysoký","tall"]]],
 ["Building habits",[["cíl","goal"],["plán","plan"],["zvyk","habit"],["čas","time"],["pokrok","progress"]]]
 ];
 const speeches=[
 ["Introduce yourself",[["Dobrý den, jmenuji se Paul.","Hello, my name is Paul."],["Jsem z Ameriky a bydlím v Brně.","I am from America and I live in Brno."],["Studuji na univerzitě.","I study at a university."],["Učím se česky každý den.","I study Czech every day."]]],
 ["Order a coffee",[["Dobrý den, dal bych si kávu, prosím.","Hello, I would like a coffee, please."],["Máte také čaj?","Do you also have tea?"],["Mohu zaplatit kartou?","Can I pay by card?"],["Děkuji, přeji hezký den.","Thank you, have a nice day."]]],
 ["At university",[["Dnes mám přednášku.","I have a lecture today."],["Studuji ekonomii a management.","I study economics and management."],["Mám otázku k tomuto úkolu.","I have a question about this assignment."],["Můžete mi to prosím vysvětlit?","Could you please explain it to me?"]]],
 ["At the gym",[["Dnes trénuji horní část těla.","Today I am training my upper body."],["Kolik sérií vám ještě zbývá?","How many sets do you have left?"],["Mohu použít tuto činku?","May I use this dumbbell?"],["Děkuji za pomoc.","Thank you for your help."]]],
 ["Ask for directions",[["Promiňte, kde je nejbližší zastávka?","Excuse me, where is the nearest stop?"],["Je to daleko?","Is it far?"],["Mám jít rovně, nebo doprava?","Should I go straight ahead or right?"],["Moc vám děkuji.","Thank you very much."]]],
 ["Buy groceries",[["Potřebuji koupit chléb a vejce.","I need to buy bread and eggs."],["Kolik stojí tento sýr?","How much does this cheese cost?"],["Kde najdu zeleninu?","Where can I find vegetables?"],["To je všechno, děkuji.","That is all, thank you."]]],
 ["Speak about your day",[["Ráno jsem vstal v sedm hodin.","I got up at seven in the morning."],["Potom jsem šel do školy.","Then I went to school."],["Odpoledne jsem trénoval.","I trained in the afternoon."],["Večer se budu učit česky.","I will study Czech in the evening."]]],
 ["Make plans",[["Co budeš dělat o víkendu?","What will you do at the weekend?"],["Chtěl bych jít na procházku.","I would like to go for a walk."],["Sejdeme se v sobotu?","Shall we meet on Saturday?"],["Můžeme se sejít v deset hodin.","We can meet at ten o'clock."]]],
 ["At a restaurant",[["Máte volný stůl pro jednoho?","Do you have a free table for one?"],["Mohl bych dostat jídelní lístek?","Could I have the menu?"],["Dal bych si kuře s rýží.","I would like chicken with rice."],["Účet, prosím.","The bill, please."]]],
 ["Public transport",[["Která tramvaj jede do centra?","Which tram goes to the city center?"],["Kde si mohu koupit jízdenku?","Where can I buy a ticket?"],["Musím tady přestoupit?","Do I need to change here?"],["Vystoupím na příští zastávce.","I will get off at the next stop."]]],
 ["Talk about hobbies",[["Ve volném čase rád hraji šachy.","In my free time I like playing chess."],["Také rád chodím do posilovny.","I also like going to the gym."],["O víkendu chodím na procházky.","At the weekend I go for walks."],["A co rád děláš ty?","And what do you like doing?"]]],
 ["Ask for clarification",[["Promiňte, nerozumím.","Excuse me, I don't understand."],["Můžete mluvit pomaleji?","Could you speak more slowly?"],["Co znamená toto slovo?","What does this word mean?"],["Můžete to zopakovat, prosím?","Could you repeat that, please?"]]],
 ["Describe your apartment",[["Bydlím v malém bytě.","I live in a small apartment."],["Mám stůl, židli a postel.","I have a table, a chair and a bed."],["Můj byt je blízko centra.","My apartment is near the city center."],["Rád tady bydlím.","I like living here."]]],
 ["Discuss the weather",[["Dnes je venku zima.","It is cold outside today."],["Včera pršelo.","It rained yesterday."],["Zítra možná bude sněžit.","It might snow tomorrow."],["Vezmu si teplou bundu.","I will take a warm jacket."]]],
 ["Set a goal",[["Mým cílem je zlepšit češtinu.","My goal is to improve my Czech."],["Každý den se učím nová slova.","Every day I learn new words."],["Chci mluvit lépe a přirozeněji.","I want to speak better and more naturally."],["Malé kroky vedou k pokroku.","Small steps lead to progress."]]],
 ["At a shop",[["Hledám černou bundu.","I am looking for a black jacket."],["Máte větší velikost?","Do you have a larger size?"],["Mohu si ji vyzkoušet?","Can I try it on?"],["Vezmu si ji, děkuji.","I will take it, thank you."]]],
 ["At work",[["Dnes mám důležitou schůzku.","I have an important meeting today."],["Připravil jsem si poznámky.","I prepared my notes."],["Mám jeden návrh.","I have one suggestion."],["Děkuji za váš čas.","Thank you for your time."]]],
 ["Talk about fitness",[["Trénuji pětkrát týdně.","I train five times a week."],["Dnes si dám lehčí trénink.","Today I will do a lighter workout."],["Po tréninku se protahuji.","I stretch after training."],["Odpočinek je také důležitý.","Rest is also important."]]],
 ["Meet someone",[["Těší mě.","Nice to meet you."],["Jak dlouho bydlíte v Brně?","How long have you lived in Brno?"],["Co studujete?","What do you study?"],["Bylo příjemné si s vámi popovídat.","It was nice talking with you."]]],
 ["Speak with confidence",[["Mluvím pomalu a zřetelně.","I speak slowly and clearly."],["Když nerozumím, zeptám se.","When I don't understand, I ask."],["Nemusím mluvit dokonale.","I don't have to speak perfectly."],["Každým dnem se zlepšuji.","I improve every day."]]],
 ["At the pharmacy",[["Dobrý den, potřebuji poradit.","Hello, I need some advice."],["Kde je nejbližší lékárna?","Where is the nearest pharmacy?"],["Můžete mi pomoci, prosím?","Could you help me, please?"],["Děkuji za radu.","Thank you for the advice."]]],
 ["Talk about time",[["Kolik je hodin?","What time is it?"],["V osm hodin mám výuku.","I have class at eight o'clock."],["Mám čas až odpoledne.","I am only free in the afternoon."],["Uvidíme se zítra.","See you tomorrow."]]],
 ["Travel plans",[["Chtěl bych jet vlakem do Prahy.","I would like to travel to Prague by train."],["Kdy odjíždí příští vlak?","When does the next train depart?"],["Jednu jízdenku, prosím.","One ticket, please."],["Z které koleje vlak odjíždí?","Which platform does the train leave from?"]]],
 ["At home",[["Musím uklidit byt.","I have to clean the apartment."],["Potom si uvařím večeři.","Then I will cook dinner."],["Večer si přečtu knihu.","In the evening I will read a book."],["Půjdu spát včas.","I will go to bed on time."]]],
 ["Give an opinion",[["Podle mě je to dobrý nápad.","In my opinion, it is a good idea."],["Mám ale jednu otázku.","But I have one question."],["Můžeme o tom ještě mluvit?","Can we talk about it some more?"],["Rozumím vašemu názoru.","I understand your opinion."]]],
 ["Daily commitments",[["Dnes mám tři důležité úkoly.","Today I have three important tasks."],["Nejdřív se budu učit.","First I will study."],["Potom půjdu do posilovny.","Then I will go to the gym."],["Večer si procvičím češtinu.","In the evening I will practice Czech."]]],
 ["Find a place",[["Hledám univerzitní knihovnu.","I am looking for the university library."],["Je dnes otevřená?","Is it open today?"],["Kde je vchod?","Where is the entrance?"],["Děkuji, už vím, kam mám jít.","Thank you, now I know where to go."]]],
 ["Invite a friend",[["Nechceš jít na kávu?","Would you like to go for a coffee?"],["Mám čas v pátek odpoledne.","I am free on Friday afternoon."],["Můžeme se sejít v centru.","We can meet in the city center."],["Dej mi prosím vědět.","Please let me know."]]],
 ["Explain your learning",[["Čeština je pro mě nová.","Czech is new to me."],["Některá slova jsou těžká.","Some words are difficult."],["Procvičuji výslovnost nahlas.","I practice pronunciation out loud."],["Chci rozumět běžné konverzaci.","I want to understand everyday conversation."]]],
 ["Finish the day",[["Dnes jsem splnil důležité úkoly.","Today I completed important tasks."],["Něco jsem se naučil.","I learned something."],["Zítra budu pokračovat.","I will continue tomorrow."],["Teď je čas na odpočinek.","Now it is time to rest."]]]
 ];
 const mod=(a,n)=>((a%n)+n)%n;
 const shuffle=(a,seed)=>{const out=a.slice(),r=rng(seed);for(let i=out.length-1;i>0;i--){const j=r(i+1);[out[i],out[j]]=[out[j],out[i]]}return out};
 function board(d,round){if(!I.isDate(d)||!Number.isInteger(round)||round<0||round>=3)throw Error("Invalid word round");
  const index=mod(I.dayNum(d)*3+round,packs.length),pack=packs[index],ids=[0,1,2,3,4];
  return {theme:pack[0],pairs:pack[1],cz:shuffle(ids,d+"|"+round+"|cz"),en:shuffle(ids,d+"|"+round+"|en")};
 }
 function speech(d){if(!I.isDate(d))throw Error("Invalid speaking date");const s=speeches[mod(I.dayNum(d),speeches.length)];return {theme:s[0],lines:s[1]}}
 const idFor=r=>"mini-cz-word-"+(r+1),speakId="mini-cz-speak";
 function fresh(d){return {date:d,round:0,matched:[],mistakes:0,streak:0,best:0,spoken:[]}}
 const unique=(a,n)=>Array.isArray(a)&&a.length<=n&&new Set(a).size===a.length&&a.every(i=>Number.isInteger(i)&&i>=0&&i<n);
 function validProgress(p,today){return p===null||!!p&&I.isDate(p.date)&&p.date<=today&&Number.isInteger(p.round)&&p.round>=0&&p.round<3&&unique(p.matched,5)&&unique(p.spoken,4)&&[p.mistakes,p.streak,p.best].every(v=>Number.isInteger(v)&&v>=0&&v<=100000)&&p.streak<=p.matched.length&&p.best<=5&&p.best>=p.streak}
 function validLog(l){if(!l.id.startsWith("mini-"))return true;const word=/^mini-cz-word-[1-3]$/.test(l.id),speaking=l.id===speakId;return l.measurement===undefined&&(word?(l.xp===1||l.xp===2)&&JSON.stringify(l.stats)==="[13,4]":speaking&&(l.xp===1||l.xp===3)&&JSON.stringify(l.stats)==="[13,22,8]")}
 function reward(logs,d,id){if(logs.some(l=>l.date===d&&l.id===id))return null;if(!/^mini-cz-word-[1-3]$/.test(id)&&id!==speakId)throw Error("Unknown mission");const speaking=id===speakId;
 return {id,date:d,name:speaking?"Czech mirror speaking":"Czech Word Busters · "+id.at(-1),desc:speaking?"Four spoken sentences and body-language practice":"Five vocabulary pairs matched",xp:1,stats:speaking?[13,22,8]:[13,4]}}
 function match(p,cz,en){if(!Number.isInteger(cz)||!Number.isInteger(en)||cz<0||cz>4||en<0||en>4||p.matched.includes(cz)||p.matched.includes(en))return {p,kind:"ignored"};
  if(cz!==en)return {p:{...p,mistakes:Math.min(100000,p.mistakes+1),streak:0},kind:"wrong"};
  const matched=[...p.matched,cz],streak=p.streak+1;return {p:{...p,matched,streak,best:Math.max(p.best,streak)},kind:matched.length===5?"complete":"correct"};
 }
 return {packs,speeches,board,speech,fresh,validProgress,validLog,reward,idFor,speakId,match};
})();