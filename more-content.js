/* Course content: each dialogue has a translation, aligned key expressions,
   three lesson questions and two independent recap questions. */
function addLesson(course,id,name,time,phrase,meaning,tip,dialogue,questions,recap){
 const c=courses.find(x=>x.id===course);
 c.lessons.push({id,name,time,phrase,meaning,tip,dialogue:dialogue.map(d=>[d[0],d[1]]),questions:questions.map(q=>({q:q[0],options:q[1],answer:q[2],why:q[3]}))});
 dialogueTranslations[id]=dialogue.map(d=>({en:d[2],pairs:d[3]}));
 recapQuestions[id]=recap.map(q=>({q:q[0],options:q[1],answer:q[2],why:q[3]}));
}
addLesson('survival','restaurant','Ordering at a restaurant',5,'Je vais prendre le plat du jour, s’il vous plaît.','I’ll have the dish of the day, please.','Start with bonjour, and use je vais prendre or je voudrais to order. The server may ask whether you have chosen.',[
['Server','Vous avez choisi ?','Have you decided?',[['Vous avez choisi','Have you decided']]],
['You','Je vais prendre le plat du jour, s’il vous plaît.','I’ll have the dish of the day, please.',[['Je vais prendre','I’ll have'],['plat du jour','dish of the day'],['s’il vous plaît','please']]]],[
['What does the server ask?',['Have you decided?','Have you paid?','Are you leaving?'],0,'Choisir means choose.'],
['Ask for the menu.',['La gare, s’il vous plaît.','On peut voir la carte, s’il vous plaît ?','Je suis la carte.'],1,'La carte is the menu in a restaurant.'],
['Ask for the check.',['Un verre d’eau.','Le plat du jour.','L’addition, s’il vous plaît.'],2,'L’addition is the restaurant bill.']],[
['The server says « Vous prenez quoi ? ». What do they want to know?',['Your order.','Your name.','Your train time.'],0,'Prendre is often used when ordering.'],
['You want a table for two.',['Deux billets, merci.','Une table pour deux, s’il vous plaît.','Deux gares, merci.'],1,'Une table pour deux is a useful restaurant phrase.']]);
addLesson('survival','hotel','Checking into a hotel',5,'J’ai une réservation au nom de Smith.','I have a reservation under the name Smith.','Au nom de introduces the name on a booking. You can ask à quelle heure for practical information.',[
['Receptionist','Bonjour, vous avez une réservation ?','Hello, do you have a reservation?',[['Bonjour','Hello'],['une réservation','a reservation']]],
['You','Oui, j’ai une réservation au nom de Smith.','Yes, I have a reservation under the name Smith.',[['Oui','Yes'],['j’ai une réservation','I have a reservation'],['au nom de','under the name']]]],[
['What does « au nom de » mean?',['At noon.','Under the name.','At the station.'],1,'Use it to identify your booking.'],
['Ask when breakfast is served.',['À quelle heure est le petit-déjeuner ?','Combien de gares ?','Je voudrais partir hier.'],0,'À quelle heure asks for a time.'],
['Ask for the Wi-Fi password.',['La chambre est grande.','C’est loin ?','Quel est le mot de passe Wi-Fi ?'],2,'Mot de passe means password.']],[
['« La chambre est prête » means…',['The room is ready.','The room is closed forever.','The train is ready.'],0,'Chambre means a room, prête means ready.'],
['Ask when you need to leave the room.',['Je voudrais deux cafés.','À quelle heure faut-il libérer la chambre ?','On se voit demain ?'],1,'Libérer la chambre means to vacate or check out of the room.']]);
addLesson('survival','shopping','Shopping and paying',4,'Je peux payer par carte ?','Can I pay by card?','You may hear carte or espèces when paying. En espèces means in cash. Keep a polite question simple.',[
['Cashier','Vous payez comment ?','How are you paying?',[['Vous payez','are you paying'],['comment','How']]],
['You','Je peux payer par carte ?','Can I pay by card?',[['Je peux','Can I'],['payer par carte','pay by card']]]],[
['Which means pay in cash?',['Payer en espèces.','Payer à pied.','Payer à gauche.'],0,'En espèces means in cash.'],
['How do you ask the price?',['C’est où ?','C’est combien ?','C’est quand ?'],1,'Combien asks how much.'],
['You want a receipt.',['Un quai, merci.','Une gare, merci.','Un reçu, s’il vous plaît.'],2,'Un reçu is a receipt.']],[
['« Vous voulez un sac ? » means…',['Do you want a bag?','Do you want a room?','Do you want the train?'],0,'Un sac is a bag.'],
['You want to say something is a bit expensive.',['C’est un peu loin.','C’est un peu cher.','C’est un peu tôt.'],1,'Cher means expensive.']]);
addLesson('survival','help','Asking for help',4,'Excusez-moi, vous pouvez m’aider ?','Excuse me, can you help me?','Use excusez-moi and vous when approaching unfamiliar people. Asking someone to repeat or speak more slowly is completely fine.',[
['Local','Bonjour, vous cherchez quelque chose ?','Hello, are you looking for something?',[['Bonjour','Hello'],['vous cherchez','are you looking for']]],
['You','Excusez-moi, vous pouvez m’aider ?','Excuse me, can you help me?',[['Excusez-moi','Excuse me'],['vous pouvez m’aider','can you help me']]]],[
['Ask someone to repeat.',['Vous pouvez répéter ?','Vous pouvez dormir ?','Vous êtes en retard ?'],0,'Répéter means repeat.'],
['How do you say “I don’t understand”?',['Je ne parle pas hier.','Je ne comprends pas.','Je n’ai pas un billet.'],1,'Comprendre means understand.'],
['Ask someone to speak more slowly.',['C’est à deux pas ?','À emporter ?','Vous pouvez parler plus lentement ?'],2,'Plus lentement means more slowly.']],[
['« Bien sûr » means…',['Of course.','Never.','Too late.'],0,'It is a common reassuring agreement.'],
['You do not know a word.',['Je suis le mot.','Ça veut dire quoi ?','Je vais prendre trois.'],1,'This question asks what something means.']]);
addLesson('survival','pharmacy','At the pharmacy',4,'Bonjour, je cherche quelque chose pour la toux.','Hello, I’m looking for something for a cough.','This lesson is about explaining needs, not choosing treatment. Ask the pharmacist for advice rather than guessing which product to take.',[
['Pharmacist','Bonjour, qu’est-ce qui vous amène ?','Hello, what brings you here?',[['Bonjour','Hello'],['qu’est-ce qui vous amène','what brings you here']]],
['You','Je cherche quelque chose pour la toux.','I’m looking for something for a cough.',[['Je cherche','I’m looking for'],['quelque chose','something'],['la toux','a cough']]]],[
['Which means “I have a headache”?',['J’ai mal à la tête.','J’ai un train.','Je suis la tête.'],0,'Avoir mal à introduces a part of the body that hurts.'],
['Ask if the pharmacist speaks English.',['Vous dormez ici ?','Vous parlez anglais ?','Vous partez demain ?'],1,'Vous parlez anglais asks if someone speaks English.'],
['Say you have an allergy.',['Je suis à droite.','J’ai du retard.','J’ai une allergie.'],2,'Une allergie means an allergy.']],[
['« Depuis quand ? » asks…',['Since when?','How much?','Where?'],0,'Depuis quand asks when something began.'],
['You want to ask for advice.',['Je voudrais vous poser une question.','Je suis une carte.','Je vais au quai.'],0,'Poser une question means ask a question.']]);
addLesson('survival','airport','Airport and travel problems',5,'Ma valise n’est pas arrivée.','My suitcase hasn’t arrived.','Report the issue clearly, then ask what to do next. Learn valise, bagage, retard and information.',[
['Staff','Bonjour, quel est le problème ?','Hello, what’s the problem?',[['Bonjour','Hello'],['quel est le problème','what’s the problem']]],
['You','Ma valise n’est pas arrivée. Qu’est-ce que je dois faire ?','My suitcase hasn’t arrived. What should I do?',[['Ma valise','My suitcase'],['n’est pas arrivée','hasn’t arrived'],['je dois faire','should I do']]]],[
['What is a valise?',['A suitcase.','A platform.','A ticket.'],0,'Valise means suitcase.'],
['Your flight is delayed.',['Mon vol est gratuit.','Mon vol est en retard.','Mon vol est à emporter.'],1,'En retard means delayed or late.'],
['Ask where the information desk is.',['Où sont mes amis ?','Je vais dormir.','Où est le bureau d’information ?'],2,'Bureau d’information means information desk.']],[
['« Le vol est annulé » means…',['The flight is cancelled.','The flight is early.','The flight is full.'],0,'Annulé means cancelled.'],
['You need a little more time.',['Un instant, s’il vous plaît.','Je suis une valise.','À droite, merci.'],0,'Un instant is a polite way to ask for a moment.']]);
addLesson('everyday','introductions','Getting to know someone',5,'Tu viens d’où ?','Where are you from?','With someone your age in a casual conversation, tu is often natural. With unfamiliar adults, vous is a safe starting point. Share a little about yourself, then ask back.',[
['Friend','Tu viens d’où ?','Where are you from?',[['Tu viens d’où','Where are you from']]],
['You','Je viens des États-Unis, et toi ?','I’m from the United States, what about you?',[['Je viens','I’m from'],['des États-Unis','the United States'],['et toi','what about you']]]],[
['Ask where someone lives.',['Tu habites où ?','Tu paies où ?','Tu manges combien ?'],0,'Habiter means to live somewhere.'],
['Which means “Nice to meet you”?',['À emporter.','Enchanté / Enchantée.','Pas grand-chose.'],1,'Enchanté(e) is used when meeting someone.'],
['How do you say you are learning French?',['J’ai le français.','Je vois le français.','J’apprends le français.'],2,'Apprendre means to learn.']],[
['« Ça fait longtemps que tu apprends le français ? » asks…',['How long you have been learning French.','How much a French lesson costs.','Where you will travel.'],0,'Ça fait longtemps asks about duration.'],
['Ask the same question back.',['Je pars.','Et toi ?','Combien ?'],1,'Et toi invites the other person to answer.']]);
addLesson('everyday','hobbies','Talking about hobbies',4,'J’aime bien regarder des films.','I quite like watching movies.','Aimer bien is an everyday way to say you like something. To ask about interests, try Qu’est-ce que tu aimes faire ?',[
['Friend','Tu fais quoi pendant ton temps libre ?','What do you do in your free time?',[['Tu fais quoi','What do you do'],['temps libre','free time']]],
['You','J’aime bien regarder des films et découvrir de la musique.','I quite like watching movies and discovering music.',[['J’aime bien','I quite like'],['regarder des films','watching movies'],['de la musique','music']]]],[
['What does « temps libre » mean?',['Free time.','Late time.','Opening hours.'],0,'Temps libre means free time.'],
['Say you like cooking.',['J’aime bien cuisiner.','Je suis cuisine.','Je veux une cuisine.'],0,'Cuisiner means to cook.'],
['Ask what someone likes doing.',['Tu viens d’où ?','C’est loin ?','Qu’est-ce que tu aimes faire ?'],2,'Aimer faire something means like doing it.']],[
['« Je suis fan de cinéma » means…',['I’m a film fan.','I’m at the theater.','I’m buying a ticket.'],0,'Être fan de means to be a fan of.'],
['Natural response to “Tu aimes lire ?”',['Oui, surtout les romans.','Demain est une gare.','Je suis lecture.'],0,'Surtout means especially.']]);
addLesson('everyday','phone','Making a phone call',5,'Allô, je vous appelle au sujet de ma réservation.','Hello, I’m calling about my reservation.','Allô is common when answering the phone. Je vous appelle au sujet de introduces the reason you are calling. With a friend, use je t’appelle.',[
['Receptionist','Allô, bonjour !','Hello, good morning!',[['Allô','Hello'],['bonjour','good morning']]],
['You','Bonjour, je vous appelle au sujet de ma réservation.','Hello, I’m calling about my reservation.',[['je vous appelle','I’m calling'],['au sujet de','about'],['ma réservation','my reservation']]]],[
['How do you say “I’ll call you back”?',['Je te rappelle.','Je te repasse du pain.','Je suis appelé.'],0,'Rappeler someone means to call them back.'],
['Ask someone to wait a moment.',['Je suis parti.','Un instant, s’il vous plaît.','C’est combien ?'],1,'Un instant asks for a moment.'],
['You cannot hear well.',['Je connais mal.','Je mange mal.','Je vous entends mal.'],2,'Entendre means hear.']],[
['« On vous rappelle demain » means…',['We’ll call you back tomorrow.','We’re leaving tomorrow.','We’ll visit tomorrow.'],0,'Rappeler means call back here.'],
['How would you say you are calling about a ticket?',['Je vous appelle au sujet de mon billet.','Je voudrais un quai.','Je suis téléphone.'],0,'Au sujet de means regarding or about.']]);
addLesson('everyday','feelings','Expressing how you feel',4,'Je suis un peu stressé, mais ça va.','I’m a little stressed, but I’m okay.','Use je suis for many descriptions and j’ai for expressions like j’ai peur. A simple ça va can be enough in everyday conversation.',[
['Friend','Ça va aujourd’hui ?','How are you today?',[['Ça va','How are you'],['aujourd’hui','today']]],
['You','Je suis un peu stressé, mais ça va.','I’m a little stressed, but I’m okay.',[['un peu stressé','a little stressed'],['mais','but'],['ça va','I’m okay']]]],[
['Which means “I’m tired”?',['Je suis fatigué(e).','Je suis faim.','J’ai un rendez-vous.'],0,'Fatigué(e) describes feeling tired.'],
['Which means “I’m worried”?',['Je suis en train.','Je suis inquiet / inquiète.','Je vais à gauche.'],1,'Inquiet/inquiète means worried.'],
['What does « ça va mieux » mean?',['It costs more.','It is far away.','I’m doing better.'],2,'Mieux means better.']],[
['« J’en ai marre » expresses…',['Being fed up.','Being on time.','Being full after eating.'],0,'En avoir marre is an informal way to say you are fed up.'],
['Ask a friend how they feel.',['Tu te sens comment ?','Tu veux un billet ?','Tu arrives quand ?'],0,'Se sentir means to feel.']]);
addLesson('everyday','story','Telling a short story',5,'Hier, j’ai raté mon train, alors j’ai pris le suivant.','Yesterday I missed my train, so I took the next one.','Connect completed actions with alors, puis and finalement. You do not need a long tense chart to start telling what happened.',[
['Friend','Qu’est-ce qui s’est passé hier ?','What happened yesterday?',[['Qu’est-ce qui s’est passé','What happened'],['hier','yesterday']]],
['You','J’ai raté mon train, alors j’ai pris le suivant.','I missed my train, so I took the next one.',[['J’ai raté','I missed'],['alors','so'],['le suivant','the next one']]]],[
['What does « rater le train » mean?',['Miss the train.','Drive the train.','Buy a train ticket.'],0,'Rater means miss in this context.'],
['Use « puis » to connect events.',['Puis means before.','Puis means then.','Puis means never.'],1,'Puis introduces the next event.'],
['Which phrase means “in the end”?',['Tout droit.','À emporter.','Finalement.'],2,'Finalement means in the end.']],[
['Choose a natural way to talk about a finished event.',['Hier, j’ai visité le musée.','Hier, je vais visiter le musée demain.','Je suis visite musée.'],0,'J’ai visité describes a completed action.'],
['You arrived late because of the bus.',['J’étais en retard à cause du bus.','Je suis le bus.','Le bus mange tard.'],0,'À cause de means because of.']]);
addLesson('everyday','disagree','Disagreeing without sounding rude',5,'Je vois ce que tu veux dire, mais je ne suis pas tout à fait d’accord.','I see what you mean, but I don’t completely agree.','Start by acknowledging the other person. Pas forcément, je pense que and à mon avis help you express nuance rather than sounding abrupt.',[
['Friend','Je pense que ce film est génial.','I think this movie is great.',[['Je pense que','I think'],['ce film','this movie'],['génial','great']]],
['You','Je vois ce que tu veux dire, mais je ne suis pas tout à fait d’accord.','I see what you mean, but I don’t completely agree.',[['Je vois ce que tu veux dire','I see what you mean'],['mais','but'],['pas tout à fait d’accord','don’t completely agree']]]],[
['Which is a gentle disagreement?',['Pas forcément, je le vois autrement.','Tu dis n’importe quoi.','Je ne t’écoute pas.'],0,'Pas forcément leaves room for a different view.'],
['What does « à mon avis » mean?',['At my house.','In my opinion.','On my phone.'],1,'Use it to introduce a personal opinion.'],
['Which means “I understand your point”?',['Je connais ton prix.','Je prends ton billet.','Je comprends ton point de vue.'],2,'Point de vue means point of view.']],[
['Agree completely.',['Je suis tout à fait d’accord.','Je ne comprends jamais.','C’est à gauche.'],0,'Tout à fait intensifies agreement.'],
['What does « ça dépend » mean?',['It depends.','It costs more.','It is closed.'],0,'A useful expression when the answer is not simply yes or no.']]);
addLesson('real','verlan','Understanding everyday verlan',5,'C’est un truc de ouf !','That’s something incredible / crazy!','Verlan reverses the sounds of some words. Ouf comes from fou, meuf from femme, relou from lourd. Some forms are very familiar; use them with appropriate company.',[
['Friend','Le concert était comment ?','How was the concert?',[['Le concert','The concert'],['comment','How']]],
['You','C’était un truc de ouf !','It was something incredible!',[['C’était','It was'],['un truc de ouf','something incredible']]]],[
['Ouf in this context comes from…',['Fou.','Fort.','Froid.'],0,'Ouf is verlan for fou.'],
['Relou comes from lourd and often means…',['A tasty meal.','Annoying.','Very far.'],1,'Relou is a familiar way of saying something is annoying.'],
['Where is verlan usually most appropriate?',['Always in formal letters.','Everywhere or nowhere.','Informal conversation when the context fits.'],2,'Choose register based on the situation.']],[
['« C’est trop relou » usually expresses…',['Annoyance.','A compliment about cooking.','An invitation.'],0,'Relou is often used for something bothersome.'],
['Choose a neutral alternative to « C’était ouf ».',['C’était incroyable.','C’était un quai.','C’était hier demain.'],0,'Incroyable is a neutral alternative.']]);
addLesson('real','internet','French in text messages',5,'Tkt, j’arrive dans 5 min.','Don’t worry, I’ll be there in 5 minutes.','In messages, tkt abbreviates t’inquiète, jsp can mean je sais pas, and mdr means mort de rire. These are informal abbreviations, not standard spelling.',[
['Friend','T’es où ?','Where are you?',[['T’es où','Where are you']]],
['You','Tkt, j’arrive dans 5 min.','Don’t worry, I’ll be there in 5 minutes.',[['Tkt','Don’t worry'],['j’arrive','I’ll be there'],['dans 5 min','in 5 minutes']]]],[
['What does tkt stand for?',['T’inquiète.','Tout quitte.','Très tranquille.'],0,'Tkt is short for t’inquiète.'],
['What does mdr usually express?',['A booking.','Laughter.','A time.'],1,'Mdr stands for mort de rire, a laughing reaction.'],
['Which is better in a formal email?',['Jsp, tkt.','Mdr, slt.','Je ne sais pas, ne vous inquiétez pas.'],2,'Full standard forms fit formal messages.']],[
['Jsp in informal messages often means…',['Je sais pas.','Je suis parti.','Je sors Paris.'],0,'Jsp commonly abbreviates je sais pas; context matters.'],
['What is min in « 5 min »?',['Minutes.','Millions.','Monday.'],0,'Min is an abbreviation for minutes.']]);
addLesson('real','idiomatic','Expressions beyond the literal meaning',5,'Prends ton temps, on n’est pas pressés.','Take your time, we’re not in a hurry.','Many common phrases are best learned as a whole. Prendre son temps means taking your time; à tout à l’heure means see you later today.',[
['Friend','Désolé, j’arrive un peu en retard.','Sorry, I’m arriving a little late.',[['Désolé','Sorry'],['un peu en retard','a little late']]],
['You','Prends ton temps, on n’est pas pressés.','Take your time, we’re not in a hurry.',[['Prends ton temps','Take your time'],['pas pressés','not in a hurry']]]],[
['What does « on n’est pas pressés » mean?',['We’re not in a hurry.','We’re not hungry.','We’re not going.'],0,'Être pressé means be in a hurry.'],
['A friend failed to show up for a meeting.',['Il a pris le train.','Il m’a posé un lapin.','Il a fait une baguette.'],1,'Poser un lapin means to stand someone up.'],
['« Donner sa langue au chat » means…',['Feed a cat.','Take a break.','Give up guessing.'],2,'A familiar expression in guessing games.']],[
['« J’ai eu un coup de cœur pour Nantes » means…',['I really took to Nantes.','I got lost in Nantes.','I left Nantes early.'],0,'Un coup de cœur is a strong liking.'],
['« À tout à l’heure » usually means…',['See you later today.','See you next year.','Never see you again.'],0,'It usually refers to later the same day.']]);
addLesson('real','nuance','The many uses of “ça”',5,'Ça te va si on se retrouve vers midi ?', "Does it work for you if we meet around noon?",'Ça is a versatile way to refer to something in context. Ça va, ça marche, ça dépend and ça te va are useful chunks with different meanings.',[
['Friend','On se retrouve vers midi ?','Shall we meet around noon?',[['On se retrouve','Shall we meet'],['vers midi','around noon']]],
['You','Oui, ça marche, ça me va !','Yes, sounds good, that works for me!',[['ça marche','sounds good'],['ça me va','that works for me']]]],[
['Which phrase accepts a plan?',['Ça marche !','Ça coûte ?','Ça ferme ?'],0,'Ça marche is a common acceptance.'],
['« Ça dépend » means…',['That works.','It depends.','It is expensive.'],1,'Use it when the answer depends on other things.'],
['Ask if a time works for someone.',['Ça parle ?','Ça dort ?','Ça te va, 15 h ?'],2,'Ça te va ? checks whether someone is happy with a suggestion.']],[
['« Ça me dit quelque chose » means…',['That sounds familiar.','I dislike it.','I am leaving.'],0,'It describes something you vaguely recognize.'],
['« Ça ne me dit rien » can mean…',['It doesn’t sound familiar.','It is lunchtime.','I am late.'],0,'Context can also mean you do not feel like something.']]);
addLesson('real','politeness','From casual to polite',5,'Excusez-moi, est-ce que vous pourriez répéter ?', 'Excuse me, could you repeat that?', 'French changes with context. Tu peux… works with friends. Vous pourriez… is a more polite request, useful with someone you do not know.',[
['Receptionist','Vous avez une réservation à votre nom ?','Do you have a reservation in your name?',[['une réservation','a reservation'],['à votre nom','in your name']]],
['You','Excusez-moi, est-ce que vous pourriez répéter ?','Excuse me, could you repeat that?',[['Excusez-moi','Excuse me'],['vous pourriez','could you'],['répéter','repeat that']]]],[
['Which is appropriate when asking hotel staff?',['Excusez-moi, vous pourriez m’aider ?','Wesh, aide-moi.','T’as quoi ?'],0,'Vous pourriez softens a request.'],
['A close friend asks you to wait.',['Veuillez patienter.','Attends une seconde.','Veuillez agréer.'],1,'Attends une seconde is natural among friends.'],
['Which is safe with unfamiliar adults?',['Always tu.','Always slang.','A polite vous, unless they suggest tu.'],2,'Choose the register according to the relationship.']],[
['Which is a polite greeting at a reception?',['Bonjour, excusez-moi.','Yo, t’es où ?','Mdr, salut.'],0,'Bonjour is a reliable opening.'],
['What does « On se tutoie ? » ask?',['Shall we use tu with each other?','Shall we pay?','Shall we leave?'],0,'Tutoyer means address someone as tu.']]);
addLesson('real','clarify','When you don’t catch what someone says',5,'Attends, j’ai pas bien compris ce que tu voulais dire.','Wait, I didn’t quite understand what you meant.','A repair phrase keeps a conversation going. You can say j’ai pas capté with friends, or je n’ai pas bien compris in more neutral conversation.',[
['Friend','On change de programme, du coup.','So, we’re changing the plan.',[['On change de programme','we’re changing the plan'],['du coup','So']]],
['You','Attends, j’ai pas bien compris ce que tu voulais dire.','Wait, I didn’t quite understand what you meant.',[['Attends','Wait'],['j’ai pas bien compris','I didn’t quite understand'],['ce que tu voulais dire','what you meant']]]],[
['Ask a friend what something means.',['Ça veut dire quoi ?','Ça coûte quoi ?','Ça prend où ?'],0,'Ça veut dire quoi? asks about meaning.'],
['« J’ai pas capté » is familiar for…',['I have arrived.','I didn’t get it.','I bought it.'],1,'Capter can mean understand in casual speech.'],
['Ask someone to explain differently.',['Je prends la carte.','Je pars demain.','Tu peux expliquer autrement ?'],2,'Autrement means in another way.']],[
['« Tu peux parler moins vite ? » means…',['Can you speak less quickly?','Can you pay less?','Can you arrive earlier?'],0,'Moins vite means less quickly.'],
['You understood after clarification.',['Ah, d’accord, je vois !','C’est combien ?','J’ai une valise.'],0,'Je vois acknowledges understanding.']]);
function addPractice(id,rows){practiceSets.find(s=>s.id===id).items.push(...rows.map(q=>({difficulty:q[0],q:q[1],options:q[2],answer:q[3],why:q[4],...(q[5]?{audio:q[5]}:{})})))}
addPractice('natural',[
['A2','Your hotel room is ready. Ask for the Wi-Fi password.',['Quel est le mot de passe Wi-Fi ?','Je réclame le code de l’Internet.','Où est votre réseau informatique ?'],0,'Mot de passe Wi-Fi is a common straightforward phrase.'],
['A1','You meet a new friend and want to ask where they are from.',['D’où proviens-tu géographiquement ?','Tu viens d’où ?','Quelle est ton origine de provenance ?'],1,'Tu viens d’où ? is a natural everyday question.'],
['A1','A stranger asks you for directions but you are not sure.',['Je ne suis pas certain de mes connaissances topographiques.','Je suis la direction.','Désolé, je ne sais pas.'],2,'A simple apology and an honest answer are enough.'],
['A1','Ask a server politely if you can pay by card.',['Je peux payer par carte ?','Je souhaite effectuer une transaction électronique.','Carte !'],0,'This is a very common polite request.'],
['B1','Your friend is running late. Reassure them.',['Je vous informe que le retard est sans conséquence.','T’inquiète, prends ton temps.','Je suis le temps.'],1,'These short friendly phrases are common in conversations.'],
['A2','Tell someone you really liked the city.',['J’ai adoré cette ville !','La commune a obtenu mon approbation.','Je suis aimé la ville.'],0,'J’ai adoré conveys enthusiasm naturally.'],
['A2','Make plans to meet around noon.',['Je propose une rencontre à une heure approximative du milieu de la journée.','Mange midi route.','On se retrouve vers midi ?'],2,'On se retrouve vers… is a useful planning expression.'],
['B1','You didn’t catch something a friend said.',['Attends, j’ai pas compris.','Veuillez fournir une clarification exhaustive.','Je suis compris.'],0,'Attends, j’ai pas compris is natural among friends.']
]);
const newOrder=[
['A1','Can I pay by card?',['par carte','payer','Je peux'],['Je peux','payer','par carte'],'Je peux payer par carte ?','Je peux + infinitive asks permission.'],
['A1','I have a reservation.',['une réservation','J’ai'],['J’ai','une réservation'],'J’ai une réservation.','J’ai is the present form of avoir.'],
['A1','I don’t know.',['pas','sais','Je','ne'],['Je','ne','sais','pas'],'Je ne sais pas.','Ne… pas surrounds the conjugated verb.'],
['A2','I missed my train.',['mon train','raté','J’ai'],['J’ai','raté','mon train'],'J’ai raté mon train.','J’ai + raté describes a completed action.'],
['A1','Where do you live?',['où','Tu','habites'],['Tu','habites','où'],'Tu habites où ?','Où at the end is common in spoken questions.'],
['A2','We will meet tomorrow.',['demain','retrouve','On','se'],['On','se','retrouve','demain'],'On se retrouve demain.','Se retrouver means meet up.'],
['A1','Can you repeat, please?',['répéter','Vous pouvez','s’il vous plaît'],['Vous pouvez','répéter','s’il vous plaît'],'Vous pouvez répéter, s’il vous plaît ?','Pouvoir with an infinitive is useful for polite requests.'],
['A1','I like watching movies.',['des films','J’aime bien','regarder'],['J’aime bien','regarder','des films'],'J’aime bien regarder des films.','Aimer bien + infinitive expresses a preference.']
];
practiceSets.find(s=>s.id==='order').items.push(...newOrder.map(q=>({difficulty:q[0],type:'order',q:q[1],tokens:q[2],correct:q[3],model:q[4],why:q[5]})));
addPractice('fill',[
['A1','Je cherche ___ gare.',['le','la','un'],1,'Gare is feminine.'],
['A2','Vous pouvez parler plus ___ ?',['lentement','loin','hier'],0,'Plus lentement means more slowly.'],
['A1','Je voudrais une table ___ deux.',['avec','pour','de'],1,'Pour deux means for two people.'],
['A1','J’ai faim, on va ___ ?',['manger','mangé','mangeait'],0,'Va + infinitive is a natural way to suggest an action.'],
['A2','Je viens ___ États-Unis.',['du','des','de le'],1,'Des États-Unis is used for from the United States.'],
['A2','Hier, j’___ visité le musée.',['ai','est','as'],0,'J’ai visité describes a completed action.'],
['B1','Ça te ___ d’aller te balader ?',['dit','fait','arrive'],0,'Ça te dit de… is a common invitation.'],
['A2','Je suis en retard ___ le bus était en retard aussi.',['mais','parce que','donc que'],1,'Parce que explains the reason.']
]);
addPractice('listen',[
['A1','Listen and identify the meaning.',['I’m looking for the station.','I’m at the hotel.','I have a reservation.'],0,'Chercher means to look for.','Je cherche la gare.'],
['A1','Listen and identify the meaning.',['What’s your name?','What time are you leaving?','Where do you come from?'],2,'Tu viens d’où asks origin.','Tu viens d’où ?'],
['A1','Listen and identify the meaning.',['The room is ready.','The room is expensive.','The room is closed.'],0,'La chambre means room.','La chambre est prête.'],
['A1','Listen and identify the meaning.',['I have an allergy.','I have a ticket.','I have an idea.'],0,'Une allergie means an allergy.','J’ai une allergie.'],
['A2','Listen and identify the meaning.',['I missed my train.','I bought a train ticket.','I’m on the train.'],0,'Rater means miss in this context.','J’ai raté mon train.'],
['A2','Listen and identify the meaning.',['We meet yesterday.','Shall we meet around noon?','We’re leaving tonight.'],1,'Vers midi means around noon.','On se retrouve vers midi ?'],
['A2','Listen and identify the meaning.',['I can’t hear you well.','I can’t see you.','I disagree.'],0,'Entendre means hear.','Je vous entends mal.'],
['B1','Listen and identify the meaning.',['Don’t worry, take your time.','Hurry up, we’re late.','Wait, I need a ticket.'],0,'Prends ton temps means take your time.','T’inquiète, prends ton temps.']
]);
addPractice('register',[
['A1','You ask a museum employee where the toilets are.',['Excusez-moi, où sont les toilettes ?','Yo, les toilettes c’est où ?','Montre-moi les toilettes.'],0,'A simple polite question works with an unfamiliar person.'],
['B1','Tell a close friend you’ll arrive soon.',['Je vous informe de mon arrivée prochaine.','T’inquiète, j’arrive bientôt.','Veuillez agréer mon arrivée.'],1,'This is a friendly casual update.'],
['B1','You write a message to confirm a hotel booking.',['Mdr, c’est bon ?','Wesh, confirme.','Bonjour, je souhaiterais confirmer ma réservation.'],2,'Use standard phrasing when writing to a service provider.'],
['A2','Your friend asks whether you enjoyed the concert.',['C’était trop bien !','Je vous prie de recevoir mes salutations.','Selon mes conclusions, le concert fut admissible.'],0,'Trop bien is natural in an informal conversation.'],
['B1','You ask an unfamiliar person who is older than you to repeat.',['Tu peux répéter, là ?','Excusez-moi, pourriez-vous répéter ?','Répète.'],1,'Vous and a polite request are a safe starting point.'],
['A2','You’re texting a close friend. What is a casual way to agree?',['Veuillez noter mon assentiment.','Je souhaite avancer vers une solution.','Ça marche !'],2,'Ça marche accepts a plan naturally.'],
['B1','Choose a neutral way to disagree in a discussion.',['Je ne suis pas tout à fait d’accord.','Tu dis n’importe quoi.','Mdr, la flemme.'],0,'This phrase leaves room for a different opinion.'],
['A1','You want to thank a hotel receptionist before leaving.',['Ouais, ciao.','Merci beaucoup, bonne journée !','Tkt, à plus.'],1,'Merci and bonne journée are friendly and appropriate.']
]);
addPractice('mistakes',[
['A1','Which asks if someone speaks English?',['Vous parlez anglais ?','Vous parlez en anglais vous ?','Vous êtes parler anglais ?'],0,'Parler anglais takes no en in this question.'],
['A2','Which says “I’m going to my friend’s place”?',['Je vais à mon ami.','Je vais chez mon ami.','Je vais mon ami.'],1,'Chez is used for a person’s home or place.'],
['A1','Which means “I’m 20 years old”?',['Je suis âgé 20.','Je fais 20 années.','J’ai 20 ans.'],2,'French uses avoir for age.'],
['A1','Which says “I’m cold”?',['J’ai froid.','Je suis froid.','Je fais froid.'],0,'Avoir froid describes the feeling of being cold.'],
['A1','Which means “I’m going to Paris”?',['Je vais en Paris.','Je vais à Paris.','Je vais Paris.'],1,'À is used with most cities.'],
['A1','Which means “a nice day”?',['Un beau journée.','Une beau journée.','Une belle journée.'],2,'Journée is feminine, so belle agrees with it.'],
['A2','Which means “I need help”?',['J’ai besoin d’aide.','Je suis besoin aide.','J’ai besoin aide.'],0,'Avoir besoin de is the full expression; de elides before aide.'],
['A2','Which means “I’m waiting for the bus”?',['J’attends pour le bus.','J’attends le bus.','Je regarde pour le bus.'],1,'Attendre takes a direct object in this context.']
]);
