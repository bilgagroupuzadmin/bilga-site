#!/bin/sh
# Ставит сервис bilga-api (регистрация и счётчик для play.bilga.uz). Запуск: sudo sh install.sh
# nginx этот скрипт не трогает. Повторный запуск обновляет программу, данные остаются.
set -eu
cd "$(dirname "$0")"
[ "$(id -u)" = 0 ] || { echo "Запустите через sudo: sudo sh install.sh"; exit 1; }
PY=$(command -v python3) || { echo "Нужен python3: apt install python3"; exit 1; }
"$PY" -c 'import sys,sqlite3,hashlib; hashlib.scrypt; sys.exit(sys.version_info<(3,9) or sqlite3.sqlite_version_info<(3,27))' || { echo "Нужен Python 3.9 или новее с sqlite и scrypt"; exit 1; }
if ! systemctl is-active -q bilga-api && ss -ltn | grep -q '127.0.0.1:8787 \|0.0.0.0:8787 \|\*:8787 '; then echo "Порт 8787 уже занят другой программой. Ничего не установлено."; exit 1; fi
id bilga-api >/dev/null 2>&1 || useradd --system --home-dir /var/lib/bilga-api --shell /usr/sbin/nologin bilga-api
install -d -m 755 /opt/bilga-api
install -m 644 server.py /opt/bilga-api/server.py
install -d -m 700 -o bilga-api -g bilga-api /var/lib/bilga-api
cat > /etc/systemd/system/bilga-api.service <<UNIT
[Unit]
Description=BILGA API (play.bilga.uz)
After=network.target

[Service]
ExecStart=$PY -I /opt/bilga-api/server.py
Environment=BILGA_DATA=/var/lib/bilga-api BILGA_PORT=8787
User=bilga-api
Restart=always
RestartSec=3
MemoryMax=400M
NoNewPrivileges=yes
ProtectSystem=strict
ReadWritePaths=/var/lib/bilga-api
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
RestrictAddressFamilies=AF_INET AF_INET6 AF_UNIX
CapabilityBoundingSet=

[Install]
WantedBy=multi-user.target
UNIT
FIRST=no; [ -f /var/lib/bilga-api/bilga.db ] || FIRST=yes
systemctl daemon-reload
systemctl enable -q bilga-api
systemctl restart bilga-api
sleep 2
"$PY" -c 'import urllib.request as u; u.urlopen("http://127.0.0.1:8787/api/me",timeout=5)' || { echo "Сервис не отвечает, смотрите: journalctl -u bilga-api -n 30"; exit 1; }
echo "Сервис работает на 127.0.0.1:8787."
if [ "$FIRST" = yes ]; then
  echo; echo "Одноразовый код для админки. Отправьте его Ахмаду:"
  runuser -u bilga-api -- env BILGA_DATA=/var/lib/bilga-api "$PY" -I /opt/bilga-api/server.py code
fi
echo; echo "Осталось: вставить nginx-play.conf в блок play.bilga.uz, затем: sudo nginx -t && sudo systemctl reload nginx"
