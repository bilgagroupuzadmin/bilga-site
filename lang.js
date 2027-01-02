// Переводы. В каждой строке: русский | английский | узбекский (новый алфавит: ö ğ ş ç).
// Русский текст здесь должен совпадать с текстом в steps.js, mech.js, shorts.js, app.js и index.html. Если перевода нет, сайт покажет русский.
{
const TEXT = `
Мастерская Бобо | Bobo’s Workshop | Bobo ustaxonasi
Шортс | Shorts | Şorts
Механизмы | Mechanisms | Mexanizmlar
Инструкции | Guides | Yöriqnoma
BILGA, на главную | BILGA, home | BILGA, boş sahifa
Разделы | Sections | Bölimlar
Мультики | Cartoons | Multfilmlar
Как всё крутится | How things turn | Hammasi qanday aylanadi
Посмотри мультик и собери такой же механизм из набора. | Watch the cartoon, then build the same mechanism from the kit. | Multfilmni kör va töplamdan xuddi şunday mexanizm yasa.
Как скреплять детали набора и что из этого выходит. Выбери картинку и крути модель пальцем. | How the parts fit together and what they can do. Pick a picture and turn the model with your finger. | Detallar qanday biriktiriladi va ulardan nima çiqadi. Rasmni tanla va modelni barmoğing bilan aylantir.
Что соберём? | What shall we build? | Nima yasaymiz?
15 моделей из одной коробки. Выбери картинку и собирай по шагам. Модель можно крутить пальцем. | 15 models from one box. Pick a picture and build step by step. You can turn the model with your finger. | Bitta qutidan 15 ta model. Rasmni tanla va qadamma-qadam yasa. Modelni barmoq bilan aylantirsa böladi.
Все модели | All models | Barça modellar
Все механизмы | All mechanisms | Barça mexanizmlar
Сквозь стойки | See through | Içini körsat
3D-модель, её можно крутить | 3D model, you can turn it | 3D model, uni aylantirsa böladi
Вид сзади | Back view | Orqadan köriniş
Этот браузер не показывает 3D. Собирайте по картинке и тексту. | This browser cannot show 3D. Build from the picture and the text. | Bu brauzer 3D körsatmaydi. Rasm va matnga qarab yasang.
Назад | Back | Orqaga
Дальше | Next | Keyingi
Начать | Start | Boşlaş
Озвучка | Read aloud | Ovoz bilan öqiş
К механизмам | To mechanisms | Mexanizmlarga
К моделям | To models | Modellarga
Ещё раз | Again | Yana bir marta
Смотреть | Watch | Köriş
Мультик | Cartoon | Multfilm
Готово | Done | Tayyor
Готово! | Done! | Tayyor!
Детали | Parts | Detallar
Шаг {a} из {b} | Step {a} of {b} | {a}-qadam, jami {b} ta
Шаг {a} | Step {a} | {a}-qadam
Сначала найди все детали. Вот что получится. | First, find all the parts. This is what you will build. | Avval hamma detallarni top. Mana nima hosil böladi.
Где пригодится | Where to use it | Qayerda kerak böladi
Как это работает | How it works | Bu qanday işlaydi
Придумай своё | Your own idea | Özing öylab top
На этом устройстве нет русского голоса. Читайте вслух сами. | This device has no English voice. Please read aloud yourself. | Bu qurilmada ovoz yöq. Matnni özingiz öqib bering.
Видео не загрузилось. Проверьте интернет и обновите страницу. | The video did not load. Check the internet and refresh the page. | Video yuklanmadi. Internetni tekşiring va sahifani yangilang.
<b>Собирайте вместе со взрослым.</b> Не для детей до 3 лет: при поломке возможны мелкие части. Перед игрой проверьте детали на трещины. Шнур и ремень не надевать на шею и пальцы. | <b>Build together with an adult.</b> Not for children under 3: broken parts may leave small pieces. Check the parts for cracks before play. Never put the cord or belt around the neck or fingers. | <b>Kattalar bilan birga yasang.</b> 3 yoşgaça bölgan bolalar uçun emas: detal sinsa, mayda bölaklar çiqişi mumkin. Öyindan oldin detallarda yoriq yöqligini tekşiring. Ip va tasmani böyinga va barmoqlarga öramang.
ООО «BILGA GROUP», Ташкент. +998&nbsp;77&nbsp;282&nbsp;52&nbsp;25. Instagram: bilga.uz | BILGA GROUP LLC, Tashkent. +998&nbsp;77&nbsp;282&nbsp;52&nbsp;25. Instagram: bilga.uz | «BILGA GROUP» MÇJ, Toşkent. +998&nbsp;77&nbsp;282&nbsp;52&nbsp;25. Instagram: bilga.uz

Шестерёнки | Gears | Şesternyalar
Равновесие | Balance | Muvozanat
Собрать карусель | Build the carousel | Karusel yasaş
Собрать весы | Build the scales | Tarozi yasaş

Основание | Base | Asos
Стойка | Post | Ustun
Длинная балка | Long beam | Uzun planka
Короткая балка | Short beam | Qisqa planka
Длинная ось | Long axle | Uzun öq
Средняя ось | Medium axle | Örta öq
Короткая ось | Short axle | Qisqa öq
Штырь | Pin | Ştift
Стопор | Stopper | Stopor
Большая шестерня | Big gear | Katta şesternya
Малая шестерня | Small gear | Kiçik şesternya
Колесо | Wheel | Ğildirak
Рейка | Rack | Reyka
Кулачок | Cam | Kulaçok
Ручка | Crank | Dasta
Катушка | Spool | Ğaltak
Ковш | Bucket | Paqirça
Крюк | Hook | Ilgak
Бобо | Bobo | Bobo
Шнур | Cord | Ip
Ремень | Belt | Tasma

Лёгкие | Easy | Oson
Средние | Medium | Örtaça
Сложные | Hard | Qiyin
На тележку нельзя вставать ногами. | Do not stand on the cart. | Aravaça ustiga çiqiş mumkin emas.
Шнур не надевать на шею и пальцы. | Never put the cord around the neck or fingers. | Ipni böyinga va barmoqlarga örama.
Ремень не надевать на шею и пальцы. | Never put the belt around the neck or fingers. | Tasmani böyinga va barmoqlarga örama.
Не совать пальцы между рейкой и шестернёй. | Keep fingers away from the rack and gear. | Reyka bilan şesternya orasiga barmoq tiqma.
Не совать пальцы к шестерне и в отверстия стоек. | Keep fingers away from the gear and out of the post holes. | Şesternyaga va ustun teşiklariga barmoq tiqma.
Не совать пальцы к шестерням и в отверстия стоек. Крутить без рывков. | Keep fingers away from the gears and out of the post holes. Turn smoothly. | Şesternyalarga va ustun teşiklariga barmoq tiqma. Dastani siltamasdan aylantir.
Не совать пальцы к шестерням. | Keep fingers away from the gears. | Şesternyalarga barmoq tiqma.
На машину нельзя вставать. Шнур не надевать на шею и пальцы. | Do not stand on the truck. Never put the cord around the neck or fingers. | Maşina ustiga çiqiş mumkin emas. Ipni böyinga va barmoqlarga örama.

Качели | Seesaw | Arğimçoq
Рычаг | Lever | Riçag
Перевесь ковш поближе к середине. Кто теперь опустится? | Hang the bucket closer to the middle. Who goes down now? | Paqirçani örtaga yaqinroq os. Endi kim pastga tuşadi?
Вставь две стойки в основание, одну за другой. | Push two posts into the base, one behind the other. | Ikkita ustunni asosga ketma-ket örnat.
Надень длинную балку на короткую ось: ось идёт в среднее отверстие. | Put the long beam on the short axle, through the middle hole. | Uzun plankani qisqa öqqa kiygiz: öq örtadagi teşikdan ötadi.
Продень ось через обе стойки и закрой её сзади стопором. | Push the axle through both posts and close it at the back with a stopper. | Öqni ikkala ustundan ötkaz va orqasini stopor bilan yop.
Повесь Бобо на левый край балки: штырь спереди, стопор сзади. | Hang Bobo on the left end of the beam: pin in front, stopper at the back. | Boboni plankaning çap uçiga os: ştift oldidan, stopor orqasidan.
Повесь ковш на правый край. | Hang the bucket on the right end. | Paqirçani öng uçiga os.
Положи в ковш игрушку. Бобо поедет вверх! | Put a toy in the bucket. Bobo goes up! | Paqirçaga öyinçoq sol. Bobo tepaga kötariladi!

Весы | Scales | Tarozi
Взвесь две игрушки. Угадай заранее, какая тяжелее. | Weigh two toys. Guess first: which one is heavier? | Ikkita öyinçoqni tort. Oldindan top-çi, qaysi biri oğirroq?
Вставь две стойки в основание. | Push two posts into the base. | Ikkita ustunni asosga örnat.
Надень длинную балку на короткую ось через среднее отверстие. | Put the long beam on the short axle through the middle hole. | Uzun plankani örtadagi teşigidan qisqa öqqa kiygiz.
Продень ось через стойки. Сзади надень стопор. | Push the axle through the posts. Put a stopper on the back. | Öqni ustunlardan ötkaz. Orqasiga stopor kiygiz.
Повесь первый ковш на левый край. | Hang the first bucket on the left end. | Birinçi paqirçani çap uçiga os.
Повесь второй ковш на правый край. | Hang the second bucket on the right end. | Ikkinçi paqirçani öng uçiga os.
Пустые ковши висят ровно. Клади груз и смотри, где ниже. | Empty buckets hang level. Add a load and see which side is lower. | Böş paqirçalar teng turadi. Yuk sol va qaysi tomon pastroq ekanini kör.

Шлагбаум | Barrier | Şlagbaum
Противовес | Counterweight | Qarşi yuk
Построй дорогу к шлагбауму. Сколько груза нужно в ковш, чтобы он открылся сам? | Build a road to the barrier. How much load in the bucket makes it open by itself? | Şlagbaumga yöl qur. U özi oçilişi uçun paqirçaga qança yuk kerak?
Поставь две стойки у левого края основания. | Put two posts near the left edge of the base. | Ikkita ustunni asosning çap çetiga örnat.
На среднюю ось надень балку, потом стопор. Ось идёт во второе отверстие слева. | Put the beam on the medium axle, then a stopper. The axle goes through the second hole from the left. | Örta öqqa plankani, keyin stoporni kiygiz. Öq çapdan ikkinçi teşikdan ötadi.
Продень ось через стойки. Сзади надень два стопора, второй на самый конец. | Push the axle through the posts. Put two stoppers on the back, the second one at the very end. | Öqni ustunlardan ötkaz. Orqasiga ikkita stopor kiygiz, ikkinçisini eng uçiga.
Повесь ковш на короткий край балки. | Hang the bucket on the short end of the beam. | Paqirçani plankaning qisqa tomoniga os.
Продень вторую ось через верхние отверстия. Она не даст балке перелететь. | Push the second axle through the top holes. It stops the beam from swinging over. | Ikkinçi öqni yuqoridagi teşiklardan ötkaz. U plankani ortiqça ağdarilib ketişdan saqlaydi.
Ковш тянет вниз, а длинный край идёт вверх. Закрытым шлагбаум держи рукой. | The bucket pulls down and the long end goes up. Hold the barrier closed with your hand. | Paqirça pastga tortadi, uzun tomoni tepaga kötariladi. Şlagbaumni yopiq holda qöling bilan uşlab tur.

Тележка | Cart | Aravaça
Колесо и ось | Wheel and axle | Ğildirak va öq
Сделай горку из книги. Как далеко уедет тележка? | Make a ramp from a book. How far will the cart roll? | Kitobdan qiyalik yasa. Aravaça qança uzoqqa boradi?
Надень колесо на длинную ось и продень ось сквозь основание. | Put a wheel on the long axle and push the axle through the base. | Uzun öqqa ğildirak kiygiz va öqni asosdan ötkaz.
С другой стороны надень второе колесо. | Put the second wheel on the other side. | Boşqa tomoniga ikkinçi ğildirakni kiygiz.
Повтори со второй осью. | Do the same with the second axle. | Ikkinçi öq bilan ham şunday qil.
Поставь ковш и посади Бобо. | Add the bucket and seat Bobo. | Paqirçani qöy va Boboni ötqiz.
Толкни тележку и вези груз. | Push the cart and carry a load. | Aravaçani itar va yuk taşi.

Колодец | Well | Quduq
Катушка и ручка | Spool and crank | Ğaltak va dasta
Подними ковш с грузом. Сколько раз надо повернуть ручку? | Lift a loaded bucket. How many turns of the crank does it take? | Yuk solingan paqirçani kötar. Dastani neça marta aylantiriş kerak?
Поставь две стойки подальше друг от друга. | Put two posts farther apart. | Ikkita ustunni bir-biridan uzoqroq örnat.
Привяжи шнур к катушке, а крюк к другому концу шнура. | Tie the cord to the spool, and the hook to the other end of the cord. | Ipni ğaltakka, ilgakni ipning boşqa uçiga boğla.
Продевай среднюю ось сзади и по пути надевай: стопор, катушку, стопор. | Push the medium axle in from the back and add on the way: stopper, spool, stopper. | Örta öqni orqadan ötkaz va yöl-yölakay kiygiz: stopor, ğaltak, stopor.
Спереди надень ручку. | Put the crank on the front. | Oldidan dastani kiygiz.
Зацепи ковш за крюк. | Hang the bucket on the hook. | Paqirçani ilgakka il.
Крути ручку. Шнур наматывается, ковш едет вверх. | Turn the crank. The cord winds up and the bucket rises. | Dastani aylantir. Ip öraladi, paqirça tepaga çiqadi.

Карусель | Carousel | Karusel
Шестерни крутятся в разные стороны | Gears turn in opposite directions | Şesternyalar har xil tomonga aylanadi
Посади в ковши разные игрушки. Почему карусель качается, если одна тяжелее? | Put different toys in the buckets. Why does the carousel wobble if one is heavier? | Paqirçalarga har xil öyinçoq sol. Bittasi oğirroq bölsa, karusel nega çayqaladi?
Положи две шестерни на основание по диагонали. Зубья должны сцепиться. | Lay two gears on the base diagonally. The teeth must mesh. | Ikkita şesternyani asosga diagonal böyiça qöy. Tişlari bir-biriga ilaşişi kerak.
На малую шестерню положи ручку. Проткни их средней осью сверху. | Lay the crank on the small gear. Push the medium axle through both from the top. | Kiçik şesternya ustiga dastani qöy. Ikkalasidan tepadan örta öqni ötkaz.
На длинную ось надень балку, а под неё стопор. | Put the beam on the long axle and a stopper under it. | Uzun öqqa plankani, uning tagiga stoporni kiygiz.
Вставь ось в большую шестерню. Поставь первый ковш: штырь сверху, стопор снизу. | Push the axle into the big gear. Add the first bucket: pin on top, stopper below. | Öqni katta şesternyaga kirit. Birinçi paqirçani örnat: ştift tepadan, stopor pastdan.
Поставь второй ковш на другой край. | Add the second bucket on the other end. | Ikkinçi paqirçani boşqa uçiga örnat.
Крути ручку вправо. Карусель поедет влево! | Turn the crank to the right. The carousel goes left! | Dastani öngga aylantir. Karusel çapga aylanadi!

Миксер | Mixer | Mikser
Малая шестерня крутится быстрее | The small gear turns faster | Kiçik şesternya tezroq aylanadi
Поменяй шестерни местами. Что стало с миксером? | Swap the gears. What happened to the mixer? | Şesternyalarning örnini almaştir. Mikserga nima böldi?
Положи две шестерни по диагонали. Зубья должны сцепиться. | Lay two gears diagonally. The teeth must mesh. | Ikkita şesternyani diagonal böyiça qöy. Tişlari bir-biriga ilaşişi kerak.
Теперь ручка лежит на большой шестерне. Проткни их средней осью. | This time the crank lies on the big gear. Push the medium axle through both. | Endi dasta katta şesternya ustida. Ikkalasidan örta öqni ötkaz.
На длинную ось надень две короткие балки в разные стороны. | Put two short beams on the long axle, pointing in opposite directions. | Uzun öqqa ikkita qisqa plankani ikki tomonga qaratib kiygiz.
Под балки надень стопор и вставь ось в малую шестерню. | Put a stopper under the beams and push the axle into the small gear. | Plankalar tagiga stopor kiygiz va öqni kiçik şesternyaga kirit.
Один оборот ручки, и миксер крутится два раза. | One turn of the crank, and the mixer turns twice. | Dasta bir marta aylansa, mikser ikki marta aylanadi.

Мельница | Windmill | Tegirmon
Ремень передаёт вращение | A belt passes the turning on | Tasma aylanişni uzatadi
Перекрути ремень восьмёркой. Куда теперь крутятся лопасти? | Twist the belt into a figure eight. Which way do the blades turn now? | Tasmani sakkiz şaklida bura. Parraklar endi qaysi tomonga aylanadi?
Накинь ремень на два колеса и опусти их между стойками. | Loop the belt over two wheels and lower them between the posts. | Tasmani ikkita ğildirakka tort va ularni ustunlar orasiga tuşir.
Продень короткую ось через нижнее колесо. | Push the short axle through the lower wheel. | Qisqa öqni pastdagi ğildirakdan ötkaz.
Сзади надень стопор и ручку. | Put a stopper and the crank on the back. | Orqasiga stopor va dastani kiygiz.
На среднюю ось надень две балки крестом. Это лопасти. | Put two beams on the medium axle in a cross. These are the blades. | Örta öqqa ikkita plankani xoç şaklida kiygiz. Bular parraklar.
Продень ось через верхнее колесо. Сзади надень два стопора. | Push the axle through the upper wheel. Put two stoppers on the back. | Öqni yuqoridagi ğildirakdan ötkaz. Orqasiga ikkita stopor kiygiz.
Крути ручку сзади. Ремень тянет верхнее колесо, лопасти бегут. | Turn the crank at the back. The belt pulls the upper wheel and the blades spin. | Orqadagi dastani aylantir. Tasma yuqoridagi ğildirakni tortadi, parraklar aylanadi.

Подъёмный кран | Crane | Kötarma kran
Катушка и балка вместе | Spool and beam together | Ğaltak va planka birga
Построй башню из кубиков с помощью крана, без рук. | Build a tower of blocks using only the crane, no hands. | Kubiklardan minora qur, lekin qöl bilan emas, kran yordamida.
Опусти длинную балку между стойками. Закрепи её двумя штырями сзади. | Lower the long beam between the posts. Fix it with two pins from the back. | Uzun plankani ustunlar orasiga tuşir. Orqadan ikkita ştift bilan mahkamla.
На кончик балки вставь штырь и закрой его стопором. | Push a pin into the tip of the beam and close it with a stopper. | Plankaning uçiga ştift tiq va stopor bilan yop.
Привяжи шнур к катушке. Опусти катушку между стойками и продень короткую ось. | Tie the cord to the spool. Lower the spool between the posts and push the short axle through. | Ipni ğaltakka boğla. Ğaltakni ustunlar orasiga tuşir va qisqa öqni ötkaz.
Спереди надень стопор и ручку. | Put a stopper and the crank on the front. | Oldidan stopor va dastani kiygiz.
Перекинь шнур через штырь на кончике. Привяжи крюк и повесь ковш. | Pass the cord over the pin at the tip. Tie on the hook and hang the bucket. | Ipni uçidagi ştift ustidan ötkaz. Ilgakni boğla va paqirçani os.
Крути ручку. Ковш поднимается. | Turn the crank. The bucket goes up. | Dastani aylantir. Paqirça kötariladi.

Прыгающий герой | Jumping hero | Sakrovçi qahramon
Кулачок толкает вверх | A cam pushes up | Kulaçok tepaga itaradi
Крути медленно, потом быстро. Когда Бобо прыгает веселее? | Turn slowly, then fast. When does Bobo jump better? | Avval sekin, keyin tez aylantir. Bobo qaçon quvnoqroq sakraydi?
Опусти кулачок между стойками и продень короткую ось сзади. | Lower the cam between the posts and push the short axle in from the back. | Kulaçokni ustunlar orasiga tuşir va orqadan qisqa öqni ötkaz.
Опусти балку между стойками. Пусть она ляжет на кулачок. Закрепи край штырём. | Lower the beam between the posts so it rests on the cam. Fix its end with a pin. | Plankani ustunlar orasiga tuşir, u kulaçok ustida yotsin. Çetini ştift bilan mahkamla.
Повесь Бобо на свободный край. | Hang Bobo on the free end. | Boboni böş uçiga os.
Крути ручку. Кулачок толкает балку, Бобо прыгает. | Turn the crank. The cam pushes the beam and Bobo jumps. | Dastani aylantir. Kulaçok plankani itaradi, Bobo sakraydi.

Лифт | Lift | Lift
Рейка превращает вращение в подъём | A rack turns spinning into lifting | Reyka aylanişni kötarilişga aylantiradi
Построй рядом дом из кубиков. На какой этаж доедет Бобо? | Build a block house next to it. Which floor will Bobo reach? | Yoniga kubiklardan uy qur. Bobo neçançi qavatga çiqadi?
Опусти малую шестерню между стойками и продень короткую ось. | Lower the small gear between the posts and push the short axle through. | Kiçik şesternyani ustunlar orasiga tuşir va qisqa öqni ötkaz.
Вставь два штыря: один спереди внизу, другой сзади наверху. Они держат рейку прямо. | Push in two pins: one in front at the bottom, one at the back at the top. They keep the rack straight. | Ikkita ştift tiq: biri oldidan pastga, biri orqadan tepaga. Ular reykani tik uşlab turadi.
Опусти рейку сверху. Зубья смотрят на шестерню. | Lower the rack from the top. The teeth face the gear. | Reykani tepadan tuşir. Tişlari şesternyaga qarab tursin.
Повесь Бобо на верхушку рейки. | Hang Bobo on the top of the rack. | Boboni reykaning tepasiga os.
Крути ручку. Рейка едет вверх и везёт Бобо. | Turn the crank. The rack goes up and carries Bobo. | Dastani aylantir. Reyka tepaga çiqadi va Boboni olib çiqadi.

Дворники | Wipers | Oyna tozalagiçlar
Две балки ходят вместе | Two beams move together | Ikkita planka birga harakatlanadi
Прикрепи к балкам полоски бумаги. Получится стереть «дождь»? | Fix paper strips to the beams. Can you wipe away the “rain”? | Plankalarga qoğoz tasmaça yopiştir. «Yomğir»ni artib böladimi?
Вставь четыре стойки: две слева и две справа. | Push in four posts: two on the left and two on the right. | Törtta ustun örnat: ikkitasi çapda, ikkitasi öngda.
Собери два дворника: короткая балка на средней оси, за ней стопор. В соседнее отверстие вставь штырь сзади. | Make two wipers: a short beam on a medium axle, then a stopper. Push a pin into the next hole from the back. | Ikkita tozalagiç yasa: örta öqqa qisqa planka, orqasidan stopor. Yonidagi teşikka orqadan ştift tiq.
Продень оси через стойки. Сзади надень стопоры. | Push the axles through the posts. Put stoppers on the back. | Öqlarni ustunlardan ötkaz. Orqasiga stoporlar kiygiz.
На левую ось сзади надень ручку. | Put the crank on the back of the left axle. | Çapdagi öqning orqasiga dastani kiygiz.
Соедини оба штыря длинной балкой и закрой стопорами. | Join both pins with the long beam and close them with stoppers. | Ikkala ştiftni uzun planka bilan birlaştir va stoporlar bilan yop.
Качай ручку влево и вправо. Дворники ходят вместе. | Rock the crank left and right. The wipers move together. | Dastani çapga va öngga tebrat. Tozalagiçlar birga harakatlanadi.

Насос-качалка | Nodding pump | Tebranma nasos
Кривошип | Crank arm | Krivoşip
Поставь под край балки стаканчик. Сколько раз насос кивнёт за один оборот? | Put a cup under the end of the beam. How many times does the pump nod in one turn? | Plankaning uçi tagiga stakança qöy. Bir aylanişda nasos neça marta boş irğaydi?
В боковое отверстие большой шестерни вставь штырь сзади. Надень шестерню на среднюю ось. | Push a pin from the back into the side hole of the big gear. Put the gear on the medium axle. | Katta şesternyaning yon teşigiga orqadan ştift tiq. Şesternyani örta öqqa kiygiz.
Продень ось в нижнее отверстие. Сзади надень стопор и ручку. | Push the axle through the bottom hole. Put a stopper and the crank on the back. | Öqni pastki teşikdan ötkaz. Orqasiga stopor va dastani kiygiz.
В край длинной балки вставь штырь сзади. Надень балку на вторую ось, за ней стопор. | Push a pin from the back into the end of the long beam. Put the beam on the second axle, then a stopper. | Uzun plankaning çetiga orqadan ştift tiq. Plankani ikkinçi öqqa kiygiz, orqasidan stopor.
Продень ось справа и закрой её сзади двумя стопорами. | Push the axle through on the right and close it at the back with two stoppers. | Öqni öng tomondan ötkaz va orqasini ikkita stopor bilan yop.
Соедини два штыря короткой балкой. Закрой стопорами. | Join the two pins with the short beam. Close them with stoppers. | Ikkita ştiftni qisqa planka bilan birlaştir. Stoporlar bilan yop.
Крути ручку сзади. Шестерня идёт по кругу, а балка кивает. | Turn the crank at the back. The gear goes round and the beam nods. | Orqadagi dastani aylantir. Şesternya aylanadi, planka esa boş irğaydi.

Вентилятор | Fan | Ventilyator
Две пары шестерён ускоряют в 4 раза | Two pairs of gears make it 4 times faster | Ikki juft şesternya 4 baravar tezlaştiradi
Приклей к балке бумажную лопасть. Чувствуешь ветер? | Stick a paper blade to the beam. Can you feel the wind? | Plankaga qoğoz parrak yopiştir. Şamolni sezyapsanmi?
Вставь три стойки одну за другой. | Push in three posts, one behind another. | Uçta ustunni ketma-ket örnat.
Опусти большую шестерню между первой и второй стойкой. Продень среднюю ось спереди внизу. | Lower the big gear between the first and second posts. Push the medium axle in from the front at the bottom. | Katta şesternyani birinçi va ikkinçi ustun orasiga tuşir. Örta öqni oldidan pastki teşikka ötkaz.
Опусти малую шестерню к первой большой, а вторую большую дальше. Продень короткую ось сзади. | Lower the small gear next to the first big one, and the second big gear farther back. Push the short axle in from the back. | Kiçik şesternyani birinçi katta şesternya yoniga, ikkinçi kattasini undan nariga tuşir. Qisqa öqni orqadan ötkaz.
На среднюю ось надень короткую балку. Это лопасть. | Put the short beam on the medium axle. This is the blade. | Örta öqqa qisqa plankani kiygiz. Bu parrak.
Продень ось наверху через вторую малую шестерню. Сзади надень стопор. | Push the axle at the top through the second small gear. Put a stopper on the back. | Öqni yuqorida ikkinçi kiçik şesternyadan ötkaz. Orqasiga stopor kiygiz.
Один оборот ручки, и лопасть крутится четыре раза. | One turn of the crank, and the blade turns four times. | Dasta bir marta aylansa, parrak tört marta aylanadi.

Автокран | Crane truck | Avtokran
Тележка и кран в одной машине | A cart and a crane in one machine | Aravaça va kran bitta maşinada
Привези груз с одного конца комнаты на другой и разгрузи краном. | Drive a load across the room and unload it with the crane. | Yukni xonaning bir çetidan ikkinçisiga olib bor va kran bilan tuşir.
Надень колесо на длинную ось, продень её сквозь основание и надень второе колесо. | Put a wheel on the long axle, push it through the base and add the second wheel. | Uzun öqqa ğildirak kiygiz, uni asosdan ötkaz va ikkinçi ğildirakni kiygiz.
Вставь две стойки в середину. | Push two posts into the middle. | Ikkita ustunni örtaga örnat.
Опусти длинную балку между стойками. Закрепи двумя штырями сзади. | Lower the long beam between the posts. Fix it with two pins from the back. | Uzun plankani ustunlar orasiga tuşir. Orqadan ikkita ştift bilan mahkamla.
На кончик балки вставь штырь и закрой стопором. | Push a pin into the tip of the beam and close it with a stopper. | Plankaning uçiga ştift tiq va stopor bilan yop.
Опусти катушку со шнуром между стойками. Продень короткую ось. | Lower the spool with the cord between the posts. Push the short axle through. | Ip boğlangan ğaltakni ustunlar orasiga tuşir. Qisqa öqni ötkaz.
Перекинь шнур через кончик. Привяжи крюк, повесь ковш и посади Бобо. | Pass the cord over the tip. Tie on the hook, hang the bucket and seat Bobo. | Ipni uçidan ötkaz. Ilgakni boğla, paqirçani os va Boboni ötqiz.
Подними груз, вези машину и опусти груз. | Lift the load, drive the truck and lower the load. | Yukni kötar, maşinani haydab bor va yukni tuşir.

Как скрепить | How to join parts | Qanday biriktiriladi
Что умеют механизмы | What mechanisms can do | Mexanizmlar nima qila oladi
Ось и отверстия | Axle and holes | Öq va teşiklar
Где деталь держится, а где крутится | Where a part holds and where it spins | Detal qayerda mahkam turadi, qayerda aylanadi
Ось с шестью гранями. В таком же отверстии она держит деталь крепко, а в круглом крутится свободно. | The axle has six sides. In a six-sided hole it holds the part tight, in a round one it spins freely. | Öqning olti qirrasi bor. Olti qirrali teşikda u detalni mahkam uşlaydi, dumaloq teşikda erkin aylanadi.
Надень на ось две короткие балки: первую круглым отверстием, вторую шестигранным. | Put two short beams on the axle: the first by its round hole, the second by its six-sided hole. | Öqqa ikkita qisqa planka kiygiz: birinçisini dumaloq teşigidan, ikkinçisini olti qirrali teşigidan.
Продень ось через стойки. Стопор сзади не даст ей выпасть. | Push the axle through the posts. The stopper at the back keeps it from falling out. | Öqni ustunlardan ötkaz. Orqasidagi stopor uni tuşib ketişdan saqlaydi.
Надень сзади ручку. | Put the crank on the back. | Orqasiga dastani kiygiz.
Крути ручку. Одна балка крутится вместе с осью, а другая может висеть. | Turn the crank. One beam turns with the axle, the other can hang still. | Dastani aylantir. Bitta planka öq bilan birga aylanadi, boşqasi osilib turaveradi.
Большая и малая шестерни | Big and small gears | Katta va kiçik şesternya
Ставь по диагонали | Place them diagonally | Diagonal böyiça qöy
Большая и малая шестерни сцепляются по диагонали. Крутятся они в разные стороны. | A big and a small gear mesh diagonally. They turn in opposite directions. | Katta va kiçik şesternya diagonal böyiça ilaşadi. Ular har xil tomonga aylanadi.
Положи малую шестерню на квадратное отверстие. | Lay the small gear on a square hole. | Kiçik şesternyani kvadrat teşik ustiga qöy.
Большую положи на соседнее квадратное отверстие по диагонали. Зубья должны сцепиться. | Lay the big one on the next square hole diagonally. The teeth must mesh. | Kattasini diagonal böyiça qöşni kvadrat teşikka qöy. Tişlari bir-biriga ilaşişi kerak.
На малую шестерню положи ручку и проткни их средней осью. | Lay the crank on the small gear and push the medium axle through both. | Kiçik şesternya ustiga dastani qöy va ikkalasidan örta öqni ötkaz.
В большую шестерню вставь длинную ось. | Push the long axle into the big gear. | Katta şesternyaga uzun öqni kirit.
Крути ручку. Два оборота малой шестерни дают один оборот большой. | Turn the crank. Two turns of the small gear make one turn of the big one. | Dastani aylantir. Kiçik şesternya ikki marta aylansa, kattasi bir marta aylanadi.
Две малые шестерни | Two small gears | Ikkita kiçik şesternya
Ставь рядом | Place them side by side | Yonma-yon qöy
Две малые шестерни сцепляются рядом, в соседних отверстиях. Скорость у них одинаковая. | Two small gears mesh side by side, in neighbouring holes. They turn at the same speed. | Ikkita kiçik şesternya yonma-yon, qöşni teşiklarda ilaşadi. Ularning tezligi bir xil.
Вторую положи на соседнее квадратное отверстие в том же ряду. | Lay the second one on the next square hole in the same row. | Ikkinçisini şu qatordagi qöşni kvadrat teşikka qöy.
Проткни одну шестерню средней осью, а другую штырём. | Push the medium axle through one gear and a pin through the other. | Bitta şesternyadan örta öqni, ikkinçisidan ştiftni ötkaz.
Крути ось за верхушку. Шестерни крутятся в разные стороны. | Turn the axle by its top. The gears turn in opposite directions. | Öqni tepasidan uşlab aylantir. Şesternyalar har xil tomonga aylanadi.
Две пары шестерён | Two pairs of gears | Ikki juft şesternya
Ускоряют в 4 раза | 4 times faster | 4 baravar tezlaştiradi
Каждая пара шестерён ускоряет в два раза. Две пары вместе ускоряют в четыре. | Each pair of gears doubles the speed. Two pairs together make it four times faster. | Har bir juft şesternya ikki baravar tezlaştiradi. Ikki juft birga tört baravar tezlaştiradi.
Опусти большую шестерню между первыми стойками и продень среднюю ось внизу. | Lower the big gear between the first two posts and push the medium axle through at the bottom. | Katta şesternyani birinçi ikki ustun orasiga tuşir va pastdan örta öqni ötkaz.
Выше по диагонали поставь малую шестерню. На той же оси вторая большая, за средней стойкой. | Place the small gear higher, diagonally. The second big gear goes on the same axle, behind the middle post. | Diagonal böyiça yuqoriroqqa kiçik şesternyani qöy. Şu öqning özida, örtadagi ustun orqasida ikkinçi katta şesternya turadi.
Ещё выше по диагонали поставь вторую малую. Закрой ось стопором. | Place the second small gear higher still, diagonally. Close the axle with a stopper. | Yana diagonal böyiça yuqoriroqqa ikkinçi kiçik şesternyani qöy. Öqni stopor bilan yop.
Поверни ручку один раз. Верхняя ось повернётся четыре раза. | Turn the crank once. The top axle turns four times. | Dastani bir marta aylantir. Yuqoridagi öq tört marta aylanadi.
Шестерня и рейка | Gear and rack | Şesternya va reyka
Крутим, а рейка едет | We turn, the rack slides | Aylantiramiz, reyka yuradi
Шестерня крутится, а рейка с зубьями едет вверх и вниз. | The gear turns and the toothed rack moves up and down. | Şesternya aylanadi, tişli reyka esa tepaga va pastga yuradi.
Вставь два штыря. Они держат рейку прямо. | Push in two pins. They keep the rack straight. | Ikkita ştift tiq. Ular reykani tik uşlab turadi.
Опусти рейку зубьями к шестерне. | Lower the rack with its teeth towards the gear. | Reykani tişlarini şesternyaga qaratib tuşir.
Крути ручку туда и обратно. Рейка едет вверх и вниз. | Turn the crank back and forth. The rack goes up and down. | Dastani u yoqqa va bu yoqqa aylantir. Reyka tepaga va pastga yuradi.
Один край вниз, другой вверх | One end down, the other up | Bir uçi pastga, boşqasi tepaga
Рычаг качается на оси. Один край идёт вниз, другой поднимается. | A lever rocks on an axle. One end goes down, the other goes up. | Riçag öqda tebranadi. Bir uçi pastga tuşadi, boşqasi kötariladi.
Надень длинную балку на короткую ось средним отверстием. | Put the long beam on the short axle by its middle hole. | Uzun plankani örtadagi teşigi bilan qisqa öqqa kiygiz.
Нажми на один край. Другой поднимется! | Press one end. The other goes up! | Bir uçini bos. Boşqasi kötariladi!
Катить легче, чем тащить | Rolling is easier than dragging | Ğildiratiş sudraşdan oson
Ось проходит сквозь основание, а колёса сидят на её концах. | The axle goes through the base, and the wheels sit on its ends. | Öq asosdan ötadi, ğildiraklar uning uçlarida turadi.
Надень колесо на длинную ось и продень её сквозь основание. | Put a wheel on the long axle and push it through the base. | Uzun öqqa ğildirak kiygiz va uni asosdan ötkaz.
Толкни. Колёса катятся, и везти легко. | Give it a push. The wheels roll, so moving it is easy. | Itar. Ğildiraklar aylanadi, yurgiziş oson.
Колёса далеко, а крутятся вместе | Wheels apart, turning together | Ğildiraklar uzoqda, lekin birga aylanadi
Ремень соединяет два колеса, которые не касаются друг друга. Крутятся они в одну сторону. | A belt joins two wheels that do not touch. They turn the same way. | Tasma bir-biriga tegmaydigan ikkita ğildirakni boğlaydi. Ular bir tomonga aylanadi.
Продень короткую ось через нижнее колесо, а среднюю через верхнее. | Push the short axle through the lower wheel and the medium one through the upper wheel. | Qisqa öqni pastdagi ğildirakdan, örta öqni yuqoridagisidan ötkaz.
Сзади закрой обе оси стопорами. На нижнюю надень ручку. | Close both axles at the back with stoppers. Put the crank on the lower one. | Orqadan ikkala öqni stopor bilan yop. Pastdagisiga dastani kiygiz.
Крути ручку. Ремень потянет верхнее колесо. | Turn the crank. The belt pulls the upper wheel. | Dastani aylantir. Tasma yuqoridagi ğildirakni tortadi.
Крутится и толкает вверх | It turns and pushes up | Aylanadi va tepaga itaradi
Кулачок похож на каплю. Он крутится и длинным краем толкает балку вверх. | A cam is shaped like a drop. As it turns, its long end pushes the beam up. | Kulaçok tomçiga öxşaydi. U aylanib, uzun tomoni bilan plankani tepaga itaradi.
Положи балку на кулачок. Её край закрепи штырём. | Lay the beam on the cam. Fix its end with a pin. | Plankani kulaçok ustiga qöy. Çetini ştift bilan mahkamla.
Крути ручку. Балка прыгает вверх и вниз. | Turn the crank. The beam jumps up and down. | Dastani aylantir. Planka tepaga va pastga sakraydi.
Наматывает шнур и поднимает | Winds the cord and lifts | Ipni öraydi va yuk kötaradi
Катушка наматывает шнур, и крюк едет вверх. | The spool winds the cord, and the hook goes up. | Ğaltak ipni öraydi va ilgak tepaga çiqadi.
Крути ручку в одну сторону, потом в другую. Крюк едет вверх и вниз. | Turn the crank one way, then the other. The hook goes up and down. | Dastani bir tomonga, keyin boşqa tomonga aylantir. Ilgak tepaga va pastga yuradi.
Круг превращается в качание | A circle becomes rocking | Aylaniş tebranişga aylanadi
Штырь стоит сбоку от оси и ходит по кругу. Короткая балка тянет за собой длинную, и та качается. | The pin sits to the side of the axle and goes round. The short beam pulls the long one, and it rocks. | Ştift öqning yonida turadi va aylana böylab yuradi. Qisqa planka uzunini tortadi va u tebranadi.
В боковое отверстие большой шестерни вставь штырь. Продень через шестерню и стойки среднюю ось. | Push a pin into the side hole of the big gear. Push the medium axle through the gear and the posts. | Katta şesternyaning yon teşigiga ştift tiq. Şesternya va ustunlardan örta öqni ötkaz.
В край длинной балки вставь штырь. Повесь балку на вторую ось, за ней стопор. | Push a pin into the end of the long beam. Hang the beam on the second axle, then a stopper. | Uzun plankaning çetiga ştift tiq. Plankani ikkinçi öqqa os, orqasidan stopor.
Сзади закрой ось двумя стопорами. | Close the axle at the back with two stoppers. | Orqadan öqni ikkita stopor bilan yop.
Соедини два штыря короткой балкой и закрой стопорами. | Join the two pins with the short beam and close them with stoppers. | Ikkita ştiftni qisqa planka bilan birlaştir va stoporlar bilan yop.
Крути ручку. Штырь идёт по кругу, а балка кивает. | Turn the crank. The pin goes round and the beam nods. | Dastani aylantir. Ştift aylana böylab yuradi, planka esa boş irğaydi.

Так | Right | Töğri
Не так | Wrong | Notöğri
В какие отверстия ставить | Which holes to use | Qaysi teşiklarga qöyiladi
По диагонали | Diagonally | Diagonal
Рядом | Side by side | Yonma-yon
Через одно | One hole apart | Bitta oralatib
Смотри на отверстие | Look at the hole | Teşikka qara
Держит крепко | Holds tight | Mahkam uşlaydi
Крутится свободно | Spins freely | Erkin aylanadi

Вход и регистрация | Sign in or register | Kiriş va röyxatdan ötiş
Регистрация | Register | Röyxatdan ötiş
Для родителей. Собранные модели сохранятся и откроются на другом телефоне. Смотреть и собирать можно и без регистрации. | For parents. Your finished models are saved and open on another phone too. You can watch and build without an account. | Ota-onalar uçun. Yasalgan modellar saqlanadi va boşqa telefonda ham oçiladi. Röyxatdan ötmasdan ham köriş va yasaş mumkin.
Имя родителя | Parent's name | Ota yoki onaning ismi
Телефон | Phone | Telefon
Пароль, не меньше 8 знаков | Password, at least 8 characters | Parol, kamida 8 ta belgi
Пароль | Password | Parol
Мне есть 18 лет, я согласен на обработку имени и телефона. | I am 18 or older and agree to the processing of my name and phone number. | Men 18 yoşdan oşganman, ismim va telefonim qayta işlanişiga roziman.
Что мы храним | What we store | Biz nimani saqlaymiz
Зарегистрироваться | Register | Röyxatdan ötiş
У меня уже есть вход | I already have an account | Menda akkaunt bor
Вход | Sign in | Kiriş
Войти | Sign in | Kiriş
Забыли пароль? Позвоните нам, мы дадим новый: | Forgot your password? Call us and we will give you a new one: | Parolni unutdingizmi? Bizga qönğiroq qiling, yangisini beramiz:
Собрано | Built | Yasalgan
Собрано {a} из {b} | Built {a} of {b} | {b} tadan {a} tasi yasalgan
Выйти | Sign out | Çiqiş
Удалить аккаунт | Delete account | Akkauntni öçiriş
Имя, телефон и собранные модели сотрутся. Вернуть их нельзя. | Your name, phone number and finished models will be erased. This cannot be undone. | Ism, telefon va yasalgan modellar öçiriladi. Ularni qaytarib bölmaydi.
Удалить | Delete | Öçiriş
Отмена | Cancel | Bekor qiliş
Закрыть | Close | Yopiş
Аккаунт удалён. | Account deleted. | Akkaunt öçirildi.
Этот номер уже зарегистрирован. Войдите. | This number is already registered. Sign in. | Bu raqam röyxatdan ötgan. Akkauntga kiring.
Неверный номер или пароль. | Wrong number or password. | Raqam yoki parol notöğri.
Неверный пароль. | Wrong password. | Parol notöğri.
Проверьте номер телефона. | Check the phone number. | Telefon raqamini tekşiring.
Пароль: не меньше 8 знаков. | Password: at least 8 characters. | Parol: kamida 8 ta belgi.
Напишите имя. | Enter your name. | Ismingizni yozing.
Поставьте галочку согласия. | Tick the consent box. | Rozilik belgisini qöying.
Слишком много попыток. Подождите 15 минут. | Too many attempts. Wait 15 minutes. | Urinişlar juda köp. 15 daqiqa kuting.
Нет связи. Попробуйте ещё раз. | No connection. Try again. | Aloqa yöq. Yana urinib köring.
`;
const D = {}; for (const l of TEXT.split('\n')) if (l.trim()) { const [ru, en, uz] = l.split(' | ').map(s => s.trim()); D[ru] = { en, uz }; }
const ok = (l) => ['ru', 'en', 'uz'].includes(l) && l;
let saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
// ссылка ?lang=uz, потом прошлый выбор, потом язык телефона (только узбекский), иначе русский
window.LANG = ok(new URLSearchParams(location.search).get('lang')) || ok(saved) || (/^uz/i.test(navigator.language || '') ? 'uz' : 'ru');
window.setLang = (l) => { window.LANG = l; try { localStorage.setItem('lang', l); } catch (e) {} };
window.t = (s, v) => { let r = LANG === 'ru' ? s : D[s] && D[s][LANG]; if (!r) { console.error('нет перевода', LANG, s); r = s; } return v ? r.replace(/\{(\w)\}/g, (_, k) => v[k]) : r; };
// номер записи для фразы (FNV-1a, 8 знаков)
window.phraseId = (s) => { let h = 0x811c9dc5; for (const b of new TextEncoder().encode(s)) h = Math.imul(h ^ b, 0x01000193) >>> 0; return h.toString(16).padStart(8, '0'); };
}
