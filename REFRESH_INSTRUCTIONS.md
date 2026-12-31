# WatchTower refresh procedure

Run this for every scheduled or manual refresh. Follow CLAUDE.md's rules throughout.

## 1. Set up
1. Attach and clone the repo, set the git identity (see CLAUDE.md).
2. Read `app/data.js`. Note `asOf` (the last refresh) — research covers everything since then.
3. Read the live app once with the Artifact tool (`action: "read"`, url in CLAUDE.md) so the later publish is allowed.

## 2. Research (since `asOf`), region by region: buf, roc, cny, alb
Search each region separately; a combined query returns thin results.

**Money in Motion (`DATA.deals`) — the priority section.**
- M&A (`ma`): companies bought or sold, private-equity add-ons, founder/family exits, wealth and accounting firm roll-ups.
- Capital & expansion (`cap`): new plants, fabs, HQ moves, large incentive-backed investments.
- Philanthropy (`phil`): gifts and pledges of about $1M+ and notable foundation grant rounds.
- Real estate (`cre`): commercial and multifamily sales of about $5M+; big listings get `"listing": true`.
- For every deal fill `who` (sellers or donors by name, or say they're not named), and where they are named add `bg`:
  public professional background (companies, roles, boards, prior gifts) with a source. Never add personal contact details. Amounts in $ millions; `null` if undisclosed.
- **Mark every `ma`, `cre` and `phil` deal with `loc` (required; the build fails without it).** It says where the thing bought or
  funded is, not where the buyer or donor is:
  - `"loc": "in"`: the company, property or cause is in one of the four regions, whoever is paying (Edmund Optics of N.J. buying
    Rochester Precision Optics; MacKenzie Scott giving to Say Yes Buffalo).
  - `"loc": "out"`: a local company buying, or a local donor funding, something outside the four regions (Allient of Amherst buying
    California's Micronix; National Fuel buying an Ohio utility). Keep these in Money in Motion; they are labeled there.
  - A company with several sites counts by its headquarters or main operation. If you can't tell, use `"out"` and say so in the report.
- **Lead story on Today (Matt, Dec. 30, 2026): local targets only.** The app picks it: the largest disclosed `ma`, `cre` or `phil` deal
  marked `"loc": "in"` in the 14 days before `asOf`, never a `listing`. `cap` projects and state awards don't lead; they show under
  "Largest project" for their region. So get `amt`, `d` and `loc` right, and put the deal's most local region first in `r`.
- For a news item about a local company's purchase elsewhere, add `"loc": "out"` so it can't be a region's "Latest headline" on Today.

**Public companies (`DATA.pubcos`, `DATA.filings`) — shown in the SEC Filings tab** (which also lists every filing in `tools/sec_feed.json`, inlined by the build).
- Watchlist = public companies headquartered in the four regions (`pubcos`: `n`, `tk`, `ex`, `hq`, `r`, `ind`, `src` = a recent filing
  showing the HQ address). Add a company only after a filing or release confirms the HQ is in-region; drop one that moves out
  (e.g. Columbus McKinnon moved to Charlotte in 2022). Candidates waiting for confirmation are listed in `nextUp`.
- **Start from `tools/sec_feed.json`**, refreshed every weekday evening by the GitHub Action `.github/workflows/sec.yml`
  (SEC EDGAR data for every watchlist ticker and any candidates in `tools/sec_candidates.txt`). It lists each filing since
  the last 120 days with date, form, 8-K item codes and the sec.gov link. Open the filings dated after `asOf` that look
  material and write them up; skip the rest. If the feed's `updated` date is more than 3 days old, say so in the report and
  fall back to searching `"<company> 8-K <month year>"`. Candidates the feed shows as `inRegion` can be added to `pubcos`.
  Add a `filings` entry for material items only: quarterly/annual results (`k: "results"`, two or three key numbers),
  acquisitions, sales, spin-offs, big financings (`deal`), CEO/CFO/COO/director changes (`people`), major plants or
  capital plans (`capital`), and proxy statements (`gov`: annual meeting date, director changes, and directors' local
  nonprofit/board roles as stated in the proxy). Skip routine items (dividend-only notices, Form 4s, 13G/A, note programs).
- `filings` fields: `d`, `tk`, `form` ("8-K", "10-Q", "DEF 14A", "Release"), `k`, `r`, `h`, `s`, `src`. Numbers exactly as filed.
  Keep about 12 months; when a deal also has named sellers or donors in-region, add it to Money in Motion as well.

**Early signals (`DATA.signals`) — shown beside the news on Today. Significant items only.**
- `warn`: NY WARN notices for in-region sites (closures, or layoffs of about 25+). Check the NYS DOL WARN page and trackers
  (warnact.io, layoffnext.com, kadoa.com) plus local news; prefer the DOL listing as `src` when it opens. Note any link to a
  sale, merger or transfer.
- `ida`: IDA agendas and approvals with real projects (inducement/incentive resolutions about $5M+ of investment, or
  notable housing/downtown projects): ECIDA (ecidany.com board agendas/packages), COMIDA/Imagine Monroe, Onondaga CIDA,
  Albany County and Saratoga County IDAs, Tompkins County IDA. Projects only: never add notices of upcoming board meetings.
- `honor`: only the major lists (RBJ Icon Honors and Forty Under 40, Buffalo Business First Power 250, City & State Upstate
  Power 100, Albany Business Review and CNY Business Journal equivalents). One item per list, not every honoree.
- Fields: `d`, `t`, `r`, `h`, `s`, `src`. Keep about 6 months.

**Briefing (`DATA.news`) — emphasis: business, donations and leadership turnover. Politics is de-emphasized (Matt, Nov. 28, 2026).**
- Spend most of the Briefing effort, region by region, on:
  - Business (`biz`): company news that matters (expansions, closings, bankruptcies, ownership changes, big contracts, results of in-region companies, major lawsuits).
  - Donations (`"k": "gift"`): gifts, pledges, campaigns and foundation grant rounds. $1M+ gifts go in Money in Motion as `phil` deals (they show in the
    Briefing's Donations filter automatically); smaller but notable gifts and campaign launches go here as news items with `"k": "gift"`
    (and `"amt"` in $ millions if disclosed). Name the donors when reported.
  - Leadership turnover (`"k": "lead"`): new, departing or retiring CEOs, presidents, executive directors, heads of school, bishops, hospital
    and university leaders, foundation and United Way heads, managing partners, public-agency directors. Search each region for
    "named CEO", "named president", "executive director", "to retire", "steps down", "successor". Public-company CEO/CFO/director changes
    go in `filings` (`k: "people"`), which also feed the Leadership filter.
  - Tag with `k` on top of the normal `cat` (e.g. `"cat": "culture", "k": "lead"`).
- Government/politics (`gov`) is now a short headline strip on General Briefings (latest 5) with full coverage on the Politics tab. Keep it to
  what moves money or institutions: certified/close election results, county and city budgets and tax levels, major policy or court rulings
  affecting business, development or nonprofits. Skip routine council votes, campaign announcements, partisan back-and-forth and
  procedural updates (e.g. each recount step; one item when a race resolves). Aim for no more than about 3 `gov` items per region per refresh.
- Faith (`faith`) and culture (`culture`) items as before.

**Officials (`DATA.officials`)**: resolve pending races (`"p": "?"`), record resignations, appointments, new judges,
leadership changes. Update `res`/`note`, never delete history silently.

**Service Providers (`DATA.providers`)**: law and CPA firms by region (`k`: "Law firms", "CPA firms",
"M&A and corporate attorneys", "Trusts & estates attorneys", "Nonprofit CPAs"). Update managing partners and office leaders
when they change, firm mergers, and each August's Best Lawyers "Lawyer of the Year" for M&A and Trusts and Estates in
Buffalo, Rochester, Syracuse and Albany. Fill entries marked "not confirmed this pass" when a public source names them.
For thin cities, check the local offices of the multi-office firms (office leader, and their lawyers listed by city in
each firm's Best Lawyers release). Refresh `providers.chambers` when Chambers USA publishes (around June).
"Leading individuals" come only from Chambers rankings, Best Lawyers Lawyer of the Year or long Best Lawyers tenure;
"Next generation" only from Best Lawyers: Ones to Watch and Chambers "Up and Coming". Every firm card carries `web`.
Rankings only from named sources (Best Lawyers, Chambers USA, Cause IQ nonprofit client counts); never call a firm "top"
on your own judgment.

**Business (`DATA.business[r].who` and `.data`)**: refresh "Who to know" leaders (chambers, economic development,
community foundations, United Ways, major foundations) when they change; fill missing websites once confirmed.

**Faith (`DATA.faith`)**: leadership changes, settlements, closures/mergers, new temples or congregations.
Every Faith card carries `web` (official site, opened to confirm) or a `webNote` saying why not ("Community profile; no
single website", "No public website found", "Website not confirmed this pass"). Fill in unconfirmed ones when you can.

**Culture (`DATA.culture`, plus `culture` items in `DATA.news`)**: music and arts institutions of substance (orchestras,
major museums, professional theaters, major festivals): leadership changes, big gifts or campaigns, building projects,
season announcements of note, closures or mergers. Update the institution's `lead` line when its leaders change. Major gifts and campaigns go in the card's `rel` list (`{n, note, web?, src}`, shown as "Backers").
Also cover private schools (new heads of school, campaigns, mergers or closures, enrollment news) and private golf, city
and yacht clubs (major championships hosted, new clubhouses or renovations, sales or closures). No membership lists.
Every Culture card carries `web` (official site, opened to confirm) and, where available, `size` + `sizeSrc`:
students for schools, seats for venues, latest Form 990 revenue for clubs. Refresh these when newer figures appear.

Good sources: Rochester Business Journal, Rochester Beacon, WXXI, Buffalo News, Buffalo Business First, Buffalo Niagara
Partnership, WKBW/WIVB/WGRZ, Investigative Post, CNY Central, Syracuse.com, CNY Business Journal, Central Current, WRVO,
Times Union, Albany Business Review, WAMC, Spectrum News, Ithaca Voice, FingerLakes1, governor.ny.gov, ESD, SEC EDGAR,
university and hospital newsrooms, diocesan sites.

**Sports (`DATA.sports`) — shown in the Sports tab.** Per region (`DATA.sports[r]`): `pro`, `college`, `hs` cards
(`{n, lead, t, players: [[name, note]], web?, src}`) and `press` (`{n, lead, t, web}`); news in `DATA.sports.news`
(`{d, lvl: "pro"|"college"|"hs", r, h, s, src}`). Each refresh: update records and standings in each card's `t`, swap
`players` when the top performers change, and add 3–6 news items per region since `asOf`.
- Scope (Matt, Dec. 6, 2026). Pro: major leagues only (Bills, Sabres). College: Division I programs (UB, Canisius, Niagara,
  St. Bonaventure, Cornell, RIT hockey, Hobart lacrosse, Syracuse, Colgate, Binghamton, Le Moyne, Clarkson, St. Lawrence,
  UAlbany, Siena, RPI, Union) plus only these D-III schools: St. John Fisher, University of Rochester, Hamilton, SUNY
  Oswego, Skidmore, and RPI/Union's D-III sports. No junior colleges. Ask Matt before adding another school.
- High school: Sections II, III, IV, V, VI, VII and X; sectional and state champions, state-ranked teams, and players
  named in published coverage only (all-state, all-area, title-game standouts, college commits). Name, school, sport and
  achievement only: nothing personal about students.
- Press: sports outlets and beat reporters by region; update when a beat changes hands.
- Keep sports news to roughly the last 60 days.

**History (`DATA.history[r].legacy`)**: `[name, description, src]` for the families and fortunes behind each region; update when
leadership or ownership changes (sales, mergers). Sourced facts only.

## 3. Edit
- Add new items at the top of their arrays with `d` (YYYY-MM-DD, or YYYY-MM if only the month is known), `r` (regions), `src`.
- Skip duplicates (same deal or story already present). Update an existing entry rather than adding a second one.
- Keep Briefing to roughly the last 120 days: remove older `news` items (git history keeps them). Keep all deals for the current year.
- Update `asOf` to today and adjust `nextUp`.

## 4. Build, save, publish
1. `python3 build.py` — stop and fix if it fails.
2. Check the lead story on Today: it must be a sale or gift whose target is in the four regions. Name it in the report.
3. Add a dated entry to `CHANGELOG.md` (counts of new deals, business/donation/leadership/government news, races resolved, anything notable).
4. `git add -A && git commit -m "Refresh YYYY-MM-DD" && git push origin main`.
5. Publish `dist/watchtower.html` to the live app URL with the Artifact tool (`url` set; no `icon`).
6. Refresh the public copy: attach `mtippleroc-prog/watchtower-public` (add_repo, access push) and clone it, then
   `WT_PASSCODE=<from the task prompt> python3 tools/build_public.py dist/watchtower.html <clone>`; check index.html and
   README.md don't contain the passcode, commit "Refresh, research as of <asOf>" and push. If the repo can't be attached
   or pushed, say so in the report; the main app is already published.
7. Report in two or three sentences: what's new, the biggest deals, gifts and leadership changes, and anything that couldn't be confirmed.
