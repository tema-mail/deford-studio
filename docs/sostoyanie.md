# deford.ru – ход работ

Файл читать первым, в конце работы – строка и коммит.

- 17.11.2026 – кабинет /admin/: второй вход СВЕРХ админа Артёма рядом со входом владельца (схема – ~/Sites/sverh-admin/docs/zamok-dva-vhoda.md). Страницы под случайным ключом, его копии – под ключом владельца (ADMIN_LOGIN/ADMIN_PASS, пароль не менялся) и СВЕРХ (секреты SVERH_LOGIN/SVERH_PASS, локально ~/.config/sverh-admin/dostup.txt). scripts/admin-open.mjs – расшифровка (общая для формы и сейфа Vault.astro), тест – `npm test` в deploy.yml до сборки. Сейф public/admin/vault/metrika.json перешифрован v2 → v3 на оба входа, seal-admin.mjs шифрует так же. «Оставаться в системе» и «Выйти» – те же ключи df_admin_auth/keep.
- 03.12 – /promo/: лендинги акции «Сайт + реклама» (deford.ru/promo/flowers/, /promo/sites-and-ads/) – готовые файлы из ~/Sites/akciya-sayt-reklama (scripts/v-deford.sh), руками в public/promo не править. noindex, в карту сайта не входят. Ведёт чат лендингов акции.
- 20.12.2026 – блог Дефорда (чат «статьи Смыслогена»): Артём – статьи под SEO + видимость в нейросетях, упор на брендовые ответы ИИ (Дефорд, Артём Галимов), маркетинговый подход к сайтам «для красоты». План, факты бренда, паспорта – docs/blog/; образцы GEO-01 и SAYT-01 пишет агент sayt-seo. Вёрстки /blog/ и страницы автора нет – работа site-lead после «да».
- 20.12.2026 – образцы GEO-01 и SAYT-01 сданы, страница https://tema-mail.github.io/razbory/deford-blog-obrazcy-dbd5372a/ ; ждёт «да» Артёма.
- 20.12.2026 – чат блога переехал: выжимка ~/.claude/vyzhimki/blog-deford-smyslogen-2026-12-20.md
- 20.12.2026 – новый чат блога: «включай все статьи в работу» → паспорта GEO-02, 03, 04, 06 (коммит 8036f80), черновики пишет sayt-seo; GEO-05 ждёт цен.
- 20.12.2026 – черновики GEO-02, 03, 04, 06 (сайт + Телетайп) приняты главредом, ждут «да» Артёма вместе с образцами.

## 20.12.2026 – Дзен: личный блог Артёма через RSS (шаг 1 из 3)
- Артём: 1) подтвердить сайт в Дзене, 2) лента https://deford.ru/rss_dzen_artem_galimov (закрыта от индексации вместе со статьями), 3) 10 статей блога Дефорда, написанных 20.12 (docs/blog/), адаптировать под Дзен уникально – это ЛИЧНЫЙ блог Артёма под брендовые запросы «Артём Галимов» + Новосибирск / маркетолог / Дефорд / TEYES.
- Шаг 1 выложен (6adc72d, Actions success): public/zen_IJHp…iOz2Ss.html, https и http – 200, точное содержимое, IPv6 нет; защита до и после чистая, исключение vite (только dev-сервер) – ТЕХДОЛГ. Ждёт Артёма: «Проверить» в студии Дзена.
- Шаги 2–3 – после EV Sibir; образец ленты – ~/Sites/ev-sibir/src/pages/rss_dzen.ts и src/lib/dzen.ts.
- 20.12 – Дзен, шаги 2–3 выложены (4d3842c, Actions success): лента https://deford.ru/rss_dzen_artem_galimov – 200, application/rss+xml, X-Robots-Tag noindex (deploy/nginx.conf, на сервере залит в /opt/deford-site/nginx.conf, копия .bak-20261220-dzen), 10 статей личного блога от лица Артёма (src/data/dzen/, общее задание ~/Sites/redakciya/temy/DEFORD-DZEN-2026-12/), обложки public/dzen/. Страницы /dzen/ – noindex, вне sitemap. Защита до и после чистая. Ссылки статей ведут на главную с utm – поменять, когда появится /blog/ или страница аудита. Ждёт Артёма: «Проверить» в Дзене, выпуск черновиков. Итог: https://tema-mail.github.io/razbory/dzen-rss-ev-deford-499fb9c6/
