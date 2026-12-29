// Ситуации. Формат: @правило верный неверный неверный неверный | сцена | место, затем en, ru, fr, de, pt, lb
window.SITS_SRC = window.SITS_SRC || [];
window.SITS_SRC.push(String.raw`
@right yield gofirst speedup whoever | x car:R | Limpertsberg
A junction without signs or lights. A car is coming from the right.
Перекрёсток без знаков и светофора. Справа подъезжает машина.
Carrefour sans panneau ni feu. Une voiture arrive de droite.
Kreuzung ohne Schilder und Ampel. Von rechts kommt ein Auto.
Cruzamento sem sinais nem semáforo. Vem um carro da direita.
Eng Kräizung ouni Schëlder an ouni Luucht. Vu riets kënnt en Auto.
@right yield bikeslater horn speedup | x bike:R | Belair
A 30 zone, no priority signs. A cyclist is approaching from the right.
Зона 30, знаков приоритета нет. Справа едет велосипедист.
Zone 30, sans panneau de priorité. Un cycliste arrive de droite.
Tempo-30-Zone ohne Vorfahrtsschilder. Von rechts kommt eine Radfahrerin.
Zona 30 sem sinais de prioridade. Vem um ciclista da direita.
Eng 30er Zon ouni Virfaartsschëlder. Vu riets kënnt e Vëlosfuerer.
@right yieldR yieldL yieldboth gofirst | x car:R car:L | Esch-sur-Alzette
No signs. One car comes from the right, another from the left. You want to go straight on.
Знаков нет. Одна машина едет справа, другая слева. Вам прямо.
Aucun panneau. Une voiture vient de droite, une autre de gauche. Vous allez tout droit.
Keine Schilder. Ein Auto kommt von rechts, eines von links. Sie wollen geradeaus.
Sem sinais. Vem um carro da direita e outro da esquerda. Quer seguir em frente.
Keng Schëlder. Een Auto kënnt vu riets, een aneren vu lénks. Dir wëllt riichtaus.
@right yield wide horn speedup | xs car:R | Bonnevoie
You are on a wide street. A van comes out of a narrow side street on the right. There are no signs.
Вы на широкой улице. Справа из узкого переулка выезжает фургон. Знаков нет.
Vous êtes sur une rue large. Une camionnette sort d'une ruelle à droite. Il n'y a aucun panneau.
Sie fahren auf einer breiten Straße. Rechts kommt ein Lieferwagen aus einer schmalen Seitenstraße. Keine Schilder.
Está numa rua larga. Uma carrinha sai de uma ruela à direita. Não há sinais.
Dir sidd op enger breeder Strooss. Vu riets kënnt eng Camionnette aus enger schmueler Niewestrooss. Et gëtt keng Schëlder.
@right gocare busfirst stopmid reverse | x bus:L do=go | Differdange
No signs and no lights. A bus comes from the left, the right side is empty.
Нет ни знаков, ни светофора. Слева едет автобус, справа пусто.
Ni panneau ni feu. Un bus arrive de gauche, la droite est libre.
Keine Schilder, keine Ampel. Von links kommt ein Bus, rechts ist frei.
Sem sinais nem semáforo. Vem um autocarro da esquerda, à direita está livre.
Keng Schëlder a keng Luucht. Vu lénks kënnt e Bus, riets ass fräi.
@right yield gofirst goempty flash | x car:R w=night | Dudelange
It is one in the morning and the streets are empty. At an unmarked junction you see headlights on the right.
Час ночи, улицы пустые. На перекрёстке без знаков справа видны фары.
Il est une heure du matin, les rues sont vides. À un carrefour sans panneau, des phares apparaissent à droite.
Ein Uhr nachts, leere Straßen. An einer Kreuzung ohne Schilder sehen Sie rechts Scheinwerfer.
É uma da manhã, ruas vazias. Num cruzamento sem sinais vê faróis à direita.
Et ass eng Auer moies, d'Stroosse sinn eidel. Op enger Kräizung ouni Schëlder gesitt Dir riets Luuchten.
@right yield gofirst whoever horn | x moto:R w=rain | Pétange
It is raining. A motorcyclist comes from the right at a junction with no signs.
Идёт дождь. На перекрёстке без знаков справа едет мотоциклист.
Il pleut. Un motard arrive de droite à un carrefour sans panneau.
Es regnet. An einer Kreuzung ohne Schilder kommt von rechts ein Motorrad.
Está a chover. Num cruzamento sem sinais vem um motociclista da direita.
Et reent. Op enger Kräizung ouni Schëlder kënnt vu riets e Motorrad.
@giveway yield gofirst onlyright speedup | x s=B1 car:L | Mersch
You have this sign in front of you. A car is coming from the left on the other road.
Перед вами этот знак. По другой дороге слева едет машина.
Vous avez ce panneau devant vous. Une voiture arrive de gauche sur l'autre route.
Vor Ihnen steht dieses Schild. Auf der anderen Straße kommt ein Auto von links.
Tem este sinal à frente. Na outra via vem um carro da esquerda.
Virun Iech steet dëst Schëld. Op der anerer Strooss kënnt en Auto vu lénks.
@giveway goslowclear fullstop waitcar getout | x s=B1 do=go | Bertrange
You have this sign. You can see far in both directions and nobody is coming. What does the rule ask of you?
Перед вами этот знак. Видно далеко в обе стороны, никого нет. Что от вас требуется?
Vous avez ce panneau. La vue est dégagée des deux côtés et personne n'arrive. Que demande la règle ?
Vor Ihnen steht dieses Schild. Sie sehen weit in beide Richtungen, niemand kommt. Was verlangt die Regel?
Tem este sinal. Vê bem para os dois lados e não vem ninguém. O que pede a regra?
Virun Iech steet dëst Schëld. Dir gesitt wäit op béid Säiten a keen kënnt. Wat verlaangt d'Reegel?
@giveway yield bikeslater speedup onlyright | x s=B1 bike:L | Strassen
You want to turn right at this sign. A cyclist is coming from the left.
У этого знака вы хотите повернуть направо. Слева едет велосипедист.
Vous voulez tourner à droite à ce panneau. Un cycliste arrive de gauche.
Sie wollen an diesem Schild rechts abbiegen. Von links kommt ein Radfahrer.
Quer virar à direita neste sinal. Vem um ciclista da esquerda.
Dir wëllt bei dësem Schëld no riets fueren. Vu lénks kënnt e Vëlosfuerer.
@giveway yieldboth yieldR gofirst flash | xc s=B1 car:R truck:L t=R | Redange
A country road meets a busier one. A lorry comes from the left, a car from the right.
Просёлочная дорога выходит на более оживлённую. Слева едет грузовик, справа легковая.
Une petite route débouche sur un axe plus fréquenté. Un camion vient de gauche, une voiture de droite.
Eine Landstraße mündet in eine stärker befahrene. Von links kommt ein Lkw, von rechts ein Auto.
Uma estrada pequena chega a outra mais movimentada. Vem um camião da esquerda e um carro da direita.
Eng Landstrooss kënnt op eng méi befuere Strooss. Vu lénks kënnt e Camion, vu riets en Auto.
@stopsign fullstop rollslow goempty horn | x s=B2 | Mamer
A STOP sign. The crossing road is completely empty.
Знак STOP. Поперечная дорога совершенно пустая.
Un panneau STOP. La route transversale est complètement vide.
Ein STOP-Schild. Die Querstraße ist völlig leer.
Um sinal STOP. A via transversal está completamente vazia.
E STOP-Schëld. D'Querstrooss ass ganz eidel.
@stopsign stopagain follow rollslow horn | x s=B2 car:A | Hesperange
The car in front of you stopped at the STOP line and has just driven off. Now you are first.
Машина впереди остановилась у линии STOP и только что уехала. Теперь первый вы.
La voiture devant vous s'est arrêtée au STOP et vient de repartir. C'est à vous.
Das Auto vor Ihnen hat am STOP gehalten und ist gerade losgefahren. Jetzt sind Sie dran.
O carro à sua frente parou no STOP e acabou de arrancar. Agora é a sua vez.
Den Auto virun Iech huet um STOP gehalen an ass grad fortgefuer. Elo sidd Dir un der Rei.
@stopsign yieldboth yieldR gofirst speedup | x s=B2 car:R car:L | Ettelbruck
You are standing at a STOP sign. Cars are coming from both sides.
Вы стоите у знака STOP. Машины едут с обеих сторон.
Vous êtes arrêté au STOP. Des voitures arrivent des deux côtés.
Sie stehen am STOP-Schild. Von beiden Seiten kommen Autos.
Está parado no STOP. Vêm carros dos dois lados.
Dir stitt um STOP. Vu béide Säite kommen Autoen.
@stopsign fullstop rollslow follow speedup | xc s=B2 w=fog | Clervaux
Fog, a STOP sign and a hedge that blocks your view. You hear nothing.
Туман, знак STOP и живая изгородь, которая закрывает обзор. Ничего не слышно.
Brouillard, un STOP et une haie qui cache la vue. Vous n'entendez rien.
Nebel, ein STOP-Schild und eine Hecke, die die Sicht nimmt. Sie hören nichts.
Nevoeiro, um STOP e uma sebe que tapa a vista. Não ouve nada.
Niwwel, e STOP an eng Heck, déi d'Siicht hëlt. Dir héiert näischt.
@prioroad goprio yield stopmid reverse | x s=B3 car:R do=go | Diekirch
You pass this sign. At the junction a car waits on the right.
Вы проезжаете этот знак. На перекрёстке справа ждёт машина.
Vous passez ce panneau. Au carrefour, une voiture attend à droite.
Sie fahren an diesem Schild vorbei. An der Kreuzung wartet rechts ein Auto.
Passa por este sinal. No cruzamento, um carro espera à direita.
Dir fuert laanscht dëst Schëld. Op der Kräizung waart riets en Auto.
@prioroad yield gofirst wide speedup | xc s=B4 car:R | Echternach
This sign says your priority road has ended. At the next junction there are no signs and a car comes from the right.
Этот знак говорит, что главная дорога кончилась. На следующем перекрёстке знаков нет, справа машина.
Ce panneau annonce la fin de la route à priorité. Au carrefour suivant, aucun panneau et une voiture à droite.
Dieses Schild beendet die Vorfahrtsstraße. An der nächsten Kreuzung stehen keine Schilder, von rechts kommt ein Auto.
Este sinal indica o fim da via com prioridade. No cruzamento seguinte não há sinais e vem um carro da direita.
Dëst Schëld seet, datt d'Virfaartsstrooss eriwwer ass. Op der nächster Kräizung sti keng Schëlder a vu riets kënnt en Auto.
@exits yield onlyright gofirst flash | out car:L t=R | Kirchberg
You are leaving an underground car park. A car is driving along the street from the left.
Вы выезжаете из подземной парковки. По улице слева едет машина.
Vous sortez d'un parking souterrain. Une voiture arrive de gauche dans la rue.
Sie verlassen eine Tiefgarage. Auf der Straße kommt ein Auto von links.
Está a sair de um parque subterrâneo. Vem um carro da esquerda na rua.
Dir fuert aus engem ënnerierdesche Parking eraus. Op der Strooss kënnt en Auto vu lénks.
@exits stopped horn drivearound notyet | out ped:P t=R | Howald
You are leaving a petrol station across the pavement. A woman with a pushchair is walking there.
Вы выезжаете с заправки через тротуар. По нему идёт женщина с коляской.
Vous quittez une station-service en traversant le trottoir. Une femme avec une poussette y marche.
Sie verlassen eine Tankstelle über den Gehweg. Dort geht eine Frau mit Kinderwagen.
Sai de uma bomba de gasolina atravessando o passeio. Uma mulher com um carrinho de bebé vai a passar.
Dir fuert aus enger Tankstell iwwer den Trottoir. Do geet eng Fra mat enger Poussette.
@exits goprio stopyield stopmid reverse | xc tractor:R do=go | Wiltz
You are on a country road. On the right a tractor wants to come out of a dirt track. There are no signs.
Вы едете по загородной дороге. Справа с грунтовки хочет выехать трактор. Знаков нет.
Vous roulez sur une route de campagne. À droite, un tracteur veut sortir d'un chemin de terre. Pas de panneau.
Sie fahren auf einer Landstraße. Rechts will ein Traktor aus einem Feldweg heraus. Keine Schilder.
Circula numa estrada rural. À direita, um trator quer sair de um caminho de terra. Não há sinais.
Dir fuert op enger Landstrooss. Riets wëll en Trakter aus engem Feldwee eraus. Keng Schëlder.
@exits goprio stopyield reverse stopmid | xs van:R do=go | Bereldange
On your right a van is leaving the car park of a supermarket. Who goes first?
Справа с парковки супермаркета выезжает фургон. Как вы поступите?
À droite, une camionnette sort du parking d'un supermarché. Que faites-vous ?
Rechts verlässt ein Lieferwagen den Parkplatz eines Supermarkts. Was tun Sie?
À direita, uma carrinha sai do parque de um supermercado. O que faz?
Riets kënnt eng Camionnette vum Parking vun engem Supermarché. Wat maacht Dir?
@leftturn yield gofirst speedup flash | x car:F t=L | Gasperich
You want to turn left. A car is coming towards you and going straight on.
Вы хотите повернуть налево. Навстречу прямо едет машина.
Vous voulez tourner à gauche. Une voiture arrive en face et continue tout droit.
Sie wollen links abbiegen. Ein Auto kommt Ihnen geradeaus entgegen.
Quer virar à esquerda. Um carro vem de frente e segue em frente.
Dir wëllt lénks ofbéien. En Auto kënnt Iech entgéint a fiert riichtaus.
@leftturn yield bikeslater speedup horn | x bike:F t=L | Merl
You are turning left. A cyclist is riding towards you, straight on.
Вы поворачиваете налево. Навстречу прямо едет велосипедист.
Vous tournez à gauche. Un cycliste arrive en face, tout droit.
Sie biegen links ab. Eine Radfahrerin kommt geradeaus entgegen.
Vai virar à esquerda. Um ciclista vem de frente e segue em frente.
Dir béit lénks of. E Vëlosfuerer kënnt riichtaus entgéint.
@leftturn yield gofirst whoever horn | x car:F>R t=L | Cents
You want to turn left. The oncoming car signals and turns into the same street, to its right.
Вы хотите налево. Встречная с поворотником сворачивает в ту же улицу, для неё это направо.
Vous voulez tourner à gauche. La voiture d'en face met son clignotant et prend la même rue, à sa droite.
Sie wollen links abbiegen. Das entgegenkommende Auto blinkt und biegt rechts in dieselbe Straße ab.
Quer virar à esquerda. O carro de frente sinaliza e vira para a mesma rua, à direita dele.
Dir wëllt lénks ofbéien. Den Auto vu vir blénkt a béit riets an déiselwecht Strooss of.
@leftturn yield greenall speedup flash | x lt=g truck:F t=L | Gare
Your light is green and you are turning left. A lorry comes towards you, also on green.
Вам горит зелёный, вы поворачиваете налево. Навстречу грузовик, у него тоже зелёный.
Votre feu est vert et vous tournez à gauche. Un camion arrive en face, lui aussi au vert.
Ihre Ampel ist grün, Sie biegen links ab. Ein Lkw kommt entgegen, ebenfalls bei Grün.
Tem verde e vai virar à esquerda. Um camião vem de frente, também com verde.
Är Luucht ass gréng an Dir béit lénks of. E Camion kënnt entgéint, och bei Gréng.
@bothleft frontpass backpass stopmid horn | x lt=g car:F>L t=L do=go | Hollerich
You are turning left. The oncoming car is turning left as well. How do you pass each other?
Вы поворачиваете налево, встречная машина тоже налево. Как разъехаться?
Vous tournez à gauche et la voiture d'en face aussi. Comment vous croiser ?
Sie biegen links ab, das entgegenkommende Auto auch. Wie fahren Sie aneinander vorbei?
Vai virar à esquerda e o carro de frente também. Como se cruzam?
Dir béit lénks of, den Auto vu vir och. Wéi fuert Dir laanschteneen?
@lightred waitgreen goempty rollslow rightfree | x lt=r w=night | Strassen
Red light in the middle of the night. There is nobody in any direction.
Красный посреди ночи. Ни с одной стороны никого.
Feu rouge en pleine nuit. Personne, dans aucune direction.
Rote Ampel mitten in der Nacht. Weit und breit niemand.
Semáforo vermelho a meio da noite. Não há ninguém em lado nenhum.
Rout Luucht matten an der Nuecht. Wäit a breet keen.
@lightred waitgreen rightfree speedup follow | x lt=r t=R | Bonnevoie
The light is red and you want to turn right. There is no arrow next to the light.
Горит красный, вам направо. Стрелки рядом со светофором нет.
Le feu est rouge et vous voulez tourner à droite. Il n'y a pas de flèche.
Die Ampel ist rot, Sie wollen rechts abbiegen. Es gibt keinen Pfeil.
O semáforo está vermelho e quer virar à direita. Não há seta.
D'Luucht ass rout an Dir wëllt no riets. Et gëtt kee Feil.
@orange stopline speedup orangeok horn | x lt=o | Belval
The light turns orange. You are still far enough away to brake gently.
Загорается жёлтый. Вы ещё достаточно далеко, чтобы спокойно затормозить.
Le feu passe à l'orange. Vous êtes assez loin pour freiner en douceur.
Die Ampel wird gelb. Sie sind noch weit genug weg, um sanft zu bremsen.
O semáforo passa a laranja. Ainda está longe o suficiente para travar com calma.
D'Luucht gëtt orange. Dir sidd nach wäit genuch ewech, fir roueg ze bremsen.
@orange cleargo brakehard stopmid reverse | x lt=o bus:B do=go w=rain | Hamilius
Wet road, a bus close behind you. The light turns orange just as you reach the line and you can no longer stop safely.
Мокрая дорога, сзади близко автобус. Жёлтый загорается, когда вы уже у линии и безопасно остановиться нельзя.
Route mouillée, un bus juste derrière. Le feu passe à l'orange quand vous êtes à la ligne : impossible de s'arrêter sans danger.
Nasse Straße, dicht hinter Ihnen ein Bus. Die Ampel wird gelb, als Sie schon an der Linie sind. Sicher anhalten geht nicht mehr.
Estrada molhada, um autocarro logo atrás. Fica laranja quando já está na linha e não consegue parar em segurança.
Naass Strooss, e Bus no hannert Iech. D'Luucht gëtt orange, wann Dir schonn op der Linn sidd. Sécher stoppe geet net méi.
@flashorange yield gofirst waitgreen speedup | x lt=f car:R w=night | Esch-sur-Alzette
At night the traffic light only flashes orange. There are no priority signs. A car comes from the right.
Ночью светофор просто мигает жёлтым. Знаков приоритета нет. Справа едет машина.
La nuit, le feu clignote à l'orange. Aucun panneau de priorité. Une voiture arrive de droite.
Nachts blinkt die Ampel nur gelb. Es gibt keine Vorfahrtsschilder. Von rechts kommt ein Auto.
À noite o semáforo só pisca laranja. Não há sinais de prioridade. Vem um carro da direita.
Nuets blénkt d'Luucht nëmmen orange. Et gëtt keng Virfaartsschëlder. Vu riets kënnt en Auto.
@flashorange yield gofirst whoever stopmid | x lt=off van:R | Schifflange
A power cut: the traffic lights are dark. You see no signs, and a van is approaching from the right.
Отключили электричество, светофор не горит. Знаков не видно, справа едет фургон.
Panne de courant : les feux sont éteints. Aucun panneau, et une camionnette arrive de droite.
Stromausfall: Die Ampel ist dunkel. Sie sehen keine Schilder, von rechts kommt ein Lieferwagen.
Falha de energia: os semáforos estão apagados. Não vê sinais e vem uma carrinha da direita.
Stroumpann: d'Luuchte sinn aus. Dir gesitt keng Schëlder a vu riets kënnt eng Camionnette.
@flashorange goprio yield waitgreen stopmid | x lt=f s=B3 car:R do=go | Bettembourg
The light flashes orange, and next to it you see this sign. A car is waiting on the right.
Светофор мигает жёлтым, рядом с ним этот знак. Справа ждёт машина.
Le feu clignote à l'orange et vous voyez ce panneau à côté. Une voiture attend à droite.
Die Ampel blinkt gelb, daneben steht dieses Schild. Rechts wartet ein Auto.
O semáforo pisca laranja e ao lado está este sinal. Um carro espera à direita.
D'Luucht blénkt orange an dernieft steet dëst Schëld. Riets waart en Auto.
@arrows arrowgo arrowany waitgreen stopmid | x lt=rga t=R ped:pr | Kirchberg
The light is red, but a green arrow to the right is lit. You want to turn right.
Горит красный, но направо светится зелёная стрелка. Вам направо.
Le feu est rouge, mais une flèche verte vers la droite est allumée. Vous tournez à droite.
Die Ampel ist rot, aber ein grüner Pfeil nach rechts leuchtet. Sie wollen rechts abbiegen.
O semáforo está vermelho, mas há uma seta verde para a direita. Quer virar à direita.
D'Luucht ass rout, mee e grénge Feil no riets liicht. Dir wëllt no riets.
@arrows waitarrow greenall rightfree horn | x lt=gra t=R | Cloche d'Or
The light is green, but a red arrow to the right is lit beside it. You want to turn right.
Горит зелёный, но рядом красная стрелка направо. Вам направо.
Le feu est vert, mais une flèche rouge vers la droite est allumée. Vous voulez tourner à droite.
Die Ampel ist grün, daneben leuchtet ein roter Pfeil nach rechts. Sie wollen rechts abbiegen.
O semáforo está verde, mas ao lado há uma seta vermelha para a direita. Quer virar à direita.
D'Luucht ass gréng, mee dernieft liicht e roude Feil no riets. Dir wëllt no riets.
@clearjunction clearsafe waitnext reverse brakehard | x lt=g car:F t=L | Hollerich
You drove in on green to turn left and waited for oncoming cars. Your light has turned red, and they have stopped.
Вы въехали на зелёный, чтобы повернуть налево, и пропускали встречных. Вам уже красный, встречные остановились.
Entré au vert pour tourner à gauche, vous avez attendu. Votre feu est passé au rouge et ceux d'en face se sont arrêtés.
Sie sind bei Grün eingefahren, um links abzubiegen, und haben gewartet. Jetzt ist Rot, und der Gegenverkehr steht.
Entrou com verde para virar à esquerda e esperou. O seu semáforo já está vermelho e os de frente pararam.
Dir sidd bei Gréng eragefuer, fir lénks ofzebéien, an hutt gewaart. Elo ass et rout, an de Géigeverkéier steet.
@officer obeyofficer followlight rollslow horn | x lt=g police:C | Place de l'Étoile
Your light is green, but a police officer raises a hand to stop you.
Вам горит зелёный, но полицейский поднял руку и останавливает вас.
Votre feu est vert, mais un policier lève la main pour vous arrêter.
Ihre Ampel ist grün, aber ein Polizist hebt die Hand und hält Sie an.
Tem verde, mas um polícia levanta a mão para o mandar parar.
Är Luucht ass gréng, mee e Polizist hieft d'Hand a stoppt Iech.
@officer obeyofficer followlight askofficer waitgreen | x lt=r police:C do=go | Gare
Your light is red. A police officer in the middle of the junction waves you through.
Вам красный. Полицейский посреди перекрёстка показывает: проезжайте.
Votre feu est rouge. Un policier au milieu du carrefour vous fait signe de passer.
Ihre Ampel ist rot. Ein Polizist mitten auf der Kreuzung winkt Sie durch.
Tem vermelho. Um polícia no meio do cruzamento manda-o avançar.
Är Luucht ass rout. E Polizist matten op der Kräizung wénkt Iech duerch.
@boxjunction staybefore enter horn sidewalk | x lt=g car:Q | Boulevard Royal
Green for you, but the street behind the junction is jammed. There is no room for your car there.
Вам зелёный, но за перекрёстком пробка и места для вашей машины нет.
C'est vert, mais la rue après le carrefour est bloquée. Il n'y a pas de place pour vous.
Sie haben Grün, aber hinter der Kreuzung ist Stau. Dort ist kein Platz für Ihr Auto.
Tem verde, mas a rua depois do cruzamento está cheia. Não há lugar para o seu carro.
Gréng fir Iech, mee hannert der Kräizung ass Stau. Do ass keng Plaz fir Ären Auto.
@boxjunction staybefore enter stopmid speedup | x box=1 car:Q | Howald
A box with crossed lines is painted on the junction. Traffic beyond it is standing still.
На перекрёстке нарисован прямоугольник с перекрещенными линиями. Дальше всё стоит.
Un rectangle à lignes croisées est peint sur le carrefour. Au-delà, la circulation est arrêtée.
Auf der Kreuzung ist ein Rechteck mit gekreuzten Linien markiert. Dahinter steht der Verkehr.
No cruzamento está pintado um retângulo com linhas cruzadas. Mais à frente está tudo parado.
Op der Kräizung ass e Rechteck mat gekräizte Linnen. Dohanner steet de Verkéier.
@turnped stopped horn speedup notyet | x ped:pr t=R | Differdange
You turn right. A man is about to cross the side street. There is no zebra crossing.
Вы поворачиваете направо. Мужчина собирается перейти боковую улицу, «зебры» там нет.
Vous tournez à droite. Un homme s'apprête à traverser la rue où vous entrez. Il n'y a pas de passage piétons.
Sie biegen rechts ab. Ein Mann will die Seitenstraße überqueren. Es gibt keinen Zebrastreifen.
Vira à direita. Um homem vai atravessar a rua lateral. Não há passadeira.
Dir béit riets of. E Mann wëll iwwer d'Niewestrooss goen. Et gëtt keen Zebrasträif.
@turnped yield bikeslater speedup horn | x bike:cr t=R | Belair
You want to turn right. A cyclist beside you on the right is going straight on.
Вы хотите повернуть направо. Справа рядом с вами велосипедист, ему прямо.
Vous voulez tourner à droite. À votre droite, un cycliste continue tout droit.
Sie wollen rechts abbiegen. Rechts neben Ihnen fährt ein Radfahrer geradeaus.
Quer virar à direita. À sua direita, um ciclista segue em frente.
Dir wëllt no riets. Riets nieft Iech fiert e Vëlosfuerer riichtaus.
@turnped stopped greenall horn behindped | x lt=g ped:pl t=L | Gare
You turn left on green. People are crossing the street you are turning into; they have green too.
Вы поворачиваете налево на зелёный. Улицу, куда вы сворачиваете, переходят люди, им тоже зелёный.
Vous tournez à gauche au vert. Des gens traversent la rue où vous entrez, eux aussi au vert.
Sie biegen bei Grün links ab. Menschen überqueren die Straße, in die Sie einbiegen, auch bei Grün.
Vira à esquerda com verde. Pessoas atravessam a rua onde vai entrar, também com verde.
Dir béit bei Gréng lénks of. Leit ginn iwwer d'Strooss, an déi Dir eraféiert, och bei Gréng.
@turnped stopped greenall speedup flash | x lt=g ped:pr t=R w=rain | Belval
It rains and you turn right on green. A woman with an umbrella is crossing on her green light.
Дождь, вы поворачиваете направо на зелёный. Женщина с зонтом переходит на свой зелёный.
Il pleut, vous tournez à droite au vert. Une femme avec un parapluie traverse à son feu vert.
Es regnet, Sie biegen bei Grün rechts ab. Eine Frau mit Schirm geht bei ihrem Grün hinüber.
Está a chover e vira à direita com verde. Uma mulher com guarda-chuva atravessa com o verde dela.
Et reent an Dir béit bei Gréng riets of. Eng Fra mat engem Prabbeli geet bei hirem Gréng eriwwer.
@crossing stopped notyet horn drivearound | zb ped:k | Grand-Rue
A man stands at the zebra crossing and looks at you. He is still on the pavement.
Мужчина стоит у «зебры» и смотрит на вас. Он ещё на тротуаре.
Un homme attend au passage piétons et vous regarde. Il est encore sur le trottoir.
Ein Mann steht am Zebrastreifen und schaut Sie an. Er ist noch auf dem Gehweg.
Um homem está junto à passadeira a olhar para si. Ainda está no passeio.
E Mann steet um Zebrasträif a kuckt Iech un. Hien ass nach um Trottoir.
@crossing stopped speedup keepspeed flash | zb ped:zl | Dudelange
A woman has started to cross from the left. She has not reached your half of the road yet.
Женщина начала переходить слева. До вашей половины дороги она ещё не дошла.
Une femme a commencé à traverser depuis la gauche. Elle n'est pas encore sur votre moitié de chaussée.
Eine Frau geht von links über den Zebrastreifen. Ihre Fahrbahnhälfte hat sie noch nicht erreicht.
Uma mulher começou a atravessar da esquerda. Ainda não chegou à sua metade da via.
Eng Fra huet vu lénks ugefaangen eriwwerzegoen. Op Ärer Halschent ass si nach net.
@crossing stopped bikeslater horn drivearound | zb bike:kx s=E11b | Mersch
A crossing for pedestrians and cyclists. A cyclist waits at the kerb and wants to cross.
Переход для пешеходов и велосипедистов. Велосипедист ждёт у края и хочет переехать.
Passage pour piétons et cyclistes. Un cycliste attend au bord et veut traverser.
Übergang für Fußgänger und Radfahrer. Eine Radfahrerin wartet am Rand und will hinüber.
Passagem para peões e ciclistas. Um ciclista espera na berma e quer atravessar.
En Iwwergang fir Foussgänger a Vëlosfuerer. E Vëlosfuerer waart um Bord a wëll eriwwer.
@crossing stopped rollslow notyet drivearound | zb kid:k kid:k2 s=E21 | Junglinster
A school crossing guard with children holds up a stop paddle at the zebra crossing.
У «зебры» взрослый с детьми поднимает сигнал «стоп».
Un patrouilleur scolaire avec des enfants lève son panneau d'arrêt au passage piétons.
Ein Schülerlotse mit Kindern hält am Zebrastreifen die Stoppkelle hoch.
Um patrulheiro escolar com crianças levanta a raquete de paragem na passadeira.
E Schülerlotse mat Kanner hieft um Zebrasträif d'Stopp-Kell.
@crossing stopped keepspeed horn drivearound | stt zeb=1 ped:k tram:s | Place de Paris
A tram stands at its stop. A passenger wants to cross your lane on the zebra crossing.
Трамвай стоит на остановке. Пассажир хочет перейти вашу полосу по «зебре».
Un tram est à l'arrêt. Un passager veut traverser votre voie sur le passage piétons.
Eine Tram steht an der Haltestelle. Ein Fahrgast will auf dem Zebrastreifen über Ihre Spur.
Um elétrico está parado na paragem. Um passageiro quer atravessar a sua via na passadeira.
En Tram steet um Arrêt. E Passagéier wëll um Zebrasträif iwwer Är Spuer.
@crossing stopped waitgreen notyet speedup | zb lt=f ped:k w=dusk | Rodange
The light at the crossing only flashes orange. A teenager with a backpack wants to cross.
Светофор у перехода просто мигает жёлтым. Подросток с рюкзаком хочет перейти.
Le feu du passage clignote à l'orange. Un adolescent avec un sac à dos veut traverser.
Die Ampel am Übergang blinkt nur gelb. Ein Jugendlicher mit Rucksack will hinüber.
O semáforo da passadeira só pisca laranja. Um adolescente com mochila quer atravessar.
D'Luucht um Iwwergang blénkt nëmmen orange. E Jugendleche mat Rucksak wëll eriwwer.
@crossapproach slowready keepspeed speedup horn | zb van:r | Remich
A van is parked near a zebra crossing and hides the right-hand side. You see nobody.
Рядом с «зеброй» стоит фургон и закрывает правую сторону. Людей не видно.
Une camionnette garée près d'un passage piétons cache le côté droit. Vous ne voyez personne.
Ein geparkter Lieferwagen am Zebrastreifen verdeckt die rechte Seite. Sie sehen niemanden.
Uma carrinha estacionada junto à passadeira tapa o lado direito. Não vê ninguém.
Eng geparkte Camionnette beim Zebrasträif verstoppt déi riets Säit. Dir gesitt keen.
@crossapproach slowready highbeam keepspeed hornwarn | zb w=nightrain | Grevenmacher
Night and rain. You are approaching a badly lit zebra crossing in a village.
Ночь и дождь. Вы подъезжаете к плохо освещённой «зебре» в деревне.
Nuit et pluie. Vous approchez d'un passage piétons mal éclairé dans un village.
Nacht und Regen. Sie nähern sich einem schlecht beleuchteten Zebrastreifen im Dorf.
Noite e chuva. Aproxima-se de uma passadeira mal iluminada numa aldeia.
Nuecht a Reen. Dir kommt op e schlecht beliichten Zebrasträif an engem Duerf zou.
@crossover stopbeh passit horn speedup | zb2 car:la ped:zl | Avenue J.F. Kennedy
Two lanes in your direction. The car in the left lane has stopped at the zebra crossing.
Две полосы в вашу сторону. Машина в левой полосе остановилась у «зебры».
Deux voies dans votre sens. La voiture de la voie de gauche s'est arrêtée au passage piétons.
Zwei Spuren in Ihrer Richtung. Das Auto auf der linken Spur hält am Zebrastreifen.
Duas vias no seu sentido. O carro da via da esquerda parou na passadeira.
Zwou Spueren an Ärer Richtung. Den Auto op der lénker Spuer huet um Zebrasträif gestoppt.
@crossover staybehind overtake flash passleft | zb bus:a0 | Steinfort
The bus in front of you brakes as it approaches a zebra crossing. The oncoming lane is free.
Автобус перед вами тормозит, подъезжая к «зебре». Встречная свободна.
Le bus devant vous freine à l'approche d'un passage piétons. La voie d'en face est libre.
Der Bus vor Ihnen bremst vor einem Zebrastreifen. Die Gegenspur ist frei.
O autocarro à sua frente trava ao aproximar-se da passadeira. A via contrária está livre.
De Bus virun Iech bremst virun engem Zebrasträif. Déi aner Spuer ass fräi.
@crossblock beforezebra onzebra closeup sidewalk | zb car:q1 | Gare
Slow queue. The next free space for you is exactly on the zebra crossing.
Медленная пробка. Свободное место для вас как раз на «зебре».
File au ralenti. La prochaine place libre se trouve juste sur le passage piétons.
Zäher Stau. Der nächste freie Platz für Sie ist genau auf dem Zebrastreifen.
Fila lenta. O próximo espaço livre é mesmo em cima da passadeira.
Luesen Stau. Déi nächst fräi Plaz fir Iech ass genee um Zebrasträif.
@vulnerable waitfull creep horn drivearound | zb old:z | Vianden
An elderly man with a stick is crossing very slowly. He is just leaving your lane.
Пожилой человек с палкой переходит очень медленно. Он как раз покидает вашу полосу.
Un homme âgé avec une canne traverse très lentement. Il quitte à peine votre voie.
Ein alter Mann mit Stock geht sehr langsam hinüber. Er verlässt gerade Ihre Spur.
Um idoso com bengala atravessa muito devagar. Está agora a sair da sua via.
En eelere Mann mat engem Bengel geet ganz lues eriwwer. E verléisst grad Är Spuer.
@vulnerable brakeready horn drivearound keepspeed | st ball:w | Kayl
A ball rolls out onto the street between parked cars.
Между припаркованными машинами на дорогу выкатывается мяч.
Un ballon roule sur la chaussée entre des voitures garées.
Zwischen geparkten Autos rollt ein Ball auf die Straße.
Uma bola rola para a rua entre carros estacionados.
Tëscht geparkten Autoe rullt e Ball op d'Strooss.
@vulnerable slowready keepspeed horn speedup | st kid:k kid:k2 s=A23 | Niederanven
It is just before eight. Children are walking and playing on the pavement near their school.
Скоро восемь. Дети идут и играют на тротуаре у школы.
Il est presque huit heures. Des enfants marchent et jouent sur le trottoir près de l'école.
Kurz vor acht. Kinder gehen und spielen auf dem Gehweg vor der Schule.
São quase oito horas. Crianças andam e brincam no passeio junto à escola.
Et ass kuerz virun aacht. Kanner ginn a spillen um Trottoir bei hirer Schoul.
@vulnerable stopped hornwarn keepspeed drivearound | st old:k | Ettelbruck
A blind man with a white cane stands at the kerb and wants to cross. There is no crossing nearby.
Слепой человек с белой тростью стоит у края и хочет перейти. Перехода рядом нет.
Un aveugle avec une canne blanche est au bord du trottoir et veut traverser. Aucun passage à proximité.
Ein blinder Mann mit weißem Stock steht am Bordstein und will hinüber. Es gibt keinen Übergang in der Nähe.
Um cego com bengala branca está à beira do passeio e quer atravessar. Não há passadeira por perto.
E blanne Mann mat engem wäisse Bengel steet um Bord a wëll eriwwer. Et gëtt keen Iwwergang an der Géigend.
@vulnerable slowwide closepass horn speedup | st wheel:w do=around | Larochette
A person in a wheelchair is moving along the edge of the road because the pavement is blocked.
Человек на инвалидной коляске едет по краю дороги, потому что тротуар перекрыт.
Une personne en fauteuil roulant avance au bord de la chaussée, car le trottoir est bloqué.
Eine Person im Rollstuhl fährt am Straßenrand, weil der Gehweg gesperrt ist.
Uma pessoa em cadeira de rodas segue na berma, porque o passeio está bloqueado.
Eng Persoun am Rollstull fiert um Bord vun der Strooss, well den Trottoir gespaart ass.
@vulnerable brakelet horn speedup drivearound | st ped:z | Bascharage
A man is already crossing in front of you, far from any crossing. He did not see you.
Мужчина уже переходит перед вами далеко от «зебры». Он вас не заметил.
Un homme traverse déjà devant vous, loin de tout passage. Il ne vous a pas vu.
Ein Mann überquert vor Ihnen schon die Straße, weit weg von einem Übergang. Er hat Sie nicht gesehen.
Um homem já está a atravessar à sua frente, longe de qualquer passadeira. Não o viu.
E Mann geet scho virun Iech iwwer d'Strooss, wäit ewech vun engem Iwwergang. Hien huet Iech net gesinn.
@pedzone stopped horn speedup drivearound | pz ped:z ped:zl s=E27 | Grand-Rue
You have permission to deliver in a pedestrian zone. Shoppers are walking across in front of you.
У вас есть разрешение на доставку в пешеходной зоне. Перед вами идут покупатели.
Vous êtes autorisé à livrer dans une zone piétonne. Des passants marchent devant vous.
Sie dürfen in der Fußgängerzone liefern. Vor Ihnen gehen Leute mit Einkaufstaschen.
Tem autorização para entregas numa zona pedonal. Há pessoas a passar à sua frente.
Dir hutt d'Erlaabnes, an der Foussgängerzon ze liwweren. Virun Iech gi Leit laanscht.
@pedzone =20_km/h =30_km/h =50_km/h =10_km/h | pz s=E27 ped:k do=slow | Esch-sur-Alzette
You are allowed into this zone to reach your garage. What is the maximum speed?
Вам можно въехать в эту зону к своему гаражу. Какая здесь максимальная скорость?
Vous pouvez entrer dans cette zone pour rejoindre votre garage. Quelle est la vitesse maximale ?
Sie dürfen in diese Zone, um zu Ihrer Garage zu fahren. Welche Höchstgeschwindigkeit gilt?
Pode entrar nesta zona para chegar à sua garagem. Qual é a velocidade máxima?
Dir däerft an dës Zon, fir an Är Garage ze kommen. Wat ass déi héchst Vitess?
@zone20 =20_km/h =30_km/h =50_km/h =10_km/h | zone s=E26 do=slow | Bonnevoie
You enter a zone with this sign. How fast may you drive?
Вы въезжаете в зону с этим знаком. С какой скоростью можно ехать?
Vous entrez dans une zone avec ce panneau. À quelle vitesse pouvez-vous rouler ?
Sie fahren in eine Zone mit diesem Schild. Wie schnell dürfen Sie fahren?
Entra numa zona com este sinal. A que velocidade pode circular?
Dir fuert an eng Zon mat dësem Schëld. Wéi séier däerft Dir fueren?
@zone20 slowfollow horn speedup sidewalk | zone s=E26 ped:z ped:a do=follow | Diekirch
In a shared zone two people stroll down the middle of the street, chatting.
В зоне встречи двое идут посередине улицы и болтают.
Dans une zone de rencontre, deux personnes marchent au milieu de la rue en discutant.
In einer Begegnungszone spazieren zwei Leute plaudernd mitten auf der Straße.
Numa zona de encontro, duas pessoas passeiam a conversar no meio da rua.
An enger Begéinungszon spadséieren zwee Leit matten op der Strooss a schwätzen.
@zone20 markedonly anywhere short10 onlypave | zone s=E26 car:r do=pull | Mondorf-les-Bains
You want to park in this zone. Where is it allowed?
Вы хотите припарковаться в этой зоне. Где это разрешено?
Vous voulez vous garer dans cette zone. Où est-ce permis ?
Sie wollen in dieser Zone parken. Wo ist das erlaubt?
Quer estacionar nesta zona. Onde é permitido?
Dir wëllt an dëser Zon parken. Wou ass dat erlaabt?
@zone20 slowfollow horn keepspeed drivearound | zone s=E25 kid:z ball:a | Sanem
A residential zone. Children are playing football in the street and have not noticed you.
Жилая зона. Дети играют на улице в футбол и вас не заметили.
Une zone résidentielle. Des enfants jouent au ballon dans la rue et ne vous ont pas vu.
Eine Wohnzone. Kinder spielen auf der Straße Fußball und haben Sie nicht bemerkt.
Uma zona residencial. Crianças jogam à bola na rua e não o viram.
Eng Wunnzon. Kanner spillen op der Strooss Fussball an hunn Iech net gesinn.
@bikestreet =30_km/h =50_km/h =20_km/h =70_km/h | cyc s=E18 do=slow | Walferdange
This sign marks a cycle street that cars may use. What is the maximum speed?
Этим знаком обозначена велосипедная улица, куда можно и машинам. Какая максимальная скорость?
Ce panneau indique une rue cyclable ouverte aux voitures. Quelle est la vitesse maximale ?
Dieses Schild kennzeichnet eine Fahrradstraße, die Autos benutzen dürfen. Wie schnell höchstens?
Este sinal indica uma rua ciclável aberta a carros. Qual é a velocidade máxima?
Dëst Schëld weist eng Vëlosstrooss, déi Autoe benotze kënnen. Wat ass déi héchst Vitess?
@bikestreet staybehind overtake hornaway closepass | cyc s=E18 bike:a do=follow | Luxembourg
In a cycle street a cyclist is riding slowly in front of you. The other side is free.
На велосипедной улице перед вами медленно едет велосипедист. Встречная свободна.
Dans une rue cyclable, un cycliste roule lentement devant vous. L'autre côté est libre.
In einer Fahrradstraße fährt vor Ihnen langsam eine Radfahrerin. Die andere Seite ist frei.
Numa rua ciclável, um ciclista vai devagar à sua frente. O outro lado está livre.
An enger Vëlosstrooss fiert virun Iech lues e Vëlosfuerer. Déi aner Säit ass fräi.
`);
