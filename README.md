# ftcilliant

An open-ended FTC question game. Choose **Start dive** to launch your robot bee into the pixel-art BioBuzz hive. The bee drops yellow POLLEN into a FLOWER from above, inspired by BIOBUZZ manual sections 9.7 and 9.8. Flower growth is an arcade score: the seven tiers award 1, 2, 3, 5, 8, 13 and 21 pollen points. Growth accumulates across rounds. Players can skip the flight, and reduced motion shows the grown flower immediately. Open **Menu** to pause and resume the current run.

Choose 1–99 questions and 5–180 seconds per answer before a dive (defaults: 7 questions, 30 seconds). The bar shows the remaining answer time. Finishing a dive returns you to setup with your pollen gain. Your flower and history carry over. Menu, help and judging pause the clock. When time expires, the game advances automatically without awarding pollen for that round. The camera follows the bee and blossom above the meadow through six colorful height levels as your pollen accumulates. The height meter shows the pollen needed for the next level. Crossing it opens new blossoms and brings colorful companion bees in from the sides.

JEV AI also assesses what distinguishes each idea. For relevant answers, an occasional idea can earn at least Rare, an overlooked practical detail at least Deep Cut, and a specialized insight at least Robotics Geeks.

## Run locally

Use Node.js 22.13 or newer. Run `npm ci` and `npm run dev`, then open http://localhost:3000. For production, run `npm run build` followed by `npm start`.

## Connect JEV AI

Copy `.env.example` to `.env.local`. Set `JEV_AI_BASE_URL` to the API root, such as `https://www.portixapi.com/v1`, set `JEV_AI_MODEL` to the provider’s model identifier, and put the bearer key in `JEV_AI_API_KEY` if required. Restart the server after changes. Configure the same variables as server secrets on your deployment.

The server-only adapter in `lib/jev.ts` posts to `/systemone` using the Portix model `jev-1.14.0`. It sends the original question, answer, and any optional player clarification as state. After “Try again,” players can describe a niche part or team-specific use while keeping their original answer. JEV AI chooses a predefined tier-and-explanation pair or a question-specific hint. The adapter validates the typed choice in `answers.verdict` before returning a verdict. An unclear answer gets the tier `Try again` and a specific hint. Missing configuration, provider failures, timeouts and invalid verdicts show “Judging unavailable.” The player can retry with the same answer.

## Saved games and shared frequency data

Use Resume dive on the same browser and origin to continue. Local storage keeps the deck, draft, current verdict, pollen and flight log. Clearing site data removes that device’s progress.

The Node server records accepted submissions in SQLite at `.data/frequencies.sqlite`. For hosting, set `FTCILLIANT_DB_PATH` to a file on a persistent writable volume shared by the serving process across restarts. Separate databases collect separate samples. The database stores question IDs, keyed hashes of normalized answers, server-selected verdicts, and random submission IDs for retry deduplication. Raw answers and clarifications are sent to JEV AI for judging. Case, punctuation, and supported aliases are normalized for counting. After 20 prior accepted submissions to the same question, JEV AI receives the matching and total counts as evidence alongside the manual. Counts represent plays, not unique people.

## FTC knowledge

The server searches a local text index of all 16 sections of FIRST’s BIOBUZZ Competition Manual, including construction rules, part-number tables, scoring elements, awards, and the glossary. Each request sends up to five matching passages to JEV AI alongside the prompt, answer, optional clarification, and a short FTC overview. Players can still give plausible answers outside the manual. The index includes HTML text and available image descriptions; diagram-only details may be absent.

The bundled edition is TU12. To refresh from FIRST, run `python3 scripts/import-manual.py`, rebuild, and restart the server. Normal play uses the bundled index offline and calls JEV AI for judgments. [Official season materials](https://ftc-resources.firstinspires.org/ftc/game)

The judge also searches award names and example event codes imported from the official [BIOBUZZ season awards database](https://ftc-events.firstinspires.org/2026/awards). Refresh the bundled public results with `python3 scripts/import-event-awards.py`, rebuild and restart. JEV AI receives matching listings as terminology evidence. Community answer counts supply the evidence about answer frequency.

After scoring, open the menu and select **Share flower card**. Pick the rarest answer from this dive or your lifetime flight log. The PNG includes your cumulative height, garden level, prompt, answer and rarity. The newest answer wins ties. Preview it before saving or using the device share sheet.

## Add questions

Append a unique stable ID, category and plain-language prompt to `questions` in `lib/questions.ts`. Add a matching retry hint in `lib/jev.ts`. The server validates submissions against the same bank. Each game shuffles all questions, then reshuffles when the deck runs out.

## Booth mode

After 60 seconds without input, the game pauses at the menu and shows a centered ftcilliant wordmark. Move the mouse 25 pixels, tap a touch screen, or press Enter to wake it. Waking the screensaver or refreshing the page (including F5) offers Continue or Switch teams. Continue returns to the menu after wake and resumes an unfinished round after refresh. Switch teams keeps team saves available in Returning team. Anonymous community counts stay on the server.
# FTCillion

## Cloudflare Workers

Create a D1 database named `ftcilliant`, bind it as `FTCILLIANT_DB` to the Worker, and run the SQL in `migrations/0001_init.sql` against it before judging. Add the D1 binding and its database ID to `wrangler.jsonc` for Wrangler deployments, or configure the binding in the Cloudflare dashboard. Set `JEV_AI_BASE_URL`, `JEV_AI_MODEL`, and the secret `JEV_AI_API_KEY` in the Worker settings. Run `npm run deploy:cloudflare` after configuring the account and binding. For the Cloudflare build command use `npx opennextjs-cloudflare build`, and deploy command `npx opennextjs-cloudflare deploy`. The local SQLite database remains available for regular Next.js development.

### Asset credits

- Pollen sound by Kenney, CC0. [Interface Sounds](https://kenney.nl/assets/interface-sounds)

## Two-station booth matches

Set a private `FTCILLIANT_ADMIN_PIN` in the server environment, or as a Worker secret on Cloudflare. On Cloudflare, apply `migrations/0002_booth_match.sql` to the D1 database. Local Next.js creates the table automatically.

Open `/multiplayer` on two computers connected to the same server. Register one team at Red and one at Blue. Both answer seven shared questions with 30 seconds per question. The match score comes from judged answers. Open `/admin` to see registered multiplayer teams and station status, force end the match, release a station, or open another match. Opening a new match keeps the team roster.
