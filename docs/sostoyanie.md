# deford.ru – ход работ

Файл читать первым, в конце работы – строка и коммит.

- 17.11.2026 – кабинет /admin/: второй вход СВЕРХ админа Артёма рядом со входом владельца (схема – ~/Sites/sverh-admin/docs/zamok-dva-vhoda.md). Страницы под случайным ключом, его копии – под ключом владельца (ADMIN_LOGIN/ADMIN_PASS, пароль не менялся) и СВЕРХ (секреты SVERH_LOGIN/SVERH_PASS, локально ~/.config/sverh-admin/dostup.txt). scripts/admin-open.mjs – расшифровка (общая для формы и сейфа Vault.astro), тест – `npm test` в deploy.yml до сборки. Сейф public/admin/vault/metrika.json перешифрован v2 → v3 на оба входа, seal-admin.mjs шифрует так же. «Оставаться в системе» и «Выйти» – те же ключи df_admin_auth/keep.
- 03.12 – /promo/: лендинги акции «Сайт + реклама» (deford.ru/promo/flowers/, /promo/sites-and-ads/) – готовые файлы из ~/Sites/akciya-sayt-reklama (scripts/v-deford.sh), руками в public/promo не править. noindex, в карту сайта не входят. Ведёт чат лендингов акции.
- 20.12.2026 – блог Дефорда (чат «статьи Смыслогена»): Артём – статьи под SEO + видимость в нейросетях, упор на брендовые ответы ИИ (Дефорд, Артём Галимов), маркетинговый подход к сайтам «для красоты». План, факты бренда, паспорта – docs/blog/; образцы GEO-01 и SAYT-01 пишет агент sayt-seo. Вёрстки /blog/ и страницы автора нет – работа site-lead после «да».
- 20.12.2026 – образцы GEO-01 и SAYT-01 сданы, страница https://tema-mail.github.io/razbory/deford-blog-obrazcy-dbd5372a/ ; ждёт «да» Артёма.
- 20.12.2026 – чат блога переехал: выжимка ~/.claude/vyzhimki/blog-deford-smyslogen-2026-12-20.md
- 20.12.2026 – новый чат блога: «включай все статьи в работу» → паспорта GEO-02, 03, 04, 06 (коммит 8036f80), черновики пишет sayt-seo; GEO-05 ждёт цен.
