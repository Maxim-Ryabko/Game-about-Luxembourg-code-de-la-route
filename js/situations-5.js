// Ситуации во дворах. Формат: @правило верный неверный неверный неверный | сцена | место, затем en, ru, fr, de, pt, lb
window.SITS_SRC = window.SITS_SRC || [];
window.SITS_SRC.push(String.raw`
@vulnerable brakeready keepspeed horn drivearound | yd ball:w | Gasperich
A ball rolls out from between the parked cars in the courtyard.
Во дворе из-за припаркованных машин выкатывается мяч.
Dans la cour, un ballon roule entre les voitures garées.
Im Innenhof rollt ein Ball zwischen den geparkten Autos hervor.
No pátio, uma bola rola de entre os carros estacionados.
Am Haff rullt e Ball tëschent de geparkten Autoen eraus.
@vulnerable slowready keepspeed horn speedup | yd kid:k kid:k2 do=slow | Bonnevoie
Children are playing between the cars in the courtyard. They have not seen you.
Дети играют во дворе между машинами. Вас они не заметили.
Des enfants jouent entre les voitures dans la cour. Ils ne vous ont pas vu.
Kinder spielen im Hof zwischen den Autos. Sie haben Sie nicht gesehen.
Há crianças a brincar entre os carros no pátio. Não o viram.
Kanner spillen am Haff tëschent den Autoen. Si hunn Iech net gesinn.
@vulnerable stopped horn drivearound speedup | yd wheel:z | Cents
A neighbour in a wheelchair is crossing the courtyard in front of you.
Перед вами проезд во дворе пересекает сосед на коляске.
Un voisin en fauteuil roulant traverse la cour devant vous.
Vor Ihnen überquert ein Nachbar im Rollstuhl den Innenhof.
Um vizinho em cadeira de rodas atravessa o pátio à sua frente.
En Noper am Rollstull fiert virun Iech iwwer den Haff.
@vulnerable slowfollow horn closepass keepspeed | yd old:a do=follow | Merl
An elderly man is walking slowly down the middle of the courtyard with his back to you.
Пожилой человек медленно идёт посередине двора спиной к вам.
Un homme âgé marche lentement au milieu de la cour, dos à vous.
Ein älterer Mann geht langsam mitten durch den Hof, mit dem Rücken zu Ihnen.
Um idoso caminha devagar pelo meio do pátio, de costas para si.
En eelere Mann geet lues matten duerch den Haff, mam Réck bei Iech.
@vulnerable getout backcamera horn backblind | yd kid:kb kid:kb2 rev=1 do=stay | Beggen
You want to reverse out of your space. Small children were playing behind the car, and you can no longer see them in the mirrors.
Вы хотите выехать задом. За машиной играли маленькие дети, и в зеркалах их больше не видно.
Vous voulez sortir en marche arrière. De petits enfants jouaient derrière la voiture et vous ne les voyez plus dans les rétroviseurs.
Sie wollen rückwärts ausparken. Hinter dem Auto spielten kleine Kinder, und in den Spiegeln sind sie nicht mehr zu sehen.
Quer sair de marcha-atrás. Crianças pequenas brincavam atrás do carro e já não as vê nos espelhos.
Dir wëllt hannerzeg erausfueren. Hannert dem Auto hu kleng Kanner gespillt, an an de Spigele gesitt Dir se net méi.
@startoff stopback horn backcamera backblind | yd ped:pb rev=1 | Belair
You are reversing out of a space in the courtyard. Someone with a pram walks behind your car.
Вы задом выезжаете с места во дворе. За машиной идёт человек с коляской.
Vous sortez d'une place dans la cour en marche arrière. Quelqu'un passe derrière avec une poussette.
Sie parken im Hof rückwärts aus. Hinter Ihrem Auto geht jemand mit einem Kinderwagen vorbei.
Está a sair de marcha-atrás de um lugar no pátio. Alguém passa atrás do carro com um carrinho de bebé.
Dir fuert am Haff hannerzeg aus enger Plaz. Hannert dem Auto geet een mat enger Kutsch laanscht.
@startoff yield gofirst flash hornlong | yd car:cb rev=1 | Hollerich
You are reversing out of a space. A car is coming along the lane behind you.
Вы выезжаете с места задом. По проезду сзади приближается машина.
Vous sortez d'une place en marche arrière. Une voiture arrive dans l'allée derrière vous.
Sie parken rückwärts aus. Auf der Fahrgasse hinter Ihnen kommt ein Auto.
Está a sair de marcha-atrás. Vem um carro na via atrás de si.
Dir fuert hannerzeg aus enger Plaz. Um Wee hannert Iech kënnt en Auto.
@startoff whorev whoyou whoslow wholeft | yd car:bo do=go | Dommeldange
A car starts reversing out of its space in front of you. Who has to give way?
Впереди с места задом начинает выезжать машина. Кто должен уступить?
Devant vous, une voiture commence à sortir de sa place en marche arrière. Qui doit céder le passage ?
Vor Ihnen beginnt ein Auto rückwärts auszuparken. Wer muss warten?
À sua frente, um carro começa a sair do lugar de marcha-atrás. Quem tem de ceder a passagem?
Virun Iech fänkt en Auto un, hannerzeg aus der Plaz ze fueren. Wie muss waarden?
@startoff letfinish speedup sidewalk closeup | yd van:bo do=stay | Mühlenbach
A delivery van is reversing out of its space. The driver clearly has not seen you.
Из ряда задом выезжает фургон доставки. Водитель вас явно не видит.
Une camionnette de livraison sort de sa place en marche arrière. Le conducteur ne vous a visiblement pas vu.
Ein Lieferwagen parkt rückwärts aus. Der Fahrer hat Sie offenbar nicht gesehen.
Uma carrinha de entregas sai do lugar de marcha-atrás. O condutor claramente não o viu.
Eng Camionnette fiert hannerzeg aus der Plaz. De Chauffer huet Iech däitlech net gesinn.
@exits yieldboth onlyright gofirst whoever | out car:L car:R t=L | Weimershof
You are leaving the courtyard and turning left. Cars are coming from both sides.
Вы выезжаете со двора налево. Машины едут с обеих сторон.
Vous sortez de la cour et tournez à gauche. Des voitures arrivent des deux côtés.
Sie fahren aus dem Hof und biegen links ab. Von beiden Seiten kommen Autos.
Sai do pátio e vira à esquerda. Vêm carros dos dois lados.
Dir fuert aus dem Haff an dréint lénks of. Vu béide Säite kommen Autoen.
@exits yield bikeslater gofirst flash | out bike:L t=L | Pfaffenthal
You are driving out of the courtyard onto the street. A cyclist is coming from the left.
Вы выезжаете со двора на улицу. Слева едет велосипедист.
Vous sortez de la cour sur la rue. Un cycliste arrive de gauche.
Sie fahren aus dem Hof auf die Straße. Von links kommt eine Radfahrerin.
Sai do pátio para a rua. Vem um ciclista da esquerda.
Dir fuert aus dem Haff op d'Strooss. Vu lénks kënnt e Vëlosfuerer.
@exits stopwalk keepspeed hornlong onlyright | out kid:P t=R | Rollingergrund
You come up the ramp from the underground car park. The exit crosses the pavement.
Вы поднимаетесь по пандусу из подземного паркинга. Выезд пересекает тротуар.
Vous remontez la rampe du parking souterrain. La sortie traverse le trottoir.
Sie kommen die Rampe der Tiefgarage hoch. Die Ausfahrt quert den Gehweg.
Sobe a rampa do parque subterrâneo. A saída atravessa o passeio.
Dir kommt d'Ramp vun der Tiefgarage erop. D'Ausfaart geet iwwer den Trottoir.
@exits peek speedup hornlong notyet | out van:L t=R | Eich
A tall van next to the courtyard exit hides the street. You need to turn right.
У выезда со двора высокий фургон закрывает улицу. Вам направо.
Une grande camionnette près de la sortie de la cour cache la rue. Vous devez aller à droite.
Neben der Hofausfahrt verdeckt ein hoher Lieferwagen die Straße. Sie müssen nach rechts.
Junto à saída do pátio, uma carrinha alta tapa a rua. Tem de virar à direita.
Bei der Ausfaart vum Haff verstoppt eng héich Camionnette d'Strooss. Dir musst no riets.
@exits goprio yield whoever stopmid | xs car:R do=go | Limpertsberg
A car is leaving the courtyard of a private house on the right.
Справа со двора частного дома выезжает машина.
À droite, une voiture sort de la cour d'une maison privée.
Rechts fährt ein Auto aus dem Hof eines Privathauses.
À direita, um carro sai do pátio de uma casa particular.
Riets fiert en Auto aus dem Haff vun engem Privathaus.
@zone20 =20_km/h =30_km/h =50_km/h =40_km/h | yd s=E25 do=slow | Kiem
You drive into a courtyard with this sign. What is the top speed here?
Вы въезжаете во двор с таким знаком. Какая здесь наибольшая скорость?
Vous entrez dans une cour avec ce panneau. Quelle est la vitesse maximale ?
Sie fahren in einen Hof mit diesem Schild. Wie schnell dürfen Sie höchstens fahren?
Entra num pátio com este sinal. Qual é a velocidade máxima?
Dir fuert an en Haff mat dësem Schëld. Wéi séier däerft Dir héchstens fueren?
@zone20 nopark hazpark quickpark halfpark | yd s=E25 do=stay | Cessange
Residential zone. All the marked spaces in the courtyard are taken.
Жилая зона. Все размеченные места во дворе заняты.
Zone résidentielle. Toutes les places marquées de la cour sont prises.
Wohnzone. Alle markierten Plätze im Hof sind besetzt.
Zona residencial. Todos os lugares marcados do pátio estão ocupados.
Wunnzon. All markéiert Plazen am Haff si besat.
@parkbad noway yes2min yessomeone yeshaz | yd car:bk do=stay | Neudorf
No free spaces in the courtyard. May you block a neighbour's car for five minutes if you leave your phone number?
Мест во дворе нет. Можно ли на пять минут закрыть выезд соседской машине, оставив номер телефона?
Plus de place dans la cour. Pouvez-vous bloquer la voiture d'un voisin cinq minutes en laissant votre numéro ?
Kein Platz frei im Hof. Dürfen Sie das Auto eines Nachbarn fünf Minuten zuparken, wenn Sie Ihre Telefonnummer hinterlassen?
Não há lugares no pátio. Pode tapar o carro de um vizinho cinco minutos se deixar o seu número de telefone?
Keng Plaz méi am Haff. Däerft Dir den Auto vun engem Noper fënnef Minutten zouparken, wann Dir Är Telefonsnummer hannerloosst?
@parkbad noway yesnight yes2min yeshaz | st ped:k do=pull | Hamm
The pavement outside the building is wide. May you park with two wheels on it?
Тротуар у подъезда широкий. Можно ли встать на него двумя колёсами?
Le trottoir devant l'immeuble est large. Pouvez-vous y garer deux roues ?
Der Gehweg vor dem Haus ist breit. Dürfen Sie mit zwei Rädern darauf parken?
O passeio em frente ao prédio é largo. Pode estacionar com duas rodas em cima dele?
Den Trottoir virum Haus ass breet. Däerft Dir mat zwee Rieder drop parken?
@disabled cardyes cardowner cardshort cardplate | pk s=HC i=👵 do=stay | Kirchberg
You are driving your grandmother. Her disabled parking card is valid and lies on the dashboard. May you use this space?
Вы везёте бабушку. Её карта инвалида действует и лежит под стеклом. Можно ли встать на это место?
Vous conduisez votre grand-mère. Sa carte de stationnement pour personnes handicapées est valable et posée sur le tableau de bord. Pouvez-vous prendre cette place ?
Sie fahren Ihre Großmutter. Ihr Behindertenparkausweis ist gültig und liegt hinter der Scheibe. Dürfen Sie hier parken?
Leva a sua avó. O cartão de estacionamento dela é válido e está no tabliê. Pode usar este lugar?
Dir fuert Är Groussmamm. Hir Parkkaart fir Leit mat Behënnerung ass gëlteg a läit hannert der Fënster. Däerft Dir op dës Plaz?
@disabled cardabsent cardok yes2min yesnight | pk s=HC do=stay | Strassen
Your grandmother's disabled parking card is in your car, but she stayed at home today. May you use this space?
Карта инвалида вашей бабушки лежит в машине, но сама она сегодня дома. Можно ли встать на это место?
La carte de stationnement de votre grand-mère est dans la voiture, mais elle est restée chez elle. Pouvez-vous prendre cette place ?
Der Behindertenparkausweis Ihrer Großmutter liegt im Auto, sie selbst ist heute zu Hause. Dürfen Sie hier parken?
O cartão de estacionamento da sua avó está no carro, mas ela ficou em casa. Pode usar este lugar?
D'Parkkaart vun Ärer Groussmamm läit am Auto, mee si ass haut doheem bliwwen. Däerft Dir op dës Plaz?
@engine engineoff enginewarm enginequick enginelock | yd i=🔑 do=stay | Bridel
You get out to open the courtyard gate. The engine is running.
Вы выходите открыть ворота во двор. Мотор работает.
Vous descendez pour ouvrir le portail de la cour. Le moteur tourne.
Sie steigen aus, um das Hoftor zu öffnen. Der Motor läuft.
Sai do carro para abrir o portão do pátio. O motor está a trabalhar.
Dir klëmmt eraus, fir d'Hafpaart opzemaachen. De Motor leeft.
@engine brakegear nobrake runbrake stonewheel | pk i=⛰️ do=stay | Clausen
The courtyard slopes downhill. You have parked and want to get out. What do you do with the car?
Двор на склоне. Вы встали и хотите выйти. Что делаете с машиной?
La cour est en pente. Vous êtes garé et voulez descendre. Que faites-vous de la voiture ?
Der Hof ist abschüssig. Sie haben geparkt und wollen aussteigen. Was machen Sie mit dem Auto?
O pátio é inclinado. Estacionou e quer sair. O que faz ao carro?
Den Haff geet biergof. Dir hutt geparkt a wëllt eraus. Wat maacht Dir mam Auto?
@horn phonehim hornshort hornlong highback | yd i=⏰ do=stay | Howald
You are in the courtyard to pick up a friend. How do you let them know?
Вы заехали во двор за другом. Как дать ему знать?
Vous venez chercher un ami dans la cour. Comment le prévenir ?
Sie holen im Hof einen Freund ab. Wie geben Sie Bescheid?
Está no pátio para ir buscar um amigo. Como o avisa?
Dir sidd am Haff fir e Frënd siche ze kommen. Wéi sot Dir him Bescheed?
@horn nohorn hornshort hornlong sidewalk | yd garbage:w do=stay | Bettembourg
The bin lorry is loading and blocks the way through the courtyard.
Мусоровоз забирает баки и перекрыл проезд во дворе.
Le camion-poubelle charge et bloque le passage dans la cour.
Die Müllabfuhr lädt gerade und versperrt die Durchfahrt im Hof.
O camião do lixo está a carregar e bloqueia a passagem no pátio.
Den Offallcamion lued a spaart den Duerchgank am Haff.
@door childcurb childroad childself childhaz | pk car:side i=👧 do=stay | Dudelange
Your child wants to get out on the side where cars are passing.
Ребёнок хочет выйти из машины с той стороны, где едут другие.
Votre enfant veut descendre du côté où passent les voitures.
Ihr Kind will auf der Seite aussteigen, auf der Autos vorbeifahren.
O seu filho quer sair do lado por onde passam os carros.
Äert Kand wëll op där Säit eraussprangen, wou d'Autoe laanschtfueren.
@accident stayowner driveoff wait5 wipeoff | yd i=💥 do=stay | Schifflange
While parking in the courtyard you dented a neighbour's gate. Nobody is around.
Паркуясь во дворе, вы помяли соседские ворота. Рядом никого.
En vous garant dans la cour, vous avez cabossé le portail d'un voisin. Il n'y a personne.
Beim Einparken im Hof haben Sie das Tor eines Nachbarn verbeult. Niemand ist da.
Ao estacionar no pátio, amolgou o portão de um vizinho. Não há ninguém.
Beim Parken am Haff hutt Dir d'Paart vun engem Noper verbeult. Et ass keen do.
@emergency pull racing hardstop keepspeed | yd amb:b do=pull | Esch-sur-Alzette
An ambulance with blue lights and siren drives into the narrow courtyard behind you.
За вами в узкий двор въезжает скорая с маячками и сиреной.
Une ambulance avec gyrophare et sirène entre derrière vous dans la cour étroite.
Hinter Ihnen fährt ein Rettungswagen mit Blaulicht und Sirene in den engen Hof.
Uma ambulância com luzes azuis e sirene entra atrás de si no pátio estreito.
Hannert Iech fiert eng Ambulanz mat Bloliicht a Sireen an den enken Haff.
@adapt adaptsee limitok highbeam keepspeed | yd w=night do=slow | Differdange
It is night and the lamps in the courtyard are out.
Ночь, фонари во дворе не горят.
Il fait nuit et les lampes de la cour sont éteintes.
Es ist Nacht, und die Lampen im Hof sind aus.
É de noite e os candeeiros do pátio estão apagados.
Et ass Nuecht, an d'Luuchten am Haff sinn aus.
`);
// Ответы, которые нужны только здесь: ключ | en | ru | fr | de | pt | lb
window.ANSWERS_SRC += String.raw`
stopback | Stop and wait until nobody is behind the car | Остановиться и ждать, пока за машиной никого не будет | S'arrêter et attendre qu'il n'y ait plus personne derrière | Anhalten und warten, bis hinter dem Auto niemand mehr ist | Parar e esperar até não haver ninguém atrás do carro | Stoppen a waarden, bis keen méi hannert dem Auto ass
letfinish | Brake and let them finish | Притормозить и дать закончить манёвр | Freiner et laisser finir la manœuvre | Bremsen und ausparken lassen | Travar e deixar acabar a manobra | Bremsen an deen aneren erausfuere loossen
whorev | They do: whoever reverses out gives way | Она: кто выезжает задом, тот уступает | Elle : celui qui recule cède le passage | Das andere Auto: Wer rückwärts ausparkt, wartet | O outro carro: quem recua cede a passagem | Deen aneren: wien hannerzeg erausfiert, waart
whoyou | You do: they have already started | Вы: она уже начала выезжать | Vous : elle a déjà commencé | Sie: Das andere Auto hat schon angefangen | Você: o outro já começou | Dir: deen aneren huet schonn ugefaangen
whoslow | Whoever is driving faster | Тот, кто едет быстрее | Celui qui roule le plus vite | Wer schneller fährt | Quem vai mais depressa | Wie méi séier fiert
wholeft | Whoever has the other on their left | Тот, у кого другой слева | Celui qui a l'autre à sa gauche | Wer den anderen links hat | Quem tem o outro à esquerda | Wien deen aneren op der lénkser Säit huet
stopwalk | Stop before the pavement and check that it is clear | Остановиться перед тротуаром и убедиться, что там никого | S'arrêter avant le trottoir et vérifier qu'il est libre | Vor dem Gehweg anhalten und prüfen, ob er frei ist | Parar antes do passeio e ver se está livre | Virum Trottoir stoppen a kucken, ob en fräi ass
peek | Edge out bit by bit, ready to stop | Выезжать понемногу, готовясь остановиться | Avancer peu à peu, prêt à s'arrêter | Stück für Stück vortasten, bremsbereit | Avançar aos poucos, pronto a parar | Lues a lues erausfueren, prett fir ze stoppen
cardyes | Yes: the card is valid and she is with you | Да: карта действует, и она едет с вами | Oui : la carte est valable et elle est avec vous | Ja: Der Ausweis gilt und sie fährt mit | Sim: o cartão é válido e ela vai consigo | Jo: d'Kaart ass gëlteg a si fiert mat
cardowner | No: the card is not in the driver's name | Нет: карта выдана не водителю | Non : la carte n'est pas au nom du conducteur | Nein: Der Ausweis gehört nicht dem Fahrer | Não: o cartão não está em nome do condutor | Nee: d'Kaart ass net um Numm vum Chauffer
cardshort | Yes, but for 15 minutes at most | Да, но не дольше 15 минут | Oui, mais 15 minutes au plus | Ja, aber höchstens 15 Minuten | Sim, mas 15 minutos no máximo | Jo, mee héchstens 15 Minutten
cardplate | No: it only counts in the car it was issued for | Нет: карта годится только для одной машины | Non : elle ne vaut que pour une seule voiture | Nein: Er gilt nur für ein bestimmtes Auto | Não: só vale para um determinado carro | Nee: si gëllt nëmme fir ee bestëmmten Auto
cardabsent | No: she is not with you | Нет: её самой с вами нет | Non : elle n'est pas avec vous | Nein: Sie ist nicht dabei | Não: ela não vai consigo | Nee: si ass net dobäi
cardok | Yes: the card is on the dashboard | Да: карта же лежит под стеклом | Oui : la carte est sur le tableau de bord | Ja: Der Ausweis liegt hinter der Scheibe | Sim: o cartão está no tabliê | Jo: d'Kaart läit hannert der Fënster
brakegear | Switch off, handbrake on, put it in gear | Заглушить, затянуть ручник, включить передачу | Couper le moteur, serrer le frein à main, engager une vitesse | Motor aus, Handbremse anziehen, Gang einlegen | Desligar, puxar o travão de mão, engatar uma mudança | Motor aus, Handbrems unzéien, Gank dran
nobrake | Switch off. For a short stop the brake is not needed | Заглушить. Ненадолго и без ручника можно | Couper le moteur. Pour un court arrêt, pas besoin de frein | Motor aus. Für kurze Zeit braucht es keine Bremse | Desligar. Para pouco tempo não é preciso travão | Motor aus. Fir kuerz Zäit brauch een keng Brems
runbrake | Leave it running with the handbrake on | Оставить мотор работать, затянув ручник | Laisser tourner le moteur, frein à main serré | Motor laufen lassen, Handbremse angezogen | Deixar a trabalhar com o travão de mão puxado | De Motor lafe loossen, d'Handbrems ugezunn
stonewheel | Put a stone under the wheel and leave it running | Подложить камень под колесо и не глушить | Mettre une pierre sous la roue et laisser tourner | Einen Stein unter das Rad legen und laufen lassen | Pôr uma pedra na roda e deixar a trabalhar | E Steen ënnert d'Rad leeën an de Motor lafe loossen
phonehim | Phone them or go and fetch them | Позвонить ему или сходить за ним | Lui téléphoner ou aller le chercher | Anrufen oder hingehen | Telefonar-lhe ou ir chamá-lo | Him telefonéieren oder hie siche goen
childcurb | Look back, then let them out on the pavement side | Посмотреть назад и выпустить со стороны тротуара | Regarder derrière, puis le faire descendre côté trottoir | Nach hinten schauen und zur Gehwegseite aussteigen lassen | Olhar para trás e deixá-lo sair do lado do passeio | No hanne kucken an op der Trottoirssäit erausloossen
childroad | Tell them to jump out quickly | Сказать, чтобы выскочил побыстрее | Lui dire de sauter vite dehors | Schnell hinausspringen lassen | Dizer-lhe para saltar depressa | Him soen, séier erauszesprangen
childself | Let them open the door and see for themselves | Пусть сам откроет дверь и посмотрит | Le laisser ouvrir la porte et regarder lui-même | Selbst die Tür öffnen und schauen lassen | Deixá-lo abrir a porta e ver por si | Hie selwer d'Dier opmaachen a kucke loossen
childhaz | Hazard lights on, then out on the road side | Включить аварийку и выпустить на дорогу | Mettre les feux de détresse et le faire descendre côté route | Warnblinker an und zur Straße aussteigen lassen | Ligar os quatro piscas e deixá-lo sair do lado da estrada | Warnblénker un an op der Stroossesäit erausloossen
`;
