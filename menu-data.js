// Зимне-весеннее меню Лепельского района, 2026/27. Порции для VI–VIII классов.
// sourceRow — номер строки исходного XLS соответствующего варианта.
// notes — дополнительные строки выхода без названия блюда.
const schoolMenu = [
  [ // Вариант 1
    { // День 1
      breakfast: [
        { id: "sausage", name: "Колбасные изделия отварные", grams: 100, kcal: 202, protein: 11.5, fat: 16.7, carbs: 1.5, image: "kolbasnye-otvarnye.webp", sourceRow: 9 },
        { id: "pasta", name: "Макароны с сыром", grams: 110, kcal: 163, protein: 5.7, fat: 6.1, carbs: 21.2, image: "makarony-s-syrom.webp", sourceRow: 10 },
        { id: "tea", name: "Чай с лимоном", grams: 200, kcal: 59, protein: 0.2, fat: 0.1, carbs: 15.2, image: "chai-limon.webp", sourceRow: 11 },
        { id: "vegetables", name: "Овощи порционные", grams: 50, kcal: 7, protein: 0.4, fat: 0.1, carbs: 1.3, image: "ovoshchi-portsionnye.webp", sourceRow: 12 },
        { id: "cookies", name: "Кондитерское изделие (печенье)", grams: 30, kcal: 125.3, protein: 2.4, fat: 3.6, carbs: 22.7, image: "pechene.webp", sourceRow: 13 },
      ],
      lunch: [
        { id: "peas", name: "Овощи порционные (консервированный горошек)", grams: 75, kcal: 10.5, protein: 0.6, fat: 0.2, carbs: 2, image: "goroshek-konserv.webp", sourceRow: 16, sourceName: "Овощи порционные (горошек конс.)" },
        { id: "shchi", name: "Щи домашние", grams: 200, kcal: 72, protein: 1.6, fat: 3.8, carbs: 7.2, image: "shchi-domashnie.webp", sourceRow: 17 },
        { id: "sour-cream", name: "Сметана к щам", grams: 8, kcal: 1, protein: 1, fat: 1, carbs: 1, image: "smetana.webp", sourceRow: 18, sourceName: "со сметаной" },
        { id: "porridge", name: "Каша вязкая", grams: 150, kcal: 136, protein: 2.1, fat: 4.1, carbs: 22.4, image: "kasha-vyazkaya.webp", sourceRow: 19 },
        { id: "bifshteks", name: "Бифштекс рубленый нежный", grams: 70, kcal: 250.6, protein: 11, fat: 21.9, carbs: 1.1, image: "bifshteks-rublenyi.webp", sourceRow: 20 },
        { id: "juice", name: "Сок", grams: 200, kcal: 120, protein: 1.4, fat: 0.2, carbs: 26.4, image: "sok.webp", sourceRow: 21 },
        { id: "wheat-bread", name: "Хлеб пшеничный", grams: 35, kcal: 94.5, protein: 3.7, fat: 1.3, carbs: 17.4, image: "khleb-pshenichnyi.webp", sourceRow: 22 },
        { id: "rye-bread", name: "Хлеб ржаной", grams: 35, kcal: 60.9, protein: 2.3, fat: 0.6, carbs: 11.8, image: "khleb-rzhanoi.webp", sourceRow: 23 },
      ],
      snack: [
        { id: "bun", name: "Булочка", grams: 60, kcal: 190.8, protein: 4.3, fat: 5.7, carbs: 30.7, image: "bulochka.webp", sourceRow: 26 },
        { id: "apple-compote", name: "Компот из свежих яблок", grams: 200, kcal: 88, protein: 0.2, fat: 0.2, carbs: 21.8, image: "kompot-yabloko.webp", sourceRow: 27, sourceName: "Компот из свежих плодов (яблок)" },
      ],
    },
    { // День 2
      breakfast: [
        { id: "v1-d2-breakfast-r32", name: "Запеканка из творога", grams: 90, kcal: 208.8, protein: 19.5, fat: 6.8, carbs: 14.9, image: "zapekanka-tvorog.webp", sourceRow: 32 },
        { id: "v1-d2-breakfast-r33", name: "Сметана", grams: 15, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 33, sourceName: "со сметаной" },
        { id: "v1-d2-breakfast-r34", name: "Бутерброд с сыром", grams: 45, kcal: 151.9, protein: 6.4, fat: 8.9, carbs: 10.9, image: "buterbrod-syr.webp", sourceRow: 34 },
        { id: "v1-d2-breakfast-r35", name: "Какао \"Чебурашка\"", grams: 200, kcal: 144.4, protein: 5.2, fat: 4.5, carbs: 21.2, image: "kakao-cheburashka.webp", sourceRow: 35 },
      ],
      lunch: [
        { id: "v1-d2-lunch-r38", name: "Суп картофельный с фасолью", grams: 200, kcal: 92, protein: 2.3, fat: 3.7, carbs: 11.7, image: "sup-kartofelnyi-fasol.webp", sourceRow: 38 },
        { id: "v1-d2-lunch-r39", name: "Салат из белокочанной капусты с морковью с м/р", grams: 75, kcal: 75.8, protein: 2, fat: 3.8, carbs: 8.5, image: "salat-kapusta-morkov.webp", sourceRow: 39 },
        { id: "v1-d2-lunch-r40", name: "Жаркое по-домашнему", grams: 60, kcal: 411.6, protein: 15.4, fat: 28.7, carbs: 22.6, image: "zharkoe-domashnee.webp", sourceRow: 40 },
        { id: "v1-d2-lunch-r42", name: "Компот из сухофруктов \"Школьный\"", grams: 200, kcal: 72, protein: 0.4, fat: 0.1, carbs: 18.2, image: "kompot-sukhofrukty.webp", sourceRow: 42 },
        { id: "v1-d2-lunch-r43", name: "Хлеб пшеничный", grams: 25, kcal: 67.5, protein: 2.6, fat: 0.9, carbs: 12.4, image: "khleb-pshenichnyi.webp", sourceRow: 43 },
        { id: "v1-d2-lunch-r44", name: "Хлеб ржаной", grams: 25, kcal: 43.5, protein: 1.6, fat: 0.3, carbs: 8.4, image: "khleb-rzhanoi.webp", sourceRow: 44 },
      ],
      snack: [
        { id: "v1-d2-snack-r47", name: "Молочный или кисломолочный напиток", grams: 200, kcal: 100, protein: 5.6, fat: 4.6, carbs: 9, image: "napitok-molochnyi.webp", sourceRow: 47 },
        { id: "v1-d2-snack-r48", name: "Пицца \"Школьная с сыром\"", grams: 80, kcal: 243.5, protein: 7.3, fat: 11.9, carbs: 26.8, image: "pitstsa-shkolnaya-syr.webp", sourceRow: 48 },
      ],
      notes: [
        { meal: "lunch", grams: 150, sourceRow: 41, afterDishId: "v1-d2-lunch-r40" },
      ],
    },
    { // День 3
      breakfast: [
        { id: "v1-d3-breakfast-r53", name: "Оладьи", grams: 150, kcal: 381, protein: 11.9, fat: 11, carbs: 71.4, image: "oladi.webp", sourceRow: 53 },
        { id: "v1-d3-breakfast-r54", name: "Повидло", grams: 10, kcal: null, protein: null, fat: null, carbs: null, image: "povidlo.webp", sourceRow: 54, sourceName: "с повидлом" },
        { id: "v1-d3-breakfast-r55", name: "Кофейный напиток с молоком", grams: 200, kcal: 96, protein: 1.4, fat: 1, carbs: 20.2, image: "kofeinyi-napitok-moloko.webp", sourceRow: 55 },
        { id: "v1-d3-breakfast-r56", name: "Фрукты свежие (груши)", grams: 200, kcal: 94, protein: 0.8, fat: 0.8, carbs: 19.6, image: "grusha.webp", sourceRow: 56 },
      ],
      lunch: [
        { id: "v1-d3-lunch-r59", name: "Салат \"Студенческий\"", grams: 75, kcal: 103.5, protein: 2.6, fat: 7.9, carbs: 5.7, image: "salat-studencheskii.webp", sourceRow: 59 },
        { id: "v1-d3-lunch-r60", name: "Суп крестьянский с крупой", grams: 200, kcal: 90, protein: 1.8, fat: 3.4, carbs: 13.2, image: "sup-krestyanskii-krupa.webp", sourceRow: 60 },
        { id: "v1-d3-lunch-r61", name: "Сметана", grams: 8, kcal: 1, protein: 1, fat: 1, carbs: 1, image: "smetana.webp", sourceRow: 61, sourceName: "со сметаной" },
        { id: "v1-d3-lunch-r62", name: "Пюре картофельное", grams: 150, kcal: 138, protein: 3.2, fat: 5, carbs: 20.1, image: "pyure-kartofelnoe.webp", sourceRow: 62 },
        { id: "v1-d3-lunch-r63", name: "Филе птицы запеченное \"Вкусное\"", grams: 100, kcal: 190, protein: 28, fat: 8.5, carbs: 0.3, image: "file-ptitsa-vkusnoe.webp", sourceRow: 63 },
        { id: "v1-d3-lunch-r64", name: "Напиток лимонный", grams: 200, kcal: 80, protein: 0.1, fat: 0, carbs: 19.8, image: "napitok-limonnyi.webp", sourceRow: 64 },
        { id: "v1-d3-lunch-r65", name: "Булочка", grams: 50, kcal: 159, protein: 3.6, fat: 4.8, carbs: 25.6, image: "bulochka.webp", sourceRow: 65 },
        { id: "v1-d3-lunch-r66", name: "Хлеб ржаной", grams: 20, kcal: 34.8, protein: 1.3, fat: 0.2, carbs: 6.7, image: "khleb-rzhanoi.webp", sourceRow: 66 },
      ],
      snack: [
        { id: "v1-d3-snack-r69", name: "Кисель из клюквенного припаса", grams: 200, kcal: 111.7, protein: 0.1, fat: 0, carbs: 28, image: "kisel-klyukva.webp", sourceRow: 69 },
        { id: "v1-d3-snack-r70", name: "Кондитерское изделие (печенье)", grams: 40, kcal: 167.1, protein: 3.2, fat: 4.8, carbs: 30.3, image: "pechene.webp", sourceRow: 70 },
      ],
    },
    { // День 4
      breakfast: [
        { id: "v1-d4-breakfast-r75", name: "Омлет натуральный", grams: 115, kcal: 174.8, protein: 10.9, fat: 13.8, carbs: 1.8, image: "omlet-naturalnyi.webp", sourceRow: 75 },
        { id: "v1-d4-breakfast-r76", name: "Чай с сахаром", grams: 200, kcal: 56, protein: 0.2, fat: 0.1, carbs: 15, image: "chai-sakhar.webp", sourceRow: 76 },
        { id: "v1-d4-breakfast-r77", name: "Бутерброд с сыром", grams: 40, kcal: 135, protein: 5.7, fat: 7.9, carbs: 9.7, image: "buterbrod-syr.webp", sourceRow: 77 },
        { id: "v1-d4-breakfast-r78", name: "Кондитерское изделие (зефир)", grams: 40, kcal: 130.4, protein: 0.5, fat: 0, carbs: 32, image: "zefir.webp", sourceRow: 78 },
      ],
      lunch: [
        { id: "v1-d4-lunch-r81", name: "Салат \"Розовый\"", grams: 75, kcal: 127.5, protein: 4.2, fat: 11.1, carbs: 2.7, image: "salat-rozovyi.webp", sourceRow: 81 },
        { id: "v1-d4-lunch-r82", name: "Рассольник \"Школьный\"", grams: 200, kcal: 89.2, protein: 1.5, fat: 4.6, carbs: 10.2, image: "rassolnik-shkolnyi.webp", sourceRow: 82 },
        { id: "v1-d4-lunch-r83", name: "Сметана", grams: 8, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 83, sourceName: "со сметаной" },
        { id: "v1-d4-lunch-r84", name: "Каша вязкая", grams: 150, kcal: 136, protein: 2.1, fat: 4.1, carbs: 22.4, image: "kasha-vyazkaya.webp", sourceRow: 84 },
        { id: "v1-d4-lunch-r85", name: "Биточек \"Кураж\"", grams: 70, kcal: 164.2, protein: 13.4, fat: 11.2, carbs: 3.2, image: "bitochki-kurazh.webp", sourceRow: 85 },
        { id: "v1-d4-lunch-r86", name: "Компот из свежих плодов", grams: 200, kcal: 90, protein: 0.2, fat: 0.2, carbs: 21.8, image: "kompot-svezhie-plody.webp", sourceRow: 86 },
        { id: "v1-d4-lunch-r87", name: "Хлеб пшеничный", grams: 30, kcal: 81, protein: 4.7, fat: 1.1, carbs: 14.9, image: "khleb-pshenichnyi.webp", sourceRow: 87 },
        { id: "v1-d4-lunch-r88", name: "Хлеб ржаной", grams: 35, kcal: 60.9, protein: 2.3, fat: 0.4, carbs: 11.8, image: "khleb-rzhanoi.webp", sourceRow: 88 },
      ],
      snack: [
        { id: "v1-d4-snack-r91", name: "Молочный или кисломолочный напиток", grams: 200, kcal: 100, protein: 5.6, fat: 4.6, carbs: 9, image: "napitok-molochnyi.webp", sourceRow: 91 },
        { id: "v1-d4-snack-r92", name: "Сырники из творога", grams: 80, kcal: 184.2, protein: 17.8, fat: 8.5, carbs: 18.5, image: "syrniki-tvorog.webp", sourceRow: 92 },
        { id: "v1-d4-snack-r93", name: "Сметана", grams: 10, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 93, sourceName: "со сметаной" },
      ],
    },
    { // День 5
      breakfast: [
        { id: "v1-d5-breakfast-r98", name: "Котлеты \"Классные\"", grams: 75, kcal: 145.7, protein: 11.8, fat: 6.2, carbs: 10.5, image: "kotlety-klassnye.webp", sourceRow: 98 },
        { id: "v1-d5-breakfast-r99", name: "Макаронные изделия отварные", grams: 100, kcal: 120, protein: 3.4, fat: 2.9, carbs: 20.2, image: "makarony-otvarnye.webp", sourceRow: 99 },
        { id: "v1-d5-breakfast-r100", name: "Овощи порционные (консервированный горошек)", grams: 50, kcal: 7, protein: 0.4, fat: 0.1, carbs: 1.3, image: "goroshek-konserv.webp", sourceRow: 100, sourceName: "Овощи порционные (горошек консерв.)" },
        { id: "v1-d5-breakfast-r101", name: "Чай с лимоном", grams: 200, kcal: 59, protein: 0.2, fat: 0.1, carbs: 15.2, image: "chai-limon.webp", sourceRow: 101 },
        { id: "v1-d5-breakfast-r102", name: "Фрукты свежие (груши)", grams: 200, kcal: 94, protein: 0.8, fat: 0.8, carbs: 19.6, image: "grusha.webp", sourceRow: 102 },
        { id: "v1-d5-breakfast-r103", name: "Хлеб ржаной", grams: 40, kcal: 69.6, protein: 2.7, fat: 0.4, carbs: 13.5, image: "khleb-rzhanoi.webp", sourceRow: 103 },
      ],
      lunch: [
        { id: "v1-d5-lunch-r106", name: "Салат \"Чайка\"", grams: 75, kcal: 204.8, protein: 9.9, fat: 17.6, carbs: 1.8, image: "salat-chaika.webp", sourceRow: 106 },
        { id: "v1-d5-lunch-r107", name: "Борщ с капустой и картофелем", grams: 200, kcal: 86, protein: 1.6, fat: 4.6, carbs: 9.4, image: "borshch-kapusta-kartofel.webp", sourceRow: 107 },
        { id: "v1-d5-lunch-r108", name: "Сметана", grams: 8, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 108, sourceName: "со сметаной" },
        { id: "v1-d5-lunch-r109", name: "Котлета рыбная \"Фантазия\"", grams: 60, kcal: 124.2, protein: 9.7, fat: 7.6, carbs: 4.5, image: "kotleta-rybnaya-fantaziya.webp", sourceRow: 109 },
        { id: "v1-d5-lunch-r110", name: "Пюре картофельное", grams: 150, kcal: 138, protein: 3.2, fat: 5, carbs: 20.1, image: "pyure-kartofelnoe.webp", sourceRow: 110 },
        { id: "v1-d5-lunch-r111", name: "Напиток \"Дюшес\"", grams: 200, kcal: 71.6, protein: 0.2, fat: 0.1, carbs: 17.6, image: "napitok-dyushes.webp", sourceRow: 111 },
        { id: "v1-d5-lunch-r112", name: "Хлеб пшеничный", grams: 30, kcal: 81, protein: 4.7, fat: 1.1, carbs: 14.9, image: "khleb-pshenichnyi.webp", sourceRow: 112 },
        { id: "v1-d5-lunch-r113", name: "Хлеб ржаной", grams: 30, kcal: 52.2, protein: 2, fat: 0.3, carbs: 10.1, image: "khleb-rzhanoi.webp", sourceRow: 113 },
      ],
      snack: [
        { id: "v1-d5-snack-r116", name: "Сок", grams: 200, kcal: 120, protein: 1.4, fat: 0.2, carbs: 26.4, image: "sok.webp", sourceRow: 116 },
        { id: "v1-d5-snack-r117", name: "Кондитерские изделия (зефир)", grams: 20, kcal: 83.5, protein: 1.5, fat: 2.4, carbs: 14.9, image: "zefir.webp", sourceRow: 117 },
        { id: "v1-d5-snack-r118", name: "Фрукты", grams: 200, kcal: 86, protein: 1.5, fat: 0.4, carbs: 16.3, image: "frukty.webp", sourceRow: 118 },
      ],
    },
    { // День 6
      breakfast: [
        { id: "v1-d6-breakfast-r123", name: "Каша вязкая молочная овсяная \"Геркулес\"", grams: 250, kcal: 298.9, protein: 5.8, fat: 8.5, carbs: 26.4, image: "kasha-gerkules.webp", sourceRow: 123 },
        { id: "v1-d6-breakfast-r124", name: "Чай с апельсином", grams: 200, kcal: 46.7, protein: 0.2, fat: 0.1, carbs: 11.5, image: "chai-apelsin.webp", sourceRow: 124 },
        { id: "v1-d6-breakfast-r125", name: "Закрытый бутерброд с мясными гастр. прод.", grams: 75, kcal: 183, protein: 7.2, fat: 6.1, carbs: 24.4, image: "sendvich-myaso.webp", sourceRow: 125 },
      ],
      lunch: [
        { id: "v1-d6-lunch-r128", name: "Овощи порционные (консервированный горошек)", grams: 70, kcal: 9.8, protein: 0.6, fat: 0.1, carbs: 1.8, image: "goroshek-konserv.webp", sourceRow: 128, sourceName: "Овощи порционные (горошек конс.)" },
        { id: "v1-d6-lunch-r129", name: "Суп картофельный \"Домашний новый\"", grams: 200, kcal: 142, protein: 5.8, fat: 4.2, carbs: 20.2, image: "sup-domashnii-novyi.webp", sourceRow: 129 },
        { id: "v1-d6-lunch-r130", name: "Гуляш из свинины", grams: 50, kcal: 254, protein: 11.4, fat: 20.9, carbs: 5.1, image: "gulyash-svinina.webp", sourceRow: 130 },
        { id: "v1-d6-lunch-r132", name: "Макаронные изделия отварные", grams: 100, kcal: 120, protein: 3.4, fat: 2.9, carbs: 20.2, image: "makarony-otvarnye.webp", sourceRow: 132 },
        { id: "v1-d6-lunch-r133", name: "Сок", grams: 200, kcal: 120, protein: 1.4, fat: 0.2, carbs: 26.4, image: "sok.webp", sourceRow: 133 },
        { id: "v1-d6-lunch-r134", name: "Хлеб пшеничный", grams: 25, kcal: 67.5, protein: 2.6, fat: 0.9, carbs: 12.4, image: "khleb-pshenichnyi.webp", sourceRow: 134 },
        { id: "v1-d6-lunch-r135", name: "Хлеб ржаной", grams: 25, kcal: 43.5, protein: 1.6, fat: 0.4, carbs: 8.4, image: "khleb-rzhanoi.webp", sourceRow: 135 },
      ],
      snack: [
        { id: "v1-d6-snack-r138", name: "Молочный или кисломолочный напиток", grams: 200, kcal: 100, protein: 5.6, fat: 4.6, carbs: 9, image: "napitok-molochnyi.webp", sourceRow: 138 },
        { id: "v1-d6-snack-r139", name: "Кондитерское изделие (зефир)", grams: 20, kcal: 86.9, protein: 0.1, fat: 0.1, carbs: 21.3, image: "zefir.webp", sourceRow: 139 },
        { id: "v1-d6-snack-r140", name: "Фрукты", grams: 200, kcal: 86, protein: 1.8, fat: 0.4, carbs: 16.2, image: "frukty.webp", sourceRow: 140 },
      ],
      notes: [
        { meal: "lunch", grams: 50, sourceRow: 131, afterDishId: "v1-d6-lunch-r130" },
      ],
    },
    { // День 7
      breakfast: [
        { id: "v1-d7-breakfast-r145", name: "Суфле рыбное", grams: 70, kcal: 102.9, protein: 11.1, fat: 5.1, carbs: 2.9, image: "sufle-rybnoe.webp", sourceRow: 145 },
        { id: "v1-d7-breakfast-r146", name: "Пюре картофельное", grams: 150, kcal: 138, protein: 3.2, fat: 5, carbs: 20.1, image: "pyure-kartofelnoe.webp", sourceRow: 146 },
        { id: "v1-d7-breakfast-r147", name: "Овощи порционные (огурец конс.)", grams: 50, kcal: 7, protein: 0.4, fat: 0.1, carbs: 1.3, image: "ogurets-konserv.webp", sourceRow: 147 },
        { id: "v1-d7-breakfast-r148", name: "Хлеб ржаной", grams: 40, kcal: 104.5, protein: 2.5, fat: 0.7, carbs: 92.8, image: "khleb-rzhanoi.webp", sourceRow: 148 },
        { id: "v1-d7-breakfast-r149", name: "Фрукты (яблоки)", grams: 200, kcal: 94, protein: 0.8, fat: 0.8, carbs: 19.6, image: "yabloko.webp", sourceRow: 149 },
        { id: "v1-d7-breakfast-r150", name: "Чай с сахаром", grams: 200, kcal: 56, protein: 0.2, fat: 0.1, carbs: 15, image: "chai-sakhar.webp", sourceRow: 150 },
      ],
      lunch: [
        { id: "v1-d7-lunch-r153", name: "Салат \"Цыпленок\"", grams: 70, kcal: 190, protein: 5.1, fat: 16.3, carbs: 2.4, image: "salat-tsyplenok.webp", sourceRow: 153 },
        { id: "v1-d7-lunch-r154", name: "Щи из свежей капусты с картофелем", grams: 200, kcal: 80, protein: 1.8, fat: 4.8, carbs: 7.2, image: "shchi-kapusta-kartofel.webp", sourceRow: 154 },
        { id: "v1-d7-lunch-r155", name: "Сметана", grams: 8, kcal: 1, protein: 1, fat: 1, carbs: 1, image: "smetana.webp", sourceRow: 155, sourceName: "со сметаной" },
        { id: "v1-d7-lunch-r156", name: "Каша вязкая", grams: 150, kcal: 196.5, protein: 3.5, fat: 4.2, carbs: 36.3, image: "kasha-vyazkaya.webp", sourceRow: 156 },
        { id: "v1-d7-lunch-r157", name: "Шницель \"Нежный\"", grams: 70, kcal: 158.6, protein: 14.6, fat: 9.9, carbs: 2.4, image: "shnitsel-nezhnyi.webp", sourceRow: 157 },
        { id: "v1-d7-lunch-r158", name: "Напиток лимонный", grams: 200, kcal: 80, protein: 0.1, fat: 0, carbs: 19.8, image: "napitok-limonnyi.webp", sourceRow: 158 },
        { id: "v1-d7-lunch-r159", name: "Хлеб пшеничный", grams: 25, kcal: 67.5, protein: 2.6, fat: 0.9, carbs: 12.4, image: "khleb-pshenichnyi.webp", sourceRow: 159 },
        { id: "v1-d7-lunch-r160", name: "Хлеб ржаной", grams: 25, kcal: 43.5, protein: 1.6, fat: 0.4, carbs: 8.4, image: "khleb-rzhanoi.webp", sourceRow: 160 },
      ],
      snack: [
        { id: "v1-d7-snack-r163", name: "Молочный или кисломолочный напиток", grams: 200, kcal: 100, protein: 5.6, fat: 4.6, carbs: 9, image: "napitok-molochnyi.webp", sourceRow: 163 },
        { id: "v1-d7-snack-r164", name: "Сырники из творога", grams: 80, kcal: 184.2, protein: 17.8, fat: 8.5, carbs: 18.5, image: "syrniki-tvorog.webp", sourceRow: 164 },
        { id: "v1-d7-snack-r165", name: "Сметана", grams: 10, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 165, sourceName: "со сметаной" },
      ],
    },
    { // День 8
      breakfast: [
        { id: "v1-d8-breakfast-r170", name: "Омлет с сыром", grams: 110, kcal: 200.2, protein: 13.5, fat: 15.5, carbs: 1.9, image: "omlet-syr.webp", sourceRow: 170 },
        { id: "v1-d8-breakfast-r171", name: "Бутерброд с маслом", grams: 35, kcal: 145, protein: 1.7, fat: 11.1, carbs: 9.8, image: "buterbrod-maslo.webp", sourceRow: 171 },
        { id: "v1-d8-breakfast-r172", name: "Какао с молоком", grams: 200, kcal: 134, protein: 3.6, fat: 2.8, carbs: 23.4, image: "kakao-s-molokom.webp", sourceRow: 172 },
      ],
      lunch: [
        { id: "v1-d8-lunch-r175", name: "Суп картофельный с крупой", grams: 200, kcal: 90, protein: 1.8, fat: 3.4, carbs: 13.2, image: "sup-kartofelnyi-krupa.webp", sourceRow: 175 },
        { id: "v1-d8-lunch-r176", name: "Котлеты из птицы \"Оригинальные\"", grams: 100, kcal: 190, protein: 17.4, fat: 23.6, carbs: 8.8, image: "kotlety-ptitsa-originalnye.webp", sourceRow: 176 },
        { id: "v1-d8-lunch-r177", name: "Капуста тушеная", grams: 150, kcal: 114, protein: 3.6, fat: 4.8, carbs: 14.3, image: "kapusta-tushenaya.webp", sourceRow: 177 },
        { id: "v1-d8-lunch-r178", name: "Сок", grams: 200, kcal: 120, protein: 1.4, fat: 0.2, carbs: 26.4, image: "sok.webp", sourceRow: 178 },
        { id: "v1-d8-lunch-r179", name: "Булочка", grams: 60, kcal: 162, protein: 6.6, fat: 2.2, carbs: 29.8, image: "bulochka.webp", sourceRow: 179 },
        { id: "v1-d8-lunch-r180", name: "Хлеб ржаной", grams: 40, kcal: 69.6, protein: 2.6, fat: 0.7, carbs: 13.5, image: "khleb-rzhanoi.webp", sourceRow: 180 },
      ],
      snack: [
        { id: "v1-d8-snack-r183", name: "Кондитерское изделие (печенье)", grams: 20, kcal: 86.9, protein: 0.1, fat: 0, carbs: 21.3, image: "pechene.webp", sourceRow: 183 },
        { id: "v1-d8-snack-r184", name: "Фрукты свежие", grams: 200, kcal: 94, protein: 0.8, fat: 0.8, carbs: 19.6, image: "frukty.webp", sourceRow: 184 },
        { id: "v1-d8-snack-r185", name: "Компот из свежих плодов (груш)", grams: 200, kcal: 88, protein: 0.2, fat: 0.2, carbs: 21.8, image: "kompot-grusha.webp", sourceRow: 185 },
      ],
    },
    { // День 9
      breakfast: [
        { id: "v1-d9-breakfast-r190", name: "Пудинг из творога", grams: 110, kcal: 256.3, protein: 15.3, fat: 11.4, carbs: 23, image: "puding-tvorog.webp", sourceRow: 190 },
        { id: "v1-d9-breakfast-r191", name: "Сметана", grams: 10, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 191, sourceName: "со сметаной" },
        { id: "v1-d9-breakfast-r192", name: "Кофейный напиток с молоком", grams: 200, kcal: 96, protein: 1.4, fat: 1, carbs: 20.2, image: "kofeinyi-napitok-moloko.webp", sourceRow: 192 },
        { id: "v1-d9-breakfast-r193", name: "Бутерброд с сыром", grams: 40, kcal: 135, protein: 5.7, fat: 7.9, carbs: 9.7, image: "buterbrod-syr.webp", sourceRow: 193 },
      ],
      lunch: [
        { id: "v1-d9-lunch-r196", name: "Овощи порционные", grams: 70, kcal: 9.8, protein: 0.6, fat: 0.1, carbs: 1.8, image: "ovoshchi-portsionnye.webp", sourceRow: 196 },
        { id: "v1-d9-lunch-r197", name: "Борщ с капустой и картофелем", grams: 200, kcal: 86, protein: 1.6, fat: 4.6, carbs: 9.4, image: "borshch-kapusta-kartofel.webp", sourceRow: 197 },
        { id: "v1-d9-lunch-r198", name: "Сметана", grams: 8, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 198, sourceName: "со сметаной" },
        { id: "v1-d9-lunch-r199", name: "Митболы с сыром", grams: 80, kcal: 276.9, protein: 13.3, fat: 20.8, carbs: 4.3, image: "mitboly-syr.webp", sourceRow: 199 },
        { id: "v1-d9-lunch-r200", name: "Каша гречневая с овощами", grams: 150, kcal: 145.5, protein: 4.5, fat: 4.5, carbs: 21.9, image: "grechka-ovoshchi.webp", sourceRow: 200 },
        { id: "v1-d9-lunch-r201", name: "Компот из свежих яблок", grams: 200, kcal: 88, protein: 0.2, fat: 0.2, carbs: 21.8, image: "kompot-yabloko.webp", sourceRow: 201, sourceName: "Компот из свежих плодов (яблок)" },
        { id: "v1-d9-lunch-r202", name: "Хлеб пшеничный", grams: 35, kcal: 94.5, protein: 38.5, fat: 1.3, carbs: 17.4, image: "khleb-pshenichnyi.webp", sourceRow: 202 },
        { id: "v1-d9-lunch-r203", name: "Хлеб ржаной", grams: 35, kcal: 60.9, protein: 2.6, fat: 0.5, carbs: 11.8, image: "khleb-rzhanoi.webp", sourceRow: 203 },
      ],
      snack: [
        { id: "v1-d9-snack-r206", name: "Шарлотка с яблоками \"Цудоуная\"", grams: 80, kcal: 166.4, protein: 3.8, fat: 3.8, carbs: 29.6, image: "sharlotka-tsudounaya.webp", sourceRow: 206 },
        { id: "v1-d9-snack-r207", name: "Молочный или кисломолочный напиток", grams: 200, kcal: 104, protein: 5.6, fat: 4.6, carbs: 9, image: "napitok-molochnyi.webp", sourceRow: 207 },
      ],
    },
    { // День 10
      breakfast: [
        { id: "v1-d10-breakfast-r212", name: "Каша вязкая", grams: 150, kcal: 196.5, protein: 3.4, fat: 4.2, carbs: 36.3, image: "kasha-vyazkaya.webp", sourceRow: 212 },
        { id: "v1-d10-breakfast-r213", name: "Наггетсы школьные", grams: 70, kcal: 189.1, protein: 13.4, fat: 15.1, carbs: 5.3, image: "naggetsy-shkolnye.webp", sourceRow: 213 },
        { id: "v1-d10-breakfast-r214", name: "Хлеб ржаной", grams: 30, kcal: 52.2, protein: 1.9, fat: 0.4, carbs: 10.1, image: "khleb-rzhanoi.webp", sourceRow: 214 },
        { id: "v1-d10-breakfast-r215", name: "Овощи порционные (кукуруза конс.)", grams: 50, kcal: 7, protein: 0.4, fat: 0.1, carbs: 1.3, image: "kukuruza-konserv.webp", sourceRow: 215 },
        { id: "v1-d10-breakfast-r216", name: "Чай с сахаром", grams: 200, kcal: 56, protein: 0.2, fat: 0.1, carbs: 15, image: "chai-sakhar.webp", sourceRow: 216 },
      ],
      lunch: [
        { id: "v1-d10-lunch-r219", name: "Салат \"Сударушка\"", grams: 70, kcal: 117.7, protein: 4.1, fat: 11, carbs: 2.1, image: "salat-sudarushka.webp", sourceRow: 219 },
        { id: "v1-d10-lunch-r220", name: "Суп молочный с крупой", grams: 200, kcal: 138, protein: 5.2, fat: 5, carbs: 17.8, image: "sup-molochnyi-krupa.webp", sourceRow: 220 },
        { id: "v1-d10-lunch-r221", name: "Картофель тушеный", grams: 150, kcal: 195.9, protein: 3, fat: 9.8, carbs: 23.7, image: "kartofel-tushenyi.webp", sourceRow: 221 },
        { id: "v1-d10-lunch-r222", name: "Котлеты из свинины", grams: 70, kcal: 135.8, protein: 11.1, fat: 5.7, carbs: 9.8, image: "kotlety-svinina.webp", sourceRow: 222 },
        { id: "v1-d10-lunch-r223", name: "Компот из свежих плодов", grams: 200, kcal: 90, protein: 0.2, fat: 0.2, carbs: 21.8, image: "kompot-svezhie-plody.webp", sourceRow: 223 },
        { id: "v1-d10-lunch-r224", name: "Хлеб пшеничный", grams: 30, kcal: 81, protein: 3.2, fat: 1.1, carbs: 14.9, image: "khleb-pshenichnyi.webp", sourceRow: 224 },
        { id: "v1-d10-lunch-r225", name: "Хлеб ржаной", grams: 20, kcal: 34.8, protein: 1.3, fat: 0.2, carbs: 6.7, image: "khleb-rzhanoi.webp", sourceRow: 225 },
      ],
      snack: [
        { id: "v1-d10-snack-r228", name: "Кондитерское изделие (печенье)", grams: 20, kcal: 86.9, protein: 0.1, fat: 0, carbs: 21.3, image: "pechene.webp", sourceRow: 228 },
        { id: "v1-d10-snack-r229", name: "Фрукты (яблоки)", grams: 200, kcal: 86, protein: 1.9, fat: 0.4, carbs: 16.2, image: "yabloko.webp", sourceRow: 229 },
        { id: "v1-d10-snack-r230", name: "Сок", grams: 200, kcal: 120, protein: 1.4, fat: 0.2, carbs: 26.4, image: "sok.webp", sourceRow: 230 },
      ],
    },
  ],
  [ // Вариант 2
    { // День 1
      breakfast: [
        { id: "v2-d1-breakfast-r9", name: "Колбасные изделия отварные", grams: 100, kcal: 207, protein: 9.8, fat: 17.8, carbs: 1.7, image: "kolbasnye-otvarnye.webp", sourceRow: 9 },
        { id: "v2-d1-breakfast-r10", name: "Макароны \"Аппетитные\"", grams: 130, kcal: 169, protein: 3.9, fat: 5.6, carbs: 25.7, image: "makarony-appetitnye.webp", sourceRow: 10 },
        { id: "v2-d1-breakfast-r11", name: "Чай с лимоном", grams: 200, kcal: 59, protein: 0.2, fat: 0.1, carbs: 15.2, image: "chai-limon.webp", sourceRow: 11 },
        { id: "v2-d1-breakfast-r12", name: "Овощи порционные (консервированный горошек)", grams: 50, kcal: 7, protein: 0.4, fat: 0.1, carbs: 1.3, image: "goroshek-konserv.webp", sourceRow: 12, sourceName: "Овощи порционные (горошек конс.)" },
        { id: "v2-d1-breakfast-r13", name: "Кондитерское изделие (печенье)", grams: 20, kcal: 83.5, protein: 1.6, fat: 2.4, carbs: 15.1, image: "pechene.webp", sourceRow: 13 },
        { id: "v2-d1-breakfast-r14", name: "Хлеб ржаной", grams: 20, kcal: 34.8, protein: 1.3, fat: 0.3, carbs: 6.7, image: "khleb-rzhanoi.webp", sourceRow: 14 },
      ],
      lunch: [
        { id: "v2-d1-lunch-r17", name: "Салат \"Витаминный с м/р\"", grams: 75, kcal: 70.5, protein: 0.9, fat: 3.9, carbs: 8.2, image: "salat-vitaminnyi.webp", sourceRow: 17 },
        { id: "v2-d1-lunch-r18", name: "Борщ с капустой и картофелем", grams: 200, kcal: 86, protein: 1.6, fat: 4.6, carbs: 9.4, image: "borshch-kapusta-kartofel.webp", sourceRow: 18 },
        { id: "v2-d1-lunch-r19", name: "Сметана", grams: 8, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 19, sourceName: "со сметаной" },
        { id: "v2-d1-lunch-r20", name: "Каша вязкая", grams: 150, kcal: 135, protein: 2.1, fat: 4.1, carbs: 22.4, image: "kasha-vyazkaya.webp", sourceRow: 20 },
        { id: "v2-d1-lunch-r21", name: "Мясо тушеное \"Вкусное\"", grams: 50, kcal: 266.5, protein: 9.6, fat: 24.2, carbs: 1, image: "myaso-tushenoe-vkusnoe.webp", sourceRow: 21 },
        { id: "v2-d1-lunch-r23", name: "Сок", grams: 200, kcal: 120, protein: 1.4, fat: 0.2, carbs: 26.4, image: "sok.webp", sourceRow: 23 },
        { id: "v2-d1-lunch-r24", name: "Хлеб пшеничный", grams: 20, kcal: 54, protein: 2.1, fat: 0.7, carbs: 9.9, image: "khleb-pshenichnyi.webp", sourceRow: 24 },
        { id: "v2-d1-lunch-r25", name: "Хлеб ржаной", grams: 20, kcal: 34.8, protein: 1.3, fat: 0.3, carbs: 6.7, image: "khleb-rzhanoi.webp", sourceRow: 25 },
      ],
      snack: [
        { id: "v2-d1-snack-r28", name: "Кондитерское изделие (вафли)", grams: 40, kcal: 166.9, protein: 3.1, fat: 4.7, carbs: 30.1, image: "vafli.webp", sourceRow: 28 },
        { id: "v2-d1-snack-r29", name: "Компот из свежих яблок", grams: 200, kcal: 88, protein: 0.2, fat: 0.2, carbs: 21.8, image: "kompot-yabloko.webp", sourceRow: 29, sourceName: "Компот из свежих плодов (яблок)" },
      ],
      notes: [
        { meal: "lunch", grams: 25, sourceRow: 22, afterDishId: "v2-d1-lunch-r21" },
      ],
    },
    { // День 2
      breakfast: [
        { id: "v2-d2-breakfast-r34", name: "Запеканка из творога \"Зебра\"", grams: 110, kcal: 255.2, protein: 23.9, fat: 8.3, carbs: 18.1, image: "zapekanka-zebra.webp", sourceRow: 34 },
        { id: "v2-d2-breakfast-r35", name: "Сметана", grams: 15, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 35, sourceName: "со сметаной" },
        { id: "v2-d2-breakfast-r36", name: "Чай с молоком", grams: 200, kcal: 88, protein: 1.6, fat: 1.4, carbs: 17.4, image: "chai-moloko.webp", sourceRow: 36 },
        { id: "v2-d2-breakfast-r37", name: "Бутерброд с сыром", grams: 40, kcal: 135, protein: 5.7, fat: 7.9, carbs: 9.7, image: "buterbrod-syr.webp", sourceRow: 37 },
        { id: "v2-d2-breakfast-r38", name: "Фрукты (яблоки)", grams: 200, kcal: 94, protein: 0.8, fat: 0.8, carbs: 19.6, image: "yabloko.webp", sourceRow: 38 },
      ],
      lunch: [
        { id: "v2-d2-lunch-r41", name: "Суп картофельный с бобовыми", grams: 200, kcal: 119.4, protein: 4.6, fat: 3.4, carbs: 17, image: "sup-kartofelnyi-bobovye.webp", sourceRow: 41 },
        { id: "v2-d2-lunch-r42", name: "Салат \"Вкусный\"", grams: 75, kcal: 101, protein: 1, fat: 7.6, carbs: 6, image: "salat-vkusnyi.webp", sourceRow: 42 },
        { id: "v2-d2-lunch-r43", name: "Бабка картофельная со свининой", grams: 200, kcal: 381.1, protein: 11.1, fat: 24.7, carbs: 25.1, image: "babka-kartofelnaya.webp", sourceRow: 43 },
        { id: "v2-d2-lunch-r44", name: "Сметана", grams: 15, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 44, sourceName: "со сметаной" },
        { id: "v2-d2-lunch-r45", name: "Компот из сухофруктов \"Школьный\"", grams: 200, kcal: 72, protein: 0.4, fat: 0.1, carbs: 18.2, image: "kompot-sukhofrukty.webp", sourceRow: 45 },
        { id: "v2-d2-lunch-r46", name: "Хлеб пшеничный", grams: 30, kcal: 81, protein: 3.2, fat: 1.1, carbs: 14.9, image: "khleb-pshenichnyi.webp", sourceRow: 46 },
        { id: "v2-d2-lunch-r47", name: "Хлеб ржаной", grams: 30, kcal: 52.2, protein: 2, fat: 0.4, carbs: 10, image: "khleb-rzhanoi.webp", sourceRow: 47 },
      ],
      snack: [
        { id: "v2-d2-snack-r50", name: "Молочный или кисломолочный напиток", grams: 200, kcal: 100, protein: 5.6, fat: 4.6, carbs: 9, image: "napitok-molochnyi.webp", sourceRow: 50 },
        { id: "v2-d2-snack-r51", name: "Пицца \"Школьная с сыром\"", grams: 75, kcal: 228.3, protein: 6.8, fat: 11.2, carbs: 25.1, image: "pitstsa-shkolnaya-syr.webp", sourceRow: 51 },
      ],
    },
    { // День 3
      breakfast: [
        { id: "v2-d3-breakfast-r56", name: "Биточки \"Нежность\"", grams: 50, kcal: 158, protein: 8.7, fat: 11.8, carbs: 4.4, image: "bitochki-nezhnost.webp", sourceRow: 56 },
        { id: "v2-d3-breakfast-r57", name: "Каша вязкая", grams: 130, kcal: 126.1, protein: 3.9, fat: 3.9, carbs: 19, image: "kasha-vyazkaya.webp", sourceRow: 57 },
        { id: "v2-d3-breakfast-r58", name: "Салат из белокочанной капусты с морковью с м/р", grams: 50, kcal: 50.5, protein: 0.2, fat: 2.6, carbs: 5.7, image: "salat-kapusta-morkov.webp", sourceRow: 58 },
        { id: "v2-d3-breakfast-r59", name: "Кофейный напиток с молоком", grams: 200, kcal: 96, protein: 1.4, fat: 1, carbs: 20.2, image: "kofeinyi-napitok-moloko.webp", sourceRow: 59 },
        { id: "v2-d3-breakfast-r60", name: "Хлеб ржаной", grams: 40, kcal: 69.6, protein: 2.9, fat: 0.5, carbs: 13.4, image: "khleb-rzhanoi.webp", sourceRow: 60 },
      ],
      lunch: [
        { id: "v2-d3-lunch-r63", name: "Винегрет овощной", grams: 75, kcal: 90.8, protein: 0.9, fat: 7.6, carbs: 4.8, image: "vinegret.webp", sourceRow: 63 },
        { id: "v2-d3-lunch-r64", name: "Суп картофельный с макаронными изделиями", grams: 200, kcal: 100, protein: 2.2, fat: 3.4, carbs: 15.4, image: "sup-kartofelnyi-makarony.webp", sourceRow: 64 },
        { id: "v2-d3-lunch-r65", name: "Пюре картофельное", grams: 150, kcal: 138, protein: 3.2, fat: 5, carbs: 20.1, image: "pyure-kartofelnoe.webp", sourceRow: 65 },
        { id: "v2-d3-lunch-r66", name: "Колобки под сырной шапочкой", grams: 80, kcal: 214.7, protein: 8.3, fat: 18.5, carbs: 3.2, image: "kolobki-syr.webp", sourceRow: 66 },
        { id: "v2-d3-lunch-r67", name: "Напиток лимонный", grams: 200, kcal: 80, protein: 0.1, fat: 0, carbs: 19.8, image: "napitok-limonnyi.webp", sourceRow: 67 },
        { id: "v2-d3-lunch-r68", name: "Хлеб пшеничный", grams: 30, kcal: 81, protein: 4.7, fat: 1.1, carbs: 14.9, image: "khleb-pshenichnyi.webp", sourceRow: 68 },
        { id: "v2-d3-lunch-r69", name: "Хлеб ржаной", grams: 30, kcal: 52.2, protein: 2, fat: 0.3, carbs: 10.1, image: "khleb-rzhanoi.webp", sourceRow: 69 },
      ],
      snack: [
        { id: "v2-d3-snack-r72", name: "Кисель из сока", grams: 200, kcal: 130, protein: 0.3, fat: 0, carbs: 32.4, image: "kisel-iz-soka.webp", sourceRow: 72 },
        { id: "v2-d3-snack-r73", name: "Фрукты (груши)", grams: 200, kcal: 84, protein: 0.8, fat: 0.6, carbs: 19, image: "grusha.webp", sourceRow: 73 },
        { id: "v2-d3-snack-r74", name: "Булочка", grams: 50, kcal: 159, protein: 3.6, fat: 4.8, carbs: 25.6, image: "bulochka.webp", sourceRow: 74 },
      ],
    },
    { // День 4
      breakfast: [
        { id: "v2-d4-breakfast-r79", name: "Драчена", grams: 140, kcal: 280, protein: 15.5, fat: 20.9, carbs: 7.8, image: "drachena.webp", sourceRow: 79 },
        { id: "v2-d4-breakfast-r80", name: "Овощи порционные (кукуруза конс.)", grams: 50, kcal: 7, protein: 0.4, fat: 0.1, carbs: 1.3, image: "kukuruza-konserv.webp", sourceRow: 80 },
        { id: "v2-d4-breakfast-r81", name: "Чай с сахаром", grams: 200, kcal: 56, protein: 0.2, fat: 0.1, carbs: 15, image: "chai-sakhar.webp", sourceRow: 81 },
        { id: "v2-d4-breakfast-r82", name: "Бутерброд с сыром", grams: 40, kcal: 135, protein: 5.7, fat: 7.9, carbs: 9.7, image: "buterbrod-syr.webp", sourceRow: 82 },
        { id: "v2-d4-breakfast-r83", name: "Фрукты (яблоки)", grams: 200, kcal: 94, protein: 0.8, fat: 0.8, carbs: 19.6, image: "yabloko.webp", sourceRow: 83 },
      ],
      lunch: [
        { id: "v2-d4-lunch-r86", name: "Салат \"Парус\"", grams: 75, kcal: 67.3, protein: 1.4, fat: 3.9, carbs: 7.1, image: "salat-parus.webp", sourceRow: 86 },
        { id: "v2-d4-lunch-r87", name: "Рассольник \"Школьный\"", grams: 250, kcal: 82.5, protein: 2, fat: 3, carbs: 11.8, image: "rassolnik-shkolnyi.webp", sourceRow: 87 },
        { id: "v2-d4-lunch-r88", name: "Сметана", grams: 10, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 88, sourceName: "со сметаной" },
        { id: "v2-d4-lunch-r89", name: "Каша вязкая", grams: 150, kcal: 135, protein: 2.1, fat: 4.1, carbs: 22.4, image: "kasha-vyazkaya.webp", sourceRow: 89 },
        { id: "v2-d4-lunch-r90", name: "Зразы из свинины с сыром", grams: 100, kcal: 340, protein: 11, fat: 26.3, carbs: 14.7, image: "zrazy-svinina-syr.webp", sourceRow: 90 },
        { id: "v2-d4-lunch-r91", name: "Компот из свежих плодов", grams: 200, kcal: 90, protein: 0.2, fat: 0.2, carbs: 21.8, image: "kompot-svezhie-plody.webp", sourceRow: 91 },
        { id: "v2-d4-lunch-r92", name: "Хлеб пшеничный", grams: 30, kcal: 81, protein: 3.1, fat: 1.1, carbs: 14.9, image: "khleb-pshenichnyi.webp", sourceRow: 92 },
        { id: "v2-d4-lunch-r93", name: "Хлеб ржаной", grams: 30, kcal: 52.2, protein: 2, fat: 0.3, carbs: 10.1, image: "khleb-rzhanoi.webp", sourceRow: 93 },
      ],
      snack: [
        { id: "v2-d4-snack-r96", name: "Молочный или кисломолочный напиток", grams: 200, kcal: 100, protein: 5.6, fat: 4.6, carbs: 9, image: "napitok-molochnyi.webp", sourceRow: 96 },
        { id: "v2-d4-snack-r97", name: "Творожно-фруктовая запеканка", grams: 80, kcal: 192.5, protein: 12.2, fat: 7.5, carbs: 17.3, image: "zapekanka-tvorog-frukty.webp", sourceRow: 97 },
        { id: "v2-d4-snack-r98", name: "Сметана", grams: 10, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 98, sourceName: "со сметаной" },
      ],
    },
    { // День 5
      breakfast: [
        { id: "v2-d5-breakfast-r103", name: "Наггетсы \"Курочка\"", grams: 80, kcal: 216.8, protein: 15.4, fat: 17.4, carbs: 6.2, image: "naggetsy-kurochka.webp", sourceRow: 103 },
        { id: "v2-d5-breakfast-r104", name: "Каша вязкая", grams: 150, kcal: 135, protein: 2.1, fat: 4.1, carbs: 22.4, image: "kasha-vyazkaya.webp", sourceRow: 104 },
        { id: "v2-d5-breakfast-r105", name: "Овощи порционные (консервированный горошек)", grams: 50, kcal: 7, protein: 0.4, fat: 0.1, carbs: 1.3, image: "goroshek-konserv.webp", sourceRow: 105, sourceName: "Овощи порционные (горошек консерв.)" },
        { id: "v2-d5-breakfast-r106", name: "Какао \"Чебурашка\"", grams: 200, kcal: 166.8, protein: 5.2, fat: 4.5, carbs: 21.2, image: "kakao-cheburashka.webp", sourceRow: 106 },
        { id: "v2-d5-breakfast-r107", name: "Хлеб ржаной", grams: 30, kcal: 52.2, protein: 2, fat: 0.3, carbs: 10.1, image: "khleb-rzhanoi.webp", sourceRow: 107 },
      ],
      lunch: [
        { id: "v2-d5-lunch-r110", name: "Салат \"Цыпленок\"", grams: 80, kcal: 217.1, protein: 5.8, fat: 18.6, carbs: 2.7, image: "salat-tsyplenok.webp", sourceRow: 110 },
        { id: "v2-d5-lunch-r111", name: "Щи домашние", grams: 200, kcal: 72, protein: 1.6, fat: 3.8, carbs: 7.2, image: "shchi-domashnie.webp", sourceRow: 111 },
        { id: "v2-d5-lunch-r112", name: "Сметана", grams: 8, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 112, sourceName: "со сметаной" },
        { id: "v2-d5-lunch-r113", name: "Котлеты из свинины", grams: 75, kcal: 145.5, protein: 11.9, fat: 6.2, carbs: 10.5, image: "kotlety-svinina.webp", sourceRow: 113 },
        { id: "v2-d5-lunch-r114", name: "Пюре картофельное", grams: 150, kcal: 138, protein: 3.2, fat: 5, carbs: 20.1, image: "pyure-kartofelnoe.webp", sourceRow: 114 },
        { id: "v2-d5-lunch-r115", name: "Сок", grams: 200, kcal: 120, protein: 1.4, fat: 0.2, carbs: 26.4, image: "sok.webp", sourceRow: 115 },
        { id: "v2-d5-lunch-r116", name: "Хлеб пшеничный", grams: 30, kcal: 81, protein: 3.2, fat: 1.1, carbs: 14.9, image: "khleb-pshenichnyi.webp", sourceRow: 116 },
        { id: "v2-d5-lunch-r117", name: "Хлеб ржаной", grams: 30, kcal: 52.2, protein: 2, fat: 0.5, carbs: 10.1, image: "khleb-rzhanoi.webp", sourceRow: 117 },
      ],
      snack: [
        { id: "v2-d5-snack-r120", name: "Компот из свежих плодов", grams: 200, kcal: 88, protein: 0.2, fat: 0.2, carbs: 21.8, image: "kompot-svezhie-plody.webp", sourceRow: 120 },
        { id: "v2-d5-snack-r121", name: "Кондитерские изделия (зефир)", grams: 30, kcal: 125.2, protein: 2.2, fat: 3.6, carbs: 22.4, image: "zefir.webp", sourceRow: 121 },
        { id: "v2-d5-snack-r122", name: "Фрукты", grams: 200, kcal: 86, protein: 1.4, fat: 0.4, carbs: 16.2, image: "frukty.webp", sourceRow: 122 },
      ],
    },
    { // День 6
      breakfast: [
        { id: "v2-d6-breakfast-r127", name: "Каша вязкая молочная", grams: 250, kcal: 227.5, protein: 6.5, fat: 9.5, carbs: 29.3, image: "kasha-vyazkaya-molochnaya.webp", sourceRow: 127 },
        { id: "v2-d6-breakfast-r128", name: "Чай с сахаром", grams: 200, kcal: 56, protein: 0.2, fat: 0.1, carbs: 15, image: "chai-sakhar.webp", sourceRow: 128 },
        { id: "v2-d6-breakfast-r129", name: "Закрытый бутерброд с сыром", grams: 80, kcal: 266.3, protein: 8.6, fat: 14.6, carbs: 24.1, image: "sendvich-syr.webp", sourceRow: 129 },
      ],
      lunch: [
        { id: "v2-d6-lunch-r132", name: "Салат из белокач. капусты с морк. с м/р", grams: 80, kcal: 81, protein: 1.8, fat: 4.2, carbs: 9.1, image: "salat-kapusta-morkov.webp", sourceRow: 132 },
        { id: "v2-d6-lunch-r133", name: "Суп картофельный с бобовыми", grams: 200, kcal: 119.4, protein: 4.6, fat: 3.4, carbs: 17, image: "sup-kartofelnyi-bobovye.webp", sourceRow: 133 },
        { id: "v2-d6-lunch-r134", name: "Шашлычок", grams: 90, kcal: 178.5, protein: 27.1, fat: 6.8, carbs: 2.1, image: "shashlychok.webp", sourceRow: 134 },
        { id: "v2-d6-lunch-r135", name: "Рис отварной", grams: 150, kcal: 195, protein: 3.8, fat: 5.4, carbs: 32.9, image: "ris-otvarnoi.webp", sourceRow: 135 },
        { id: "v2-d6-lunch-r136", name: "Сок", grams: 200, kcal: 120, protein: 1.4, fat: 0.2, carbs: 26.4, image: "sok.webp", sourceRow: 136 },
        { id: "v2-d6-lunch-r137", name: "Хлеб пшеничный", grams: 30, kcal: 81, protein: 3.2, fat: 1.1, carbs: 14.9, image: "khleb-pshenichnyi.webp", sourceRow: 137 },
        { id: "v2-d6-lunch-r138", name: "Хлеб ржаной", grams: 30, kcal: 52.2, protein: 2, fat: 0.4, carbs: 10.1, image: "khleb-rzhanoi.webp", sourceRow: 138 },
      ],
      snack: [
        { id: "v2-d6-snack-r141", name: "Молочный или кисломолочный напиток", grams: 200, kcal: 100, protein: 5.6, fat: 4.6, carbs: 9, image: "napitok-molochnyi.webp", sourceRow: 141 },
        { id: "v2-d6-snack-r142", name: "Кондитерское изделие (зефир)", grams: 20, kcal: 86.9, protein: 0.1, fat: 0.1, carbs: 21.3, image: "zefir.webp", sourceRow: 142 },
        { id: "v2-d6-snack-r143", name: "Фрукты", grams: 200, kcal: 86, protein: 1.8, fat: 0.4, carbs: 16.2, image: "frukty.webp", sourceRow: 143 },
      ],
    },
    { // День 7
      breakfast: [
        { id: "v2-d7-breakfast-r148", name: "Котлеты рыбные", grams: 60, kcal: 104.4, protein: 7.3, fat: 4.6, carbs: 8.5, image: "kotlety-rybnye.webp", sourceRow: 148 },
        { id: "v2-d7-breakfast-r149", name: "Пюре картофельное", grams: 150, kcal: 138, protein: 3.2, fat: 5, carbs: 20.1, image: "pyure-kartofelnoe.webp", sourceRow: 149 },
        { id: "v2-d7-breakfast-r150", name: "Овощи порционные (консервированный горошек)", grams: 50, kcal: 7, protein: 0.4, fat: 0.1, carbs: 1.3, image: "goroshek-konserv.webp", sourceRow: 150, sourceName: "Овощи порционные (горошек консерв.)" },
        { id: "v2-d7-breakfast-r151", name: "Хлеб ржаной", grams: 40, kcal: 69.6, protein: 2.6, fat: 0.6, carbs: 92.8, image: "khleb-rzhanoi.webp", sourceRow: 151 },
        { id: "v2-d7-breakfast-r152", name: "Фрукты (яблоки)", grams: 200, kcal: 94, protein: 0.8, fat: 0.8, carbs: 19.6, image: "yabloko.webp", sourceRow: 152 },
        { id: "v2-d7-breakfast-r153", name: "Кофейный напиток с молоком", grams: 200, kcal: 96, protein: 1.4, fat: 1, carbs: 20.2, image: "kofeinyi-napitok-moloko.webp", sourceRow: 153 },
      ],
      lunch: [
        { id: "v2-d7-lunch-r156", name: "Салат \"Перемена\"", grams: 80, kcal: 87.7, protein: 2.2, fat: 4.1, carbs: 10.5, image: "salat-peremena.webp", sourceRow: 156 },
        { id: "v2-d7-lunch-r157", name: "Рассольник ленинградский", grams: 250, kcal: 100, protein: 1.8, fat: 4, carbs: 14.8, image: "rassolnik-leningradskii.webp", sourceRow: 157 },
        { id: "v2-d7-lunch-r158", name: "Сметана", grams: 10, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 158, sourceName: "со сметаной" },
        { id: "v2-d7-lunch-r159", name: "Макаронные изделия отварные", grams: 150, kcal: 180, protein: 5.1, fat: 4.4, carbs: 30.3, image: "makarony-otvarnye.webp", sourceRow: 159 },
        { id: "v2-d7-lunch-r160", name: "Биточек \"Кураж\"", grams: 80, kcal: 187.5, protein: 15.3, fat: 12.8, carbs: 3.7, image: "bitochki-kurazh.webp", sourceRow: 160 },
        { id: "v2-d7-lunch-r161", name: "Напиток лимонный", grams: 200, kcal: 80, protein: 0.1, fat: 0, carbs: 19.8, image: "napitok-limonnyi.webp", sourceRow: 161 },
        { id: "v2-d7-lunch-r162", name: "Хлеб пшеничный", grams: 40, kcal: 108, protein: 4.3, fat: 1.5, carbs: 19.9, image: "khleb-pshenichnyi.webp", sourceRow: 162 },
        { id: "v2-d7-lunch-r163", name: "Хлеб ржаной", grams: 40, kcal: 69.6, protein: 2.7, fat: 0.5, carbs: 13.5, image: "khleb-rzhanoi.webp", sourceRow: 163 },
      ],
      snack: [
        { id: "v2-d7-snack-r166", name: "Компот из свежих плодов", grams: 200, kcal: 88, protein: 0.2, fat: 0.2, carbs: 21.8, image: "kompot-svezhie-plody.webp", sourceRow: 166 },
        { id: "v2-d7-snack-r167", name: "Сырники из творога", grams: 80, kcal: 184.2, protein: 17.8, fat: 8.5, carbs: 18.5, image: "syrniki-tvorog.webp", sourceRow: 167 },
        { id: "v2-d7-snack-r168", name: "Сметана", grams: 10, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 168, sourceName: "со сметаной" },
      ],
    },
    { // День 8
      breakfast: [
        { id: "v2-d8-breakfast-r173", name: "Омлет с мясными продуктами", grams: 130, kcal: 213.2, protein: 14, fat: 16.6, carbs: 2, image: "omlet-myaso.webp", sourceRow: 173 },
        { id: "v2-d8-breakfast-r174", name: "Бутерброд с маслом", grams: 35, kcal: 156.3, protein: 1.9, fat: 8.8, carbs: 11.4, image: "buterbrod-maslo.webp", sourceRow: 174 },
        { id: "v2-d8-breakfast-r175", name: "Овощи порционные", grams: 50, kcal: 7, protein: 0.4, fat: 0.1, carbs: 1.3, image: "ovoshchi-portsionnye.webp", sourceRow: 175 },
        { id: "v2-d8-breakfast-r176", name: "Какао с молоком", grams: 200, kcal: 134, protein: 3.6, fat: 2.8, carbs: 23.4, image: "kakao-s-molokom.webp", sourceRow: 176 },
      ],
      lunch: [
        { id: "v2-d8-lunch-r179", name: "Суп молочный с крупой", grams: 250, kcal: 172.5, protein: 6.5, fat: 6.3, carbs: 22.3, image: "sup-molochnyi-krupa.webp", sourceRow: 179 },
        { id: "v2-d8-lunch-r180", name: "Овощи порционные (кукуруза конс.)", grams: 75, kcal: 10.5, protein: 0.6, fat: 0.1, carbs: 2, image: "kukuruza-konserv.webp", sourceRow: 180 },
        { id: "v2-d8-lunch-r181", name: "Шницель \"Нежный\"", grams: 80, kcal: 181.4, protein: 16.6, fat: 11.3, carbs: 2.7, image: "shnitsel-nezhnyi.webp", sourceRow: 181 },
        { id: "v2-d8-lunch-r182", name: "Картофель по-деревенски", grams: 150, kcal: 168.8, protein: 4.2, fat: 1.6, carbs: 34.3, image: "kartofel-derevenskii.webp", sourceRow: 182 },
        { id: "v2-d8-lunch-r183", name: "Компот из сухофруктов \"Школьный\"", grams: 200, kcal: 72, protein: 0.4, fat: 0.1, carbs: 18.2, image: "kompot-sukhofrukty.webp", sourceRow: 183 },
        { id: "v2-d8-lunch-r184", name: "Булочка", grams: 50, kcal: 135, protein: 5.5, fat: 1.8, carbs: 24.8, image: "bulochka.webp", sourceRow: 184 },
        { id: "v2-d8-lunch-r185", name: "Хлеб ржаной", grams: 30, kcal: 52.2, protein: 2, fat: 0.5, carbs: 10.1, image: "khleb-rzhanoi.webp", sourceRow: 185 },
      ],
      snack: [
        { id: "v2-d8-snack-r188", name: "Шарлотка с яблоками \"Цудоуная\"", grams: 100, kcal: 208, protein: 4.8, fat: 4.8, carbs: 37, image: "sharlotka-tsudounaya.webp", sourceRow: 188 },
        { id: "v2-d8-snack-r189", name: "Сок", grams: 200, kcal: 120, protein: 1.4, fat: 0.2, carbs: 26.4, image: "sok.webp", sourceRow: 189 },
      ],
    },
    { // День 9
      breakfast: [
        { id: "v2-d9-breakfast-r194", name: "Запеканка из творога", grams: 115, kcal: 266.8, protein: 17.8, fat: 13, carbs: 19.6, image: "zapekanka-tvorog.webp", sourceRow: 194 },
        { id: "v2-d9-breakfast-r195", name: "Сметана", grams: 15, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 195, sourceName: "со сметаной" },
        { id: "v2-d9-breakfast-r196", name: "Кофейный напиток с молоком", grams: 200, kcal: 96, protein: 1.4, fat: 1, carbs: 20.2, image: "kofeinyi-napitok-moloko.webp", sourceRow: 196 },
        { id: "v2-d9-breakfast-r197", name: "Бутерброд с сыром", grams: 40, kcal: 135, protein: 5.7, fat: 7.9, carbs: 9.7, image: "buterbrod-syr.webp", sourceRow: 197 },
      ],
      lunch: [
        { id: "v2-d9-lunch-r200", name: "Салат \"Агенчык\"", grams: 75, kcal: 100.5, protein: 1.4, fat: 8.4, carbs: 4.9, image: "salat-agenchyk.webp", sourceRow: 200 },
        { id: "v2-d9-lunch-r201", name: "Борщ с капустой и картофелем", grams: 250, kcal: 107.5, protein: 2, fat: 5.8, carbs: 11.8, image: "borshch-kapusta-kartofel.webp", sourceRow: 201 },
        { id: "v2-d9-lunch-r202", name: "Сметана", grams: 10, kcal: null, protein: null, fat: null, carbs: null, image: "smetana.webp", sourceRow: 202, sourceName: "со сметаной" },
        { id: "v2-d9-lunch-r203", name: "Наггетсы школьные", grams: 90, kcal: 243.1, protein: 17.2, fat: 19.4, carbs: 6.8, image: "naggetsy-shkolnye.webp", sourceRow: 203 },
        { id: "v2-d9-lunch-r204", name: "Каша гречневая с овощами", grams: 150, kcal: 145.5, protein: 4.5, fat: 4.5, carbs: 21.9, image: "grechka-ovoshchi.webp", sourceRow: 204 },
        { id: "v2-d9-lunch-r205", name: "Компот из апельсинов", grams: 200, kcal: 87, protein: 0.4, fat: 0.1, carbs: 21.8, image: "kompot-apelsin.webp", sourceRow: 205 },
        { id: "v2-d9-lunch-r206", name: "Хлеб пшеничный", grams: 30, kcal: 81, protein: 33, fat: 1.1, carbs: 14.9, image: "khleb-pshenichnyi.webp", sourceRow: 206 },
        { id: "v2-d9-lunch-r207", name: "Хлеб ржаной", grams: 30, kcal: 52.2, protein: 2.1, fat: 0.3, carbs: 10.1, image: "khleb-rzhanoi.webp", sourceRow: 207 },
      ],
      snack: [
        { id: "v2-d9-snack-r210", name: "Оладьи", grams: 100, kcal: 254, protein: 7.9, fat: 7.3, carbs: 47.6, image: "oladi.webp", sourceRow: 210 },
        { id: "v2-d9-snack-r211", name: "Повидло", grams: 10, kcal: null, protein: null, fat: null, carbs: null, image: "povidlo.webp", sourceRow: 211, sourceName: "с повидлом" },
        { id: "v2-d9-snack-r212", name: "Компот из свежих плодов (груш)", grams: 200, kcal: 88, protein: 0.2, fat: 0.1, carbs: 21.6, image: "kompot-grusha.webp", sourceRow: 212 },
      ],
    },
    { // День 10
      breakfast: [
        { id: "v2-d10-breakfast-r217", name: "Каша вязкая", grams: 100, kcal: 131, protein: 2.3, fat: 2.8, carbs: 24.2, image: "kasha-vyazkaya.webp", sourceRow: 217 },
        { id: "v2-d10-breakfast-r218", name: "Митболы с сыром", grams: 100, kcal: 346.2, protein: 16.7, fat: 26, carbs: 5.3, image: "mitboly-syr.webp", sourceRow: 218 },
        { id: "v2-d10-breakfast-r219", name: "Хлеб ржаной", grams: 25, kcal: 43.5, protein: 1.6, fat: 0.3, carbs: 8.4, image: "khleb-rzhanoi.webp", sourceRow: 219 },
        { id: "v2-d10-breakfast-r220", name: "Овощи порционные", grams: 50, kcal: 7, protein: 0.4, fat: 0.1, carbs: 1.3, image: "ovoshchi-portsionnye.webp", sourceRow: 220 },
        { id: "v2-d10-breakfast-r221", name: "Чай с сахаром", grams: 200, kcal: 56, protein: 0.2, fat: 0.1, carbs: 15, image: "chai-sakhar.webp", sourceRow: 221 },
      ],
      lunch: [
        { id: "v2-d10-lunch-r224", name: "Салат из свеклы с сыром и чесноком", grams: 80, kcal: 144.8, protein: 4.5, fat: 12.2, carbs: 4.6, image: "salat-svekla-syr-chesnok.webp", sourceRow: 224 },
        { id: "v2-d10-lunch-r225", name: "Суп картофельный", grams: 200, kcal: 96, protein: 2, fat: 3.4, carbs: 14.6, image: "sup-kartofelnyi.webp", sourceRow: 225 },
        { id: "v2-d10-lunch-r226", name: "Пюре картофельное", grams: 150, kcal: 138, protein: 3.2, fat: 5, carbs: 20.1, image: "pyure-kartofelnoe.webp", sourceRow: 226 },
        { id: "v2-d10-lunch-r227", name: "Рыбные наггетсы", grams: 50, kcal: 118.1, protein: 8.1, fat: 6.2, carbs: 7.5, image: "naggetsy-rybnye.webp", sourceRow: 227 },
        { id: "v2-d10-lunch-r228", name: "Сок", grams: 200, kcal: 120, protein: 1.4, fat: 0.2, carbs: 26.4, image: "sok.webp", sourceRow: 228 },
        { id: "v2-d10-lunch-r229", name: "Хлеб пшеничный", grams: 30, kcal: 81, protein: 3.3, fat: 1.1, carbs: 14.9, image: "khleb-pshenichnyi.webp", sourceRow: 229 },
        { id: "v2-d10-lunch-r230", name: "Хлеб ржаной", grams: 30, kcal: 52.2, protein: 2, fat: 0.3, carbs: 10.1, image: "khleb-rzhanoi.webp", sourceRow: 230 },
      ],
      snack: [
        { id: "v2-d10-snack-r233", name: "Кондитерское изделие (печенье)", grams: 30, kcal: 130.4, protein: 0.2, fat: 0, carbs: 31.9, image: "pechene.webp", sourceRow: 233 },
        { id: "v2-d10-snack-r234", name: "Фрукты (яблоки)", grams: 200, kcal: 86, protein: 1.9, fat: 0.4, carbs: 16.2, image: "yabloko.webp", sourceRow: 234 },
        { id: "v2-d10-snack-r235", name: "Молочный или кисломолочный напиток", grams: 200, kcal: 104, protein: 5.6, fat: 4.6, carbs: 9, image: "napitok-molochnyi.webp", sourceRow: 235 },
      ],
    },
  ],
];

// Категории и имена иллюстраций по каталогу блюд.
const schoolCategories = {
  "Супы": ["borshch-kapusta-kartofel", "rassolnik-shkolnyi", "rassolnik-leningradskii", "sup-kartofelnyi", "sup-domashnii-novyi", "sup-kartofelnyi-bobovye", "sup-kartofelnyi-krupa", "sup-kartofelnyi-makarony", "sup-kartofelnyi-fasol", "sup-krestyanskii-krupa", "sup-molochnyi-krupa", "shchi-domashnie", "shchi-kapusta-kartofel"],
  "Мясо, птица и рыба": ["bitochki-kurazh", "bitochki-nezhnost", "bifshteks-rublenyi", "gulyash-svinina", "zharkoe-domashnee", "zrazy-svinina-syr", "kolbasnye-otvarnye", "kolobki-syr", "kotleta-rybnaya-fantaziya", "kotlety-klassnye", "kotlety-ptitsa-originalnye", "kotlety-svinina", "kotlety-rybnye", "mitboly-syr", "myaso-tushenoe-vkusnoe", "naggetsy-kurochka", "naggetsy-shkolnye", "naggetsy-rybnye", "sufle-rybnoe", "file-ptitsa-vkusnoe", "shashlychok", "shnitsel-nezhnyi"],
  "Гарниры, каши и крупы": ["kapusta-tushenaya", "kartofel-derevenskii", "kartofel-tushenyi", "kasha-vyazkaya", "kasha-vyazkaya-molochnaya", "kasha-gerkules", "grechka-ovoshchi", "makarony-otvarnye", "makarony-appetitnye", "makarony-s-syrom", "pyure-kartofelnoe", "ris-otvarnoi"],
  "Салаты и порционные овощи": ["vinegret", "ovoshchi-portsionnye", "goroshek-konserv", "kukuruza-konserv", "ogurets-konserv", "salat-agenchyk", "salat-vitaminnyi", "salat-vkusnyi", "salat-parus", "salat-peremena", "salat-rozovyi", "salat-studencheskii", "salat-sudarushka", "salat-tsyplenok", "salat-chaika", "salat-kapusta-morkov", "salat-svekla-syr-chesnok"],
  "Яичные и творожные блюда, запеканки": ["babka-kartofelnaya", "drachena", "zapekanka-tvorog", "zapekanka-zebra", "oladi", "omlet-naturalnyi", "omlet-myaso", "omlet-syr", "puding-tvorog", "syrniki-tvorog", "zapekanka-tvorog-frukty"],
  "Хлеб, бутерброды, выпечка и сладкое": ["bulochka", "buterbrod-maslo", "buterbrod-syr", "sendvich-myaso", "sendvich-syr", "vafli", "zefir", "pechene", "pitstsa-shkolnaya-syr", "khleb-pshenichnyi", "khleb-rzhanoi", "sharlotka-tsudounaya"],
  "Напитки и фрукты": ["kakao-cheburashka", "kakao-s-molokom", "kisel-klyukva", "kisel-iz-soka", "kompot-apelsin", "kompot-svezhie-plody", "kompot-grusha", "kompot-yabloko", "kompot-sukhofrukty", "kofeinyi-napitok-moloko", "napitok-molochnyi", "napitok-dyushes", "napitok-limonnyi", "sok", "frukty", "grusha", "yabloko", "chai-apelsin", "chai-limon", "chai-moloko", "chai-sakhar"],
  "Добавки": ["smetana", "povidlo"]
};

if (typeof module !== 'undefined') module.exports = { schoolMenu, schoolCategories };
