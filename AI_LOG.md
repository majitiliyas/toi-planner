# AI log: Toi Planner

Team: Iliyas Yelubay and Arman Ospanov. Course: Web Development II, Group Project (AI-2).

The entries are assembled from the raw notes written during the work ([AI_LOG_DRAFT.md](AI_LOG_DRAFT.md), in Russian). Prompts are quoted as they were typed, with a translation. "What I learned" is written only by the students.

**Tools:** Claude and Claude Code (Anthropic): Claude Opus 5.5 on Arman's laptop, Claude Code on Iliyas's computer (Claude Sonnet 5.5 for the design work and the documents).

## AI mistakes we found and fixed

| Mistake of the AI | How it was fixed | Commit | Entry |
|---|---|---|---|
| Text in a number field showed a 404 page instead of the form | field `CastError` is separated from a bad `_id` | `4350679` | 3 |
| `?sort=constructor` and `?q=a&q=b` crashed the list with 500 | plain `if / else if`, `String()` | `66efd1c` | 4 |
| With MongoDB stopped, the error page appeared only after 30 s | `serverSelectionTimeoutMS: 5000` | `46d1907` | 5 |
| A request could set the guest's own `code` and `toi` | the controller takes only the form fields | `ff09f5e` | 7 |
| A wrong number in a hidden field blocked "I can't come" | `novalidate` | `085be0a` | 13 |
| The delete dialog opened outside the screen | removed `position: relative` | `c952d70` | 17 |
| Digits in headings had different heights | `lining-nums` was cancelled by the `font:` shorthand | `15104bb` | 18 |

---

### Entry 1: 2026-12-12, Iliyas. First full version (reference)
- **Tool:** Claude Code
- **Goal:** a working version to study before building the project step by step
- **Prompt:** «сделаем полный проект, базовый простой код как в individual, красивый фронтенд» ("let us make the full project, simple basic code as in our individual assignments, a nice front end")
- **Output used:** not committed. It served as the reference of behaviour for the next entries.
- **Problems found:** the AI chose package versions that did not match the lectures (it checked the wrong lectures); the code was CommonJS while lectures 23–24 use ES modules; the RSVP form asked for "At least 1 adult" even for "I can't come"; search text went into `$regex` without escaping, so `(((` broke the query; `findByIdAndUpdate` ran without validators.
- **Changes made:** `express ^5`, `mongoose ^9`, ES modules and controller classes as in lecture 24; numbers are saved only for "coming"; special characters are escaped; `runValidators: true`.
- **What I learned:** Перед тем как собирать проект по шагам, сначала разберись в готовой версии и пойми, как её части связаны между собой.

### Entry 2: 2026-12-12, Iliyas. Project skeleton and Toi model
- **Tool:** Claude Code
- **Goal:** rebuild the project in small steps, one step per commit, tested before each commit
- **Prompt:** a long prompt with the role, the files to read first, the stack and rules. Excerpt: «Сделать проект заново по шагам, как настоящую разработку… Один шаг = один коммит… Перед каждым коммитом запускай и проверяй… Ничего не выдумывай» ("build the project again step by step… one step, one commit… run and check before each commit… invent nothing"). Then «Да, начинай» ("yes, start"). There was no separate prompt for each commit of that day.
- **Output used:** server and database connection, 404 and error middleware, Toi model (`56011d6`, `b495cbe`, `bbf61c1`)
- **How checked:** the server starts and connects; `/nope` gives our 404; a temporary script with empty fields, 101 characters, type "Party", date "abc" and budget -1.
- **Problems found:** none in the code. The test showed that without `runValidators` an update saves budget -5 and an empty title.
- **Changes made:** `runValidators: true` is used in every update.
- **What I learned:** Делай каждый шаг отдельным коммитом и сразу проверяй его. Тогда ошибку легко найти и откатить.

### Entry 3: 2026-12-12, Iliyas. Toi create, details, edit
- **Tool:** Claude Code
- **Goal:** Toi pages and forms with server-side validation
- **Prompt:** the prompt of entry 2
- **Output used:** `1455213`, `4350679`, `00f9fb0`
- **How checked:** bad values give 400 with messages and typed values; `<b>` in a title is escaped; `/tois/abc` gives 404; in the browser "Cancel" in the delete confirmation deletes nothing.
- **Problems found:** in the AI's first version, saving a toi with budget `abc` opened the 404 page. `findByIdAndUpdate` throws `CastError` (not `ValidationError`), and the error middleware treated it as a bad id.
- **Changes made:** `helpers/formErrors.js` separates a `CastError` of a field from a `CastError` of `_id`. The same request now gives 400 with the form.
- **What I learned:** Правила проверки данных описываются в схеме Mongoose. Если данные неверны, контроллер заново показывает форму с уже введёнными значениями.

### Entry 4: 2026-12-12, Iliyas. List with search, filter and sorting
- **Tool:** Claude Code
- **Goal:** search by title or hall, filter by type, sort by date or budget
- **Prompt:** the prompt of entry 2
- **Output used:** `fd0e74c` (seed), `66efd1c`, `465e650` (pagination)
- **How checked:** strange values in the address: `q=(((`, `q=.*`, `page=2`, `99`, `-1`, `abc`.
- **Problems found:** (1) `?sort=constructor` gave 500, because the value was used as an object key; (2) `?q=a&q=b` gave 500, because Express gives an array; (3) by reading the code, a toi became "Passed" on the morning of its own day; (4) `page=99` showed an empty list.
- **Changes made:** `if / else if` for sorting; `String()` around query values; `isPassed` compares with the start of today; a wrong page number becomes the first or last page.
- **What I learned:** Поиск, фильтр, сортировку и постраничный вывод выполняет сама база: `$regex`, `sort`, `skip`, `limit`. Браузер этим не занимается.

### Entry 5: 2026-12-12, Iliyas. Database is down
- **Tool:** Claude Code
- **Goal:** the server must not crash or hang on a database error
- **Prompt:** the prompt of entry 2
- **Output used:** `46d1907`
- **How checked:** MongoDB was stopped and the response time was measured with curl.
- **Problems found:** the server did not crash, but the error page appeared only after 30 seconds.
- **Changes made:** `serverSelectionTimeoutMS: 5000`. The 500 page now comes in about 5 s.
- **What I learned:** Сервер не должен падать из-за проблем с базой. Ошибки ловятся в `try/catch` и через `next(error)` уходят в общий обработчик.

### Entry 6: 2026-12-13, Iliyas. Project plan and database diagram
- **Tool:** Claude Code
- **Goal:** the PDF plan for Canvas and a draw.io diagram
- **Prompt:** «Да, сделай план» ("yes, make the plan"), then «да, исправь» ("yes, fix it") about the split of work
- **Output used:** `docs/project-plan.pdf`, `docs/database-diagram.drawio` (`15f54ae`, `237df54`)
- **How checked:** every page of the PDF was looked at.
- **Problems found:** in the first two versions the right side of the diagram was cut off; the project skeleton was listed as work of both members although only Iliyas did it.
- **Changes made:** smaller diagram, corrected split of work.
- **What I learned:** План проекта и схема данных обязаны совпадать с кодом. Иначе на защите появятся вопросы.

### Entry 7: 2026-12-13, Iliyas. Guest model and pages
- **Tool:** Claude Code
- **Goal:** Guest CRUD linked to Toi (by the first plan this was Arman's part)
- **Prompt:** «сделай работу армана сам / каждый день тебе надо будет коммит делать опредленных частей проекта по твоему плану / препод разрешил» ("do Arman's work yourself / commit parts of the project every day by your plan / the instructor allowed it"). The permission is as told by Iliyas. Arman did not take part in this step; the split was changed afterwards (entry 6).
- **Output used:** `da8e182`, `ff09f5e`, `5a59bea`, `679551c`
- **How checked:** a script with empty fields, short phone, 0 adults, 11 kids, unknown status, repeated code; requests with a fake `code` and `toi`; counters with four guests of different statuses.
- **Problems found:** the reference version created and updated a guest from the whole `req.body`, so a request could set its own `code` and `toi`. Also, while working on the computer the AI ran `pkill -f "node app.js" -n`; macOS read `-n` as a second pattern, so other processes could have been stopped.
- **Changes made:** the controller takes only the fields of the form; `kids` became required.
- **What I learned:** `ref` в схеме вместе с `populate()` подтягивает связанные документы. При удалении родителя связанные дочерние записи нужно удалять самому.

### Entry 8: 2026-12-13, Arman. Gift model
- **Tool:** Claude Code (Claude Opus 5.5) on Arman's laptop
- **Goal:** Gift model
- **Prompt:** «Прочитай START_HERE.md и ARMAN_GUIDE.md и помоги мне сделать мою часть проекта Toi Planner. Репозиторий склонируй в папку рядом с arman-kit.» ("read these two files and help me do my part of Toi Planner; clone the repository next to arman-kit")
- **Output used:** `models/Gift.js` (`36da08d`). The code was prepared by Claude in Iliyas's chat (a written guide) and entered by Claude Code on Arman's laptop.
- **How checked:** a temporary script: an empty gift gives 3 errors, -5 and 101 characters are rejected, a gift without a price is accepted, spaces are trimmed.
- **Problems found:** none.
- **What I learned (Arman's answers):** `ref` is needed for `populate`; the price is not always known, so `value` is not required; `timestamps` adds `createdAt` and `updatedAt`.

### Entry 9: 2026-12-13, Arman. Gifts on the guest page
- **Tool:** Claude Code (Claude Opus 5.5) on Arman's laptop
- **Goal:** add and delete gifts
- **Prompt:** «сделай commit» ("make a commit"); to the check questions: «я не знаю / Сам ответь на вопросы» ("I do not know / answer the questions yourself")
- **Output used:** `gift.controller.js`, `gift.routes.js`, changes in `app.js`, `guest.controller.js`, `guest-show.ejs` (`a87094f`)
- **How checked:** gifts with and without price; empty name and -5 give 400; text in the price gives a message; a foreign `toi` in the request is ignored; bad ids give 404; deleting a guest removes their gifts.
- **Problems found:** none in the code. A note: a price of 0 is shown as "—", because 0 counts as false.
- **What I learned:** Arman did not know the answers at first. After the explanation he said in his own words: form data can be faked, so the toi is taken from the guest; a form has only GET and POST, and `method-override` turns POST with `_method=DELETE` into DELETE; MongoDB does not delete linked records itself.

### Entry 10: 2026-12-13, Arman. Gifts on the toi page and in the seed
- **Tool:** Claude Code (Claude Opus 5.5) on Arman's laptop
- **Goal:** show gifts and their total value
- **Prompt:** Arman's answers to the check questions, then the request to commit
- **Output used:** `toi.controller.js`, `seed.js`, `toi-show.ejs` (`962b5ff`)
- **How checked:** the seed gives 12 tois, 25 guests, 11 gifts; totals on the page; a gift without price does not break the sum. Arman asked to check what happens without `populate`: the page still opens, but the names are empty; the code was put back.
- **Problems found:** none.
- **What I learned (Arman):** `populate` replaces the guest id with the guest document; `|| 0` keeps an empty price from turning the sum into `NaN`.

### Entry 11: 2026-12-13, Arman. Edit a gift
- **Tool:** Claude Code (Claude Opus 5.5) on Arman's laptop
- **Goal:** edit page for gifts
- **Prompt:** Arman's answers to the check questions, then the request to commit
- **Output used:** `editForm` and `update`, `gift-form.ejs` (`b7af8ab`)
- **How checked:** the change is visible on both pages; empty name, -5, text in the price and 101 characters give errors and nothing changes; bad ids give 404.
- **Problems found:** when pasting the code, Claude Code itself typed a wrong Cancel link (`/gifts` instead of `/guests`), noticed it and fixed it before the check.
- **What I learned (Arman):** without `runValidators` the update skips the schema rules; POST creates a gift, PUT changes it; `method-override` turns the POST into PUT before the router.

### Entry 12: 2026-12-14, Arman. RSVP page
- **Tool:** Claude Code (Claude Opus 5.5) on Arman's laptop
- **Goal:** a guest answers by a personal link
- **Prompt:** «завтра наступило. Что делать теперь» ("it is tomorrow, what now"), then «делай уже commit» ("just commit")
- **Output used:** `rsvp.controller.js`, `rsvp.routes.js`, `rsvp.ejs` (`16974ba`)
- **How checked:** both answers change the counters; wrong numbers give errors; fake `name`, `phone`, `code`, `toi` change nothing; unknown code gives 404; a passed toi cannot be changed even with a direct PUT.
- **Problems found:** none in the code. A note: after saving there is no redirect, so F5 offers to send the form again.
- **What I learned:** Arman's first answers were not complete; Claude explained that the code is random and not guessable like a predictable id, that a request can be sent by hand with extra fields, and that the date rule must be checked on the server. Arman did not answer the last control question.

### Entry 13: 2026-12-14, Arman. Copy link and number buttons
- **Tool:** Claude Code (Claude Opus 5.5) on Arman's laptop
- **Goal:** buttons for the invitation link and for adults and kids
- **Prompt:** «there is no main.js» (Arman was looking at an old copy in another folder), then «все норим работает» ("all fine, it works")
- **Output used:** `public/js/main.js`, buttons, `novalidate` (`085be0a`)
- **How checked:** "-" and "+" stay inside the limits; the number fields hide for "I can't come"; Arman checked "Copy link" in Arman's own browser.
- **Problems found:** in the AI's first RSVP version a wrong number in a hidden field blocked sending "I can't come". Claude found it while testing in Iliyas's chat.
- **Changes made:** `novalidate` on the form; the server checks the values.
- **What I learned (written by Arman):** "I understood that we should not take everything from a form to the server because everyone can fake it and send false requests. Also we need validators to validate and check the data that comes from forms.Also we need to use different methods for different tasks. We erase the 'presents' with the guests because the presents are only present with the guests."

### Entry 14: 2026-12-14, Iliyas. Design "Night shanyrak"
- **Tool:** Claude Code (Claude Sonnet 5.5) with design instruction files (skills) for typography, layout, accessibility and critique
- **Goal:** a new front end without touching the back end
- **Prompt:** a written design brief `DESIGN_SKILLS.md` (what may and may not change, screens, checks), then «да, скачай и установи» ("yes, download and install"), «дизайн» ("design")
- **Output used:** views, CSS, `main.js` (`dfee508` … `b8b01e9`)
- **How checked:** all pages at 320, 390 and 1280 px; bad input still gives 400; `<script>` in a comment is shown as text.
- **Problems found:** on a phone "All tois" covered the logo; a guest name link was lower than 44 px; a gift wrapped to two lines; the photo arch was too tall.
- **Changes made:** all four fixed.
- **What I learned:** Внешний вид меняется только во view и в CSS, контроллеры при этом не трогают. В этом и смысл MVC.

### Entry 15: 2026-12-14, Iliyas. Finishing what was skipped
- **Tool:** Claude Code (Claude Sonnet 5.5)
- **Goal:** check the work against the design brief
- **Prompt:** «ты же по design_skills.md делаешь?» ("you are following the brief, right?"). The AI answered that not in every point and listed the gaps. «Да, доделай» ("yes, finish it").
- **Output used:** `fa55c3f`, `25dad1a`
- **How checked:** 29 checks of create, edit, delete, RSVP, errors and 404 on both branches; a script for overflow, labels, contrast and button sizes.
- **Problems found:** labels of 11 px, a 26 px link, a cut text line on a phone, no `aria-invalid`, several buttons with the same name "Copy link".
- **Changes made:** all fixed. Not done: some of the listed reference skills were not downloaded.
- **What I learned:** Ответ ИИ нужно сверять с исходным заданием, иначе легко что-нибудь пропустить.

### Entry 16: 2026-12-14, Iliyas. Is it the best design?
- **Tool:** Claude Code (Claude Sonnet 5.5)
- **Goal:** choose the final design
- **Prompt:** «это лучший дизайн который ты нашел? другие не подошли?» ("is this the best design you found?")
- **Output used:** no code. The AI said that it had not searched or compared any variants. We then gave it our own design file.
- **Problems found:** the emblem used in place of photos looked like a globe icon.
- **What I learned:** Лучший вариант выбирают по критериям (удобство, адаптивность, стиль), а не потому что он «просто нравится».

### Entry 17: 2026-12-14, Iliyas. Our own design file on all pages
- **Tool:** Claude Code (Claude Sonnet 5.5)
- **Goal:** move `Toi_Planner_design_system_SIMPLE.html` into EJS and CSS
- **Prompt:** the design file, then «Да, переноси» ("yes, move it over")
- **Output used:** `c952d70`, `1fc798b`, merged into `main` in `f063098`
- **How checked:** the 29 checks; screens on a phone and a desktop; delete dialog, copy link and answer buttons.
- **Problems found:** the delete dialog opened outside the screen (`position: relative` copied from the design file); on a phone the date in a guest card ran over the "Copy link" button.
- **Changes made:** both fixed before the commit. One difference from the design file: no "who is coming" line on the home cards, because it needs a controller change. The invitation no longer preselects an answer.
- **What I learned:** Чужой HTML-макет переносят в EJS по частям: общие блоки выносят в partials, повторяющиеся элементы собирают циклами.

### Entry 18: 2026-12-14, Iliyas. README, diagram, screenshots, this log
- **Tool:** Claude Code (Claude Sonnet 5.5)
- **Goal:** the documents of the final submission
- **Prompt:** «Да, начни README» ("yes, start the README"), «Да, собери» ("yes, assemble it", about this log). Also «мы оба согласны чтобы ты поставил за нас сигначур» ("we agree that you sign for us"): the AI refused to sign the declaration for both of us. Later Iliyas gave the text of their own line and asked the AI to paste it into README.md; Arman signs separately.
- **Output used:** `README.md`, `docs/database-diagram.svg`, screenshots (`15104bb`), `AI_LOG.md`
- **How checked:** the setup steps of the README were run on a fresh clone.
- **Problems found:** the screenshots showed digits of different heights in headings: the `font:` shorthand switched `lining-nums` off.
- **Changes made:** `font-variant-numeric: lining-nums` for all elements.
- **What I learned:** Инструкцию в README нужно сверять с реальным запуском: команды из неё проверяют на чистой копии проекта.

### Entry 19: 2026-12-16, Arman. Gift details page
- **Tool:** Claude Code: the code was written in Iliyas's chat and entered on Arman's laptop
- **Goal:** Gift had create, list, edit and delete, but no details page; the assignment asks for full CRUD
- **Prompt (Iliyas):** «сделай часть Армана… помоги ему… закончи проект» ("do Arman's part, help him, finish the project")
- **Output used:** `show` in `gift.controller.js`, one route, `gift-show.ejs`, a link on the guest page. The code was written by Claude in Iliyas's chat; Claude Code on Arman's laptop applied it and Arman had it committed.
- **How checked:** by Claude Code on a copy of the repository: the page shows the gift, its guest and toi; an unknown id and `/gifts/abc` give 404; the older checks still pass. On Arman's laptop Claude Code repeated this with `npm start`: the gift name on the guest page opens the gift page; edit and delete from it work in the browser; a gift without value shows "—"; adding a gift with errors and the RSVP page still work.
- **Problems found:** the review of the project against the rubric showed that the details page was missing.
- **What I learned:**

### Entry 20: 2026-12-16, Iliyas. The invitation page did not scroll
- **Tool:** Claude Code (Claude Sonnet 5.5)
- **Goal:** find out why the invitation page (`/rsvp/<code>`) does not scroll down
- **Prompt:** «почему инвайт страница не скролится вниз?» ("why does the invitation page not scroll down?"), with a screenshot from Chrome
- **Output used:** one line in `public/css/style.css`: `body.rsvp` had `overflow: hidden`, which the browser applies to the whole window and so blocks scrolling; changed to `overflow-x: clip`.
- **How checked:** with a real mouse wheel event in headless Chrome on a temporary database: before the change the scroll position stayed 0, after it became 600 (page height 1516 px).
- **Problems found:** the AI's earlier check used `window.scrollTo`, which works even when the user cannot scroll, so it did not catch the bug. The guest could not reach the answer buttons.
- **Changes made:** the one line above.
- **What I learned:** Вызов `window.scrollTo` ещё не доказывает, что страница прокручивается у пользователя. Это нужно проверять настоящей прокруткой колесом мыши. И учти: `overflow: hidden` на `body` отключает прокрутку всей страницы.

### Entry 21: 2026-12-16, Iliyas. Full check of the site before submission
- **Tool:** Claude Code (Claude Sonnet 5.5)
- **Goal:** after the scroll bug, test the whole site before submission
- **Prompt:** «запускай qa тестировку и в общем проверку работы всего в нашем сайте» ("run QA testing and a check of everything on our site")
- **Output used:** three fixes in commit `3c62835`: null bytes removed from the search text in `toi.controller.js`; the guest table on the toi page scrolls inside its own box (`toi-show.ejs`, `.gscroll` in `style.css`); `overflow-wrap: anywhere` so long words wrap.
- **How checked:** test scripts outside the project on a temporary database: 203 HTTP checks (every page, validation, CRUD, cascade delete, wrong ids, odd search and page values); 714 checks in Chrome (16 pages at 5 screen sizes with a real mouse wheel, clicks through the forms, the RSVP answer and the delete dialogs); the longest allowed values on 7 pages at 4 sizes. After the fixes all passed, with 0 server errors in the log.
- **Problems found:** `/tois?q=%00` gave a 500 error, because MongoDB does not accept a null byte inside `$regex`; on a tablet (768 px) the guest table was 1025 px wide and the Copy link, edit and delete buttons were cut off; a title or name of 60–100 letters without spaces went out of its card. The AI's own test scripts also had four mistakes (a phone number longer than the schema allows, a wrong date format, ids picked in a way that depended on the seed order), which were found because the test failed and the site was correct.
- **Changes made:** the three fixes above; checked again at 768 px that the table scrolls and the buttons can be reached.
- **What I learned:** Тесты нужно писать и на странные значения: `%00`, очень длинные слова, узкие экраны. Но и в самом тесте может быть ошибка, поэтому упавшую проверку сначала разбирают, а потом уже винят код.
