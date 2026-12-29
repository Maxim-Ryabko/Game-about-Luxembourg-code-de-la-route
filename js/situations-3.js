window.SITS_SRC.push(String.raw`
@emergency pull racing hardstop keepspeed | st amb:b do=pull | Route d'Esch
An ambulance with blue lights and siren is coming up behind you in town.
В городе сзади приближается скорая с мигалкой и сиреной.
En ville, une ambulance avec feux bleus et sirène arrive derrière vous.
In der Stadt kommt von hinten ein Krankenwagen mit Blaulicht und Sirene.
Na cidade, uma ambulância com luzes azuis e sirene aproxima-se por trás.
An der Stad kënnt vun hannen eng Ambulanz mat Bloluucht a Sireen.
@emergency edgeline stayput runred reverse | x lt=r amb:B do=pull | Avenue de la Liberté
You are first at a red light. Behind you an ambulance with siren cannot get through.
Вы первый на красном. Сзади скорая с сиреной не может проехать.
Vous êtes premier au feu rouge. Derrière, une ambulance avec sirène ne peut pas passer.
Sie stehen als Erster an der roten Ampel. Hinter Ihnen kommt ein Krankenwagen mit Sirene nicht durch.
É o primeiro no semáforo vermelho. Atrás, uma ambulância com sirene não consegue passar.
Dir stitt als Éischten un der rouder Luucht. Hannert Iech kënnt eng Ambulanz mat Sireen net duerch.
@emergency yield greengo speedup horn | x lt=g fire:L | Kirchberg
Your light is green. From the left a fire engine with blue lights and siren drives into the junction.
Вам зелёный. Слева на перекрёсток выезжает пожарная машина с мигалкой и сиреной.
Votre feu est vert. De gauche, un camion de pompiers avec feux bleus et sirène entre dans le carrefour.
Ihre Ampel ist grün. Von links fährt ein Feuerwehrauto mit Blaulicht und Sirene in die Kreuzung.
Tem verde. Da esquerda, um carro de bombeiros com luzes azuis e sirene entra no cruzamento.
Är Luucht ass gréng. Vu lénks fiert e Pompjeesauto mat Bloluucht a Sireen op d'Kräizung.
@emermw nextright hardstop keepspeed stayleft | mw2 v=2 truck:rr police:b do=right | A1
You are overtaking on the motorway when a police car with blue lights and siren appears behind you.
Вы обгоняете на автобане, и сзади появляется полиция с мигалкой и сиреной.
Vous dépassez sur l'autoroute quand une voiture de police, feux bleus et sirène, arrive derrière.
Sie überholen auf der Autobahn, da taucht hinter Ihnen Polizei mit Blaulicht und Sirene auf.
Está a ultrapassar na autoestrada e aparece atrás um carro da polícia com luzes azuis e sirene.
Dir iwwerhuelt op der Autobunn, du kënnt hannert Iech d'Police mat Bloluucht a Sireen.
@buspull letbus overtake horn flash | st bus:s do=wait | Bonnevoie
In town a bus at its stop signals left and wants to pull out.
В городе автобус на остановке включил левый поворотник и хочет отъехать.
En ville, un bus à l'arrêt met son clignotant à gauche et veut repartir.
In der Stadt blinkt ein Bus an der Haltestelle links und will losfahren.
Na cidade, um autocarro na paragem sinaliza à esquerda e quer arrancar.
An der Stad blénkt e Bus um Arrêt lénks a wëll fortfueren.
@buspull letbus speedup closepass hornlong | st bus:s car:b w=rain do=wait | Dudelange
It rains and a car behind you is in a hurry. Ahead, a bus signals that it wants to leave its stop in the town.
Дождь, задняя машина торопится. Впереди автобус показывает, что отъезжает от остановки в городе.
Il pleut et la voiture derrière est pressée. Devant, un bus signale qu'il quitte son arrêt en ville.
Es regnet, und das Auto hinter Ihnen hat es eilig. Vorne blinkt ein Bus, der die Haltestelle in der Stadt verlassen will.
Chove e o carro de trás tem pressa. À frente, um autocarro sinaliza que vai sair da paragem na cidade.
Et reent an den Auto hannert Iech huet et presséiert. Vir blénkt e Bus, deen den Arrêt an der Stad verloosse wëll.
@schoolbus slowready keepspeed horn speedup | st sbus:s kid:k do=slow | Beckerich
A school bus stands at the stop with its hazard lights on. Children are getting off.
Школьный автобус стоит на остановке с аварийкой. Выходят дети.
Un bus scolaire est à l'arrêt, feux de détresse allumés. Des enfants descendent.
Ein Schulbus steht mit Warnblinker an der Haltestelle. Kinder steigen aus.
Um autocarro escolar está na paragem com os quatro piscas ligados. Saem crianças.
E Schoulbus steet mam Warnblénker um Arrêt. Kanner klammen eraus.
@schoolbus slowready keepspeed highbeam speedup | cy sbus:o0 w=dusk do=slow | Harlange
Early morning, a country road. A school bus with hazard lights stands on the other side of the road.
Раннее утро, загородная дорога. На другой стороне стоит школьный автобус с аварийкой.
Tôt le matin sur une route de campagne. Un bus scolaire en feux de détresse est arrêté de l'autre côté.
Früher Morgen, Landstraße. Auf der anderen Seite steht ein Schulbus mit Warnblinker.
De manhã cedo, numa estrada rural. Do outro lado está um autocarro escolar com os quatro piscas.
Fréi moies op enger Landstrooss. Op der anerer Säit steet e Schoulbus mam Warnblénker.
@busstop slowwide keepspeed closepass horn | st bus:s0 ped:k3 do=slow | Kayl
A bus stands at its stop and people are getting off. The lane beside it is free.
Автобус стоит на остановке, выходят люди. Полоса рядом свободна.
Un bus est à l'arrêt et des gens descendent. La voie à côté est libre.
Ein Bus steht an der Haltestelle, Leute steigen aus. Die Spur daneben ist frei.
Um autocarro está na paragem e saem pessoas. A via ao lado está livre.
E Bus steet um Arrêt a Leit klammen eraus. D'Spuer niewendrun ass fräi.
@buslane stayout useshort usehaz usebehind | st2 lane=bus car:q do=slow s=D10 | Route d'Arlon
Your lane is jammed. The bus lane beside you is completely empty.
Ваша полоса стоит в пробке. Автобусная рядом совсем пустая.
Votre voie est bouchée. La voie de bus à côté est complètement vide.
Ihre Spur steht im Stau. Die Busspur daneben ist völlig leer.
A sua via está engarrafada. A via BUS ao lado está completamente vazia.
Är Spuer steet am Stau. D'Busspuer niewendrun ass ganz eidel.
@carpool stayout useshort usehaz usebehind | mw3 lane=car s=D10P do=slow | A6
A sign opens the reserved lane to cars with at least three people. You are alone in the car.
Знак открывает выделенную полосу машинам, где минимум три человека. Вы в машине один.
Un panneau ouvre la voie réservée aux voitures d'au moins trois personnes. Vous êtes seul.
Ein Schild öffnet die reservierte Spur für Autos mit mindestens drei Personen. Sie sind allein im Auto.
Um sinal abre a via reservada a carros com pelo menos três pessoas. Vai sozinho.
E Schëld mécht déi reservéiert Spuer op fir Autoe mat op d'mannst dräi Leit. Dir sidd eleng.
@tramlane stayout useshort usehaz usebehind | stt car:q s=D11 do=slow | Avenue J.F. Kennedy
You are stuck in traffic on Kirchberg. The tram lane next to you is free.
Вы стоите в пробке на Кирхберге. Трамвайная полоса рядом свободна.
Vous êtes coincé dans un bouchon au Kirchberg. La voie du tram à côté est libre.
Sie stehen auf dem Kirchberg im Stau. Die Tramspur neben Ihnen ist frei.
Está parado no trânsito no Kirchberg. A via do elétrico ao lado está livre.
Dir stitt um Kierchbierg am Stau. D'Tramsspuer nieft Iech ass fräi.
@tramlane noway yes2min yeshaz yessomeone | stt car:tr do=stay | Avenue de la Liberté
You want to fetch a parcel. The only free spot leaves the back of your car on the tram tracks. May you stop there?
Вы хотите забрать посылку. На единственном свободном месте зад машины останется на трамвайных рельсах. Можно там встать?
Vous voulez retirer un colis. À la seule place libre, l'arrière de la voiture resterait sur les rails du tram. Pouvez-vous vous y arrêter ?
Sie wollen ein Paket holen. Am einzigen freien Platz stünde das Heck auf den Tramgleisen. Dürfen Sie dort halten?
Quer buscar uma encomenda. No único lugar livre, a traseira ficaria sobre os carris do elétrico. Pode parar ali?
Dir wëllt e Pak siche goen. Op der eenzeger fräier Plaz stéing den hënneschten Deel op den Tramsschinnen. Däerft Dir do stoppen?
@tramturn yield gofirst speedup horn | xt tram:B t=L | Hamilius
You turn left across the tram tracks. A tram is coming from behind and going straight on.
Вы поворачиваете налево через трамвайные пути. Сзади идёт трамвай, ему прямо.
Vous tournez à gauche en traversant les rails. Un tram arrive de derrière et continue tout droit.
Sie biegen links über die Tramgleise ab. Von hinten kommt eine Tram, die geradeaus fährt.
Vira à esquerda por cima dos carris. Um elétrico vem de trás e segue em frente.
Dir béit lénks iwwer d'Tramsschinnen of. Vun hanne kënnt en Tram, dee riichtaus fiert.
@tramturn yield tramyields speedup flash | xt tram:F t=L w=dusk | Place de l'Étoile
You want to turn left. A tram is coming towards you.
Вы хотите повернуть налево. Навстречу идёт трамвай.
Vous voulez tourner à gauche. Un tram arrive en face.
Sie wollen links abbiegen. Eine Tram kommt Ihnen entgegen.
Quer virar à esquerda. Vem um elétrico de frente.
Dir wëllt lénks ofbéien. En Tram kënnt Iech entgéint.
@tramturn yield gofirst nosignal closepass | x bus:cr t=R lane=bus | Avenue de la Gare
You turn right across a bus lane. A bus in that lane is going straight on.
Вы поворачиваете направо через автобусную полосу. Автобус по ней идёт прямо.
Vous tournez à droite à travers une voie de bus. Un bus y continue tout droit.
Sie biegen rechts über eine Busspur ab. Ein Bus fährt darauf geradeaus.
Vira à direita atravessando uma via BUS. Um autocarro segue por ela em frente.
Dir béit riets iwwer eng Busspuer of. E Bus fiert do riichtaus.
@tramcross looktram tramyields stoprails keepspeed | xl s=A28 | Cloche d'Or
You approach this sign. The road crosses a tram line.
Вы подъезжаете к этому знаку. Дорога пересекает трамвайную линию.
Vous approchez de ce panneau. La route croise une ligne de tram.
Sie nähern sich diesem Schild. Die Straße kreuzt eine Tramlinie.
Aproxima-se deste sinal. A estrada cruza uma linha de elétrico.
Dir kommt op dëst Schëld zou. D'Strooss geet iwwer eng Tramslinn.
@tramcross staybefore stoprails enter horn | xl car:Q tram:R | Bonnevoie
Traffic is standing still just behind the tram tracks. There is no room for you beyond them.
Сразу за трамвайными путями всё стоит. Места для вас за ними нет.
La circulation est arrêtée juste après les rails du tram. Il n'y a pas de place derrière.
Direkt hinter den Tramgleisen steht der Verkehr. Dahinter ist kein Platz für Sie.
O trânsito está parado logo a seguir aos carris. Não há lugar para si do outro lado.
Direkt hannert den Tramsschinne steet de Verkéier. Dohanner ass keng Plaz fir Iech.
@tramcross yield tramyields speedup greengo | xl lt=g tram:R w=rain | Gasperich
Your light has just turned green, but a tram is still crossing in front of you.
Вам только что загорелся зелёный, но трамвай ещё проходит перед вами.
Votre feu vient de passer au vert, mais un tram traverse encore devant vous.
Ihre Ampel ist gerade grün geworden, aber vor Ihnen fährt noch eine Tram durch.
O seu semáforo acabou de ficar verde, mas ainda passa um elétrico à sua frente.
Är Luucht ass grad gréng ginn, mee virun Iech fiert nach en Tram duerch.
@tramlight notmine whitego whitebroken whiteslow | xt lt=r tl=1 tram:B | Kirchberg
Your light is red. Next to it a white bar signal lights up. What does it mean for you?
Вам горит красный. Рядом загорелся белый сигнал в виде полоски. Что он значит для вас?
Votre feu est rouge. À côté, un signal blanc en forme de barre s'allume. Que signifie-t-il pour vous ?
Ihre Ampel ist rot. Daneben leuchtet ein weißer Balken auf. Was bedeutet das für Sie?
O seu semáforo está vermelho. Ao lado acende-se um sinal branco em barra. O que significa para si?
Är Luucht ass rout. Dernieft geet e wäisse Balken un. Wat heescht dat fir Iech?
@rail waitoff goempty slalom horn | rail lt=rail do=train | Colmar-Berg
The red lights at the level crossing are flashing. You see no train.
На переезде мигают красные огни. Поезда не видно.
Les feux rouges du passage à niveau clignotent. Vous ne voyez aucun train.
Am Bahnübergang blinken die roten Lichter. Sie sehen keinen Zug.
As luzes vermelhas da passagem de nível piscam. Não vê nenhum comboio.
Um Bunniwwergank blénken déi rout Luuchten. Dir gesitt keen Zuch.
@rail stopline speedup slalom followtail | rail lt=rail car:a do=train | Schieren
The barriers are just starting to go down. The car in front of you still gets through.
Барьеры только начали опускаться. Машина перед вами ещё успевает проскочить.
Les barrières commencent à descendre. La voiture devant passe encore.
Die Schranken beginnen sich zu senken. Das Auto vor Ihnen kommt noch durch.
As barreiras começam a descer. O carro da frente ainda passa.
D'Barrière fänken un erofzegoen. Den Auto virun Iech kënnt nach duerch.
@rail waitoff trainleft slalom goempty | rail lt=rail bar=1 train:X do=train | Lorentzweiler
A train has passed, but the barriers stay down and the red light is still flashing.
Поезд прошёл, но барьеры закрыты и красный всё мигает.
Un train est passé, mais les barrières restent fermées et le feu rouge clignote encore.
Ein Zug ist durch, aber die Schranken bleiben unten und das rote Licht blinkt weiter.
Passou um comboio, mas as barreiras continuam fechadas e a luz vermelha pisca.
En Zuch ass duerch, mee d'Barrière bleiwen zou an déi rout Luucht blénkt weider.
@railqueue staybefore enter stoprails closeup | rail s=A25 car:Q do=wait | Rodange
A queue has formed on the other side of the level crossing. The barriers are open.
По ту сторону переезда стоит пробка. Барьеры открыты.
Une file s'est formée de l'autre côté du passage à niveau. Les barrières sont ouvertes.
Hinter dem Bahnübergang steht eine Schlange. Die Schranken sind offen.
Formou-se uma fila do outro lado da passagem de nível. As barreiras estão abertas.
Op der anerer Säit vum Bunniwwergank steet eng Schlaang. D'Barrière sinn op.
@railqueue getall waitinside unload waitluck | rail lt=rail car:x do=stay i=🆘 | Mersch
Your car has stalled on a level crossing and the lights start flashing.
Ваша машина заглохла на переезде, и огни начали мигать.
Votre voiture a calé sur un passage à niveau et les feux se mettent à clignoter.
Ihr Auto ist auf dem Bahnübergang abgestorben, und die Lichter beginnen zu blinken.
O carro foi-se abaixo na passagem de nível e as luzes começam a piscar.
Ären Auto ass um Bunniwwergank stoe bliwwen, an d'Luuchte fänken un ze blénken.
@parkcross =5_m =1_m =2_m =3_m | zb car:r do=stay | Differdange
You want to park near a zebra crossing. How far away must you be, at least?
Вы хотите припарковаться у «зебры». На каком минимальном расстоянии?
Vous voulez vous garer près d'un passage piétons. À quelle distance au minimum ?
Sie wollen in der Nähe eines Zebrastreifens parken. Wie weit entfernt mindestens?
Quer estacionar perto de uma passadeira. A que distância, no mínimo?
Dir wëllt no bei engem Zebrasträif parken. Wéi wäit ewech op d'mannst?
@parkcorner =5_m =1_m =2_m =3_m | x car:pc do=stay | Belair
You find a gap close to the corner of a junction. There are no signs or markings. How far from the corner must you park?
Вы нашли место у угла перекрёстка. Знаков и разметки нет. Сколько метров до угла нужно оставить?
Vous trouvez une place près de l'angle d'un carrefour, sans panneau ni marquage. À quelle distance de l'angle se garer ?
Sie finden eine Lücke nahe der Ecke einer Kreuzung, ohne Schild oder Markierung. Wie weit von der Ecke müssen Sie parken?
Encontra um lugar junto à esquina de um cruzamento, sem sinais nem marcas. A que distância da esquina tem de estacionar?
Dir fannt eng Plaz no beim Eck vun enger Kräizung, ouni Schëld a Markéierung. Wéi wäit vum Eck musst Dir parken?
@parkstop =12_m =5_m =3_m =8_m | st bus:s car:r2 do=stay | Steinsel
You want to park near a bus stop without any markings. How many metres must stay free on each side?
Вы хотите припарковаться у автобусной остановки без разметки. Сколько метров оставить с каждой стороны?
Vous voulez vous garer près d'un arrêt de bus sans marquage. Combien de mètres laisser libres de chaque côté ?
Sie wollen nahe einer Bushaltestelle ohne Markierung parken. Wie viele Meter müssen auf jeder Seite frei bleiben?
Quer estacionar perto de uma paragem de autocarro sem marcas. Quantos metros têm de ficar livres de cada lado?
Dir wëllt no bei engem Busarrêt ouni Markéierung parken. Wéi vill Meter mussen op all Säit fräi bleiwen?
@parkstop nopark quickpark hazpark yessomeone | stt tram:s do=stay | Rout Bréck
You want to let the car stand 3 metres from a tram stop while you buy a ticket for a concert.
Вы хотите оставить машину в 3 метрах от трамвайной остановки, пока покупаете билет на концерт.
Vous voulez laisser la voiture à 3 mètres d'un arrêt de tram pendant que vous achetez un billet de concert.
Sie wollen das Auto 3 Meter von einer Tramhaltestelle stehen lassen und ein Konzertticket kaufen.
Quer deixar o carro a 3 metros de uma paragem de elétrico enquanto compra um bilhete para um concerto.
Dir wëllt den Auto 3 Meter vun engem Tramsarrêt stoe loossen, wärend Dir en Ticket fir e Concert kaaft.
@parkbad nopark halfpark hazpark quickpark | st ped:k car:r do=stay | Strassen
You just want to fetch bread. The street is full, only the pavement in front of the bakery is free.
Вы только за хлебом. Вся улица занята, свободен лишь тротуар у пекарни.
Vous voulez juste acheter du pain. La rue est pleine, seul le trottoir devant la boulangerie est libre.
Sie wollen nur Brot holen. Die Straße ist voll, nur der Gehweg vor der Bäckerei ist frei.
Quer só ir buscar pão. A rua está cheia, só o passeio em frente à padaria está livre.
Dir wëllt just Brout huelen. D'Strooss ass voll, nëmmen den Trottoir virun der Bäckerei ass fräi.
@parkbad nopark hazpark quickpark halfpark | st lane=bike bike:side do=stay | Avenue Pasteur
A cycle lane runs along the kerb. You need to deliver flowers and find no parking space.
Вдоль бордюра идёт велополоса. Вам нужно отвезти цветы, места для парковки нет.
Une voie cyclable longe le trottoir. Vous livrez des fleurs et ne trouvez pas de place.
Am Bordstein verläuft ein Radstreifen. Sie wollen Blumen abliefern und finden keinen Parkplatz.
Há uma ciclovia junto ao passeio. Vai entregar flores e não encontra lugar.
Laanscht den Trottoir geet eng Vëlosspuer. Dir liwwert Blummen a fannt keng Parkplaz.
@parkbad nopark hazpark yessomeone quickpark | st car:r car:r3 do=stay i=🏠 | Hesperange
The only free spot is in front of someone's garage door. The windows of the house are dark.
Единственное свободное место у чужих гаражных ворот. Окна в доме тёмные.
La seule place libre est devant la porte d'un garage. Les fenêtres de la maison sont éteintes.
Der einzige freie Platz ist vor einer fremden Garage. Die Fenster des Hauses sind dunkel.
O único lugar livre é em frente à garagem de alguém. As janelas da casa estão às escuras.
Déi eenzeg fräi Plaz ass virun enger friemer Garage. D'Fënstere vum Haus sinn däischter.
@parkbad nopark secondrow hazpark sidewalk | st car:r car:r2 car:r3 do=stay | Esch-sur-Alzette
You are picking up a friend's suitcase. All spaces are taken on both sides.
Вы забираете чемодан друга. Все места с обеих сторон заняты.
Vous venez chercher la valise d'un ami. Toutes les places sont prises des deux côtés.
Sie holen den Koffer eines Freundes ab. Auf beiden Seiten ist alles besetzt.
Vai buscar a mala de um amigo. Todos os lugares estão ocupados dos dois lados.
Dir sicht de Koffer vun engem Frënd. Op béide Säiten ass alles besat.
@disabled nopark yes2min yesnight yessomeone | pk s=HC do=stay | Cloche d'Or
Only the space with this sign is free at the shopping centre. You have no card. May you park there?
У торгового центра свободно только место с этим знаком. Карты у вас нет. Можно там встать?
Au centre commercial, seule la place avec ce panneau est libre. Vous n'avez pas de carte. Pouvez-vous vous y garer ?
Am Einkaufszentrum ist nur der Platz mit diesem Schild frei. Sie haben keinen Ausweis. Dürfen Sie dort parken?
No centro comercial só está livre o lugar com este sinal. Não tem cartão. Pode estacionar ali?
Um Akafszentrum ass nëmmen d'Plaz mat dësem Schëld fräi. Dir hutt keng Kaart. Däerft Dir do parken?
@disc =14:30 =14:00 =14:10 =15:00 | pk s=DISC do=stay | Diekirch
Parking disc required. You arrive at 14:10. What time do you set?
Нужен парковочный диск. Вы приехали в 14:10. Какое время поставить?
Disque obligatoire. Vous arrivez à 14h10. Quelle heure indiquez-vous ?
Parkscheibe nötig. Sie kommen um 14:10 Uhr an. Welche Zeit stellen Sie ein?
Disco obrigatório. Chega às 14:10. Que hora marca?
Parkscheif néideg. Dir kommt um 14:10 un. Wéi eng Auerzäit stellt Dir an?
@disc =10:00 =09:30 =09:35 =10:30 | pk s=DISC do=stay | Echternach
You park at 9:35 in a zone with a parking disc. Where does the arrow go?
Вы паркуетесь в 9:35 в зоне с парковочным диском. Куда ставить стрелку?
Vous vous garez à 9h35 dans une zone à disque. Où placer la flèche ?
Sie parken um 9:35 Uhr in einer Zone mit Parkscheibe. Wohin kommt der Pfeil?
Estaciona às 9:35 numa zona com disco. Onde fica a seta?
Dir parkt um 9:35 an enger Zon mat Parkscheif. Wou kënnt de Feil hin?
@nopark nopark hazpark quickpark halfpark | st yline=1 do=stay | Schifflange
A solid yellow line is painted along the kerb. You want to leave the car here for an hour.
Вдоль бордюра идёт сплошная жёлтая линия. Вы хотите оставить машину на час.
Une ligne jaune continue est peinte le long du trottoir. Vous voulez laisser la voiture une heure.
Am Bordstein ist eine durchgezogene gelbe Linie. Sie wollen das Auto hier eine Stunde stehen lassen.
Há uma linha amarela contínua junto ao passeio. Quer deixar o carro aqui uma hora.
Laanscht den Trottoir ass eng duerchgezunne giel Linn. Dir wëllt den Auto hei eng Stonn stoe loossen.
@nopark quickdrop nodrop droppark onlysunday | st s=C18 do=pull | Gare
You see this sign. May you let your passenger get out here quickly?
Вы видите этот знак. Можно ли здесь быстро высадить пассажира?
Vous voyez ce panneau. Pouvez-vous déposer rapidement votre passager ici ?
Sie sehen dieses Schild. Dürfen Sie Ihren Mitfahrer hier kurz aussteigen lassen?
Vê este sinal. Pode deixar sair aqui rapidamente o seu passageiro?
Dir gesitt dëst Schëld. Däerft Dir Äre Matfuerer hei séier erausloossen?
@nostop nodrop quickdrop droppark yeshaz | st s=C19 do=go | Boulevard Royal
Your passenger asks to get out right here, by this sign. It would take ten seconds.
Пассажир просит высадить его прямо тут, у этого знака. Это десять секунд.
Votre passager veut descendre ici, près de ce panneau. Cela prendrait dix secondes.
Ihr Mitfahrer will genau hier an diesem Schild aussteigen. Es würde zehn Sekunden dauern.
O passageiro quer sair mesmo aqui, junto a este sinal. Demorava dez segundos.
Äre Matfuerer wëll genee hei bei dësem Schëld erausklammen. Et géif zéng Sekonnen daueren.
@nostop noway yes2min yeshaz yessomeone | st bridge=1 i=📷 do=go | Pont Adolphe
The view from the bridge is wonderful. May you stop on it for a photo?
С моста чудесный вид. Можно остановиться на нём ради фото?
La vue depuis le pont est magnifique. Pouvez-vous vous y arrêter pour une photo ?
Die Aussicht von der Brücke ist herrlich. Dürfen Sie dort für ein Foto anhalten?
A vista da ponte é maravilhosa. Pode parar nela para uma fotografia?
D'Vue vun der Bréck ass wonnerbar. Däerft Dir do fir eng Foto stoppen?
@parkhow rightside leftside across secondrow | st car:rl do=pull | Rumelange
You are looking for a place in a two-way street. Where and how do you park?
Вы ищете место на улице с двусторонним движением. Где и как вставать?
Vous cherchez une place dans une rue à double sens. Où et comment vous garer ?
Sie suchen einen Platz in einer Straße mit Gegenverkehr. Wo und wie parken Sie?
Procura lugar numa rua de dois sentidos. Onde e como estaciona?
Dir sicht eng Plaz an enger Strooss mat Géigeverkéier. Wou a wéi parkt Dir?
@parkhow =1_m =0,2_m =0,5_m =3_m | pk car:r car:r3 do=stay | Remich
You park between two cars at the roadside. How much space must stay free in front and behind?
Вы паркуетесь у дороги между двумя машинами. Сколько места оставить спереди и сзади?
Vous vous garez entre deux voitures au bord de la rue. Quel espace laisser devant et derrière ?
Sie parken am Straßenrand zwischen zwei Autos. Wie viel Platz muss vorne und hinten frei bleiben?
Estaciona entre dois carros na rua. Que espaço tem de ficar livre à frente e atrás?
Dir parkt um Bord tëscht zwee Autoen. Wéi vill Plaz muss vir an hanne fräi bleiwen?
@parkplaces offroad roadedge inbend hazpark | cy do=pull i=🥾 | Mullerthal
You want to go hiking and leave the car for three hours. You are on a state road outside any village.
Вы хотите в поход и оставите машину на три часа. Вы на государственной дороге за пределами деревень.
Vous partez en randonnée et laissez la voiture trois heures. Vous êtes sur une route d'État hors agglomération.
Sie wollen wandern und das Auto drei Stunden stehen lassen. Sie sind auf einer Staatsstraße außerorts.
Vai fazer uma caminhada e deixar o carro três horas. Está numa estrada nacional fora das localidades.
Dir wëllt wandere goen an den Auto dräi Stonne stoe loossen. Dir sidd op enger Staatsstrooss dobaussen.
@parkplaces nopark hazpark quickpark halfpark | st kid:k kid:k2 do=stay s=A23 | Mondercange
You bring your daughter to school. The only gap is directly in front of the main entrance. You want to park and go in with her.
Вы привезли дочь в школу. Свободно только прямо у главного входа. Вы хотите припарковаться и зайти с ней.
Vous amenez votre fille à l'école. La seule place est juste devant l'entrée principale. Vous voulez vous garer et entrer avec elle.
Sie bringen Ihre Tochter zur Schule. Frei ist nur direkt vor dem Haupteingang. Sie wollen parken und mitgehen.
Leva a filha à escola. O único lugar é mesmo em frente à entrada principal. Quer estacionar e entrar com ela.
Dir bréngt Är Duechter an d'Schoul. Nëmmen direkt virun der Haaptentrée ass Plaz. Dir wëllt parken a mat eragoen.
@parkplaces nopark yes2min hazpark quickpark | st livr=1 van:r2 do=stay | Grund
You want to go to a restaurant. A bay marked LIVRAISONS is free.
Вы идёте в ресторан. Свободно место с надписью LIVRAISONS.
Vous allez au restaurant. Une place marquée LIVRAISONS est libre.
Sie wollen ins Restaurant. Ein Platz mit der Aufschrift LIVRAISONS ist frei.
Vai a um restaurante. Está livre um lugar marcado LIVRAISONS.
Dir wëllt an de Restaurant. Eng Plaz mat der Opschrëft LIVRAISONS ass fräi.
@parkplaces campsite sleepstreet sleeppark sleepone | pk i=🏕️ do=go w=dusk | Vianden
You are travelling in a camper van and want to spend the night. There is a free space in the street.
Вы путешествуете в автодоме и хотите переночевать. На улице есть свободное место.
Vous voyagez en camping-car et cherchez où dormir. Il y a une place libre dans la rue.
Sie reisen im Wohnmobil und wollen übernachten. An der Straße ist ein Platz frei.
Viaja de autocaravana e quer passar a noite. Há um lugar livre na rua.
Dir sidd mam Camping-car ënnerwee a wëllt iwwernuechten. An der Strooss ass eng Plaz fräi.
@door checkdoor doorfast doorslow dooropen | pk bike:side do=stay | Bonnevoie
You have parked at the roadside and want to get out.
Вы припарковались у дороги и хотите выйти.
Vous êtes garé au bord de la rue et voulez descendre.
Sie haben am Straßenrand geparkt und wollen aussteigen.
Estacionou na berma e quer sair.
Dir hutt um Bord vun der Strooss geparkt a wëllt erausklammen.
@door checkdoor dooropen doorfast doorslow | pk car:side do=stay i=📦 | Dudelange
Your passengers sit on the traffic side. They want to unload the shopping from the back seat.
Пассажиры сидят со стороны движения и хотят достать покупки с заднего сиденья.
Vos passagers sont assis côté circulation et veulent sortir les courses de la banquette arrière.
Ihre Mitfahrer sitzen auf der Verkehrsseite und wollen Einkäufe von der Rückbank holen.
Os passageiros estão do lado do trânsito e querem tirar as compras do banco de trás.
Är Matfuerer sëtzen op der Säit vum Verkéier a wëllen d'Akeef vun der hënneschter Bänk huelen.
`);
