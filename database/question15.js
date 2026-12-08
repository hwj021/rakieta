/* Pytanie 15: Wymień markę samochodu
   Format odpowiedzi: "Nazwa|punkty|alias1;alias2" (im więcej punktów, tym rzadsza odpowiedź) */
registerQuestion(15,{
e:"🚗",
q:"Wymień markę samochodu",
d:[
// —— 最知名/最容易被想到 (1–20 pkt) ——
"Toyota|1",
"Volkswagen|2|vw",
"Skoda|3|škoda;skoda",
"Ford|4",
"Opel|5",
"BMW|6",
"Audi|7",
"Mercedes|8|mercedes-benz;mercedes benz",
"Renault|9",
"Fiat|10",
"Peugeot|11",
"Citroen|12|citroën",
"Hyundai|13",
"Kia|14",
"Nissan|15",
"Honda|16",
"Mazda|17",
"Seat|18",
"Dacia|19",
"Volvo|20",

// —— 常见品牌/中端主流 (21–45 pkt) ——
"Suzuki|21",
"Mitsubishi|23",
"Chevrolet|25",
"Jeep|27",
"Subaru|29",
"Lexus|31",
"Land Rover|33",
"Jaguar|35",
"Alfa Romeo|37",
"Mini|39",
"Cupra|41",
"Tesla|43",
"MG|45",

// —— 豪华/超跑/高性能 (46–70 pkt) ——
"Porsche|46",
"Ferrari|48",
"Lamborghini|50",
"Maserati|52",
"Bentley|54",
"Rolls-Royce|56|rolls royce",
"Aston Martin|58",
"McLaren|60",
"Bugatti|62",
"Lotus|64",
"Maybach|66",
"Koenigsegg|68",
"Pagani|70",

// —— 中国品牌（波兰市场在售，含电动车）(71–95 pkt) ——
"BYD|71",
"Omoda|73",
"Jaecoo|75",
"Chery|77",
"Geely|79",
"Leapmotor|81",
"BAIC|83",
"Forthing|85",
"Bestune|87",
"Hongqi|89",
"GAC|91",
"Jetour|93",
"Exlantix|95",
"Maxus|97|saic maxus",
"XPeng|99|xpeng motors",

// —— 美国/其他常见但不算烂大街 (100–118 pkt) ——
"Cadillac|100",
"Chrysler|102",
"Dodge|104",
"Ram|106",
"Lincoln|108",
"Buick|110",
"Pontiac|112",
"Mercury|114",
"Hummer|116",
"Rivian|118",
"Lucid|120",

// —— 欧洲小众/已停产/冷门 (121–138 pkt) ——
"Saab|121",
"Smart|123",
"Lancia|125",
"Daihatsu|127",
"Infiniti|129",
"Acura|131",
"Ssangyong|133",
"Polestar|135",
"Alpine|137",
"Donkervoort|139",

// —— 波兰本土品牌 / 历史品牌 (140–155 pkt) ——
"FSO|140|fabryka samochodów osobowych",
"FSC|142|fabryka samochodów ciężarowych",
"WSK|144|wytwórnia sprzętu komunikacyjnego",
"FSO Polonez|146|polonez",           // 品牌+车型的历史标识，保留作为品牌别称
"FSO Warszawa|148|warszawa",         // 历史品牌标识
"Syrena|150",
"Żuk|152|zuk",
"Nysa|154",
"Tarpan|156",
"Mikrus|158",

// —— 俄罗斯/苏联品牌 (159–170 pkt) ——
"Lada|159",
"VAZ|161|avtovaz;awtovaz",
"UAZ|163|uljanowsk",
"GAZ|165|gorkowski",
"Moskwicz|167|moskvich",
"Zaporożec|169|zaporozec",

// —— 乌克兰品牌 (171–180 pkt) ——
"ZAZ|171|zaporizkyj awtomobilnyj zawod",
"KrAZ|173|kremenczug",
"Bogdan|175|bohdan",
"LAZ|177|lwowski",
"Eurocar|179|eurocar",

// —— 极冷门/车迷限定 / 极小众 (181–190 pkt) ——
"Venturi|181",
"Huet|183|huet automobiles",
"Autozam|185",
"Bufori|187",
"Mitsuoka|189|光岡",
"Wiesmann|191",
"Spyker|193",
"Izera|195"
]});