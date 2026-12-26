// Лента «Шортс». Новый ролик: положить mp4 и кадр-заставку в video/ и добавить строку сюда.
// kit: номер модели из steps.js, go: надпись на кнопке, goAt: за сколько секунд до конца её показать.
// langs: на каких языках есть своя версия, файлы с припиской: video/имя-uz.mp4 и video/имя-uz.jpg. На остальных идёт русская.
const SHORTS = [
  { slug: 'shesterni', name: 'Шестерёнки', src: 'video/shesterenki.mp4', poster: 'video/shesterenki.jpg', kit: 6, go: 'Собрать карусель', goAt: 3, langs: ['uz'] },
  { slug: 'ravnovesie', name: 'Равновесие', src: 'video/ravnovesie.mp4', poster: 'video/ravnovesie.jpg', kit: 2, go: 'Собрать весы', goAt: 3, langs: ['uz'] },
];
