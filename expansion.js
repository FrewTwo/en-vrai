const immersionStories=[
{id:'arrival',title:'Your first day in France',place:'Paris',desc:'Arrive, find your way, order lunch and check into your hotel.',steps:[
{place:'At the airport',speaker:'Information desk',line:'Bonjour ! Je peux vous aider ?',translation:'Hello! Can I help you?',goal:'Ask where to catch the train to Paris.',options:['Bonjour, où est le train pour Paris ?','Je voudrais une table pour deux.','J’ai déjà mangé.'],answer:0,why:'A greeting followed by « où est… ? » is polite and clear.',reply:'Bien sûr, suivez les panneaux pour la gare.',replyEn:'Of course, follow the signs to the train station.'},
{place:'At the station',speaker:'Ticket agent',line:'Vous allez où ?',translation:'Where are you going?',goal:'Ask for one ticket to central Paris.',options:['Un verre d’eau, merci.','Je voudrais un billet pour Paris, s’il vous plaît.','C’est combien de cafés ?'],answer:1,why:'« Je voudrais un billet pour… » is an excellent polite request.',reply:'Voilà votre billet. Bon voyage !',replyEn:'Here is your ticket. Have a good trip!'},
{place:'Finding your way',speaker:'Passer-by',line:'Vous cherchez quelque chose ?',translation:'Are you looking for something?',goal:'Ask if the hotel is far on foot.',options:['Vous avez un café ?','Je suis français.','Excusez-moi, l’hôtel, c’est loin à pied ?'],answer:2,why:'« C’est loin à pied ? » is useful for walking directions.',reply:'Non, c’est à deux pas, tout droit puis à gauche.',replyEn:'No, it’s very close, straight ahead and then left.'},
{place:'At a café',speaker:'Server',line:'Vous avez choisi ?',translation:'Have you decided?',goal:'Order a sandwich and a glass of water.',options:['Je vais prendre un sandwich et un verre d’eau, s’il vous plaît.','Je suis un sandwich.','Je voudrais partir demain.'],answer:0,why:'The expression « Je vais prendre… » sounds natural when ordering.',reply:'Très bien, je vous apporte ça.',replyEn:'Very good, I’ll bring that to you.'},
{place:'Paying the bill',speaker:'Server',line:'Tout s’est bien passé ?',translation:'Was everything all right?',goal:'Say yes and ask to pay by card.',options:['Non, il est en retard.','Oui, très bien ! Je peux payer par carte ?','Je vais prendre le train.'],answer:1,why:'« Je peux payer par carte ? » is an everyday question.',reply:'Oui, bien sûr !',replyEn:'Yes, of course!'},
{place:'Checking in',speaker:'Receptionist',line:'Bonjour, vous avez une réservation ?',translation:'Hello, do you have a reservation?',goal:'Say you have a reservation for two people.',options:['Non, je veux un billet.','Où est la plage ?','Oui, j’ai une réservation pour deux personnes.'],answer:2,why:'J’ai une réservation gives the essential information clearly.',reply:'Parfait, bienvenue ! Voici votre clé.',replyEn:'Perfect, welcome! Here is your key.'}
]},
{id:'coast',title:'A day on the French coast',place:'Pornic',desc:'Explore a small coastal town, meet locals and practise everyday French.',steps:[
{place:'The old harbour',speaker:'Local',line:'Vous visitez la ville ?',translation:'Are you visiting the town?',goal:'Say that it is your first time here.',options:['Oui, c’est la première fois que je viens ici.','Non, je paie par carte.','Je ferme à midi.'],answer:0,why:'« C’est la première fois que… » describes a first experience.',reply:'Alors, profitez bien de Pornic !',replyEn:'Then enjoy Pornic!'},
{place:'At the market',speaker:'Vendor',line:'Bonjour ! Vous cherchez quelque chose ?',translation:'Hello! Are you looking for something?',goal:'Ask how much the strawberries cost.',options:['Je suis à la gare.','C’est combien, les fraises ?', 'Quelle heure est-il ?'],answer:1,why:'« C’est combien, … ? » is an everyday way to ask a price.',reply:'Cinq euros la barquette.',replyEn:'Five euros per punnet.'},
{place:'Meeting a friend',speaker:'Friend',line:'Ça te dit d’aller te balader ?',translation:'Fancy going for a walk?',goal:'Agree enthusiastically.',options:['Carrément ! On va où ?','Je ne suis pas un billet.','Le train est en retard.'],answer:0,why:'« Carrément » expresses strong informal agreement.',reply:'On peut longer la côte, c’est super beau.',replyEn:'We can walk along the coast, it’s really beautiful.'},
{place:'After the walk',speaker:'Friend',line:'Alors, t’en penses quoi ?',translation:'So, what do you think?',goal:'Say that you really liked it and would like to come back.',options:['Je suis la plage.','J’ai adoré ! J’aimerais bien revenir.','Un café à emporter, s’il vous plaît.'],answer:1,why:'« J’ai adoré » is a natural way to express enthusiasm about an experience.',reply:'Trop bien ! On reviendra quand tu veux.',replyEn:'That’s great! We’ll come back whenever you want.'}
]}];
// Branching everyday conversations. Valid replies lead to another scene;
// unsuitable replies explain the mismatch and allow the learner to try again.
const imNode=(speaker,line,translation,goal,choices)=>({speaker,line,translation,goal,choices});
const imYes=(fr,en,note,next)=>({fr,en,note,next});
const imNo=(fr,en,note)=>({fr,en,note,next:null});
const branchingImmersion=[
{id:'bakery',title:'At the bakery',place:'Boulangerie',level:'A1',desc:'Order breakfast, ask about a product and pay politely.',nodes:{
start:imNode('Baker','Bonjour ! Qu’est-ce que je vous sers ?','Hello! What can I get you?','Choose something to order.',[
imYes('Bonjour, une tradition, s’il vous plaît.','Hello, a traditional baguette, please.','In a bakery, une tradition is shorthand for une baguette de tradition.','bread'),
imYes('Bonjour, deux croissants, s’il vous plaît.','Hello, two croissants, please.','State the quantity and product, followed by s’il vous plaît.','pastry'),
imNo('Bonjour, je suis deux croissants.','Hello, I am two croissants.','Use je voudrais, je vais prendre, or simply the product name to order.')]),
bread:imNode('Baker','Bien sûr. Je vous la coupe ?','Of course. Shall I slice it for you?','Say whether you want your baguette sliced.',[
imYes('Non merci, c’est très bien comme ça.','No thanks, it’s fine as it is.','A polite refusal.','extra'),
imYes('Oui, je veux bien, merci.','Yes, please, thank you.','Je veux bien is a friendly way to accept an offer.','extra'),
imNo('Oui, je vous coupe.','Yes, I’ll cut you.','The baker is offering to slice the bread for you, not asking you to do it.')]),
pastry:imNode('Baker','Très bien. Avec ceci ?','Very good. Anything else?','Say whether you want anything else.',[
imYes('Je vais prendre un pain au chocolat aussi.','I’ll have a pain au chocolat too.','Aussi adds another item naturally.','extra'),
imNo('C’est à quelle heure ?','What time is it?','Avec ceci asks if you want to add something to your order.'),
imYes('Non, c’est tout, merci.','No, that’s all, thanks.','C’est tout is useful when your order is complete.','pay')]),
extra:imNode('Baker','Autre chose ?','Anything else?','Finish the order or add another item.',[
imNo('Je ne suis pas autre chose.','I am not anything else.','Respond to the offer, rather than describing yourself.'),
imYes('Non merci, ce sera tout.','No thanks, that’ll be all.','A natural way to finish ordering.','pay'),
imYes('Un petit sachet, si possible.','A small bag, if possible.','Si possible makes a small request politely.','pay')]),
pay:imNode('Baker','Voilà pour vous. Vous réglez comment ?','Here you go. How are you paying?','Choose a payment method.',[
imYes('Par carte, s’il vous plaît.','By card, please.','Par carte is the usual wording.','finish'),
imNo('Je règle la porte.','I adjust the door.','Régler here means to pay, not adjust.'),
imYes('En espèces, merci.','In cash, thanks.','En espèces means in cash.','finish')]),
finish:imNode('Baker','Merci, bonne journée !','Thank you, have a good day!','Say goodbye politely.',[
imNo('Merci, bonne nuit !','Thanks, good night!','Bonne nuit is normally used at bedtime, not as a daytime goodbye.'),
imYes('Merci, à vous aussi !','Thanks, you too!','À vous aussi returns the wish politely.','done'),
imYes('Merci, au revoir !','Thanks, goodbye!','A simple, friendly departure.','done')])}},
{id:'introductions',title:'Meeting someone new',place:'Language meetup',level:'A1–A2',desc:'Introduce yourself and find a shared topic of conversation.',nodes:{
start:imNode('Camille','Salut ! Moi, c’est Camille. Et toi ?','Hi! I’m Camille. And you?','Introduce yourself naturally.',[
imNo('Je suis de la France, merci.','I am from the France, thanks.','Camille is asking for your name; use moi, c’est or je m’appelle.'),
imYes('Salut ! Moi, c’est Alex.','Hi! I’m Alex.','Moi, c’est… is relaxed and common.','origin'),
imYes('Enchanté ! Je m’appelle Alex.','Nice to meet you! My name is Alex.','Je m’appelle gives your name clearly; enchanté(e) is a greeting.','origin')]),
origin:imNode('Camille','Tu viens d’où, Alex ?','Where are you from, Alex?','Say where you are from, using an example identity.',[
imYes('Je viens d’Angleterre.','I’m from England.','D’ is used before the vowel in Angleterre.','language'),
imNo('Je viens à mercredi.','I come on Wednesday.','D’où asks about a place of origin, not time.'),
imYes('Je suis originaire du Canada.','I’m originally from Canada.','Originaire de means originally from; de + le becomes du.','language')]),
language:imNode('Camille','Et ça fait longtemps que tu apprends le français ?','And have you been learning French for a long time?','Describe how long you have been learning.',[
imYes('Je débute, j’apprends depuis quelques semaines.','I’m a beginner; I’ve been learning for a few weeks.','Depuis with the present describes an activity that continues now.','beginner'),
imYes('Ça fait un an que j’apprends.','I’ve been learning for a year.','Ça fait… que is a natural duration construction.','experienced'),
imNo('J’apprends il y a un an.','I learn a year ago.','Use depuis or ça fait… que for an ongoing activity.')]),
beginner:imNode('Camille','Ah, super ! Tu veux qu’on parle un peu plus lentement ?','Oh, great! Do you want us to speak a little more slowly?','Accept or decline the offer.',[
imYes('Oui, je veux bien, merci !','Yes, please, thanks!','Je veux bien accepts an offer without sounding demanding.','hobby'),
imYes('Ça va, mais je te dirai si je ne comprends pas.','I’m okay, but I’ll tell you if I don’t understand.','Here ça va means you can manage.','hobby'),
imNo('Oui, je te ne comprends pas.','Yes, I you not understand.','The natural negative order is je ne te comprends pas.')]),
experienced:imNode('Camille','Ah oui ! Tu arrives à suivre une conversation ?','Oh, right! Can you follow a conversation?','Describe your comprehension.',[
imNo('Je suis en train de discuter avec quelqu’un.','I’m talking with someone right now.','This says what you are doing now, not whether you generally understand conversations.'),
imYes('La plupart du temps, oui.','Most of the time, yes.','La plupart du temps expresses frequency.','hobby'),
imYes('Ça dépend, quand les gens parlent vite, c’est plus dur.','It depends; when people speak fast, it’s harder.','Ça dépend introduces a qualification.','hobby')]),
hobby:imNode('Camille','Et sinon, tu fais quoi de ton temps libre ?','And otherwise, what do you do in your free time?','Share a hobby and return the question.',[
imYes('J’aime bien dessiner. Et toi ?','I like drawing. How about you?','Et toi ? keeps a conversation going.','done'),
imNo('Je fais mon libre temps demain.','I do my free time tomorrow.','Use j’aime, je fais or je joue with an activity.'),
imYes('Je fais un peu de sport et je lis beaucoup. Et toi ?','I do a bit of sport and read a lot. How about you?','A natural answer that invites Camille to reply.','done')])}},
{id:'directions',title:'Lost in the city',place:'City centre',level:'A1–A2',desc:'Ask for directions and decide whether to walk or take the bus.',nodes:{
start:imNode('Passer-by','Bonjour, vous avez besoin d’aide ?','Hello, do you need some help?','Ask how to get to the library.',[
imYes('Oui, excusez-moi, où se trouve la bibliothèque ?','Yes, excuse me, where is the library?','Où se trouve… ? is a polite way to ask for a location.','route'),
imNo('La bibliothèque trouve où moi ?','The library finds where me?','Use où est… or où se trouve… to ask where somewhere is.'),
imYes('Oui, comment je peux aller à la bibliothèque ?','Yes, how can I get to the library?','Comment je peux aller à… asks for directions naturally.','route')]),
route:imNode('Passer-by','Elle est à quinze minutes à pied. Il y a aussi un bus.','It’s a fifteen-minute walk. There’s also a bus.','Choose how you want to get there.',[
imYes('Je préfère y aller à pied.','I’d rather walk there.','Y replaces the destination already mentioned.','walk'),
imYes('Je vais plutôt prendre le bus.','I think I’ll take the bus instead.','Plutôt introduces a preference between options.','bus'),
imNo('Je prends la bibliothèque.','I’ll take the library.','Take the bus, or choose to walk to the library.')]),
walk:imNode('Passer-by','Continuez tout droit, puis tournez à gauche au feu.','Go straight on, then turn left at the traffic lights.','Clarify the directions.',[
imNo('Je tourne à hier ?','Do I turn yesterday?','Ask about a direction or landmark.'),
imYes('À gauche, au feu rouge, c’est bien ça ?','Left at the traffic lights, is that right?','C’est bien ça ? checks that you understood.','landmark'),
imYes('D’accord, et après le feu, je continue longtemps ?','Okay, and after the lights, do I keep going for long?','Use après to ask about the next part of the route.','landmark')]),
bus:imNode('Passer-by','Prenez le bus 4, juste en face.','Take bus 4, just across the street.','Ask where to get off.',[
imYes('Je dois descendre à quel arrêt ?','Which stop should I get off at?','Descendre à un arrêt means getting off at a stop.','stop'),
imNo('Je dois monter dans la bibliothèque ?','Do I need to get on inside the library?','Ask about the bus stop, not the library building.'),
imYes('Vous savez où il faut descendre ?','Do you know where to get off?','Il faut + infinitive expresses what is needed.','stop')]),
landmark:imNode('Passer-by','Vous verrez la bibliothèque juste après la pharmacie.','You’ll see the library just after the pharmacy.','Check where the building is.',[
imYes('Donc, c’est après la pharmacie. Merci beaucoup !','So it’s after the pharmacy. Thank you very much!','Donc introduces your conclusion.','finish'),
imNo('Donc, elle est avant la pharmacie.','So it’s before the pharmacy.','Après means after, not before.'),
imYes('Ah, je vois. Merci pour votre aide !','Ah, I see. Thanks for your help!','Je vois can mean I understand.','finish')]),
stop:imNode('Passer-by','Descendez à l’arrêt Mairie. La bibliothèque est à côté.','Get off at the Town Hall stop. The library is next to it.','Confirm that you understood.',[
imNo('C’est à côté de la mer ?','Is it next to the sea?','Mairie means town hall, not sea.'),
imYes('À l’arrêt Mairie, d’accord. Merci !','At the Town Hall stop, okay. Thanks!','Repeating the key detail helps confirm the information.','finish'),
imYes('Parfait, merci beaucoup pour votre aide !','Perfect, thanks so much for your help!','Pour votre aide is a polite acknowledgment.','finish')]),
finish:imNode('Passer-by','Je vous en prie, bonne journée !','You’re welcome, have a good day!','End the conversation.',[
imYes('Bonne journée à vous aussi !','Have a good day too!','Return the wish using vous in a polite conversation.','done'),
imNo('Merci, à gauche à vous aussi.','Thanks, left to you too.','Use a greeting or farewell here.'),
imYes('Merci, au revoir !','Thank you, goodbye!','Simple and polite.','done')])}},
{id:'groceries',title:'Shopping at the market',place:'Outdoor market',level:'A2',desc:'Choose produce, ask about prices and specify quantities.',nodes:{
start:imNode('Vendor','Bonjour ! Je vous mets quoi aujourd’hui ?','Hello! What can I get you today?','Choose fruit or vegetables.',[
imYes('Je voudrais des pommes, s’il vous plaît.','I’d like some apples, please.','Des is the plural indefinite article.','apples'),
imNo('Je voudrais une pomme des.','I’d like an apple some.','Use une pomme for one apple or des pommes for several.'),
imYes('Il me faudrait des tomates.','I’d need some tomatoes.','Il me faudrait is a polite, slightly indirect request.','tomatoes')]),
apples:imNode('Vendor','On a des pommes plutôt sucrées et d’autres plus acidulées.','We have some rather sweet apples and others that are more tangy.','Choose the kind you prefer.',[
imYes('Je préfère les plus sucrées.','I prefer the sweeter ones.','Les plus sucrées refers back to the apples.','quantity'),
imYes('Les acidulées, ce sera parfait.','The tangy ones will be perfect.','The adjective can stand for the noun with les.','quantity'),
imNo('Je voudrais les plus salées.','I’d like the saltiest ones.','The vendor offered sweet or tangy apples, not salty ones.')]),
tomatoes:imNode('Vendor','Vous les voulez pour une salade ou pour cuisiner ?','Do you want them for a salad or for cooking?','Explain how you will use them.',[
imNo('Je cuisine à la salade.','I cook at the salad.','Use pour une salade or pour cuisiner to state the purpose.'),
imYes('C’est pour faire une salade.','They’re for making a salad.','C’est pour + infinitive expresses the purpose.','quantity'),
imYes('C’est pour faire une sauce.','They’re for making a sauce.','Pour faire une sauce explains what you plan to cook.','quantity')]),
quantity:imNode('Vendor','Très bien. Je vous en mets combien ?','Very good. How much shall I give you?','Specify a quantity.',[
imYes('Un demi-kilo, ça ira.','Half a kilo will do.','Ça ira can mean that amount is enough.','price'),
imYes('Un kilo, s’il vous plaît.','One kilo, please.','A quantity can be used without repeating de pommes or de tomates.','price'),
imNo('Combien de bonjour ?','How many hellos?','The vendor is asking for the quantity of produce.')]),
price:imNode('Vendor','Voilà, c’est 4 euros 50.','Here you go, that’s €4.50.','Check the price or pay.',[
imNo('Quatre heures cinquante ?','Four fifty in time?','Euros and centimes refer to money, not time.'),
imYes('D’accord, je peux payer par carte ?','Okay, can I pay by card?','Payer par carte is a common payment question.','finish'),
imYes('Voilà, je vous donne cinq euros.','Here, I’m giving you five euros.','State the amount you hand over.','finish')]),
finish:imNode('Vendor','Merci beaucoup, à la prochaine !','Thanks a lot, see you next time!','Say goodbye.',[
imYes('Merci, bonne journée !','Thanks, have a good day!','A friendly and polite farewell.','done'),
imNo('À la première, merci !','See you the first time, thanks!','À la prochaine means until next time.'),
imYes('À la prochaine !','See you next time!','You can return the phrase naturally.','done')])}},
{id:'friends',title:'Making weekend plans',place:'With friends',level:'A2–B1',desc:'Follow a relaxed chat, make plans and negotiate the time.',nodes:{
start:imNode('Friend','Ça te dit de faire un truc samedi ?','Fancy doing something on Saturday?','React to the invitation.',[
imYes('Carrément ! T’avais quelque chose en tête ?','Absolutely! Did you have something in mind?','Carrément is enthusiastic; t’avais is conversational for tu avais.','options'),
imNo('Je dis samedi à toi.','I say Saturday to you.','Ça te dit ? is an invitation, not a request to repeat words.'),
imYes('Pourquoi pas ! Tu pensais à quoi ?','Sure, why not! What were you thinking of?','Pourquoi pas shows openness to the idea.','options')]),
options:imNode('Friend','On pourrait se faire un ciné ou aller se balader.','We could go to the movies or go for a walk.','Choose the activity you prefer.',[
imYes('Un ciné, ça me tente bien.','A movie sounds good to me.','Ça me tente means it appeals to you.','cinema'),
imYes('Plutôt une balade, s’il fait beau.','A walk instead, if the weather is good.','Si + present introduces a condition here.','walk'),
imNo('Je me balade un cinéma.','I walk a cinema.','Use se faire un ciné or aller se balader, not both in one construction.')]),
cinema:imNode('Friend','Ça marche ! Tu veux voir une comédie ou un film d’aventure ?','Sounds good! Do you want to see a comedy or an adventure film?','Choose a film genre.',[
imYes('Une comédie, ça me ferait du bien.','A comedy would be nice.','Ça me ferait du bien means it would do you good.','time'),
imNo('Je veux regarder à une comédie.','I want to watch at a comedy.','Regarder takes a direct object: regarder une comédie.'),
imYes('Je suis plutôt partant pour un film d’aventure.','I’m more up for an adventure film.','Être partant pour is familiar and expresses willingness.','time')]),
walk:imNode('Friend','On peut aller au parc, ou longer la rivière.','We can go to the park or walk along the river.','Pick a location.',[
imNo('On est le parc.','We are the park.','Use aller au parc for going to the park.'),
imYes('Le long de la rivière, c’est sympa.','Along the river sounds nice.','Le long de indicates following the length of something.','time'),
imYes('Le parc, ça me va très bien.','The park works perfectly for me.','Ça me va expresses agreement.','time')]),
time:imNode('Friend','On se retrouve vers quinze heures ?','Shall we meet around three?','Accept or suggest an alternative.',[
imYes('Nickel, quinze heures, ça me va.','Perfect, three works for me.','Nickel is an informal way to say perfect.','confirm'),
imYes('Je peux plutôt vers seize heures, ça t’arrange ?','I can do around four instead; does that work for you?','Ça t’arrange ? checks convenience for the other person.','later'),
imNo('Non, je suis quinze heures.','No, I am three o’clock.','Use je peux à… or propose an alternative time.')]),
confirm:imNode('Friend','Super, je t’envoie le lieu tout à l’heure.','Great, I’ll send you the location in a little while.','Confirm the plan.',[
imYes('Ça roule, à samedi !','Sounds good, see you Saturday!','Ça roule is a friendly way to confirm a plan.','done'),
imNo('À hier !','See you yesterday!','À samedi refers to the upcoming Saturday.'),
imYes('Parfait, on se tient au jus.','Perfect, we’ll keep each other posted.','Se tenir au jus is very informal for keeping each other updated.','done')]),
later:imNode('Friend','Ouais, pas de souci, seize heures alors !','Yeah, no problem, four then!','Confirm the new time.',[
imYes('Top, merci ! À samedi !','Great, thanks! See you Saturday!','Top conveys positive agreement in casual speech.','done'),
imNo('On se retrouve à quinze, donc.','We’ll meet at three, then.','The new time is seize heures, four o’clock.'),
imYes('Impeccable, je te confirme le lieu après.','Perfect, I’ll confirm the location with you later.','Impeccable can mean that everything is settled.','done')])}},
{id:'restaurant',title:'Eating at a restaurant',place:'Restaurant',level:'A2',desc:'Ask about the menu, order a meal and handle the bill.',nodes:{
start:imNode('Server','Bonjour ! Vous avez choisi ou vous voulez encore un peu de temps ?','Hello! Have you decided or would you like a little more time?','Choose a meal or ask about the menu.',[
imYes('Je vais prendre le plat du jour.','I’ll have the dish of the day.','Je vais prendre is very common for ordering.','dish'),
imNo('Je prends le temps du jour.','I’ll take the time of the day.','Plat du jour means daily special; un peu de temps means some time.'),
imYes('Vous me conseillez quoi, comme plat ?','What dish would you recommend?','Comme plat narrows the question to main dishes.','recommend')]),
dish:imNode('Server','Très bien. Vous le préférez avec des frites ou une salade ?','Very good. Would you prefer it with fries or a salad?','Choose the side dish.',[
imYes('Avec une salade, s’il vous plaît.','With a salad, please.','Avec + noun specifies the accompaniment.','drink'),
imYes('Des frites, merci.','Fries, thanks.','Answering with the item alone is natural in this context.','drink'),
imNo('Sans ou une salade.','Without or a salad.','Choose avec une salade or avec des frites.')]),
recommend:imNode('Server','Le gratin de légumes est très bon aujourd’hui.','The vegetable gratin is very good today.','Respond to the recommendation.',[
imNo('Le gratin est demain.','The gratin is tomorrow.','The server says it is available today.'),
imYes('Alors je vais prendre ça, merci.','Then I’ll have that, thanks.','Ça refers to the dish just recommended.','drink'),
imYes('Il y a du fromage dedans ?','Is there cheese in it?','Dedans means inside or in it.','ingredient')]),
ingredient:imNode('Server','Oui, il y a un peu de fromage dessus.','Yes, there’s a little cheese on top.','Acknowledge the answer and choose.',[
imYes('D’accord, ça me convient.','Okay, that suits me.','Ça me convient expresses that the option works for you.','drink'),
imNo('Je suis le fromage.','I am the cheese.','Ask for or accept a dish, rather than describing yourself.'),
imYes('Je préfère le plat du jour, alors.','I’d prefer the daily special, then.','Alors introduces the choice made after receiving information.','dish')]),
drink:imNode('Server','Et comme boisson, je vous apporte quelque chose ?','And to drink, can I bring you something?','Order a non-alcoholic drink.',[
imYes('Une carafe d’eau, s’il vous plaît.','A jug of water, please.','Une carafe d’eau is a common restaurant request.','after'),
imNo('Une addition d’eau, merci.','A bill of water, thanks.','L’addition is the bill; ask for une carafe or un verre d’eau.'),
imYes('Un jus de pomme, merci.','An apple juice, thanks.','Un jus de + fruit gives the drink name.','after')]),
after:imNode('Server','Alors, tout s’est bien passé ?','So, was everything all right?','Give feedback and ask for the bill.',[
imYes('Oui, c’était très bon. L’addition, s’il vous plaît.','Yes, it was very good. The bill, please.','L’addition is the standard term for the restaurant bill.','done'),
imNo('Oui, donnez-moi la soustraction.','Yes, give me the subtraction.','The bill is l’addition, not the mathematical opposite.'),
imYes('Très bien, merci. On peut régler ?','Very well, thanks. Can we pay?','Régler is another common verb for settling the bill.','done')])}},
{id:'station',title:'A change at the station',place:'Railway station',level:'B1',desc:'Understand an announcement, ask for clarification and adapt to a change.',nodes:{
start:imNode('Station announcement','En raison d’un incident technique, le train à destination de Rennes aura environ vingt minutes de retard.','Due to a technical issue, the train to Rennes will be about twenty minutes late.','Ask the station agent about the delay or check the platform.',[
imYes('Excusez-moi, le retard est bien de vingt minutes ?','Excuse me, it’s a twenty-minute delay, right?','Bien confirms information you think you understood.','delay'),
imNo('Le train est en avance de vingt minutes, donc ?','So the train is twenty minutes early?','De retard means late, not early.'),
imYes('Est-ce que le quai de départ a changé ?','Has the departure platform changed?','Quai means platform in a station.','platform')]),
delay:imNode('Station agent','Pour le moment, oui, mais l’horaire risque encore de bouger.','For now, yes, but the time may still change.','Ask where to find updated information.',[
imNo('D’accord, le nouvel horaire est donc définitif.','Okay, so the new time is final.','Risque encore de bouger means it may change again, so it is not final.'),
imYes('Où est-ce que je peux suivre les mises à jour ?','Where can I follow the updates?','Suivre les mises à jour means keeping track of changes.','screens'),
imYes('Les informations seront affichées sur les écrans ?','Will the information be displayed on the screens?','Affiché means displayed or posted.','screens')]),
platform:imNode('Station agent','Oui, le départ est désormais prévu voie B, au lieu de la voie A.','Yes, departure is now scheduled on platform B instead of platform A.','Confirm the new platform.',[
imYes('Voie B, c’est bien ça ?','Platform B, is that right?','Repeat the new information to confirm it.','screens'),
imYes('D’accord, merci. La voie B est indiquée sur les panneaux ?','Okay, thanks. Is platform B signposted?','Indiqué sur les panneaux means indicated on the signs.','screens'),
imNo('Donc je reste sur la voie A.','So I stay on platform A.','Au lieu de means instead of; B replaces A.')]),
screens:imNode('Station agent','Les écrans seront actualisés. Vous avez une correspondance à Rennes ?','The screens will be updated. Do you have a connection in Rennes?','Explain your travel situation.',[
imYes('Oui, et j’ai peur de la rater avec ce retard.','Yes, and I’m worried I’ll miss it because of this delay.','Rater une correspondance means missing a connection.','connection'),
imNo('Oui, le train arrive directement à Rennes, sans changement.','Yes, the train goes straight to Rennes without a change.','A connection means taking another train afterwards; direct arrival alone is not a connection.'),
imYes('Non, Rennes est ma destination finale.','No, Rennes is my final destination.','Destination finale clearly says there is no connection.','wait')]),
connection:imNode('Station agent','Dans ce cas, adressez-vous au personnel de bord à votre arrivée.','In that case, speak to the onboard staff when you arrive.','Confirm what to do.',[
imYes('D’accord, je demanderai au personnel de bord.','Okay, I’ll ask the onboard staff.','Demander à quelqu’un is to ask someone.','done'),
imNo('Je vais demander à un autre voyageur de modifier mon billet.','I’ll ask another passenger to change my ticket.','The advice is to ask the train staff, not another passenger.'),
imYes('Merci, je vais me renseigner auprès d’eux.','Thanks, I’ll ask them for information.','Se renseigner auprès de means obtain information from someone.','done')]),
wait:imNode('Station agent','Très bien. Je vous conseille de surveiller les écrans en attendant.','Very good. I recommend keeping an eye on the screens while you wait.','Acknowledge the instructions.',[
imNo('Je vais attendre sans regarder, alors.','I’ll wait without looking, then.','Surveiller means keeping an eye on something.'),
imYes('C’est noté, merci pour votre aide.','Got it, thanks for your help.','C’est noté is a natural acknowledgment.','done'),
imYes('D’accord, je reste attentif aux annonces.','Okay, I’ll pay attention to the announcements.','Rester attentif à means stay alert to something.','done')])}},
{id:'help',title:'Looking for a lost item',place:'Library reception',level:'B1',desc:'Describe a missing item, clarify where you last saw it and arrange to collect it.',nodes:{
start:imNode('Receptionist','Bonjour, qu’est-ce que je peux faire pour vous ?','Hello, what can I do for you?','Explain what you have misplaced.',[
imYes('Bonjour, je crois que j’ai oublié mon sac ici.','Hello, I think I left my bag here.','Oublier quelque chose quelque part means leaving something behind.','bag'),
imNo('Bonjour, je voudrais réserver une salle de lecture.','Hello, I’d like to reserve a reading room.','This would be appropriate for a booking, but your goal is to find a missing object.'),
imYes('J’ai perdu mon parapluie, vous l’auriez retrouvé ?','I lost my umbrella; might you have found it?','The conditional makes the question tentative and polite.','umbrella')]),
bag:imNode('Receptionist','Vous pourriez me le décrire ?','Could you describe it to me?','Describe the bag with useful details.',[
imYes('C’est un sac à dos noir, assez petit, avec une poche devant.','It’s a fairly small black backpack with a pocket at the front.','Color, size and distinguishing details help identify an item.','last'),
imNo('Je l’avais acheté il y a deux ans.','I bought it two years ago.','The question calls for identifying details rather than the date of purchase.'),
imYes('Il est bleu, avec une petite étiquette sur le côté.','It’s blue, with a little label on the side.','Sur le côté specifies the position of a detail.','last')]),
umbrella:imNode('Receptionist','Vous vous souvenez de sa couleur ?','Do you remember its color?','Describe the umbrella.',[
imNo('Je l’avais sur moi en arrivant.','I had it with me when I arrived.','That describes when you had it; the receptionist asks for its color.'),
imYes('Oui, il est vert foncé.','Yes, it’s dark green.','Foncé indicates a dark shade.','last'),
imYes('Il est noir avec des rayures blanches.','It’s black with white stripes.','Des rayures means stripes.','last')]),
last:imNode('Receptionist','Vous avez une idée de l’endroit où vous l’avez laissé ?','Do you have any idea where you left it?','Say where you last had the item.',[
imYes('Je pense que je l’ai laissé près de la fenêtre.','I think I left it near the window.','Je pense que softens a statement you are uncertain about.','check'),
imYes('La dernière fois que je l’ai vu, j’étais au premier étage.','The last time I saw it, I was on the first floor.','La dernière fois que introduces the last occurrence.','check'),
imNo('Je l’ai acheté dans un magasin près de chez moi.','I bought it in a shop near my home.','The receptionist needs to know where you last left the object, not where you bought it.')]),
check:imNode('Receptionist','Je vais vérifier aux objets trouvés. Vous pouvez patienter deux minutes ?','I’ll check lost and found. Can you wait two minutes?','Respond politely to the request.',[
imYes('Bien sûr, prenez votre temps.','Of course, take your time.','Prenez votre temps gives the other person room to act.','found'),
imNo('D’accord, je rentre chez moi tout de suite.','Okay, I’m going home right away.','The receptionist asks you to stay for two minutes while they check.'),
imYes('Oui, pas de problème, je reste ici.','Yes, no problem, I’ll stay here.','Pas de problème indicates cooperation.','found')]),
found:imNode('Receptionist','Bonne nouvelle : on a retrouvé un objet qui correspond à votre description.','Good news: we found an item that matches your description.','Thank the person and ask how to collect it.',[
imYes('Ah, super ! Je peux venir le récupérer maintenant ?','Oh, great! Can I come collect it now?','Récupérer means to collect or get something back.','done'),
imNo('Tant pis, je vais en acheter un autre.','Never mind, I’ll buy another one.','The item may have been found, so ask how to collect it rather than giving up immediately.'),
imYes('Merci beaucoup ! Où est-ce que je peux le récupérer ?','Thanks so much! Where can I collect it?','Où est-ce que introduces a natural location question.','done')])}}
];

const immersionEndings={
  bakery:['Baker','Au revoir, à bientôt !','Goodbye, see you soon!'],
  introductions:['Camille','Moi, j’aime surtout les balades et la photo. C’était sympa de discuter !','I mostly like walks and photography. It was nice chatting!'],
  directions:['Passer-by','Avec plaisir, bonne route !','My pleasure, have a good trip!'],
  groceries:['Vendor','Merci, au revoir !','Thank you, goodbye!'],
  friends:['Friend','Parfait, à samedi alors !','Perfect, see you Saturday then!'],
  restaurant:['Server','Bien sûr, je vous apporte ça.','Of course, I’ll bring that over.'],
  station:['Station agent','Je vous en prie, bon voyage !','You’re welcome, have a good journey!'],
  help:['Receptionist','Oui, suivez-moi, on va vérifier ensemble que c’est bien le vôtre.','Yes, follow me; we’ll check together that it’s yours.']
};
immersionStories[0].level='A1–A2';
immersionStories[1].level='A2';
immersionStories.push(...branchingImmersion);
const practiceSets=[
{id:'natural',title:'Natural or not?',desc:'Choose the phrasing that fits everyday French.',symbol:'≈',items:[
{difficulty:'A2',q:'You’re ordering at a bakery. Which sounds more natural and polite?',options:['Je désire acquérir une baguette.','Je vais prendre une baguette, s’il vous plaît.','Je suis une baguette.'],answer:1,why:'Je vais prendre is a common everyday ordering phrase.'},
{difficulty:'A2',q:'A friend asks what you did today. How would you naturally say “not much”?',options:['Pas grand-chose.','Pas une immense quantité.','Peu d’événements se sont produits.'],answer:0,why:'Pas grand-chose is concise and common in conversation.'},
{difficulty:'B1',q:'Ask a friend whether they want to go for a coffee.',options:['Souhaiterais-tu procéder à une consommation ?','Ça te dit d’aller prendre un café ?','Je voudrais un café.'],answer:1,why:'Ça te dit de… is a natural friendly suggestion.'},
{difficulty:'A1',q:'You don’t know where the station is. Ask politely.',options:['Localisez la gare pour moi.','Excusez-moi, où est la gare ?','Je connais une gare.'],answer:1,why:'Excusez-moi and a simple question are enough.'}]},
{id:'order',title:'Build a sentence',desc:'Put words in the right order to express yourself.',symbol:'▤',items:[
{difficulty:'A1',type:'order',q:'I would like a coffee, please.',tokens:['s’il vous plaît','un café','Je voudrais'],correct:['Je voudrais','un café','s’il vous plaît'],model:'Je voudrais un café, s’il vous plaît.',why:'Je voudrais + what you want + a polite ending.'},
{difficulty:'A1',type:'order',q:'Where is the station?',tokens:['la gare','Où','est'],correct:['Où','est','la gare'],model:'Où est la gare ?',why:'Où introduces a question about location.'},
{difficulty:'A2',type:'order',q:'We’re going to visit Nantes tomorrow.',tokens:['Nantes','On','demain','va','visiter'],correct:['On','va','visiter','Nantes','demain'],model:'On va visiter Nantes demain.',why:'Aller + infinitive expresses a future plan.'},
{difficulty:'A1',type:'order',q:'I don’t understand.',tokens:['pas','comprends','Je','ne'],correct:['Je','ne','comprends','pas'],model:'Je ne comprends pas.',why:'In standard French, ne and pas surround the conjugated verb.'},
{difficulty:'A2',type:'order',q:'Shall we have a coffee?',tokens:['un café','On','prend'],correct:['On','prend','un café'],model:'On prend un café ?',why:'A simple statement with rising intonation can be a question.'}]},
{id:'fill',title:'Fill in the blank',desc:'Complete useful phrases from real conversations.',symbol:'…',items:[
{difficulty:'A1',q:'Je voudrais ___ café, s’il vous plaît.',options:['une','un','des'],answer:1,why:'Café is masculine: un café.'},
{difficulty:'A2',q:'Tu peux ___ ? Je n’ai pas compris.',options:['répéter','payer','dormir'],answer:0,why:'Répéter means to repeat.'},
{difficulty:'A1',q:'On ___ partir demain.',options:['a','est','va'],answer:2,why:'On va partir is the near future.'},
{difficulty:'A2',q:'Je reste à l’hôtel ___ le temps est mauvais.',options:['parce que','combien','demain'],answer:0,why:'Parce que introduces the reason.'}]},
{id:'listen',title:'Listen & understand',desc:'Hear a short phrase and identify its meaning.',symbol:'▶',items:[
{difficulty:'A1',q:'Listen and choose what you heard.',audio:'Je peux payer par carte ?',options:['Can I pay by card?','Can I take the train?','Can I have the menu?'],answer:0,why:'Payer par carte means pay by card.'},
{difficulty:'B1',q:'Listen and choose the meaning.',audio:'C’est à deux pas.',options:['It is very close.','It is two hours away.','It is closed.'],answer:0,why:'À deux pas means nearby.'},
{difficulty:'B1',q:'Listen and choose the meaning.',audio:'Ça te dit d’aller prendre un café ?',options:['Are you ordering tea?','Do you fancy going for coffee?','Did you buy a coffee yesterday?'],answer:1,why:'Ça te dit de… invites someone to do something.'},
{difficulty:'A2',q:'Listen and choose the meaning.',audio:'Je n’ai pas compris.',options:['I understood.','I didn’t ask.','I didn’t understand.'],answer:2,why:'Comprendre means understand; pas makes it negative.'}]},
{id:'register',title:'Formal or casual?',desc:'Choose the language that fits the person and context.',symbol:'Aa',items:[
{difficulty:'B1',q:'You are writing to a hotel receptionist. How do you greet them?',options:['Wesh, ça roule ?','Bonjour, je souhaiterais confirmer ma réservation.','Yo, j’arrive.'],answer:1,why:'A neutral, polite greeting is appropriate in this situation.'},
{difficulty:'B1',q:'A close friend proposes a plan. Which familiar reply expresses agreement?',options:['Grave, ça marche !','Veuillez agréer mes salutations.','Je ne souhaite pas donner suite.'],answer:0,why:'Grave and ça marche work in casual conversation.'},
{difficulty:'A1',q:'You ask a stranger to repeat something. Which is a polite choice?',options:['Répète !','Quoi, là ?','Excusez-moi, vous pouvez répéter ?'],answer:2,why:'Vous and excusez-moi are safe choices with strangers.'}]},
{id:'mistakes',title:'Spot the mistake',desc:'Notice the French patterns that often trip up English speakers.',symbol:'✓',items:[
{difficulty:'A1',q:'Which means “I’m hungry”?',options:['Je suis faim.','J’ai faim.','Je fais faim.'],answer:1,why:'French uses avoir faim, literally to have hunger.'},
{difficulty:'B1',q:'Which means “I miss you”?',options:['Je te manque.','Tu me manques.','Je manque toi.'],answer:1,why:'Manquer reverses the perspective: tu me manques means you are missing from my life.'},
{difficulty:'A2',q:'Which means “I’m looking for my keys”?',options:['Je cherche mes clés.','Je cherche pour mes clés.','Je regarde pour mes clés.'],answer:0,why:'Chercher takes a direct object without pour.'},
{difficulty:'A1',q:'Which means “I’m 20 years old”?',options:['Je suis 20 ans.','J’ai 20 ans.','Je fais 20 ans.'],answer:1,why:'Age is expressed with avoir.'}]}
];
const commonMistakes=[
['Je suis 20 ans.','J’ai 20 ans.','Age uses avoir, not être.'],
['Je suis faim.','J’ai faim.','Use avoir for hunger, thirst and several physical feelings.'],
['Je manque toi.','Tu me manques.','The person you miss is the subject of manquer.'],
['Je cherche pour mes clés.','Je cherche mes clés.','Chercher does not need pour before its object.'],
['Je suis d’accord avec ça.','Je suis d’accord avec toi.','Both can be correct. Use toi when agreeing with a person and ça when agreeing with an idea.'],
['Je visite à Paris.','Je visite Paris.','Visiter a place takes a direct object. You can also say je vais à Paris.'],
['Je vais à la maison de mon ami.','Je vais chez mon ami.','Both are understandable; chez mon ami is a common way to say you’re going to a friend’s place.'],
['Je suis fini.','J’ai fini.','To say you have finished doing something, use avoir fini.']
];
const idioms=[
{word:'Poser un lapin',meaning:'To stand someone up',example:'Il m’a posé un lapin.',translation:'He stood me up.',note:'Used when someone does not show up for an arranged meeting.'},
{word:'Avoir un coup de cœur',meaning:'To fall in love with something / really take to it',example:'J’ai eu un coup de cœur pour cette ville.',translation:'I fell in love with this city.',note:'It can be about a place, an object or a person.'},
{word:'Être à côté de la plaque',meaning:'To be way off the mark',example:'Là, je suis complètement à côté de la plaque.',translation:'I’m completely off the mark here.',note:'Informal, often said when an idea or answer misses the point.'},
{word:'Donner sa langue au chat',meaning:'To give up guessing',example:'Je donne ma langue au chat !',translation:'I give up guessing!',note:'Common in riddles or guessing games.'},
{word:'Mettre la main à la pâte',meaning:'To pitch in / lend a hand',example:'Tout le monde a mis la main à la pâte.',translation:'Everyone pitched in.',note:'Used when people help with a shared task.'},
{word:'Avoir la tête dans les nuages',meaning:'To be daydreaming',example:'Aujourd’hui, j’ai la tête dans les nuages.',translation:'I’m daydreaming today.',note:'A playful way to say someone is distracted.'},
{word:'Tomber dans les pommes',meaning:'To faint',example:'Il est tombé dans les pommes.',translation:'He fainted.',note:'Informal expression; it has nothing to do with apples.'},
{word:'Prendre son temps',meaning:'To take your time',example:'Prends ton temps, on n’est pas pressés.',translation:'Take your time; we’re not in a hurry.',note:'A useful phrase when someone feels rushed.'}
];
// Additional daily expressions. Existing indices remain stable.
idioms.push(
{"word":"Passer à autre chose","meaning":"To move on to something else","example":"On va passer à autre chose.","translation":"We're going to move on to something else.","note":"Signals a change of topic or activity."},
{"word":"Se frotter les mains","meaning":"To be pleased about a prospect","example":"Devant ces bons résultats, l'équipe se frotte les mains.","translation":"The team is delighted with these good results.","note":"Suggests satisfaction or anticipation."},
{"word":"Passer un cap","meaning":"To reach a milestone","example":"Le projet vient de passer un cap.","translation":"The project has just reached a milestone.","note":"Suggests significant progress."},
{"word":"Mettre un terme à","meaning":"To put an end to","example":"On a mis un terme au débat.","translation":"We put an end to the debate.","note":"A neutral or formal way to say something stops."},
{"word":"Aller droit au but","meaning":"To get straight to the point","example":"Je vais aller droit au but.","translation":"I'll get straight to the point.","note":"Introduces a direct statement."},
{"word":"Ne pas être sorti de l'auberge","meaning":"To still have a long way to go","example":"Avec toutes ces erreurs, on n'est pas sortis de l'auberge.","translation":"With all these errors, we still have a long way to go.","note":"Informal, often humorous about difficulties."},
{"word":"Les murs ont des oreilles","meaning":"Walls have ears","example":"Parlons-en plus tard, les murs ont des oreilles.","translation":"Let's talk later; walls have ears.","note":"A warning about being overheard."},
{"word":"Se faire une raison","meaning":"To come to terms with something","example":"Le voyage est annulé, il faut se faire une raison.","translation":"The trip is cancelled; we have to come to terms with it.","note":"Accepting an outcome one cannot change."},
{"word":"Saisir la balle au bond","meaning":"To seize an opportunity","example":"Elle a saisi la balle au bond et proposé une idée.","translation":"She seized the opportunity and proposed an idea.","note":"Reacting promptly to an opening."},
{"word":"Briser la glace","meaning":"To break the ice","example":"Une petite question a brisé la glace.","translation":"A simple question broke the ice.","note":"Helps people feel comfortable socially."},
{"word":"Tourner autour du pot","meaning":"To beat around the bush","example":"Arrête de tourner autour du pot.","translation":"Stop beating around the bush.","note":"Means avoiding the main point."},
{"word":"Être dans son élément","meaning":"To be in one's element","example":"Sur scène, il est dans son élément.","translation":"On stage, he's in his element.","note":"A situation where someone feels at ease."},
{"word":"La goutte d'eau qui fait déborder le vase","meaning":"The last straw","example":"Ce dernier retard, c'est la goutte d'eau qui fait déborder le vase.","translation":"That last delay is the last straw.","note":"A final annoyance after earlier problems."},
{"word":"Prendre des pincettes","meaning":"To tread carefully","example":"Il faut prendre des pincettes avec ce sujet.","translation":"We need to tread carefully with this topic.","note":"Means speaking delicately."},
{"word":"Sous les projecteurs","meaning":"In the spotlight","example":"Le jeune artiste est sous les projecteurs.","translation":"The young artist is in the spotlight.","note":"Receiving public attention."},
{"word":"Être dans le secret","meaning":"To be in the know","example":"Seuls trois collègues sont dans le secret.","translation":"Only three colleagues are in the know.","note":"Refers to confidential information."},
{"word":"Se faire une montagne de","meaning":"To dread or exaggerate a difficulty","example":"Je me faisais une montagne de cet entretien.","translation":"I was building that interview up into a huge ordeal.","note":"Often the task proves less difficult than expected."},
{"word":"Faire le pont","meaning":"To take a long weekend around a holiday","example":"On fait le pont vendredi.","translation":"We're taking Friday off to make a long weekend.","note":"Often refers to a day between a public holiday and weekend."},
{"word":"Rester bouche bée","meaning":"To be left speechless","example":"On est restés bouche bée devant le paysage.","translation":"We were left speechless by the scenery.","note":"Strong surprise or admiration."},
{"word":"Mettre sur la piste","meaning":"To put someone on the trail","example":"Ton indice m'a mis sur la piste.","translation":"Your clue put me on the right track.","note":"Used when a clue helps discovery."},
{"word":"Avoir le dernier mot","meaning":"To have the last word","example":"Elle veut toujours avoir le dernier mot.","translation":"She always wants the last word.","note":"Often used about disagreements."},
{"word":"Entre quatre yeux","meaning":"In private","example":"Je voudrais t'en parler entre quatre yeux.","translation":"I'd like to talk to you about it in private.","note":"A direct conversation between two people."},
{"word":"Couper le souffle","meaning":"To take one's breath away","example":"La vue nous a coupé le souffle.","translation":"The view took our breath away.","note":"Often admiration or surprise."},
{"word":"Ne pas en revenir","meaning":"To be unable to believe it","example":"Je n'en reviens pas de cette surprise !","translation":"I can't believe this surprise!","note":"Expresses astonishment."},
{"word":"Être tout ouïe","meaning":"To be all ears","example":"Raconte, je suis tout ouïe.","translation":"Tell me, I'm all ears.","note":"Invites someone to speak."},
{"word":"Être dans de beaux draps","meaning":"To be in a fine mess","example":"Sans les billets, nous voilà dans de beaux draps.","translation":"Without the tickets, we're in a fine mess.","note":"Ironically describes trouble."},
{"word":"Faire cavalier seul","meaning":"To go it alone","example":"Il préfère faire cavalier seul.","translation":"He prefers to go it alone.","note":"Refers to acting independently of a group."},
{"word":"Faire abstraction de","meaning":"To set aside / disregard","example":"Fais abstraction du bruit autour de toi.","translation":"Try to tune out the noise around you.","note":"Means ignoring one factor for a purpose."},
{"word":"Au bout du compte","meaning":"When all is said and done","example":"Au bout du compte, on a trouvé une solution.","translation":"When all is said and done, we found a solution.","note":"Introduces the final result."},
{"word":"Lever le voile sur","meaning":"To shed light on","example":"Le documentaire lève le voile sur cette histoire.","translation":"The documentary sheds light on this story.","note":"Reveals something previously unknown."},
{"word":"Mieux vaut tard que jamais","meaning":"Better late than never","example":"Tu as enfin répondu, mieux vaut tard que jamais !","translation":"You finally replied; better late than never!","note":"Often said with friendly irony."},
{"word":"Voir venir","meaning":"To wait and see / anticipate","example":"On va voir venir avant de choisir.","translation":"We'll wait and see before choosing.","note":"Suggests keeping options open."},
{"word":"Reprendre du poil de la bête","meaning":"To regain one's energy","example":"Après une bonne pause, elle reprend du poil de la bête.","translation":"After a good break, she's regaining her energy.","note":"Describes recovering momentum."},
{"word":"Prendre le pli","meaning":"To get used to a routine","example":"J'ai vite pris le pli avec ce nouvel horaire.","translation":"I quickly got used to this new schedule.","note":"Means acquiring a habit."},
{"word":"Faire contre mauvaise fortune bon cœur","meaning":"To make the best of a bad situation","example":"Le train est annulé ; faisons contre mauvaise fortune bon cœur.","translation":"The train is cancelled; let's make the best of it.","note":"A traditional phrase about accepting setbacks."},
{"word":"Se reposer sur ses lauriers","meaning":"To rest on one's laurels","example":"Après ce succès, ne nous reposons pas sur nos lauriers.","translation":"After this success, let's not rest on our laurels.","note":"Avoid complacency after success."},
{"word":"Avoir le vent en poupe","meaning":"To be doing very well","example":"Ce projet a le vent en poupe.","translation":"This project is going from strength to strength.","note":"Suggests favorable momentum."},
{"word":"Faire profil bas","meaning":"To keep a low profile","example":"Après son erreur, il préfère faire profil bas.","translation":"After his mistake, he prefers to keep a low profile.","note":"Avoiding attention."},
{"word":"Avoir plus d'un tour dans son sac","meaning":"To have plenty of tricks up one's sleeve","example":"Elle a plus d'un tour dans son sac.","translation":"She has plenty of clever ideas up her sleeve.","note":"Praises resourcefulness."},
{"word":"Rester dans les mémoires","meaning":"To be remembered","example":"Ce concert restera dans les mémoires.","translation":"That concert will be remembered.","note":"Suggests a lasting impression."},
{"word":"Pousser comme des champignons","meaning":"To spring up everywhere","example":"Les cafés poussent comme des champignons dans le quartier.","translation":"Cafés are springing up everywhere in the neighborhood.","note":"A rapid increase in number."},
{"word":"Tenir le bon bout","meaning":"To be nearly there","example":"Encore deux pages, on tient le bon bout !","translation":"Two more pages, we're nearly there!","note":"Encouragement near the end of a task."},
{"word":"Avoir du pain sur la planche","meaning":"To have a lot of work to do","example":"On a du pain sur la planche cette semaine.","translation":"We've got a lot of work this week.","note":"Often used before tackling a big task."},
{"word":"Prendre son mal en patience","meaning":"To wait patiently through a difficulty","example":"Le bus est en retard, il faut prendre son mal en patience.","translation":"The bus is late, so we'll just have to be patient.","note":"Used when a situation cannot be hurried."},
{"word":"À bon entendeur","meaning":"Take heed","example":"Les inscriptions ferment demain, à bon entendeur !","translation":"Registration closes tomorrow; take note!","note":"Can sound like a pointed reminder."},
{"word":"Passer du coq à l'âne","meaning":"To jump from one topic to another","example":"Il passe du coq à l'âne quand il raconte une histoire.","translation":"He jumps from topic to topic when telling a story.","note":"An abrupt change of subject."},
{"word":"Au fil du temps","meaning":"Over time","example":"Les habitudes changent au fil du temps.","translation":"Habits change over time.","note":"A gradual change."},
{"word":"Donner un coup de pouce","meaning":"To give a helping hand","example":"Cette explication m'a donné un coup de pouce.","translation":"That explanation gave me a helping hand.","note":"Small but useful assistance."},
{"word":"Sur le bout des doigts","meaning":"Inside out / by heart","example":"Elle connaît ce quartier sur le bout des doigts.","translation":"She knows this neighborhood inside out.","note":"Knowing something extremely well."},
{"word":"Rentrer dans ses frais","meaning":"To cover one's costs","example":"Avec les ventes, l'association rentre dans ses frais.","translation":"With the sales, the association covers its costs.","note":"Breaking even, rather than profiting."},
{"word":"N'avoir ni queue ni tête","meaning":"To make no sense","example":"Cette explication n'a ni queue ni tête.","translation":"This explanation makes no sense.","note":"Describes something incoherent."},
{"word":"Rater le coche","meaning":"To miss the boat","example":"J'ai attendu trop longtemps et j'ai raté le coche.","translation":"I waited too long and missed the boat.","note":"Missing a valuable opportunity."},
{"word":"Prendre le taureau par les cornes","meaning":"To tackle a problem head-on","example":"Prenons le taureau par les cornes dès demain.","translation":"Let's tackle the problem head-on tomorrow.","note":"Encourages decisive action."},
{"word":"Entrer dans le vif du sujet","meaning":"To get to the heart of the matter","example":"Entrons dans le vif du sujet.","translation":"Let's get to the heart of the matter.","note":"Begins the main part of a discussion."},
{"word":"À la lettre","meaning":"To the letter","example":"Elle a suivi les consignes à la lettre.","translation":"She followed the instructions to the letter.","note":"Exactly as stated."},
{"word":"Tourner sept fois sa langue dans sa bouche","meaning":"To think before speaking","example":"Mieux vaut tourner sept fois sa langue dans sa bouche.","translation":"It's better to think before speaking.","note":"A traditional warning against impulsive remarks."},
{"word":"Rentrer dans le rang","meaning":"To fall into line","example":"Après le débat, ils sont rentrés dans le rang.","translation":"After the debate, they fell into line.","note":"Means conforming to a group."},
{"word":"Tenir le cap","meaning":"To stay the course","example":"Malgré les retards, on tient le cap.","translation":"Despite delays, we're staying the course.","note":"Means keeping a chosen direction."},
{"word":"Faire la sourde oreille","meaning":"To turn a deaf ear","example":"Il fait la sourde oreille à nos remarques.","translation":"He turns a deaf ear to our comments.","note":"Means deliberately ignoring something."},
{"word":"Sous le coude","meaning":"In reserve / handy","example":"J'ai une autre idée sous le coude.","translation":"I've got another idea up my sleeve.","note":"Something ready if needed."},
{"word":"Sur les chapeaux de roues","meaning":"At full speed","example":"Le projet a démarré sur les chapeaux de roues.","translation":"The project got off to a flying start.","note":"Energetic, very fast beginning."},
{"word":"Ne pas faire long feu","meaning":"To be short-lived","example":"Cette idée n'a pas fait long feu.","translation":"That idea was short-lived.","note":"Something lasts only briefly."},
{"word":"Suivre le mouvement","meaning":"To go along with the group","example":"Je ne connaissais pas le trajet, j'ai suivi le mouvement.","translation":"I didn't know the route, so I went along with the group.","note":"Adopting others' direction or behavior."},
{"word":"Être sur la même longueur d'onde","meaning":"To be on the same wavelength","example":"On est sur la même longueur d'onde.","translation":"We're on the same wavelength.","note":"Describes shared understanding."},
{"word":"Décrocher la lune","meaning":"To achieve the apparently impossible","example":"Ils ne te demandent pas de décrocher la lune.","translation":"They're not asking you to do the impossible.","note":"An extremely ambitious goal."},
{"word":"Se faire des idées","meaning":"To imagine things incorrectly","example":"Ne te fais pas d'idées, c'était un simple oubli.","translation":"Don't get the wrong idea; it was just an oversight.","note":"Warns against assuming too much."},
{"word":"Avoir carte blanche","meaning":"To have free rein","example":"Tu as carte blanche pour le dessin.","translation":"You have free rein with the design.","note":"Means permission to decide freely."},
{"word":"De fil en aiguille","meaning":"One thing leading to another","example":"De fil en aiguille, on a parlé de voyages.","translation":"One thing led to another and we talked about travel.","note":"Gradual progression between topics."},
{"word":"Voir plus loin que le bout de son nez","meaning":"To see beyond one's immediate concerns","example":"Il faut voir plus loin que le bout de son nez.","translation":"We need to look beyond our immediate concerns.","note":"Encourages a broader perspective."},
{"word":"Être dans les cordes de quelqu'un","meaning":"To be within someone's abilities","example":"Ce problème est dans tes cordes.","translation":"This problem is well within your abilities.","note":"Often reassuring."},
{"word":"Donner lieu à","meaning":"To give rise to","example":"Ce changement a donné lieu à un débat.","translation":"This change gave rise to a debate.","note":"A relatively formal cause-and-effect phrase."},
{"word":"Franchir le pas","meaning":"To take the plunge","example":"Elle hésitait, puis elle a franchi le pas.","translation":"She hesitated, then took the plunge.","note":"Making a decision after hesitation."},
{"word":"Clouer le bec","meaning":"To shut someone up","example":"Sa réponse a cloué le bec aux critiques.","translation":"Her reply silenced the critics.","note":"Informal, can sound rude if directed at someone."},
{"word":"Faire volte-face","meaning":"To make a U-turn","example":"Il a fait volte-face sur cette décision.","translation":"He made a U-turn on that decision.","note":"A sudden change of position."},
{"word":"Enfoncer une porte ouverte","meaning":"To state the obvious","example":"Tu enfonces une porte ouverte avec cette remarque.","translation":"You're stating the obvious with that comment.","note":"A claim that nobody really disputes."},
{"word":"Mettre en veilleuse","meaning":"To put on hold","example":"Le projet est mis en veilleuse.","translation":"The project is on hold.","note":"Suggests a temporary reduction or pause."},
{"word":"Dormir sur ses deux oreilles","meaning":"To sleep soundly / without worry","example":"Tout est réglé, tu peux dormir sur tes deux oreilles.","translation":"Everything is sorted, you can rest easy.","note":"Reassurance that there is no need to worry."},
{"word":"Se sentir pousser des ailes","meaning":"To feel newly confident","example":"Après les encouragements, elle s'est sentie pousser des ailes.","translation":"After the encouragement, she felt newly confident.","note":"Expresses renewed enthusiasm or confidence."},
{"word":"Avoir la langue bien pendue","meaning":"To be very talkative","example":"Ce conteur a la langue bien pendue.","translation":"That storyteller is very talkative.","note":"Often teasing or admiring."},
{"word":"Après la pluie, le beau temps","meaning":"Every cloud has a silver lining","example":"C'est une période compliquée, mais après la pluie, le beau temps.","translation":"It's a difficult time, but better days will come.","note":"Expresses hope after difficulty."},
{"word":"Avoir voix au chapitre","meaning":"To have a say","example":"Tout le monde a voix au chapitre.","translation":"Everyone has a say.","note":"Refers to participation in a decision."},
{"word":"Donner le ton","meaning":"To set the tone","example":"Cette introduction donne le ton.","translation":"This introduction sets the tone.","note":"Establishes an atmosphere or style."},
{"word":"Perdre le fil","meaning":"To lose track","example":"Attends, j'ai perdu le fil de ton histoire.","translation":"Wait, I've lost track of your story.","note":"Losing the continuity of a conversation."},
{"word":"Se mettre dans le bain","meaning":"To get into the swing of things","example":"Il me faut un jour pour me mettre dans le bain.","translation":"I need a day to get into the swing of things.","note":"Adjusting to an activity or environment."},
{"word":"Le fin mot de l'histoire","meaning":"The full story / explanation","example":"On saura bientôt le fin mot de l'histoire.","translation":"We'll soon find out the full story.","note":"The explanation that resolves a mystery."},
{"word":"À contrecœur","meaning":"Reluctantly","example":"Il a accepté à contrecœur.","translation":"He reluctantly agreed.","note":"Doing something against one's preference."},
{"word":"Dérouler le tapis rouge","meaning":"To give someone a grand welcome","example":"La ville a déroulé le tapis rouge aux invités.","translation":"The city gave the guests a grand welcome.","note":"Often a figurative special welcome."},
{"word":"Sans l'ombre d'un doute","meaning":"Without a shadow of a doubt","example":"C'est le bon dossier, sans l'ombre d'un doute.","translation":"It's the right file, without a shadow of a doubt.","note":"Strong certainty."},
{"word":"Prendre la clé des champs","meaning":"To head off freely","example":"Dès les vacances, ils prennent la clé des champs.","translation":"As soon as vacation begins, they head off freely.","note":"Evokes leaving for freedom or the outdoors."},
{"word":"En grande pompe","meaning":"With great ceremony","example":"Le musée a ouvert en grande pompe.","translation":"The museum opened with great ceremony.","note":"A lavish or formal occasion."},
{"word":"À bras ouverts","meaning":"With open arms","example":"Ils nous ont accueillis à bras ouverts.","translation":"They welcomed us with open arms.","note":"A warm welcome."},
{"word":"Tourner court","meaning":"To end abruptly","example":"La réunion a tourné court.","translation":"The meeting ended abruptly.","note":"Often unexpectedly early."},
{"word":"Donner du fil à retordre","meaning":"To give someone a hard time","example":"Ce puzzle me donne du fil à retordre.","translation":"This puzzle is giving me a hard time.","note":"Often about a challenging task."},
{"word":"Faire sensation","meaning":"To make a splash","example":"Son invention a fait sensation.","translation":"Her invention made a splash.","note":"Describes an impressive public reaction."},
{"word":"Les goûts et les couleurs ne se discutent pas","meaning":"There's no accounting for taste","example":"Tu préfères le bleu, moi le vert : les goûts et les couleurs ne se discutent pas.","translation":"You prefer blue, I prefer green: there's no accounting for taste.","note":"Accepts differences in preference."},
{"word":"Lire entre les lignes","meaning":"To read between the lines","example":"Il faut lire entre les lignes de ce message.","translation":"You need to read between the lines of this message.","note":"Look for meaning that is not explicit."},
{"word":"Se plier en quatre","meaning":"To bend over backwards","example":"Elle s'est pliée en quatre pour accueillir les invités.","translation":"She bent over backwards to welcome the guests.","note":"Making exceptional efforts to help."},
{"word":"Trouver chaussure à son pied","meaning":"To find the right fit","example":"Après plusieurs essais, elle a trouvé chaussure à son pied.","translation":"After several attempts, she found the right fit.","note":"Finding something suitable."},
{"word":"Garder une poire pour la soif","meaning":"To keep something in reserve","example":"Je garde une poire pour la soif.","translation":"I'm keeping something in reserve.","note":"Often about setting aside resources."},
{"word":"Se mettre quelqu'un à dos","meaning":"To get on someone's bad side","example":"Avec cette remarque, il s'est mis ses collègues à dos.","translation":"With that remark, he got on his colleagues' bad side.","note":"Creating opposition."},
{"word":"Le mot de la fin","meaning":"The closing remark","example":"Je te laisse le mot de la fin.","translation":"I'll let you have the closing remark.","note":"The final statement in a conversation or event."},
{"word":"Ravir la vedette","meaning":"To steal the show","example":"Le petit chien a ravi la vedette aux acteurs.","translation":"The little dog stole the show from the actors.","note":"Attracting more attention than expected."},
{"word":"Au pied levé","meaning":"At short notice","example":"Elle a remplacé son collègue au pied levé.","translation":"She filled in for her colleague at short notice.","note":"With little time to prepare."},
{"word":"Montrer patte blanche","meaning":"To prove one's credentials","example":"Pour accéder aux archives, il faut montrer patte blanche.","translation":"To access the archives, you have to prove your credentials.","note":"Used when access requires trust or permission."},
{"word":"Remuer ciel et terre","meaning":"To move heaven and earth","example":"Elle a remué ciel et terre pour retrouver le dossier.","translation":"She moved heaven and earth to find the file.","note":"Strong effort to achieve something."},
{"word":"Avoir bon dos","meaning":"To be a convenient excuse","example":"La météo a bon dos !","translation":"The weather is a convenient excuse!","note":"Suggests blame is being misplaced."},
{"word":"Tomber de haut","meaning":"To be deeply disappointed","example":"J'avais de grands espoirs, je suis tombé de haut.","translation":"I had high hopes and was really disappointed.","note":"Strong contrast between expectation and reality."},
{"word":"Tenir la route","meaning":"To hold up / make sense","example":"Ton explication tient la route.","translation":"Your explanation holds up.","note":"Often about credibility or quality."},
{"word":"Raser les murs","meaning":"To try not to be noticed","example":"Après son erreur, il rasait les murs.","translation":"After his mistake, he tried not to be noticed.","note":"Avoiding attention, often from embarrassment."},
{"word":"De vive voix","meaning":"In person / verbally","example":"Je préfère te l'expliquer de vive voix.","translation":"I'd rather explain it to you verbally.","note":"Spoken rather than written communication."},
{"word":"Un grain de sable","meaning":"A small snag","example":"Un grain de sable a bloqué toute l'organisation.","translation":"A small snag disrupted the whole operation.","note":"A tiny issue with a disproportionate effect."},
{"word":"À tâtons","meaning":"By feeling one's way","example":"On avance à tâtons dans ce projet nouveau.","translation":"We're feeling our way through this new project.","note":"Literal or figurative uncertainty."},
{"word":"Tourner à l'avantage de","meaning":"To turn in someone's favor","example":"La situation tourne à notre avantage.","translation":"The situation is turning in our favor.","note":"A change toward a favorable outcome."},
{"word":"Lever le camp","meaning":"To pack up and leave","example":"Il est tard, on lève le camp.","translation":"It's late, let's pack up and leave.","note":"Informal departure phrase."},
{"word":"Mettre à plat","meaning":"To lay everything out","example":"Mettons nos idées à plat.","translation":"Let's lay out all our ideas.","note":"Often used before organizing a plan."},
{"word":"Raccrocher les wagons","meaning":"To catch up / reconnect with the topic","example":"Attends, j'essaie de raccrocher les wagons.","translation":"Wait, I'm trying to catch up.","note":"Following after missing part of an explanation."},
{"word":"Un pavé dans la mare","meaning":"A disruptive statement or event","example":"Son article a jeté un pavé dans la mare.","translation":"His article stirred things up.","note":"Provokes a strong reaction."},
{"word":"Trouver un terrain d'entente","meaning":"To find common ground","example":"On a finalement trouvé un terrain d'entente.","translation":"We finally found common ground.","note":"Resolving different positions."},
{"word":"Manger sur le pouce","meaning":"To grab a quick bite","example":"On mange sur le pouce avant le train.","translation":"We'll grab a quick bite before the train.","note":"A meal eaten quickly, often while busy."},
{"word":"Se voiler la face","meaning":"To refuse to face reality","example":"Inutile de se voiler la face devant les chiffres.","translation":"There's no point refusing to face the figures.","note":"Avoiding an unpleasant truth."},
{"word":"Lâcher du lest","meaning":"To loosen up / make concessions","example":"Il a fini par lâcher du lest sur les délais.","translation":"He finally made concessions on deadlines.","note":"Reducing demands during a negotiation."},
{"word":"Avoir un coup d'avance","meaning":"To be one step ahead","example":"Elle a toujours un coup d'avance.","translation":"She's always one step ahead.","note":"Suggests anticipating what comes next."},
{"word":"Mettre la puce à l'oreille","meaning":"To make someone suspicious","example":"Son message m'a mis la puce à l'oreille.","translation":"His message made me suspicious.","note":"Often used with mettre as well."},
{"word":"Le bouche-à-oreille","meaning":"Word of mouth","example":"Les visiteurs arrivent grâce au bouche-à-oreille.","translation":"Visitors are coming through word of mouth.","note":"Recommendations passed from person to person."},
{"word":"Tourner en rond","meaning":"To go round in circles","example":"Cette discussion tourne en rond.","translation":"This discussion is going round in circles.","note":"No meaningful progress is being made."},
{"word":"Sur le qui-vive","meaning":"On alert","example":"L'équipe reste sur le qui-vive pendant le lancement.","translation":"The team remains on alert during the launch.","note":"Attentive to possible problems."},
{"word":"Monter au créneau","meaning":"To speak up in defense of something","example":"Les habitants sont montés au créneau pour défendre le parc.","translation":"The residents spoke up to defend the park.","note":"Taking a public position on an issue."},
{"word":"Donner le feu vert","meaning":"To give the green light","example":"On a donné le feu vert au projet.","translation":"We gave the project the green light.","note":"Permission to proceed."},
{"word":"Tourner la page","meaning":"To turn the page / move on","example":"Il est temps de tourner la page.","translation":"It's time to move on.","note":"Leaving a past situation behind."},
{"word":"Prendre forme","meaning":"To take shape","example":"Notre idée commence à prendre forme.","translation":"Our idea is starting to take shape.","note":"A plan becomes more concrete."},
{"word":"Porter haut les couleurs","meaning":"To proudly represent","example":"Ils portent haut les couleurs de leur ville.","translation":"They proudly represent their city.","note":"Often used for teams or communities."},
{"word":"Faire la part des choses","meaning":"To put things in perspective","example":"Il faut faire la part des choses.","translation":"We need to put things in perspective.","note":"Separate different aspects fairly."},
{"word":"Rester de glace","meaning":"To remain unmoved","example":"Il est resté de glace devant les compliments.","translation":"He remained unmoved by the compliments.","note":"An absence of visible reaction."},
{"word":"Ne faire qu'une bouchée de","meaning":"To deal with something easily","example":"Elle a fait une bouchée de ce puzzle.","translation":"She solved that puzzle easily.","note":"A quick and effortless success."},
{"word":"Avoir l'embarras du choix","meaning":"To be spoiled for choice","example":"Avec tous ces livres, on a l'embarras du choix.","translation":"With all these books, we're spoiled for choice.","note":"Used when many good options exist."},
{"word":"N'en faire qu'à sa tête","meaning":"To do whatever one wants","example":"Le chat n'en fait qu'à sa tête.","translation":"The cat does whatever it wants.","note":"Ignoring suggestions or rules."},
{"word":"Frapper à la bonne porte","meaning":"To go to the right place for help","example":"Pour réparer ça, tu as frappé à la bonne porte.","translation":"For fixing that, you've come to the right place.","note":"Reassures someone they chose well."},
{"word":"Faire froid dans le dos","meaning":"To send shivers down one's spine","example":"Cette histoire mystérieuse fait froid dans le dos.","translation":"That mysterious story sends shivers down your spine.","note":"Describes an eerie feeling."},
{"word":"Rester sur sa faim","meaning":"To be left wanting more","example":"Après la fin du film, je suis resté sur ma faim.","translation":"The end of the film left me wanting more.","note":"Often about an unsatisfying experience."},
{"word":"Rester les bras croisés","meaning":"To stand by doing nothing","example":"On ne va pas rester les bras croisés.","translation":"We're not going to stand by doing nothing.","note":"Contrasts inaction with helping."},
{"word":"Prendre un nouveau départ","meaning":"To make a fresh start","example":"On prend un nouveau départ cette année.","translation":"We're making a fresh start this year.","note":"Suggests a new chapter."},
{"word":"Perdre la notion du temps","meaning":"To lose track of time","example":"En lisant, j'ai perdu la notion du temps.","translation":"While reading, I lost track of time.","note":"Often when absorbed in an activity."},
{"word":"En un clin d'œil","meaning":"In the blink of an eye","example":"Le fichier s'est ouvert en un clin d'œil.","translation":"The file opened in the blink of an eye.","note":"Very quickly."},
{"word":"Être aux anges","meaning":"To be over the moon","example":"Elle était aux anges en découvrant le cadeau.","translation":"She was over the moon when she saw the gift.","note":"Expresses great joy."},
{"word":"Perdre la boule","meaning":"To get muddled","example":"Avec toutes ces dates, je perds la boule.","translation":"With all these dates, I'm getting muddled.","note":"Informal exaggeration about confusion."},
{"word":"À pas de géant","meaning":"In leaps and bounds","example":"Le projet avance à pas de géant.","translation":"The project is advancing in leaps and bounds.","note":"Very rapid progress."},
{"word":"Plier bagage","meaning":"To pack up and leave","example":"Il commence à pleuvoir, on plie bagage.","translation":"It's starting to rain; we're packing up.","note":"Often refers to leaving a place."},
{"word":"Avoir un faible pour","meaning":"To have a soft spot for","example":"J'ai un faible pour les vieux films.","translation":"I have a soft spot for old movies.","note":"Expresses a particular fondness."},
{"word":"Retomber sur ses pattes","meaning":"To land on one's feet","example":"Malgré les changements, elle retombe toujours sur ses pattes.","translation":"Despite changes, she always lands on her feet.","note":"Recovering successfully from a difficulty."},
{"word":"Qui se ressemble s'assemble","meaning":"Birds of a feather flock together","example":"Ils ont les mêmes passions : qui se ressemble s'assemble.","translation":"They share the same interests: birds of a feather flock together.","note":"People with similar interests often connect."},
{"word":"Marcher sur des œufs","meaning":"To tread on eggshells","example":"Sur ce sujet, tout le monde marche sur des œufs.","translation":"Everyone is treading on eggshells with this topic.","note":"Careful behavior around a sensitive issue."},
{"word":"Faire d'une pierre deux coups","meaning":"To do two things at once","example":"Je passe à la bibliothèque et je rends ton livre : je fais d'une pierre deux coups.","translation":"I'll go to the library and return your book, doing two things at once.","note":"One action achieves two goals."},
{"word":"L'habit ne fait pas le moine","meaning":"Don't judge a book by its cover","example":"Ce vieux livre est passionnant : l'habit ne fait pas le moine.","translation":"This old book is fascinating: don't judge a book by its cover.","note":"A proverb about misleading appearances."},
{"word":"Couper l'herbe sous le pied","meaning":"To preempt someone","example":"Son annonce nous a coupé l'herbe sous le pied.","translation":"His announcement preempted us.","note":"Someone acts before you can."},
{"word":"Tomber à pic","meaning":"To come at just the right time","example":"Ton message tombe à pic.","translation":"Your message comes at just the right time.","note":"A welcome coincidence."},
{"word":"Le revers de la médaille","meaning":"The downside","example":"Le bruit, c'est le revers de la médaille.","translation":"The noise is the downside.","note":"A disadvantage linked to an advantage."},
{"word":"Être au taquet","meaning":"To be raring to go","example":"L'équipe est au taquet pour le tournoi.","translation":"The team is raring to go for the tournament.","note":"Informal, often enthusiastic."},
{"word":"Être au courant","meaning":"To know what's going on","example":"Tu es au courant du changement ?","translation":"Do you know about the change?","note":"Useful for checking someone has information."},
{"word":"Récolter ce que l'on sème","meaning":"To reap what one sows","example":"Avec de la patience, on récolte ce que l'on sème.","translation":"With patience, you reap what you sow.","note":"Results reflect previous efforts or choices."},
{"word":"Jeter l'éponge","meaning":"To give up","example":"Après plusieurs essais, il a jeté l'éponge.","translation":"After several attempts, he gave up.","note":"Giving up a difficult effort."},
{"word":"Se mettre sur son trente-et-un","meaning":"To dress up","example":"Pour la cérémonie, ils se sont mis sur leur trente-et-un.","translation":"They dressed up for the ceremony.","note":"Wearing especially elegant clothes."},
{"word":"Passer l'éponge","meaning":"To let bygones be bygones","example":"On en a parlé et on a passé l'éponge.","translation":"We talked about it and let bygones be bygones.","note":"Forgiving a past mistake."},
{"word":"Vouloir le beurre et l'argent du beurre","meaning":"To want it both ways","example":"Tu veux le beurre et l'argent du beurre.","translation":"You want it both ways.","note":"Wanting incompatible advantages."},
{"word":"Ne pas être dans son assiette","meaning":"To feel under the weather","example":"Aujourd'hui, je ne suis pas dans mon assiette.","translation":"I'm not feeling myself today.","note":"Can refer to mood or physical discomfort."},
{"word":"Tomber à l'eau","meaning":"To fall through","example":"Notre pique-nique est tombé à l'eau.","translation":"Our picnic fell through.","note":"Used for cancelled plans."},
{"word":"Passer entre les gouttes","meaning":"To escape a difficulty","example":"On a réussi à passer entre les gouttes.","translation":"We managed to avoid the trouble.","note":"Often figurative for escaping inconvenience."},
{"word":"Gagner du terrain","meaning":"To gain ground","example":"Cette idée gagne du terrain.","translation":"This idea is gaining ground.","note":"Increasing support or progress."},
{"word":"Se creuser la tête","meaning":"To rack one's brains","example":"Je me creuse la tête pour trouver la réponse.","translation":"I'm racking my brains for the answer.","note":"Making a strong mental effort."},
{"word":"Chercher midi à quatorze heures","meaning":"To overcomplicate things","example":"Tu cherches midi à quatorze heures.","translation":"You're overcomplicating things.","note":"Warns against unnecessary complexity."},
{"word":"Creuser la question","meaning":"To dig deeper into an issue","example":"Il faut creuser la question avant de décider.","translation":"We need to dig deeper before deciding.","note":"Exploring an issue more thoroughly."},
{"word":"En demi-teinte","meaning":"Mixed / somewhat disappointing","example":"Le bilan est en demi-teinte.","translation":"The outcome is mixed.","note":"Often about results that are not entirely positive."},
{"word":"Battre son plein","meaning":"To be in full swing","example":"La fête bat son plein.","translation":"The party is in full swing.","note":"At the most active stage of an event."},
{"word":"Monter en flèche","meaning":"To shoot up","example":"Le nombre de visiteurs monte en flèche.","translation":"Visitor numbers are shooting up.","note":"A rapid increase."},
{"word":"Faire la pluie et le beau temps","meaning":"To call the shots","example":"Dans ce service, c'est elle qui fait la pluie et le beau temps.","translation":"In this department, she calls the shots.","note":"Implies considerable control."},
{"word":"Laisser de marbre","meaning":"To leave unmoved","example":"Ce film m'a laissé de marbre.","translation":"That film left me unmoved.","note":"A lack of emotional reaction."},
{"word":"Couper court à","meaning":"To put an immediate stop to","example":"Elle a coupé court aux rumeurs.","translation":"She put an immediate stop to the rumors.","note":"Ending something before it continues."},
{"word":"Laisser en plan","meaning":"To leave unfinished / stranded","example":"Il a laissé le montage en plan.","translation":"He left the assembly unfinished.","note":"Refers to abandoning something midway."},
{"word":"Donner suite à","meaning":"To follow up on","example":"Ils vont donner suite à la demande.","translation":"They're going to follow up on the request.","note":"Common in administrative contexts."},
{"word":"Passer au crible","meaning":"To scrutinize thoroughly","example":"On a passé tous les documents au crible.","translation":"We scrutinized all the documents.","note":"A careful examination."},
{"word":"Joindre l'utile à l'agréable","meaning":"To combine business with pleasure","example":"Je lis en français pour joindre l'utile à l'agréable.","translation":"I read in French to combine usefulness with enjoyment.","note":"An activity is both useful and enjoyable."},
{"word":"À fleur de peau","meaning":"Emotionally sensitive","example":"Les nerfs étaient à fleur de peau avant les résultats.","translation":"Everyone was on edge before the results.","note":"Describes heightened sensitivity."},
{"word":"Jeter un œil","meaning":"To take a look","example":"Tu peux jeter un œil à mon texte ?","translation":"Can you take a look at my text?","note":"An informal request for a quick check."},
{"word":"Mettre toutes les chances de son côté","meaning":"To give oneself the best chance","example":"Je révise pour mettre toutes les chances de mon côté.","translation":"I'm revising to give myself the best chance.","note":"Refers to preparing well."},
{"word":"Faire des pieds et des mains","meaning":"To go to great lengths","example":"Elle a fait des pieds et des mains pour organiser la sortie.","translation":"She went to great lengths to organize the trip.","note":"Emphasizes effort."},
{"word":"Tenir à cœur","meaning":"To mean a lot","example":"Ce projet me tient à cœur.","translation":"This project means a lot to me.","note":"Expresses personal importance."},
{"word":"Mettre les bouchées doubles","meaning":"To redouble one's efforts","example":"On va mettre les bouchées doubles avant la livraison.","translation":"We'll redouble our efforts before delivery.","note":"Suggests working faster or harder."},
{"word":"Tomber à plat","meaning":"To fall flat","example":"Sa blague est tombée à plat.","translation":"His joke fell flat.","note":"The expected effect did not happen."},
{"word":"Être au pied du mur","meaning":"To be backed into a corner","example":"À présent, on est au pied du mur.","translation":"Now we're backed into a corner.","note":"A decision can no longer be postponed."},
{"word":"Fermer les yeux sur","meaning":"To turn a blind eye to","example":"Ils ont fermé les yeux sur ce détail.","translation":"They turned a blind eye to that detail.","note":"Deliberately overlooking something."},
{"word":"Graver dans le marbre","meaning":"To set in stone","example":"Ce planning n'est pas gravé dans le marbre.","translation":"This schedule isn't set in stone.","note":"A fixed arrangement, often used in the negative."},
{"word":"Laisser libre cours à","meaning":"To give free rein to","example":"Laisse libre cours à ton imagination.","translation":"Give free rein to your imagination.","note":"Encourages unrestricted expression."},
{"word":"Prendre de court","meaning":"To catch off guard","example":"La question m'a pris de court.","translation":"The question caught me off guard.","note":"Unexpected and little time to react."},
{"word":"Voir la vie en rose","meaning":"To see life through rose-colored glasses","example":"Depuis cette bonne nouvelle, elle voit la vie en rose.","translation":"Since the good news, she sees life through rose-colored glasses.","note":"An optimistic outlook."},
{"word":"Garder en tête","meaning":"To bear in mind","example":"Garde cette date en tête.","translation":"Bear that date in mind.","note":"Useful for reminders."},
{"word":"L'union fait la force","meaning":"There is strength in unity","example":"On travaille ensemble : l'union fait la force.","translation":"We're working together: there is strength in unity.","note":"Cooperation makes a group stronger."},
{"word":"En dents de scie","meaning":"With ups and downs","example":"La fréquentation évolue en dents de scie.","translation":"Attendance is fluctuating up and down.","note":"An irregular pattern."},
{"word":"Sauter aux yeux","meaning":"To be immediately obvious","example":"La différence saute aux yeux.","translation":"The difference is immediately obvious.","note":"Something is clear without detailed examination."},
{"word":"Essuyer les plâtres","meaning":"To deal with teething problems","example":"Les premiers utilisateurs essuient les plâtres.","translation":"The first users are dealing with teething problems.","note":"Experiencing early problems with something new."},
{"word":"Perdre pied","meaning":"To lose one's footing / control","example":"Devant toutes ces tâches, j'ai perdu pied.","translation":"Faced with all these tasks, I lost my bearings.","note":"Figurative when overwhelmed."},
{"word":"À l'unanimité","meaning":"Unanimously","example":"La proposition a été acceptée à l'unanimité.","translation":"The proposal was accepted unanimously.","note":"Everyone agrees."},
{"word":"Donner raison à","meaning":"To prove someone right","example":"Les résultats lui donnent raison.","translation":"The results prove her right.","note":"Evidence supports someone."},
{"word":"Voir le bout du tunnel","meaning":"To see light at the end of the tunnel","example":"On commence à voir le bout du tunnel.","translation":"We're starting to see light at the end of the tunnel.","note":"A difficult period is nearing its end."},
{"word":"Mettre les petits plats dans les grands","meaning":"To pull out all the stops","example":"Pour la fête, ils ont mis les petits plats dans les grands.","translation":"For the party, they pulled out all the stops.","note":"Often used for special hospitality."},
{"word":"Retourner sa veste","meaning":"To change sides opportunistically","example":"Il a retourné sa veste après le vote.","translation":"He changed sides after the vote.","note":"Usually critical of a change in allegiance."},
{"word":"Dire ses quatre vérités à quelqu’un","meaning":"To tell someone exactly what one thinks","example":"Elle lui a dit ses quatre vérités.","translation":"She told him exactly what she thought.","note":"Usually very direct criticism."},
{"word":"Mettre du beurre dans les épinards","meaning":"To earn a little extra money","example":"Ce petit travail met du beurre dans les épinards.","translation":"This little job brings in some extra money.","note":"A figurative expression about supplemental income."},
{"word":"Se prendre les pieds dans le tapis","meaning":"To trip oneself up","example":"Avec son explication, il s'est pris les pieds dans le tapis.","translation":"He tripped himself up with his explanation.","note":"Figurative for making a clumsy mistake."},
{"word":"Prendre une tournure","meaning":"To take a turn","example":"La discussion a pris une tournure intéressante.","translation":"The discussion took an interesting turn.","note":"Describes a change in direction."},
{"word":"Remettre les pendules à l'heure","meaning":"To set the record straight","example":"Cette réunion a remis les pendules à l'heure.","translation":"This meeting set the record straight.","note":"Corrects confusion or misunderstanding."},
{"word":"Faire chou blanc","meaning":"To come up empty-handed","example":"J'ai cherché le document, mais j'ai fait chou blanc.","translation":"I looked for the document but came up empty-handed.","note":"Describes an unsuccessful search."},
{"word":"Donner tort à","meaning":"To prove someone wrong","example":"Les faits lui donnent tort.","translation":"The facts prove him wrong.","note":"Evidence contradicts a position."},
{"word":"Prêcher des convaincus","meaning":"To preach to the converted","example":"Avec nous, tu prêches des convaincus.","translation":"With us, you're preaching to the converted.","note":"Persuading people who already agree."},
{"word":"En avoir plein les bras","meaning":"To have one's hands full","example":"Avec ces trois dossiers, j'en ai plein les bras.","translation":"With these three files, I've got my hands full.","note":"Being busy with existing work."},
{"word":"Descendre de son nuage","meaning":"To come back down to earth","example":"Il faut descendre de son nuage et regarder les résultats.","translation":"It's time to come back down to earth and look at the results.","note":"Returning to practical reality."},
{"word":"Au petit bonheur la chance","meaning":"Haphazardly / by chance","example":"On est partis au petit bonheur la chance.","translation":"We set off without much of a plan.","note":"Relying on chance rather than planning."},
{"word":"Laisser sa chance à quelqu’un","meaning":"To give someone a chance","example":"Il faut lui laisser sa chance.","translation":"We should give him a chance.","note":"Suggests allowing a fair opportunity."},
{"word":"Être à cheval sur","meaning":"To be particular about","example":"Il est à cheval sur les horaires.","translation":"He's very particular about punctuality.","note":"Usually describes strict standards."},
{"word":"D'une main de maître","meaning":"With great skill","example":"Elle a organisé l'événement d'une main de maître.","translation":"She organized the event with great skill.","note":"Praises excellent execution."},
{"word":"Avoir le nez creux","meaning":"To have good intuition","example":"Tu as eu le nez creux en choisissant ce trajet.","translation":"You had good instincts choosing this route.","note":"Usually describes a successful prediction."},
{"word":"Avoir les mains liées","meaning":"To have one's hands tied","example":"Je voudrais aider, mais j'ai les mains liées.","translation":"I'd like to help, but my hands are tied.","note":"External constraints prevent action."},
{"word":"Sur la corde raide","meaning":"In a precarious position","example":"Avec ce planning serré, on est sur la corde raide.","translation":"With this tight schedule, we're in a precarious position.","note":"Very little room for error."},
{"word":"Un jeu d'enfant","meaning":"Child's play","example":"Avec ce guide, c'est un jeu d'enfant.","translation":"With this guide, it's child's play.","note":"Something very easy to do."},
{"word":"Remettre à plus tard","meaning":"To put off until later","example":"Ne remets pas tout à plus tard.","translation":"Don't put everything off until later.","note":"Postponing an action."},
{"word":"Passer la main","meaning":"To hand over responsibility","example":"Il est temps de passer la main.","translation":"It's time to hand over responsibility.","note":"Often used in leadership or collaborative work."},
{"word":"Mettre de l'eau dans son vin","meaning":"To moderate one's demands","example":"Les deux équipes ont mis de l'eau dans leur vin.","translation":"Both teams softened their demands.","note":"Means compromising."},
{"word":"À double tranchant","meaning":"Double-edged","example":"Cette solution est à double tranchant.","translation":"This solution is double-edged.","note":"Has both advantages and drawbacks."},
{"word":"Les petits ruisseaux font les grandes rivières","meaning":"Small contributions add up","example":"Chaque petite aide compte : les petits ruisseaux font les grandes rivières.","translation":"Every little bit helps: small contributions add up.","note":"Values incremental contributions."},
{"word":"Ménager la chèvre et le chou","meaning":"To try to please both sides","example":"Elle essaie de ménager la chèvre et le chou.","translation":"She's trying to please both sides.","note":"Balancing conflicting interests."},
{"word":"Être au bout du rouleau","meaning":"To be worn out","example":"Après cette longue journée, je suis au bout du rouleau.","translation":"After this long day, I'm worn out.","note":"Expresses strong exhaustion."},
{"word":"Mettre la barre haut","meaning":"To set the bar high","example":"Cette première version met la barre haut.","translation":"This first version sets the bar high.","note":"Establishes a demanding standard."},
{"word":"Aller de pair","meaning":"To go hand in hand","example":"La curiosité et l'apprentissage vont de pair.","translation":"Curiosity and learning go hand in hand.","note":"Two things are naturally associated."},
{"word":"Garder son sang-froid","meaning":"To keep one's cool","example":"Elle a gardé son sang-froid pendant la panne.","translation":"She kept her cool during the outage.","note":"Means remaining composed."},
{"word":"Prendre au pied de la lettre","meaning":"To take literally","example":"Ne prends pas cette blague au pied de la lettre.","translation":"Don't take that joke literally.","note":"Contrasts literal and figurative meanings."},
{"word":"À deux pas","meaning":"A stone's throw away","example":"Le café est à deux pas de la gare.","translation":"The café is a stone's throw from the station.","note":"A very short distance."},
{"word":"Être sur des charbons ardents","meaning":"To be on edge","example":"On est sur des charbons ardents en attendant les résultats.","translation":"We're on edge waiting for the results.","note":"Describes nervous impatience."},
{"word":"Tenir parole","meaning":"To keep one's word","example":"Il a promis de venir et il a tenu parole.","translation":"He promised to come and kept his word.","note":"Refers to fulfilling a promise."},
{"word":"À cœur ouvert","meaning":"Openly and honestly","example":"On a parlé à cœur ouvert.","translation":"We spoke openly and honestly.","note":"Discussing feelings or concerns sincerely."},
{"word":"Faire mouche","meaning":"To hit the mark","example":"Sa remarque a fait mouche.","translation":"Her comment hit the mark.","note":"Something has exactly the intended effect."},
{"word":"Sans tambour ni trompette","meaning":"Without fanfare","example":"Ils ont lancé le site sans tambour ni trompette.","translation":"They launched the site without fanfare.","note":"Quietly and without publicity."},
{"word":"À perte de vue","meaning":"As far as the eye can see","example":"Les champs s'étendent à perte de vue.","translation":"Fields stretch as far as the eye can see.","note":"Describes an expansive view."},
{"word":"Être sur le pont","meaning":"To be ready and working","example":"Dès huit heures, toute l'équipe est sur le pont.","translation":"By eight, the whole team is on duty.","note":"Often used about a busy team."},
{"word":"Aller à contre-courant","meaning":"To swim against the tide","example":"Cette idée va à contre-courant des tendances.","translation":"This idea goes against the trends.","note":"Opposes a prevailing direction."},
{"word":"Tomber sur un os","meaning":"To hit a snag","example":"On est tombés sur un os en réparant le vélo.","translation":"We hit a snag while fixing the bike.","note":"An unexpected obstacle."},
{"word":"Ne pas lâcher d'une semelle","meaning":"To follow someone everywhere","example":"Le petit chien ne me lâche pas d'une semelle.","translation":"The little dog follows me everywhere.","note":"Staying very close behind someone."},
{"word":"Ne pas y aller par quatre chemins","meaning":"To not beat around the bush","example":"Je ne vais pas y aller par quatre chemins.","translation":"I won't beat around the bush.","note":"Signals a very direct statement."},
{"word":"Épater la galerie","meaning":"To show off to impress people","example":"Il raconte ça pour épater la galerie.","translation":"He's telling that story to impress everyone.","note":"Often mildly critical of showing off."},
{"word":"Être comme un poisson dans l'eau","meaning":"To feel right at home","example":"Dans cette équipe, il est comme un poisson dans l'eau.","translation":"In this team, he feels right at home.","note":"Describes ease and comfort."},
{"word":"Courir après le temps","meaning":"To be constantly pressed for time","example":"Cette semaine, je cours après le temps.","translation":"I'm constantly pressed for time this week.","note":"Describes a busy schedule."},
{"word":"Une question de temps","meaning":"A matter of time","example":"C'est une question de temps avant que ça fonctionne.","translation":"It's a matter of time before it works.","note":"Something expected eventually."},
{"word":"À l'improviste","meaning":"Unexpectedly / without notice","example":"Des amis sont arrivés à l'improviste.","translation":"Some friends arrived unexpectedly.","note":"Without prior preparation or warning."},
{"word":"Avoir l'œil","meaning":"To have a good eye","example":"Tu as l'œil pour les détails.","translation":"You have a good eye for details.","note":"Praises observational skill."},
{"word":"Parler dans le vide","meaning":"To speak without being heard","example":"J'avais l'impression de parler dans le vide.","translation":"I felt like nobody was listening.","note":"Words have no apparent effect."},
{"word":"En faire voir de toutes les couleurs","meaning":"To put someone through all sorts of difficulties","example":"Ce logiciel nous en fait voir de toutes les couleurs.","translation":"This software is giving us all sorts of trouble.","note":"Often playful about a difficult situation."},
{"word":"Courir deux lièvres à la fois","meaning":"To chase two goals at once","example":"Tu cours deux lièvres à la fois avec ces projets.","translation":"You're chasing two goals at once with these projects.","note":"Often warns about divided attention."},
{"word":"D'entrée de jeu","meaning":"Right from the start","example":"Il a annoncé la couleur d'entrée de jeu.","translation":"He made his intentions clear right from the start.","note":"At the very beginning."},
{"word":"Voir grand","meaning":"To think big","example":"Pour ce festival, ils voient grand.","translation":"They're thinking big for this festival.","note":"Expresses ambition."},
{"word":"Ne pas être né de la dernière pluie","meaning":"To be no fool","example":"Ne t'en fais pas, elle n'est pas née de la dernière pluie.","translation":"Don't worry, she's no fool.","note":"Suggests experience and awareness."},
{"word":"Un mal pour un bien","meaning":"A blessing in disguise","example":"Ce changement est peut-être un mal pour un bien.","translation":"Perhaps this change is a blessing in disguise.","note":"A setback that leads to something positive."},
{"word":"Être sur un petit nuage","meaning":"To be walking on air","example":"Depuis la bonne nouvelle, elle est sur un petit nuage.","translation":"Since the good news, she's been walking on air.","note":"Expresses happiness."},
{"word":"Être sur la bonne voie","meaning":"To be on the right track","example":"Tu es sur la bonne voie.","translation":"You're on the right track.","note":"Encourages progress."},
{"word":"Avoir la tête sur les épaules","meaning":"To be level-headed","example":"Il a la tête sur les épaules.","translation":"He's level-headed.","note":"Describes sound judgment."},
{"word":"Faire table rase","meaning":"To make a fresh start","example":"On a décidé de faire table rase du passé.","translation":"We decided to make a fresh start.","note":"Implies leaving old arrangements behind."},
{"word":"Avoir le cœur sur la main","meaning":"To be generous","example":"Elle a le cœur sur la main.","translation":"She's very generous.","note":"Describes someone who readily helps others."},
{"word":"Faire le point","meaning":"To take stock","example":"Faisons le point demain matin.","translation":"Let's take stock tomorrow morning.","note":"Reviews the current situation."},
{"word":"Porter un regard neuf","meaning":"To take a fresh look","example":"Portons un regard neuf sur cette idée.","translation":"Let's take a fresh look at this idea.","note":"Reconsidering with new perspective."},
{"word":"Sans crier gare","meaning":"Without warning","example":"La connexion s'est coupée sans crier gare.","translation":"The connection dropped without warning.","note":"An unexpected event."},
{"word":"Jeter les bases","meaning":"To lay the groundwork","example":"Cette réunion a jeté les bases du projet.","translation":"This meeting laid the groundwork for the project.","note":"Preparing a foundation for future work."},
{"word":"Prendre les devants","meaning":"To take the initiative","example":"Elle a pris les devants et réservé les places.","translation":"She took the initiative and booked the seats.","note":"Acting before someone asks."},
{"word":"Faire fausse route","meaning":"To be heading in the wrong direction","example":"Avec cette hypothèse, on fait fausse route.","translation":"With this theory, we're heading in the wrong direction.","note":"Literal or figurative."},
{"word":"Avoir un train de retard","meaning":"To be behind the times","example":"Sur cette appli, j'ai un train de retard.","translation":"I'm behind the times with this app.","note":"Figurative, not about actual trains."},
{"word":"Se retrousser les manches","meaning":"To roll up one's sleeves","example":"On se retrousse les manches et on s'y met.","translation":"Let's roll up our sleeves and get started.","note":"Preparing to work."},
{"word":"Tirer un trait sur","meaning":"To put something behind oneself","example":"Il a tiré un trait sur cette ancienne idée.","translation":"He put that old idea behind him.","note":"Deciding not to pursue something further."},
{"word":"Petit à petit, l'oiseau fait son nid","meaning":"Little by little, progress adds up","example":"Encore une leçon : petit à petit, l'oiseau fait son nid.","translation":"One more lesson: little by little, progress adds up.","note":"Encourages gradual effort."},
{"word":"Sauver les meubles","meaning":"To salvage what one can","example":"On a sauvé les meubles malgré le retard.","translation":"We salvaged what we could despite the delay.","note":"Obtaining a partial success after difficulty."},
{"word":"Un feu de paille","meaning":"A short-lived enthusiasm","example":"Cet engouement n'était qu'un feu de paille.","translation":"That enthusiasm was short-lived.","note":"Intense but brief interest."},
{"word":"Changer de disque","meaning":"To change the subject","example":"On a compris, change de disque !","translation":"We get it, change the subject!","note":"Informal and potentially impatient."},
{"word":"Casser les pieds","meaning":"To annoy someone","example":"Ce bruit me casse les pieds.","translation":"That noise annoys me.","note":"Familiar and mildly blunt."},
{"word":"Tout vient à point à qui sait attendre","meaning":"Good things come to those who wait","example":"Un peu de patience : tout vient à point à qui sait attendre.","translation":"A little patience; good things come to those who wait.","note":"Encourages patience."},
{"word":"Mettre les points sur les i","meaning":"To set things straight","example":"Il est temps de mettre les points sur les i.","translation":"It's time to set things straight.","note":"Often used when clarification is necessary."},
{"word":"Rouler sa bosse","meaning":"To gain experience through travel or life","example":"Il a roulé sa bosse dans plusieurs régions.","translation":"He's gained experience in several regions.","note":"Suggests a varied life experience."},
{"word":"Chacun voit midi à sa porte","meaning":"Everyone sees things from their own perspective","example":"On n'a pas le même avis, chacun voit midi à sa porte.","translation":"We disagree; everyone sees things from their own perspective.","note":"Often about self-interest or personal viewpoint."},
{"word":"Faire bonne figure","meaning":"To put on a brave face","example":"Malgré la déception, elle a fait bonne figure.","translation":"Despite the disappointment, she put on a brave face.","note":"Appearing composed in difficulty."},
{"word":"Prendre de la bouteille","meaning":"To gain experience","example":"Avec les années, il a pris de la bouteille.","translation":"Over the years, he's gained experience.","note":"Figurative; often said about experience and maturity."},
{"word":"Tenir tête","meaning":"To stand one's ground","example":"Elle a tenu tête à ses contradicteurs.","translation":"She stood her ground against her critics.","note":"Means resisting opposition."},
{"word":"Tenir compte de","meaning":"To take into account","example":"Tiens compte du temps de trajet.","translation":"Take the travel time into account.","note":"Use when considering a relevant factor."},
{"word":"Passer à la trappe","meaning":"To get dropped / overlooked","example":"Ce détail est passé à la trappe.","translation":"That detail got overlooked.","note":"Something disappears from a plan or list."},
{"word":"Promettre monts et merveilles","meaning":"To promise the moon","example":"Cette publicité promet monts et merveilles.","translation":"That advertisement promises the moon.","note":"Often skeptical about unrealistic promises."},
{"word":"Ouvrir la voie","meaning":"To pave the way","example":"Cette découverte ouvre la voie à de nouvelles recherches.","translation":"This discovery paves the way for new research.","note":"Enables future developments."},
{"word":"Rentrer dans les détails","meaning":"To go into detail","example":"On rentrera dans les détails demain.","translation":"We'll go into detail tomorrow.","note":"Introducing a more thorough explanation."},
{"word":"Chercher la petite bête","meaning":"To nitpick","example":"Ne cherche pas la petite bête dans chaque phrase.","translation":"Don't nitpick every sentence.","note":"Focuses on minor flaws."},
{"word":"Vider son sac","meaning":"To get things off one's chest","example":"Elle avait besoin de vider son sac.","translation":"She needed to get things off her chest.","note":"Sharing what has been bothering someone."},
{"word":"Se tenir à carreau","meaning":"To behave oneself","example":"Pendant la visite, le chien s'est tenu à carreau.","translation":"During the visit, the dog behaved itself.","note":"Familiar, often a warning or humorous."},
{"word":"Passer outre","meaning":"To disregard / go beyond","example":"On a décidé de passer outre ce détail.","translation":"We decided to disregard that detail.","note":"A more formal expression."},
{"word":"En dire long","meaning":"To speak volumes","example":"Son silence en dit long.","translation":"His silence speaks volumes.","note":"Indirect behavior conveys meaning."},
{"word":"Deux têtes valent mieux qu'une","meaning":"Two heads are better than one","example":"Cherchons ensemble, deux têtes valent mieux qu'une.","translation":"Let's look together; two heads are better than one.","note":"Encourages cooperation."},
{"word":"Avoir les pieds sur terre","meaning":"To keep one's feet on the ground","example":"Même avec son succès, elle garde les pieds sur terre.","translation":"Even with her success, she stays grounded.","note":"Also common with garder."},
{"word":"Être dans le même bateau","meaning":"To be in the same boat","example":"On est tous dans le même bateau.","translation":"We're all in the same boat.","note":"Describes a shared situation."},
{"word":"Avoir le mot sur le bout de la langue","meaning":"To have a word on the tip of one's tongue","example":"J'ai son prénom sur le bout de la langue.","translation":"His first name is on the tip of my tongue.","note":"For something almost remembered."},
{"word":"Une goutte d'eau dans l'océan","meaning":"A drop in the ocean","example":"Cette petite correction est une goutte d'eau dans l'océan.","translation":"This small correction is a drop in the ocean.","note":"Very small relative to the whole."},
{"word":"Aller bon train","meaning":"To be progressing well","example":"Les préparatifs vont bon train.","translation":"Preparations are progressing well.","note":"Often used about ongoing work."},
{"word":"Être à l'écoute","meaning":"To be attentive","example":"Notre prof est toujours à l'écoute.","translation":"Our teacher always listens to us.","note":"Suggests openness to others' needs."},
{"word":"Être à la page","meaning":"To be up to date","example":"Elle est toujours à la page en informatique.","translation":"She's always up to date with tech.","note":"Often about trends or knowledge."},
{"word":"Chercher une aiguille dans une botte de foin","meaning":"To look for a needle in a haystack","example":"Retrouver ce fichier, c'est chercher une aiguille dans une botte de foin.","translation":"Finding this file is like looking for a needle in a haystack.","note":"A very difficult search."},
{"word":"Sous toutes les coutures","meaning":"From every angle","example":"On a examiné le projet sous toutes les coutures.","translation":"We examined the project from every angle.","note":"A thorough review."},
{"word":"Se mettre au vert","meaning":"To get away to the countryside","example":"On se met au vert ce week-end.","translation":"We're getting away to the countryside this weekend.","note":"Taking time away from usual activity."},
{"word":"En deux temps trois mouvements","meaning":"In no time","example":"On a rangé la salle en deux temps trois mouvements.","translation":"We tidied the room in no time.","note":"Quick and easy action."},
{"word":"Parler du bout des lèvres","meaning":"To speak reluctantly","example":"Il a répondu du bout des lèvres.","translation":"He answered reluctantly.","note":"Often suggests hesitation or reluctance."},
{"word":"Avoir la main verte","meaning":"To have green fingers","example":"Ma tante a la main verte.","translation":"My aunt has green fingers.","note":"Refers to being good with plants."},
{"word":"Mettre au goût du jour","meaning":"To bring up to date","example":"Ils ont mis cette vieille recette au goût du jour.","translation":"They've given this old recipe a modern twist.","note":"Adapting something to current tastes."},
{"word":"Jeter son dévolu sur","meaning":"To set one's sights on","example":"Elle a jeté son dévolu sur ce modèle.","translation":"She set her sights on that model.","note":"Selecting one thing in particular."},
{"word":"Se serrer les coudes","meaning":"To stick together","example":"Dans les moments difficiles, on se serre les coudes.","translation":"In difficult times, we stick together.","note":"Mutual support."},
{"word":"Tirer son épingle du jeu","meaning":"To come out well in a difficult situation","example":"Elle a tiré son épingle du jeu malgré les imprévus.","translation":"She came out well despite the setbacks.","note":"Finding success despite complications."},
{"word":"De fond en comble","meaning":"Thoroughly / from top to bottom","example":"On a rénové la salle de fond en comble.","translation":"We renovated the room from top to bottom.","note":"A complete transformation."},
{"word":"Avoir le bras long","meaning":"To have influential connections","example":"Elle a le bras long dans ce milieu.","translation":"She has influential connections in that field.","note":"Can imply influence through contacts."},
{"word":"Tomber sous le sens","meaning":"To be obvious","example":"Cette solution tombe sous le sens.","translation":"This solution is obvious.","note":"Suggests the answer is self-evident."},
{"word":"Voir le jour","meaning":"To come into existence","example":"Le projet a enfin vu le jour.","translation":"The project finally came into existence.","note":"Often about launching or creating something."},
{"word":"Couper la poire en deux","meaning":"To meet halfway","example":"Coupons la poire en deux : on part à neuf heures.","translation":"Let's meet halfway: we'll leave at nine.","note":"Finding a compromise."},
{"word":"Ne pas valoir un clou","meaning":"To be worth next to nothing","example":"Ce vieux chargeur ne vaut plus un clou.","translation":"That old charger is worth next to nothing now.","note":"Familiar way to judge low value."},
{"word":"Couper les cheveux en quatre","meaning":"To split hairs","example":"Ne coupons pas les cheveux en quatre.","translation":"Let's not split hairs.","note":"Overanalyzing minor distinctions."},
{"word":"Être en terrain connu","meaning":"To be on familiar ground","example":"Avec ce sujet, je suis en terrain connu.","translation":"With this topic, I'm on familiar ground.","note":"Describes a familiar situation."},
{"word":"Vendre la mèche","meaning":"To let the secret slip","example":"Il a vendu la mèche avant la surprise.","translation":"He let the secret slip before the surprise.","note":"Revealing confidential information."},
{"word":"Prendre le large","meaning":"To head away","example":"On prend le large pour quelques jours.","translation":"We're getting away for a few days.","note":"Often figurative for leaving one's usual surroundings."},
{"word":"Lever le pied","meaning":"To slow down / ease off","example":"Après cette semaine chargée, je vais lever le pied.","translation":"After this busy week, I'm going to ease off.","note":"Can refer to pace of work or activity."},
{"word":"Ouvrir les yeux","meaning":"To open one's eyes to something","example":"Ce témoignage m'a ouvert les yeux.","translation":"That account opened my eyes.","note":"Realizing something previously unnoticed."},
{"word":"Se remettre en selle","meaning":"To get back into the swing","example":"Après cette pause, je me remets en selle.","translation":"After this break, I'm getting back into the swing.","note":"Resuming activity after an interruption."},
{"word":"Tenir en haleine","meaning":"To keep someone hooked","example":"Le roman nous tient en haleine jusqu'à la fin.","translation":"The novel keeps us hooked to the end.","note":"Often about suspense."},
{"word":"Mettre le doigt sur","meaning":"To put one's finger on","example":"Tu as mis le doigt sur le problème.","translation":"You've put your finger on the problem.","note":"Identifies the crucial issue."},
{"word":"En catimini","meaning":"Quietly / on the sly","example":"Il est parti en catimini pour ne pas déranger.","translation":"He quietly slipped away so as not to disturb anyone.","note":"Discreetly, often without being noticed."},
{"word":"Passer comme une lettre à la poste","meaning":"To go through without a hitch","example":"La demande est passée comme une lettre à la poste.","translation":"The request went through without a hitch.","note":"Suggests an easy process."},
{"word":"Tirer les ficelles","meaning":"To pull the strings","example":"On ne sait pas qui tire les ficelles.","translation":"We don't know who's pulling the strings.","note":"Suggests hidden influence."},
{"word":"Tomber des nues","meaning":"To be completely surprised","example":"En apprenant la nouvelle, je suis tombé des nues.","translation":"I was completely surprised when I heard the news.","note":"An unexpected revelation."},
{"word":"Ne pas mâcher ses mots","meaning":"To speak bluntly","example":"Elle ne mâche pas ses mots dans son avis.","translation":"She doesn't mince her words in her review.","note":"Direct, sometimes harsh language."},
{"word":"Porter ses fruits","meaning":"To bear fruit","example":"Nos efforts commencent à porter leurs fruits.","translation":"Our efforts are starting to bear fruit.","note":"Describes positive results after effort."},
{"word":"Renvoyer l'ascenseur","meaning":"To return a favor","example":"Tu m'as aidé, je te renvoie l'ascenseur.","translation":"You helped me, so I'm returning the favor.","note":"Reciprocal help."},
{"word":"Parler à bâtons rompus","meaning":"To chat about all sorts of things","example":"On a parlé à bâtons rompus pendant le trajet.","translation":"We chatted about all sorts of things during the journey.","note":"An informal, unstructured conversation."},
{"word":"Mettre en lumière","meaning":"To highlight","example":"Ce rapport met en lumière plusieurs problèmes.","translation":"This report highlights several problems.","note":"Common in formal and neutral speech."},
{"word":"En avoir le cœur net","meaning":"To find out for sure","example":"Je vais vérifier pour en avoir le cœur net.","translation":"I'll check to find out for sure.","note":"Resolving doubt."},
{"word":"Tirer parti de","meaning":"To make the most of","example":"On peut tirer parti de cette expérience.","translation":"We can make the most of this experience.","note":"Turning something into an advantage."},
{"word":"Au compte-gouttes","meaning":"In dribs and drabs","example":"Les informations arrivent au compte-gouttes.","translation":"Information is arriving in dribs and drabs.","note":"Slow and limited distribution."},
{"word":"Fermer la porte à","meaning":"To rule out","example":"Ne fermons pas la porte à une autre idée.","translation":"Let's not rule out another idea.","note":"Excluding a possibility."},
{"word":"Avoir un chat dans la gorge","meaning":"To have a frog in one's throat","example":"Excuse-moi, j'ai un chat dans la gorge.","translation":"Sorry, I've got a frog in my throat.","note":"Refers to a temporarily rough voice."},
{"word":"Au fur et à mesure","meaning":"As things progress","example":"On corrigera les erreurs au fur et à mesure.","translation":"We'll fix errors as we go.","note":"Gradually, alongside another process."},
{"word":"Être assis entre deux chaises","meaning":"To be caught between two positions","example":"Avec ces deux propositions, je suis assis entre deux chaises.","translation":"With these two proposals, I'm caught between them.","note":"Describes an awkward middle position."},
{"word":"Joindre les deux bouts","meaning":"To make ends meet","example":"Ils font attention à leur budget pour joindre les deux bouts.","translation":"They watch their budget to make ends meet.","note":"Refers to covering everyday expenses."},
{"word":"Ruer dans les brancards","meaning":"To push back against constraints","example":"Les membres ruent dans les brancards face aux nouvelles règles.","translation":"Members are pushing back against the new rules.","note":"Strong resistance to restrictions."},
{"word":"Entre chien et loup","meaning":"At dusk","example":"On est rentrés entre chien et loup.","translation":"We came home at dusk.","note":"A literary expression for twilight."},
{"word":"À la loupe","meaning":"Under close scrutiny","example":"Ils examinent chaque détail à la loupe.","translation":"They're scrutinizing every detail.","note":"Very close examination."},
{"word":"Gravir les échelons","meaning":"To climb the ranks","example":"Elle a gravi les échelons dans son entreprise.","translation":"She climbed the ranks at her company.","note":"Progressing through levels of responsibility."},
{"word":"D'arrache-pied","meaning":"Tirelessly / very hard","example":"L'équipe travaille d'arrache-pied sur la mise à jour.","translation":"The team is working very hard on the update.","note":"Emphasizes sustained effort."},
{"word":"Prendre la mouche","meaning":"To take offense","example":"Il a pris la mouche pour une petite remarque.","translation":"He took offense at a small comment.","note":"Suggests a quick, strong reaction."},
{"word":"Peser le pour et le contre","meaning":"To weigh the pros and cons","example":"Pesons le pour et le contre.","translation":"Let's weigh the pros and cons.","note":"Considering both sides before deciding."},
{"word":"L'art et la manière","meaning":"The knack / the right way","example":"Elle a l'art et la manière d'expliquer les choses.","translation":"She has a real knack for explaining things.","note":"Praises skill and approach."},
{"word":"Faire tache","meaning":"To look out of place","example":"Ce bouton orange fait tache dans la maquette.","translation":"That orange button looks out of place in the mockup.","note":"Describes something that clashes."},
{"word":"Mettre la charrue avant les bœufs","meaning":"To put the cart before the horse","example":"Attends, ne mets pas la charrue avant les bœufs.","translation":"Wait, don't put the cart before the horse.","note":"Warns against doing things in the wrong order."},
{"word":"Tomber juste","meaning":"To get it exactly right","example":"Ton estimation tombe juste.","translation":"Your estimate is exactly right.","note":"Often about a calculation or prediction."},
{"word":"Ne pas avoir froid aux yeux","meaning":"To be bold","example":"Elle n'a pas froid aux yeux quand elle présente ses idées.","translation":"She's bold when presenting her ideas.","note":"Praises confidence or daring."},
{"word":"Prendre du recul","meaning":"To take a step back","example":"Je vais prendre du recul avant de répondre.","translation":"I'll take a step back before replying.","note":"Allows time for perspective."}
);
const cultureCards=[
{title:'Say bonjour first',subtitle:'Politeness',text:'When entering a small shop, approaching a receptionist, or asking a stranger for help, a simple bonjour is a good starting point. When leaving, merci and au revoir are natural. Practices vary, but a greeting makes a request feel much friendlier.',example:'Bonjour, excusez-moi, vous pouvez m’aider ?',meaning:'Hello, excuse me, can you help me?',q:'When asking a stranger for help, what is a good start?',options:['Bonjour, excusez-moi…','Give the request with no greeting.'],answer:0},
{title:'Tu or vous?',subtitle:'Social language',text:'Vous is useful with unfamiliar adults and in formal settings; tu is common among friends and often among peers. Follow the relationship and the other person’s lead. If unsure, vous is a reasonable starting point.',example:'On peut se tutoyer ?',meaning:'Can we use tu with each other?',q:'Which pronoun is a safe default for an unfamiliar adult?',options:['Tu','Vous'],answer:1},
{title:'Greetings depend on context',subtitle:'Social customs',text:'Greetings vary by person, region, and context. A verbal greeting or a wave is always a useful option. Some people exchange la bise with acquaintances; others do not. Follow people’s cues instead of assuming.',example:'Bonjour, enchanté de vous rencontrer.',meaning:'Hello, nice to meet you.',q:'What can you do when unsure how someone likes to greet?',options:['Offer a verbal greeting and follow their cues.','Assume everyone expects the same physical greeting.'],answer:0},
{title:'Ordering in cafés',subtitle:'Food & everyday life',text:'Sur place means eating or drinking there, while à emporter means takeaway. Begin with bonjour, and ask for l’addition when you are ready to pay. Payment arrangements vary by establishment.',example:'L’addition, s’il vous plaît.',meaning:'The bill, please.',q:'What do you ask for when ready to pay at a café?',options:['La gare','L’addition'],answer:1},
{title:'Boulangerie or pâtisserie?',subtitle:'Useful distinctions',text:'A boulangerie specializes in bread; a pâtisserie specializes in pastries and cakes. Many shops combine the two. A baguette or croissant at a boulangerie is a practical first order.',example:'Je vais prendre une baguette, s’il vous plaît.',meaning:'I’ll have a baguette, please.',q:'Where would you usually buy a baguette?',options:['Une librairie','Une boulangerie'],answer:1},
{title:'Meal times',subtitle:'Food & everyday life',text:'Restaurants may serve lunch and dinner during specific service hours, particularly outside large cities. Check opening and kitchen hours before going. If a kitchen is closed, you can ask for another nearby option.',example:'Vous servez encore à manger ?',meaning:'Are you still serving food?',q:'What is helpful to check before visiting a restaurant?',options:['Kitchen service hours','Only the distance to the restaurant'],answer:0}
];
const levelItems=[
{q:'You arrive at a bakery. Which greeting is appropriate?',options:['Bonjour !','Au revoir !','Bonne nuit !'],answer:0},
{q:'“Je voudrais un café” means…',options:['I have a coffee.','I would like a coffee.','I’m looking for a station.'],answer:1},
{q:'Which asks how much something costs?',options:['C’est où ?','C’est quand ?','C’est combien ?'],answer:2},
{q:'Which says “I’m going to leave tomorrow”?',options:['Je vais partir demain.','Je suis demain.','J’ai partir hier.'],answer:0},
{q:'“J’ai vu un film hier” describes…',options:['A future plan.','A completed past event.','A regular habit only.'],answer:1},
{q:'A friend says “Ça te dit d’aller te balader ?”',options:['They want to cancel.','They are asking for money.','They are suggesting a walk.'],answer:2},
{q:'“Pas forcément” is a way to say…',options:['Not necessarily.','Definitely yes.','Never again.'],answer:0},
{q:'Choose a polite question for an unfamiliar person.',options:['Répète ça.','Excusez-moi, vous pouvez répéter ?','Ouais, parle.'],answer:1},
{q:'“J’ai fait pas grand-chose” means…',options:['I made something huge.','I did not go out yesterday.','I didn’t do much.'],answer:2},
{q:'“Il pleut, du coup on reste ici” means…',options:['It’s raining, so we’re staying here.','It’s raining here yesterday.','We’re leaving because of the sun.'],answer:0},
{q:'A friend says “J’avoue” after your opinion. In this context they mean…',options:['I’m leaving.','True, I agree.','I need help.'],answer:1},
{q:'Which is a natural informal pronunciation represented in writing?',options:['Je ne comprends pas.','I understand not.','J’sais pas.'],answer:2}
];
let xp=null,xpStep=0,xpChoice=-1,xpChecked=false,xpScore=0,xpOrder=[],xpTranscript=false,cultureIndex=0,cultureChoice=-1,cultureChecked=false;
let dailyIdiom=Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000)%idioms.length;
function growthCard(title,desc,icon,action,detail=''){return '<button class="growthcard" onclick="'+action+'"><span class="growthicon" aria-hidden="true">'+icon+'</span><div><h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p>'+(detail?'<span class="growthdetail">'+esc(detail)+'</span>':'')+'</div></button>'}
function learningExtras(){return '<div class="sectionhead"><h2>More ways to learn</h2></div><div class="growthgrid">'+growthCard('Immersion','Live a real conversation, one step at a time.','⌖',"openGrowth('immersion')",immersionStories.length+' scenarios')+growthCard('Practice lab','Mix up the way you practise French.','≈',"openGrowth('practice')",'6 exercise types')+growthCard('Common mistakes','Understand what often trips up English speakers.','✓',"openGrowth('mistakes')")+growthCard('French culture','Learn the small things that matter in everyday life.','◈',"openGrowth('culture')")+'</div>'}
function homeGrowth(){let s=idioms[dailyIdiom];return '<div class="sectionhead"><h2>Expression of the day</h2></div><section class="daily"><div><div class="eyebrow">French idiom</div><h3>'+frText(s.word)+'</h3><p>'+esc(s.meaning)+'</p></div><button class="secondary" onclick="openGrowth(\'idiom\')">Discover expression</button></section>'}
function levelCallout(){return st.levelResult?'<div class="levelcallout"><div><strong>Suggested starting point: '+esc(courses.find(c=>c.id===st.levelResult.course)?.name||'Survival French')+'</strong><p class="muted">Based on your optional check-in · change paths anytime.</p></div><button class="secondary" onclick="startLevel()">Retake</button></div>':'<div class="levelcallout"><div><strong>Not sure where to start?</strong><p class="muted">Try a short, optional level check to find your starting path.</p></div><button class="secondary" onclick="startLevel()">Find my level</button></div>'}
let idiomIdx=dailyIdiom;
function restoreIdiomHistory(){
  const old=Array.isArray(st.idiomSeen)?st.idiomSeen:[];
  const saved=(st.vocabPersonal||[]).map(w=>/^idiom-(\d+)$/.exec(w.id||'')).filter(Boolean).map(m=>Number(m[1]));
  const ids=[...new Set([...old,...saved])].filter(i=>Number.isInteger(i)&&i>=0&&i<idioms.length);
  if(JSON.stringify(ids)!==JSON.stringify(st.idiomSeen)){st.idiomSeen=ids;save()}
}
function discoveredIdiomLibrary(){
  const ids=[...st.idiomSeen].reverse();
  return ids.length?ids.map(i=>'<button class="lessonrow" onclick="openIdiom('+i+')"><div><strong>'+frText(idioms[i].word)+'</strong><small>'+esc(idioms[i].meaning)+'</small></div><span>›</span></button>').join(''):'<div class="empty">Expressions you discover each day will appear here. Discover today’s expression on Home.</div>';
}
function openIdiom(i){
  if(!Number.isInteger(i)||i<0||i>=idioms.length||!(i===dailyIdiom||st.idiomSeen.includes(i)))return;
  idiomIdx=i;if(!st.idiomSeen.includes(i)){st.idiomSeen.push(i);save()}
  page='idiom';current='idiom';xp=null;render();window.scrollTo(0,0);
}
function openGrowth(kind){stopAudio();if(kind==='idiom'){openIdiom(dailyIdiom);return}page='growth';current=kind;xp=null;render();window.scrollTo(0,0)}
function growthView(){let kind=current;if(kind==='immersion')return '<button class="back" onclick="nav(\'learn\')">‹ Learn</button><h1 class="heading">Immersion</h1><p class="sub">Choose a real-life situation. Follow the conversation and see where your replies take you.</p><div class="growthgrid">'+immersionStories.map((s,i)=>growthCard(s.title,s.desc,'⌖','startImmersion('+i+')',s.place+' · '+s.level+(st.immersionDone.includes(s.id)?' · Completed':''))).join('')+'</div>';
if(kind==='practice')return '<button class="back" onclick="nav(\'learn\')">‹ Learn</button><h1 class="heading">Practice lab</h1><p class="sub">Explore different ways to express yourself. Each question has an estimated CEFR level, not a grade. No timer or lives.</p><div class="growthgrid">'+practiceSets.map((s,i)=>growthCard(s.title,s.desc,s.symbol,'startLab('+i+')')).join('')+'</div>';
if(kind==='mistakes')return '<button class="back" onclick="nav(\'learn\')">‹ Learn</button><h1 class="heading">Common mistakes</h1><p class="sub">Understanding a pattern matters more than avoiding every mistake.</p><div class="mistakegrid">'+commonMistakes.map((m,i)=>'<div class="panel mistakecard"><div class="eyebrow">'+(i===4||i===6?'Context matters':'Common English-influenced mistake')+'</div><p class="'+(i===4||i===6?'muted':'mistakewrong')+'">'+frText(m[0])+'</p><p class="mistakeright">'+frText(m[1])+'</p><p class="muted">'+mixedText(m[2])+'</p></div>').join('')+'</div><div class="actionrow"><button class="primary" onclick="startLab(5)">Spot the mistake</button></div>';
if(kind==='culture')return '<button class="back" onclick="nav(\'learn\')">‹ Learn</button><h1 class="heading">French culture</h1><p class="sub">Everyday customs are not universal rules. Get to know the context, and stay curious.</p><div class="growthgrid">'+cultureCards.map((c,i)=>growthCard(c.title,c.subtitle,'◈','openCulture('+i+')',st.cultureDone.includes(i)?'Explored':'Read & practise')).join('')+'</div>';
return '';
}
function openCulture(i){cultureIndex=i;cultureChoice=-1;cultureChecked=false;page='cultureDetail';render();window.scrollTo(0,0)}
function cultureView(){let c=cultureCards[cultureIndex];return '<div class="lessonwrap"><button class="back" onclick="openGrowth(\'culture\')">‹ French culture</button><div class="eyebrow">'+esc(c.subtitle)+'</div><h1 class="heading">'+esc(c.title)+'</h1><div class="panel"><p>'+mixedText(c.text)+'</p><div class="dialogue"><p lang="fr">'+frText(c.example)+'</p><p class="muted">'+esc(c.meaning)+'</p>'+audioButtons(c.example)+'</div></div><div class="panel"><h2>'+mixedText(c.q)+'</h2>'+c.options.map((o,i)=>'<button class="option '+(cultureChecked&&i===c.answer?'right':cultureChoice===i?'chosen':'')+'" '+(cultureChecked?'disabled':'onclick="chooseCulture('+i+')"')+'>'+optionText(o,c)+'</button>').join('')+(cultureChecked?'<div class="feedback"><strong>'+(cultureChoice===c.answer?'Exactly!':'Not quite.')+'</strong><p>'+optionText(c.options[c.answer],c)+'</p></div>':'')+'<div class="actionrow">'+(cultureChecked?'<button class="primary" onclick="openGrowth(\'culture\')">Done</button>':'<button class="primary" '+(cultureChoice<0?'disabled':'')+' onclick="checkCulture()">Check answer</button>')+'</div></div></div>'}
function chooseCulture(i){cultureChoice=i;render()}
function checkCulture(){cultureChecked=true;if(cultureChoice===cultureCards[cultureIndex].answer&&!st.cultureDone.includes(cultureIndex)){st.cultureDone.push(cultureIndex);save()}render()}
function idiomView(){let d=idioms[idiomIdx],saved=st.vocabPersonal.some(w=>w.id==='idiom-'+idiomIdx);return '<div class="lessonwrap"><button class="back" onclick="nav(\'home\')">‹ Home</button><div class="eyebrow">'+(idiomIdx===dailyIdiom?'Expression of the day':'Expression library')+'</div><h1 class="heading">'+frText(d.word)+'</h1><div class="panel"><h2>'+esc(d.meaning)+'</h2>'+audioButtons(d.word)+'<div class="dialogue"><p lang="fr">'+frText(d.example)+'</p><p class="muted">'+esc(d.translation)+'</p>'+audioButtons(d.example)+'</div><p>'+mixedText(d.note)+'</p><div class="actionrow"><button class="primary" onclick="saveIdiom()">'+(saved?'✓ Saved to notebook':'Save to notebook')+'</button><button class="secondary" onclick="nav(\'review\')">Expression library</button></div></div></div>'}
function saveIdiom(){let id='idiom-'+idiomIdx,d=idioms[idiomIdx];if(!st.vocabPersonal.some(w=>w.id===id)){st.vocabPersonal.unshift({id,fr:d.word,en:d.meaning,example:d.example,notes:d.note,group:'My words',personal:true});save()}render()}
function startImmersion(i){let s=immersionStories[i];if(!s)return;xp={kind:'immersion',title:s.title,id:s.id,items:s.steps,story:s.nodes?s:null};startXp()}
function practiceSession(s){
  const n=s.items.length, size=Math.min(10,n);
  if(!st.practiceDraws||typeof st.practiceDraws!=='object'||Array.isArray(st.practiceDraws))st.practiceDraws={};
  let saved=st.practiceDraws[s.id],queue=saved?.length===n&&Array.isArray(saved.queue)?[...new Set(saved.queue.filter(i=>Number.isInteger(i)&&i>=0&&i<n))]:[];
  const shuffled=()=>{const a=Array.from({length:n},(_,i)=>i);for(let j=a.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a};
  const ids=[];
  while(ids.length<size){
    if(!queue.length){const fresh=shuffled();queue=[...fresh.filter(i=>!ids.includes(i)),...fresh.filter(i=>ids.includes(i))]}
    const i=queue.shift();
    if(!ids.includes(i))ids.push(i);
  }
  st.practiceDraws[s.id]={length:n,queue};save();return ids.map(i=>s.items[i]);
}
function startLab(i){let s=practiceSets[i];if(!s)return;xp={kind:'practice',title:s.title,id:s.id,items:practiceSession(s),labIndex:i};startXp()}
function newLabSession(){if(xp?.kind==='practice')startLab(xp.labIndex)}
function startLevel(){if(!accountSession){render();return}if(page==='welcome')welcomeFlow=true;xp={kind:'level',id:'level',title:'Find your starting point',items:levelItems};startXp()}
function startXp(){if(xp?.story){startBranchImmersion();return}xpStep=0;xpChoice=-1;xpChecked=false;xpScore=0;xpOrder=[];xpTranscript=false;page='exercise';render();window.scrollTo(0,0)}
function xpExit(){stopAudio();if(xp?.kind==='level'&&welcomeFlow)showWelcome();else if(xp?.kind==='level')nav('home');else openGrowth(xp?.kind==='immersion'?'immersion':'practice')}
function xpView(){if(!xp)return '<p>No exercise selected.</p>';if(xp.story)return branchImmersionView();let q=xp.items[xpStep],n=xp.items.length,imm=xp.kind==='immersion',level=xp.kind==='level';if(!q){let rec=st.levelResult?.course;return '<div class="lessonwrap"><div class="eyebrow">'+(level?'Level check complete':imm?'Story complete':'Practice complete')+'</div><h1 class="heading">Bien joué.</h1><div class="panel">'+(level?'<p class="muted">This is a short informal check of comprehension, not an official CEFR assessment. It does not measure speaking ability.</p><h2>Suggested path: '+esc(courses.find(c=>c.id===rec)?.name||'Survival French')+'</h2><p>You can start anywhere, including a different course.</p>':'<div class="recapresult">'+xpScore+'<span> / '+n+'</span></div><p>Questions answered correctly on this attempt.</p><p class="muted">There’s no minimum score and no penalty. Revisit this practice whenever you like.</p>')+'</div><div class="actionrow"><button class="secondary" onclick="startXp()">Try again</button>'+(xp.kind==='practice'?'<button class="secondary" onclick="newLabSession()">New questions</button>':'')+'<button class="primary" onclick="'+(level?(welcomeFlow?'showWelcome()':'openCourse(\''+rec+'\')'):'xpExit()')+'">'+(level?(welcomeFlow?'Continue setup':'Explore suggested path'):'Back to practice')+'</button></div></div>'}
let ordered=q.type==='order',selectedOrder=xpOrder.map(i=>q.tokens?.[i]);let opts=q.options||[];return '<div class="lessonwrap"><button class="back" onclick="xpExit()">‹ '+(level?(welcomeFlow?'Back to welcome':'Back home'):'Exit practice')+'</button><div class="lessonhead"><div class="bar"><i style="width:'+((xpStep+(xpChecked?1:0))/n*100)+'%"></i></div><span>Step '+(xpStep+1)+' of '+n+'</span></div><div class="eyebrow">'+esc(imm?q.place:xp.title)+'</div><h1 class="heading" style="font-size:32px">'+mixedText(imm?q.goal:q.q)+'</h1>'+(xp.kind==='practice'&&q.difficulty?'<span class="pill" style="margin-bottom:14px">Estimated level · '+esc(q.difficulty)+'</span>':'')+(level&&xpStep===0?'<p class="muted">No timer or pass mark. We’ll suggest a course based on these 12 questions.</p>':'')+(imm?'<div class="dialogue"><div class="speaker">'+esc(q.speaker)+'</div><p lang="fr">'+frText(q.line)+'</p><p class="muted">'+esc(q.translation)+'</p>'+audioButtons(q.line,xp.id,q.speaker)+'</div>':'')+(q.audio?'<div class="panel">'+audioButtons(q.audio,xp.id)+'<button class="quiet" onclick="xpTranscript=!xpTranscript;render()">'+(xpTranscript?'Hide transcript':'Show transcript')+'</button>'+(xpTranscript?'<p lang="fr">'+frText(q.audio)+'</p>':'')+'<p class="notice">HD recording when available; otherwise your device voice.</p></div>':'')+(ordered?'<div class="panel"><div class="eyebrow">Your sentence</div><div class="sentence-build">'+(xpOrder.length?xpOrder.map((i,j)=>'<button class="wordchip" '+(xpChecked?'disabled':'onclick="removeXpWord('+j+')"')+'>'+frText(q.tokens[i])+'</button>').join(''):'<span class="muted">Tap the words below</span>')+'</div><div class="wordbank">'+q.tokens.map((t,i)=>'<button class="wordchip" '+(xpChecked||xpOrder.includes(i)?'disabled':'onclick="addXpWord('+i+')"')+'>'+frText(t)+'</button>').join('')+'</div><button class="quiet" '+(xpChecked?'disabled':'onclick="xpOrder=[];render()"')+'>Clear sentence</button></div>':opts.map((o,i)=>'<button class="option '+(xpChecked&&i===q.answer?'right':xpChecked&&xpChoice===i?'wrong':xpChoice===i?'chosen':'')+'" '+(xpChecked?'disabled':'onclick="chooseXp('+i+')"')+'>'+optionText(o,q)+'</button>').join(''))+(xpChecked?'<div class="feedback '+(xpCorrect(q)?'':'bad')+'"><strong>'+(xpCorrect(q)?'Exactly!':'Not quite — good practice.')+'</strong><p>'+(ordered?frText(q.model):explanationText(q.why||'A useful pattern to remember.',[q.q,q.audio,q.line,...(q.options||[])]))+'</p>'+(ordered?'<p>'+explanationText(q.why,[q.q,q.model,...(q.tokens||[]),...(q.options||[])])+'</p>':'')+(xp.kind==='practice'&&!xpCorrect(q)&&q.difficulty?'<p class="notice">If '+esc(q.difficulty)+' is above your current level, it’s okay to find this difficult.</p>':'')+'</div>'+(imm?'<div class="dialogue immersion-reply"><div class="speaker">'+(xpCorrect(q)?'Your reply — listen & repeat':'Suggested reply — listen & repeat')+'</div><p lang="fr">'+frText(q.options[q.answer])+'</p>'+audioButtons(q.options[q.answer],xp.id)+'</div><div class="dialogue"><div class="speaker">'+esc(q.speaker)+'</div><p lang="fr">'+frText(q.reply)+'</p><p class="muted">'+esc(q.replyEn)+'</p>'+audioButtons(q.reply,xp.id,q.speaker)+'</div>':''):'')+'<div class="actionrow">'+(xpChecked?'<button class="primary" onclick="nextXp()">'+(xpStep+1===n?'See results':'Continue')+'</button>':'<button class="primary" '+((ordered?xpOrder.length!==q.tokens.length:xpChoice<0)?'disabled':'')+' onclick="checkXp()">Check answer</button>')+'</div></div>'}
function chooseXp(i){const q=xp?.items[xpStep];if(!xpChecked&&Number.isInteger(i)&&i>=0&&i<(q?.options?.length||0)){xpChoice=i;render();if(xp.kind==='practice'&&xp.id==='natural'&&st.voice)speak(q.options[i],1,xp.id)}}
function addXpWord(i){const q=xp?.items[xpStep];if(!xpChecked&&q?.type==='order'&&Number.isInteger(i)&&i>=0&&i<q.tokens.length&&!xpOrder.includes(i)){xpOrder.push(i);render();if(st.voice)speak(q.tokens[i],1,xp.id)}}
function removeXpWord(i){if(!xpChecked){xpOrder.splice(i,1);render()}}
function xpCorrect(q){return q.type==='order'?JSON.stringify(xpOrder.map(i=>q.tokens[i]))===JSON.stringify(q.correct):xpChoice===q.answer}
function checkXp(){if(xpChecked)return;let q=xp.items[xpStep];if(q.type==='order'?xpOrder.length!==q.tokens.length:xpChoice<0)return;xpChecked=true;if(xpCorrect(q))xpScore++;render()}
function nextXp(){stopAudio();if(!xpChecked)return;xpStep++;xpChecked=false;xpChoice=-1;xpOrder=[];xpTranscript=false;if(xpStep>=xp.items.length){if(xp.kind==='level'){let course=xpScore<=5?'survival':xpScore<=9?'everyday':'real';st.levelResult={score:xpScore,course}}else if(xp.kind==='immersion'&&!st.immersionDone.includes(xp.id))st.immersionDone.push(xp.id);else if(xp.kind==='practice'&&!st.labDone.includes(xp.id))st.labDone.push(xp.id);save()}render();window.scrollTo(0,0)}

// Branching immersion uses its own state so practice lab and level check keep their existing behaviour.
function startBranchImmersion(){
  xp.branch={node:'start',choice:-1,checked:false,history:[],complete:false};
  page='exercise';render();window.scrollTo(0,0);
}
function chooseBranch(i){
  const b=xp?.branch,n=xp?.story?.nodes[b?.node];
  if(!n||b.checked||!Number.isInteger(i)||i<0||i>=n.choices.length)return;
  b.choice=i;render();
}
function checkBranch(){
  const b=xp?.branch,n=xp?.story?.nodes[b?.node];
  if(!n||b.checked||b.choice<0||!n.choices[b.choice])return;
  b.checked=true;render();
}
function retryBranch(){
  const b=xp?.branch,n=xp?.story?.nodes[b?.node];
  if(!n||!b.checked||n.choices[b.choice]?.next!==null)return;
  b.choice=-1;b.checked=false;render();
}
function nextBranch(){stopAudio();
  const b=xp?.branch,n=xp?.story?.nodes[b?.node],c=n?.choices[b?.choice];
  if(!b?.checked||!c?.next)return;
  b.history.push({speaker:n.speaker,line:n.line,translation:n.translation,reply:c.fr,replyEn:c.en});
  if(c.next==='done'){
    b.complete=true;
    if(!st.immersionDone.includes(xp.id)){st.immersionDone.push(xp.id);save()}
  }else if(xp.story.nodes[c.next]){
    b.node=c.next;b.choice=-1;b.checked=false;
  }
  render();window.scrollTo(0,0);
}
function branchImmersionView(){
  const s=xp.story,b=xp.branch,english=st.showTranslations!==false;
  if(b.complete){const ending=immersionEndings[s.id];return '<div class="lessonwrap"><div class="eyebrow">Story complete</div><h1 class="heading">Bien joué.</h1><p class="sub">'+esc(s.title)+'</p><div class="panel"><h2>Conversation complete</h2><p>You navigated the situation in French. Try a different reply next time to explore another way the conversation can unfold.</p>'+ (ending?'<div class="dialogue"><div class="speaker">'+esc(ending[0])+'</div><p lang="fr">'+frText(ending[1])+'</p>'+(english?'<p class="muted">'+esc(ending[2])+'</p>':'')+audioButtons(ending[1],s.id,ending[0])+'</div>':'') +'<div class="actionrow"><button class="secondary" onclick="toggleTranslations()">'+(english?'Hide English':'Show English')+'</button></div><details><summary>Review your conversation</summary>'+b.history.map(h=>'<div class="dialogue"><div class="speaker">'+esc(h.speaker)+'</div><p lang="fr">'+frText(h.line)+'</p>'+(english?'<p class="muted">'+esc(h.translation)+'</p>':'')+audioButtons(h.line,s.id,h.speaker)+'</div><div class="dialogue"><div class="speaker">Your reply</div><p lang="fr">'+frText(h.reply)+'</p>'+(english?'<p class="muted">'+esc(h.replyEn)+'</p>':'')+audioButtons(h.reply,s.id,"You")+'</div>').join('')+'</details></div><div class="actionrow"><button class="secondary" onclick="startXp()">Try another route</button><button class="primary" onclick="xpExit()">Back to immersion</button></div></div>';}
  const n=s.nodes[b.node],c=n.choices[b.choice],valid=!!c?.next;
  return '<div class="lessonwrap"><button class="back" onclick="xpExit()">‹ Immersion</button><div class="eyebrow">'+esc(s.place)+' · '+esc(s.level)+'</div><h1 class="heading">'+esc(s.title)+'</h1><p class="sub">'+mixedText(n.goal)+'</p><div class="dialogue bilingual-dialogue"><div class="dialogue-top"><span>'+esc(n.speaker)+'</span><button class="translation-toggle" aria-pressed="'+english+'" onclick="toggleTranslations()">'+(english?'Hide English':'Show English')+'</button></div><p lang="fr">'+frText(n.line)+'</p>'+(english?'<p class="muted">'+esc(n.translation)+'</p>':'')+audioButtons(n.line,s.id,n.speaker)+'</div><div class="sectionhead"><h2>What would you say?</h2></div>'+n.choices.map((o,i)=>'<button class="option '+(b.choice===i?(b.checked?(valid?'right':'wrong'):'chosen'):'')+'" '+(b.checked?'disabled':'onclick="chooseBranch('+i+')"')+'>'+frText(o.fr)+'</button>').join('')+
  (b.checked?'<div class="feedback '+(valid?'':'bad')+'"><strong>'+(valid?'That works!':'Try another reply.')+'</strong><p>'+explanationText(c.note,[n.line,...n.choices.map(o=>o.fr)])+'</p></div><div class="dialogue"><div class="speaker">'+(valid?'Your reply — listen &amp; repeat':'Your selected reply')+'</div><p lang="fr">'+frText(c.fr)+'</p>' +(english?'<p class="muted">'+esc(c.en)+'</p>':'')+(valid?audioButtons(c.fr,s.id,"You"):'')+'</div>':'')+'<div class="actionrow">'+(b.checked?(valid?'<button class="primary" onclick="nextBranch()">'+(c.next==='done'?'Finish conversation':'Continue')+'</button>':'<button class="primary" onclick="retryBranch()">Try again</button>'):'<button class="primary" '+(b.choice<0?'disabled':'')+' onclick="checkBranch()">Check reply</button>')+'</div></div>';
}
