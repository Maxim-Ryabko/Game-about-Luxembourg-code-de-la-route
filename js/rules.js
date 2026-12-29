// Объяснения правил. Источник: Code de la route Люксембурга, редакция от 07.12.2026 (legilux.public.lu).
// Суммы предупреждений: таблица нарушений justice.public.lu (22.02.2024), police.public.lu, transports.public.lu.
// Формат: @ключ | статья | штраф € | баллы, затем 6 строк: en, ru, fr, de, pt, lb
window.RULES_SRC = String.raw`
@right | 136 | 145 | 2
Without signs or lights, whoever comes from the right goes first, wherever they are heading. The width of the road does not matter.
Без знаков и светофора первым едет тот, кто справа, куда бы он ни поворачивал. Ширина дороги не важна.
Sans panneau ni feu, celui qui vient de droite passe en premier, où qu'il aille. La largeur de la route ne compte pas.
Ohne Schilder und Ampel fährt zuerst, wer von rechts kommt, egal wohin. Die Breite der Straße zählt nicht.
Sem sinais nem semáforo, passa primeiro quem vem da direita, vá para onde for. A largura da via não conta.
Ouni Schëlder an ouni Luucht fiert deen als Éischten, dee vu riets kënnt, egal wouhin. D'Breet vun der Strooss zielt net.
@giveway | 107, 136 | 145 | 2
At this sign you give way to traffic from both directions. You only have to stop if someone is coming.
У этого знака уступают тем, кто едет с обеих сторон. Останавливаться нужно, только если кто-то едет.
À ce panneau, on cède le passage aux usagers des deux sens. On ne s'arrête que si quelqu'un arrive.
An diesem Schild gewährt man dem Verkehr aus beiden Richtungen Vorfahrt. Anhalten muss man nur, wenn jemand kommt.
Neste sinal cede-se a passagem a quem vem dos dois lados. Só é preciso parar se vier alguém.
Bei dësem Schëld léisst een de Verkéier aus béide Richtunge vir. Stoppe muss een nëmmen, wann ee kënnt.
@stopsign | 107, 136 | 145 | 2
At a STOP sign you always come to a full stop at the line, even on an empty road, and then give way to both sides.
У знака STOP всегда полностью останавливаются у линии, даже на пустой дороге, а потом уступают обеим сторонам.
Au STOP, on s'arrête toujours complètement à la ligne, même si la route est vide, puis on cède le passage des deux côtés.
Am STOP-Schild hält man immer ganz an der Linie an, auch auf leerer Straße, und gewährt dann beiden Seiten Vorfahrt.
No STOP pára-se sempre completamente na linha, mesmo com a estrada vazia, e cede-se depois aos dois lados.
Beim STOP bleift een ëmmer ganz un der Linn stoen, och op eidler Strooss, a léisst dann déi zwou Säite vir.
@prioroad | 107, 136 | - | -
The yellow diamond means you are on a priority road: the others give way at each junction. Where it ends, priority to the right returns.
Жёлтый ромб означает главную дорогу: на перекрёстках уступают вам. Где она кончается, снова действует помеха справа.
Le losange jaune indique une route à priorité : les autres cèdent le passage. Quand elle finit, la priorité à droite revient.
Die gelbe Raute bedeutet Vorfahrtsstraße: Die anderen warten. Wo sie endet, gilt wieder rechts vor links.
O losango amarelo indica uma via com prioridade: os outros cedem. Quando acaba, volta a prioridade à direita.
Déi giel Raut heescht Virfaartsstrooss: déi aner waarden. Wou se ophält, gëllt nees riets virun lénks.
@exits | 136, 137 | - | -
Anyone leaving a car park, a private property, a pedestrian zone or a dirt track, or crossing a pavement, gives way to everybody.
Кто выезжает с парковки, частной территории, пешеходной зоны или грунтовки либо пересекает тротуар, уступает всем.
Celui qui sort d'un parking, d'une propriété, d'une zone piétonne ou d'un chemin de terre, ou qui traverse un trottoir, cède le passage à tous.
Wer aus einem Parkplatz, Grundstück, einer Fußgängerzone oder einem Feldweg kommt oder einen Gehweg überquert, lässt alle vor.
Quem sai de um parque, de uma propriedade, de uma zona pedonal ou de um caminho de terra, ou atravessa um passeio, cede a todos.
Wien aus engem Parking, engem Privatgrondstéck, enger Foussgängerzon oder engem Feldwee kënnt oder iwwer en Trottoir fiert, léisst jiddereen vir.
@leftturn | 136 | 145 | 2
When you turn left, oncoming traffic going straight on or turning right goes first. That includes bicycles.
При повороте налево первыми едут встречные, которые следуют прямо или направо. Велосипеды тоже.
Quand on tourne à gauche, ceux d'en face qui vont tout droit ou à droite passent d'abord, vélos compris.
Beim Linksabbiegen fährt der Gegenverkehr zuerst, der geradeaus oder nach rechts fährt, auch Fahrräder.
Ao virar à esquerda, passa primeiro quem vem de frente e segue em frente ou vira à direita, bicicletas incluídas.
Wann ee lénks ofbéit, fiert de Géigeverkéier als Éischten, deen riichtaus oder no riets fiert, och Vëloen.
@bothleft | 124 | - | -
When two oncoming vehicles both turn left at the same junction, they pass in front of each other and do not drive around one another.
Когда двое встречных на одном перекрёстке поворачивают налево, они разъезжаются друг перед другом, не объезжая один другого сзади.
Quand deux véhicules en sens inverse tournent tous deux à gauche, ils se croisent à gauche, l'un devant l'autre.
Biegen zwei entgegenkommende Fahrzeuge beide links ab, fahren sie voreinander vorbei und nicht umeinander herum.
Quando dois veículos de sentidos opostos viram ambos à esquerda, passam um à frente do outro, sem se contornarem.
Wann zwee Autoen, déi sech entgéintkommen, allen zwee lénks ofbéien, fuere se virunenee laanscht an net ronderëmenee.
@lightred | 109 | 145 | 2
Red means stop, at any hour and for every direction. Turning right on red is only allowed with a green arrow.
Красный означает «стой» в любое время и для любого направления. Направо на красный можно только по зелёной стрелке.
Le rouge impose l'arrêt, à toute heure et pour toutes les directions. Tourner à droite au rouge exige une flèche verte.
Rot heißt anhalten, zu jeder Zeit und für jede Richtung. Rechts abbiegen bei Rot geht nur mit grünem Pfeil.
Vermelho obriga a parar, a qualquer hora e em qualquer direção. Virar à direita no vermelho só com seta verde.
Rout heescht stoppen, zu all Zäit a fir all Richtung. Bei Rout no riets geet nëmme mat engem grénge Feil.
@orange | 109 | 49 | -
On orange you must stop. The only exception is when you are already so close that you could no longer stop safely.
На жёлтый нужно остановиться. Исключение одно: вы уже так близко, что безопасно затормозить не получится.
À l'orange, il faut s'arrêter, sauf si l'on est si près qu'on ne peut plus le faire en sécurité.
Bei Gelb muss man anhalten, außer man ist schon so nah, dass es nicht mehr sicher möglich ist.
No laranja é preciso parar, salvo se já estiver tão perto que não consiga parar em segurança.
Bei Orange muss ee stoppen, ausser et ass ee schonn sou no, datt et net méi sécher geet.
@flashorange | 109, 136 | - | -
Flashing orange, or a light that is off, does not regulate traffic. You follow the signs, and without signs priority to the right applies.
Мигающий жёлтый или выключенный светофор не регулирует движение. Смотрят на знаки, а без знаков действует помеха справа.
Un feu orange clignotant ou éteint ne règle pas la circulation : on suit les panneaux, sinon la priorité à droite.
Blinkendes Gelb oder eine ausgefallene Ampel regelt nichts: Es gelten die Schilder, sonst rechts vor links.
Laranja intermitente ou semáforo apagado não regula o trânsito: seguem-se os sinais ou, sem eles, a prioridade à direita.
Blénkend Orange oder eng Luucht, déi aus ass, regelt näischt: et gëllen d'Schëlder, soss riets virun lénks.
@arrows | 109 | 145 | 2
A lit arrow counts for its own direction: green lets you go that way even on red, red forbids that way even on green.
Стрелка действует на своё направление: зелёная разрешает его даже при красном, красная запрещает даже при зелёном.
Une flèche vaut pour sa direction : verte, elle autorise même au rouge ; rouge, elle interdit même au vert.
Ein Pfeil gilt für seine Richtung: Grün erlaubt sie sogar bei Rot, Rot verbietet sie sogar bei Grün.
Uma seta vale para a sua direção: verde permite mesmo no vermelho, vermelha proíbe mesmo no verde.
E Feil gëllt fir seng Richtung: gréng erlaabt se souguer bei Rout, rout verbitt se souguer bei Gréng.
@clearjunction | 123 | - | -
Once you are inside a junction with lights, you may clear it without waiting for the next green, as long as you do not hinder those who now have green.
Если вы уже на перекрёстке со светофором, его можно освободить, не дожидаясь нового зелёного, но не мешая тем, кому зелёный загорелся.
Une fois engagé dans un carrefour à feux, on peut le dégager sans attendre le vert suivant, sans gêner ceux qui ont le vert.
Wer schon in der Ampelkreuzung steht, darf sie räumen, ohne das nächste Grün abzuwarten, aber ohne die anderen zu behindern.
Quem já está dentro do cruzamento com semáforos pode desimpedi-lo sem esperar pelo próximo verde, sem estorvar quem tem verde.
Wie schonn an der Kräizung mat Luuchte steet, däerf se fräi maachen, ouni op dat nächst Gréng ze waarden, mee ouni déi aner ze stéieren.
@officer | 115, 136 | 145 | 2
A police officer directing traffic overrides the lights, the signs and priority to the right.
Сигналы полицейского-регулировщика важнее светофора, знаков и помехи справа.
Les gestes d'un agent qui règle la circulation priment sur les feux, les panneaux et la priorité à droite.
Die Zeichen eines Polizisten gehen vor Ampel, Schildern und rechts vor links.
Os gestos de um agente que regula o trânsito valem mais do que semáforos, sinais e prioridade à direita.
D'Zeeche vun engem Polizist, deen de Verkéier regelt, ginn vir Luuchten, Schëlder a riets virun lénks.
@boxjunction | 110, 138 | - | -
Even on green you must not enter if you would get stuck in the junction and block the cross street.
Даже на зелёный нельзя въезжать, если вы застрянете на перекрёстке и перекроете поперечную улицу.
Même au vert, on n'entre pas si l'on risque de rester bloqué dans le carrefour et de gêner la rue transversale.
Auch bei Grün darf man nicht einfahren, wenn man in der Kreuzung stehen bleiben und die Querstraße blockieren würde.
Mesmo com verde não se entra se houver risco de ficar parado no cruzamento e bloquear a rua transversal.
Och bei Gréng däerf een net erafueren, wann een an der Kräizung géif stoe bleiwen an d'Querstrooss blockéieren.
@turnped | 123 | 145 | 2
When you turn, pedestrians crossing the street you are entering go first, even without a zebra crossing. So does a cyclist going straight on beside you.
При повороте первыми идут пешеходы, которые переходят улицу, куда вы сворачиваете, даже без «зебры». Велосипедист, едущий рядом прямо, тоже первый.
En tournant, on laisse passer les piétons qui traversent la rue où l'on s'engage, même sans passage, ainsi que le cycliste qui continue tout droit.
Beim Abbiegen gehen Fußgänger, die die neue Straße überqueren, vor, auch ohne Zebrastreifen. Ebenso Radfahrer neben Ihnen, die geradeaus fahren.
Ao virar, passam primeiro os peões que atravessam a rua onde vai entrar, mesmo sem passadeira, e o ciclista ao lado que segue em frente.
Beim Ofbéien gi Foussgänger vir, déi déi nei Strooss iwwerqueren, och ouni Zebrasträif. Och e Vëlosfuerer niewendrun, dee riichtaus fiert.
@crossing | 142 | 145 | 2
You must stop as soon as a pedestrian or cyclist shows they want to use the crossing, not only once they are on it.
Остановиться нужно, как только человек показывает, что хочет перейти, а не когда он уже ступил на «зебру».
Il faut s'arrêter dès qu'un piéton ou un cycliste montre qu'il veut s'engager sur le passage, pas seulement quand il y est.
Man muss anhalten, sobald jemand zeigt, dass er den Übergang benutzen will, nicht erst, wenn er darauf ist.
É preciso parar assim que um peão ou ciclista mostra que quer atravessar, não só quando já está na passadeira.
Et muss ee stoppen, soubal ee weist, datt en iwwer den Zebrasträif wëll, net eréischt, wann en drop ass.
@crossapproach | 139 | - | -
You approach every crossing at moderate speed, even if you see nobody: someone may be hidden behind a parked vehicle.
К любому переходу подъезжают с умеренной скоростью, даже если никого не видно: человек может быть за припаркованной машиной.
On approche tout passage à vitesse modérée, même sans voir personne : quelqu'un peut être caché par un véhicule.
An jeden Übergang fährt man mit mäßiger Geschwindigkeit heran, auch wenn niemand zu sehen ist: Jemand kann verdeckt sein.
Aproxima-se de qualquer passadeira a velocidade moderada, mesmo sem ver ninguém: alguém pode estar escondido.
Op all Iwwergang fiert ee mat mëttlerer Vitess zou, och wann ee kee gesäit: et kann een hannert engem Auto stoen.
@crossover | 126, 127 | 145 | 2
Never overtake or go around a vehicle that is slowing down or standing at a crossing: it may be hiding someone who is walking.
Нельзя обгонять и объезжать машину, которая тормозит или стоит у перехода: за ней может идти человек.
Interdit de dépasser ou de contourner un véhicule qui ralentit ou s'arrête à un passage : il peut cacher un piéton.
Ein Fahrzeug, das am Übergang bremst oder steht, darf man nie überholen oder umfahren: Es kann jemanden verdecken.
É proibido ultrapassar ou contornar um veículo que abranda ou pára numa passadeira: pode esconder um peão.
En Auto, deen um Iwwergang bremst oder steet, däerf een ni iwwerhuelen: et kann een dohannert sinn.
@crossblock | 138 | - | -
In a queue you must leave crossings and junctions free, even when your light is green.
В пробке переходы и перекрёстки нужно оставлять свободными, даже если вам горит зелёный.
Dans une file, on laisse libres les passages et les carrefours, même si le feu est vert.
Im Stau müssen Übergänge und Kreuzungen frei bleiben, auch bei Grün.
Numa fila, as passadeiras e os cruzamentos ficam livres, mesmo com verde.
Am Stau mussen Iwwergäng a Kräizunge fräi bleiwen, och bei Gréng.
@vulnerable | 142 | - | -
Near children, elderly or disabled people you slow down, move aside or stop. They may react late or unexpectedly.
Рядом с детьми, пожилыми и людьми с инвалидностью замедляются, отъезжают в сторону или останавливаются: их поведение трудно предугадать.
Près d'enfants, de personnes âgées ou handicapées, on ralentit, on s'écarte ou on s'arrête : leur réaction peut surprendre.
Bei Kindern, älteren oder behinderten Menschen fährt man langsamer, weicht aus oder hält an: Sie reagieren oft unerwartet.
Perto de crianças, idosos ou pessoas com deficiência, abranda-se, afasta-se ou pára-se: podem reagir de forma inesperada.
Bei Kanner, eelere Leit oder Leit mat Handicap fiert ee méi lues, wäicht aus oder stoppt: si reagéieren dacks onerwaart.
@zone20 | 139, 162ter | - | -
In a shared zone or a residential zone: 20 km/h, people may use the whole street, and you stop if necessary. Parking only in marked spaces.
В зоне встречи и жилой зоне: 20 км/ч, люди могут идти по всей улице, при необходимости вы останавливаетесь. Парковка только на разметке.
En zone de rencontre ou résidentielle : 20 km/h, les piétons utilisent toute la rue, on s'arrête au besoin. Stationnement sur les places marquées.
In der Begegnungs- und Wohnzone: 20 km/h, Fußgänger dürfen die ganze Straße nutzen, man hält notfalls an. Parken nur auf Markierungen.
Em zona de encontro ou residencial: 20 km/h, os peões usam toda a rua e pára-se se for preciso. Estacionar só nos lugares marcados.
An der Begéinungszon an der Wunnzon: 20 km/h, Leit däerfen déi ganz Strooss benotzen, an et stoppt een, wann et néideg ass. Parken nëmmen op markéierte Plazen.
@pedzone | 136, 139 | 145 | 2
In a pedestrian zone people on foot go first. If you are allowed in, you drive at 20 km/h at most.
В пешеходной зоне первые люди. Если вам туда можно, скорость не выше 20 км/ч.
En zone piétonne, les piétons passent d'abord. Si l'accès est permis, on roule à 20 km/h au maximum.
In der Fußgängerzone gehen Fußgänger vor. Wer hineindarf, fährt höchstens 20 km/h.
Na zona pedonal os peões passam primeiro. Quem pode entrar circula no máximo a 20 km/h.
An der Foussgängerzon ginn d'Leit zu Fouss vir. Wien eran däerf, fiert héchstens 20 km/h.
@bikestreet | 126, 139 | 145 | 2
In a cycle street the limit is 30 km/h and motor vehicles are not allowed to overtake at all.
На велосипедной улице максимум 30 км/ч, а водителям машин обгонять там нельзя совсем.
Dans une rue cyclable, la limite est de 30 km/h et les véhicules à moteur n'ont pas le droit de dépasser.
In einer Fahrradstraße gelten 30 km/h, und Kraftfahrzeuge dürfen dort gar nicht überholen.
Numa rua ciclável o limite é 30 km/h e os veículos a motor não podem ultrapassar.
An enger Vëlosstrooss gëllen 30 km/h, a Motorgefierer däerfen do guer net iwwerhuelen.
@speedtown | 139 | 145 | 2
In a built-up area the limit is 50 km/h from the place-name sign, unless another sign says otherwise. The amount shown applies from 15 km/h over.
В населённом пункте 50 км/ч, начиная с таблички с его названием, если знак не говорит другое. Указанная сумма действует при превышении от 15 км/ч.
En agglomération : 50 km/h dès le panneau du nom de la localité, sauf autre panneau. Le montant indiqué vaut à partir de 15 km/h de trop.
Innerorts gelten 50 km/h ab dem Ortsschild, wenn nichts anderes steht. Der genannte Betrag gilt ab 15 km/h zu viel.
Dentro das localidades: 50 km/h a partir da placa com o nome, salvo outro sinal. O valor indicado aplica-se a partir de 15 km/h a mais.
Bannent den Uertschafte gëllen 50 km/h vum Uertsschëld un, wann näischt anescht do steet. De Betrag gëllt vu 15 km/h ze vill un.
@speedout | 139 | 145 | 2
Outside built-up areas a car may go up to 90 km/h, or less if a sign says so. The amount shown applies from 20 km/h over.
За городом легковой машине можно до 90 км/ч или меньше, если так на знаке. Указанная сумма действует при превышении от 20 км/ч.
Hors agglomération, une voiture roule à 90 km/h au plus, ou moins si un panneau l'indique. Le montant vaut à partir de 20 km/h de trop.
Außerorts darf ein Auto bis 90 km/h fahren, oder weniger laut Schild. Der Betrag gilt ab 20 km/h zu viel.
Fora das localidades um carro pode ir até 90 km/h, ou menos se um sinal o indicar. O valor aplica-se a partir de 20 km/h a mais.
Baussent den Uertschaften däerf en Auto bis 90 km/h fueren, oder manner no Schëld. De Betrag gëllt vun 20 km/h ze vill un.
@speedmw | 139 | 145 | 2
On the motorway: 130 km/h, but 110 km/h in rain or any other precipitation such as snow. The amount shown applies from 25 km/h over.
На автобане 130 км/ч, а в дождь, снег и другие осадки 110 км/ч. Указанная сумма действует при превышении от 25 км/ч.
Sur autoroute : 130 km/h, mais 110 km/h par pluie ou autres précipitations comme la neige. Le montant vaut à partir de 25 km/h de trop.
Auf der Autobahn: 130 km/h, bei Regen oder anderem Niederschlag wie Schnee 110 km/h. Der Betrag gilt ab 25 km/h zu viel.
Na autoestrada: 130 km/h, mas 110 km/h com chuva ou outra precipitação como neve. O valor aplica-se a partir de 25 km/h a mais.
Op der Autobunn: 130 km/h, bei Reen oder anerem Nidderschlag wéi Schnéi 110 km/h. De Betrag gëllt vu 25 km/h ze vill un.
@trailer | 139 | - | -
A car with a trailer is limited to 75 km/h outside built-up areas and 90 km/h on the motorway.
Машине с прицепом за городом можно до 75 км/ч, на автобане до 90 км/ч.
Une voiture avec remorque est limitée à 75 km/h hors agglomération et à 90 km/h sur autoroute.
Ein Auto mit Anhänger darf außerorts 75 km/h und auf der Autobahn 90 km/h fahren.
Um carro com reboque está limitado a 75 km/h fora das localidades e a 90 km/h na autoestrada.
En Auto mat Unhänger däerf baussent den Uertschaften 75 km/h an op der Autobunn 90 km/h fueren.
@tunnel | 139, 141, 157 | - | -
In motorway tunnels: at most 90 km/h, dipped headlights on, no reversing and no U-turn. In slow traffic keep at least 5 metres to the car in front.
В тоннелях автобана: не больше 90 км/ч, ближний свет, никакого заднего хода и разворота. В заторе до машины впереди минимум 5 метров.
Dans les tunnels d'autoroute : 90 km/h au plus, feux de croisement, ni marche arrière ni demi-tour. Au ralenti, 5 mètres au moins.
In Autobahntunneln: höchstens 90 km/h, Abblendlicht, kein Rückwärtsfahren und kein Wenden. Im Stau mindestens 5 Meter Abstand.
Nos túneis de autoestrada: 90 km/h no máximo, médios ligados, sem marcha-atrás nem inversão. Em fila lenta, pelo menos 5 metros.
An den Autobunnstunnellen: héchstens 90 km/h, Ofblendluucht, net réckwäerts fueren an net dréinen. Am Stau op d'mannst 5 Meter Ofstand.
@adapt | 139, 140 | 49 | -
The limit is a maximum for good conditions. You must always be able to stop within the distance you can see.
Ограничение рассчитано на хорошие условия. Нужно всегда успевать остановиться в пределах видимости.
La limite est un maximum par bonnes conditions. Il faut toujours pouvoir s'arrêter dans son champ de visibilité.
Das Limit gilt für gute Bedingungen. Man muss immer innerhalb der Sichtweite anhalten können.
O limite é um máximo para boas condições. É preciso poder parar sempre dentro da distância que se vê.
D'Limitt ass e Maximum fir gutt Konditiounen. Et muss een ëmmer bannent deem stoppe kënnen, wat ee gesäit.
@tooslow | 140 | - | -
Driving far too slowly or braking suddenly without a reason is also forbidden, because it hinders and endangers others.
Ехать без причины слишком медленно или резко тормозить тоже запрещено: это мешает другим и опасно.
Rouler beaucoup trop lentement ou freiner brusquement sans raison est aussi interdit : cela gêne et met en danger.
Grundlos viel zu langsam fahren oder plötzlich bremsen ist ebenfalls verboten, weil es andere gefährdet.
Circular devagar demais ou travar de repente sem motivo também é proibido, porque estorva e cria perigo.
Ouni Grond vill ze lues fueren oder op eemol bremsen ass och verbueden, well et déi aner a Gefor bréngt.
@works | 110, 139 | 145 | 2
At roadworks yellow markings replace the white ones, and the reduced limit on the sign applies. On motorways it is usually 70 km/h.
На ремонте жёлтая разметка главнее белой, и действует сниженная скорость со знака. На автобане это обычно 70 км/ч.
Dans un chantier, le marquage jaune prime sur le blanc et la vitesse réduite du panneau s'applique, souvent 70 km/h sur autoroute.
In Baustellen gehen gelbe Markierungen vor weißen, und das reduzierte Limit gilt, auf der Autobahn meist 70 km/h.
Nas obras, as marcas amarelas valem mais do que as brancas e aplica-se o limite reduzido, em autoestrada geralmente 70 km/h.
Um Chantier ginn déi giel Markéierunge virun de wäissen, an déi reduzéiert Vitess gëllt, op der Autobunn meeschtens 70 km/h.
@distance | 141 | 145 | 2
Outside built-up areas you keep at least 2 seconds to the vehicle in front. Pick a post at the roadside and count.
За городом до машины впереди держат не меньше 2 секунд. Выберите столбик у дороги и посчитайте.
Hors agglomération, on garde au moins 2 secondes avec le véhicule qui précède. Prenez un repère au bord et comptez.
Außerorts hält man mindestens 2 Sekunden Abstand. Suchen Sie einen Punkt am Straßenrand und zählen Sie.
Fora das localidades mantêm-se pelo menos 2 segundos para o veículo da frente. Escolha um ponto na berma e conte.
Baussent den Uertschaften hält een op d'mannst 2 Sekonnen Ofstand. Sicht Iech e Punkt um Bord a zielt.
@orangeplate | 141 | 145 | 2
Behind a vehicle with orange plates, which carries dangerous goods, you keep at least 100 metres outside built-up areas and 50 metres inside.
За машиной с оранжевыми табличками, то есть с опасным грузом, держат не меньше 100 метров за городом и 50 метров в городе.
Derrière un véhicule à panneaux orange (matières dangereuses), on garde 100 mètres hors agglomération et 50 mètres en agglomération.
Hinter Fahrzeugen mit orangen Tafeln (Gefahrgut) hält man außerorts mindestens 100 Meter und innerorts 50 Meter Abstand.
Atrás de um veículo com placas laranja (mercadorias perigosas), mantêm-se 100 metros fora das localidades e 50 metros dentro.
Hannert engem Gefier mat orangë Schëlder (geféierlech Wueren) hält een dobaussen 100 Meter an an der Uertschaft 50 Meter Ofstand.
@cyclist | 125 | 74 | -
When a car overtakes a bicycle it leaves at least 1.5 metres at the side, in town and outside. No room means no overtaking.
Обгоняя велосипед, оставляют сбоку не меньше 1,5 метра, и в городе, и за городом. Нет места, значит, не обгоняем.
Pour dépasser un vélo, on laisse au moins 1,5 mètre sur le côté, en ville comme ailleurs. Pas la place ? On ne dépasse pas.
Beim Überholen eines Fahrrads bleiben mindestens 1,5 Meter Seitenabstand, innerorts wie außerorts. Kein Platz heißt nicht überholen.
Ao ultrapassar uma bicicleta deixam-se pelo menos 1,5 metros de lado, dentro e fora das localidades. Sem espaço, não se ultrapassa.
Wann een e Vëlo iwwerhëlt, léisst een op d'mannst 1,5 Meter op der Säit, an der Stad an dobaussen. Keng Plaz heescht net iwwerhuelen.
@solidline | 110, 126 | - | -
You may not cross a solid line. Where solid and broken lines run side by side, only the line on your side counts.
Сплошную линию пересекать нельзя. Если сплошная и прерывистая идут рядом, важна та, что с вашей стороны.
On ne franchit pas une ligne continue. Si une ligne continue et une discontinue se côtoient, seule compte celle de votre côté.
Eine durchgezogene Linie darf man nicht überfahren. Liegen zwei Linien nebeneinander, zählt nur die auf Ihrer Seite.
Não se pode pisar nem transpor uma linha contínua. Com duas linhas lado a lado, só conta a do seu lado.
Eng duerchgezunne Linn däerf een net iwwerfueren. Leien zwou Linnen niewenteneen, zielt nëmmen déi op Ärer Säit.
@overtake | 126 | 145 | 2
No overtaking where you cannot see far enough, with oncoming traffic, before a crest, at junctions, at level crossings or in a two-way tunnel.
Нельзя обгонять, когда плохо видно или есть встречные, перед вершиной подъёма, на перекрёстке, у переезда и в тоннеле с одной полосой.
Pas de dépassement sans visibilité, face à un véhicule, avant un sommet de côte, aux carrefours, aux passages à niveau ou en tunnel à une voie.
Nicht überholen bei schlechter Sicht, Gegenverkehr, vor Kuppen, an Kreuzungen, Bahnübergängen oder im Tunnel mit einer Spur.
Não se ultrapassa sem visibilidade, com trânsito de frente, antes de uma lomba, em cruzamentos, passagens de nível ou túneis de uma via.
Net iwwerhuelen, wann ee schlecht gesäit, bei Géigeverkéier, virun engem Hiwwel, op Kräizungen, Bunniwwergäng oder am Tunnel mat enger Spuer.
@overtaken | 125 | - | -
When somebody overtakes you, keep to the right and do not accelerate. If somebody has already started to overtake, you do not pull out.
Когда вас обгоняют, держитесь правее и не ускоряйтесь. Если кто-то сзади уже начал обгон, сами не выезжайте.
Quand on vous dépasse, serrez à droite et n'accélérez pas. Si quelqu'un a déjà commencé à dépasser, ne déboîtez pas.
Werden Sie überholt, bleiben Sie rechts und beschleunigen nicht. Hat hinten schon jemand zum Überholen angesetzt, scheren Sie nicht aus.
Quando o ultrapassam, mantenha-se à direita e não acelere. Se alguém atrás já começou a ultrapassar, não saia da via.
Wann een Iech iwwerhëlt, bleift riets a gitt kee Gas. Huet hannen schonn een ugefaangen z'iwwerhuelen, da fuert net eraus.
@passright | 125 | - | -
Overtaking is done on the left. A vehicle that signals left and has moved to the middle to turn is passed on the right.
Обгоняют слева. Но машину, которая показала левый поворот и сместилась к середине, объезжают справа.
On dépasse à gauche. Mais un véhicule qui signale à gauche et s'est placé au milieu pour tourner se dépasse à droite.
Überholt wird links. Wer links blinkt und sich zur Mitte eingeordnet hat, wird rechts überholt.
Ultrapassa-se pela esquerda. Mas quem sinaliza à esquerda e já se encostou ao meio passa-se pela direita.
Iwwerholl gëtt lénks. Wie lénks blénkt a sech schonn an d'Mëtt gestallt huet, gëtt riets iwwerholl.
@keepright | 118, 125 | - | -
After overtaking you return to the right as soon as you can do so without hindering anyone. The left lane is not for staying in.
После обгона возвращаются вправо, как только это никому не мешает. Левая полоса не для постоянной езды.
Après un dépassement, on se rabat à droite dès que possible sans gêner. La voie de gauche n'est pas faite pour y rester.
Nach dem Überholen fährt man wieder nach rechts, sobald es niemanden behindert. Links bleibt man nicht dauerhaft.
Depois de ultrapassar, volta-se à direita assim que possível sem estorvar. A via da esquerda não é para ficar.
Nom Iwwerhuele fiert een nees no riets, soubal et kee stéiert. Op der lénker Spuer bleift een net.
@obstacle | 124, 127 | - | -
If the obstacle is on your side, you let the oncoming traffic through first. If it is on their side, they wait for you.
Если препятствие на вашей стороне, сначала пропускают встречных. Если на их стороне, ждут они.
Si l'obstacle est de votre côté, vous laissez d'abord passer ceux d'en face. S'il est du leur, c'est à eux d'attendre.
Steht das Hindernis auf Ihrer Seite, lassen Sie den Gegenverkehr vor. Steht es auf der anderen, warten die anderen.
Se o obstáculo está do seu lado, deixa passar primeiro quem vem de frente. Se está do lado deles, esperam eles.
Steet den Hindernis op Ärer Säit, loosst Dir de Géigeverkéier vir. Steet en op där anerer, waarden déi aner.
@narrow | 107, 137 | - | -
On a narrow stretch the sign decides. The round sign with a red arrow means you wait, the blue square one means you go first.
На узком участке решает знак. Круглый с красной стрелкой: ждёте вы. Синий квадратный: первым едете вы.
Dans un passage étroit, le panneau décide : rond avec flèche rouge, vous attendez ; carré bleu, vous passez d'abord.
An einer Engstelle entscheidet das Schild: rund mit rotem Pfeil heißt warten, blaues Viereck heißt zuerst fahren.
Numa passagem estreita decide o sinal: redondo com seta vermelha, espera; quadrado azul, passa primeiro.
Op enger enker Plaz decidéiert d'Schëld: ronn mat roudem Feil heescht waarden, bloe Véiereck heescht als Éischte fueren.
@zip | 136 | 74 | -
When a lane ends, cars use both lanes up to the closure and then merge one by one, like a zip.
Когда полоса кончается, едут по обеим до самого сужения, а потом встраиваются по одному, как «молния».
Quand une voie se termine, on utilise les deux jusqu'au bout, puis on se rabat en alternance, comme une fermeture éclair.
Endet eine Spur, nutzt man beide bis zur Engstelle und fädelt sich dann abwechselnd ein, wie beim Reißverschluss.
Quando uma via acaba, usam-se as duas até ao fim e entra-se depois à vez, como um fecho de correr.
Wann eng Spuer ophält, benotzt een déi zwou bis bei d'Verengung a fiert dann ofwiesselnd eran, wéi bei engem Rëssverschloss.
@lanechange | 118, 134 | 74 | -
Before changing lane you check the mirrors and over your shoulder, signal in good time and hinder nobody.
Перед сменой полосы смотрят в зеркала и через плечо, заранее включают поворотник и никому не мешают.
Avant de changer de voie : rétroviseurs, coup d'œil par-dessus l'épaule, clignotant à temps, et on ne gêne personne.
Vor dem Spurwechsel: Spiegel, Schulterblick, rechtzeitig blinken und niemanden behindern.
Antes de mudar de via: espelhos, olhar por cima do ombro, pisca a tempo e sem estorvar ninguém.
Virum Spuerwiessel: Spigelen, Bléck iwwer d'Schëller, zäiteg blénken a kee stéieren.
@merge | 156 | - | -
When joining the motorway you use the acceleration lane and give way. If there really is no gap, you stop at its end.
При въезде на автобан разгоняются на полосе разгона и уступают. Если просвета совсем нет, останавливаются в её конце.
Pour entrer sur l'autoroute, on utilise la voie d'accélération et on cède le passage. Sans espace, on s'arrête au bout.
Beim Auffahren nutzt man die Beschleunigungsspur und lässt den Verkehr vor. Gibt es keine Lücke, hält man an ihrem Ende.
Ao entrar na autoestrada usa-se a via de aceleração e cede-se a passagem. Sem espaço, pára-se no fim dela.
Beim Opfueren op d'Autobunn benotzt een d'Beschleunegungsspuer a léisst déi aner vir. Gëtt et keng Lück, stoppt een um Enn.
@mwexit | 156 | - | -
To leave the motorway you move to the right lane in time and slow down on the deceleration lane, not before it.
Чтобы съехать с автобана, заранее уходят в правую полосу, а тормозят уже на полосе торможения.
Pour quitter l'autoroute, on se place à temps à droite et on ralentit sur la voie de décélération, pas avant.
Zum Abfahren ordnet man sich rechtzeitig rechts ein und bremst erst auf der Verzögerungsspur.
Para sair da autoestrada, coloca-se a tempo na via da direita e abranda-se só na via de desaceleração.
Fir vun der Autobunn erofzefueren, geet een zäiteg op déi riets Spuer a bremst eréischt op der Bremsspuer.
@mwreverse | 156 | - | -
On the motorway and its slip roads you never reverse and never turn round. You take the next exit and come back.
На автобане и его съездах никогда не сдают назад и не разворачиваются. Едут до следующего съезда и возвращаются.
Sur l'autoroute, jamais de marche arrière ni de demi-tour. On prend la sortie suivante et on revient.
Auf der Autobahn fährt man nie rückwärts und wendet nie. Man nimmt die nächste Ausfahrt und kommt zurück.
Na autoestrada nunca se faz marcha-atrás nem inversão. Sai-se na saída seguinte e volta-se.
Op der Autobunn fiert een ni réckwäerts an dréint ni. Et hëlt een déi nächst Sortie a kënnt zréck.
@hatched | 110 | - | -
The striped area between the lanes is closed: you may not drive on it, stop on it or park on it.
Заштрихованный участок между полосами закрыт: по нему нельзя ехать, на нём нельзя стоять.
La zone hachurée entre les voies est interdite : on n'y roule pas, on ne s'y arrête pas.
Die schraffierte Fläche zwischen den Spuren ist gesperrt: nicht befahren, nicht halten, nicht parken.
A zona listada entre as vias está vedada: não se circula nem se pára nela.
Déi gesträifte Fläch tëscht de Spueren ass gespaart: net drop fueren, net drop stoe bleiwen.
@hardshoulder | 156 | - | -
The hard shoulder is only for real emergencies such as a breakdown. A phone call, a rest or a hungry child is not one.
Обочина автобана только для настоящей беды, например поломки. Звонок, отдых или голодный ребёнок не считаются.
La bande d'arrêt d'urgence est réservée aux vraies urgences, comme une panne. Un appel ou une pause n'en sont pas.
Der Pannenstreifen ist nur für echte Notfälle wie eine Panne da. Telefonat oder Pause zählen nicht.
A berma de emergência é só para emergências reais, como uma avaria. Uma chamada ou uma pausa não contam.
De Pannesträif ass nëmme fir richteg Noutfäll wéi eng Pann. En Telefonat oder eng Paus zielt net.
@breakdown | 170, 171 | - | -
With a breakdown: get off the lane, hazard lights on, safety vest on. The triangle goes at least 30 m behind the car, on a motorway 100 m if the hazard lights do not work.
При поломке: убрать машину с полосы, включить аварийку, надеть жилет. Треугольник не ближе 30 м, на автобане 100 м, если аварийка не работает.
En panne : quitter la voie, feux de détresse, gilet. Triangle à 30 m au moins ; sur autoroute à 100 m si les feux de détresse ne marchent pas.
Bei einer Panne: weg von der Spur, Warnblinker an, Weste an. Dreieck mindestens 30 m entfernt, auf der Autobahn 100 m, wenn der Warnblinker ausfällt.
Em avaria: sair da via, quatro piscas, colete. Triângulo a 30 m no mínimo; na autoestrada a 100 m se os quatro piscas não funcionarem.
Bei enger Pann: vun der Spuer erof, Warnblénker un, Gilet un. Den Dräieck op d'mannst 30 m ewech, op der Autobunn 100 m, wann de Warnblénker net geet.
@corridor | 156 | 145 | 2
As soon as traffic slows down, a free corridor is formed: the left lane moves to the left, all the others to the right, even onto the hard shoulder.
Как только движение замедляется, оставляют коридор для спасателей: левый ряд прижимается влево, все остальные вправо, можно на обочину.
Dès que ça ralentit, on forme un couloir de secours : la voie de gauche serre à gauche, les autres à droite, même sur la bande d'arrêt d'urgence.
Sobald der Verkehr stockt, bildet man die Rettungsgasse: linke Spur nach links, alle anderen nach rechts, auch auf den Pannenstreifen.
Assim que o trânsito abranda, forma-se um corredor: a via da esquerda encosta à esquerda, as outras à direita, até na berma.
Soubal de Verkéier stockt, mécht een d'Rettungsgaass: déi lénks Spuer no lénks, all déi aner no riets, och op de Pannesträif.
@corridoruse | 156 | 145 | 2
Only rescue, police, recovery and road service vehicles with their lights on use the corridor. It stays open until traffic flows again.
По коридору едут только спасатели, полиция, эвакуаторы и дорожные службы с маячками. Он остаётся открытым, пока пробка не поедет.
Seuls les secours, la police, les dépanneuses et les services routiers y passent. Le couloir reste ouvert jusqu'à la reprise du trafic.
Nur Rettung, Polizei, Abschlepp- und Straßendienst mit Blinklicht fahren dort. Die Gasse bleibt offen, bis der Verkehr wieder fließt.
Só socorro, polícia, reboques e serviços da estrada passam ali. O corredor fica aberto até o trânsito voltar a andar.
Nëmme Rettung, Police, Ofschleppdéngscht a Stroossendéngscht fueren do duerch. D'Gaass bleift op, bis et nees leeft.
@jamhazard | 171 | - | -
When you reach the end of a traffic jam and have to slow down or stop, you switch on the hazard lights to warn those behind.
Подъезжая к концу пробки и тормозя, включают аварийку, чтобы предупредить задних.
En arrivant sur un bouchon qui oblige à ralentir ou à s'arrêter, on allume les feux de détresse pour prévenir ceux qui suivent.
Wer auf ein Stauende auffährt und bremsen muss, schaltet den Warnblinker ein, um die Hinteren zu warnen.
Ao chegar ao fim de uma fila e ter de abrandar, ligam-se os quatro piscas para avisar quem vem atrás.
Wann een un d'Enn vun engem Stau kënnt a bremse muss, mécht een de Warnblénker un, fir déi hannendrun ze warnen.
@lanesignal | 109, 156bis | - | -
A red cross above a lane closes it: leave it in time. A green arrow opens it, and that can also be the hard shoulder.
Красный крест над полосой закрывает её: уходите заранее. Зелёная стрелка открывает, и так могут открыть даже обочину.
Une croix rouge ferme la voie : quittez-la à temps. Une flèche verte l'ouvre, parfois même la bande d'arrêt d'urgence.
Ein rotes Kreuz sperrt die Spur: rechtzeitig verlassen. Ein grüner Pfeil öffnet sie, manchmal sogar den Pannenstreifen.
Uma cruz vermelha fecha a via: saia a tempo. Uma seta verde abre-a, por vezes até a berma.
E rout Kräiz spaart d'Spuer: zäiteg erausfueren. E grénge Feil mécht se op, heiansdo souguer de Pannesträif.
@fuel | 156 | - | -
You must always have enough fuel or charge to reach the next station. Running dry on the motorway is not an excuse for stopping there.
Топлива или заряда всегда должно хватать до следующей заправки. Пустой бак не оправдывает остановку на автобане.
Il faut toujours assez de carburant ou de charge pour atteindre la prochaine station. Une panne sèche n'excuse pas l'arrêt.
Kraftstoff oder Ladung müssen immer bis zur nächsten Station reichen. Ein leerer Tank entschuldigt keinen Halt.
É preciso ter sempre combustível ou carga para chegar ao próximo posto. Ficar sem combustível não é desculpa para parar.
Et muss een ëmmer genuch Sprit oder Stroum bis bei déi nächst Statioun hunn. En eidelen Tank ass keng Entschëllegung.
@emergency | 137 | 74 | -
When blue lights and a siren approach, you pull over and stop if necessary, even if you would otherwise have priority.
Когда приближаются синие маячки с сиреной, прижимаются к краю и при необходимости останавливаются, даже имея преимущество.
À l'approche de feux bleus et d'une sirène, on se range et on s'arrête au besoin, même si l'on avait la priorité.
Nähern sich Blaulicht und Sirene, fährt man zur Seite und hält notfalls an, selbst wenn man Vorfahrt hätte.
Quando se aproximam luzes azuis e sirene, encosta-se e pára-se se for preciso, mesmo tendo prioridade.
Wa Bloluucht a Sireen kommen, fiert een op d'Säit a stoppt, wann et néideg ass, och wann ee Virfaart hätt.
@buspull | 137 | - | -
In built-up areas you slow down or stop so that a bus signalling at its stop can pull out.
В населённом пункте притормаживают или останавливаются, чтобы автобус с включённым поворотником отъехал от остановки.
En agglomération, on ralentit ou on s'arrête pour laisser repartir le bus qui met son clignotant à l'arrêt.
Innerorts bremst man oder hält an, damit ein blinkender Bus von der Haltestelle abfahren kann.
Nas localidades abranda-se ou pára-se para deixar sair o autocarro que sinaliza na paragem.
An den Uertschafte bremst een oder stoppt, fir datt de Bus, deen um Arrêt blénkt, erausfuere kann.
@schoolbus | 139, 171 | - | -
A school bus puts on its hazard lights while children get on and off. You slow right down and expect a child to step out.
Школьный автобус включает аварийку, пока дети входят и выходят. Сильно сбавьте скорость: ребёнок может выбежать.
Le bus scolaire allume ses feux de détresse pendant la montée et la descente. Ralentissez fortement : un enfant peut surgir.
Der Schulbus schaltet beim Ein- und Aussteigen den Warnblinker ein. Fahren Sie sehr langsam: Ein Kind kann auftauchen.
O autocarro escolar liga os quatro piscas enquanto as crianças entram e saem. Abrande bem: pode surgir uma criança.
De Schoulbus mécht de Warnblénker un, wann d'Kanner an- an ausklammen. Fuert ganz lues: et kann e Kand erauskommen.
@busstop | 139, 140 | - | -
You pass a bus at its stop slowly and with plenty of room. People often step out in front of it.
Стоящий на остановке автобус проезжают медленно и с запасом сбоку. Из-за него часто выходят люди.
On passe un bus à l'arrêt lentement et avec de la marge : des gens surgissent souvent devant lui.
An einem haltenden Bus fährt man langsam und mit viel Abstand vorbei. Oft treten Leute davor hervor.
Passa-se por um autocarro parado devagar e com boa distância: muitas vezes saem pessoas à frente dele.
Laanscht e Bus um Arrêt fiert ee lues a mat vill Plaz. Dacks kommen do Leit virdrun eraus.
@buslane | 107 | - | -
A bus lane is for buses and the vehicles named on the sign. Being in a hurry or stuck in traffic does not open it to you.
Автобусная полоса только для автобусов и тех, кто указан на знаке. Спешка и пробка не дают права по ней ехать.
Une voie de bus est réservée aux bus et aux véhicules indiqués sur le panneau. L'embouteillage n'y donne pas droit.
Eine Busspur ist für Busse und die auf dem Schild genannten Fahrzeuge. Ein Stau gibt Ihnen kein Recht darauf.
A via BUS é para autocarros e para os veículos indicados no sinal. O engarrafamento não lhe dá esse direito.
D'Busspuer ass fir Bussen a fir déi Gefierer, déi um Schëld stinn. E Stau gëtt Iech kee Recht drop.
@carpool | 107, 156bis | - | -
Where a sign opens a lane to car sharing, it also shows how many people must be in the car. With fewer you stay out.
Если знак открывает полосу для совместных поездок, на нём указано, сколько людей должно быть в машине. Меньше, значит, нельзя.
Si un panneau ouvre une voie au covoiturage, il indique le nombre minimal d'occupants. En dessous, on n'y va pas.
Öffnet ein Schild eine Spur für Fahrgemeinschaften, nennt es die Mindestzahl an Personen. Mit weniger bleibt man draußen.
Se um sinal abre uma via à partilha de carro, indica também o número mínimo de ocupantes. Com menos, não se entra.
Wann e Schëld eng Spuer fir Covoiturage opmécht, steet drop, wéi vill Leit am Auto musse sinn. Mat manner bleift een eraus.
@tramlane | 107 | - | -
The tram lane is for trams only. The tram cannot steer around you, so even a short stop on the tracks is out of the question.
Трамвайная полоса только для трамваев. Объехать вас трамвай не может, поэтому на рельсах нельзя стоять даже минуту.
La voie du tram est réservée au tram. Il ne peut pas vous contourner : pas d'arrêt sur les rails, même bref.
Die Tramspur gehört der Tram. Sie kann nicht ausweichen, deshalb darf man auch nicht kurz auf den Gleisen stehen.
A via do elétrico é só para o elétrico. Ele não o pode contornar, por isso nem uma paragem curta nos carris.
D'Tramsspuer ass nëmme fir den Tram. Hie kann net auswäichen, dofir och net kuerz op de Schinne stoe bleiwen.
@tramturn | 123, 136 | 145 | 2
When you turn across tram tracks or a bus lane, the tram or bus going straight on goes first. It may come from behind you.
Поворачивая через рельсы или автобусную полосу, пропускают трамвай или автобус, который идёт прямо. Он может ехать и сзади.
En tournant à travers les rails ou une voie de bus, on laisse passer le tram ou le bus qui va tout droit. Il peut venir de derrière.
Wer über Gleise oder eine Busspur abbiegt, lässt Tram oder Bus geradeaus vor. Sie können auch von hinten kommen.
Ao virar por cima dos carris ou da via BUS, passa primeiro o elétrico ou autocarro que segue em frente. Pode vir de trás.
Wann een iwwer d'Schinnen oder d'Busspuer ofbéit, geet den Tram oder de Bus vir, dee riichtaus fiert. E kann och vun hanne kommen.
@tramcross | 107, 138 | - | -
This sign warns of a crossing with a tram line. You look both ways and only drive onto the tracks if you can clear them at once.
Знак предупреждает о пересечении с трамвайной линией. Смотрят в обе стороны и въезжают на рельсы, только если сразу с них съедут.
Ce panneau annonce une voie de tram. On regarde des deux côtés et on ne s'engage que si l'on peut dégager aussitôt.
Das Schild warnt vor einer Tramlinie. Man schaut nach beiden Seiten und fährt nur auf die Gleise, wenn man sie sofort räumen kann.
O sinal avisa de uma linha de elétrico. Olha-se para os dois lados e só se avança se der para sair logo dos carris.
D'Schëld warnt virun enger Tramslinn. Et kuckt een op béid Säiten a fiert nëmmen drop, wann een direkt nees erof kann.
@tramlight | 109 | - | -
White or pale yellow bar signals are only for trams and buses. You follow the ordinary red, orange and green lights.
Белые и бледно-жёлтые сигналы в виде полосок только для трамваев и автобусов. Вы смотрите на обычный светофор.
Les signaux blancs ou jaune clair ne concernent que les trams et les bus. Vous suivez le feu tricolore ordinaire.
Weiße oder hellgelbe Signale gelten nur für Trams und Busse. Für Sie zählt die normale Ampel.
Os sinais brancos ou amarelo-claros são só para elétricos e autocarros. O seu é o semáforo normal.
Wäiss oder hellgiel Signaler si just fir Tram a Bus. Fir Iech zielt déi normal Luucht.
@rail | 137 | - | -
With a red light, flashing or not, or with barriers moving or closed, nobody drives onto a level crossing.
На красный сигнал, мигающий или нет, и при движущихся или закрытых барьерах на переезд не выезжают.
Feu rouge, clignotant ou fixe, barrières en mouvement ou fermées : personne ne s'engage sur le passage à niveau.
Bei rotem Licht, blinkend oder nicht, und bei bewegten oder geschlossenen Schranken fährt niemand auf den Bahnübergang.
Com luz vermelha, intermitente ou fixa, ou barreiras em movimento ou fechadas, ninguém entra na passagem de nível.
Bei rouder Luucht, blénkend oder net, a bei Barrièren, déi sech beweegen oder zou sinn, fiert keen op de Bunniwwergank.
@railqueue | 137, 138 | - | -
You drive onto a level crossing only if there is room behind it. If a train comes, the tracks must be cleared at once.
На переезд въезжают, только если за ним есть место. Если идёт поезд, рельсы нужно освободить немедленно.
On ne s'engage sur le passage à niveau que s'il y a de la place derrière. À l'approche d'un train, on dégage aussitôt les voies.
Auf den Bahnübergang fährt man nur, wenn dahinter Platz ist. Kommt ein Zug, müssen die Gleise sofort frei werden.
Só se entra na passagem de nível se houver lugar do outro lado. Se vier um comboio, é preciso libertar logo a linha.
Op de Bunniwwergank fiert ee just, wann dohanner Plaz ass. Kënnt en Zuch, mussen d'Schinnen direkt fräi sinn.
@parkcross | 164, 166 | - | -
On a crossing and within 5 metres before and after it you may neither stop nor park: a parked car hides people.
На переходе и ближе 5 метров до и после него нельзя ни останавливаться, ни парковаться: машина закрывает людей.
Sur un passage et à moins de 5 mètres avant et après, ni arrêt ni stationnement : la voiture cache les piétons.
Auf einem Übergang und 5 Meter davor und dahinter darf man weder halten noch parken: Das Auto verdeckt Fußgänger.
Numa passadeira e a menos de 5 metros antes e depois não se pára nem se estaciona: o carro esconde os peões.
Op engem Iwwergang a 5 Meter virdrun an dohanner däerf een net stoppen an net parken: den Auto verstoppt d'Leit.
@parkcorner | 166 | - | -
You park at least 5 metres from the corner of a junction, so that others can see and buses can turn.
Парковаться можно не ближе 5 метров от угла перекрёстка, чтобы другим было видно, а автобус мог повернуть.
On se gare à 5 mètres au moins de l'angle d'un carrefour, pour la visibilité et pour laisser tourner les bus.
Geparkt wird mindestens 5 Meter von der Kreuzungsecke, damit andere sehen und Busse abbiegen können.
Estaciona-se a pelo menos 5 metros da esquina do cruzamento, para haver visibilidade e os autocarros virarem.
Et parkt een op d'mannst 5 Meter vum Eck vun der Kräizung, fir datt déi aner gesinn an de Bus dréine kann.
@parkstop | 164, 166 | - | -
Within 12 metres of a bus or tram stop sign you may not stop or park, unless markings say otherwise.
Ближе 12 метров от знака остановки автобуса или трамвая нельзя останавливаться и парковаться, если разметка не говорит другое.
À moins de 12 mètres d'un arrêt de bus ou de tram, ni arrêt ni stationnement, sauf marquage contraire.
Näher als 12 Meter an einer Bus- oder Tramhaltestelle darf man nicht halten oder parken, außer die Markierung erlaubt es.
A menos de 12 metros de uma paragem de autocarro ou elétrico não se pára nem se estaciona, salvo marcação contrária.
Manner wéi 12 Meter vun engem Bus- oder Tramsarrêt däerf een net stoppen oder parken, ausser d'Markéierung erlaabt et.
@parkbad | 164, 166 | - | -
Pavements, cycle lanes, garage entrances and a second row are never a parking space. Hazard lights do not change that.
Тротуар, велополоса, въезд в гараж и второй ряд не парковка. Аварийка этого не меняет.
Trottoirs, voies cyclables, entrées de garage et double file ne sont jamais des places. Les feux de détresse n'y changent rien.
Gehwege, Radwege, Garageneinfahrten und die zweite Reihe sind nie Parkplätze. Auch nicht mit Warnblinker.
Passeios, ciclovias, entradas de garagem e segunda fila nunca são lugares. Os quatro piscas não mudam nada.
Trottoiren, Vëlosweeër, Garagenafaarten an déi zweet Rei sinn ni eng Parkplaz. De Warnblénker ännert näischt.
@disabled | 107 | 145 | -
Spaces for disabled people are only for those with the valid card, and only while that person is travelling with you.
Места для людей с инвалидностью только для тех, у кого есть действующая карта, и только когда этот человек едет с вами.
Les places pour personnes handicapées sont réservées aux titulaires d'une carte valable, quand cette personne est du voyage.
Behindertenparkplätze sind nur für Inhaber eines gültigen Ausweises, und nur wenn diese Person mitfährt.
Os lugares para pessoas com deficiência são só para quem tem cartão válido, e quando essa pessoa viaja consigo.
Plaze fir Leit mat Handicap si just fir déi mat enger gülteger Kaart, an nëmmen, wann déi Persoun matfiert.
@disc | 167bis | - | -
You set the disc to the half-hour mark that follows your arrival. You may not move it forward later without driving away.
Диск ставят на ближайшую получасовую отметку после приезда. Потом передвигать стрелку, не уезжая, нельзя.
On règle le disque sur la demi-heure qui suit l'arrivée. Interdit de le changer ensuite sans déplacer la voiture.
Die Scheibe stellt man auf die halbe Stunde, die auf die Ankunft folgt. Nachstellen ohne Wegfahren ist verboten.
O disco marca a meia hora que se segue à chegada. É proibido mudá-lo depois sem deslocar o carro.
D'Scheif stellt een op déi hallef Stonn, déi no der Arrivée kënnt. Duerno verstellen, ouni fortzefueren, ass verbueden.
@nopark | 107, 110 | 24 | -
A solid yellow line at the kerb, a zigzag line or the sign with one red bar forbids parking. Letting someone get out quickly is allowed there.
Сплошная жёлтая линия у бордюра, зигзаг и знак с одной красной чертой запрещают стоянку. Быстро высадить человека там можно.
Une ligne jaune continue au bord, une ligne en zigzag ou le panneau à une barre rouge interdit de stationner. Déposer quelqu'un reste permis.
Eine gelbe Linie am Bordstein, eine Zickzacklinie oder das Schild mit einem roten Strich verbietet das Parken. Kurz aussteigen lassen ist erlaubt.
Uma linha amarela contínua no lancil, uma linha em ziguezague ou o sinal com uma barra proíbe estacionar. Deixar sair alguém é permitido.
Eng giel Linn um Trottoirsbord, eng Zickzacklinn oder d'Schëld mat engem roude Strëch verbitt d'Parken. Ee séier erausloossen ass erlaabt.
@nostop | 107, 164 | 49 | -
The sign with a red cross forbids any stop, even for a few seconds. On bridges and in tunnels stopping is forbidden without a sign.
Знак с красным крестом запрещает любую остановку, даже на секунды. На мостах и в тоннелях нельзя и без знака.
Le panneau à croix rouge interdit tout arrêt, même de quelques secondes. Sur les ponts et en tunnel, c'est interdit sans panneau.
Das Schild mit rotem Kreuz verbietet jedes Halten, auch für Sekunden. Auf Brücken und in Tunneln gilt das auch ohne Schild.
O sinal com cruz vermelha proíbe qualquer paragem, mesmo de segundos. Em pontes e túneis é proibido mesmo sem sinal.
D'Schëld mat roudem Kräiz verbitt all Stoppen, och fir e puer Sekonnen. Op Brécken an an Tunnelle gëllt dat och ouni Schëld.
@parkhow | 164, 165 | - | -
You park on the right, facing the direction of travel, as far from the middle as possible, and leave 1 metre in front and behind.
Паркуются справа по ходу движения, как можно дальше от середины, и оставляют по метру спереди и сзади.
On se gare à droite, dans le sens de la marche, le plus loin possible du milieu, avec 1 mètre libre devant et derrière.
Geparkt wird rechts in Fahrtrichtung, möglichst weit von der Mitte, mit 1 Meter Platz vorne und hinten.
Estaciona-se à direita, no sentido da marcha, o mais longe possível do meio, com 1 metro livre à frente e atrás.
Et parkt ee riets an der Fuerrichtung, sou wäit wéi méiglech vun der Mëtt, mat 1 Meter fräi vir an hannen.
@parkplaces | 166, 167 | - | -
No parking in front of school entrances, in delivery bays or on the carriageway of a state road outside built-up areas. Living in a vehicle on the street is forbidden too.
Нельзя парковаться у входа в школу, на месте для разгрузки и на проезжей части государственной дороги за городом. Жить в машине на улице тоже нельзя.
Pas de stationnement devant une école, sur une place « livraisons » ni sur la chaussée d'une route d'État hors agglomération. Loger dans un véhicule dans la rue est interdit.
Kein Parken vor Schuleingängen, auf Lieferzonen oder auf der Fahrbahn einer Staatsstraße außerorts. Auch das Wohnen im Fahrzeug auf der Straße ist verboten.
Não se estaciona à porta de escolas, em lugares de cargas nem na faixa de uma estrada nacional fora das localidades. Também é proibido morar num veículo na rua.
Net parke viru Schoulentréeën, op Liwwerplazen oder op der Fuerbunn vun enger Staatsstrooss dobaussen. Och an engem Gefier op der Strooss wunnen ass verbueden.
@door | 169 | - | -
Before opening the door you check the mirror and look back. A cyclist cannot avoid a door that opens suddenly.
Перед тем как открыть дверь, смотрят в зеркало и назад. Велосипедист не увернётся от внезапно открытой двери.
Avant d'ouvrir la portière, on regarde le rétroviseur et derrière soi. Un cycliste ne peut pas éviter une portière soudaine.
Vor dem Öffnen der Tür schaut man in den Spiegel und nach hinten. Ein Radfahrer kann nicht mehr ausweichen.
Antes de abrir a porta, olha-se para o espelho e para trás. Um ciclista não consegue evitar uma porta repentina.
Ier een d'Dier opmécht, kuckt een an de Spigel an no hannen. E Vëlosfuerer kann net méi auswäichen.
@phone | 170bis | 250 | 4
At the wheel you may not hold or touch a phone, not even at a red light. Calls only through the car's own hands-free system, navigation only in a holder.
За рулём телефон нельзя держать и трогать даже на красном. Звонки только через громкую связь машины, навигатор только в держателе.
Au volant, on ne tient ni ne touche son téléphone, même au feu rouge. Appels par le mains libres du véhicule, navigation dans un support.
Am Steuer darf man das Handy weder halten noch bedienen, auch nicht bei Rot. Telefonieren nur über die Freisprechanlage, Navi nur in der Halterung.
Ao volante não se segura nem se mexe no telemóvel, nem no semáforo vermelho. Chamadas só pelo mãos-livres do carro, navegação só num suporte.
Um Steier däerf een den Handy net halen an net upaken, och net bei Rout. Telefonéieren just iwwer d'Fräisprechanlag vum Auto, Navi just an enger Halterung.
@headphones | 170bis | - | -
Anything that keeps you from hearing traffic is forbidden. A single earpiece in one ear for talking is allowed.
Всё, что мешает слышать дорогу, запрещено. Можно только один наушник в одном ухе для разговора.
Tout ce qui empêche d'entendre la circulation est interdit. Seule une oreillette à une oreille, pour communiquer, est permise.
Alles, was das Hören des Verkehrs stört, ist verboten. Erlaubt ist nur ein Ohrhörer an einem Ohr zum Sprechen.
É proibido tudo o que impede de ouvir o trânsito. Só é permitido um auricular num ouvido, para comunicar.
Alles, wat verhënnert, de Verkéier ze héieren, ass verbueden. Erlaabt ass just en Écouteur an engem Ouer fir ze schwätzen.
@belt | 160bis | 145 | 2
Everyone wears a seat belt in every seat that has one, on every trip, as soon as the car moves.
Ремень пристёгивают все, на каждом месте, где он есть, в любой поездке, как только машина тронулась.
Tout le monde attache sa ceinture à chaque place équipée, à chaque trajet, dès que la voiture roule.
Alle schnallen sich an, auf jedem Platz mit Gurt, bei jeder Fahrt, sobald das Auto rollt.
Todos usam cinto em cada lugar que o tenha, em cada viagem, assim que o carro anda.
Jiddereen deet de Gurt un, op all Plaz mat Gurt, op all Rees, soubal den Auto rullt.
@childseat | 160bis | 145 | 2
Under 3 years always in a child seat. From 3 to 17 years a child under 1.50 m also needs an approved seat or booster. Height decides, not age.
До 3 лет всегда в автокресле. От 3 до 17 лет при росте ниже 1,50 м тоже нужно кресло или бустер. Решает рост, а не возраст.
Avant 3 ans, toujours un siège enfant. De 3 à 17 ans, en dessous de 1,50 m, il faut aussi un siège homologué. C'est la taille qui compte.
Unter 3 Jahren immer im Kindersitz. Von 3 bis 17 Jahren braucht man unter 1,50 m ebenfalls einen zugelassenen Sitz. Die Größe entscheidet.
Até aos 3 anos sempre na cadeira. Dos 3 aos 17 anos, com menos de 1,50 m, também é preciso uma cadeira homologada. Conta a altura.
Ënner 3 Joer ëmmer am Kannersëtz. Vun 3 bis 17 Joer brauch een ënner 1,50 m och en zougeloossene Sëtz. D'Gréisst zielt, net den Alter.
@airbag | 160bis | 145 | 2
A rear-facing baby seat may only go on the front seat if the airbag there is switched off. An airbag would hit the seat with great force.
Кресло против хода движения можно ставить вперёд, только если подушка безопасности отключена. Иначе она с силой ударит по креслу.
Un siège dos à la route n'est permis à l'avant que si l'airbag est désactivé. Sinon, il frapperait le siège violemment.
Ein rückwärtsgerichteter Sitz darf nur nach vorne, wenn der Airbag abgeschaltet ist. Sonst trifft er den Sitz mit voller Wucht.
Uma cadeira virada para trás só pode ir à frente com o airbag desligado. Senão, este bate na cadeira com muita força.
E Sëtz géint d'Fuerrichtung däerf just no vir, wann den Airbag ausgeschalt ass. Soss schléit en mat voller Kraaft op de Sëtz.
@alcohol | - | 145 | 2
The limit is 0.5 g per litre of blood. For new drivers in their two-year trial period, under-18s and professional drivers it is 0.2.
Предел 0,5 промилле. Для новичков в двухлетний испытательный срок, водителей до 18 лет и профессиональных водителей 0,2.
La limite est de 0,5 ‰. Pour les conducteurs en période de stage de deux ans, les moins de 18 ans et les professionnels : 0,2 ‰.
Die Grenze liegt bei 0,5 Promille. Für Fahranfänger in der zweijährigen Probezeit, unter 18-Jährige und Berufsfahrer bei 0,2.
O limite é 0,5 ‰. Para condutores nos dois anos de estágio, menores de 18 anos e profissionais é 0,2 ‰.
D'Limitt ass 0,5 Promill. Fir nei Chaufferen an der zweejäreger Prouwzäit, ënner 18 Joer a Beruffschaufferen ass et 0,2.
@fit | 140 | - | -
You drive only when you are fit to. Alcohol, some medicines and tiredness slow your reactions. In Luxembourg buses, trains and the tram are free.
За руль садятся только в хорошем состоянии. Алкоголь, некоторые лекарства и усталость замедляют реакцию. Автобусы, поезда и трамвай в Люксембурге бесплатные.
On ne conduit que si l'on en est capable. Alcool, certains médicaments et fatigue ralentissent. Au Luxembourg, bus, trains et tram sont gratuits.
Man fährt nur, wenn man dazu fähig ist. Alkohol, manche Medikamente und Müdigkeit machen langsam. In Luxemburg sind Bus, Zug und Tram gratis.
Só se conduz em boas condições. Álcool, certos medicamentos e cansaço atrasam as reações. No Luxemburgo, autocarros, comboios e elétrico são grátis.
Et fiert een nëmmen, wann ee fit ass. Alkohol, verschidde Medikamenter a Middegkeet maache lues. Zu Lëtzebuerg si Bus, Zuch an Tram gratis.
@winter | 160 | 74 | -
On ice, packed snow, slush or frost a car needs winter tyres, wherever it is registered. No date is fixed: the state of the road decides.
На гололёде, укатанном или талом снеге и инее нужны зимние шины, где бы машина ни была зарегистрирована. Даты нет, решает состояние дороги.
Sur verglas, neige tassée ou fondante et givre, il faut des pneus hiver, quel que soit le pays d'immatriculation. Pas de date : c'est la route qui décide.
Bei Glatteis, Schneeglätte, Matsch oder Reif braucht man Winterreifen, egal wo das Auto zugelassen ist. Kein Datum: Der Straßenzustand entscheidet.
Com gelo, neve calcada ou a derreter e geada são precisos pneus de inverno, seja qual for a matrícula. Não há data: decide o estado da estrada.
Bei Glatäis, festgefuerenem Schnéi, Matsch oder Reif brauch ee Wanterpneuen, egal wou den Auto ugemellt ass. Et gëtt keen Datum: d'Strooss decidéiert.
@tread | . | 145 | 2
The main grooves of a car tyre must be at least 1.6 mm deep. Below that the tyre cannot push the water away.
Глубина основных канавок шины легковой машины должна быть не меньше 1,6 мм. Иначе шина не отводит воду.
Les rainures principales d'un pneu de voiture doivent avoir au moins 1,6 mm. En dessous, le pneu n'évacue plus l'eau.
Die Hauptrillen eines Autoreifens müssen mindestens 1,6 mm tief sein. Darunter leitet der Reifen das Wasser nicht mehr ab.
Os sulcos principais do pneu de um carro devem ter pelo menos 1,6 mm. Abaixo disso, o pneu já não escoa a água.
D'Haaptrille vun engem Autospneu mussen op d'mannst 1,6 mm déif sinn. Drënner dréckt de Pneu d'Waasser net méi ewech.
@equipment | 49 | 74 | -
Every car must carry a warning triangle and at least one safety vest. Keep the vest within reach, not under the luggage.
В каждой машине должны быть знак аварийной остановки и минимум один светоотражающий жилет. Жилет держите под рукой, а не под багажом.
Chaque voiture doit avoir un triangle et au moins un gilet de sécurité. Gardez le gilet à portée de main.
Jedes Auto muss ein Warndreieck und mindestens eine Warnweste haben. Die Weste gehört in Reichweite.
Cada carro tem de levar um triângulo e pelo menos um colete refletor. Guarde o colete à mão.
All Auto muss en Dräieck an op d'mannst ee Sécherheetsgilet hunn. Haalt de Gilet a Reechwäit.
@dip | 144 | - | -
High beam is dipped before you meet somebody, and also when you follow a vehicle closely: it dazzles them in the mirror.
Дальний свет переключают на ближний заранее перед встречными и когда едут близко за кем-то: он слепит через зеркало.
On passe en feux de croisement avant de croiser quelqu'un et quand on suit un véhicule de près : on l'éblouit dans le rétroviseur.
Fernlicht wird abgeblendet, bevor man jemandem begegnet, und auch hinter einem anderen Fahrzeug: Es blendet im Spiegel.
Passa-se a médios antes de cruzar alguém e também ao seguir um veículo de perto: encandeia-o pelo espelho.
D'Fernluucht blennt een of, ier een engem entgéintkënnt, an och, wann een no hannert engem fiert: et blennt am Spigel.
@foglights | 144 | - | -
In fog you drive with dipped beam, not high beam. The red rear fog light only goes on when you see less than 50 metres.
В тумане едут с ближним светом, а не с дальним. Красный задний противотуманный фонарь включают, только если видно меньше чем на 50 метров.
Dans le brouillard : feux de croisement, pas feux de route. Le feu rouge arrière antibrouillard seulement si l'on voit à moins de 50 mètres.
Im Nebel fährt man mit Abblendlicht, nicht mit Fernlicht. Die rote Nebelschlussleuchte nur bei weniger als 50 Metern Sicht.
No nevoeiro usam-se médios, não máximos. A luz vermelha de nevoeiro traseira só com menos de 50 metros de visibilidade.
Am Niwwel fiert ee mat Ofblendluucht, net mat Fernluucht. Déi rout Niwwelluucht hannen just, wann ee manner wéi 50 Meter gesäit.
@lights | 144, 157 | - | -
Dipped headlights go on at dusk, at dawn, in tunnels and whenever the weather makes it hard to see. Daytime running lights are not enough.
Ближний свет включают в сумерках, на рассвете, в тоннелях и когда из-за погоды плохо видно. Дневных огней мало.
Les feux de croisement s'allument au crépuscule, à l'aube, en tunnel et par mauvaise visibilité. Les feux de jour ne suffisent pas.
Abblendlicht gehört in der Dämmerung, im Tunnel und bei schlechter Sicht an. Tagfahrlicht reicht nicht.
Os médios ligam-se ao anoitecer, ao amanhecer, nos túneis e com má visibilidade. As luzes diurnas não chegam.
D'Ofblendluucht mécht een un, wann et däischter gëtt, am Tunnel a bei schlechter Siicht. D'Dagesluucht geet net duer.
@horn | 132 | - | -
In built-up areas you sound the horn only when there is immediate danger, by day and by night.
В населённом пункте сигналят только при прямой опасности, и днём, и ночью.
En agglomération, on ne klaxonne qu'en cas de danger imminent, de jour comme de nuit.
Innerorts hupt man nur bei unmittelbarer Gefahr, am Tag wie in der Nacht.
Nas localidades só se buzina em caso de perigo iminente, de dia e de noite.
An den Uertschaften tut een nëmmen, wann direkt Gefor besteet, am Dag an an der Nuecht.
@startoff | 134, 137 | - | -
When you pull out, reverse or turn round you signal in time and give way to everyone who is already moving.
Трогаясь с места, сдавая назад или разворачиваясь, вовремя включают поворотник и уступают всем, кто уже едет.
Pour démarrer, reculer ou faire demi-tour, on signale à temps et on cède le passage à tous ceux qui roulent.
Beim Anfahren, Rückwärtsfahren oder Wenden blinkt man rechtzeitig und lässt alle vor, die schon fahren.
Ao arrancar, recuar ou inverter a marcha, sinaliza-se a tempo e cede-se a todos os que já circulam.
Beim Fortfueren, Réckwäertsfueren oder Dréine blénkt een zäiteg a léisst jiddereen vir, deen scho fiert.
@roundabout | 107, 136 | 145 | 2
Most entries to a roundabout have a give-way sign, so the traffic inside goes first. Without that sign, priority to the right applies even inside the circle.
На въезде в круг почти всегда стоит знак «уступи», и первыми едут те, кто в круге. Без этого знака и в круге действует помеха справа.
À l'entrée d'un rond-point, il y a presque toujours un « cédez le passage » : ceux du giratoire passent d'abord. Sans ce panneau, c'est la priorité à droite.
An der Einfahrt steht fast immer „Vorfahrt gewähren“: Wer im Kreis ist, fährt zuerst. Ohne dieses Schild gilt auch im Kreis rechts vor links.
Na entrada da rotunda há quase sempre um sinal de cedência: quem está dentro passa primeiro. Sem ele, vale a prioridade à direita, mesmo na rotunda.
Bei der Afaart an de Rond-point steet bal ëmmer e Virfaartsschëld: wien dran ass, fiert als Éischten. Ouni dat Schëld gëllt och am Krees riets virun lénks.
@rbexit | 134 | 74 | -
In a roundabout you signal right before your exit, once you have passed the one before it. No left signal is needed when entering.
В круге включают правый поворотник перед своим съездом, когда проехали предыдущий. Левый на въезде не нужен.
Dans un rond-point, on met le clignotant à droite avant de sortir, après avoir passé la sortie précédente. Pas de clignotant à gauche en entrant.
Im Kreisverkehr blinkt man vor der eigenen Ausfahrt rechts, nach der vorherigen. Links blinken beim Einfahren ist nicht nötig.
Na rotunda sinaliza-se à direita antes de sair, depois de passar a saída anterior. Não é preciso pisca à esquerda ao entrar.
Am Rond-point blénkt ee riets virun der eegener Sortie, wann een d'Sortie virdru passéiert huet. Beim Erafueren net lénks blénken.
@accident | 171 | - | 4
After any damage you stay and give your details, or call the police on 113. Driving away is hit-and-run. If someone is hurt: secure the place, call 112, help.
После любого повреждения остаются и сообщают свои данные или звонят в полицию 113. Уехать значит скрыться с места ДТП. Если есть раненые: обезопасить место, звонить 112, помогать.
Après un dégât, on reste et on donne ses coordonnées, ou on appelle la police au 113. Partir est un délit de fuite. Des blessés ? Protéger, appeler le 112, aider.
Nach jedem Schaden bleibt man und gibt seine Daten an oder ruft die Polizei 113. Wegfahren ist Fahrerflucht. Bei Verletzten: absichern, 112 rufen, helfen.
Depois de qualquer dano, fica-se e dão-se os dados, ou liga-se à polícia 113. Ir embora é fuga. Com feridos: proteger o local, ligar 112, ajudar.
No all Schued bleift een do a gëtt seng Donnéeën, oder et rifft een d'Police um 113. Fortfuere ass Fluchtdelikt. Bei Verletzten: ofsécheren, 112 ruffen, hëllefen.
@convoy | 138 | - | -
You may not cut through a group of schoolchildren with a guide, a funeral procession, a parade or a cycle race.
Нельзя разрывать группу школьников с сопровождающим, похоронную процессию, шествие и велогонку.
Il est interdit de couper un groupe d'écoliers accompagné, un cortège funèbre, une procession ou une course cycliste.
Eine geführte Schülergruppe, einen Trauerzug, einen Umzug oder ein Radrennen darf man nicht durchschneiden.
É proibido cortar um grupo de alunos acompanhado, um cortejo fúnebre, uma procissão ou uma corrida de bicicletas.
Et däerf een eng Grupp Schoulkanner mat Begleedung, en Doudenzuch, eng Prozessioun oder eng Vëloscourse net duerchbriechen.
@animals | 140 | - | -
If an animal on the road is frightened, you slow down, give it room or stop. Behind one wild animal there is often a second.
Если животное на дороге пугается, сбавляют скорость, отъезжают или останавливаются. За одним диким зверем часто бежит второй.
Si un animal prend peur, on ralentit, on s'écarte ou on s'arrête. Derrière un animal sauvage, il y en a souvent un autre.
Erschrickt ein Tier, fährt man langsamer, weicht aus oder hält an. Hinter einem Wildtier kommt oft ein zweites.
Se um animal se assusta, abranda-se, afasta-se ou pára-se. Atrás de um animal selvagem vem muitas vezes outro.
Wann en Déier Angscht kritt, fiert ee méi lues, wäicht aus oder stoppt. Hannert engem Wëlldéier kënnt dacks en zweet.
@engine | 170 | - | -
Whenever you leave the wheel you switch the engine off and secure the car so that it cannot roll away.
Каждый раз, выходя из-за руля, глушат двигатель и фиксируют машину, чтобы она не покатилась.
Dès qu'on quitte le volant, on coupe le moteur et on immobilise la voiture pour qu'elle ne roule pas.
Verlässt man das Steuer, stellt man den Motor ab und sichert das Auto gegen Wegrollen.
Sempre que se deixa o volante, desliga-se o motor e imobiliza-se o carro para não descair.
All Kéier, wann een d'Steier verléisst, mécht een de Motor aus a séchert den Auto, fir datt en net fortrullt.
@lanearrows | 110 | - | -
Arrows on the road are an order: you follow the direction of the lane you are in. If it is the wrong one, you correct your route later.
Стрелки на асфальте обязательны: едут туда, куда показывает ваша полоса. Ошиблись, значит, исправите маршрут дальше.
Les flèches au sol sont obligatoires : on suit la direction de sa voie. En cas d'erreur, on corrige l'itinéraire plus loin.
Pfeile auf der Fahrbahn sind Pflicht: Man folgt der Richtung seiner Spur. Falsch eingeordnet? Später korrigieren.
As setas no chão são obrigatórias: segue-se a direção da via onde se está. Se se enganou, corrige mais à frente.
D'Feiler op der Strooss si Flicht: et fiert een dohin, wou seng Spuer higeet. Falsch? Da korrigéiert ee méi spéit.
@noentry | 107 | 145 | 2
Signs count, not the navigation. The red disc with a white bar means you may not enter from this side.
Главное знаки, а не навигатор. Красный круг с белой полосой означает: с этой стороны въезжать нельзя.
Ce sont les panneaux qui comptent, pas le GPS. Le disque rouge à barre blanche interdit d'entrer de ce côté.
Es zählen die Schilder, nicht das Navi. Die rote Scheibe mit weißem Balken verbietet die Einfahrt von dieser Seite.
Contam os sinais, não o GPS. O disco vermelho com barra branca proíbe entrar por este lado.
Et zielen d'Schëlder, net den Navi. Déi rout Scheif mam wäisse Balken heescht, datt een hei net erafuere däerf.
@view | 140 | - | -
You must see clearly on every side before you move off. A small hole scraped in the ice is not enough.
Прежде чем ехать, нужно хорошо видеть во все стороны. Маленького окошка во льду недостаточно.
Avant de partir, il faut bien voir de tous les côtés. Un petit trou gratté dans la glace ne suffit pas.
Vor dem Losfahren muss man nach allen Seiten gut sehen. Ein kleines Guckloch im Eis reicht nicht.
Antes de arrancar é preciso ver bem para todos os lados. Um buraquinho raspado no gelo não chega.
Ier ee fortfiert, muss een op all Säite gutt gesinn. E klengt Lach am Äis geet net duer.
`;
