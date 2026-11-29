import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource-variable/unbounded';
import {live, telegram, botUrl, imageUrl, webUrl} from './api';
import {demo} from './demo';
import './styles.css';

const params = new URLSearchParams(location.search);
const demoMode = params.get('demo') === '1' || import.meta.env.VITE_DEMO_MODE === 'true';
const api = demoMode ? demo : live;
const themes = {newyear:['❄️','Новый год'],autumn:['🍂','Осень'],birthday:['🎂','День рождения'],casual:['🎁','Без повода']};
const phases = {REGISTRATION:'До жеребьёвки',DRAW_DONE:'Жеребьёвка прошла',DELIVERY:'Дарим подарки',FINISHED:'Обмен завершён'};
const roles = {ADMIN_PARTICIPATES:'Организатор в жеребьёвке',ADMIN_NOT_PARTICIPATES:'Только организатор',ADMIN_AS_USER:'В жеребьёвке без админ-панели'};
const COLOR_MAP = {
  'ny-hvoya':['Хвоя','#0F7A45'],'ny-iskra':['Искра','#F5C400'],'ny-klyukva':['Клюква','#D61F4A'],
  'ny-iney':['Иней','#A8D8EA'],'ny-kakao':['Какао','#8B4518'],'ny-polnoch':['Полночь','#14213D'],
  'ny-zarya':['Заря','#FF8FAB'],'ny-sever':['Север','#2A6F8F'],'ny-sneg':['Снег','#F2F5F8'],
  'ny-sliva':['Слива','#7B2D8E'],'ny-yantar':['Янтарь','#FF9F1C'],'ny-biryuza':['Бирюза','#0D9488'],
  'ny-bagrec':['Багрец','#9B1B30'],'ny-laym':['Лайм','#84CC16'],'ny-indigo':['Индиго','#4338CA'],
  'ny-korall':['Коралл','#FF6B4A'],'ny-slanec':['Сланец','#64748B'],'ny-zoloto':['Золото','#D4A017'],
  'ny-fiolet':['Фиолет','#A855F7'],'ny-myata':['Мята','#34D399'],'ny-moroshka':['Морошка','#F0A500'],
  'ny-glintveyn':['Глинтвейн','#8B1E3F'],'ny-el':['Ель','#1B4332'],'ny-sosulka':['Сосулька','#CFFAFE'],
  'ny-varezhka':['Варежка','#E11D48'],'ny-imbir':['Имбирь','#D97706'],'ny-korica':['Корица','#9A3412'],
  'ny-mandarin':['Мандарин','#F97316'],'ny-shampanskoe':['Шампанское','#FDE68A'],'ny-pudra':['Пудра','#FBCFE8'],
  'ny-polyarnaya':['Полярная','#38BDF8'],'ny-zvezdnyy':['Звёздный','#FDE047'],'ny-salyut':['Салют','#EF4444'],
  'ny-mishura':['Мишура','#A3E635'],'ny-karamel':['Карамель','#E4881D'],'ny-kedr':['Кедр','#3F6212'],
  'ny-ryabina':['Рябина','#DC2626'],'ny-vishnya':['Вишня','#BE123C'],'ny-granat':['Гранат','#9F1239'],
  'ny-lavanda':['Лаванда','#A78BFA'],'ny-oblako':['Облако','#E2E8F0'],'ny-led':['Лёд','#BAE6FD'],
  'ny-ugol':['Уголь','#1F2937'],'ny-pepel':['Пепел','#9CA3AF'],'ny-med':['Медь','#B45309'],
  'ny-bronza':['Бронза','#A16207'],'ny-sapfir':['Сапфир','#1D4ED8'],'ny-izumrud':['Изумруд','#059669'],
  'ny-rubin':['Рубин','#EC2E5F'],'ny-topaz':['Топаз','#F59E0B'],'ny-zhemchug':['Жемчуг','#F8FAFC'],
  'ny-marmelad':['Мармелад','#FB923C'],'ny-pryanik':['Пряник','#92400E'],'ny-vanil':['Ваниль','#FEF3C7'],
  'ny-shokolad':['Шоколад','#78350F'],'ny-slivki':['Сливки','#FFF7ED'],'ny-snegir':['Снегирь','#B91C1C'],
  'ny-olen':['Олень','#AC731E'],'ny-hrustal':['Хрусталь','#E0F2FE'],'ny-perlamutr':['Перламутр','#FCE7F3'],
  'ny-akvamarin':['Аквамарин','#22D3EE'],'ny-malahit':['Малахит','#047857'],'ny-opal':['Опал','#F5D0FE'],
  'ny-ametist':['Аметист','#7C3AED'],'ny-vasilek':['Василёк','#3B82F6'],'ny-okean':['Океан','#0369A1'],
  'ny-polyana':['Поляна','#4ADE80'],'ny-zakat':['Закат','#04842D'],'ny-rassvet':['Рассвет','#FDA4AF'],
  'ny-polnolunie':['Полнолуние','#CBD5E1'],'ny-siyanie':['Сияние','#67E8F9'],'ny-metel':['Метель','#F1F5F9'],
  'ny-vyuga':['Вьюга','#94A3B8'],'ny-girlyanda':['Гирлянда','#22C55E'],'ny-svecha':['Свеча','#FBBF24'],
  'ny-ogonek':['Огонёк','#0F9544'],'ny-kolokolchik':['Колокольчик','#FACC15'],'ny-sharik':['Шарик','#FA555B'],
  'ny-moroz':['Мороз','#7DD3FC'],'ny-steklo':['Стекло','#E0E7FF'],'ny-noyabr':['Ноябрь','#78716C'],
  'ny-dekabr':['Декабрь','#1E3A5F'],'ny-kanun':['Канун','#312E81'],'ny-kuranty':['Куранты','#CA8A04'],
  'ny-elka':['Ёлка','#166534'],'ny-shishka':['Шишка','#834626'],'ny-hvoynyy':['Хвойный','#14532D'],
  'ny-vatrushka':['Ватрушка','#08F7A1'],'ny-beze':['Безе','#FFF1F2'],'ny-kashtan':['Каштан','#7C2D12'],
  'ny-funduk':['Фундук','#9D5125'],'ny-mindal':['Миндаль','#D6B48B'],'ny-glyase':['Глясе','#E7E5E4'],
  'ny-kakaopyl':['Какаопыль','#B78435'],'ny-snezhnaya':['Снежная','#030B13'],'ny-ledyanaya':['Ледяная','#A5F3FC'],
  'ny-teplaya':['Тёплая','#FDBA74'],'ny-severnaya':['Северная','#0E7490'],'ny-polyarka':['Полярка','#0284C7'],
  'ny-zimnik':['Зимник','#334155'],
  'au-tykva':['Тыква','#EA580C'],'au-moh':['Мох','#3F6212'],'au-ryabina':['Рябина','#DC2626'],
  'au-med':['Мёд','#EAB308'],'au-vinograd':['Виноград','#7E22CE'],'au-pesok':['Песок','#E7C07A'],
  'au-oliva':['Олива','#365314'],'au-tuman':['Туман','#A8A29E'],'au-kashtan':['Каштан','#7C2D12'],
  'au-dym':['Дым','#78716C'],'au-yantar':['Янтарь','#FF9F1C'],'au-biryuza':['Бирюза','#0D9488'],
  'au-bagrec':['Багрец','#9B1B30'],'au-laym':['Лайм','#84CC16'],'au-indigo':['Индиго','#4338CA'],
  'au-korall':['Коралл','#FF6B4A'],'au-slanec':['Сланец','#64748B'],'au-zoloto':['Золото','#D4A017'],
  'au-fiolet':['Фиолет','#A855F7'],'au-myata':['Мята','#34D399'],'au-klen':['Клён','#C2410C'],
  'au-zhelud':['Жёлудь','#78350F'],'au-listva':['Листва','#65A30D'],'au-izmoroz':['Изморозь','#E2E8F0'],
  'au-grib':['Гриб','#B3B3B5'],'au-boloto':['Болото','#41642B'],'au-glina':['Глина','#B45309'],
  'au-rzhavchina':['Ржавчина','#9A3412'],'au-ohra':['Охра','#CA8A04'],'au-siena':['Сиена','#A54529'],
  'au-terrakota':['Терракота','#CD5223'],'au-korica':['Корица','#B05640'],'au-muskat':['Мускат','#854D0E'],
  'au-gvozdika':['Гвоздика','#9F1239'],'au-shipovnik':['Шиповник','#E11D48'],'au-brusnika':['Брусника','#BE123C'],
  'au-klyukva':['Клюква','#D61F4A'],'au-ezhevika':['Ежевика','#4C1D95'],'au-chernika':['Черника','#1E3A8A'],
  'au-sliva':['Слива','#7B2D8E'],'au-buryy':['Бурый','#834626'],'au-ryzhiy':['Рыжий','#F56923'],
  'au-mednyy':['Медный','#BF6420'],'au-bronzovyy':['Бронзовый','#A16207'],'au-olovyannyy':['Оловянный','#94A3B8'],
  'au-sedoy':['Седой','#6F85A2'],'au-paporotnik':['Папоротник','#166534'],'au-hvoya':['Хвоя','#0F7A45'],
  'au-piniya':['Пиния','#14532D'],'au-kedr':['Кедр','#4A7329'],'au-dub':['Дуб','#8E573D'],
  'au-bereza':['Берёза','#F5F5F4'],'au-iva':['Ива','#BEC4CC'],'au-osina':['Осина','#D6D3D1'],
  'au-veresk':['Вереск','#C084FC'],'au-lavanda':['Лаванда','#A78BFA'],'au-shalfey':['Шалфей','#84A98C'],
  'au-chabrec':['Чабрец','#6B7280'],'au-rozmarin':['Розмарин','#4D7C0F'],'au-lavrovyy':['Лавровый','#4C7542'],
  'au-tykvennyy':['Тыквенный','#F97316'],'au-karamel':['Карамель','#D97706'],'au-patoka':['Патока','#92400E'],
  'au-klenovyy':['Кленовый','#E7373D'],'au-greckiy':['Грецкий','#996854'],'au-funduk':['Фундук','#9D5125'],
  'au-zheludevyy':['Жёлудевый','#A8623C'],'au-kashtanovyy':['Каштановый','#873E29'],'au-orehovyy':['Ореховый','#AC731E'],
  'au-kofeynyy':['Кофейный','#A4796B'],'au-kakao':['Какао','#8B4518'],'au-espresso':['Эспрессо','#451A03'],
  'au-latte':['Латте','#D6B48B'],'au-kapuchino':['Капучино','#B78435'],'au-tryufel':['Трюфель','#44403C'],
  'au-shokolad':['Шоколад','#AF8A82'],'au-iriskovyy':['Ирисковый','#E4881D'],'au-vafelnyy':['Вафельный','#FDE68A'],
  'au-medovyy':['Медовый','#FBBF24'],'au-pryanyy':['Пряный','#D8633A'],'au-zakatnyy':['Закатный','#04842D'],
  'au-rassvetnyy':['Рассветный','#FDA4AF'],'au-sumerechnyy':['Сумеречный','#6366F1'],'au-poldnevnyy':['Полдневный','#FACC15'],
  'au-osenniy':['Осенний','#007A3A'],'au-noyabrskiy':['Ноябрьский','#838283'],'au-oktyabrskiy':['Октябрьский','#E37451'],
  'au-sentyabrskiy':['Сентябрьский','#D59B1B'],'au-bagryanyy':['Багряный','#B91C1C'],'au-purpurnyy':['Пурпурный','#8933E5'],
  'au-rubinovyy':['Рубиновый','#EC2E5F'],'au-granatovyy':['Гранатовый','#AA2350'],'au-vishnevyy':['Вишнёвый','#C92353'],
  'au-bordovyy':['Бордовый','#7F1D1D'],'au-malinovyy':['Малиновый','#DB2777'],'au-alyy':['Алый','#EF4444'],
  'au-oranzhevyy':['Оранжевый','#0F9544'],'au-mandarinovyy':['Мандариновый','#FB923C'],'au-persikovyy':['Персиковый','#FDBA74'],
  'au-abrikosovyy':['Абрикосовый','#08CB8B'],
  'bd-limon':['Лимон','#FACC15'],'bd-nebo':['Небо','#0EA5E9'],'bd-korall':['Коралл','#FF6B4A'],
  'bd-myata':['Мята','#34D399'],'bd-fuksiya':['Фуксия','#DB2777'],'bd-chernila':['Чернила','#1E1B4B'],
  'bd-persik':['Персик','#FB923C'],'bd-laym':['Лайм','#84CC16'],'bd-sahar':['Сахар','#FF4D8D'],
  'bd-siren':['Сирень','#8B5CF6'],'bd-yantar':['Янтарь','#FF9F1C'],'bd-biryuza':['Бирюза','#0D9488'],
  'bd-bagrec':['Багрец','#9B1B30'],'bd-les':['Лес','#15803D'],'bd-indigo':['Индиго','#4338CA'],
  'bd-oranzh':['Оранж','#F97316'],'bd-slanec':['Сланец','#64748B'],'bd-zoloto':['Золото','#D4A017'],
  'bd-fiolet':['Фиолет','#A855F7'],'bd-cian':['Циан','#06B6D4'],'bd-sharik':['Шарик','#EF4444'],
  'bd-konfetti':['Конфетти','#F472B6'],'bd-bant':['Бант','#EC4899'],'bd-tort':['Торт','#FDE68A'],
  'bd-krem':['Крем','#FEF3C7'],'bd-beze':['Безе','#FFF1F2'],'bd-marshmellou':['Маршмеллоу','#FCE7F3'],
  'bd-zhele':['Желе','#FF83CD'],'bd-marmelad':['Мармелад','#06A353'],'bd-ledenec':['Леденец','#FA555B'],
  'bd-vanil':['Ваниль','#0904DE'],'bd-karamel':['Карамель','#D97706'],'bd-shokolad':['Шоколад','#78350F'],
  'bd-klubnika':['Клубника','#E11D48'],'bd-malina':['Малина','#E6388E'],'bd-chernika':['Черника','#1E3A8A'],
  'bd-vishnya':['Вишня','#BE123C'],'bd-arbuz':['Арбуз','#F43F5E'],'bd-dynya':['Дыня','#A3E635'],
  'bd-ananas':['Ананас','#05DD2C'],'bd-kivi':['Киви','#8FDD2D'],'bd-mango':['Манго','#11B46A'],
  'bd-papayya':['Папайя','#04842D'],'bd-kokos':['Кокос','#FFF7ED'],'bd-banan':['Банан','#FDE047'],
  'bd-greypfrut':['Грейпфрут','#FB7185'],'bd-laymovyy':['Лаймовый','#AEF74C'],'bd-myatnyy':['Мятный','#2DD4BF'],
  'bd-mentol':['Ментол','#5EEAD4'],'bd-evkalipt':['Эвкалипт','#0F766E'],'bd-roza':['Роза','#FF5075'],
  'bd-pion':['Пион','#06829C'],'bd-tyulpan':['Тюльпан','#0A94E4'],'bd-narciss':['Нарцисс','#08F15E'],
  'bd-orhideya':['Орхидея','#C026D3'],'bd-iris':['Ирис','#6366F1'],'bd-fialka':['Фиалка','#966D0D'],
  'bd-vasilek':['Василёк','#3B82F6'],'bd-nezabudka':['Незабудка','#60A5FA'],'bd-gortenziya':['Гортензия','#A5B4FC'],
  'bd-shampanskoe':['Шампанское','#08F7A1'],'bd-igristoe':['Игристое','#FEF08A'],'bd-pudra':['Пудра','#FBCFE8'],
  'bd-blestki':['Блёстки','#1308B8'],'bd-glitter':['Глиттер','#E879F9'],'bd-raduga':['Радуга','#15A5FB'],
  'bd-neon':['Неон','#22D3EE'],'bd-plazma':['Плазма','#B3660E'],'bd-kometa':['Комета','#38BDF8'],
  'bd-salyut':['Салют','#056672'],'bd-svecha':['Свеча','#FBBF24'],'bd-ogonek':['Огонёк','#0F9544'],
  'bd-iskorka':['Искорка','#06D03B'],'bd-zvezdochka':['Звёздочка','#10EE43'],'bd-luna':['Луна','#E2E8F0'],
  'bd-solnce':['Солнце','#F59E0B'],'bd-rassvet':['Рассвет','#FDA4AF'],'bd-zakat':['Закат','#1AA65B'],
  'bd-oblako':['Облако','#EDF907'],'bd-vata':['Вата','#F8FAFC'],'bd-zefir':['Зефир','#06E0FF'],
  'bd-plombir':['Пломбир','#0A0804'],'bd-tiramisu':['Тирамису','#A16207'],'bd-ekler':['Эклер','#834626'],
  'bd-ponchik':['Пончик','#1193B3'],'bd-kapkeyk':['Капкейк','#F9A8D4'],'bd-makaron':['Макарон','#04B9EB'],
  'bd-praline':['Пралине','#92400E'],'bd-tryufel':['Трюфель','#44403C'],'bd-funduk':['Фундук','#9D5125'],
  'bd-ametist':['Аметист','#7C3AED'],'bd-sapfir':['Сапфир','#1D4ED8'],'bd-izumrud':['Изумруд','#059669'],
  'bd-rubin':['Рубин','#EC2E5F'],'bd-topaz':['Топаз','#00AF22'],'bd-opal':['Опал','#F5D0FE'],
  'bd-zhemchug':['Жемчуг','#030B13'],'bd-perlamutr':['Перламутр','#07F80A'],'bd-hrustal':['Хрусталь','#E0F2FE'],
  'bd-almaz':['Алмаз','#EB0315'],
  'cs-list':['Лист','#16A34A'],'cs-yagoda':['Ягода','#E11D48'],'cs-nebo':['Небо','#0EA5E9'],
  'cs-pesok':['Песок','#E7C07A'],'cs-chernila':['Чернила','#1E1B4B'],'cs-myata':['Мята','#34D399'],
  'cs-persik':['Персик','#FB923C'],'cs-siren':['Сирень','#8B5CF6'],'cs-krem':['Крем','#FEF3C7'],
  'cs-tuman':['Туман','#A8A29E'],'cs-yantar':['Янтарь','#FF9F1C'],'cs-biryuza':['Бирюза','#0D9488'],
  'cs-bagrec':['Багрец','#9B1B30'],'cs-laym':['Лайм','#84CC16'],'cs-indigo':['Индиго','#4338CA'],
  'cs-korall':['Коралл','#FF6B4A'],'cs-slanec':['Сланец','#64748B'],'cs-zoloto':['Золото','#D4A017'],
  'cs-fiolet':['Фиолет','#A855F7'],'cs-cian':['Циан','#06B6D4'],'cs-kamen':['Камень','#78716C'],
  'cs-galka':['Галька','#B3B3B5'],'cs-rakushka':['Ракушка','#FDE68A'],'cs-more':['Море','#0284C7'],
  'cs-briz':['Бриз','#7DD3FC'],'cs-volna':['Волна','#19B600'],'cs-pena':['Пена','#F8FAFC'],
  'cs-dyuna':['Дюна','#F2D191'],'cs-tropinka':['Тропинка','#A16207'],'cs-polyana':['Поляна','#4ADE80'],
  'cs-lug':['Луг','#55EF97'],'cs-pole':['Поле','#CA8A04'],'cs-roscha':['Роща','#166534'],
  'cs-sad':['Сад','#22C55E'],'cs-ogorod':['Огород','#65A30D'],'cs-teplica':['Теплица','#86EFAC'],
  'cs-balkon':['Балкон','#94A3B8'],'cs-okno':['Окно','#BAE6FD'],'cs-podokonnik':['Подоконник','#E7E5E4'],
  'cs-shtora':['Штора','#C4B5FD'],'cs-len':['Лён','#F2F6FB'],'cs-hlopok':['Хлопок','#F5F5F4'],
  'cs-sherst':['Шерсть','#D6D3D1'],'cs-shelk':['Шёлк','#FCE7F3'],'cs-barhat':['Бархат','#7C3AED'],
  'cs-zamsha':['Замша','#AC731E'],'cs-kozha':['Кожа','#78350F'],'cs-bumaga':['Бумага','#030B13'],
  'cs-karton':['Картон','#D6B48B'],'cs-mel':['Мел','#F1F5F9'],'cs-ugol':['Уголь','#1F2937'],
  'cs-grafit':['Графит','#374151'],'cs-sepiya':['Сепия','#92400E'],'cs-ohra':['Охра','#D59B1B'],
  'cs-umbra':['Умбра','#834626'],'cs-siena':['Сиена','#9A3412'],'cs-kinovar':['Киноварь','#DC2626'],
  'cs-lazur':['Лазурь','#0D95DE'],'cs-ultramarin':['Ультрамарин','#1D4ED8'],'cs-kobalt':['Кобальт','#1E40AF'],
  'cs-hrom':['Хром','#9FB4CF'],'cs-med':['Медь','#B45309'],'cs-bronza':['Бронза','#B78435'],
  'cs-latun':['Латунь','#E0AC32'],'cs-olovo':['Олово','#CBD5E1'],'cs-stal':['Сталь','#6F85A2'],
  'cs-chugun':['Чугун','#2A3A4E'],'cs-alyuminiy':['Алюминий','#E2E8F0'],'cs-titan':['Титан','#AAC5E6'],
  'cs-nikel':['Никель','#BEC4CC'],'cs-mhi':['Мхи','#3F6212'],'cs-paporotnik':['Папоротник','#21764B'],
  'cs-hvosch':['Хвощ','#4D7C0F'],'cs-iva':['Ива','#C9D5E3'],'cs-bereza':['Берёза','#00060B'],
  'cs-osina':['Осина','#E1E4E8'],'cs-yasen':['Ясень','#D4E6FA'],'cs-klen':['Клён','#C2410C'],
  'cs-dub':['Дуб','#8E573D'],'cs-buk':['Бук','#E1C5A2'],'cs-chay':['Чай','#C2954C'],
  'cs-kofe':['Кофе','#996854'],'cs-kakao':['Какао','#8B4518'],'cs-moloko':['Молоко','#FFFBEB'],
  'cs-slivki':['Сливки','#FFF7ED'],'cs-med2':['Мёд','#EAB308'],'cs-varene':['Варенье','#BE123C'],
  'cs-sirop':['Сироп','#F59E0B'],'cs-sok':['Сок','#F97316'],'cs-limonad':['Лимонад','#FDE047'],
  'cs-rassvet':['Рассвет','#FDA4AF'],'cs-polden':['Полдень','#FACC15'],'cs-sumerki':['Сумерки','#6366F1'],
  'cs-polnoch':['Полночь','#14213D'],'cs-rassvetnyy':['Рассветный','#08B5C6'],'cs-dnevnoy':['Дневной','#08F7A1'],
  'cs-vecherniy':['Вечерний','#874B04'],'cs-nochnoy':['Ночной','#292C62'],'cs-tihiy':['Тихий','#B5D6FD'],
  'cs-spokoynyy':['Спокойный','#A7F3D0'],
};

const hslHex = (h,s,l)=>{
  s/=100;l/=100;
  const a=s*Math.min(l,1-l);
  const f=n=>{const k=(n+h/30)%12;const c=l-a*Math.max(Math.min(k-3,9-k,1),-1);return Math.round(255*c).toString(16).padStart(2,'0');};
  return `#${f(0)}${f(8)}${f(4)}`;
};
const shade = code => {
  const raw = String(code || '').trim();
  const c = raw.toLowerCase();
  if (/^#[0-9a-f]{6}$/i.test(c)) return {name:'Цвет',hex:c.toUpperCase()};
  const exact = COLOR_MAP[c];
  if (exact) return {name:exact[0],hex:exact[1]};
  // synthetic backend ids: x-h240-…
  const syn = /^x-h(\d+)/i.exec(c);
  if (syn) return {name:'Оттенок',hex:hslHex(Number(syn[1])%360,72,48)};
  // unique fallback per code — never collapse different ids into one hex
  let hash = 0;
  for (let i = 0; i < c.length; i++) hash = (hash * 33 + c.charCodeAt(i)) >>> 0;
  return {name: raw || 'Секретный цвет', hex: hslHex(hash % 360, 70, 46)};
};
const plural = (n, one, few, many) => n+' '+((n%100>=11&&n%100<=14)?many:n%10===1?one:[2,3,4].includes(n%10)?few:many);
const count = n => plural(n??0,'участник','участника','участников');
const wishesCount = n => plural(n??0,'желание','желания','желаний');
const prettyDate = d => d ? new Intl.DateTimeFormat('ru',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}).format(new Date(d)) : 'Дата уточняется';
const budget = r => r?.budgetMax == null ? 'Без бюджета' : (r.budgetMin!=null&&r.budgetMax!==r.budgetMin?r.budgetMin+'–':'')+r.budgetMax+' '+(r.currency||'BYN');
const urlFor = page => {
  const section = {home:'/',find:'/find',profile:'/cabinet',rooms:'/rooms',lists:'/cabinet/wishlists',room:'/room',settings:'/admin',people:'/colors',requests:'/room/requests',wish:'/room/wishlist',recipient:'/room/recipient',chat:'/room/chat',help:'/rules',legal:'/legal/about',personal:'/cabinet/wishlists/'+encodeURIComponent(page.id),shared:'/shared/'+encodeURIComponent(page.id)}[page.name] || '/';
  const query = new URLSearchParams();
  if(demoMode && import.meta.env.VITE_DEMO_MODE !== 'true')query.set('demo','1');
  if(page.id!=null && !['personal','shared'].includes(page.name))query.set('roomId',page.id);
  return (location.protocol==='file:'?'#':'')+section+(query.size?'?'+query:'');
};
const readPage = () => {
  const p = (location.protocol==='file:'?(location.hash.slice(1).split('?')[0]||'/'):location.pathname).replace(/\/$/,'') || '/';
  const id = new URLSearchParams(location.protocol==='file:'?location.hash.split('?')[1]:location.search).get('roomId');
  if(p.startsWith('/shared/'))return {name:'shared',id:decodeURIComponent(p.split('/').at(-1))};
  if(/^\/cabinet\/wishlists\/[^/]+$/.test(p))return {name:'personal',id:decodeURIComponent(p.split('/').at(-1))};
  const names = {'/':'home','/enter':'find','/find':'find','/rooms':'rooms','/room':'room','/admin':'settings','/colors':'people','/room/requests':'requests','/room/wishlist':'wish','/room/recipient':'recipient','/room/chat':'chat','/cabinet':'profile','/cabinet/wishlists':'lists','/rules':'help','/legal/about':'legal'};
  const name=names[p]||'home';
  return id?{name,id}:{name};
};
const initialPage=readPage();
const asset = name => window.__TAINO_ASSETS__?.[name] || '/assets/'+name;
const paths = {
 home:'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z', search:'M21 21l-4-4M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
 user:'M20 21a8 8 0 0 0-16 0M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z', plus:'M12 4v16M4 12h16', left:'m12 5-7 7 7 7M5 12h15', right:'m12 5 7 7-7 7M4 12h15', chevron:'m6 9 6 6 6-6', close:'m6 6 12 12M6 18 18 6', check:'m5 12 4 4L19 6', copy:'M8 8h12v13H8zM16 8V3H3v13h5', gift:'M3 8h18v5H3zM5 13h14v8H5zM12 8v13M12 8c-7 0-7-6-4-6 2 0 4 4 4 6 0-2 2-6 4-6 3 0 3 6-4 6Z', calendar:'M5 5h14v16H5zM5 10h14M8 3v4m8-4v4m-8 7h2m3 0h2', edit:'m3 21 5-1L21 7l-4-4L4 16zM14 6l4 4', chat:'M20 16a2 2 0 0 1-2 2H8l-5 3V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2Z', link:'m9 15 6-6m-8 5-2 2a3 3 0 0 0 4 4l4-4m-2-8 4-4a3 3 0 0 1 4 4l-2 2',
};
function Icon({name,filled=false,size=22}) {return <svg width={size} height={size} viewBox="0 0 24 24" fill={filled?'currentColor':'none'} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>;}
function Button({children,tone='light',icon,arrow=false,className='',pending=false,pendingLabel='Выполняем…',disabled=false,...props}) {
  return <button type="button" className={'button '+tone+' '+className} disabled={disabled||pending} aria-busy={pending||undefined} {...props}>
    {pending?<span className="button-spinner" aria-hidden="true"/>:icon&&<Icon name={icon} size={19}/>}
    <span>{pending?pendingLabel:children}</span>
    {arrow&&!pending&&<span className="arrow"><Icon name="right" size={20}/></span>}
  </button>;
}
function Field({label,children,...props}){return <label className="field"><span>{label}</span>{children||<input {...props}/>}</label>;}
function Heading({title,caption,center=false}){return <header className={'heading '+(center?'tc':'')}><h1>{title}</h1>{caption&&<p>{caption}</p>}</header>;}
function Empty({children}){return <p className="empty">{children}</p>;}
function Art({kind='cards',color,compact=false}){
  return <div className={'art art-'+kind+(compact?' compact':'')} aria-hidden="true">
    <img className="spark left-spark" src={asset('spark.png')} alt="" />
    <img className="spark right-spark" src={asset('spark.png')} alt="" />
    {kind==='reveal'?<><img className="card-fan" src={asset('cards.png')} alt=""/><span className="color-card" style={{'--card':color?.hex||'#4AA8E8'}}>✦</span></>:<img className="art-main" src={asset(kind+'.png')} alt="" />}
    {['cards','reveal','draw','rabbit','envelope','gift','search-key','search-public'].includes(kind)&&<img className="cloud-bed" src={asset('clouds.png')} alt=""/>}
  </div>;
}
function RoomRow({room,onClick}){return <button className="row" onClick={onClick}><span className="tile-icon">{themes[room.theme]?.[0]||'🎁'}</span><span className="row-font"><b>{room.title}</b><small>{count(room.memberCount)} · {budget(room)}</small></span><span className="row-end"><small className="tag">{phases[room.phase]||'Открыта'}</small>{room.myRole==='OWNER'&&<small>Организатор</small>}</span><Icon name="right" size={15}/></button>;}
function WishRow({item,children,onClick,onEdit}) {
  return <div className="wish-wrap"><div className="row wish-row">
    <button type="button" className="wish-open" onClick={onClick} aria-label={'Подробнее: '+item.title}>
      {item.imageUrl?<img className="wish-thumb" src={imageUrl(item.imageUrl)} alt=""/>:<span className="tile-icon">{item.icon||'🎁'}</span>}
      <span className="row-font"><b>{item.title}</b><small>Подробнее</small></span>
      <Icon name="right" size={18}/>
    </button>
    {onEdit&&<button className="icon-button" type="button" aria-label={'Редактировать: '+item.title} onClick={onEdit}><Icon name="edit" size={17}/></button>}
  </div>{children}</div>;
}
function Timer({date}) {
  const [now,setNow]=useState(Date.now());
  useEffect(()=>{const id=setInterval(()=>setNow(Date.now()),1000);return ()=>clearInterval(id);},[]);
  if(!date)return <span>Дата уточняется</span>;
  const left=Math.max(0,Math.floor((new Date(date).getTime()-now)/1000));
  const parts=[Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60].map(x=>String(x).padStart(2,'0'));
  return <strong>{left>=86400?Math.floor(left/86400)+' д · ':''}{parts.join(':')}</strong>;
}

function App(){
  const [page,setPage]=useState(initialPage),[dialog,setDialog]=useState(null),[user,setUser]=useState(null),[boot,setBoot]=useState(true),[authError,setAuthError]=useState('');
  const [data,setData]=useState(null),[error,setError]=useState(''),[rev,setRev]=useState(0),[busy,setBusy]=useState(false),[notice,setNotice]=useState(''),[wipe,setWipe]=useState(null);
  const [archived,setArchived]=useState(false),[tab,setTab]=useState('code'),[q,setQ]=useState(''),[expand,setExpand]=useState({rooms:true,lists:false}),[adminMode,setAdminMode]=useState(false);
  const lock=useRef(false),toastId=useRef(), modalRef=useRef(null), nextCloudPage=useRef(null);
  const notify = text => {setNotice(text);clearTimeout(toastId.current);toastId.current=setTimeout(()=>setNotice(''),2900);};
  const reload=()=>setRev(v=>v+1);
  const act=async (work,{reloadData=true}={})=>{
    if(lock.current)return;lock.current=true;setBusy(true);
    try{await work();if(reloadData)reload();}
    catch(e){notify(e.message||'Что-то пошло не так.');}
    finally{lock.current=false;setBusy(false);}
  };
  const finishWelcome=()=>localStorage.setItem('taino-onboarded','1');
  const dismiss=()=>{if(dialog?.type==='onboard')finishWelcome();setDialog(null);};
  const go=(next,{cloud=false,replace=false}={})=>{
    if(nextCloudPage.current)return;
    const apply=()=>{setDialog(null);setAdminMode(false);setData(null);setError('');setPage(next);history[replace?'replaceState':'pushState']({taino:true},'',urlFor(next));document.querySelector('.screen')?.scrollTo(0,0);};
    if(!cloud || matchMedia('(prefers-reduced-motion: reduce)').matches){apply();return;}
    nextCloudPage.current=apply;
    setWipe({phase:'cover',direction:cloud==='down'?'down':'up'});
  };
  const advanceCloud=event=>{
    if(event.target!==event.currentTarget)return;
    if(wipe?.phase==='cover' && nextCloudPage.current){
      const apply=nextCloudPage.current;
      apply();
      setWipe({...wipe,phase:'reveal'});
    }else if(wipe?.phase==='reveal'){
      nextCloudPage.current=null;
      setWipe(null);
    }
  };
  const back=()=>{
    if(nextCloudPage.current)return;
    if(dialog){if(dialog.type!=='drawing'&&!busy)dismiss();return;}
    if(history.state?.taino && page.name!=='home'){history.back();return;}
    go({name:'home'},{replace:true});
  };
  useEffect(()=>{
    const onPop=()=>{nextCloudPage.current=null;setWipe(null);setDialog(null);setError('');setData(null);setAdminMode(false);setPage(readPage());};
    addEventListener('popstate',onPop);return()=>removeEventListener('popstate',onPop);
  },[]);
  useEffect(()=>{
    const b=telegram?.BackButton;
    if(b){if(dialog||page.name!=='home')b.show();else b.hide();b.onClick(back);}
    function escape(e){if(e.key==='Escape'&&dialog&&dialog.type!=='drawing'&&!busy)back();
      const container=modalRef.current;
      if(e.key==='Tab'&&dialog&&container){
        const focusables=[...container.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled])')].filter(el=>el.offsetParent!==null);
        const first=focusables[0],last=focusables.at(-1);
        if(!first){e.preventDefault();return;}
        if(e.shiftKey&&(document.activeElement===first||document.activeElement===container)){e.preventDefault();last.focus();}
        else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
      }}
    addEventListener('keydown',escape);
    return()=>{b?.offClick(back);removeEventListener('keydown',escape);};
  },[dialog,page,busy]);
  useEffect(()=>{
    if(!dialog)return;
    const prev=document.activeElement;
    modalRef.current?.focus();
    return()=>{if(prev?.isConnected)prev.focus();};
  },[dialog?.type]);
  useEffect(()=>{
    async function start(){
      telegram?.ready();telegram?.expand();
      const param=telegram?.initDataUnsafe?.start_param || params.get('tgWebAppStartParam') || '';
      if(!demoMode && initialPage.name!=='shared' && !param.startsWith('wish_') && !telegram?.initData){setBoot(false);return;}
      try{
        if(param.startsWith('wish_'))go({name:'shared',id:param.slice(5)},{replace:true});
        if(demoMode || telegram?.initData){
          setUser(await api.login(telegram?.initData));
          let visitorKey=localStorage.getItem('taino-visitor');
          if(!visitorKey){visitorKey=crypto.randomUUID();localStorage.setItem('taino-visitor',visitorKey);}
          const code=param.match(/^(?:trk_|t_)(.+)/)?.[1];
          Promise.resolve(api.track({visitorKey,code,startParam:param,referrer:document.referrer})).catch(()=>{});
          if(param.startsWith('room_')){const result=await api.join({code:param.slice(5).toUpperCase()});go({name:'room',id:result.room.id},{replace:true});}
          else if(location.pathname==='/rooms/new')setDialog({type:'wizard'});
          else if(initialPage.name==='home'&&!param.startsWith('wish_')&&(!localStorage.getItem('taino-onboarded')||(demoMode&&params.get('welcome')==='1')))setDialog({type:'onboard'});
        }
      }catch(e){setAuthError(e.message);}
      finally{setBoot(false);}
    }
    start();
  },[]);
  useEffect(()=>{
    if(boot || (!user && page.name!=='shared'))return;
    let current=true;
    const id=page.id;
    async function fetchPage(){
      switch(page.name){
        case 'home': return {rooms:await api.rooms(false),lists:await api.wishlists()};
        case 'rooms': return {rooms:await api.rooms(archived)};
        case 'find': return {rooms:tab==='public'?await api.publicRooms(q):[]};
        case 'lists': return {lists:await api.wishlists()};
        case 'personal': return {list:await api.wishlist(id,false)};
        case 'shared': return {list:await api.shared(id)};
        case 'room': {const detail=await api.room(id);const [assignment,participants]=await Promise.all([detail.room.participates?api.assignment(id):null,detail.room.hasAdminTab&&detail.room.canTune?api.people(id):null]);return {...detail,assignment,people:participants?.participants};}
        case 'settings': return await api.room(id);
        case 'wish': {const detail=await api.room(id);return {...detail,list:await api.wishlist(id,true)};}
        case 'recipient': return {assignment:await api.assignment(id),...(await api.room(id))};
        case 'people': {const detail=await api.room(id);return {...detail,people:detail.room.hasAdminTab?(await api.people(id)).participants:[]};}
        case 'requests': {const detail=await api.room(id);const requests=await api.requests(id,detail.room.hasAdminTab);return {...detail,requests:Array.isArray(requests)?requests:requests?.requests||[]};}
        case 'chat': return demoMode?{thread:await demo.chat(id)}:{};
        default:return {};
      }
    }
    fetchPage().then(v=>{if(current){setData(v);setError('');}}).catch(e=>{if(current)setError(e.message);});
    return()=>{current=false;};
  },[page,rev,user,boot,archived,tab,q]);
  useEffect(()=>{
    const cloudArt=new Image();
    cloudArt.src=asset('cloud-transition.png');
  },[]);
  useEffect(()=>{
    if(boot||!user||page.name!=='home'||dialog||location.pathname==='/rooms/new')return;
    if(!localStorage.getItem('taino-onboarded'))setDialog({type:'onboard'});
  },[boot,user,page.name,dialog]);
  const show=(type,extra={})=>setDialog({type,...extra});
  const confirm=(title,caption,label,run)=>show('confirm',{title,caption,label,run});
  const copyText=async (value,message)=>{if(!value)throw new Error('Нечего копировать.');try{await navigator.clipboard.writeText(value);notify(message);}catch{show('copyValue',{value});}};
  const inviteLinkOf=r=>r?.inviteLink||(r?.code?`${botUrl}?startapp=room_${r.code}`:'');
  const shareInviteToTelegram=r=>{
    const link=inviteLinkOf(r);
    if(!link)throw new Error('Ссылка приглашения недоступна.');
    const text=`Приглашаю в комнату «${r.title}» в ТАЙНО. Код: ${r.code}`;
    const share=`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`;
    if(typeof telegram?.openTelegramLink==='function')telegram.openTelegramLink(share);
    else window.open(share,'_blank','noopener,noreferrer');
  };
  const roomPage=id=>go({name:'room',id},{cloud:['home','rooms'].includes(page.name)?'up':false});
  const openProfile=()=>go({name:'profile'});
  const shareRoom=r=>show('invite',{room:r});
  const openUserWish=id=>go({name:'wish',id});
  const openList=id=>go({name:'personal',id});
  const openRecipient=id=>go({name:'recipient',id},{cloud:'down'});
  const join=(payload,name)=>act(async()=>{const response=await api.join(payload);if(name?.trim()&&response.me?.canEdit){try{await api.saveForm(response.room.id,{displayName:name.trim()});}catch{notify('Ты в комнате. Имя пока не сохранилось.');}}go({name:'room',id:response.room.id},{cloud:true});},{reloadData:false});
  const pendingDraw=(r,redraw)=>confirm(redraw?'Провести жеребьёвку заново?':'Начать жеребьёвку?',redraw?'Участники получат новые пары.':'Сразу после этого участники увидят цвет и вишлист своего получателя.',redraw?'Переразыграть':'Провести жеребьёвку',async()=>{
    await api.draw(r.id,redraw);
    show('drawing');
    await new Promise(resolve=>setTimeout(resolve,matchMedia('(prefers-reduced-motion: reduce)').matches?50:1400));
    const value=r.participates?await api.assignment(r.id):null;
    if(value?.available)show('reveal',{assignment:value,room:r});else{setDialog(null);notify('Жеребьёвка прошла');}
  });
  const listRows=(rows=[])=>rows.length?rows.map(list=><button key={list.id} className="row" onClick={()=>openList(list.id)}><span className="tile-icon">🎁</span><span className="row-font"><b>{list.title}</b><small>{wishesCount(list.itemCount)}</small></span><Icon name="right" size={18}/></button>):<Empty>Здесь ещё нет вишлистов.</Empty>;
  const roomRows=(rows=[])=>rows.length?([...rows].sort((a,b)=>Number(b.phase==='DRAW_DONE')-Number(a.phase==='DRAW_DONE')).map(r=><RoomRow key={r.id} room={r} onClick={()=>roomPage(r.id)}/>)):<Empty>Здесь пока нет комнат.</Empty>;
  const r=data?.room;
  const a=data?.assignment;
  const list=data?.list;
  const canEdit=page.name==='personal'||Boolean((list?.canEdit??data?.me?.canEdit)&&r?.participates);
  const chooseAttach=(choice={})=>act(async()=>{const options=choice.id?(await api.rooms(false)).filter(x=>x.participates&&!x.drawLocked):await api.wishlists();show('attach',{options,...choice});},{reloadData:false});
  const requests=()=>go({name:'requests',id:r.id});
  const profileName=[user?.firstName,user?.lastName].filter(Boolean).join(' ')||'Мой профиль';
  function screen(){
    if(boot)return <div className="splash"><span>✦</span><p>Открываем ТАЙНО…</p></div>;
    if(!user&&page.name!=='shared')return <><Heading title="У каждого чуда есть свой цвет" caption={authError||'Открой ТАЙНО в Telegram, чтобы начать обмен подарками.'}/><Art/><a className="button dark" href={botUrl}>Открыть в Telegram <Icon name="right"/></a></>;
    if(error)return <><Heading title="Не удалось открыть экран" caption={error}/><Button tone="dark" onClick={reload}>Попробовать ещё раз</Button></>;
    if(!data&&!['home','find','rooms','lists','profile','help','legal'].includes(page.name))return <div className="splash"><span>✦</span><p>Загрузка…</p></div>;
    switch(page.name){
      case 'home':return <>
        <div className="hero"><h1>У каждого чуда есть<br/> свой цвет <img src={asset('accent.png')} alt=""/></h1><Art/></div>
        <div className="stack"><Button tone="dark" arrow onClick={()=>show('wizard')}>Создать комнату</Button><Button arrow onClick={()=>go({name:'find'})}>Присоединиться</Button></div>
        {[['rooms','Мои комнаты'],['lists','Мои вишлисты']].map(([name,title])=><section className="home-section" key={name}><div className="group-head"><button className="group-toggle" onClick={()=>setExpand({...expand,[name]:!expand[name]})} aria-expanded={expand[name]}>{title}<span className={expand[name]?'turn':''}><Icon name="chevron" size={18}/></span></button><button className="text-action" onClick={()=>go({name})}>Все <Icon name="right" size={15}/></button></div>
          {expand[name]&&<div className="stack accordion">{!data?<Empty>Загрузка…</Empty>:name==='rooms'?roomRows(data.rooms.slice(0,2)):listRows(data.lists.slice(0,2))}</div>}</section>)}
      </>;
      case 'rooms':return <><Heading title="Мои комнаты"/><Tabs value={archived?'archive':'active'} onChange={v=>setArchived(v==='archive')} options={{active:'Активные',archive:'Завершённые'}}/><div className="stack">{roomRows(data?.rooms)}</div></>;
      case 'find':return <><Heading title="Найти комнату"/><Tabs value={tab} onChange={setTab} options={{code:'По коду',public:'Публичные'}}/>
        {tab==='code'?<form className="stack" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);join({code:f.get('code').trim().toUpperCase()},f.get('name'));}}><Field label="Код комнаты" name="code" placeholder="Например, 8F3KD2" required autoCapitalize="characters" maxLength={32}/><Field label="Как тебя называть?" name="name" placeholder="Можно оставить пустым" maxLength={50}/><Button type="submit" tone="dark" arrow pending={busy} pendingLabel="Входим…">Войти</Button>{demoMode&&<small className="hint">Для пробы можно ввести код OFFICE</small>}</form>:<div className="stack"><Field label="Поиск по названию" value={q} onChange={e=>setQ(e.target.value)} placeholder="Найти комнату"/>{data?.rooms?.length?data.rooms.map(x=><RoomRow key={x.id} room={x} onClick={()=>show('join',{room:x})}/>):<Empty>Комнаты не найдены.</Empty>}</div>}
        <Art key={tab} kind={tab==='public'?'search-public':'search-key'} compact/>
      </>;
      case 'room':{
        const before=r.phase==='REGISTRATION', ended=r.phase==='FINISHED'||r.archived;
        const participants=data.people?.filter(x=>x.participates).length??r.memberCount;
        return <><Heading title={r.title+' '+(themes[r.theme]?.[0]||'')} center caption={count(r.memberCount)+' · Бюджет '+budget(r)}/>
          {ended?<div className="glass timer"><span>Обмен завершён</span></div>:<div className="glass timer"><span><Icon name="calendar" size={18}/>{before?'До жеребьёвки':'До вручения'}</span><Timer date={before?r.registrationEndsAt:r.deliveryAt}/></div>}
          {!ended&&<p className="hint">{before?'Жеребьёвка':'Подарить до'} {prettyDate(before?r.registrationEndsAt:r.deliveryAt)}{!before&&r.deliveryPlace?' · '+r.deliveryPlace:''}</p>}
          {a?.available&&<button className="recipient-panel" onClick={()=>openRecipient(r.id)}><span className="mini-color" style={{'--card':shade(a.colorCode).hex}}>✦</span><span><b>Вишлист получателя</b><small>{shade(a.colorCode).name} · {phases[r.phase]}</small></span><Icon name="right"/></button>}
          {before&&<div className="participants"><div className="group-head"><h2>Участники · {r.memberCount}</h2>{r.hasAdminTab&&<button type="button" role="switch" aria-checked={adminMode} onClick={()=>setAdminMode(!adminMode)} className={'switch '+(adminMode?'on':'')}>Админ <i/></button>}</div>
          <div className="deck sealed" aria-label="Участники">{Array.from({length:Math.min(r.memberCount,5)},(_,i)=><span className="mini-color sealed-seat" key={i} aria-hidden="true">?</span>)}<button className="mini-color neutral" onClick={()=>shareRoom(r)} aria-label="Пригласить"><Icon name="plus"/></button></div>
          <p className="hint">Цвета скрыты до жеребьёвки — у каждого участника свой уникальный цвет.</p></div>}
          {!before&&r.hasAdminTab&&<div className="group-head"><h2>Панель комнаты</h2><button type="button" role="switch" aria-checked={adminMode} onClick={()=>setAdminMode(!adminMode)} className={'switch '+(adminMode?'on':'')}>Админ <i/></button></div>}
          <div className="stack">{r.participates&&<Button icon="gift" arrow onClick={()=>openUserWish(r.id)}>Мой вишлист</Button>}
          {before&&<Button icon="link" onClick={()=>shareRoom(r)}>Пригласить друзей</Button>}
          {adminMode&&r.hasAdminTab&&<><Button icon="user" arrow onClick={()=>go({name:'people',id:r.id})}>Участники комнаты</Button><Button onClick={requests}>Запросы на изменения</Button></>}
          {r.canTune&&<Button icon="edit" arrow onClick={()=>go({name:'settings',id:r.id})}>Настройки комнаты</Button>}
          {r.canTune&&!ended&&<><Button tone="dark" disabled={participants<3||busy} onClick={()=>pendingDraw(r,!before)}>{before?'Провести жеребьёвку':'Переразыграть'}</Button>{participants<3&&<p className="hint">Для жеребьёвки нужно минимум 3 участника.</p>}</>}
          {before&&r.myRole!=='OWNER'&&<Button tone="quiet" onClick={()=>confirm('Покинуть комнату?','Твой вишлист больше не будет участвовать в обмене.','Покинуть комнату',async()=>{await api.leave(r.id);go({name:'home'});})}>Покинуть комнату</Button>}</div></>;
      }
      case 'lists':return <><Heading title="Мои вишлисты"/><div className="stack">{listRows(data?.lists)}<Art kind="gift" compact/><Button tone="pink" icon="plus" onClick={()=>show('listName')}>Новый вишлист</Button></div></>;
      case 'personal':
      case 'wish':return <><Heading title={page.name==='wish'?'Твой вишлист':list.title} caption={page.name==='wish'?r.title:wishesCount(list.items?.length)}/><div className="stack">
        {list.items?.length?list.items.map(item=><WishRow key={item.id} item={item} onClick={()=>show('itemDetails',{item,...(canEdit?{edit:{id:page.id,inRoom:page.name==='wish'}}:{})})} onEdit={canEdit?()=>show('item',{item,id:page.id,inRoom:page.name==='wish'}):undefined}/>):<Empty>Пока нет желаний. Добавь первое!</Empty>}
        {canEdit&&<Button icon="plus" onClick={()=>show('item',{id:page.id,inRoom:page.name==='wish'})}>Добавить желание</Button>}
        {page.name==='wish'?<>{canEdit&&<Button onClick={()=>chooseAttach({roomId:r.id})}>Добавить из личного вишлиста</Button>}{canEdit&&r.secrecyMode==='OPEN'&&<Button tone="dark" onClick={()=>act(async()=>show('note',{id:r.id,form:await api.form(r.id)}),{reloadData:false})}>Заметка и данные дарителю</Button>}{!canEdit&&r.participates&&!r.archived&&<Button onClick={requests}>Запросить изменения</Button>}<Button tone="pink" onClick={()=>roomPage(r.id)}>Готово</Button></>:<>
        <Button icon="link" onClick={()=>show('share',{list})}>Поделиться списком</Button><Button icon="gift" onClick={()=>chooseAttach({id:list.id})}>Добавить в комнату</Button><Button icon="edit" onClick={()=>show('listName',{list})}>Переименовать</Button><Button tone="quiet" onClick={()=>confirm('Удалить вишлист?','Желания из этого личного списка будут удалены.','Удалить',async()=>{await api.deleteList(list.id);go({name:'lists'});})}>Удалить список</Button></>}
        </div></>;
      case 'recipient':{
        if(!a?.available)return <><Heading title="Вишлист получателя"/><Empty>Он откроется после жеребьёвки.</Empty></>;
        const color=shade(a.colorCode);
        const open=a.secrecyMode==='OPEN';
        return <><div className="recipient-heading"><Heading title={'Вишлист · '+color.name} caption={r.title}/><span className="mini-color" style={{'--card':color.hex}}>✦</span></div>
          <div className="glass details"><b>{budget(a)}</b><span>Подарить до {prettyDate(a.deliveryAt)}</span>{a.deliveryPlace&&<span>{a.deliveryPlace}</span>}</div>
          {open&&(a.note||a.wbPickup||a.contactLink)&&<div className="glass details"><b>От получателя</b>{a.note&&<span>{a.note}</span>}{a.wbPickup&&<span>Пункт выдачи WB · {a.wbPickup}</span>}{webUrl(a.contactLink)&&<a href={webUrl(a.contactLink)} target="_blank" rel="noreferrer">Открыть контакт ↗</a>}</div>}
          <div className="stack">{a.wishlist?.length?a.wishlist.map(item=><WishRow key={item.id} item={item} onClick={()=>show('itemDetails',{item})}>{item.claimedByOther?<span className="claimed">Это желание уже выбрали</span>:item.claimable&&<Button tone={item.claimedByMe?'selected':'light'} icon={item.claimedByMe?'check':'gift'} disabled={busy} onClick={()=>act(()=>api.claim(r.id,item.id,!item.claimedByMe))}>{item.claimedByMe?'Подарю · снять отметку':'Подарю'}</Button>}</WishRow>):<Empty>Получатель пока ничего не добавил.</Empty>}
          {demoMode&&<Button tone="dark" icon="chat" onClick={()=>go({name:'chat',id:r.id})}>Задать вопрос получателю</Button>}
          <Button arrow onClick={()=>roomPage(r.id)}>В комнату</Button></div></>;
      }
      case 'chat':return !demoMode?<Empty>Этот чат доступен только в демо.</Empty>:<><Heading title="Анонимный чат" caption="Вопрос получателю о подарке"/><div className="chat-box glass">{data.thread?.length?data.thread.map(entry=><div className="chat-line" key={entry.id}>{entry.message}</div>):<Empty>Задай вопрос о пожеланиях или уточни детали подарка.</Empty>}</div><form className="stack" onSubmit={e=>{e.preventDefault();const form=e.currentTarget;const message=new FormData(form).get('message').trim();if(message)act(async()=>{await demo.sendChat(page.id,message);form.reset();notify('Сообщение добавлено в демо');});}}><Field label="Сообщение" name="message" placeholder="Например, какой оттенок тебе нравится?" required maxLength={500}/><Button type="submit" tone="pink" pending={busy} pendingLabel="Отправляем…">Отправить</Button></form><p className="hint">Демо чата. Сообщения остаются в этом браузере.</p></>;
      case 'settings':return <><Heading title="Настройки комнаты" caption={r.title}/>{r.canTune?<div className="stack"><Button tone="dark" icon="edit" onClick={()=>show('wizard',{room:r})}>Изменить настройки</Button><Button onClick={()=>shareRoom(r)}>Код и ссылка приглашения</Button>{r.hasAdminTab&&<Button onClick={()=>go({name:'people',id:r.id})}>Участники комнаты</Button>}<Button tone="quiet" onClick={()=>confirm('Удалить комнату?','Участники потеряют доступ к обмену.','Удалить комнату',async()=>{await api.deleteRoom(r.id);go({name:'home'});})}>Удалить комнату</Button></div>:<Empty>Настройки доступны организатору.</Empty>}</>;
      case 'people':return <><Heading title="Участники комнаты" caption={r.title}/><div className="stack">{data.people?.map(person=><div key={person.memberId} className="row"><span className="mini-color small" style={{'--card':shade(person.colorCode).hex}}>✦</span><span className="row-font"><b>{person.displayName||person.firstName||'Участник'}</b>{person.username&&<small>@{person.username}</small>}</span><button className="pill" onClick={()=>act(async()=>{const [form,list]=await Promise.all([api.form(r.id,person.memberId),api.wishlist(r.id,true,person.memberId)]);show('person',{person,form,list,room:r});},{reloadData:false})}>Изменить</button></div>)}<Button icon="plus" onClick={()=>shareRoom(r)}>Пригласить участника</Button></div></>;
      case 'requests':return <><Heading title="Запросы на изменения" caption={r.title}/><div className="stack">{data.requests.length?data.requests.map(entry=><div className="glass details" key={entry.id}><b>{entry.displayName||'Запрос'}</b><span>{entry.reason}</span><span>{entry.requestedChanges||entry.addTitle}</span><small>{{PENDING:'На рассмотрении',APPROVED:'Принят',REJECTED:'Отклонён'}[entry.status]||entry.status}</small>{r.hasAdminTab&&entry.status==='PENDING'&&<><Button tone="pink" disabled={busy} onClick={()=>act(()=>api.decide(r.id,entry.id,{approve:true,editWindowHours:24}))}>Принять · 24 ч</Button><Button disabled={busy} onClick={()=>act(()=>api.decide(r.id,entry.id,{approve:false,editWindowHours:0}))}>Отклонить</Button></>}</div>):<Empty>Запросов пока нет.</Empty>}{r.participates&&<Button tone="dark" onClick={()=>show('request',{id:r.id})}>Новый запрос</Button>}</div></>;
      case 'profile':return <><div className="profile"><div className="avatar">{telegram?.initDataUnsafe?.user?.photo_url?<img src={telegram.initDataUnsafe.user.photo_url} alt=""/>:<span>✦</span>}</div><Heading title={profileName} center caption={user?.username?'@'+user.username:undefined}/></div><div className="stack"><Button icon="gift" arrow onClick={()=>go({name:'lists'})}>Мои вишлисты</Button><Button arrow onClick={()=>go({name:'help'})}>Как работает ТАЙНО</Button><Button arrow onClick={()=>go({name:'legal'})}>О сервисе</Button></div></>;
      case 'help':return <><Heading title="Как работает ТАЙНО"/><Art compact/><div className="stack">{['Создай комнату или войди по коду.','Добавь желания в вишлист комнаты.','После жеребьёвки открой цвет и вишлист получателя.','Отметь подарок и вручи его к дате обмена.'].map((x,i)=><p className="glass rule" key={x}><b>{i+1}</b>{x}</p>)}</div></>;
      case 'legal':return <><Heading title="О сервисе" caption="ТАЙНО помогает друзьям обмениваться подарками."/><div className="glass details"><b>Приватность</b><span>В режиме «Тайно» даритель видит цвет и желания получателя. В режиме «Нетайно» доступны сведения, которыми получатель поделился для вручения.</span></div><a className="button light" href={botUrl}>Открыть бота в Telegram ↗</a></>;
      case 'shared':return <><Heading title={list.title} caption="Вишлист · ТАЙНО"/><div className="stack">{list.items?.length?list.items.map(item=><WishRow key={item.id} item={item} onClick={()=>show('itemDetails',{item})}/>):<Empty>В списке пока нет желаний.</Empty>}</div><Art kind="gift" compact/><a className="button light" href={botUrl}>Открыть ТАЙНО в Telegram ↗</a></>;
      default:return null;
    }
  }
  function modal(){
    const d=dialog;
    const formValue=e=>new FormData(e.currentTarget);
    const submit=(handler)=>e=>{e.preventDefault();const values=formValue(e);act(()=>handler(values));};
    const close=dismiss;
    switch(d.type){
      case 'wizard':return <Wizard room={d.room} busy={busy} onClose={close} onSave={values=>act(async()=>{const out=d.room?await api.updateRoom(d.room.id,values):await api.createRoom(values);if(d.room){close();notify('Настройки сохранены');}else show('created',{room:out.room});})}/>;
      case 'onboard':return <div className="welcome">
        <header className="welcome-top">
          <span className="logo"><img src={asset('taino-logo.svg')} alt="ТАЙНО" width="188" height="58"/></span>
        </header>
        <img className="welcome-hero" src={asset('welcome.png')} alt=""/>
        <div className="welcome-copy">
          <h1 id="welcome-title">Обмен подарками<br/>без спойлеров</h1>
          <img className="welcome-accent" src={asset('accent.png')} alt=""/>
          <p>Создавай комнату, собирай вишлисты и узнай своего получателя в день жеребьёвки.</p>
        </div>
        <div className="welcome-feature glass">
          <img src={asset('welcome-cards.png')} alt=""/>
          <div><b>Цвет вместо имени</b><p>После жеребьёвки открывается только цвет твоего получателя — без имени.</p></div>
        </div>
        <div className="stack welcome-actions">
          <Button tone="dark" arrow onClick={()=>{finishWelcome();show('wizard');}}>Создать комнату</Button>
          <Button arrow onClick={()=>{finishWelcome();go({name:'find'},{cloud:'down'});}}>Присоединиться</Button>
        </div>
        <img className="welcome-clouds" src={asset('clouds.png')} alt=""/>
      </div>;
      case 'created':
      case 'invite':return <><Heading title={d.type==='created'?'Комната создана!':'Пригласи друзей'} caption={d.room.title} center/><div className="glass invite-code"><strong>{d.room.code}</strong></div><Art kind="rabbit" compact/><div className="stack"><Button tone="dark" icon="chat" onClick={()=>act(()=>shareInviteToTelegram(d.room),{reloadData:false})}>Переслать в Telegram</Button><Button icon="copy" onClick={()=>act(()=>copyText(d.room.code,'Код скопирован'),{reloadData:false})}>Скопировать код</Button>{d.type==='created'?<><Button tone="pink" arrow onClick={()=>go({name:'room',id:d.room.id},{cloud:true})}>В комнату</Button>{d.room.participates&&<Button onClick={()=>openUserWish(d.room.id)}>Заполнить вишлист</Button>}</>:<Button onClick={close}>Готово</Button>}</div></>;
      case 'join':return <form className="stack" onSubmit={e=>{e.preventDefault();join({roomId:d.room.id},formValue(e).get('name'));}}><Heading title={d.room.title} caption={count(d.room.memberCount)+' · '+budget(d.room)}/><Field label="Как тебя называть?" name="name" placeholder="Можно оставить пустым" maxLength={50}/><Button tone="pink" type="submit" pending={busy} pendingLabel="Входим…">Войти в комнату</Button><Button onClick={close}>Назад</Button></form>;
      case 'confirm':return <div className="stack"><Heading title={d.title} caption={d.caption}/><Button tone="pink" pending={busy} onClick={()=>act(async()=>{await d.run();setDialog(current=>current===d?null:current);})}>{d.label}</Button><Button disabled={busy} onClick={close}>Отмена</Button></div>;
      case 'drawing':return <><Heading center title="Жеребьёвка началась!" caption="Шляпа перемешивает цвета…"/><Art kind="draw"/><div className="draw-progress"><span/></div></>;
      case 'reveal':{
        const color=shade(d.assignment.colorCode);
        return <><Art kind="reveal" color={color}/><Heading center title={'Твой получатель — '+color.name} caption="Посмотри вишлист и подготовь подарок."/><div className="stack"><Button tone="dark" arrow onClick={()=>openRecipient(d.room.id)}>Смотреть вишлист</Button><Button arrow onClick={()=>roomPage(d.room.id)}>В комнату</Button></div></>;
      }
      case 'itemDetails':return <div className="stack gift-details">
        <Heading title={d.item.title}/>
        {d.item.imageUrl&&<img className="gift-photo" src={imageUrl(d.item.imageUrl)} alt={d.item.title}/>}
        {d.item.body&&<div className="glass details"><b>Заметка к подарку</b><p className="gift-note">{d.item.body}</p></div>}
        {d.item.sku&&<div className="glass details"><b>Артикул</b><span>{d.item.sku}</span></div>}
        {webUrl(d.item.url)&&<a className="button dark" href={webUrl(d.item.url)} target="_blank" rel="noreferrer">Открыть ссылку на подарок ↗</a>}
        {!d.item.body&&!d.item.sku&&!d.item.url&&!d.item.imageUrl&&<Empty>Дополнительные сведения пока не добавлены.</Empty>}
        {d.edit&&<Button tone="pink" icon="edit" onClick={()=>show('item',{item:d.item,...d.edit})}>Редактировать</Button>}
        <Button onClick={close}>Закрыть</Button>
      </div>;
      case 'item':return <ItemForm {...d} busy={busy} onClose={close} onSave={(values,file)=>act(async()=>{if(file){const scaled=await scaleImage(file);const uploaded=await api.upload(d.id,d.inRoom,scaled);values.imageId=uploaded.id;values.type=values.url?'LINK':values.sku?'SKU':'IMAGE';}await api.saveItem(d.id,d.inRoom,d.item?.id,values,d.memberId);close();notify('Желание сохранено');})} onDelete={()=>confirm('Удалить желание?',d.item.title,'Удалить',async()=>{await api.removeItem(d.id,d.inRoom,d.item.id,d.memberId);notify('Желание удалено');})}/>;
      case 'listName':return <form className="stack" onSubmit={submit(async v=>{const title=v.get('title').trim();if(!title)throw new Error('Введи название.');const next=d.list?await api.renameList(d.list.id,{title}):await api.createList({title});close();if(!d.list)openList(next.id);notify(d.list?'Название сохранено':'Вишлист создан');})}><Heading title={d.list?'Переименовать вишлист':'Новый вишлист'}/><Field label="Название" name="title" defaultValue={d.list?.title} placeholder="Например, хочу себе" required maxLength={80}/><Button type="submit" tone="pink" pending={busy} pendingLabel={d.list?"Сохраняем…":"Создаём вишлист…"}>{d.list?'Сохранить':'Создать вишлист'}</Button><Button onClick={close}>Назад</Button></form>;
      case 'note':return <form className="stack" onSubmit={submit(async v=>{const payload=Object.fromEntries(v);if(payload.telegramLink?.trim().startsWith('@'))payload.telegramLink='https://t.me/'+payload.telegramLink.trim().slice(1);await api.saveForm(d.id,payload);close();notify('Данные сохранены');})}><Heading title="Данные для дарителя" caption="Даритель увидит их над вишлистом после жеребьёвки."/><Field label="Заметка"><textarea name="note" defaultValue={d.form.note} placeholder="Размер, пожелания…" maxLength={500}/></Field><Field label="Пункт выдачи WB" name="wbPickup" defaultValue={d.form.wbPickup} placeholder="Город и адрес"/><Field label="Ссылка на Telegram" name="telegramLink" defaultValue={d.form.telegramLink} placeholder="@username или https://t.me/…"/><Button tone="pink" type="submit" pending={busy} pendingLabel="Сохраняем…">Сохранить</Button><Button onClick={close}>Назад</Button></form>;
      case 'attach':return <Picker options={d.options} title={d.id?'Выбери комнату':'Выбери личный вишлист'} busy={busy} onClose={close} onAccept={choice=>act(async()=>{const res=await api.attach(d.id||choice,d.roomId||choice);close();notify('Добавлено: '+res.copied+(res.skipped?' · уже в списке: '+res.skipped:''));})}/>;
      case 'copyValue':return <><Heading title="Скопируй вручную"/><Field label="Текст" value={d.value} readOnly onFocus={e=>e.target.select()}/><Button onClick={close}>Готово</Button></>;
      case 'share':return <><Heading title="Поделиться вишлистом" caption={d.list.title}/><div className="stack">{d.list.webShareUrl&&<Button onClick={()=>act(()=>copyText(d.list.webShareUrl,'Ссылка скопирована'),{reloadData:false})}>Скопировать веб-ссылку</Button>}{d.list.telegramShareUrl&&<Button onClick={()=>act(()=>copyText(d.list.telegramShareUrl,'Ссылка Telegram скопирована'),{reloadData:false})}>Скопировать ссылку Telegram</Button>}{demoMode&&<Button tone="dark" onClick={()=>go({name:'shared',id:d.list.shareToken})}>Посмотреть как гость</Button>}<Button onClick={close}>Готово</Button></div></>;
      case 'request':return <form className="stack" onSubmit={submit(async v=>{await api.askChange(d.id,Object.fromEntries(v));close();notify('Запрос отправлен');})}><Heading title="Запросить изменения"/><Field label="Причина" name="reason" required/><Field label="Что хочешь изменить?"><textarea name="requestedChanges" required/></Field><Field label="Название нового желания" name="addTitle"/><Field label="Ссылка на покупку" name="addUrl" type="url"/><Button tone="pink" type="submit" pending={busy} pendingLabel="Отправляем…">Отправить запрос</Button><Button onClick={close}>Назад</Button></form>;
      case 'person':return <div className="stack"><Heading title="Карточка участника" caption={d.person.username?'@'+d.person.username:undefined}/><p className="tag">{shade(d.person.colorCode).name}</p>
        <form className="stack" onSubmit={submit(async v=>{await api.saveForm(d.room.id,Object.fromEntries(v),d.person.memberId);close();notify('Карточка сохранена');})}><Field label="Имя в комнате" name="displayName" defaultValue={d.form.displayName||d.person.displayName} required/>{d.room.secrecyMode==='OPEN'&&<><Field label="Заметка" name="note" defaultValue={d.form.note}/><Field label="Пункт выдачи WB" name="wbPickup" defaultValue={d.form.wbPickup}/></>}<Button tone="pink" type="submit" pending={busy} pendingLabel="Сохраняем…">Сохранить</Button></form>
        <h2>Вишлист участника</h2>{d.list.items?.map(item=><WishRow key={item.id} item={item} onClick={()=>show('itemDetails',{item,edit:{id:d.room.id,inRoom:true,memberId:d.person.memberId}})} onEdit={()=>show('item',{item,id:d.room.id,inRoom:true,memberId:d.person.memberId})}/>)}<Button icon="plus" onClick={()=>show('item',{id:d.room.id,inRoom:true,memberId:d.person.memberId})}>Добавить желание</Button>
        {!d.room.drawLocked&&d.person.role!=='OWNER'&&<Button tone="quiet" onClick={()=>confirm('Удалить участника?',d.person.displayName,'Удалить',async()=>{await api.kick(d.room.id,d.person.memberId);notify('Участник удалён');})}>Удалить из комнаты</Button>}<Button onClick={close}>Назад</Button></div>;
      default:return null;
    }
  }
  const sheet=['attach'].includes(dialog?.type);
  const blocking=dialog?.type==='drawing';
  const nav=!!user&&page.name!=='shared';
  return <div className="shell">
    <div className="app-pane" inert={dialog||wipe?true:undefined}>
      <header className="top"><div>{user&&page.name!=='home'&&page.name!=='shared'&&<button className="circle" onClick={back} aria-label="Назад"><Icon name="left"/></button>}</div>
        <button className="logo" onClick={()=>user&&go({name:'home'})} aria-label="ТАЙНО · главная"><img src={asset('taino-logo.svg')} alt="" width="188" height="58"/></button>
        <div>{user&&page.name!=='shared'&&<button className="circle" onClick={openProfile} aria-label="Профиль"><Icon name="user"/></button>}</div>
      </header>
      <main className={'screen '+(nav?'with-bar':'')} key={page.name+':'+(page.id||'')}>{screen()}</main>
      {nav&&<nav className="navbar" aria-label="Основная навигация">
        <button className={page.name==='home'||page.name==='rooms'?'current':''} onClick={()=>go({name:'home'})}><span><Icon name="home" filled={page.name==='home'||page.name==='rooms'}/></span>Главная</button>
        <button className="new-tab" onClick={()=>show('wizard')}><span><Icon name="plus" size={26}/></span>Создать</button>
        <button className={page.name==='find'?'current':''} onClick={()=>go({name:'find'})}><span><Icon name="search"/></span>Найти</button>
      </nav>}
    </div>
    {dialog&&<div className={'veil '+(sheet?'bottom':'')} onMouseDown={e=>{if(e.target===e.currentTarget&&!blocking&&!busy&&!wipe)dismiss();}}><section className={'modal '+(sheet?'sheet':dialog.type==='onboard'?'welcome-modal':'')} ref={modalRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label={dialog.type==='onboard'?undefined:"Настройки и действия"} aria-labelledby={dialog.type==='onboard'?"welcome-title":undefined} key={dialog.type}>{sheet&&<span className="handle"/>}{modal()}</section></div>}
    {wipe&&<div className="cloud-wipe" aria-hidden="true">
      <div className={'cloud-sheet '+wipe.phase+' '+wipe.direction} onAnimationEnd={advanceCloud}>
        <svg className="transition-wave wave-top" viewBox="0 0 440 65" preserveAspectRatio="none" aria-hidden="true"><path d="M0 38 C60 5 95 68 165 31 S250 6 310 30 S390 57 440 26 V65 H0 Z"/></svg>
        <svg className="transition-wave wave-bottom" viewBox="0 0 440 65" preserveAspectRatio="none" aria-hidden="true"><path d="M0 38 C60 5 95 68 165 31 S250 6 310 30 S390 57 440 26 V65 H0 Z"/></svg>
      </div>
    </div>}
    {notice&&<div className="toast" role="status">{notice}</div>}
  </div>;
}

const localInput = value => {
  const dt=new Date(value||Date.now());
  return new Date(dt.getTime()-dt.getTimezoneOffset()*60000).toISOString().slice(0,16);
};
function Tabs({options,value,onChange}){return <div className="tabs" role="group">{Object.entries(options).map(([k,v])=><button key={k} type="button" className={k===value?'active':''} aria-pressed={k===value} onClick={()=>onChange(k)}>{v}</button>)}</div>;}
function Pick({value,onChange,options,grid=false,icon=false}) {
  return <div className={'choices '+(grid?'grid':'')} role="group">{Object.entries(options).map(([k,v])=><button key={k} className={value===k?'picked':''} type="button" aria-pressed={value===k} onClick={()=>onChange(k)}>{icon&&<span className="choice-icon">{v[0]}</span>}<b>{Array.isArray(v)?v[icon?1:0]:v}</b>{Array.isArray(v)&&!icon&&v[1]&&<small>{v[1]}</small>}{k===value&&<span className="tick"><Icon name="check" size={15}/></span>}</button>)}</div>;
}
function Wizard({room,busy,onClose,onSave}) {
  const [step,setStep]=useState(0),[error,setError]=useState('');
  const [v,setV]=useState(()=>({title:room?.title||'',theme:room?.theme||'newyear',visibility:room?.visibility||'PRIVATE',secrecyMode:room?.secrecyMode||'SECRET',adminMode:room?.adminMode||'ADMIN_PARTICIPATES',currency:room?.currency||'BYN',budgetMin:room?.budgetMin??'',budgetMax:room?.budgetMax??'',draw:localInput(room?.registrationEndsAt||Date.now()+7*86400000),gift:localInput(room?.deliveryAt||Date.now()+14*86400000),deliveryPlace:room?.deliveryPlace||''}));
  const set=(k,value)=>{setV({...v,[k]:value});setError('');};
  const field=k=>({value:v[k],onChange:e=>set(k,e.target.value)});
  const next=e=>{
    e.preventDefault();
    if(step===0&&!v.title.trim()){setError('Введи название комнаты.');return;}
    if(step===3&&v.budgetMin!==''&&v.budgetMax!==''&&Number(v.budgetMin)>Number(v.budgetMax)){setError('Минимальная сумма должна быть не больше максимальной.');return;}
    if(step!==4){setStep(step+1);return;}
    if(new Date(v.gift)<=new Date(v.draw)){setError('Вручение должно быть позже жеребьёвки.');return;}
    if(!room&&new Date(v.draw)<=new Date()){setError('Выбери будущую дату жеребьёвки.');return;}
    const {draw,gift,...rest}=v;
    const max=v.budgetMax===''?(v.budgetMin===''?null:Number(v.budgetMin)):Number(v.budgetMax);
    const min=v.budgetMin===''?max:Number(v.budgetMin);
    onSave({...rest,title:v.title.trim(),budgetMin:min,budgetMax:max,registrationEndsAt:new Date(draw).toISOString(),deliveryAt:new Date(gift).toISOString()});
  };
  const realStep=step<=1?step:step-1;
  return <form className="stack wizard" onSubmit={next}>
    <div className="steps" aria-label={'Шаг '+(realStep+1)+' из 4'}>{[0,1,2,3].map(i=><span key={i} className={i<=realStep?'done':''}/>)}</div>
    <Heading title={['Что празднуем?','Настройки комнаты','Твоя роль','Бюджет','Даты'][step]}/>
    {step===0&&<><Field label="Название комнаты" placeholder="Например, Зимний обмен" maxLength={80} required {...field('title')}/><p className="hint">Выбери тему комнаты.</p><Pick grid icon options={themes} value={v.theme} onChange={x=>set('theme',x)}/></>}
    {step===1&&<><h2>Кто может войти?</h2><Pick options={{PRIVATE:['Приватная','По коду или ссылке'],PUBLIC:['Публичная','Видна во вкладке «Найти»']}} value={v.visibility} onChange={x=>set('visibility',x)}/><h2>Что увидит даритель?</h2><Pick options={{SECRET:['Тайно','Цвет и вишлист'],OPEN:['Нетайно','Также заметка, ПВЗ и контакт']}} value={v.secrecyMode} onChange={x=>set('secrecyMode',x)}/></>}
    {step===2&&<Pick value={v.adminMode} onChange={x=>set('adminMode',x)} options={Object.fromEntries(Object.entries(roles).map(([k,label],i)=>[k,[label,['Участвуешь и управляешь комнатой','Ведёшь обмен без участия','Участвуешь без доступа к карточкам'][i]]]))}/>}
    {step===3&&<><Pick grid options={{BYN:['Br','Бел. рубль'],RUB:['₽','Рос. рубль'],USD:['$','Доллар'],EUR:['€','Евро']}} value={v.currency} onChange={x=>set('currency',x)}/><Field label="Сумма" type="number" min="0" step="0.01" placeholder="Например, 100" {...field('budgetMax')}/><Field label="От какой суммы? (необязательно)" type="number" min="0" step="0.01" {...field('budgetMin')}/></>}
    {step===4&&<><Field label="Жеребьёвка" type="datetime-local" required {...field('draw')}/><Field label="Подарить до" type="datetime-local" required {...field('gift')}/><Field label="Место вручения (необязательно)" placeholder="Например, в офисе" {...field('deliveryPlace')}/><p className="hint">Для жеребьёвки нужно минимум 3 участника.</p></>}
    {error&&<p className="error" role="alert">{error}</p>}
    <Button tone={step===4?'pink':'dark'} type="submit" arrow pending={busy} pendingLabel={room?"Сохраняем…":"Создаём комнату…"}>{step===4?(room?'Сохранить':'Создать комнату'):'Дальше'}</Button><Button onClick={()=>step?setStep(step-1):onClose()} disabled={busy}>Назад</Button>
  </form>;
}
function Picker({options,title,busy,onClose,onAccept}){
  const [choice,setChoice]=useState('');
  return <div className="stack"><Heading title={title}/>{options.length?<Pick options={Object.fromEntries(options.map(x=>['id:'+x.id,x.title]))} value={choice} onChange={setChoice}/>:<Empty>Подходящих вариантов пока нет.</Empty>}<Button tone="pink" onClick={()=>onAccept(options.find(x=>'id:'+x.id===choice)?.id)} disabled={!choice||busy}>Добавить</Button><Button onClick={onClose}>Назад</Button></div>;
}
async function scaleImage(file){
  // Backend ImageIO has no WebP decoder — always upload JPEG.
  if(file?.type==='image/jpeg' && file.size<=280_000) return file;
  const bitmap=await createImageBitmap(file).catch(()=>null);
  if(!bitmap) return file;
  try {
    const factor=Math.min(1,1100/Math.max(bitmap.width,bitmap.height));
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(bitmap.width*factor));
    canvas.height=Math.max(1,Math.round(bitmap.height*factor));
    canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.82));
    if(!blob) return file;
    if(blob.size>=file.size && file.type==='image/jpeg') return file;
    return new File([blob],'wish.jpg',{type:'image/jpeg',lastModified:Date.now()});
  } finally {bitmap.close();}
}
function ItemForm({item,busy,onClose,onSave,onDelete}){
  const [file,setFile]=useState(null),[preview,setPreview]=useState('');
  useEffect(()=>{if(!file){setPreview('');return;}const url=URL.createObjectURL(file);setPreview(url);return()=>URL.revokeObjectURL(url);},[file]);
  const submit=e=>{
    e.preventDefault();
    const values=new FormData(e.currentTarget);
    const title=values.get('title').trim(),url=webUrl(values.get('url').trim()),sku=values.get('sku').trim();
    if(!title||(!url&&values.get('url').trim()))return;
    onSave({type:url?'LINK':sku?'SKU':item?.imageId?'IMAGE':'TEXT',title,body:values.get('body').trim()||null,url:url||null,sku:sku||null,imageId:item?.imageId||null,sortOrder:item?.sortOrder??0},file);
  };
  return <form className="stack" onSubmit={submit}><button type="button" className="circle modal-close" aria-label="Закрыть" onClick={onClose}><Icon name="close" size={19}/></button><Heading title={item?'Изменить желание':'Новое желание'}/><Field label="Название" name="title" placeholder="Например, любимая книга" required maxLength={100} defaultValue={item?.title}/><Field label="Ссылка на покупку" name="url" placeholder="https://" type="url" defaultValue={item?.url}/><Field label="Артикул" name="sku" defaultValue={item?.sku}/><Field label="Заметка к подарку"><textarea name="body" maxLength={300} defaultValue={item?.body} placeholder="Цвет, размер, пожелания…"/></Field><label className="button light file-select"><Icon name="plus" size={20}/><span>{file?'Заменить фото':'Прикрепить фото'}</span><input type="file" accept="image/*" onChange={e=>setFile(e.target.files[0]||null)}/></label>{(preview||item?.imageUrl)&&<img className="item-preview" src={preview||imageUrl(item.imageUrl)} alt="Фото желания"/>}<Button tone="pink" type="submit" pending={busy} pendingLabel="Сохраняем…">Сохранить</Button><Button onClick={onClose}>Отмена</Button>{item&&<Button tone="quiet" onClick={onDelete}>Удалить желание</Button>}</form>;
}
createRoot(document.getElementById('root')).render(<App/>);
