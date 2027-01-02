# Сервер регистрации для play.bilga.uz

Одна программа на Python без дополнительных пакетов и один файл базы SQLite. Сам сайт по-прежнему отдаёт GitHub Pages, сюда идут только запросы `/api/`.

## Установка (5 минут, нужен root на сервере, где nginx для play.bilga.uz)

1. Распаковать архив на сервере и запустить `sudo sh install.sh`. Скрипт создаст пользователя и сервис `bilga-api` на `127.0.0.1:8787` и покажет одноразовый код для админки. nginx он не трогает.
2. Вставить содержимое `nginx-play.conf` внутрь блока `server` для play.bilga.uz (443), выше `location /`.
3. `sudo nginx -t && sudo systemctl reload nginx`
4. Проверка: https://play.bilga.uz/api/me должен показать `{"user": null}`.
5. Отправить Ахмаду одноразовый код. Он вводит его на https://play.bilga.uz/admin.html и придумывает свой пароль. Код срабатывает один раз.

Если перед этим nginx стоит ещё один прокси, `$remote_addr` будет одинаковым у всех и ограничение попыток сработает на всех сразу. Тогда нужен `real_ip`.

## Обслуживание

- Журнал: `journalctl -u bilga-api`. Обновление: снова `sudo sh install.sh` с новым `server.py`, данные остаются.
- Забыт пароль админа: `sudo -u bilga-api env BILGA_DATA=/var/lib/bilga-api python3 /opt/bilga-api/server.py code` выдаст новый код, старый пароль перестанет работать.
- База: `/var/lib/bilga-api/bilga.db`. Рядом копии за 7 дней `kopiya-*.db`. Они на том же диске, поэтому копию нужно держать и в другом месте.
- Переезд на другой сервер: остановить сервис, скопировать `/var/lib/bilga-api`, запустить `install.sh` там, вернуть владельца `chown -R bilga-api:bilga-api /var/lib/bilga-api`, перенести кусок nginx и DNS.
- Удалить всё: `systemctl disable --now bilga-api`, затем стереть `/opt/bilga-api`, `/var/lib/bilga-api` и `/etc/systemd/system/bilga-api.service`.
