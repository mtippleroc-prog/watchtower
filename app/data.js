// WatchTower — data file. Public information only; every dated item carries a source.
// Regions mirror SeaRover (by ZIP3). Last research pass: 2026-12-03.
const DATA = {
  asOf: "2026-12-03",
  regions: {
    buf: { name: "Buffalo/Niagara & West", short: "Buffalo", zip3: "140–143 · 147", places: "Buffalo, Niagara Falls, Lockport, Batavia, Jamestown, Olean, Chautauqua" },
    roc: { name: "Rochester & Area", short: "Rochester", zip3: "144–146 · 148", places: "Rochester, Canandaigua, Geneva, Ithaca, Elmira, Corning, Hornell" },
    cny: { name: "Central NY", short: "Central NY", zip3: "130–139 · 149", places: "Syracuse, Auburn, Seneca Falls, Utica, Rome, Binghamton, Watertown, Cooperstown" },
    alb: { name: "Albany & North", short: "Albany", zip3: "120–123 · 128 · 129", places: "Albany, Troy, Schenectady, Saratoga Springs, Glens Falls, Lake Placid, Plattsburgh" }
  },

  // ---------------- NEWS (dated, sourced) ----------------
  news: [
    {"d": "2026-12-02", "cat": "gov", "r": ["alb"], "h": "Recount settles SD-43: Lander unseats Sen. Ashby by 340 votes", "s": "Per the State Board of Elections, Devin Lander (D) won the 43rd Senate District by 340 votes after the hand recount, flipping a long-held Republican seat nearly a month after Election Day. Ashby congratulated \"Senator-Elect Lander\"; Lander thanked Ashby for his service.", "src": "https://cbs6albany.com/news/local/recount-settles-ny-senate-43rd-devin-lander-unseats-jake-ashby-by-340-votes"},
    {"d": "2026-12-02", "cat": "gov", "k": "lead", "r": ["buf", "roc", "cny", "alb"], "h": "Senate Democrats open a fast race to succeed Stewart-Cousins", "s": "Sens. Shelley Mayer (Westchester), Jamaal Bailey (Bronx/Westchester) and Zellnor Myrie (Brooklyn) are the main contenders; interim leader José Serrano is interested but not seen as a front-runner. Some senators want a pick as soon as the conference retreat that starts Sunday, Dec. 6. No decision yet.", "src": "https://nysfocus.com/2026/12/02/senate-democrats-majority-leader-bailey-mayer-myrie"},
    {"d": "2026-12-02", "cat": "gov", "r": ["buf"], "h": "Buffalo school board passes the closure plan 5-4; control board still weighs hard control", "s": "The Board of Education approved Superintendent Ebony Prophet-Bullock's plan Nov. 30, expected to save about $19M. The district projects a $61M deficit for 2026-27, falling to $36M the next year. The Buffalo Fiscal Stability Authority took no vote on a return to hard control and plans a public meeting in early January.", "src": "https://www.btpm.org/local/2026-12-02/buffalo-fiscal-watchdog-weighs-return-to-hard-control-despite-school-closure-vote"},
    {"d": "2026-12-01", "cat": "biz", "r": ["roc"], "h": "L3Harris gets an Army order worth up to $462M for Dutch tactical radios", "s": "A Foreign Military Sales order for Falcon IV communications systems for the Netherlands' FOXTROT program, under an existing long-term agreement; announced from Rochester by Faisal Munir, president of Mission Critical Communications.", "src": "https://www.l3harris.com/newsroom/press-release/2026/12/l3harris-receives-462m-netherlands-communications-systems-order"},
    {"d": "2026-12-01", "cat": "biz", "r": ["roc"], "h": "Phoenix Tailings lines up Brazilian rare earths for its Eastman Business Park project", "s": "St George Mining signed a binding five-year deal to supply at least 1,625 tonnes a year of rare earth oxides (up to 3,250 t) from its Araxá project from Jan. 1, 2029, for Phoenix Tailings' $1.2B Freedom Project at Eastman Business Park. Pricing is market-linked with a floor.", "src": "https://www.mining-technology.com/news/st-george-supply-araxa-rare-earths-phoenix/"},
    {"d": "2026-12-02", "cat": "biz", "r": ["roc"], "h": "Downtown Ithaca becomes a federal Opportunity Zone", "s": "Treasury's designation, effective 2027–2036, covers the downtown core and West State Street corridor, already a $10M DRI area; Mayor Robert Cantelmo hopes to pair the two. Binghamton's First Ward and North Side, Candor, Sidney and Cortland were also named in the Southern Tier.", "src": "https://www.wbng.com/2026/12/02/city-ithaca-aims-couple-opportunity-zone-status-with-dri-project/"},
    {"d": "2026-11-30", "cat": "gov", "r": ["alb"], "h": "Albany council passes the budget with a 13.5% tax increase, 9-6", "s": "About $1M less than Mayor Dorcey Applyrs' 15% plan; the administration will cut another $608,000. The council also raised certificate and late-parking fees (about $360,000) and approved a 0.5% sales tax. Opposed: Williamson, Brodie, Keegan, Powell, Farrell and Zamer.", "src": "https://www.wamc.org/news/2026-11-30/albany-property-tax-increase-2027"},
    {"d": "2026-11-30", "cat": "gov", "r": ["cny"], "h": "Onondaga certifies results; Phillips ends 440 ahead of Lemondes in AD-126", "s": "The county certified Nov. 24 with no recounts. Ian Phillips (D) finished with 29,786 votes to Assemblyman John Lemondes' (R) 29,346; the report does not say Lemondes has conceded. Jessica Dapson (D) won Legislature District 14 by 90 and Justin Neal (D) District 1 by 252.", "src": "https://centralcurrent.org/onondaga-county-board-of-elections-certifies-results-from-local-midterm-contests/"},
    {"d": "2026-11-27", "cat": "gov", "k": "lead", "r": ["buf", "roc", "cny", "alb"], "h": "Deputy Leader Jose Serrano is the Senate's top Democrat for now", "s": "The Bronx senator holds the top post after Andrea Stewart-Cousins' death, but a formal conference vote is still needed and is expected after her funeral; Democrats deferred the discussion to a planned retreat. Names floated include Jamaal Bailey, Shelley Mayer, Julia Salazar, Zellnor Myrie, Gustavo Rivera, John Liu, James Skoufis and Roxanne Persaud.", "src": "https://www.yahoo.com/news/politics/articles/jose-serrano-holds-highest-post-230716001.html"},
    {"d": "2026-11-23", "cat": "culture", "k": "lead", "r": ["roc"], "h": "WXXI development chief Kathy Reed to retire", "s": "Reed, at WXXI Public Media since 2003 and VP of development since 2021, led the team that raised $12.8M after federal public media funding was rescinded in July 2025, and helped raise $18M+ in the 2014 capital campaign. No successor was named in the report.", "src": "https://current.org/2026/11/comings-and-goings-wxxi-vp-to-retire-former-nypr-ceo-takes-new-role"},
    {"d": "2026-11-27", "cat": "gov", "k": "lead", "r": ["buf", "roc", "cny", "alb"], "h": "Senate Majority Leader Andrea Stewart-Cousins dies at 76", "s": "The Westchester Democrat, the first woman and first Black woman to lead the State Senate, died Nov. 27; no cause was given. Her office said details on legislative succession would come in the coming weeks, with the January session and state budget ahead.", "src": "https://cbs6albany.com/news/local/ny-senate-majority-leader-andrea-stewart-cousins-dies-76"},
    {"d": "2026-11-24", "cat": "biz", "k": "gift", "amt": 0.25, "r": ["buf"], "h": "Rich Family Foundation starts a $250,000 Niagara Neighbor Fund", "s": "$50,000 a year for five years from 2027 for nonprofits on Buffalo's Niagara Street corridor, where Rich Products was founded. First $10,000 grants: VisionNiagara, Provisions 139, Veterans One-Stop, Buffalo String Works and Buffalo Niagara River Greenway. The foundation picks partners; there is no application.", "src": "https://www.prnewswire.com/news-releases/rich-family-foundation-introduces-niagara-neighbor-fund-investing-250-000-in-local-nonprofits-302948606.html"},
    {"d": "2026-11-24", "cat": "gov", "r": ["alb"], "h": "Albany County finishes its SD-43 hand recount; Lander still ahead", "s": "All 43,859 Albany County ballots were hand-counted and Devin Lander (D) remains ahead of Sen. Jake Ashby (R); no new totals were given. Rensselaer and Washington counties begin their recounts Nov. 30. No concession reported.", "src": "https://cbs6albany.com/news/local/democratic-candidate-devin-lander-remains-ahead-following-albany-county-recount-in-43rd-state-senate-district-race-rensselaer-washington-republican-incumbent-jake-ashby-board-of-elections-ballots-race-cbs6-wrgb"},
    {"d": "2026-11-25", "cat": "gov", "r": ["alb"], "h": "Saratoga Springs plans an 18% tax hike to close a $4.7M gap", "s": "Finance Commissioner JoAnne Kiernan expects 18% after the council passed a tax-cap override; the plan uses $2.5M of fund balance and firefighter cuts are under discussion. Mayor John Safford rejected a 25–33% increase.", "src": "https://www.wamc.org/news/2026-11-25/saratoga-springs-faces-financial-pressure-as-lawmakers-grapple-with-budget-gap"},
    {"d": "2026-11-24", "cat": "biz", "r": ["alb", "buf"], "h": "Scene One Entertainment, operator of Spectrum 8 and Movieland, files Chapter 11", "s": "The Schenectady cinema operator (CEO Joseph Masher) filed in the Northern District of New York; it also runs Wilton Mall Cinemas, Huck Finn's Playland and Buffalo's Market Arcade theater, where it owes $250K in rent to building owner Benchmark Group. All locations stay open.", "src": "https://www.btpm.org/local/2026-11-24/operator-of-downtown-market-arcade-movie-theater-files-for-bankruptcy"},
    {"d": "2026-11-23", "cat": "gov", "r": ["cny"], "h": "Syracuse council approves seven Axon license-plate reader sites, 6-3", "s": "The cameras go on state rights-of-way along I-81, I-690 and West St., part of a five-year, 26-camera, $422,000 Axon contract that replaced the Flock cameras removed this summer.", "src": "https://spectrumlocalnews.com/nys/central-ny/news/2026/11/23/council-oks-syracuse-locations-for-axon-license-plate-reader-cameras"},
    {"d": "2026-11-23", "cat": "gov", "r": ["cny", "roc"], "h": "Court of Appeals upholds Section 8 source-of-income protection, 4-3", "s": "In the Attorney General's case against Ithaca landlord Jason Fane, the court reversed a March Appellate Division ruling; the landlords may seek U.S. Supreme Court review. About 3,600 Syracuse Housing Authority vouchers are affected locally.", "src": "https://centralcurrent.org/section-8-landlords/"},
    {"d": "2026-11-25", "cat": "gov", "r": ["cny"], "h": "Lawmakers urge Hochul to restore $100M for Syracuse airport baggage system", "s": "The money was dropped from the May budget; it is phase one of a planned $1.2B Hancock renovation. Assemblyman Al Stirpe (with about 25 Upstate members), Sen. Chris Ryan and the airport authority are pushing; the answer comes with the January budget.", "src": "https://www.aviationpros.com/airport-business/airport-infrastructure-operations/news/55420500/syracuses-airport-has-a-100m-baggage-problem-ny-lawmakers-urge-kathy-hochul-to-fix-it"},
    {"d": "2026-11-23", "cat": "biz", "k": "lead", "r": ["cny"], "h": "Kelly Carinci named CEO of Kelberman in Utica", "s": "The chief development officer moves up to lead the autism and developmental disabilities nonprofit, which serves 1,000+ people with 200+ staff.", "src": "https://uticaphoenix.net/kelly-carinci-named-ceo-of-kelberman/"},
    {"d": "2026-11-24", "cat": "biz", "r": ["roc"], "h": "Court temporarily blocks Victor's eminent domain plan for Eastview Mall", "s": "A New York County Supreme Court temporary restraining order, sought by mortgage manager Rialto Capital Advisors, pauses the town's plan to take mall parcels. No hearing date was reported.", "src": "https://www.whec.com/top-news/new-tonight-court-order-paused-victors-plan-to-take-use-eminent-domain-on-eastview-mall/"},
    {"d": "2026-11-23", "cat": "culture", "k": "lead", "r": ["roc"], "h": "Strong Museum's Jon-Paul Dyson to lead the Rochester Museum & Science Center", "s": "Dyson becomes RMSC president and CEO Feb. 1, succeeding Hillary Olson, who announced in April she would step down.", "src": "https://rochesterbeacon.com/2026/11/23/dyson-to-become-rmsc-president-and-ceo/"},
    {"d": "2026-11-25", "cat": "gov", "r": ["roc"], "h": "Chili supervisor race goes to a hand recount; Fairport mayor certified", "s": "Supervisor David Dunning (R) leads Emily Kalouch (D) 6,333 to 6,271. In Fairport, write-in Tracy Briggs (D) beat Heidi Woika (D) 1,323 to 1,143; the Board of Elections certified it.", "src": "https://www.wxxinews.org/local-news/2026-11-25/chili-supervisors-race-heads-to-recount-fairport-mayoral-race-is-final"},
    {"d": "2026-11-24", "cat": "gov", "r": ["roc"], "h": "Bello proposes a $2.8M \"Project Home\" homelessness prevention program", "s": "Shifting public assistance funds to help up to 600 households with housing allowances up to 60% of fair market rent; needs state OTDA approval.", "src": "https://www.wxxinews.org/local-news/2026-11-24/monroe-county-proposal-aims-to-prevent-people-from-becoming-homeless"},
    {"d": "2026-11-25", "cat": "gov", "r": ["roc"], "h": "Rochester readies DRI and NY Forward bids for Monroe Avenue", "s": "The city seeks up to $10M (DRI) and $4.5M (NY Forward) for the corridor; property and business owner interest forms are due Dec. 10, with an open house Dec. 8.", "src": "https://www.whec.com/top-news/rochester-seeks-public-input-and-proposals-for-monroe-ave-revitalization-funding-applications/"},
    {"d": "2026-11-25", "cat": "gov", "r": ["roc"], "h": "Town of Canandaigua adopts an 80% tax rate increase, 3-2", "s": "The town rate rises from $1.20 to $2.16 per $1,000 and the levy from $2.37M to $4.35M; the board also overrode the tax cap.", "src": "https://www.fingerlakes1.com/2026/11/25/canandaigua-town-adopts-80-tax-rate-increase-after-split-budget-vote/"},
    {"d": "2026-11-23", "cat": "gov", "r": ["buf"], "h": "Poloncarz pitches a $2.4B Erie County budget; Legislature votes Dec. 3", "s": "Up 5.5% ($115M), with a $3.01 per $1,000 rate under the cap. He says the federal shift of SNAP administrative costs (from 50% to 25% federal reimbursement) moves costs to the county.", "src": "https://www.btpm.org/local/2026-11-23/poloncarz-touts-proposed-budget-warns-of-one-big-beautiful-bill-impact"},
    {"d": "2026-11-24", "cat": "gov", "r": ["buf"], "h": "Court of Appeals upholds dismissal of 5/14 social media suits, 4-3", "s": "Claims by Tops shooting survivors and families against Meta, Snap, Google/YouTube, Reddit, Amazon/Twitch, Discord and 4chan stay dismissed; the court did not rule on Section 230.", "src": "https://www.wxxinews.org/new-york-public-news-network/2026-11-24/appeals-court-upholds-dismissal-of-social-media-claims-stemming-from-5-14-mass-shooting"},
    {"d": "2026-11-25", "cat": "gov", "r": ["buf"], "h": "Three to six Buffalo Council seats may turn over in 2027", "s": "Majority Leader Leah Halton-Pope leaves for Albany in January (Tinamarie Sweet has declared for Ellicott); David Rivera is unlikely to run again; Mitch Nowakowski is weighing a comptroller run; Joel Feroleto and Chris Scanlon are undecided.", "src": "https://investigativepost.org/2026/11/25/council-shakeup-coming/"},
    {"d": "2026-11-24", "cat": "gov", "r": ["buf"], "h": "Rep. Kennedy files a bill limiting remote-control locomotives", "s": "H.R. 9409 (introduced, with Rep. Mike Lawler) would bar them on main lines carrying 5M+ gross tons a year and require a certified engineer in the cab outside yards.", "src": "https://kennedy.house.gov/news/documentsingle.aspx?DocumentID=2504"},
    {"d": "2026-11-25", "cat": "gov", "r": ["buf"], "h": "Chautauqua County measles cases reach 10", "s": "Up from the county's first case in 30+ years in September; Cattaraugus reports 5 and Erie 2. No deaths reported.", "src": "https://www.observertoday.com/news/top-stories/2026/11/measles-cases-jump-in-chautauqua-county/"},
    {"d": "2026-11-23", "cat": "gov", "r": ["alb"], "h": "SD-43 hand recount begins in Albany County", "s": "The Board of Elections began recounting about 43,000 Albany County ballots in the Lander (D)–Ashby (R) race; it is scheduled through Wednesday and may resume next Monday. Lander led 61,018 to 60,680 before the recount; Ashby has not conceded.", "src": "https://wnyt.com/top-stories/albany-county-recount-43000-ballots-in-43rd-state-senate-race/"},
    {"d": "2026-11-21", "cat": "gov", "r": ["buf"], "h": "Lisa Chimera launches a 2027 run for Erie County Executive", "s": "The deputy county executive announced in Kenmore to succeed Mark Poloncarz, who has said this term is his last. Comptroller Kevin Hardwick, Amherst Supervisor Shawn Lavin and Assemblyman Patrick Burke have shown interest; Republicans have named no candidate and say they are starting an open screening process.", "src": "https://www.btpm.org/local/2026-11-21/chimera-confirms-candidacy-for-erie-county-executive-in-2027-race"},
    {"d": "2026-11-21", "cat": "gov", "r": ["buf"], "h": "Buffalo superintendent warns of deeper cuts after the closure plan fails", "s": "Superintendent Ebony Prophet-Bullock plans a new plan next month that may lean more on program cuts and layoffs than closures; CFO Jim Barnes cited a $100M deficit. The report says the chance of the city's fiscal control board taking over district finances is growing.", "src": "https://www.yahoo.com/news/us/articles/buffalo-school-superintendent-reacts-rejection-010216604.html"},
    {"d": "2026-11-20", "cat": "gov", "r": ["buf"], "h": "Lawmakers push back on ICE's Batavia detention expansion", "s": "Rep. Tim Kennedy called for a construction pause, saying the expansion includes 100 beds for women. DHS said it is adding detention space with new federal funding; a court challenge backed by Gov. Hochul is ongoing.", "src": "https://www.yahoo.com/news/politics/articles/lawmakers-push-back-ice-facility-212034394.html"},
    {"d": "2026-11-20", "cat": "gov", "r": ["buf"], "h": "Judge orders Orchard Park to release a police-ICE contact report", "s": "Erie County Supreme Court Judge Dennis Ward rejected the town's argument in Investigative Post's FOIL suit and ordered the report released within days; he denied attorney's fees.", "src": "https://investigativepost.org/2026/11/20/ipost-wins-foil-lawsuit-against-orchard-park/"},
    {"d": "2026-11-20", "cat": "faith", "r": ["buf"], "h": "Catholic Charities readies a mobile food pantry for the Northtowns", "s": "The 15-foot unit is funded by a $100,000 state DEC grant and $30,000 from donors; launch date and location to be announced by year's end.", "src": "https://www.btpm.org/local/2026-11-20/mobile-food-pantry-from-catholic-charities-aims-to-help-communitys-nutritional-needs"},
    {"d": "2026-11-19", "cat": "gov", "r": ["buf"], "h": "Coalition urges Buffalo to opt into Good Cause Eviction", "s": "The new Buffalo Housing Justice Coalition is pressing the Common Council; Councilmember David Rivera announced support. No vote has been held; Rochester and Albany are among at least 19 municipalities that have opted in.", "src": "https://www.btpm.org/local/2026-11-19/housing-advocates-demand-good-cause-tenant-protections-in-buffalo"},
    {"d": "2026-11-19", "cat": "gov", "r": ["buf"], "h": "Jefferson Avenue Phase II design options draw concerns", "s": "The city showed three streetscape options for Best to Swan St.; Majority Leader Leah Halton-Pope opposes those that cut parking. Phase I (about $18M, mostly federal) is due spring 2027.", "src": "https://www.btpm.org/local/2026-11-19/jefferson-avenue-phase-ii-proposals-draw-several-concerns-from-community"},
    {"d": "2026-11-18", "cat": "gov", "r": ["buf"], "h": "Chautauqua County rejects a ban on IDA breaks for data centers", "s": "The County Legislature unanimously defeated a measure barring its IDA from granting exemptions to data centers.", "src": "https://wjtn.com/news-and-closings/local-news-headlines/963740"},
    {"d": "2026-11-18", "cat": "gov", "r": ["buf"], "h": "Niagara Falls council takes up a 7-member LDC for the $210M arena", "s": "Three members would be picked by the mayor, three by the council and a seventh jointly; revised rules bar it from using city funds without council approval. The vote's outcome was not reported.", "src": "https://www.yahoo.com/news/politics/articles/niagara-falls-city-council-consider-045900667.html"},
    {"d": "2026-11-20", "cat": "gov", "r": ["roc"], "h": "Feds drop plan for a Border Patrol station in Rochester's Keating Federal Building", "s": "GSA told the federal court that CBP withdrew its request for a station with holding cells in the downtown building; CBP said the building didn't meet its needs and it is weighing alternatives in the area. Schumer, Gillibrand and Rep. Morelle announced the change.", "src": "https://www.wxxinews.org/local-news/2026-11-20/feds-abandon-plans-for-border-patrol-station-in-downtown-rochester"},
    {"d": "2026-11-20", "cat": "biz", "r": ["roc"], "h": "Paychex faces a proposed class action over an alleged data breach", "s": "Filed Nov. 19 in Monroe County Supreme Court, it alleges a group called Inception took about 68 GB of data from Paychex's network on or before Nov. 17. Allegations only; Paychex had not commented in the report.", "src": "https://www.whec.com/top-news/class-action-lawsuit-filed-against-paychex-over-alleged-data-breach/"},
    {"d": "2026-11-19", "cat": "biz", "r": ["roc"], "h": "AG sues the former State Street Holiday Inn's owner, its contractor and IHG", "s": "Attorney General Letitia James alleges dozens of immigrant workers on the renovation went months unpaid and lived on an unfinished, unheated floor; she seeks wages, restitution and penalties. IHG denies knowing of serious misconduct.", "src": "https://www.wxxinews.org/local-news/2026-11-19/ag-letitia-james-sues-former-rochester-holiday-inn-alleging-forced-labor-and-trafficking"},
    {"d": "2026-11-19", "cat": "gov", "r": ["roc"], "h": "Ontario County adopts a $364.3M budget; levy up 8.11%", "s": "The tax rate falls from $5.50 to $5.35 per $1,000, the lowest since 1987, but collections rise $7.22M to $96.25M.", "src": "https://www.fingerlakes1.com/2026/11/21/ontario-county-adopts-2027-budget-with-lower-tax-rate-and-8-11-levy-increase/"},
    {"d": "2026-11-19", "cat": "gov", "r": ["roc"], "h": "Monroe County set to pay $537,500 to settle a jail excessive-force suit", "s": "County Executive Bello sent legislators the settlement over a 2020 incident in which a federal judge found a deputy used excessive force; no admission of liability. Full Legislature votes Dec. 8.", "src": "https://rochesterbeacon.com/2026/11/19/county-set-to-pay-537500-to-autistic-man-punched-by-jail-deputy/"},
    {"d": "2026-11-20", "cat": "gov", "k": "lead", "r": ["roc"], "h": "Wayne County names Jennifer Rodriguez public health director", "s": "Rodriguez, who has led Livingston County Health since 2013, starts Jan. 4, succeeding Diane Devlin, who retired in March.", "src": "https://www.wxxinews.org/local-news/2026-11-20/wayne-county-supervisors-appoint-new-health-director"},
    {"d": "2026-11-18", "cat": "gov", "r": ["roc"], "h": "Lansing votes 3-2 to ban data centers, but a protest petition clouds it", "s": "The ban targets TeraWulf's planned AI data center at the former Cayuga Lake coal plant. If landowners' protest petition is validated, the ban needs a three-fourths vote.", "src": "https://spectrumlocalnews.com/nys/central-ny/news/2026/11/18/tompkins-county-data-center-proposal-opposition"},
    {"d": "2026-11-21", "cat": "faith", "r": ["cny"], "h": "Watertown's Stone Presbyterian Church to close after Christmas Eve", "s": "An aging congregation and too few volunteers end a church at 140 Chestnut St. whose roots go back to 1831.", "src": "https://www.nny360.com/communitynews/aging-congregation-lack-of-manpower-force-closure-of-watertown-church/article_4d5b5997-91dc-5bed-b51a-179eeb9a0cc1.html"},
    {"d": "2026-11-20", "cat": "gov", "r": ["cny"], "h": "AG settlement bars Syracuse landlord William D'Angelo from owning NY rentals", "s": "D'Angelo (Marpat LLC) must sell all his rentals within six months; the AG said he missed lead-paint deadlines at 18 priority properties.", "src": "https://spectrumlocalnews.com/nys/central-ny/news/2026/11/20/syracuse-landlord-rental-property-ban"},
    {"d": "2026-11-20", "cat": "gov", "r": ["cny"], "h": "Pioneer Homes relocations to begin next summer", "s": "Weiser Court and Radisson Court residents start moving in June, part of the Syracuse Housing Authority's roughly $1B, 11-phase redevelopment with McCormack Baron Salazar.", "src": "https://centralcurrent.org/syracuse-housing-authority/"},
    {"d": "2026-11-20", "cat": "gov", "r": ["cny"], "h": "Binghamton Housing Authority agrees to an independent investigation", "s": "After City Council pressure over tenant and employee complaints; the council then approved a PILOT for renovations at the 160-plus-unit Saratoga Terrace.", "src": "https://www.wskg.org/regional-news/2026-11-20/binghamton-housing-authority-agrees-to-independent-investigation-after-city-council-pushes-for-action"},
    {"d": "2026-11-19", "cat": "gov", "r": ["cny"], "h": "Utica council rejects Good Cause Eviction, 5-4", "s": "Opponents said many units already have protections and resources should go to code enforcement.", "src": "https://uticaphoenix.net/utica-good-cause-eviction-defeated-5-4-november-2026/"},
    {"d": "2026-11-19", "cat": "biz", "r": ["cny"], "h": "Oswego County pitches itself for the state's next nuclear plant", "s": "County Administrator Phil Church says the county, already home to three plants, makes the most sense after the state's 5 GW master plan; no host communities have been named.", "src": "https://www.wrvo.org/2026-11-19/oswego-county-officials-still-believe-theyre-in-best-position-for-new-nuclear-plant"},
    {"d": "2026-11-19", "cat": "culture", "r": ["cny"], "h": "House committee backs a Safe Haven national historical park in Oswego", "s": "The Natural Resources Committee approved Rep. Claudia Tenney's bill for the Holocaust refugee shelter museum; Sen. Gillibrand's companion bill passed the Senate the week before.", "src": "https://www.wrvo.org/2026-11-19/bill-making-oswego-museum-a-national-historical-park-moves-a-step-closer-to-reality"},
    {"d": "2026-11-21", "cat": "gov", "r": ["alb"], "h": "Applyrs accepts a 13.5% Albany tax hike", "s": "Mayor Dorcey Applyrs drops her 15% plan; Majority Whip Owusu Anane says he has the nine votes for a 13.5% cap override. The budget cleared finance committee 3-2; final vote Nov. 30.", "src": "https://www.yahoo.com/news/politics/articles/applyrs-council-close-deal-taxes-160100974.html"},
    {"d": "2026-11-20", "cat": "biz", "r": ["alb"], "h": "AG orders St. Peter's to lift restrictions on departing cardiologists", "s": "A cease-and-desist letter says St. Peter's must better inform patients and stop discouraging departing doctors from talking with them, and warns the non-competes may conflict with state law. 22 of 27 cardiologists have signed with Ellis for January.", "src": "https://www.wamc.org/news/2026-11-20/new-york-ag-orders-st-peters-health-to-lift-restrictions-on-cardiologists"},
    {"d": "2026-11-20", "cat": "gov", "r": ["alb"], "h": "Adirondack Park Agency denies a howitzer test range in Lewis", "s": "The board denied Unconventional Concepts Inc.'s plan to fire empty shells at a former missile-silo site, following an administrative law judge's recommendation.", "src": "https://www.wcax.com/2026/11/20/adirondack-park-agency-rejects-howitzer-firing-range-proposal/"},
    {"d": "2026-11-19", "cat": "gov", "r": ["alb"], "h": "Troy's new City Hall takes shape inside the former Proctor's Theater", "s": "The 1914 Fourth Street theater, closed since 1977, reopens in 2027 with 70 restored balcony seats, a museum area and a rentable council hall.", "src": "https://wnyt.com/top-stories/exclusive-first-look-at-troys-new-city-hall-inside-former-proctors/"},
    {"d": "2026-11-19", "cat": "gov", "r": ["alb"], "h": "Plattsburgh Republicans rebuke Rep.-elect Constantino", "s": "The city GOP committee voted unanimously to tell the NY-21 congressman-elect to change his conduct, citing an election-night outburst at a reporter. Constantino responded by calling for chair David Souliere to lose his county election commissioner post.", "src": "https://www.wwnytv.com/2026/11/19/constantino-faces-criticism-plattsburgh-republicans/"},
    {"d": "2026-11-18", "cat": "gov", "r": ["buf"], "h": "Buffalo school board rejects the revised closure plan, 5-3-1", "s": "The Board of Education voted down the consolidation plan Nov. 18. It would have moved Leonardo da Vinci and Research Laboratory high schools into the Drew Science Magnet building and affected PS 17, PS 33, PS 131, Riverside Academy and East Community High School.", "src": "https://www.wkbw.com/news/local-news/buffalo/buffalo-school-board-rejects-revised-school-closure-plan-in-5-3-1-vote"},
    {"d": "2026-11-18", "cat": "faith", "r": ["buf"], "h": "Judge orders Buffalo Diocese to detail each parish's share of the $327M settlement", "s": "Judge Carl Bucki wants the records by Dec. 3, ahead of a Dec. 8 confirmation hearing; parishes file their own by Jan. 6. Parishes and affiliates are to provide about $150M and insurers about $170M.", "src": "https://www.btpm.org/local/2026-11-18/judge-orders-diocese-of-buffalo-to-detail-parish-payments-as-part-of-settlement"},
    {"d": "2026-11-18", "cat": "gov", "r": ["alb"], "h": "Barn-fire panel sends final safety recommendations to the Gaming Commission", "s": "The Horseracing Fire Safety and Prevention Committee, formed after a June fire at Saratoga Casino Hotel killed 17 horses, issued its fourth and final set (training in several languages, evacuation drills at least twice a year). The commission believes it can impose many of them on registered track barns.", "src": "https://www.wamc.org/news/2026-11-18/commission-formed-to-address-saratoga-county-barn-safety-effort-after-devastating-fire"},
    {"d": "2026-11-18", "cat": "gov", "r": ["alb"], "h": "Write-in candidate Mark Marion wins Round Lake mayor", "s": "No candidates were on the ballot after Mayor Gary Putnam missed the filing deadline; Marion got 174 of 314 votes to Putnam's 114 and takes office in 2027.", "src": "https://www.wamc.org/news/2026-11-18/mark-marion-wins-write-in-race-to-be-next-round-lake-mayor"},
    {"d": "2026-11-17", "cat": "gov", "r": ["alb"], "h": "SD-43 hand recount set for Nov. 23; Lander leads by 338", "s": "Devin Lander (D) leads Sen. Jake Ashby (R) 61,018 to 60,680. The Albany County Board of Elections begins a manual recount Nov. 23; Rensselaer and Warren counties also recount that week. Ashby has not conceded.", "src": "https://wnyt.com/top-stories/43rd-senate-district-race-between-lander-ashby-to-be-recounted/"},
    {"d": "2026-11-17", "cat": "gov", "r": ["alb"], "h": "Albany council weighs a 12% or 13.5% tax hike instead of 15%", "s": "Mayor Dorcey Applyrs proposed 15%; two override bills were introduced Nov. 16. Finance Chair Megan Keegan says the 12% version has the votes, which would take another $1.6M in cuts from the $257M budget. An override needs 9 of 15 votes.", "src": "https://www.wamc.org/news/2026-11-17/albany-city-property-tax-increase-reduced"},
    {"d": "2026-11-18", "cat": "gov", "r": ["roc", "buf", "cny", "alb"], "h": "State unveils its advanced nuclear master plan at a Rochester summit", "s": "NYSERDA and DPS's plan targets 5 GW of new nuclear on top of 3.4 GW existing; NYPA is developing at least 1 GW Upstate. Eight communities have expressed interest in hosting a project.", "src": "https://www.longisland.com/news/11-18-26/governor-hochul-announces-completion-of-comprehensive-advanced-nuclear-master-plan.html"},
    {"d": "2026-11-17", "cat": "gov", "r": ["buf"], "h": "Buffalo schools revise closure plan before a Nov. 18 vote", "s": "Same schools close, but Da Vinci and Research Lab high schools move to the Drew Science Magnet building, PS 90 becomes a pre-K special education center, and five buildings return to the city. Interim Superintendent Ebony Prophet-Bullock's changes had delayed the vote.", "src": "https://spectrumlocalnews.com/nys/buffalo/news/2026/11/17/buffalo-public-schools-change-school-closure-plan-ahead-of-vote"},
    {"d": "2026-11-17", "cat": "gov", "r": ["cny"], "h": "McMahon defends a $25,000 county grant to Twin Trees", "s": "The reimbursable hospitality grant, funded by hotel taxes, went to the Syracuse restaurant after it reversed its closing; McMahon says no other applicants were passed over. The 2026 pot was $250,000, and the legislature added $250,000 for 2027.", "src": "https://cnycentral.com/news/local/mcmahon-defends-25k-twin-trees-grant-says-no-other-businesses-were-passed-over"},
    {"d": "2026-11-16", "cat": "biz", "r": ["buf"], "h": "State seeks input on \"Canalside: The Next Wave\"", "s": "Empire State Development and MKSK are drafting a 10-year plan for the waterfront from Erie Basin Marina to Michigan Ave.; sessions Nov. 19 at KeyBank Center and Nov. 20 online.", "src": "https://www.btpm.org/local/2026-11-16/state-to-hold-public-input-events-this-week-for-next-phase-of-waterfront-development"},
    {"d": "2026-11-17", "cat": "biz", "r": ["cny"], "h": "VIP Structures opens 72 apartments in the old Post-Standard press hall", "s": "The Post Apartments at 101 N. Salina St. completes the 220,000 sq ft building's second phase; VIP bought it in 2017. Onondaga County put in $250,000 through O-CHIP.", "src": "https://cnycentral.com/newsletter-daily/former-post-standard-printing-press-hall-transformed-into-72-apartments-in-syracuse"},
    {"d": "2026-11-06", "cat": "faith", "r": ["buf"], "h": "Abuse survivors approve the Buffalo Diocese's $327M settlement", "s": "More than 700 survivors voted for the plan agreed by all parties; payments could begin next year if it is confirmed. The bankruptcy court's next plan hearing was set for Nov. 18.", "src": "https://www.wkbw.com/news/local-news/buffalo-diocese-clergy-abuse-survivors-to-receive-327-million"},
    {"d": "2026-11-16", "cat": "faith", "r": ["buf"], "h": "Court approves a broker to sell former St. Mary's Church in Cattaraugus", "s": "Judge Carl Bucki approved Danahy Real Estate; the church and rectory are listed at $135,000 and a buyer has made an offer, which the court has not yet approved.", "src": "https://www.btpm.org/local/2026-11-16/judge-approves-broker-for-sale-of-former-st-marys-church-in-cattaraugus"},
    {"d": "2026-11-10", "cat": "gov", "r": ["buf"], "h": "Taughrin unseats Chludzinski in AD-143; Meyer wins Erie County Clerk", "s": "Ryan Taughrin (D) beat Assemblyman Patrick Chludzinski (R) 23,226 to 22,656 after absentees; Chludzinski conceded Nov. 10. Steven Meyer (D) defeated County Clerk Michael Kearns (R), who conceded on election night. Results are unofficial until certified.", "src": "https://www.btpm.org/local/2026-11-10/taughrin-edges-incumbent-chludzinski-in-close-race-for-assembly-district-143"},
    {"d": "2026-11-13", "cat": "gov", "r": ["alb"], "h": "SD-43 heads to a hand recount with Lander ahead", "s": "Devin Lander (D) declared victory, about 335 votes ahead of Sen. Jake Ashby (R) out of 121,000+ ballots. The margin is under 0.5%, triggering an automatic hand recount; Ashby has not conceded.", "src": "https://www.wamc.org/news/2026-11-13/election-2026-new-york-state-senate-43-race-recount"},
    {"d": "2026-11-12", "cat": "gov", "r": ["cny"], "h": "Phillips widens AD-126 lead; Democrats reach 14–3 on Onondaga Legislature", "s": "Ian Phillips (D) added to his lead over Assemblyman John Lemondes (R) as absentees were counted; no concession yet. Jessica Dapson (D) beat Legislator Cody Kelly (R) by 105 votes in District 14.", "src": "https://www.wrvo.org/2026-11-12/phillips-expands-lead-over-lemondes-in-assembly-race-final-onondaga-county-legislature-race-decided"},
    {"d": "2026-11-15", "cat": "gov", "r": ["cny"], "h": "Onondaga Legislature Democrats pick Watts and Ryan", "s": "The caucus renominated Nicole Watts as chair and chose Chad Ryan as majority leader, replacing Nodesia Hernandez; the full legislature votes in January.", "src": "https://www.waer.org/news/2026-11-15/onondaga-county-legislature-democrats-select-their-leaders"},
    {"d": "2026-11-10", "cat": "gov", "r": ["buf"], "h": "Tina Abrams sworn in as the Seneca Nation's first woman president", "s": "Her term runs to 2028. She pledged to fight legal challenges from Buffalo and the state, and said the Nation is willing to meet Gov. Hochul on the gaming compact, which expired three years ago.", "src": "https://www.wrvo.org/2026-11-10/abrams-sworn-in-as-first-female-seneca-nation-president-pledges-continued-sovereignty-fight"},
    {"d": "2026-11-13", "cat": "gov", "r": ["alb"], "h": "Former Assembly Majority Leader Ron Canestrari dies", "s": "Canestrari, Cohoes mayor from 1976 to 1989 and later Assembly Majority Leader, died Nov. 9. He backed the early state investments behind Albany's nanotech industry.", "src": "https://www.governor.ny.gov/news/governor-hochul-directs-flags-half-staff-honor-former-assembly-majority-leader-ron-canestrari"},
    {"d": "2026-11-10", "cat": "gov", "r": ["roc"], "h": "Bello proposes a $1.6B Monroe County budget", "s": "Cuts the tax rate 25 cents to an average $5.42 per $1,000, draws $33M from reserves and puts $2M toward a universal child care trial that also gets $22M from the state.", "src": "https://www.wxxinews.org/local-news/2026-11-10/bello-proposes-2027-budget-that-cuts-the-tax-rate-and-funds-a-child-care-initiative"},
    {"d": "2026-11-11", "cat": "gov", "r": ["roc"], "h": "Rochester weighs its first zoning rewrite since 2003", "s": "The new code would allow accessory dwelling units in most districts and drop parking minimums downtown; a vote could come in December.", "src": "https://rochesterbeacon.com/2026/11/11/council-weighs-rochester-zoning-overhaul/"},
    {"d": "2026-11-12", "cat": "gov", "r": ["cny"], "h": "Oneida County adopts a $577M budget with a flat levy", "s": "Unanimous approval of County Executive Anthony Picente's plan; the full-value rate falls from $4.21 to $3.95 per $1,000.", "src": "https://www.cnyonline.com/news/oneida-county-legislators-approve-577-million-2027-budget-with-no-property-tax-levy-increase"},
    {"d": "2026-11-09", "cat": "gov", "r": ["alb"], "h": "Albany borrows $10M to cover basic expenses", "s": "WAMC reports the city is borrowing to meet expenses as budget tensions rise; terms weren't given.", "src": "https://www.wamc.org/news/2026-11-09/northeast-notebook-11-9-26-albany-debt-stefaniks-vision-of-the-gop-and-landlines"},
    {"d": "2026-11-14", "cat": "biz", "r": ["roc"], "h": "Wilmorite's Tom Wilmot backs Victor's eminent domain plan for Eastview Mall", "s": "Victor plans to take five mall parcels and transfer them to Victor 2040 LLC; the lenders, whose trustees filed foreclosure on the $210M mortgage, object. Comments are due Nov. 30.", "src": "https://www.fingerlakes1.com/2026/11/14/wilmorite-ceo-defends-eastview-mall-takeover-plan-as-victors-comment-deadline-approaches/"},
    {"d": "2026-11-11", "cat": "biz", "r": ["roc"], "h": "Genesee & Wyoming to split; NY lines go to Rochester-based Atlantic & Great Lakes", "s": "Three holding companies, still owned by Brookfield and GIC. Atlantic & Great Lakes Transportation (CEO Bill Keough) will run New York, New England, Ohio and Pennsylvania railroads from Jan. 1, 2027, pending approval.", "src": "https://www.progressiverailroading.com/short_lines_regionals/news/Genesee-Wyoming-announces-split-into-3-holding-companies--78127"},
    {"d": "2026-11-12", "cat": "biz", "r": ["roc"], "h": "Constellation Brands' Rochester headcount falls 9%", "s": "Local employment fell from 613 to 558 in a companywide restructuring; the state says it has created 33 of 82 promised downtown HQ jobs, and its Excelsior credits haven't been paid.", "src": "https://rochesterbeacon.com/2026/11/12/the-questions-circling-constellation/"},
    {"d": "2026-11-13", "cat": "biz", "r": ["roc"], "h": "Grow-NY awards $3M to seven agrifood startups", "s": "Barnwell Bio won the $1M grand prize; Ithaca's CryoBio won $500,000.", "src": "https://www.fingerlakes1.com/2026/11/13/ithacas-cryobio-wins-500000-as-grow-ny-awards-3-million-in-rochester/"},
    {"d": "2026-11-18", "cat": "biz", "r": ["roc"], "h": "High Falls State Park breaks ground Nov. 18", "s": "Ceremonial groundbreaking at Falls Terrace Park for Rochester's first state park: $75M committed so far (more will be needed), built in phases; the Water Works building on Browns Race is to become the visitor center. Greentopia becomes its friends group. Completion is expected in about four years.", "src": "https://www.wxxinews.org/local-news/2026-11-18/who-benefits-from-high-falls-state-park-might-depend-on-what-happens-next"},
    {"d": "2026-11-12", "cat": "biz", "r": ["buf"], "h": "Wayfair plans a store at the former Boulevard Mall site", "s": "A 96,000 sq ft store in Amherst, expected in 2028; Benderson Development calls it the first step in an open-air redevelopment.", "src": "https://www.wkbw.com/news/local-news/wayfair-confirms-plans-to-open-12th-location-in-amherst"},
    {"d": "2026-11-14", "cat": "biz", "r": ["buf"], "h": "Cummins Jamestown Engine Plant at full capacity", "s": "The X15 plant is running full for the fourth quarter; CEO Jennifer Rumsey says 2026 is largely sold out, and a new X15 line arrives in 2027.", "src": "https://www.post-journal.com/news/top-stories/2026/11/local-cummins-plant-operating-at-capacity/"},
    {"d": "2026-11-13", "cat": "biz", "r": ["buf"], "h": "BFC Partners scales back Towne Gardens Plaza plan", "s": "Phase I is now a 149-unit, five-story building, down from an approved 310-unit plan with 30,000 sq ft of commercial space.", "src": "https://www.buffalorising.com/2026/11/revised-plans-submitted-for-towne-gardens-plaza-replacement/"},
    {"d": "2026-11-09", "cat": "biz", "r": ["alb"], "h": "Ellis and St. Peter's keep fighting over cardiologists", "s": "St. Peter's is enforcing non-competes that 27 cardiologists signed during abandoned merger talks; 20 have signed to join Ellis in January, and each system has sued the other.", "src": "https://www.wamc.org/news/2026-11-09/ellis-medicine-rally-st-peters-health-lawsuits"},
    {"d": "2026-11-12", "cat": "biz", "r": ["alb"], "h": "184-unit plan for the Whitney polo grounds in Greenfield draws opposition", "s": "Jack Esler's Paddock View Development, which paid $3.5M last year, wants to amend a 2005 PUD that allowed 70 units.", "src": "https://saratogatodaynewspaper.com/plan-for-184-homes-on-historic-whitney-polo-grounds-draws-neighbor-opposition/"},
    {"d": "2026-11-10", "cat": "biz", "r": ["cny"], "h": "State AI safety center launches at Binghamton University", "s": "Backed by a $30M gift led by alumnus and Bloomberg co-founder Tom Secunda plus $25M from SUNY and the state; it will test frontier AI systems.", "src": "https://www.governor.ny.gov/news/governor-hochul-declares-ny-will-lead-nation-ai-science-and-safety-launches-new-research"},
    {"d": "2026-11-10", "cat": "culture", "r": ["cny"], "h": "Columbus Circle redesign finalists all drop the statue", "s": "Three finalists in the Mellon-funded competition run by the Onondaga Historical Association; a winner is named in December. The Columbus Monument Corporation has pledged to sue.", "src": "https://centralcurrent.org/columbus-circle-redesign-competition-finalists-unveil-visions-for-downtown-site-without-columbus-statue"},
    {"d": "2026-11-13", "cat": "culture", "k": "lead", "r": ["roc"], "h": "Borinquen Dance Theatre's founder retires after 45 years", "s": "Nydia Padilla-Rodriguez steps down in December; Jayme Bermudez succeeds her.", "src": "https://www.wxxinews.org/local-news/2026-11-13/borinquen-dance-theatre-to-usher-in-a-new-era-of-the-company"},
    {"d": "2026-11-14", "cat": "faith", "r": ["cny"], "h": "Bishop Lucia extends All Saints pastor after parish protest", "s": "Rev. Fred Daley's forced retirement moves to June 30, 2027; the diocese says at least 15 more parishes will see changes in the next year.", "src": "https://centralcurrent.org/bishop-allows-all-saints-pastor-to-work-6-more-months-after-parishioners-protested-his-forced-retirement/"},
    {"d": "2026-11-13", "cat": "faith", "r": ["buf"], "h": "Canisius Jesuits move out of Loyola Hall", "s": "The Jesuit community paid $1.145M for a house on Lafayette Ave.; fewer than 12 priests remain in a hall that once housed 50+, and Canisius plans classrooms there.", "src": "https://www.audacy.com/wben/news/local/jesuits-priests-relocating-from-canisius-to-lafayette-avenue"},
    { d: "2026-11-10", cat: "biz", r: ["buf"], h: "Health Research Inc. files WARN notice for 760 Buffalo jobs", s: "Layoffs begin Dec 24 as a June 2026 law moves HRI's Buffalo Division to the Roswell Park Cancer Research Corporation.", src: "https://whatnow.com/news/local-news/a-new-york-research-nonprofit-is-planning-760-layoffs-in-buffalo-campus/" },
    { d: "2026-10-14", cat: "biz", r: ["buf"], h: "National Fuel plans to spin off its upstream business", s: "The Williamsville company would split into two publicly traded companies through a tax-free spin-off of its Integrated Upstream and Gathering business.", src: "https://www.sec.gov/Archives/edgar/data/70145/000119312526420980/d100431d8k.htm" },
    // politics
    { d: "2026-11-04", cat: "gov", r: ["buf","roc","cny","alb"], h: "Hochul wins a second full term by about 20 points", s: "Gov. Kathy Hochul, a Buffalo-area native, beat Republican Bruce Blakeman by roughly 20 points with about 90% counted, versus a 6-point margin in 2022. AG Letitia James and Comptroller Thomas DiNapoli were also re-elected.", src: "https://www.gtlaw.com/-/media/files/insights/alerts/2026/11/gt-alert_new-york-state-2026-election-update.pdf" },
    { d: "2026-11-04", cat: "gov", r: ["buf","roc","cny","alb"], h: "Democrats regain a two-thirds State Senate supermajority", s: "Senate Democrats grew from 41 to at least 47 of 63 seats; the Assembly stands at 111–39. Assembly Majority Leader Crystal Peoples-Stokes (Buffalo) and former Minority Leader Will Barclay (Pulaski) are retiring, and 51 new legislators take office in January.", src: "https://www.gtlaw.com/-/media/files/insights/alerts/2026/11/gt-alert_new-york-state-2026-election-update.pdf" },
    { d: "2026-11-06", cat: "gov", r: ["alb","cny"], h: "Constantino wins NY-21; Gendebien concedes", s: "Republican Anthony Constantino, CEO of Amsterdam-based Sticker Mule, won Elise Stefanik's North Country seat by about 2 points over Lisbon dairy farmer Blake Gendebien (D). Stefanik did not seek re-election.", src: "https://www.wamc.org/news/2026-11-06/gendebien-concedes-in-ny-21" },
    { d: "2026-11-04", cat: "gov", r: ["alb"], h: "Rogerson flips Tedisco's Saratoga Senate seat; SD-43 too close to call", s: "Democrat Sarah Rogerson, a law professor, beat Sen. Jim Tedisco in SD-44. In SD-43, state historian Devin Lander (D) narrowly leads Sen. Jake Ashby (R) in unofficial results. Chloe Pierce (D) flipped AD-107 and Carrie Woerner (D) held AD-113.", src: "https://www.cityandstateny.com/politics/2026/11/where-do-all-key-new-york-state-legislative-races-stand/417054/" },
    { d: "2026-11-04", cat: "gov", r: ["cny"], h: "CNY Assembly shifts: Gentile flips Utica seat, Lemondes trails", s: "Michael Gentile (R) won the open AD-119 seat. In AD-126, Ian Phillips (D) leads Assemblyman John Lemondes (R) by 223 votes with absentees outstanding. Maurice \"Mo\" Brown (D) won AD-129, succeeding Bill Magnarelli.", src: "https://www.cityandstateny.com/politics/2026/11/where-do-all-key-new-york-state-legislative-races-stand/417054/" },
    { d: "2026-11-04", cat: "gov", r: ["cny"], h: "Democrats win a supermajority on the Onondaga County Legislature", s: "County Executive Ryan McMahon (R) now faces a Democratic supermajority on the legislature.", src: "https://cnycentral.com/news/2026-election/onondaga-county-legislature-now-with-super-majority-of-democrats" },
    { d: "2026-11-04", cat: "gov", r: ["buf"], h: "WNY: incumbents hold in Congress; Erie County Clerk race tight", s: "Langworthy, Tenney and Kennedy were re-elected. Steven Meyer (D) led Erie County Clerk Michael Kearns (R) 51.6–48.4; AD-143 (Cheektowaga) is within about 300 votes. Republicans widened Niagara County Legislature control to 12–3.", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { d: "2026-11-04", cat: "gov", r: ["roc"], h: "Cooney claims a fourth Senate term", s: "Sen. Jeremy Cooney (D, SD-56) outlined Rochester priorities after re-election; Samra Brouk (D) and Pam Helming (R) also held their seats.", src: "https://www.fingerlakes1.com/2026/11/04/cooney-claims-fourth-senate-term-outlines-rochester-priorities/" },
    // business
    { d: "2026-11-10", cat: "biz", r: ["roc"], h: "New partnership targets Rochester's $10B food industry", s: "Greater Rochester groups launched an effort to grow the region's food and beverage sector.", src: "https://rbj.net/2026/11/10/greater-rochester-partnership-grow-10-billion-food-industry/" },
    { d: "2026-11-04", cat: "biz", r: ["roc"], h: "Kodak's Rochester operations help fuel Q3 growth", s: "Eastman Kodak credited its Rochester-based operations for third-quarter growth.", src: "https://rbj.net/2026/11/04/kodak-rochester-operations-drive-growth-q3/" },
    { d: "2026-11-04", cat: "biz", r: ["roc"], h: "Commercial construction lending stays strong despite costs", s: "Rochester lenders report steady commercial construction lending even as costs rise.", src: "https://rbj.net/2026/11/04/commercial-construction-lending-strong-rochester-rising-costs/" },
    { d: "2026-10-25", cat: "biz", r: ["buf"], h: "Niagara Power Transformer adds $71M Buffalo expansion", s: "A 96,000 sq ft addition will lift transformer capacity 50% and add about 73 jobs in Erie County.", src: "https://www.areadevelopment.com/newsItems/10-25-2026/niagara-power-transformer-buffalo-new-york.shtml" },
    { d: "2026-10-20", cat: "biz", r: ["roc"], h: "Phoenix Tailings picks Eastman Business Park for $375M rare-earth plant", s: "A 500,000 sq ft separation facility: 90+ jobs at start, 200+ eventually. Up to $3M in Excelsior credits, a conditional $500M federal loan and a $66M DOE grant. Operations start 2027, full production 2028.", src: "https://www.governor.ny.gov/news/governor-hochul-announces-phoenix-tailings-establish-375-million-commercial-scale-rare-earth" },
    { d: "2026-10-16", cat: "biz", r: ["buf"], h: "M&T Bank beats Q3 estimates on loan growth", s: "Adjusted EPS $5.08 vs. $4.93 expected; net income $775M; average loans up $2.6B to $143.3B; $323M of buybacks.", src: "https://finviz.com/news/403487/mt-bank-shares-rise-153-as-third-quarter-earnings-beat-estimates-on-loan-growth" },
    { d: "2026-10-14", cat: "biz", r: ["alb"], h: "GlobalFoundries to build two more Malta fabs with $21B from Japan", s: "Two 300mm fabs under a U.S.–Japan investment deal: 27,000 construction and planning jobs and 1,000+ manufacturing jobs. First fab breaks ground in 2026 and opens in 2029.", src: "https://spectrumlocalnews.com/nys/central-ny/news/2026/10/14/japan-taps-globalfoundries-to-build-2-chip-fabs-in-malta-in--21-billion-project-" },
    { d: "2026-09-11", cat: "biz", r: ["buf"], h: "Copart to buy ACV Auctions for $1.9B", s: "All-cash, $10.50 per share (about a 45% premium) for Buffalo's best-known startup; expected to close by year-end 2026.", src: "https://www.irishtimes.com/business/2026/09/11/online-auto-auctioneer-copart-to-buy-acv-auctions-in-19-billion-deal/" },
    // culture
    { d: "2026-11-11", cat: "culture", k: "lead", r: ["roc"], h: "Geva's artistic director leaves; Mark Cuddy returns as interim", s: "Elizabeth Williamson departs in January for the American Conservatory Theater in San Francisco. Artistic director emeritus Mark Cuddy, who led Geva from 1995 to 2022, steps in alongside Executive Director James Haskins while a search runs.", src: "https://rochesterbeacon.com/2026/11/11/cuddy-to-return-as-geva-interim-artistic-director" },
    { d: "2026-11-09", cat: "culture", r: ["buf"], h: "Shea's $34.5M expansion hits a milestone", s: "President and CEO Brian Higgins laid the final block of the new elevator and stair tower. The four-story, 25,000 sq ft addition on Pearl Street is due at the end of 2027, in the theater's centennial era.", src: "https://www.buffalorising.com/2026/11/sheas-expansion-hits-milestone/" },
    { d: "2026-11-05", cat: "culture", k: "lead", r: ["alb"], h: "Proctors CEO Philip Morris to retire; Jean Leonard named successor", s: "Morris, CEO since 2002, retires March 29, 2027. President Jean Leonard takes over the Collaborative, which runs Proctors, Capital Rep, Universal Preservation Hall and the American Theatre in Troy, now under construction.", src: "https://berkshireonstage.blog/2026/11/05/philip-morris-to-retire-as-ceo-of-proctors-collaborative-jean-leonard-to-become-president-and-ceo/" },
    { d: "2026-09-23", cat: "culture", k: "lead", r: ["roc"], h: "RPO names a new president and extends Andreas Delfs", s: "Tonya McBride-Robles is the Rochester Philharmonic's new president; Music Director Andreas Delfs received a three-year extension.", src: "https://www.whec.com/top-news/rpo-announces-2026-27-season-new-president-and-contract-extension-for-music-director/" },
    // faith
    { d: "2026-11-03", cat: "faith", k: "lead", r: ["buf"], h: "Episcopal Diocese of WNY opens nominations for its 12th bishop", s: "The diocesan profile \"Called Together\" was released; an electing convention is planned for May 1, 2027, with consecration targeted for September 2027.", src: "https://episcopalwny.org/bishop-search/" },
  ],

  // ---------------- MONEY IN MOTION ----------------
  // t: ma = M&A, cap = capital & expansion, phil = philanthropy, cre = real estate. amt in $ millions (null = undisclosed).
  deals: [
    {"d": "2026-11-24", "t": "cap", "r": ["buf"], "amt": null, "who": {"l": "Donors", "t": "The Scott Bieler Family Foundation made what Roswell Park calls a significant gift to the Roswell Park Alliance Foundation (amount not disclosed); the center is named for Scott and Kathy Bieler. Reports do not name who owns or sold the former grocery property.", "src": "https://www.roswellpark.org/newsroom/202611-roswell-park-unveils-plans-expanded-footprint-roswell-park-scott-bieler-orchard"}, "h": "Roswell Park plans the Scott Bieler Orchard Park Center in the former Orchard Fresh", "p": "Roswell Park Comprehensive Cancer Center · 4050 N. Buffalo Rd., Orchard Park; Benderson Development (developer)", "s": "The former grocery becomes a Southtowns cancer center, expected to open around mid-2028. Cost and size were not disclosed.", "src": "https://www.roswellpark.org/newsroom/202611-roswell-park-unveils-plans-expanded-footprint-roswell-park-scott-bieler-orchard"},
    {"d": "2026-11-23", "t": "cap", "r": ["buf"], "amt": 12.4, "who": {"l": "Funding", "t": "City of Buffalo (lease and buildout). Reports do not name the landlord or lease terms.", "src": "https://www.yahoo.com/news/us/articles/buffalo-common-council-approves-12-044138126.html"}, "h": "Buffalo DPW to leave Broadway Barns for a leased Ship Canal Parkway building", "p": "City of Buffalo DPW · Ship Canal Pkwy. (off Route 5)", "s": "The Common Council approved a lease on a nearly 300,000 sq ft building for streets, sanitation and fleet operations; the city puts the initial buildout at $12.4M versus about $100M for a comparable new warehouse.", "src": "https://www.yahoo.com/news/us/articles/buffalo-common-council-approves-12-044138126.html"},
    {"d": "2026-11-20", "t": "cap", "r": ["alb"], "amt": 194.8, "who": {"l": "Funding", "t": "State capital appropriations administered by NYSERDA (Port Infrastructure RFP round one): $100M to the Port of Coeymans and $94.8M to the Port of Albany, which is developing with Waterson Terminal Services and Haugland Group. No seller.", "src": "https://www.governor.ny.gov/news/governor-hochul-announces-228-million-awarded-five-projects-bolster-infrastructure-new-yorks"}, "h": "$194.8M in state awards for the Coeymans and Albany ports", "p": "Port of Coeymans · Coeymans; Port of Albany · Beacon Island, Glenmont", "s": "Coeymans gets a heavy-lift wharf and fabrication site; Albany turns Beacon Island into the Empire Terminal, a heavy-load marine terminal. Part of a $228M statewide package.", "src": "https://www.governor.ny.gov/news/governor-hochul-announces-228-million-awarded-five-projects-bolster-infrastructure-new-yorks"},
    {"d": "2026-11-19", "t": "cap", "r": ["buf"], "amt": 115, "who": {"l": "Funding", "t": "Public funds: more than $53M from the state (ESD $48M, NYPA $5M, NY PLATES $400K), federal money Sens. Schumer and Gillibrand each cite as $5.5M, and $3M from Erie County. The release names no private donors.", "src": "https://www.governor.ny.gov/news/governor-hochul-announces-warehouse-opening-ahead-holidays-feedmore-wnys-new-115-million"}, "h": "FeedMore WNY opens the warehouse at its $115M Hamburg headquarters", "p": "FeedMore WNY · 4832 Camp Rd., Hamburg", "s": "The 200,000 sq ft center began operating Nov. 19; its commissary can make 20,000 meals a day, double current output. FeedMore's Buffalo sites on James E. Casey Dr. and Holt St. will be sold.", "src": "https://www.governor.ny.gov/news/governor-hochul-announces-warehouse-opening-ahead-holidays-feedmore-wnys-new-115-million"},
    {"d": "2026-11-19", "t": "cap", "r": ["buf"], "amt": 74.5, "who": {"l": "Funding", "t": "Empire AI Consortium Inc. (developer), funded in part through Empire State Development; Gilbane Building Company is the builder. No seller or private donor named.", "src": "https://www.buffalorising.com/2026/11/gilbane-invites-local-contractors-to-empire-ai-opportunities-awareness-session/"}, "h": "Ground broken for Empire AI's permanent home at UB", "p": "Empire AI / University at Buffalo · Service Center Rd., North Campus, Amherst", "s": "A 46,000 sq ft supercomputing center to house Empire AI Gamma (up to 15 MW of computing), expected running in late summer 2028. Estimated construction budget $74.5M; Gilbane is holding a local contractor session Dec. 2 at the Merriweather Library.", "src": "https://www.buffalo.edu/news/releases/2026/11/empire-ai-groundbreaking.html", "src2": "https://www.buffalorising.com/2026/11/gilbane-invites-local-contractors-to-empire-ai-opportunities-awareness-session/"},
    {"d": "2026-11-18", "t": "cap", "r": ["buf"], "amt": 1500, "who": {"l": "Funding", "t": "Federal: a U.S. Immigration and Customs Enforcement construction contract awarded to Rapid Deployment Inc., per Rep. Tim Kennedy's office (not independently checked against SAM.gov). No seller.", "src": "https://kennedy.house.gov/news/documentsingle.aspx?DocumentID=2503"}, "h": "ICE awards a $1.5B construction contract for the Batavia detention center", "p": "Buffalo Federal Detention Facility / Service Processing Center · Batavia, Genesee County", "s": "Rep. Kennedy (D) pressed DHS leadership at a Nov. 18 hearing to justify the contract, citing ICE data that about 70% of detainees there have no criminal record.", "src": "https://kennedy.house.gov/news/documentsingle.aspx?DocumentID=2503"},
    {"d": "2026-11-18", "t": "cap", "r": ["buf"], "amt": null, "who": {"l": "Funding", "t": "Public and nonprofit: $12M initial state commitment plus a requested $7.5M more; SUNY's total commitment is $24M; the Jamestown-area YMCA commits $20M; the county's share as sponsor would be $6M. No private donors named.", "src": "https://wjtn.com/news-and-closings/local-news-headlines/963740"}, "h": "Chautauqua County seeks $7.5M more for the JCC/YMCA wellness complex", "p": "Jamestown Community College & Jamestown-area YMCA · Jamestown", "s": "The Legislature voted 15-1 to ask the state for more money, timed to SUNY's 2027-28 capital request; no single project total reported.", "src": "https://wjtn.com/news-and-closings/local-news-headlines/963740"},
    {"d": "2026-11-02", "t": "cre", "r": ["roc"], "amt": 22.66, "who": {"l": "Sellers", "t": "Quicklee's affiliates: Pemm LLC sold the Henrietta store; another Quicklee's entity sold Webster. Quicklee's is a family-owned chain founded in 1995 in Avon; the report does not name the individual owners.", "src": "https://rbj.net/2026/11/02/mirabito-expands-rochester-quicklees-purchase/"}, "h": "Mirabito pays $22.66M for two Rochester-area Quicklee's", "p": "Mirabito Holdings (Binghamton) · 375 Kenneth Rd., Henrietta and 873 Holt Rd., Webster", "s": "Deeds show $11.10M for Henrietta and $11.57M for Webster. Mirabito has bought 14 former Quicklee's locations since May; Quicklee's still runs 14.", "src": "https://rbj.net/2026/11/02/mirabito-expands-rochester-quicklees-purchase/"},
    {"d": "2026-11-20", "t": "cap", "r": ["cny"], "amt": 156.1, "who": {"l": "Funding", "t": "Developers Pennrose, Human Technologies and Soldier On; the Oneida County IDA gave preliminary approval to a 33-year PILOT worth about $19.2M–$19.7M. No seller named.", "src": "https://www.romesentinel.com/news/oneida-county-ida-advances-tax-breaks-for-rome-housing-hotel-projects/article_fd1ff90e-8180-4531-a174-b05af58a4c3b.html"}, "h": "$156.1M Copper Village affordable housing advances in Rome", "p": "Pennrose / Human Technologies / Soldier On · Waterfront Village, Rome", "s": "250 affordable apartments in nine buildings; more public review before the aid is final.", "src": "https://www.romesentinel.com/news/oneida-county-ida-advances-tax-breaks-for-rome-housing-hotel-projects/article_fd1ff90e-8180-4531-a174-b05af58a4c3b.html"},
    {"d": "2026-11-20", "t": "cap", "r": ["alb"], "amt": null, "who": {"l": "Funding", "t": "More than $8M in public support and about $1M in private investment; the report doesn't name the public funders. The co-op has 1,600+ member-owners.", "src": "https://www.wamc.org/news/2026-11-20/schenectady-community-grocery-store-coop-downtown"}, "h": "Electric City Community Grocery breaks ground in Schenectady", "p": "Electric City Community Grocery (co-op) · Wedgeway Building, State St., Schenectady", "s": "After 13 years of organizing; opening planned spring 2027 with 30-45 full-time-equivalent jobs.", "src": "https://www.wamc.org/news/2026-11-20/schenectady-community-grocery-store-coop-downtown"},
    {"d": "2026-11-19", "t": "cre", "r": ["cny"], "amt": null, "who": {"l": "Seller", "t": "Reports do not name who sold the loan or the price. The original $430M CMBS was sold to investors in 2014, Lord, Abbett & Co. among them.", "src": "https://propmodo.com/namdar-realty-takes-control-of-new-yorks-largest-mall-debt-after-pyramids-failed-bid/"}, "bg": [{"n": "Namdar Realty Group (buyer side)", "t": "Retail real estate investor with 384 properties in 37 states (85M+ sq ft); bond filings list it as Destiny USA's lender of record.", "src": "https://propmodo.com/namdar-realty-takes-control-of-new-yorks-largest-mall-debt-after-pyramids-failed-bid/"}], "h": "Namdar takes control of Destiny USA's $430M mall debt", "p": "Namdar Realty Group · Destiny USA, Syracuse", "s": "Owner Pyramid's bid to buy the loan for under 20 cents on the dollar never closed; Namdar could restructure or take over the 2.4M sq ft mall.", "src": "https://propmodo.com/namdar-realty-takes-control-of-new-yorks-largest-mall-debt-after-pyramids-failed-bid/"},
    {"d": "2026-11-19", "t": "cap", "r": ["cny"], "amt": 19, "who": {"l": "Funding", "t": "The state provides about 90% of the roughly $19M cost; Nascentia Health runs the project. No seller.", "src": "https://www.wktv.com/news/focus-economy/nascentia-health-building-a-neighborhood-in-rome/article_1453257d-c79c-4275-9982-932dae7b8497.html"}, "h": "Nascentia builds $19M Beeches Commons senior housing in Rome", "p": "Nascentia Health · former Inn at the Beeches, Rome", "s": "48 moderate-income units for residents 60+ (24 renovated, 24 new), due October 2027; 62 more planned off Potter Road.", "src": "https://www.wktv.com/news/focus-economy/nascentia-health-building-a-neighborhood-in-rome/article_1453257d-c79c-4275-9982-932dae7b8497.html"},
    {"d": "2026-11-18", "t": "ma", "r": ["cny"], "amt": null, "who": {"l": "Sellers", "t": "Reports do not name Ioxus's owners or who sold the company; price not disclosed.", "src": "https://www.thedailystar.com/news/local_news/ge-vernova-acquires-oneonta-based-company/image_d532c3de-caf4-4347-9580-d40a2c12df65.html"}, "h": "GE Vernova acquires Oneonta ultracapacitor maker Ioxus", "p": "GE Vernova (buyer, public company) · Ioxus, Oneonta", "s": "Closed in late September, reported Nov. 18; GE Vernova says it will speed growth in its Electrification segment.", "src": "https://www.thedailystar.com/news/local_news/ge-vernova-acquires-oneonta-based-company/image_d532c3de-caf4-4347-9580-d40a2c12df65.html"},
    {"d": "2026-11-19", "t": "phil", "r": ["alb"], "amt": 2.3, "who": {"l": "Donors", "t": "Named early supporters: Diana Newell; the Harriet M. West Endowment; Stewart's Shops and Susan Dake ($100,000 pledge); Adirondack Trust Company ($100,000 gift).", "src": "https://saratogatodaynewspaper.com/saratoga-center-for-the-family-launches-capital-campaign/"}, "h": "Saratoga Center for the Family launches a $2.3M campaign", "p": "Saratoga Center for the Family · Ballston Ave., Saratoga Springs", "s": "\"Centered on Hope\" renovates the building and adds a 3,000 sq ft structure for the Harriet M. West Child Advocacy Center; demand is up 60% in a decade.", "src": "https://saratogatodaynewspaper.com/saratoga-center-for-the-family-launches-capital-campaign/"},
    {"d": "2026-11-03", "t": "cap", "r": ["roc"], "amt": null, "who": {"l": "Funding", "t": "ESL Federal Credit Union (President and CEO Tom Rogers) funds the renovation of a building it has owned for nearly 20 years; no cost disclosed. There is no seller.", "src": "https://www.esl.org/about-us/esl-in-the-news/esl-announces-planned-opening-of-finger-lakes-corporate-office"}, "h": "ESL plans a 150-employee Finger Lakes corporate office in Farmington", "p": "ESL Federal Credit Union · 1100 Corporate Dr., Farmington, Ontario County", "s": "Renovating 70,000 sq ft for more than 150 employees, opening spring 2027; HQ stays at 225 Chestnut St., Rochester. ESL ties the move to its January 2026 purchase of Generations Bank.", "src": "https://www.esl.org/about-us/esl-in-the-news/esl-announces-planned-opening-of-finger-lakes-corporate-office"},
    {"d": "2026-10-30", "t": "cap", "r": ["cny"], "amt": 160, "who": {"l": "Funding", "t": "NYS Homes and Community Renewal, from an $872M round of housing bonds and subsidies; the release lists $160M for the project without splitting it. Developers BFC Partners and SAA|EVI; no seller.", "src": "https://www.governor.ny.gov/news/governor-hochul-announces-investments-create-or-preserve-more-2200-affordable-homes-statewide"}, "h": "$160M in state housing funds for Parkside Commons Phase I, Syracuse", "p": "BFC Partners and SAA|EVI · Parkside Commons, Syracuse", "s": "Rehabilitates 200 apartments and builds 194, for 394 units. Announced Oct. 30 (missed earlier).", "src": "https://www.governor.ny.gov/news/governor-hochul-announces-investments-create-or-preserve-more-2200-affordable-homes-statewide"},
    {"d": "2026-10-30", "t": "cap", "r": ["alb"], "amt": 98.3, "who": {"l": "Funding", "t": "NYS Homes and Community Renewal, from the same $872M round; the release lists $98.3M for the project. Developer Liberty Affordable Housing; no seller.", "src": "https://www.governor.ny.gov/news/governor-hochul-announces-investments-create-or-preserve-more-2200-affordable-homes-statewide"}, "h": "$98.3M in state housing funds for Liberty at Saratoga", "p": "Liberty Affordable Housing · Saratoga Springs", "s": "Two connected buildings with 216 apartments, including 10 supportive units for youth aging out of foster care. The same round lists $69.1M for Maria Regina Gardens in Syracuse (155 senior units; Home Leasing and Pennrose) and $9.4M for CDS Meadowside in Fairport (69 senior units).", "src": "https://www.governor.ny.gov/news/governor-hochul-announces-investments-create-or-preserve-more-2200-affordable-homes-statewide"},
    {"d": "2026-11-13", "t": "cap", "r": ["roc", "buf"], "amt": 59.95, "who": {"l": "Funding", "t": "State POWER UP grants from Empire State Development, a $300M program. RED Rochester (the park's utility) and the Buffalo and Erie County Industrial Land Development Corp. are the recipients; there is no seller.", "src": "https://www.einpresswire.com/article/956589011/governor-hochul-announces-more-than-62-million-in-power-up-awards-to-grow-new-york-s-power-ready-shovel-ready-sites"}, "h": "$59.95M POWER UP award readies Eastman Business Park sites", "p": "RED Rochester · Eastman Business Park South and East, Rochester/Greece (also $2.17M for Renaissance Commerce Park, Lackawanna)", "s": "Round two of POWER UP: $59.95M toward a $93.55M project serving about 116 acres at EBP-South and 85 acres at EBP-East, plus $2.17M for 128 acres at Lackawanna's Renaissance Commerce Park.", "src": "https://www.einpresswire.com/article/956589011/governor-hochul-announces-more-than-62-million-in-power-up-awards-to-grow-new-york-s-power-ready-shovel-ready-sites"},
    {"d": "2026-10-29", "t": "cap", "r": ["buf"], "amt": 319, "who": {"l": "Funding", "t": "Edwards Vacuum, part of the Atlas Copco Group (a public company), funds the plant; up to $21M in state Excelsior and investment tax credits plus $1M for workforce training. There is no seller.", "src": "https://esd.ny.gov/esd-media-center/press-releases/governor-hochul-announces-completion-construction-edwards-vacuums"}, "h": "Edwards Vacuum finishes its $319M dry-pump plant at STAMP", "p": "Edwards Vacuum (Atlas Copco) · WNY Science & Technology Advanced Manufacturing Park, Alabama, Genesee County", "s": "A 240,000 sq ft semiconductor supply-chain campus able to make 10,000 dry pumps a year; up to 600 jobs. NYPA supplies 7 MW of low-cost power.", "src": "https://esd.ny.gov/esd-media-center/press-releases/governor-hochul-announces-completion-construction-edwards-vacuums"},
    {"d": "2026-11-16", "t": "cap", "r": ["cny"], "amt": 1, "who": {"l": "Funding", "t": "State and federal funds plus opioid settlement money, per the report; a partnership of the City of Syracuse, Onondaga County, Upstate Medical University and the Rescue Mission. No private donors named.", "src": "https://www.wrvo.org/2026-11-17/syracuse-rescue-mission-to-renovate-former-shelter-into-hospitality-center-for-people-experiencing-homelessness"}, "h": "$1M 24/7 hospitality center planned at the Syracuse Rescue Mission", "p": "Syracuse Rescue Mission (CEO Dan Sieburg) · former shelter, Gifford St., Syracuse", "s": "Renovates a shelter unused for about a decade; Upstate will run an on-site clinic. Opening planned June 2027.", "src": "https://www.wrvo.org/2026-11-17/syracuse-rescue-mission-to-renovate-former-shelter-into-hospitality-center-for-people-experiencing-homelessness"},
    {"d": "2026-11-12", "t": "cap", "r": ["roc"], "amt": 62, "who": {"l": "Funding", "t": "TE Connectivity (NYSE: TEL), a public company, funds the project; up to $22M in performance-based state Excelsior tax credits. There is no seller.", "src": "https://www.fingerlakes1.com/2026/11/12/te-connectivity-plans-henrietta-facility-with-more-than-860-jobs/"}, "h": "TE Connectivity plans $62M optical plant in Henrietta, 860+ jobs", "p": "TE Connectivity · former Sam's Club, 1600 Marketplace Dr., Henrietta", "s": "Converts the empty 135,000 sq ft building into a plant making fiber array units and other optical connectivity products. More than 860 jobs; opens spring 2027, ramping through 2031.", "src": "https://rochesterbeacon.com/2026/11/12/global-tech-firm-to-locate-62-million-facility-in-henrietta/"},
    {"d": "2026-11-12", "t": "cre", "r": ["cny"], "amt": 400, "who": {"l": "Seller", "t": "Onondaga County, which took the mall in a tax foreclosure (and the Macy's and Sears buildings by eminent domain). Continuum would pay $16.1M in stages through OCIDA; there are no private sellers.", "src": "https://centralcurrent.org/shoppingtown-mall-gets-a-new-redevelopment-plan/"}, "bg": [{"n": "Mark Falcone (buyer side)", "t": "Founder and CEO of Continuum Partners, a Denver developer whose work includes Denver's downtown transportation hub.", "src": "https://centralcurrent.org/shoppingtown-mall-gets-a-new-redevelopment-plan/"}], "h": "Continuum Partners picked for $400M ShoppingTown redevelopment", "p": "Continuum Partners, Denver, with Sposato, Hayner Hoyt and Dalpos (developer) · former ShoppingTown Mall, DeWitt, 65 acres", "s": "Phased over 6 to 10 years: several hundred homes, retail, a possible grocery, green space, an employment campus and an Empire State Trail link. Continuum will seek county infrastructure financing and a PILOT.", "src": "https://centralcurrent.org/shoppingtown-mall-gets-a-new-redevelopment-plan/"},
    {"d": "2026-11-06", "t": "cap", "r": ["alb"], "amt": 288, "who": {"l": "Funding", "t": "MetLife, a public company, funds the upgrade; the Rensselaer County IDA approved about $22M in tax breaks. There is no seller."}, "h": "MetLife's $288M North Greenbush data center upgrade wins $22M in IDA breaks", "p": "MetLife · 500 Jordan Rd., Rensselaer Technology Park", "s": "Upgrades a 200,000 sq ft data center. No new jobs: the site has 28 full-time and 2 part-time workers, which hearing speakers criticized.", "src": "https://www.datacenterdynamics.com/en/news/rensselaer-county-approves-22m-tax-breaks-for-metlife-new-york-data-center/"},
    {"d": "2026-11-04", "t": "ma", "r": ["cny"], "amt": null, "who": {"l": "Sellers", "t": "Rockbridge's owners; the release names CEO Patrick Rohe and Managing Partner David Carroll as principals but not the ownership split. Terms not disclosed.", "src": "https://www.prnewswire.com/news-releases/creative-planning-acquires-rockbridge-investment-management-expanding-financial-planning-and-wealth-management-for-syracuse-area-families-302929311.html"}, "bg": [{"n": "Patrick Rohe and David Carroll", "t": "CEO and Managing Partner of Rockbridge Investment Management, a Syracuse fee-only fiduciary wealth firm founded in 1991 with 23 employees.", "src": "https://www.prnewswire.com/news-releases/creative-planning-acquires-rockbridge-investment-management-expanding-financial-planning-and-wealth-management-for-syracuse-area-families-302929311.html"}], "h": "Creative Planning buys Syracuse wealth firm Rockbridge ($2.2B AUM)", "p": "Creative Planning, Overland Park, KS (buyer) · Rockbridge Investment Management, Syracuse (target)", "s": "Wealth roll-up: about $2.2B under management; closed Nov. 2. Alaris Acquisitions advised Rockbridge.", "src": "https://www.prnewswire.com/news-releases/creative-planning-acquires-rockbridge-investment-management-expanding-financial-planning-and-wealth-management-for-syracuse-area-families-302929311.html"},
    {"d": "2026-11-13", "t": "ma", "r": ["alb", "cny"], "amt": null, "who": {"l": "Seller", "t": "Bill Coakley, third-generation owner, who sold to the employees and stays on as a consultant. Price not disclosed.", "src": "https://www.dailygazette.com/ade/coakleys-hardware-becomes-employee-owned/article_8509c3aa-1768-48f1-9eda-34a98a2c89c8.html"}, "bg": [{"n": "Bill Coakley", "t": "Third generation to run Coakley Home & Hardware (Saranac Lake and Canton). He helped finance the sale alongside lenders including the Cooperative Fund of the Northeast.", "src": "https://www.dailygazette.com/ade/coakleys-hardware-becomes-employee-owned/article_8509c3aa-1768-48f1-9eda-34a98a2c89c8.html"}], "h": "Coakley Home & Hardware becomes worker-owned", "p": "Employee cooperative (buyer) · Coakley Home & Hardware, Saranac Lake and Canton (target)", "s": "Family exit to a worker co-op, effective Oct. 30: more than 30 of about 50 employees became owners, one share and one vote each.", "src": "https://www.dailygazette.com/ade/coakleys-hardware-becomes-employee-owned/article_8509c3aa-1768-48f1-9eda-34a98a2c89c8.html"},
    {"d": "2026-11-12", "t": "cre", "r": ["alb"], "amt": 9.3, "listing": true, "who": {"l": "Seller", "t": "Not named in the report. The 121-acre estate belonged to the late philanthropist Marylou Whitney; the current owner isn't named."}, "h": "Marylou Whitney's Cady Hill estate listed at $9.3M; 39-lot plan proposed", "p": "DBT Ventures LLC, Daniel McGreevy (applicant) · Cady Hill estate, Saratoga Springs", "s": "First listed at $16M in 2024. The plan conserves about 70% of the land; the mansion would sit on 26.7 acres and could become an inn or private club. The planning board took no action Nov. 5 and plans to seek landmark status.", "src": "https://saratogatodaynewspaper.com/marylou-whitney-estate/"},
    {"d": "2026-11-11", "t": "cap", "r": ["cny"], "amt": 18, "who": {"l": "Funding", "t": "Funding sources not detailed in the report. DePaul, a nonprofit housing developer, is the owner; there is no private seller named."}, "h": "DePaul moves ahead on $18M Columbia Square Apartments in West Utica", "p": "DePaul · Whitesboro St., Utica", "s": "Affordable housing for low-income seniors with disabilities, with on-site services. Closing on the property was expected that week, then demolition.", "src": "https://www.wktv.com/community/west-utica-housing-development-moving-forward/article_d7de6cee-8454-46f6-b700-5e0971237f0e.html"},
    {"d": "2026-11-12", "t": "cap", "r": ["alb"], "amt": 12, "who": {"l": "Funding", "t": "Community donors, businesses and foundations (not named individually), plus $4.5M in state funds designated by Speaker Heastie for the aquatics portion.", "src": "https://www.perugazette.com/2026/11/14/plattsburgh-ymca-ceremonially-breaks-ground-at-new-state-of-the-art-community-center/"}, "h": "Plattsburgh YMCA breaks ground on new community center", "p": "Plattsburgh YMCA · former CVPH Wellness Center, New York Rd.", "s": "More than $12M raised (total cost not stated) to convert the 36,500 sq ft building; construction starts January 2027.", "src": "https://www.perugazette.com/2026/11/14/plattsburgh-ymca-ceremonially-breaks-ground-at-new-state-of-the-art-community-center/"},
    {"d": "2026-11-09", "t": "cre", "r": ["buf"], "amt": 4.1, "who": {"l": "Sellers", "t": "Burt Voelker LLC, Charlie the Magnificent LLC and Labrador Building Systems Inc.; the people behind the LLCs are not named in the report.", "src": "https://www.buffalorising.com/2026/11/done-deal-voelkers-site-acquired-for-mixed-use-project/"}, "h": "Voelkers Lanes site sells for $4.1M for a 230-unit Elmwood project", "p": "SAA Canopy Group (buyer) · Voelkers Lanes site, Amherst St. and Elmwood Ave., Buffalo", "s": "Closed Nov. 9. A five-story building with 230 units, including affordable apartments, and 11,300 sq ft of retail; construction expected next year.", "src": "https://www.buffalorising.com/2026/11/done-deal-voelkers-site-acquired-for-mixed-use-project/"},
    {"d": "2026-11-10", "t": "phil", "r": ["buf"], "amt": 1, "who": {"l": "Donor", "t": "Foundation 214, a Williamsville veterans nonprofit (CEO Chris Alfiero).", "src": "https://www.btpm.org/local/2026-11-10/buffalo-state-unveils-future-resource-center-for-veterans-seeking-education"}, "bg": [{"n": "Chris Alfiero", "t": "CEO of Foundation 214, which focuses on veterans' quality of life, education and employment.", "src": "https://www.btpm.org/local/2026-11-10/buffalo-state-unveils-future-resource-center-for-veterans-seeking-education"}], "h": "$1M gift funds a Buffalo State Veterans Center", "p": "Foundation 214 · Buffalo State University", "s": "The center will occupy the former Newman Center at 1219 Elmwood Ave., bought from the Diocese of Buffalo for just under $650,000; it opens next fall.", "src": "https://www.btpm.org/local/2026-11-10/buffalo-state-unveils-future-resource-center-for-veterans-seeking-education"},
    {"d": "2026-10-16", "t": "ma", "r": ["buf"], "amt": 1900, "who": {"l": "Sellers", "t": "ACV's public shareholders, at $10.50 a share, including CEO George Chamoun and the management team staying on. The largest individual holders are not named in deal reports."}, "h": "Copart closes $1.9B purchase of ACV Auctions", "p": "Copart (buyer) · ACV Auctions, Buffalo (target)", "s": "All-cash, $10.50/share. ACV stays an independent subsidiary under current leadership; pay protections run 12 months, with no headquarters or headcount commitment in the filings.", "src": "https://buffalochronicle.com/2026/10/19/copart-acv-acquisition-buffalo-jobs-filings/"},
    {"d": "2026-10-01", "t": "ma", "r": ["buf"], "amt": 2620, "who": {"l": "Seller", "t": "CenterPoint Energy, a public company in Houston. It's a corporate divestiture, with no individual sellers."}, "h": "National Fuel buys CenterPoint's Ohio gas utility", "p": "National Fuel Gas, Williamsville (buyer) · CenterPoint Energy Ohio (seller)", "s": "$2.62B, about 1.6x rate base; set to close Oct 1, 2026 with all approvals received. Roughly doubles National Fuel's utility rate base.", "src": "https://www.sec.gov/Archives/edgar/data/0000070145/000119312526324137/d42172dex99.htm"},
    {"d": "2026-10-12", "t": "ma", "r": ["roc"], "amt": null, "who": {"l": "Sellers", "t": "ApHinity's owners, Christopher Bellizzi, Stephen Mosher and Joshua Curt.", "src": "https://pulse2.com/rochester-midland-corporation-acquires-aphinity-technologies-to-expand-water-and-air-quality-capabilities/"}, "h": "Rochester Midland acquires ApHinity Technologies", "p": "Rochester Midland Corp. (buyer) · ApHinity Technologies, CA (target)", "s": "A Rochester family-owned company buys a water-optimization and air-emissions treatment firm. Terms not disclosed.", "src": "https://www.thedailybuyout.com/deals/rochester-midland-acquires-environmental-firm-aphinity-technologies-20261012-2qy4"},
    {"d": "2026-09-16", "t": "ma", "r": ["cny"], "amt": null, "who": {"l": "Sellers", "t": "Syracuse Thermal's owners are not named. Jack Koenig is president, and staff join the buyer's employee stock ownership plan (ESOP)."}, "h": "Cummins-Wagner acquires Syracuse Thermal Products", "p": "Cummins-Wagner, MD (buyer) · Syracuse Thermal Products (target)", "s": "An out-of-state distributor buys a CNY hydronic heating and plumbing rep firm to enter the market.", "src": "https://www.cummins-wagner.com/cummins-wagner-acquires-syracuse-thermal-products/"},
    {"d": "2026-09-04", "t": "ma", "r": ["roc"], "amt": null, "who": {"l": "Sellers", "t": "Kenneth Burke and Jennifer Vogler, who bought the firm from its founders in 2020.", "src": "https://www.wealthmanagement.com/ria-news/allworth-acquires-in-rochester-and-indianapolis-pushing-to-over-40b-in-aum"}, "h": "Allworth Financial acquires High Falls Advisors", bg: [{"n": "Kenneth Burke and Jennifer Vogler", "t": "President & CEO and Executive Vice President of High Falls Advisors, a Rochester wealth manager with about $665M in assets and 21 professionals; they bought it from its founders in 2020. Terms weren't disclosed.", "src": "https://pulse2.com/allworth-financial-acquires-high-falls-advisors-and-holistic-financial-partners-adding-947-million-in-aum/"}], "p": "Allworth Financial (buyer) · High Falls Advisors, Rochester (target)", "s": "A national wealth consolidator adds a Rochester wealth and tax advisory firm with about $665M in assets under management.", "src": "https://rbj.net/2026/09/04/allworth-financial-acquires-rochester-wealth-management-firm/"},
    {"d": "2026-06-04", "t": "ma", "r": ["buf", "cny"], "amt": null, "who": {"l": "Sellers", "t": "John Wilde, part-owner. His father Richard Wilde founded the company in 1969 with Wyman Caruthers.", "src": "https://www.thepackagingportal.com/industry-news/jamestown-container-companies-acquires-syracuse-corrugated-box-corp/"}, "h": "Jamestown Container buys Syracuse Corrugated Box", bg: [{"n": "John Wilde", "t": "Former part-owner and son of co-founder Richard Wilde; Syracuse Corrugated Box was founded in 1969 by Richard Wilde and Wyman Caruthers. Buyer's leadership: Bruce Janowsky (President & CEO) and Joseph R. Palmeri.", "src": "https://www.post-journal.com/news/top-stories/2026/06/jamestown-container-acquires-syracuse-company/"}], "p": "Jamestown Container Cos., Falconer (buyer) · Syracuse Corrugated Box Corp. (target)", "s": "A family-owned WNY packaging maker with 500+ employees and seven plants adds a CNY competitor.", "src": "https://www.post-journal.com/news/top-stories/2026/06/jamestown-container-acquires-syracuse-company/"},
    {"d": "2026-05-01", "t": "ma", "r": ["roc", "buf"], "amt": null, "who": {"l": "Sellers", "t": "Transwave's owners are not named in reports. Rich Schickler is president of Patriot Towers, the buyer."}, "h": "Patriot Towers acquires Transwave Communications", "p": "Patriot Towers, Scottsville (buyer) · Transwave Communications, Buffalo (target)", "s": "A Rochester-area cell-tower services firm buys a Buffalo telecom company. Terms not disclosed.", "src": "https://rbj.net/2026/06/02/patriot-towers-acquires-buffalo-firm-transwave/"},
    {"d": "2026-03-19", "t": "ma", "r": ["roc"], "amt": null, "who": {"l": "Seller", "t": "Tim Confer, founder (1998) and president, who moves to an advisory role."}, "h": "Gryphon-backed AirX buys Northern Air Systems", bg: [{"n": "Tim Confer", "t": "Founded Northern Air Systems more than 30 years ago; it builds custom HVAC systems for aviation, mobile medical, military, marine and industrial customers. He becomes a strategic advisor. Buyer: AirX Climate Solutions of Oklahoma City (CEO Rick Aldridge), backed by Gryphon Investors (about $10B AUM); its fifth acquisition.", "src": "https://pulse2.com/airx-climate-solutions-acquires-northern-air-systems-to-expand-mission-critical-hvac-capabilities"}], "p": "AirX Climate Solutions / Gryphon Investors (buyer) · Northern Air Systems, Rochester (target)", "s": "Private equity add-on: a founder-owned HVAC maker (founded 1998 by Tim Confer) becomes AirX's fifth acquisition. The founder moves to an advisory role.", "src": "https://rbj.net/2026/03/20/airx-expands-acquires-northern-air-systems-rochester/"},
    {"d": "2026-03-26", "t": "ma", "r": ["buf"], "amt": 132.5, "who": {"l": "Seller", "t": "Plug Power, a public company. Proceeds go to its liquidity plan; there are no individual sellers."}, "h": "Plug Power sells STAMP \"Project Gateway\" stake to Stream Data Centers", "p": "Plug Power (seller) · Stream Data Centers (buyer)", "s": "At least $132.5M (up to $142M) for land, infrastructure and substation assets at the STAMP park, turning a hydrogen site toward data centers.", "src": "https://www.h2-tech.com/news/2026/03-26/plug-power-executes-132-5-mm-definitive-agreement-with-stream-data-centers/"},
    {"d": "2026-01-20", "t": "ma", "r": ["roc"], "amt": null, "who": {"l": "Sellers", "t": "1RDG founders John Rizzo and Brian DiGiacco, plus the partners of Bailey Carr CPAs and Bahgat & Laurito-Bahgat CPAs."}, "h": "Doeren Mayhew enters NY by acquiring 1RDG", bg: [{"n": "John Rizzo", "t": "Co-founder and managing partner of 1RDG, now New York Managing Principal of Doeren Mayhew Advisors in Rochester. CPA focused on growth planning, M&A and family succession, with construction and real estate clients.", "web": "https://www.doeren.com", "src": "https://www.doeren.com/staff/john-rizzo"}, {"n": "Brian DiGiacco", "t": "Former CEO of 1RDG, now a Principal at Doeren Mayhew Advisors in Rochester; CPA with 20+ years in outsourced accounting and CFO advisory.", "src": "https://www.doeren.com/staff/brian-digiacco"}], "p": "Doeren Mayhew, MI (buyer) · 1RDG, Rochester, plus Bailey Carr and Bahgat & Laurito-Bahgat CPAs", "s": "Accounting roll-up: the deal brings 100+ employees and seven partners. 1RDG was founded in 2005 by John Rizzo and Brian DiGiacco.", "src": "https://rbj.net/2026/02/03/doeren-mayhew-enters-new-york-market-with-1rdg-acquisition/"},
    {"d": "2026-10-14", "t": "cap", "r": ["alb"], "amt": 21000, "who": {"l": "Funding", "t": "Japan, under the U.S.–Japan investment deal. GlobalFoundries receives it; there is no seller."}, "h": "GlobalFoundries: two new Malta fabs, $21B from Japan", "p": "GlobalFoundries · U.S.–Japan investment deal", "s": "1,000+ manufacturing jobs and 27,000 construction and planning jobs; first fab opens 2029.", "src": "https://spectrumlocalnews.com/nys/central-ny/news/2026/10/14/japan-taps-globalfoundries-to-build-2-chip-fabs-in-malta-in--21-billion-project-"},
    {"d": "2026-10-25", "t": "cap", "r": ["buf"], "amt": 71, "who": {"l": "Funding", "t": "A company-funded expansion; the owners are not named in the report."}, "h": "Niagara Power Transformer expands in Buffalo", "p": "Niagara Power Transformer", "s": "A 96,000 sq ft addition, 50% more capacity and about 73 jobs.", "src": "https://www.areadevelopment.com/newsItems/10-25-2026/niagara-power-transformer-buffalo-new-york.shtml"},
    {"d": "2026-10-20", "t": "cap", "r": ["roc"], "amt": 375, "who": {"l": "Funding", "t": "DOE (a $66M grant and a conditional $500M loan) and ESD (up to $3M in Excelsior credits)."}, "h": "Phoenix Tailings rare-earth plant at Eastman Business Park", "p": "Phoenix Tailings · ESD, DOE", "s": "500,000 sq ft; 90 to 200+ jobs; conditional $500M federal loan and $66M DOE grant; operations start 2027.", "src": "https://www.governor.ny.gov/news/governor-hochul-announces-phoenix-tailings-establish-375-million-commercial-scale-rare-earth"},
    {"d": "2026-08-03", "t": "cap", "r": ["roc"], "amt": 47, "who": {"l": "Sellers", "t": "The winery's owners, the Doyle family; individual family members are not named. Paul Hillen is CEO of Vine Enterprises, the buyer, and ESD adds up to $12M.", "src": "https://secretnyc.co/pleasant-valley-winery-finger-lakes-restoration-2026/"}, "h": "Vine Enterprises buys and revives Pleasant Valley Winery", bg: [{"n": "Michael J. Doyle (Doyle family)", "t": "Long-time owner and president of Pleasant Valley Wine Co. (sole stockholder in a CNYBJ profile) and president of Great Western Winery. Joined in 1976 as Taylor's general counsel, later leased and then bought the winery. Son Matthew Doyle manages Caywood Vineyards. Which family members took part in the 2026 sale isn't reported.", "src": "https://www.cnybj.com/doyle-oversees-resurgence-at-pleasant-valley-wine-company"}], "p": "Vine Enterprises (buyer) · Pleasant Valley Winery, Hammondsport", "s": "At least $47M to acquire and redevelop the historic winery; 69 jobs; up to $12M in ESD grants.", "src": "https://www.areadevelopment.com/newsItems/8-3-2026/vine-enterprises-hammondsport-new-york.shtml"},
    {"d": "2026-07-09", "t": "cap", "r": ["cny"], "amt": 100000, "who": {"l": "Funding", "t": "Micron's own capital plus federal CHIPS and state incentives; there is no seller."}, "h": "Micron starts foundations in Clay", "p": "Micron · Bechtel (EPC)", "s": "Up to $100B over four fabs; groundbreaking January 2026; 4,500+ peak construction jobs.", "src": "https://www.enr.com/articles/63307-foundation-work-begins-on-microns-100b-new-york-semiconductor-megafab"},
    {"d": "2026-01-22", "t": "phil", "r": ["roc"], "amt": 371.5, "who": {"l": "Donor", "t": "David A. Duffield '62, MBA '64, co-founder of PeopleSoft and Workday."}, "h": "Duffield pledge names Cornell's engineering college", bg: [{"n": "David A. Duffield", "t": "Founder of six enterprise software companies (PeopleSoft, Workday, and now Ridgeline). His Cornell giving tops $550M, including Duffield Hall (2004) and veterinary programs; the Dave & Cheryl Duffield Foundation supports veterans and companion animals. The January 2026 pledge was $371.5M, Cornell's largest ever.", "src": "https://www.news.cornell.edu/stories/2026/01/largest-gift-university-history-names-cornell-david-duffield-college-engineering"}], "p": "David A. Duffield '62 · Cornell University", "s": "A new $371.5M pledge, part of more than $520M in gifts, the largest in Cornell history. It includes a $250M Duffield Legacy Fund; his lifetime giving is $550M.", "src": "https://www.news.cornell.edu/stories/2026/01/largest-gift-university-history-names-cornell-david-duffield-college-engineering"},
    {"d": "2026-06-18", "t": "phil", "r": ["roc"], "amt": 24, "who": {"l": "Donors", "t": "Jeff Harris and Joyce Pratt."}, "h": "Harris and Pratt commit $24M to RIT's AI Institute", bg: [{"n": "Jeff Harris '75 and Joyce Pratt", "t": "Harris is a past chair of RIT's Board of Trustees, a former president of Lockheed Martin Missiles and Space and of Space Imaging, and a former director of the National Reconnaissance Office. Pratt is a former CIA comptroller who later worked at Lockheed Martin. Lifetime RIT giving now exceeds $30M.", "src": "https://www.rit.edu/news/donors-commit-24-million-advance-ai-leadership-faculty-excellence-and-student-success-rit"}], "p": "Jeff Harris & Joyce Pratt · RIT", "s": "$5M endowed directorship, three $6M professorships and $1M for City Scholars; the institute launches in early 2027.", "src": "https://rochesterbeacon.com/2026/06/18/harris-pratt-commit-24-million-to-rit/"},
    {"d": "2026-10-13", "t": "phil", "r": ["roc"], "amt": 10, "who": {"l": "Donors", "t": "Mark Davitt (founder of ConServe in Fairport, now president of Davitt Holdings) and Maureen Davitt (retired RN).", "src": "https://www.rochester.edu/newscenter/mark-maureen-davitt-gift-urochester-medicine-722032/"}, "h": "Davitt family gives $10M to UR Medicine", bg: [{"n": "Mark Davitt", "t": "Founded ConServe (Continental Service Group) in 1985 after setting up RIT's in-house receivables program; the Perinton-based collection agency focuses on higher education and won U.S. Department of Education contracts. Hamilton College '79.", "src": "https://rbj.net/2009/08/14/leader-puts-his-firms-focus-on-people/"}], "p": "Davitt family · University of Rochester Medicine", "s": "$9M creates the Davitt Family Pediatric Emergency Department at Strong (Strong Expansion Project); $1M goes to Golisano Children's Davitt Family Integrated Care Center.", "src": "https://www.rochester.edu/newscenter/mark-maureen-davitt-gift-urochester-medicine-722032/"},
    {"d": "2026-01-14", "t": "phil", "r": ["roc"], "amt": 10, "who": {"l": "Donors", "t": "John Bruning (UR trustee emeritus) and Barbara Bruning."}, "h": "Brunings endow the Hajim School deanship", bg: [{"n": "John and Barbara Bruning", "t": "John Bruning led Tropel as president and CEO through its merger with Corning; he is a National Academy of Engineering member with 26 patents and a UR trustee emeritus. Barbara Bruning serves on the Geva Theatre board. Earlier UR gifts include the Hopkins Center for Optical Design (2007). The 2026 gift was $10M.", "src": "https://www.rochester.edu/newscenter/john-and-barbara-bruning-establish-hajim-school-deanship-691532/"}], "p": "John & Barbara Bruning · University of Rochester", "s": "Permanent funding for the engineering dean; Wendi Heinzelman named the inaugural Bruning Dean.", "src": "https://www.rochester.edu/newscenter/john-and-barbara-bruning-establish-hajim-school-deanship-691532/"},
    {"d": "2026-03-12", "t": "phil", "r": ["roc"], "amt": 2, "who": {"l": "Donor", "t": "Mary Ellen Burris."}, "h": "$2M to keep the Memorial Art Gallery free", bg: [{"n": "Mary Ellen Burris", "t": "Former senior vice president of consumer affairs at Wegmans, where she spent nearly five decades; Warner School alumna. Her gift builds on a $3M leadership gift from Doug and Abby Bennett and the Sands Family Foundation.", "src": "https://everbetter.rochester.edu/mary-ellen-burris-makes-landmark-gift-to-support-free-admission-at-the-memorial-art-gallery/"}], "p": "Mary Ellen Burris · Memorial Art Gallery", "s": "For the Free for All Endowment, which aims to end general admission fees.", "src": "https://rbj.net/2026/03/12/memorial-art-gallery-2m-free-admission-gift/"},
    {"d": "2026-06-22", "t": "phil", "r": ["roc"], "amt": 2, "who": {"l": "Donor", "t": "Not named in available reporting."}, "h": "$2M endowment for UR Medicine physician recruitment", "p": "UR Medicine", "s": "Supports physician recruitment and research.", "src": "https://rbj.net/2026/06/22/2-million-endowment-physician-recruitment-urochester-medicine/"},
    {"d": "2026-10-28", "t": "phil", "r": ["buf"], "amt": 166, "who": {"l": "Donors (largest)", "t": "William R. Kenan Jr. Charitable Trust ($2M), Bedford Falls Foundation DAF for the Joanne and William Conway Nursing Scholarships ($1.35M), and Scott and Coleen Stevens ($1M)."}, "h": "UB posts a record $166M fundraising year", bg: [{"n": "Scott and Coleen Stevens", "t": "Both UB '79. Scott founded Dimension Fabricators in the Albany area (concrete-reinforcing steel); earlier gifts include the Stevens Courtyard, the Stevens Center and an endowed chair in engineering sustainability.", "src": "https://www.buffalo.edu/ubnow/stories/2021/05/stevens-endowed-chair"}, {"n": "Bedford Falls Foundation (Joanne and William Conway)", "t": "$1.35M funds about 60 UB nursing scholarships a year for three years; the foundation funds Conway nursing scholarships at many universities.", "src": "https://www.buffalo.edu/ubnow/stories/2026/05/bedford-falls-nursing-scholarships.html"}], "p": "University at Buffalo donors", "s": "Best year on record for fiscal 2026. The largest gifts were $2M from the Kenan Charitable Trust for nursing scholars, $1.35M for Conway nursing scholarships and $1M from Scott and Coleen Stevens for engineering.", "src": "https://pulse2.com/university-at-buffalo-raises-record-166-million-in-fiscal-2026/"},
    {"d": "2026-06", "t": "phil", "r": ["buf"], "amt": 6.3, "who": {"l": "Donors", "t": "Thousands of riders, sponsors and individual donors; no single lead donor."}, "h": "Ride for Roswell sets a $6.3M record", "p": "Roswell Park Comprehensive Cancer Center", "s": "The largest total in the event's history.", "src": "https://www.roswellpark.org/newsroom/202606-ride-roswell-breaks-new-fundraising-record-63-million"},
    {"d": "2026-05-11", "t": "phil", "r": ["buf"], "amt": 1.26, "who": {"l": "Donor", "t": "The Ralph C. Wilson Jr. Legacy Funds, built from the Bills founder's estate."}, "h": "Wilson Legacy Funds grant $1.26M to 77 WNY groups", "p": "Community Foundation for Greater Buffalo · Ralph C. Wilson Jr. Legacy Funds", "s": "Grants for design and access, youth sports, caregivers and community assets; the largest were $50K each.", "src": "https://www.cfgb.org/press-release/community-foundation-for-greater-buffalo-announces-2026-grant-awards-to-78-organizations-from-ralph-c-wilson-jr-legacy-funds/"},
    {"d": "2026-09-16", "t": "phil", "r": ["buf"], "amt": 1, "who": {"l": "Donors", "t": "James E. Miller (ILR '88) and James C. Shah of Miller Shah LLP.", "src": "https://www.fingerlakes1.com/2026/09/16/1-million-gift-will-fund-cornells-high-road-buffalo-fellowship-for-five-years/"}, "h": "$1M funds Cornell's High Road Buffalo fellowship", bg: [{"n": "James E. Miller and James C. Shah", "t": "Miller (Cornell ILR '88, Penn Law '91) is managing partner of Miller Shah LLP, a litigation firm (ERISA, securities, whistleblower) based in Chester, Conn.; the firm has long sponsored ILR internships.", "web": "https://millershah.com", "src": "https://millershah.com/our-people/james-e-miller"}], "p": "Cornell ILR · Buffalo", "s": "Five years of funding for the Buffalo fellowship program.", "src": "https://www.fingerlakes1.com/2026/09/16/1-million-gift-will-fund-cornells-high-road-buffalo-fellowship-for-five-years/"},
    {"d": "2026-01-08", "t": "phil", "r": ["cny"], "amt": 1.8, "who": {"l": "Donors", "t": "Anonymous, per Syracuse University."}, "h": "Historic $1.8M gift to SU's Genovese Scholars", "p": "Syracuse University School of Social Work", "s": "The largest gift in the program's history.", "src": "https://news.syr.edu/2026/01/08/school-of-social-works-genovese-scholars-program-receives-historic-1-8m-gift/"},
    {"d": "2026-01-01", "t": "phil", "r": ["cny"], "amt": 5, "who": {"l": "Funder", "t": "NYS Department of Health (public grant)."}, "h": "$5M state grant to Le Moyne's Purcell School", "p": "NYS Department of Health (HELP) · Le Moyne College", "s": "Five years of support for nursing, PA, counseling and OT graduate students.", "src": "https://www.cnybj.com/le-moyne-to-use-5m-grant-for-grad-students-seeking-health-degrees/"},
    {"d": "2026-11-04", "t": "cre", "r": ["buf"], "amt": 6.05, "who": {"l": "Seller", "t": "Not named in the report."}, "h": "Downing Apartments trades above asking", "p": "70 units, 30 Latona Ct., Buffalo · private investor", "s": "About $86K per unit for a 1951 garden-style complex on 3.8 acres.", "src": "https://www.costar.com/article/19985347/buffalo-apartment-complex-trades-to-private-investor"},
    {"d": "2026-10-21", "t": "cre", "r": ["buf"], "amt": 20.25, "who": {"l": "Seller", "t": "Colonie Funding Co. LLC of Miami; its principals are not named."}, "h": "Colonie Apartments in Amherst sell to Dallas buyer", "p": "184 units, 2051 Sweet Home Rd. · Colonie YP Holdings (buyer) · Colonie Funding Co., Miami (seller)", "s": "Same day: a Springville dealership property sold for $4.65M and an Orchard Park bank building for $1.8M.", "src": "https://www.audacy.com/wben/news/local/colonie-apartments-sold-in-a-busy-cre-day"},
    {"d": "2026-06-29", "t": "cre", "r": ["buf"], "amt": 19.4, "who": {"l": "Seller", "t": "Buffalo Bailey LLC; its principals are not named."}, "h": "Uniland buys the 500 Bailey Ave. warehouse complex", "p": "205,000 sq ft on 7 acres · Uniland Development (buyer)", "s": "An East Side industrial and distribution site goes to one of Buffalo's largest developers.", "src": "https://www.audacy.com/wben/news/local/buffalo-warehouse-complex-sold-for-19-4-million"},
    {"d": "2026-11-06", "t": "cre", "r": ["buf"], "amt": 50, "who": {"l": "Seller", "t": "Douglas Jemal (Douglas Development), the owner since 2022."}, "h": "HSBC Atrium listed; owner seeks about $50M", bg: [{"n": "Douglas Jemal", "t": "Brooklyn-born, Washington, D.C.-based developer (Douglas Development) whose Buffalo holdings have included Seneca One, the Statler and the Boulevard Mall.", "src": "https://wgrz.com/article/money/business/one-on-one-with-developer-douglas-jemal-buffalo/71-0bb535dc-9126-4b39-9ca7-23d9986da3cb"}], "p": "95 Washington St., 270,000 sq ft · Douglas Jemal (owner)", "s": "Listed with CBRE for sale or lease after a 2022 purchase at $9M; the owner is also fighting the tax assessment.", "src": "https://www.yahoo.com/news/articles/future-ideas-interest-hsbc-atrium-002303123.html", "listing": true},
    {"d": "2026-08-06", "t": "cre", "r": ["roc"], "amt": 16.25, "who": {"l": "Seller", "t": "Home Leasing LLC, through its Charlotte Square affiliate; individuals are not named."}, "h": "Charlotte Square apartments sell to Florida investor", "p": "72 units, East End · Brent Zartler (buyer) · Home Leasing affiliate (seller)", "s": "One of the larger downtown multifamily trades of the year.", "src": "https://rbj.net/2026/08/06/florida-investor-buys-downtown-rochester-apartments/"},
    {"d": "2026-07-07", "t": "cre", "r": ["roc"], "amt": 8, "who": {"l": "Seller", "t": "Flaum Management Co. (1180 Jeff Road LLC); individuals are not named in the report."}, "h": "Flaum sells most of the 1180 Jefferson Rd. plaza", "p": "105,000 sq ft, Henrietta · David Pelusio entity (buyer) · Flaum Management (seller)", "s": "Local investor takes over a large suburban retail plaza.", "src": "https://nydailyrecord.com/2026/07/07/bulk-of-henrietta-commercial-plaza-sells-for-8m/"}
  ],

  // ---------------- OFFICIALS ----------------
  // level: Federal | Statewide | State Senate | Assembly | County | City | Town | Judiciary
  // res = 2026 result line (blank if not up in 2026)
  officials: [
    { n: "Alex Scialdone", o: "Supervisor, Webster", lv: "Town", p: "D", r: ["roc"], res: "Re-elected 49.5%–47.3% over former Assemblyman Sean Hanna (R) in unofficial results", src: "https://www.wxxinews.org/local-news/2026-11-03/results-from-town-and-village-races-across-monroe-county" },
    { n: "Jessica Dapson", o: "Onondaga County Legislature, District 14 (elect)", lv: "County", p: "D", r: ["cny"], res: "Beat Legislator Cody Kelly (R) 5,919 to 5,808 (90 votes) in the certified count (Nov. 24); earlier reported as 105 after affidavits", src: "https://centralcurrent.org/onondaga-county-board-of-elections-certifies-results-from-local-midterm-contests/" },
    { n: "Chuck Schumer", o: "U.S. Senator", lv: "Federal", p: "D", r: ["buf","roc","cny","alb"], since: "1999", note: "Senate Democratic leader; Democrats won the Senate in 2026.", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Kirsten Gillibrand", o: "U.S. Senator", lv: "Federal", p: "D", r: ["buf","roc","cny","alb"], since: "2009" },
    { n: "Josh Riley", o: "U.S. House, NY-19", lv: "Federal", p: "D", r: ["roc","cny"], since: "2025", res: "Won 2026 over Peter Oberacker (R), about +15", note: "Ithaca, Binghamton and the Southern Tier/Catskills.", src: "https://news.ballotpedia.org/2026/11/06/incumbent-josh-riley-d-working-families-party-defeated-peter-oberacker-r-conservative-party-in-the-general-election-for-new-yorks-19th-congressional-district/" },
    { n: "Paul Tonko", o: "U.S. House, NY-20", lv: "Federal", p: "D", r: ["alb"], since: "2009", res: "Won 2026, about +27", src: "https://www.wamc.org/news/2026-11-04/election-2026-new-york-paul-tonko-wins-reelection-20th-congressional-district" },
    { n: "Anthony Constantino", o: "U.S. House, NY-21 (elect)", lv: "Federal", p: "R", r: ["alb","cny"], since: "Jan 2027", res: "Won 2026 open seat over Blake Gendebien (D), about +2", note: "CEO of Sticker Mule (Amsterdam). Trump-endorsed. Succeeds Elise Stefanik (R), who held the seat from 2015.", src: "https://www.wamc.org/news/2026-11-06/gendebien-concedes-in-ny-21" },
    { n: "John Mannion", o: "U.S. House, NY-22", lv: "Federal", p: "D", r: ["cny"], since: "2025", res: "Won 2026 over Kailee Buller (R), about +17", note: "Former state senator; flipped the seat in 2024.", src: "https://cnycentral.com/news/2026-election/ap-projects-john-mannion-to-win-second-term-in-ny-22-congressional-district" },
    { n: "Nick Langworthy", o: "U.S. House, NY-23", lv: "Federal", p: "R", r: ["buf","roc"], since: "2023", res: "Won 2026 over Aaron Gies (D), about +20", note: "Former NY GOP chair.", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Claudia Tenney", o: "U.S. House, NY-24", lv: "Federal", p: "R", r: ["buf","roc","cny"], since: "2023 (this seat)", res: "Won 2026 over Alissa Ellman (D), about +21", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Joe Morelle", o: "U.S. House, NY-25", lv: "Federal", p: "D", r: ["roc"], since: "2018", res: "Won 2026, about +26", src: "https://votes.decisiondeskhq.com/elections/2026-11-03/new-york" },
    { n: "Tim Kennedy", o: "U.S. House, NY-26", lv: "Federal", p: "D", r: ["buf"], since: "2024", res: "Won 2026 over Dennis Hannon (R), about +32", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },

    { n: "Kathy Hochul", o: "Governor", lv: "Statewide", p: "D", r: ["buf","roc","cny","alb"], since: "2021", res: "Won 2026 over Bruce Blakeman (R), about +20", note: "From the Buffalo area (Hamburg).", src: "https://www.gtlaw.com/-/media/files/insights/alerts/2026/11/gt-alert_new-york-state-2026-election-update.pdf" },
    { n: "Letitia James", o: "Attorney General", lv: "Statewide", p: "D", r: ["buf","roc","cny","alb"], since: "2019", res: "Won 2026 over Saritha Komatireddy (R)", src: "https://www.fox5ny.com/news/ny-election-results-2026-new-york" },
    { n: "Thomas DiNapoli", o: "Comptroller", lv: "Statewide", p: "D", r: ["buf","roc","cny","alb"], since: "2007", res: "Won 2026", src: "https://www.fox5ny.com/news/ny-election-results-2026-new-york" },

    { n: "George Borrello", o: "State Senate, SD-57", lv: "State Senate", p: "R", r: ["buf"], res: "Won 2026, about +39", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Patrick Gallivan", o: "State Senate, SD-60", lv: "State Senate", p: "R", r: ["buf"], res: "Unopposed 2026", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Jonathan Rivera", o: "State Senate, SD-61", lv: "State Senate", p: "D", r: ["buf"], res: "Unopposed in November after beating Sen. Jeremy Zellner in the June primary", note: "Seat formerly held by Sean Ryan.", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Rob Ortt", o: "State Senate, SD-62", lv: "State Senate", p: "R", r: ["buf"], res: "Won 2026, about +24", note: "Senate Minority Leader.", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "April Baskin", o: "State Senate, SD-63", lv: "State Senate", p: "D", r: ["buf"], res: "Won 2026, about +41", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Pam Helming", o: "State Senate, SD-54", lv: "State Senate", p: "R", r: ["roc"], res: "Won 2026, about +17", src: "https://votes.decisiondeskhq.com/elections/2026-11-03/new-york" },
    { n: "Samra Brouk", o: "State Senate, SD-55", lv: "State Senate", p: "D", r: ["roc"], res: "Won 2026, about +33", src: "https://votes.decisiondeskhq.com/elections/2026-11-03/new-york" },
    { n: "Jeremy Cooney", o: "State Senate, SD-56", lv: "State Senate", p: "D", r: ["roc"], res: "Won a fourth term in 2026", src: "https://www.fingerlakes1.com/2026/11/04/cooney-claims-fourth-senate-term-outlines-rochester-priorities/" },
    { n: "Tom O'Mara", o: "State Senate, SD-58", lv: "State Senate", p: "R", r: ["roc"], res: "Won 2026, about +30", src: "https://votes.decisiondeskhq.com/elections/2026-11-03/new-york" },
    { n: "Lea Webb", o: "State Senate, SD-52", lv: "State Senate", p: "D", r: ["roc","cny"], res: "Won 2026, about +21", note: "Ithaca and Binghamton.", src: "https://votes.decisiondeskhq.com/elections/2026-11-03/new-york" },
    { n: "Rachel May", o: "State Senate, SD-48", lv: "State Senate", p: "D", r: ["cny"], res: "Won 2026 over Julie Abbott (R), about +16", src: "https://centralcurrent.org/48th-state-senate-democrat-rachel-may-fends-off-challenge-by-republican-julie-abbott/" },
    { n: "Mark Walczyk", o: "State Senate, SD-49", lv: "State Senate", p: "R", r: ["cny","alb"], res: "Won 2026, about +39", src: "https://votes.decisiondeskhq.com/elections/2026-11-03/new-york" },
    { n: "Christopher Ryan", o: "State Senate, SD-50", lv: "State Senate", p: "D", r: ["cny"], res: "Won 2026, about +14", src: "https://votes.decisiondeskhq.com/elections/2026-11-03/new-york" },
    { n: "Chris Tague", o: "State Senate, SD-51", lv: "State Senate", p: "R", r: ["cny","alb"], res: "Won 2026, about +8", note: "Seat vacated by Peter Oberacker, who ran for Congress.", src: "https://votes.decisiondeskhq.com/elections/2026-11-03/new-york" },
    { n: "Joseph Griffo", o: "State Senate, SD-53", lv: "State Senate", p: "R", r: ["cny"], res: "Won 2026, about +34", src: "https://votes.decisiondeskhq.com/elections/2026-11-03/new-york" },
    { n: "Devin Lander", o: "State Senate, SD-43 (elect)", lv: "State Senate", p: "D", r: ["alb"], res: "Unseated Sen. Jake Ashby (R) by 340 votes after the hand recount, per the State Board of Elections (Dec. 2); Ashby congratulated him. Earlier: led 61,018 to 60,680 before the recount", src: "https://cbs6albany.com/news/local/recount-settles-ny-senate-43rd-devin-lander-unseats-jake-ashby-by-340-votes" },
    { n: "Sarah Rogerson", o: "State Senate, SD-44 (elect)", lv: "State Senate", p: "D", r: ["alb"], res: "Flipped the seat; Sen. Jim Tedisco (R) conceded", note: "Law school professor.", src: "https://www.cityandstateny.com/politics/2026/11/where-do-all-key-new-york-state-legislative-races-stand/417054/" },
    { n: "Dan Stec", o: "State Senate, SD-45", lv: "State Senate", p: "R", r: ["alb"], res: "Won 2026, about +11", src: "https://votes.decisiondeskhq.com/elections/2026-11-03/new-york" },
    { n: "Pat Fahy", o: "State Senate, SD-46", lv: "State Senate", p: "D", r: ["alb"], res: "Won 2026, about +26", src: "https://votes.decisiondeskhq.com/elections/2026-11-03/new-york" },

    { n: "Stephen Hawley", o: "Assembly, AD-139", lv: "Assembly", p: "R", r: ["buf"], res: "Won 2026, 69.7–30.3", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "William Conrad", o: "Assembly, AD-140", lv: "Assembly", p: "D", r: ["buf"], res: "Won 2026, 76–24", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Leah Halton-Pope", o: "Assembly, AD-141 (elect)", lv: "Assembly", p: "D", r: ["buf"], res: "Unopposed 2026", note: "Succeeds Majority Leader Crystal Peoples-Stokes, who is retiring.", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Patrick Burke", o: "Assembly, AD-142", lv: "Assembly", p: "D", r: ["buf"], res: "Won 2026 over Gary Dickson (R)", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Ryan Taughrin", o: "Assembly, AD-143 (elect)", lv: "Assembly", p: "D", r: ["buf"], res: "Beat Assemblyman Patrick Chludzinski (R) 23,226–22,656 after absentees; Chludzinski conceded Nov. 10. Unofficial until certified", src: "https://www.btpm.org/local/2026-11-10/taughrin-edges-incumbent-chludzinski-in-close-race-for-assembly-district-143" },
    { n: "Paul Bologna", o: "Assembly, AD-144", lv: "Assembly", p: "R", r: ["buf"], res: "Won 2026 over Donna Dye Sholk (D)", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Becky Wydysh", o: "Assembly, AD-145 (elect)", lv: "Assembly", p: "R", r: ["buf"], res: "Won open seat over Nate McMurray (D)", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Karen McMahon", o: "Assembly, AD-146", lv: "Assembly", p: "D", r: ["buf"], res: "Won 2026, 61.6–38.3", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "David DiPietro", o: "Assembly, AD-147", lv: "Assembly", p: "R", r: ["buf"], res: "Unopposed 2026", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Joseph Sempolinski", o: "Assembly, AD-148", lv: "Assembly", p: "R", r: ["buf"], res: "Unopposed 2026", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Adam Bojak", o: "Assembly, AD-149 (elect)", lv: "Assembly", p: "D", r: ["buf"], res: "Won 2026", note: "Ran on the Democratic and socialist lines.", src: "https://www.gtlaw.com/-/media/files/insights/alerts/2026/11/gt-alert_new-york-state-2026-election-update.pdf" },
    { n: "Andrew Molitor", o: "Assembly, AD-150", lv: "Assembly", p: "R", r: ["buf"], res: "Won 2026, 62.9–37.1", src: "https://www.thepartnership.org/2026/11/04/advocacy-alert-2026-election-analysis/" },
    { n: "Chloe Pierce", o: "Assembly, AD-107 (elect)", lv: "Assembly", p: "D", r: ["alb"], res: "Flipped the seat from Scott Bendett (R), 52–48", src: "https://www.cityandstateny.com/politics/2026/11/where-do-all-key-new-york-state-legislative-races-stand/417054/" },
    { n: "Carrie Woerner", o: "Assembly, AD-113", lv: "Assembly", p: "D", r: ["alb"], res: "Held seat over Allen Caruso (R)", note: "Saratoga Springs.", src: "https://www.cityandstateny.com/politics/2026/11/where-do-all-key-new-york-state-legislative-races-stand/417054/" },
    { n: "Michael Gentile", o: "Assembly, AD-119 (elect)", lv: "Assembly", p: "R", r: ["cny"], res: "Flipped open seat, about 53% over Jon Lipe (D)", note: "Utica and Rome.", src: "https://www.cityandstateny.com/politics/2026/11/where-do-all-key-new-york-state-legislative-races-stand/417054/" },
    { n: "Will Barclay", o: "Assembly, AD-120", lv: "Assembly", p: "R", r: ["cny"], res: "Retiring", note: "Former Assembly Minority Leader.", src: "https://www.gtlaw.com/-/media/files/insights/alerts/2026/11/gt-alert_new-york-state-2026-election-update.pdf" },
    { n: "Dan Norton", o: "Assembly, AD-123 (elect)", lv: "Assembly", p: "D", r: ["cny"], res: "New member, 2026", src: "https://www.gtlaw.com/-/media/files/insights/alerts/2026/11/gt-alert_new-york-state-2026-election-update.pdf" },
    { n: "Ian Phillips / John Lemondes", o: "Assembly, AD-126", lv: "Assembly", p: "?", r: ["cny"], res: "Phillips (D) 29,786, Lemondes (R) 29,346 per Central Current's report on Onondaga County's Nov. 24 certification (Nov. 30). No concession confirmed (a Finger Lakes Daily News item on a Lemondes statement could not be opened). State certification by Dec. 15", src: "https://centralcurrent.org/onondaga-county-board-of-elections-certifies-results-from-local-midterm-contests/" },
    { n: "Albert Stirpe", o: "Assembly, AD-127", lv: "Assembly", p: "D", r: ["cny"], src: "https://my.lwv.org/sites/default/files/leagues/wysiwyg/%5Bcurrent-user%3Aog-user-node%3A1%3Atitle%5D/2026_who_who_lwv_0.pdf" },
    { n: "Pamela Hunter", o: "Assembly, AD-128", lv: "Assembly", p: "D", r: ["cny"], src: "https://my.lwv.org/sites/default/files/leagues/wysiwyg/%5Bcurrent-user%3Aog-user-node%3A1%3Atitle%5D/2026_who_who_lwv_0.pdf" },
    { n: "Maurice \"Mo\" Brown", o: "Assembly, AD-129 (elect)", lv: "Assembly", p: "D", r: ["cny"], res: "Won 2026; succeeds Bill Magnarelli", note: "Also an Onondaga County legislator.", src: "https://www.wrvo.org/2026-06-30/mo-brown-wins-assembly-primary-after-absentee-ballots-stretch-lead" },

    { n: "Sean Ryan", o: "Mayor of Buffalo", lv: "City", p: "D", r: ["buf"], since: "Jan 2026", note: "Former state senator; first new mayor in 20 years.", src: "https://spectrumlocalnews.com/nys/central-ny/news/2025/12/31/new-year-brings-new-leadership-across-major-upstate-n-y--cities-" },
    { n: "Malik Evans", o: "Mayor of Rochester", lv: "City", p: "D", r: ["roc"], since: "2022", note: "Second term began Jan 2026.", src: "https://spectrumlocalnews.com/nys/central-ny/news/2025/12/31/new-year-brings-new-leadership-across-major-upstate-n-y--cities-" },
    { n: "Robert Cantelmo", o: "Mayor of Ithaca", lv: "City", p: "D", r: ["roc"], note: "2026 priorities: housing, zoning reform, completing city audits.", src: "https://1037qcountry.com/news/258852-ithaca-mayor-outlines-plans-to-restore-public-trust" },
    { n: "Sharon Owens", o: "Mayor of Syracuse", lv: "City", p: "D", r: ["cny"], since: "Jan 2026", note: "Deputy mayor for all of Ben Walsh's tenure; first Black mayor.", src: "https://spectrumlocalnews.com/nys/central-ny/news/2025/12/31/new-year-brings-new-leadership-across-major-upstate-n-y--cities-" },
    { n: "Dorcey Applyrs", o: "Mayor of Albany", lv: "City", p: "D", r: ["alb"], since: "Jan 2026", note: "Former city chief auditor; first Black mayor. Succeeded Kathy Sheehan.", src: "https://spectrumlocalnews.com/nys/central-ny/news/2025/12/31/new-year-brings-new-leadership-across-major-upstate-n-y--cities-" },

    { n: "Mark Poloncarz", o: "Erie County Executive", lv: "County", p: "D", r: ["buf"], since: "2012", src: "https://ballotpedia.org/Mark_Poloncarz" },
    { n: "Kevin Hardwick", o: "Erie County Comptroller", lv: "County", p: "D", r: ["buf"], res: "Elected 2025", src: "https://www.thepartnership.org/2025/11/05/election-night-wrap-up-who-won-and-what-it-means-for-buffalo-niagara/page/19/" },
    { n: "Steven Meyer", o: "Erie County Clerk (elect)", lv: "County", p: "D", r: ["buf"], res: "Defeated incumbent Michael Kearns (R), 51.45–48.5 unofficial; Kearns conceded election night", src: "https://www.yahoo.com/news/politics/articles/steven-meyer-defeats-mickey-kearns-050534883.html" },
    { n: "John Garcia", o: "Erie County Sheriff", lv: "County", p: "R", r: ["buf"], res: "Re-elected unopposed 2025", src: "https://www.thepartnership.org/2025/11/05/election-night-wrap-up-who-won-and-what-it-means-for-buffalo-niagara/page/19/" },
    { n: "Adam Bello", o: "Monroe County Executive", lv: "County", p: "D", r: ["roc"], since: "2020", note: "Not re-verified this pass." },
    { n: "Ryan McMahon", o: "Onondaga County Executive", lv: "County", p: "R", r: ["cny"], since: "2018", note: "Legislature now has a Democratic supermajority.", src: "https://my.lwv.org/sites/default/files/leagues/wysiwyg/%5Bcurrent-user%3Aog-user-node%3A1%3Atitle%5D/2026_who_who_lwv_0.pdf" },
    { n: "William Fitzpatrick", o: "Onondaga County District Attorney", lv: "County", p: "R", r: ["cny"], src: "https://my.lwv.org/sites/default/files/leagues/wysiwyg/%5Bcurrent-user%3Aog-user-node%3A1%3Atitle%5D/2026_who_who_lwv_0.pdf" },
    { n: "Tobias Shelley", o: "Onondaga County Sheriff", lv: "County", p: "D", r: ["cny"], src: "https://my.lwv.org/sites/default/files/leagues/wysiwyg/%5Bcurrent-user%3Aog-user-node%3A1%3Atitle%5D/2026_who_who_lwv_0.pdf" },
    { n: "Nodesia Hernandez", o: "Onondaga County Legislature Majority Leader", lv: "County", p: "D", r: ["cny"], note: "Democratic caucus picked Chad Ryan to succeed her as majority leader in 2027; Nicole Watts renominated as chair (Nov. 15, WAER).", src: "https://my.lwv.org/sites/default/files/leagues/wysiwyg/%5Bcurrent-user%3Aog-user-node%3A1%3Atitle%5D/2026_who_who_lwv_0.pdf" },
    { n: "Daniel McCoy", o: "Albany County Executive", lv: "County", p: "D", r: ["alb"], since: "2012", note: "Not re-verified this pass." },

    { n: "Shawn Lavin", o: "Supervisor, Amherst", lv: "Town", p: "D", r: ["buf"], res: "Elected 2025", src: "https://www.thepartnership.org/2025/11/05/election-night-wrap-up-who-won-and-what-it-means-for-buffalo-niagara/page/19/" },
    { n: "Beth Farrell Lorentz", o: "Supervisor, Hamburg", lv: "Town", p: "R", r: ["buf"], res: "Elected 2025 by a narrow margin", src: "https://www.thepartnership.org/2025/11/05/election-night-wrap-up-who-won-and-what-it-means-for-buffalo-niagara/page/19/" },
    { n: "Joseph Liberti", o: "Supervisor, Orchard Park", lv: "Town", p: "R", r: ["buf"], res: "Elected 2025", src: "https://www.thepartnership.org/2025/11/05/election-night-wrap-up-who-won-and-what-it-means-for-buffalo-niagara/page/19/" },
    { n: "David Dunning / Emily Kalouch", o: "Supervisor, Chili", lv: "Town", p: "?", r: ["roc"], res: "Dunning (R, incumbent) leads Kalouch (D) 6,333 to 6,271; hand recount began Nov. 25", src: "https://www.wxxinews.org/local-news/2026-11-25/chili-supervisors-race-heads-to-recount-fairport-mayoral-race-is-final" },
    { n: "Steve Broderick", o: "Supervisor, Lewiston", lv: "Town", p: "?", r: ["buf"], res: "Re-elected 2025", src: "https://www.thepartnership.org/2025/11/05/election-night-wrap-up-who-won-and-what-it-means-for-buffalo-niagara/page/19/" },
    { n: "Bill Moehle", o: "Supervisor, Brighton", lv: "Town", p: "D", r: ["roc"], since: "2012", note: "Not seeking re-election; Nate Salzman (D) won the party designation for the 2026 race.", src: "https://rochesterbeacon.com/2026/02/16/moehle-drops-out-of-brighton-supervisor-race/" },
    { n: "Jennifer Townsend", o: "Supervisor, Perinton", lv: "Town", p: "D", r: ["roc"], res: "Flipped seat in 2025 from Ciaran Hanna (R)", note: "First woman elected to the post.", src: "https://www.wxxinews.org/local-news/2025-11-05/democrats-flip-monroe-county-suburbs-as-voters-upend-status-quo" },
    { n: "Jeff McCann", o: "Supervisor, Greece", lv: "Town", p: "D", r: ["roc"], res: "Flipped seat in 2025, about 58%", note: "Former Republican; also on the Conservative line.", src: "https://www.wxxinews.org/local-news/2025-11-05/democrats-flip-monroe-county-suburbs-as-voters-upend-status-quo" },
    { n: "Kevin Berry", o: "Supervisor, Penfield", lv: "Town", p: "D", r: ["roc"], res: "Won 2025", note: "First Democrat to lead the town in four decades.", src: "https://www.wxxinews.org/local-news/2025-11-05/democrats-flip-monroe-county-suburbs-as-voters-upend-status-quo" },
    { n: "John Perticone", o: "Supervisor, Irondequoit", lv: "Town", p: "D", r: ["roc"], res: "Held seat 2025", src: "https://www.wxxinews.org/local-news/2025-11-05/democrats-flip-monroe-county-suburbs-as-voters-upend-status-quo" },
    { n: "Onondaga County town supervisors", o: "19 towns: Camillus (John Fatcheric), Cicero (Rob Santucci), Clay (Damian Ulatowski), DeWitt (Max Ruckdeschel), Manlius (John Deer), Skaneateles (Chris Legg), Salina (Raul Huerta), Lysander (Kevin Rode), Geddes (Susan LaFex), Onondaga (John Mahar) and others", lv: "Town", p: "?", r: ["cny"], note: "Party not listed in source.", src: "https://my.lwv.org/sites/default/files/leagues/wysiwyg/%5Bcurrent-user%3Aog-user-node%3A1%3Atitle%5D/2026_who_who_lwv_0.pdf" },

    { n: "Elizabeth Wolford", o: "Chief Judge, U.S. District Court WDNY", lv: "Judiciary", p: "", r: ["buf","roc"], since: "2013", note: "Rochester. Appointed by Obama.", src: "https://wiki.krisyotam.com/content/wikipedia_en_all_nopic_2026-03/Western_District_of_New_York" },
    { n: "Lawrence Vilardo", o: "U.S. District Judge, WDNY", lv: "Judiciary", p: "", r: ["buf"], since: "2015", note: "Buffalo. Obama appointee.", src: "https://wiki.krisyotam.com/content/wikipedia_en_all_nopic_2026-03/Western_District_of_New_York" },
    { n: "John Sinatra Jr.", o: "U.S. District Judge, WDNY", lv: "Judiciary", p: "", r: ["buf"], since: "2019", note: "Buffalo. Trump appointee.", src: "https://wiki.krisyotam.com/content/wikipedia_en_all_nopic_2026-03/Western_District_of_New_York" },
    { n: "Meredith Vacca", o: "U.S. District Judge, WDNY", lv: "Judiciary", p: "", r: ["roc"], since: "2024", note: "Rochester. Biden appointee.", src: "https://federalbarcouncilquarterly.org/judge-meredith-anne-vacca-doing-it-her-way/" },
    { n: "William Skretny", o: "U.S. District Judge, WDNY (retired)", lv: "Judiciary", p: "", r: ["buf"], note: "Retired in 2026 after 35 years on the bench.", src: "https://federalbarcouncilquarterly.org/judge-william-m-skretny-retires-after-35-years-on-the-western-district-of-new-york-bench/" },
    { n: "Brenda Sannes", o: "Chief Judge, U.S. District Court NDNY", lv: "Judiciary", p: "", r: ["cny","alb"], since: "2014", note: "Syracuse. Obama appointee.", src: "https://ballotpedia.org/Brenda_K._Sannes" },
    { n: "Anthony Brindisi", o: "U.S. District Judge, NDNY", lv: "Judiciary", p: "", r: ["cny"], since: "2024", note: "Utica. Former congressman for NY-22. Biden appointee.", src: "https://wiki.krisyotam.com/content/wikipedia_en_all_nopic_2026-03/N.D.N.Y." },
    { n: "Mae D'Agostino · Anne Nardacci · Elizabeth Coombe", o: "U.S. District Judges, NDNY", lv: "Judiciary", p: "", r: ["cny","alb"], note: "D'Agostino (Albany, 2011), Nardacci (Albany, 2022), Coombe (Syracuse, 2024).", src: "https://wiki.krisyotam.com/content/wikipedia_en_all_nopic_2026-03/N.D.N.Y." },
    { n: "Wendy Kinsella", o: "Chief Judge, U.S. Bankruptcy Court NDNY", lv: "Judiciary", p: "", r: ["cny","alb"], note: "Approved the Syracuse diocese final decree, Feb 2026.", src: "https://catholicreview.org/diocese-of-syracuse-wraps-176-million-bankruptcy-settlement-in-journey-of-reparation/" },
    { n: "Christina Ryba", o: "Associate Justice, Appellate Division, Third Dept.", lv: "Judiciary", p: "", r: ["alb"], since: "Mar 2026", note: "Appointed by Gov. Hochul in January 2026.", src: "https://www.wbasny.org/wp-content/uploads/2026/03/2026-03-17-Ryba_SwearingInAdvisoryThirdDept2.pdf" }
  ],

  // ---------------- POLITICAL MONEY & INFLUENCE ----------------
  donors: [
    { n: "Terry & Kim Pegula", r: ["buf"], lean: "Gave to Democrats in 2026", t: "Owners of the Bills and Sabres. In January 2026 Terry Pegula gave $138,600 to the Democratic State Committee (one of 16 max donors after Blakeman entered) and $18,000 to Hochul; Kim Pegula gave $18,000.", src: "https://www.wamc.org/2026-07-17/buffalo-bills-owners-stuff-hochul-campaign-coffers-after-stadium-support" },
    { n: "Anthony Constantino", r: ["alb"], lean: "Republican", t: "Sticker Mule CEO from Amsterdam; won the 2026 GOP primary and the NY-21 seat with Trump's endorsement.", src: "https://www.wamc.org/news/2026-11-06/gendebien-concedes-in-ny-21" },
    { n: "Tom Golisano", r: ["roc","buf"], lean: "Independent", t: "Paychex founder and former Sabres owner. Ran for governor three times (1994, 1998, 2002) on the Independence Party line. Pledged $360M to upstate nonprofits in 2024.", src: "https://wskg.org/2024-09-17/tom-golisano-gives-360-million-to-nonprofits-across-upstate-ny" },
    { n: "Carl Paladino", r: ["buf"], lean: "Republican", t: "Buffalo developer (Ellicott Development); 2010 Republican nominee for governor and a longtime GOP fundraiser in WNY." }
  ],

  // ---------------- BUSINESS ----------------
  business: {
    buf: { who: [{"n": "Buffalo Niagara Partnership", "role": "Regional chamber of commerce", "lead": "Grant Loomis, President & CEO (2026)", "web": "https://www.thepartnership.org", "src": "https://www.thepartnership.org/2026/07/07/grant-loomis-unifying-buffalo-niagara-in-one-direction/"}, {"n": "Community Foundation for Greater Buffalo", "role": "Community foundation", "lead": "Betsy Constantine, President & CEO (named 2022; not re-verified this pass)", "web": "https://www.cfgb.org", "src": "https://www.btpm.org/local/2022-04-29/constantine-named-new-president-ceo-of-community-foundation"}, {"n": "The John R. Oishei Foundation", "role": "Private foundation", "lead": "Christina Orsi, President", "web": "https://oishei.org", "src": "https://oishei.org/oishei-leaders-of-color-fellows/resource:new-leader-update/"}, {"n": "Ralph C. Wilson Jr. Foundation", "role": "Foundation created from Bills founder Ralph Wilson's estate", "lead": "President & CEO David Egner (previously led Detroit's Hudson-Webber Foundation for 19 years)", "web": "https://www.ralphcwilsonjrfoundation.org", "src": "https://www.ralphcwilsonjrfoundation.org/our-staff"}, {"n": "Buffalo Business First", "role": "Business newspaper", "lead": "Weekly; publishes the Power 250 and Book of Lists", "src": "https://www.lippes.com/insights/kevin-j-cross-named-among-buffalo-business-first-s-power-250-for-fifth-consecutive-year-3078"}], data: [["Labor statistics: Western New York (NYS DOL)", "https://dol.ny.gov/labor-statistics-western-new-york-region"], ["Census QuickFacts: Erie County", "https://www.census.gov/quickfacts/fact/table/eriecountynewyork,US/PST045222"], ["Erie County IDA (ECIDA): incentive deals and annual reports", "https://www.ecidany.com/documents/2025%20Board%20Documents/2025-YIR-low-rez.pdf"]],
      summary: "Health systems, banking and insurance anchor the economy, with advanced manufacturing (Moog, GM Tonawanda, Tesla), cross-border logistics and tourism around Niagara Falls. M&T Bank is the region's flagship public company; Delaware North, Rich Products and West Herr are major private ones.",
      industries: ["Health care", "Banking & insurance", "Advanced manufacturing", "Life sciences (Roswell Park, BNMC)", "Tourism & gaming", "Logistics & cross-border trade"],
      employers: [["Kaleida Health",9553,"Health system"],["Catholic Health System",7949,"Health system"],["M&T Bank",7938,"Bank · public"],["Tops Friendly Markets",4497,"Grocery"],["Walmart",4200,"Retail"],["People Inc.",4200,"Human services"],["Roswell Park",3945,"Cancer center"],["Moog Inc.",3500,"Aerospace · public"],["Wegmans",3500,"Grocery · private"],["Seneca Gaming",3100,"Gaming"],["GEICO",3100,"Insurance"],["General Motors",2713,"Auto mfg"],["Citigroup",2400,"Financial services"],["West Herr Automotive",2352,"Auto retail · private"],["Amazon",2200,"Fulfillment"],["Tesla",2064,"Manufacturing"]],
      empNote: "Full-time private employees; excludes government and universities.",
      empSrc: "https://buffaloniagara.org/wp-content/uploads/2026/01/major-employer_one4dko7s.idlk_.pdf"
    },
    roc: { who: [{"n": "Greater Rochester Chamber of Commerce", "role": "Regional chamber of commerce", "lead": "Bob Duffy, President & CEO", "web": "https://www.greaterrochesterchamber.com", "src": "https://www.greaterrochesterchamber.com/2026/07/14/greater-rochester-chamber-to-honor-faheem-masood-with-its-2026-golisano-philanthropy-award/"}, {"n": "Greater Rochester Enterprise (GRE)", "role": "Regional economic development (business attraction)", "lead": "Matt Hurlbutt, President & CEO", "web": "https://rochesterbiz.com", "src": "https://rbj.net/2026/06/04/gre-president-matt-hurlbutt-top-economic-developer/"}, {"n": "Rochester Area Community Foundation", "role": "Community foundation", "lead": "Simeon Banister, President & CEO (RBJ Power 100, 2026)", "web": "https://www.racf.org", "src": "https://rbj.net/2026/02/13/simeon-banister-6/"}, {"n": "United Way of Greater Rochester and the Finger Lakes", "role": "United Way", "lead": "Jaime Saunders, President & CEO", "src": "https://www.fingerlakesdailynews.com/?p=1799926"}, {"n": "Rochester Business Journal", "role": "Business newspaper", "lead": "Publishes the annual Power 100", "web": "https://rbj.net", "src": "https://rbj.net/2026/07/17/mitchell-s-nusbaum-10/"}], data: [["Labor statistics: Finger Lakes (NYS DOL)", "https://dol.ny.gov/labor-statistics-finger-lakes-region"], ["Census QuickFacts: Monroe County", "https://www.census.gov/quickfacts/geo/chart/monroecountynewyork/PST045221"], ["Monroe County IDA (COMIDA)", "https://www.monroecounty.gov/news-2022-02-15-comida"]],
      summary: "Eds and meds dominate: the University of Rochester is the region's largest employer by far. The old imaging trio (Kodak, Xerox, Bausch + Lomb) spun off an optics-photonics-imaging cluster. Food is a $10B industry led by Wegmans and Constellation Brands. Paychex and L3Harris are major tech and defense anchors; Corning Inc. and Cornell anchor the southern tier of the region.",
      industries: ["Health care & research", "Higher education", "Optics, photonics & imaging", "Food & beverage", "Defense electronics", "HR & business software", "Specialty glass (Corning)"],
      employers: [["University of Rochester",38565,"Education & health"],["Rochester Regional Health",19815,"Health system"],["Wegmans Food Markets",12768,"Grocery · private"],["RIT",4321,"Education"],["Paychex",4321,"HR software · public"],["L3Harris",3800,"Defense · public"],["Amazon (Rochester)",2670,"Fulfillment"],["Heritage Christian Services",2644,"Human services"],["Lifetime Healthcare (Excellus)",2242,"Health insurance"],["Tops Markets",2077,"Grocery"],["YMCA of Greater Rochester",2031,"Nonprofit"],["CooperVision",1686,"Contact lenses"],["Eastman Kodak",1300,"Imaging · public"],["Xerox (Webster)",1227,"Document tech · public"]],
      empNote: "Greater Rochester (GRE), updated Nov 2025. Ithaca/Elmira/Corning employers (Cornell, Corning Inc.) are not in this list.",
      empSrc: "https://rochesterbiz.com/wp-content/uploads/2025/11/Top-Employers-2025.pdf"
    },
    cny: { who: [{"n": "CenterState CEO", "role": "Chamber of commerce and economic development for Central NY", "lead": "Rob M. Simpson, President", "web": "https://centerstateceo.com", "src": "https://centerstateceo.com/news/centerstate-ceo-announces-new-senior-leadership-update"}, {"n": "Central New York Community Foundation", "role": "Community foundation", "lead": "Melanie Littlejohn, President & CEO (since 2024)", "web": "https://cnycf.org", "src": "https://cnycf.org/a-message-from-melanie-littlejohn-president-ceo"}, {"n": "United Way of Central New York", "role": "United Way", "lead": "Carrie Large, President & CEO", "src": "https://www.centerstateceo.com/our-members/member-news/united-way-central-new-york-appoints-carrie-large-new-president-and-ceo"}, {"n": "CNY Business Journal", "role": "Business newspaper", "lead": "Publishes the annual Book of Lists", "web": "https://www.cnybj.com", "src": "https://www.dmcpas.com/news/dannible-mckee-secures-top-spot-as-1-cpa-firm-in-central-new-york-for-second-consecutive-year/"}], data: [["Labor statistics: Central New York (NYS DOL)", "https://dol.ny.gov/labor-statistics-central-new-york-region"], ["Census QuickFacts: Onondaga County", "https://www.census.gov/quickfacts/geo/chart/onondagacountynewyork/PST045221"], ["Onondaga County IDA: State Comptroller audit of project approvals", "https://www.osc.ny.gov/local-government/audits/industrial-development-agency/2019/11/01/onondaga-county-industrial-development-agency-project"]],
      summary: "SUNY Upstate and Syracuse University lead a classic eds-and-meds economy, with defense electronics (Lockheed Martin, RTX) and specialty manufacturing (Tessy Plastics, Stickley). Micron's planned four-fab campus in Clay is the largest private investment in state history and is reshaping housing, workforce and infrastructure plans.",
      industries: ["Health care", "Higher education", "Defense & radar", "Semiconductors (Micron)", "Specialty manufacturing", "Utilities (National Grid)"],
      employers: [["SUNY Upstate Medical University",11725,"Health & education"],["Syracuse University",5999,"Education"],["St. Joseph's Health",3977,"Health system"],["Crouse Health",3500,"Health system"],["Diocese of Syracuse",3493,"Religious"],["Wegmans",3320,"Grocery · private"],["Lockheed Martin",2700,"Defense · public"],["National Grid",2634,"Utility"],["Loretto",2500,"Senior care"],["Tessy Plastics",1900,"Manufacturing · private"],["Syracuse VA",1700,"Federal health"],["RTX (Raytheon)",1300,"Defense · public"]],
      empNote: "Onondaga County only.",
      empSrc: "https://onondaga.gov/about/major-employers/"
    },
    alb: { who: [{"n": "Capital Region Chamber", "role": "Regional chamber of commerce", "lead": "Mark N. Eagan, President & CEO", "web": "https://capitalregionchamber.com", "src": "https://capitalregionchamber.com/?p=1316768"}, {"n": "Center for Economic Growth (CEG)", "role": "Regional economic development", "lead": "Mark Eagan, President & CEO; Heather McDaniel, Chief Economic Development Officer (2025)", "web": "https://www.ceg.org", "src": "https://www.ceg.org/articles/category/general/"}, {"n": "Community Foundation for the Greater Capital Region", "role": "Community foundation", "lead": "John Eberle, President & CEO", "web": "https://cfgcr.org", "src": "https://cfgcr.org/wp-content/uploads/1-2025-26-Leadership.pdf"}, {"n": "Albany Business Review", "role": "Business newspaper", "lead": "Publishes the largest law and accounting firm lists", "src": "https://www.barclaydamon.com/news/barclay-damon-ranked-second-in-albany-business-review-largest-law-firms-in-the-albany-area-list-for-2026"}], data: [["Labor statistics: Capital Region (NYS DOL)", "https://dol.ny.gov/labor-statistics-capital-region"], ["Census QuickFacts: Albany County", "https://www.census.gov/quickfacts/albanycountynewyork"], ["Albany County IDA and Capital Resource Corporation", "https://www.albanycountyny.gov/business/industrial-development-agency-capital-resource-corporation/-folder-3783"]],
      summary: "State government is the largest employer, with health care (Albany Med, St. Peter's) close behind. A tech corridor runs from Albany NanoTech to GlobalFoundries in Malta, now set for two more fabs. GE's Schenectady roots continue in GE Vernova, and Regeneron, Plug Power and Stewart's Shops round out the private side. Region of 1.12M people with 3.3% unemployment (2025).",
      industries: ["State government", "Health care", "Semiconductors", "Life sciences (12,500 jobs)", "Software & gaming (9,000)", "Clean energy (8,300)", "Tourism (Saratoga, Lake George, Adirondacks)"],
      employers: [["New York State government",null,"Public"],["Albany Med Health System",null,"Health system"],["St. Peter's Health Partners",null,"Health system"],["GlobalFoundries",null,"Semiconductors · public"],["GE Vernova / GE Aerospace",null,"Energy & aerospace · public"],["Regeneron",null,"Biotech · public"],["Knolls Atomic Power Lab",null,"Naval reactors"],["CDPHP",null,"Health insurance"],["Hannaford",null,"Grocery"],["Stewart's Shops",null,"Convenience · private"],["Plug Power",null,"Hydrogen · public"]],
      empNote: "CEG lists major employers without headcounts.",
      empSrc: "https://www.ceg.org/wp-content/uploads/2026/04/Capital-Region-Economic-Profile-2026-Albany_NY.pdf"
    }
  },

  // ---------------- FAITH ----------------
  faith: {
    buf: [
      {"g": "asian", "n": "Asian American Buffalo", webNote: "Community profile; no single website", "lead": "Community profile", "t": "23,387 Asian residents in 2020 (8.4% of the city), up 141% since 2010. Indian, Burmese, Bangladeshi and Chinese communities drove the growth.", "src": "https://www.aafederation.org/research/buffalo-city-demographic-brief/"},
      {"g": "asian", "n": "Hindu Cultural Society of Western New York", webNote: "No public website found", "lead": "Getzville (Amherst)", "t": "Hindu religious, cultural and educational programs, including the region's large Diwali celebrations. About $1.07M in assets (FY2025 IRS filing).", "src": "https://www.causeiq.com/organizations/hindu-cultural-society-of-western-new-york,161133684/"},
      {"g": "asian", "n": "Burmese community", web: "https://burmese-community-services-inc.mailchimpsites.com/", webNote: "Burmese Community Services; listed by a directory; not opened", "lead": "West Side · Burmese Community Services (Steven Sanyu)", "t": "About 10,000 people from at least eight ethnic groups, including Karen, Karenni, Chin, Mon and Shan. Most are Christian or Buddhist; Rohingya Muslims worship at East Side mosques.", "src": "https://www.btpm.org/2026-03-23/diversity-a-strength-among-buffalos-burmese"},
      {"g": "asian", "n": "Bangladeshi community", webNote: "Community profile; no single website", "lead": "Broadway-Fillmore", "t": "A fast-growing, largely Muslim community on the East Side. It has built its own groceries, banquet halls and mosques, often in former churches and stores, such as the market and hall at 841 Broadway.", "src": "https://www.wkbw.com/news/local-news/buffalo/we-are-building-buffalo-growing-bangladeshi-community-shares-plans-for-future"},
      { n: "Catholic Diocese of Buffalo", rel: [{"n": "Catholic Charities of Buffalo", "note": "The diocese's social-services agency, headquartered at 741 Delaware Ave.", "web": "https://ccwny.org", "src": "https://ccwny.org/locations/"}], web: "https://www.buffalodiocese.org", lead: "Bishop Michael Fisher", t: "Eight WNY counties. In Chapter 11 since 2020; a $150M settlement covers 800+ abuse claims and is paired with parish mergers.", src: "https://www.bishop-accountability.org/2026/04/diocese-revises-parish-contributions/" },
      { n: "Our Lady of Victory Basilica, Lackawanna", rel: [{"n": "Our Lady of Victory Homes of Charity · Baker Victory Services · OLV Institutions", "note": "Father Baker's charities. The Adams family gave $2.25M in 2017, the largest private gift in OLV's history, toward a $12M campaign that also funds Baker's canonization cause.", "src": "https://www.btpm.org/local/2017-07-19/record-gift-to-our-lady-of-victory-includes-cash-for-father-baker-sainthood-pitch"}], web: "https://www.fatherbaker.org", webNote: "Basilica and Father Baker shrine site", lead: "Legacy of Fr. Nelson Baker", t: "Built by Father Baker, whose orphanage and charities made him WNY's best-known priest; his canonization cause is open." },
      { n: "Episcopal Diocese of Western New York", web: "https://episcopalwny.org", lead: "Bishop search underway", t: "Electing its 12th bishop on May 1, 2027. St. Paul's Cathedral downtown dates to 1851.", src: "https://episcopalwny.org/bishop-search/" },
      { n: "Buffalo Jewish Federation", rel: [{"n": "JCC of Greater Buffalo", "note": "Shares space with the Federation since 2012. Its Getzville building is the Benderson Family Building (Nathan Benderson's $1M gift, 1983; later $2M for renovation); the Delaware Ave. building is the Holland Family Building (Ann Holland Cohn, $1M, 1995).", "web": "https://www.jccbuffalo.org", "src": "https://jewishbuffalohistory.org/agencies/jcc/"}], web: "https://buffalojewishfederation.org", lead: "CEO Robert M. Goldberg", t: "Central fundraising and planning body for Jewish Buffalo.", src: "https://www.jewishfederations.org/fedworld/buffalos-jewish-federation-announces-robert-m-goldberg-as-its-next-ceo" },
      { n: "Chautauqua Institution", rel: [{"n": "Chautauqua Foundation", "note": "The Institution's philanthropic arm; its $103.5M Promise Campaign (ended 2016) drew nearly 7,000 donors, with named endowments from Emily and Richard Smucker, Susan and Jack Turben, and the McCredie family. Board chair: Cathy Bonner.", "web": "https://www.chq.org/foundation/history-mission/", "src": "https://chq.org/chautauqua-foundation/chautauqua-foundation-announces-conclusion-of-successful-103-5-million-promise-campaign"}], web: "https://chq.org", lead: "Chautauqua County", t: "Founded 1874 as a Methodist training camp for Sunday school teachers; now a summer center for religion, arts and public affairs." },
      { n: "Lily Dale Assembly", web: "https://www.lilydaleassembly.org", webNote: "Listed by a directory; not opened", lead: "Chautauqua County", t: "World's largest Spiritualist community, organized in 1879." }
    ],
    roc: [
      {"g": "asian", "n": "Hindu Temple of Rochester", web: "https://hindutempleofrochester.com", webNote: "Listed by a directory; not opened", "lead": "Founded 1975", "t": "Started in homes, the UR Interfaith Chapel and the India Community Center. Its own building opened in 1993, with shrines to Krishna, Rama and Ganesha, and has kept expanding.", "src": "https://digrocreligions.org/classroom/hindu-temple/"},
      {"g": "asian", "n": "Gurdwara of Rochester", webNote: "No public website found", "lead": "Sikh · c. 1974", "t": "The first gurdwara in upstate New York and the second in the state after NYC. It began with Sunday services in members' homes, grew to hundreds of families and marked 50 years in 2024.", "src": "https://spectrumlocalnews.com/nys/rochester/news/2024/06/02/gurdwara-of-rochester-celebrate-its-50th-year-"},
      {"g": "asian", "n": "Rochester Zen Center", web: "https://rzc.org", "lead": "Founded 1966 by Philip Kapleau", "t": "One of the oldest and most influential Zen centers in the U.S. Its founder wrote The Three Pillars of Zen. It runs a rural retreat at Chapin Mill in Batavia.", "src": "https://www.britannica.com/topic/Rochester-Zen-Center"},
      {"g": "asian", "n": "Namgyal Monastery Institute of Buddhist Studies", rel: [{"n": "Dalai Lama Library and Learning Center", "note": "A 9,240-sq-ft library and learning center with a $5M fundraising goal (announced 2021); ground was broken April 29, 2022.", "src": "https://namgyal.org/blogs/news/buddha-buzz-weekly-ithaca-s-namgyal-monastery-will-build-the-first-dalai-lama-library-and-learning-center-tricycle"}], web: "https://namgyal.org", "lead": "Ithaca · founded 1992", "t": "The North American branch of the Dalai Lama's personal monastery, founded on his advice, with monks rotating in from Dharamsala. Its Tibetan-style temple is Dü Khor Choe Ling. Ithaca also has a Tibetan resettlement community.", "src": "https://en.wikipedia.org/wiki/Namgyal_Monastery_Institute_of_Buddhist_Studies"},
      { n: "Catholic Diocese of Rochester", rel: [{"n": "Catholic Charities Family & Community Services", "note": "A member of Catholic Charities of the Diocese of Rochester: 1,000+ staff and volunteers, 80+ programs, 32 locations, since 1917.", "web": "https://www.fcscharities.org", "src": "https://www.fcscharities.org/about/"}], web: "https://www.dor.org", lead: "Bishop John S. Bonnici (named Jan 2026)", t: "Twelve counties over 7,107 sq mi. Succeeded Bishop Salvatore Matano, who led from 2014.", src: "https://www.usccb.org/news/2026/pope-leo-xiv-accepts-resignation-bishop-salvatore-matano-diocese-rochester-appoints" },
      { n: "Jewish Federation of Greater Rochester", rel: [{"n": "Jewish Federation (site) · Jewish Family Services · JCC of Greater Rochester", "note": "The Federation runs Jewish Family Services and a foundation and legacy-giving program; the JCC is a partner agency.", "web": "https://www.jewishrochester.org", "src": "https://www.jewishrochester.org/foundation--legacy-giving"}], webNote: "Website not confirmed this pass", lead: "Brighton/Pittsford core", t: "Temple B'rith Kodesh (founded 1848) is among the oldest Reform congregations in the U.S." },
      { n: "Islamic Center of Rochester", webNote: "Website not confirmed this pass", lead: "West Henrietta", t: "A principal mosque and community center for the Rochester area.", src: "https://archnet.org/sites/10607" },
      { n: "Hill Cumorah & Sacred Grove", rel: [{"n": "The Church of Jesus Christ of Latter-day Saints", "note": "Owns and runs the site. After ending the Hill Cumorah Pageant (1935–2019), it removed 23 buildings, reforested about 400,000 sq ft and renovated the visitors' center; Elder David A. Bednar rededicated it on Sept. 21, 2025.", "src": "https://www.deseret.com/faith/2025/08/27/church-to-rededicate-hill-cumorah-historic-site-after-efforts-to-restore-renovate-reforest"}], web: "https://churchofjesuschrist.org/learn/locations/hill-cumorah-visitors-center", webNote: "Church of Jesus Christ visitors' center page", lead: "Palmyra / Manchester", t: "Where Joseph Smith said he received the Book of Mormon in the 1820s; birthplace of the Latter-day Saint movement." },
      { n: "Hydesville (Fox sisters)", webNote: "Historic site; no website of its own", lead: "Wayne County", t: "The 1848 \"rappings\" of Kate and Margaret Fox launched American Spiritualism." },
      { n: "First Unitarian Church", web: "https://rochesterunitarian.org", lead: "Rochester", t: "Louis Kahn's 1962 building; the congregation traces to abolitionist and suffragist circles of the 1800s." }
    ],
    cny: [
      {"g": "asian", "n": "Hindu Mandir of Central New York", webNote: "No public website found", "lead": "Liverpool · since mid-1990s", "t": "On the northwest shore of Onondaga Lake. Dedicated to Sri Lakshmi, with a full-time priest. A Jain community also gathers in Liverpool.", "src": "https://pluralismarchive.hsites.harvard.edu/city-profile-syracuse-ny"},
      {"g": "asian", "n": "Sikh Foundation of Syracuse", webNote: "No public website found", "lead": "Sikh", "t": "The Syracuse Sikh community runs Khanda Camp, a summer camp for Sikh youth that uses the nearby Adirondacks.", "src": "https://pluralismarchive.hsites.harvard.edu/sikh-foundation-syracuse.md"},
      {"g": "asian", "n": "Chua Di Lac", webNote: "No public website found", "lead": "Vietnamese Buddhist · Syracuse", "t": "At the southeastern tip of Onondaga Lake; draws hundreds from across the Northeast each July for Vu Lan (Parents' Day). Syracuse also resettled refugees from Burma, Cambodia and Vietnam.", "src": "https://pluralismarchive.hsites.harvard.edu/city-profile-syracuse-ny"},
      {"g": "asian", "n": "Utica's refugee faith communities", webNote: "Community profile; no single website", "lead": "Utica", "t": "Seventy-five Cambodian families built Wat Satheatak Uticaram, with metalwork shipped from Cambodia; Vietnamese refugees built their own temple. About 2,000 Burmese, mostly Karen Christians, settled through The Center (formerly the Mohawk Valley Resource Center for Refugees).", "src": "https://tricycle.org/magazine/rustbelt-dharma/"},
      { n: "Catholic Diocese of Syracuse", rel: [{"n": "Catholic Charities of the Diocese of Syracuse", "note": "Michael Melara is CEO; Catholic Charities of Onondaga County is its largest agency.", "web": "https://www.ccsyrdio.org", "src": "https://thecatholicsun.com/melara-appointed-ceo-diocese-syracuse-catholic-charities-inc/"}], web: "https://syrdio.org", webNote: "Named by the diocesan newspaper; not opened", lead: "Bishop Douglas J. Lucia", t: "Seven counties. Exited bankruptcy Feb 2026 with a $176M survivor trust. The diocese is Onondaga County's fifth-largest employer.", src: "https://catholicreview.org/diocese-of-syracuse-wraps-176-million-bankruptcy-settlement-in-journey-of-reparation/" },
      { n: "Islamic Society of Central New York", web: "https://iscnyonline.org", webNote: "Found by redirect; not opened", lead: "Comstock Ave, Syracuse", t: "Founded 1981; serves an estimated 15,000–20,000 Muslims and runs a full-time school and cemetery.", src: "https://wiki.krisyotam.com/content/wikipedia_en_all_nopic_2026-03/Islamic_Society_of_Central_New_York" },
      { n: "Onondaga Nation", web: "https://www.onondaganation.org", lead: "Council of Chiefs", t: "Keepers of the Central Fire of the Haudenosaunee Confederacy; the Longhouse tradition continues south of Syracuse." },
      { n: "Wesleyan Chapel, Seneca Falls", web: "https://www.nps.gov/wori/learn/historyculture/wesleyan-chapel.htm", webNote: "Women's Rights National Historical Park (NPS)", lead: "Women's Rights NHP", t: "Site of the 1848 Seneca Falls Convention." },
      { n: "Oneida Community", web: "https://www.oneidacommunity.org", webNote: "Oneida Community Mansion House", lead: "Oneida", t: "John Humphrey Noyes's perfectionist commune (1848–1881), which became Oneida Ltd. silverware." }
    ],
    alb: [
      {"g": "asian", "n": "Albany Hindu Temple", web: "https://www.hindutemplealbany.org", "lead": "Loudonville · founded 1976", "t": "The Hindu Temple Society of the Capital District, with a Cultural Center added in 2007. One temple serves many traditions, with shrines to Ganesha, Shiva, Lakshmi Narayana, Shrinathji, Swaminarayan, Iyyappa and Mahavira.", "src": "https://www.hindutemplealbany.org/about-us/"},
      {"g": "asian", "n": "Chinese community", web: "https://cccalbany.wildapricot.org", webNote: "Chinese Community Center", "lead": "Since 1877", "t": "Albany's first Chinese laundry opened in 1877. Today's anchors are the Chinese Community Center (1973, about 400 families, Chinese school), the Taiwanese American Association (1971), the Chinese American Alliance (1980s) and the Chinese Christian Church of Greater Albany.", "src": "https://considerthesourceny.org/using-primary-sources/legacies/chinese-legacies/capital-district/capital-district-chinese-history"},
      {"g": "asian", "n": "New Americans in the Capital Region", webNote: "Community profile; no single website", "lead": "Community profile", "t": "85,903 foreign-born residents (8% of the region) in 2023, up about 29% since 2010. India and China are among the leading countries of birth, along with Guyana, the Philippines and Pakistan.", "src": "https://dos.ny.gov/snapshot-new-americans-communities-2025-capital-region"},
      { n: "Catholic Diocese of Albany", rel: [{"n": "Catholic Charities of the Diocese of Albany", "note": "The diocese's social-services network, with agencies organized by county.", "web": "https://ccrcda.org", "src": "https://ccrcda.org/about/overview"}], web: "https://www.rcda.org", lead: "Bishop Mark O'Connell (since late 2025)", t: "Fourteen counties. Reached a $148M survivor settlement in March 2026; succeeded Bishop Edward Scharfenberger.", src: "https://spectrumlocalnews.com/nys/capital-region/public-safety/2026/03/27/albany-diocese-clergy-abuse-settlement" },
      { n: "Cathedral of the Immaculate Conception", rel: [{"n": "Roman Catholic Diocese of Albany", "note": "The cathedral is the seat of the Bishop of Albany.", "web": "https://www.rcda.org", "src": "https://cathedralic.com/?p=2578"}], web: "https://cathedralic.com", lead: "Albany", t: "Gothic Revival cathedral dedicated in 1852, beside the Empire State Plaza." },
      { n: "National Shrine of Our Lady of Martyrs", webNote: "Website not confirmed this pass", lead: "Auriesville", t: "Honors Jesuit martyrs Isaac Jogues, René Goupil and Jean de Lalande, killed at Ossernenon in the 1640s." },
      { n: "Watervliet Shaker Historic District", web: "https://home.shakerheritage.org", webNote: "Shaker Heritage Society", lead: "Colonie", t: "First American Shaker settlement (1776) and burial place of founder Mother Ann Lee." }
    ]
  },

  // ---------------- CULTURE (arts institutions, private schools, clubs) ----------------
  // k: Music | Festivals & summer | Theater & performing arts | Museums & visual arts | Private schools | Clubs: golf, city & yacht
  culture: {
    buf: [
      {"k": "Music", "n": "Buffalo Philharmonic Orchestra", "lead": "Music Director JoAnn Falletta (contract through 2029) · President & Executive Director Jennifer Barbee (from Sept 1, 2026, succeeding Daniel Hart after 23 years)", "t": "Plays at Kleinhans Music Hall, the 1940 Saarinen-designed hall. The 2026-27 season opened with Lang Lang and a Danielpour world premiere.", "src": "https://www.opus3artists.com/buffalo-philharmonic-orchestra-extends-joann-fallettas-contract-as-music-director-through-2029/", "web": "https://bpo.org", "size": "Home hall: Kleinhans, 2,400 seats", "sizeSrc": "https://kleinhansbuffalo.org/?p=52", "src2": "https://bpo.org/wp-content/uploads/2026/07/26-BPO-Names-New-Executive-Leader.pdf", "rel": [{"n": "Kleinhans Music Hall: \"Keeping it Modern\" campaign", "note": "$18M campaign to restore the BPO's home hall, goal reached. $1M+ donors: New York State, City of Buffalo, The Cullen Foundation of WNY, The Walter E. Schmid Family Foundation Charitable Trust; Erie County $500K+.", "web": "https://kleinhansbuffalo.org", "src": "https://kleinhansbuffalo.org/?p=6554"}]},
      {"k": "Museums & visual arts", "n": "Buffalo AKG Art Museum", "lead": "Jillian Jones, executive director · Cathleen Chaffee, artistic director (from Nov 1, 2026)", "t": "One of the country's leading modern and contemporary collections. Janne Sirén led it 2013–2026, through the $230M campaign behind the 2023 expansion.", "src": "https://www.btpm.org/local/2026-07-24/akg-announces-new-leadership-names-co-directors-for-first-time", "web": "https://buffaloakg.org", "rel": [{"n": "Jeffrey Gundlach", "note": "Buffalo-born bond investor; $42.5M gift in Sept 2016 toward the expansion, and the museum took his name. The Ralph C. Wilson Jr. Foundation gave $6M to the same campaign (Nov 2016).", "src": "https://www.bloomberg.com/news/articles/2016-09-23/gundlach-gives-42-5-million-to-buffalo-s-albright-knox-gallery"}]},
      {"k": "Museums & visual arts", "n": "Burchfield Penney Art Center", "lead": "Buffalo State", "t": "Devoted to the art of Western New York and painter Charles Burchfield.", "web": "https://burchfieldpenney.org"},
      {"k": "Theater & performing arts", "n": "Shea's Performing Arts Center", "lead": "President & CEO Brian Higgins", "t": "The 1926 movie palace hosts Broadway tours. A $34.5M addition is due at the end of 2027.", "src": "https://www.buffalorising.com/2026/11/sheas-expansion-hits-milestone/", "web": "https://www.sheas.org", "size": "3,019 seats", "sizeSrc": "https://en.wikipedia.org/wiki/Shea%27s_Performing_Arts_Center"},
      {"k": "Festivals & summer", "n": "Chautauqua Institution", "lead": "Chautauqua County", "t": "A nine-week summer season of orchestra, opera, theater, dance and lectures since 1874.", "web": "https://chq.org", "size": "Amphitheater: about 4,400 seats", "sizeSrc": "https://chqdaily.com/2017/06/new-amp-welcomes-chautauquas-2017-season/"},
      {"k": "Private schools", "n": "Nichols School", "lead": "Interim Head Scott Reisinger (from July 2026)", "t": "Coed day school founded in 1892. Head of School Chris Burner died in March 2026 after seven years; a search for a permanent head runs over the next one to two years.", "src": "https://www.nicholsschool.org/news-detail?pk=1627010", "web": "https://www.nicholsschool.org", "size": "596 students (NCES, 2021–22)", "sizeSrc": "https://projects.propublica.org/private-school-demographics/schools/nichols-school-00937745"},
      {"k": "Private schools", "n": "Buffalo Seminary", "lead": "Head of School Blair Parker (since 2024)", "t": "Girls' day school founded in 1851.", "src": "https://www.audacy.com/wben/news/local/buffalo-seminary-names-new-head-of-school", "web": "https://www.buffaloseminary.org", "size": "162 students (NCES, 2021–22)", "sizeSrc": "https://projects.propublica.org/private-school-demographics/schools/buffalo-seminary-00939414"},
      {"k": "Private schools", "n": "Elmwood Franklin School", "lead": "Head of School Johnathan Letcher (16th head, 2026)", "t": "Coed elementary and middle school in North Buffalo.", "src": "https://www.elmwoodfranklin.org/school-leadership.html", "web": "https://www.elmwoodfranklin.org", "size": "342 students (NCES via Private School Review)", "sizeSrc": "https://privateschoolreview.com/elmwood-franklin-school-profile"},
      {"k": "Private schools", "n": "Canisius High School", "lead": "President Fr. David Ciancimino, S.J.", "t": "Jesuit college-prep school for boys, founded in 1870.", "web": "https://www.canisiushigh.org", "size": "878 students (NCES via Private School Review)", "sizeSrc": "https://privateschoolreview.com/canisius-high-school-profile"},
      {"k": "Private schools", "n": "St. Joseph's Collegiate Institute", "lead": "Christian Brothers · Tonawanda", "t": "Catholic college-prep school for boys.", "web": "https://www.sjci.com", "size": "650 students (school's Fast Facts)", "sizeSrc": "https://www.sjci.com/apps/pages/fastfacts"},
      {"k": "Private schools", "n": "Nardin Academy", "lead": "Catholic · Buffalo", "t": "Catholic school with a coed elementary program and a girls' high school.", "web": "https://nardin.org", "size": "492 students in the high school listing (Private School Review)", "sizeSrc": "https://www.privateschoolreview.com/nardin-academy-profile"},
      {"k": "Clubs: golf, city & yacht", "n": "The Buffalo Club", "lead": "Delaware Avenue", "t": "The city's oldest private club, founded in 1867; Millard Fillmore was its first president.", "web": "https://www.thebuffaloclub.org", "size": "$9.4M annual revenue (IRS Form 990, FY Dec 2024)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/160365760"},
      {"k": "Clubs: golf, city & yacht", "n": "Saturn Club", "lead": "Delaware Avenue", "t": "Social club founded in 1885.", "web": "https://saturnclub.org", "size": "$1.9M annual revenue (Form 990, FY Oct 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/160623120"},
      {"k": "Clubs: golf, city & yacht", "n": "The Park Country Club", "lead": "Amherst", "t": "Founded 1903, with a Colt & Alison course; hosted the 1934 PGA Championship.", "src": "https://en.wikipedia.org/wiki/The_Park_Country_Club", "web": "https://parkclub.org", "size": "$6.4M annual revenue (Form 990, FY Jan 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/160582510"},
      {"k": "Clubs: golf, city & yacht", "n": "Country Club of Buffalo", "lead": "Williamsville", "t": "Founded 1889; hosted the 1912 U.S. Open at its earlier site. Its Donald Ross course in Williamsville opened in 1926–27.", "web": "https://ccofbuffalo.org", "size": "$11.8M annual revenue (Form 990, FY Apr 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/160394390"},
      {"k": "Clubs: golf, city & yacht", "n": "Buffalo Yacht Club", "lead": "Buffalo waterfront", "t": "One of the oldest yacht clubs in the U.S.", "size": "$2.3M annual revenue (Form 990, FY Sep 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/160368750"}
    ],
    roc: [
      {"k": "Music", "n": "Eastman School of Music", "lead": "University of Rochester", "t": "Founded by George Eastman in 1921 and one of the leading U.S. conservatories; Kodak Hall at Eastman Theatre is the region's main concert hall.", "web": "https://www.esm.rochester.edu", "size": "Kodak Hall: 2,250 seats", "sizeSrc": "https://www.fisherdachs.com/portfolio/university-of-rochester-eastman-school-of-music-kodak-theater-renovation/"},
      {"k": "Music", "n": "Rochester Philharmonic Orchestra", "lead": "Music Director Andreas Delfs · President Tonya McBride-Robles", "t": "Delfs received a three-year extension in September 2026.", "src": "https://www.whec.com/top-news/rpo-announces-2026-27-season-new-president-and-contract-extension-for-music-director/", "web": "https://rpo.org", "size": "Home hall: Kodak Hall at Eastman Theatre, 2,250 seats", "sizeSrc": "https://www.fisherdachs.com/portfolio/university-of-rochester-eastman-school-of-music-kodak-theater-renovation/", "rel": [{"n": "RPO 100 Centennial Campaign", "note": "$50M goal, running to 2027; more than $25M pledged as of May 2024. Announced by board chair Ross Lanzafame.", "src": "https://rpo.org/news/rpo-halfway-to-50-million-rpo-100-centennial-campaign-goal/"}]},
      {"k": "Festivals & summer", "n": "Rochester International Jazz Festival", "lead": "Downtown Rochester, June", "t": "Nine days of ticketed and free shows; one of the largest jazz festivals in North America.", "src": "https://rochesterbeacon.com/2026/06/20/a-borderless-start-to-the-2026-jazz-fest/", "web": "https://rochesterjazz.com", "webNote": "listed by a directory; not opened"},
      {"k": "Museums & visual arts", "n": "Memorial Art Gallery", "lead": "University of Rochester", "t": "Rochester's art museum, now building an endowment to make admission free, helped by a $2M gift in 2026.", "src": "https://rbj.net/2026/03/12/memorial-art-gallery-2m-free-admission-gift/", "web": "https://mag.rochester.edu"},
      {"k": "Museums & visual arts", "n": "George Eastman Museum", "lead": "Director Bruce Barnes · East Avenue", "t": "The world's oldest photography museum and a major film archive, in George Eastman's mansion.", "web": "https://www.eastman.org"},
      {"k": "Museums & visual arts", "n": "Strong National Museum of Play", "lead": "President & CEO Steve Dubnik", "t": "Home of the National Toy Hall of Fame and the World Video Game Hall of Fame; opened a bigger play area at the airport in August 2026.", "src": "https://www.monroecounty.gov/news-2026-08-31-play", "web": "https://www.museumofplay.org"},
      {"k": "Museums & visual arts", "n": "Corning Museum of Glass", "lead": "President Jessica Levin Martinez (since Feb 2026)", "t": "The world's leading glass museum, marking its 75th year in 2026.", "src": "https://www.craftinamerica.org/blog/corning-museum-of-glass-celebrates-75-years-with-events-throughout-2026/", "web": "https://www.cmog.org", "webNote": "listed by a directory; not opened"},
      {"k": "Theater & performing arts", "n": "Geva Theatre", "lead": "Executive Director James Haskins · interim Artistic Director Mark Cuddy (from Jan 2027)", "t": "Rochester's largest professional theater; searching for a new artistic director.", "src": "https://rochesterbeacon.com/2026/11/11/cuddy-to-return-as-geva-interim-artistic-director", "web": "https://gevatheatre.org", "size": "Wilson Stage 519 seats · Fielding Stage 180", "sizeSrc": "https://gevatheatre.org/space-rentals/"},
      {"k": "Private schools", "n": "McQuaid Jesuit", "lead": "President Stephen Salluzzo", "t": "Jesuit school for boys, grades 6–12, founded 1954 in Brighton. 745 students; 2025–26 tuition $18,265.", "src": "https://mcquaid.org/wp-content/uploads/2025/09/2025-2026-profile-E-Version.pdf", "web": "https://mcquaid.org", "size": "745 students (school profile, 2025–26)", "sizeSrc": "https://mcquaid.org/wp-content/uploads/2025/09/2025-2026-profile-E-Version.pdf"},
      {"k": "Private schools", "n": "Allendale Columbia School", "lead": "Head of School Shannon Baudo", "t": "Coed independent day school, PreK–12, in Pittsford.", "src": "https://www.allendalecolumbia.org/about/school-leadership", "web": "https://www.allendalecolumbia.org", "size": "323 students (NCES via MySchoolScout)", "sizeSrc": "https://myschoolscout.com/schools/ny/allendale-columbia-school-pss-00939356/"},
      {"k": "Private schools", "n": "The Harley School", "lead": "Head of School Ryan Kimmet (Harley '95)", "t": "Coed independent day school, nursery–12, in Brighton.", "src": "https://www.harleyschool.org/?p=61682", "web": "https://www.harleyschool.org", "size": "463 students (NCES via MySchoolScout)", "sizeSrc": "https://myschoolscout.com/schools/ny/the-harley-school-pss-00939403/"},
      {"k": "Private schools", "n": "Aquinas Institute", "lead": "President David Eustis", "t": "Catholic coed school, grades 6–12, founded 1902.", "src": "https://www.wxxinews.org/post/aquinas-institute-names-new-president", "web": "https://aquinasinstitute.com", "size": "775 students (NCES, 2021–22)", "sizeSrc": "https://projects.propublica.org/private-school-demographics/districts/rochester-city-school-district-3624750"},
      {"k": "Private schools", "n": "Our Lady of Mercy School for Young Women", "lead": "Brighton", "t": "Catholic girls' school, grades 6–12.", "web": "https://www.mercyhs.com", "size": "540 students (school website)", "sizeSrc": "https://www.mercyhs.com/admissions"},
      {"k": "Private schools", "n": "Bishop Kearney", "lead": "Irondequoit", "t": "Catholic coed school, grades 6–12.", "web": "https://bkhs.org", "size": "390 students (NCES, 2021–22)", "sizeSrc": "https://projects.propublica.org/private-school-demographics/schools/bishop-kearney-high-school-00929483"},
      {"k": "Clubs: golf, city & yacht", "n": "Oak Hill Country Club", "lead": "President Ron Billitier · Pittsford · founded 1901", "t": "Host of four PGA Championships, most recently in 2023, and named host of a fifth in 2035.", "src": "https://rochesterbiz.com/oak-hill-country-club-will-host-a-fifth-pga-championship-in-2035/", "web": "https://oakhillcc.com", "size": "$20.5M annual revenue (Form 990, FY Dec 2024)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/160574660"},
      {"k": "Clubs: golf, city & yacht", "n": "Country Club of Rochester", "lead": "Brighton/Pittsford", "t": "Founded by Genesee Valley Club members; Donald Ross course. Hosted the first USGA Women's Open (1953) and the 1973 Women's Open.", "src": "https://en.wikipedia.org/wiki/Country_Club_of_Rochester", "web": "http://www.ccrochester.org", "webNote": "listed by a directory; not opened", "size": "$11.3M annual revenue (Form 990, FY Mar 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/160394400"},
      {"k": "Clubs: golf, city & yacht", "n": "Monroe Golf Club", "lead": "Pittsford", "t": "Donald Ross course opened 1924; home of the Monroe Invitational amateur since 1937, where a 17-year-old Tiger Woods reached the 1993 semifinals.", "src": "https://en.wikipedia.org/wiki/Monroe_Golf_Club", "web": "http://www.monroegolfclub.com", "webNote": "listed by a directory; not opened", "size": "$9.9M annual revenue (Form 990, FY Dec 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/160557750"},
      {"k": "Clubs: golf, city & yacht", "n": "Genesee Valley Club", "lead": "East Avenue", "t": "Rochester's leading downtown social club, founded in 1885.", "web": "https://www.gvalleyclub.org", "size": "$1.9M annual revenue (Form 990, FY Feb 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/160446600"},
      {"k": "Clubs: golf, city & yacht", "n": "Rochester Yacht Club", "lead": "Charlotte", "t": "Lake Ontario yacht club founded in 1877; hosts major regattas.", "web": "https://rochesteryc.com", "size": "$3.5M annual revenue (Form 990, FY Nov 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/160613575"}
    ],
    cny: [
      {"k": "Music", "n": "The Syracuse Orchestra (formerly Symphoria)", "lead": "Music Director Austin Chanu (from July 2026)", "t": "Chanu, a former Philadelphia Orchestra assistant conductor trained at Eastman, was chosen after a two-year search to succeed Lawrence Loh; his first concert as music director was Oct. 17, 2026.", "src": "https://cnycentral.com/news/local/austin-chanu-selected-syracuse-orchestras-new-music-director-composer-korea-philadelphia-qatar", "web": "https://experiencesymphoria.org"},
      {"k": "Festivals & summer", "n": "The Glimmerglass Festival", "lead": "Cooperstown", "t": "One of the country's leading summer opera festivals, now in its second half-century.", "src": "https://glimmerglass.org/festivals/2026-festival/", "web": "https://glimmerglass.org", "size": "Alice Busch Opera Theater: 914 seats", "sizeSrc": "https://en.wikipedia.org/wiki/Glimmerglass_Festival"},
      {"k": "Museums & visual arts", "n": "Everson Museum of Art", "lead": "Syracuse", "t": "I.M. Pei's first museum building (1968), known for its American ceramics collection.", "web": "https://everson.org", "rel": [{"n": "Paul Phillips and Sharon Sullivan", "note": "Longtime supporters and board members; $4.8M gift, one of the largest ever to a Syracuse arts group, toward the $17M \"The Everson. First and Forever.\" campaign.", "src": "https://www.artforum.com/news/new-york-s-everson-museum-gifted-4-8-million-77643"}]},
      {"k": "Museums & visual arts", "n": "Munson", "lead": "Utica", "t": "The Munson-Williams-Proctor Arts Institute combines an art museum, an art school and a performing arts series.", "web": "https://www.munson.art"},
      {"k": "Theater & performing arts", "n": "Syracuse Stage", "lead": "Artistic Director Robert Hupp (to summer 2027) · Managing Director Carly DiFulvio Allen", "t": "Central New York's professional theater, run with Syracuse University's drama department.", "src": "https://news.syr.edu/2026/07/06/robert-hupp-to-step-down-as-syracuse-stage-artistic-director-in-summer-2027/", "web": "https://www.syracusestage.org", "size": "Archbold Theatre 499 seats · Storch Theatre about 200–250", "sizeSrc": "https://en.wikipedia.org/wiki/Syracuse_Stage"},
      {"k": "Theater & performing arts", "n": "Landmark Theatre", "lead": "Syracuse", "t": "A restored 1928 movie palace hosting Broadway tours and concerts.", "web": "https://landmarktheatre.org", "size": "2,908 seats", "sizeSrc": "https://en.wikipedia.org/wiki/Landmark_Theatre_(Syracuse,_New_York)"},
      {"k": "Private schools", "n": "Manlius Pebble Hill School", "lead": "Head of School David McCusker Jr. (since 2019; not re-verified this pass)", "t": "Coed independent day school, PreK–12, in DeWitt.", "src": "https://www.mphschool.org/?p=8252", "web": "https://www.mphschool.org", "size": "315 students (NCES, 2021–22)", "sizeSrc": "https://projects.propublica.org/private-school-demographics/schools/manlius-pebble-hill-school-00938997"},
      {"k": "Private schools", "n": "Christian Brothers Academy", "lead": "President Matt Keough (first lay president, since 2020)", "t": "Catholic coed school, grades 7–12, in DeWitt.", "src": "https://cbasyracuse.org/cba-announces-new-president", "web": "https://cbasyracuse.org", "size": "774 students (NCES, 2019–20)", "sizeSrc": "https://projects.propublica.org/private-school-demographics/schools/christian-brothers-academy-00932372"},
      {"k": "Clubs: golf, city & yacht", "n": "Onondaga Golf & Country Club", "lead": "Fayetteville", "t": "Syracuse's best-known private golf club.", "size": "$6.0M annual revenue (Form 990, FY Oct 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/150406690"},
      {"k": "Clubs: golf, city & yacht", "n": "Century Club of Syracuse", "lead": "James Street", "t": "Downtown social club.", "web": "https://centuryclubofsyracuse.com", "size": "$1.3M annual revenue (Form 990, FY Dec 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/150265840"},
      {"k": "Clubs: golf, city & yacht", "n": "Skaneateles Country Club", "lead": "Skaneateles", "t": "Private lakeside golf club on Skaneateles Lake.", "size": "$8.6M annual revenue (Form 990, FY Dec 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/150449780"},
      {"k": "Clubs: golf, city & yacht", "n": "Yahnundasis Golf Club", "lead": "New Hartford (Utica)", "t": "Private club with a Donald Ross-designed course.", "web": "http://www.yahnundasis.com", "webNote": "listed by a directory; not opened", "size": "$2.9M annual revenue (Form 990, FY Aug 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/150498240"}
    ],
    alb: [
      {"k": "Music", "n": "Albany Symphony", "lead": "Music Director David Alan Miller", "t": "Nationally known for new American music. The 2026-27 season has premieres by Viet Cuong and others, with Emanuel Ax, at the Palace, Troy Music Hall and EMPAC.", "src": "https://www.dailygazette.com/thespot518/music/albany-symphony-orchestra-ready-to-travel-across-time-and-space-with-2026-2027-season/article_2165bff3-5c51-4567-904a-b6c4e34cf9d9.html", "web": "https://www.albanysymphony.com"},
      {"k": "Music", "n": "Troy Savings Bank Music Hall", "lead": "Troy", "t": "An 1875 concert hall prized for its acoustics.", "web": "https://www.troymusichall.org", "size": "Up to 1,175 seats", "sizeSrc": "https://www.troymusichall.org/rent_the_hall/"},
      {"k": "Festivals & summer", "n": "Saratoga Performing Arts Center (SPAC)", "lead": "CEO Elizabeth Sobol (since 2016) · President Christopher Shiley (promoted April 2025)", "t": "Founded 1966; summer home of New York City Ballet, The Philadelphia Orchestra and the Chamber Music Society of Lincoln Center. About 500,000 visitors a year.", "src": "https://spac.org/press/press-release-saratoga-performing-arts-center-reflects-on-spacs-evolution-as-it-celebrates-its-60th-anniversary-and-a-decade-of-leadership-from-ceo-elizabeth-sobol/", "web": "https://spac.org", "size": "Amphitheater: 5,200 seats; 25,000 with the lawn", "sizeSrc": "https://spac.org/locations", "src2": "https://saratoga.com/saratogabusinessjournal/2025/04/saratoga-performing-arts-center-announces-christopher-shileys-promotion-to-spac-president", "rel": [{"n": "Four Seasons Campaign", "note": "$17.5M campaign (May 2025): $12M to renovate the 1935 Spa Little Theater, $5.5M for programs and operations. $1M lead gift from Stewart's Shops / the Dake family.", "src": "https://saratogaliving.com/spac-announces-17-5-million-four-seasons-capital-campaign/"}]},
      {"k": "Theater & performing arts", "n": "Proctors Collaborative", "lead": "CEO Philip Morris (to Mar 2027) · President Jean Leonard (CEO from Mar 2027)", "t": "Runs Proctors in Schenectady, Capital Rep in Albany, Universal Preservation Hall in Saratoga Springs and the American Theatre in Troy (under construction).", "src": "https://berkshireonstage.blog/2026/11/05/philip-morris-to-retire-as-ceo-of-proctors-collaborative-jean-leonard-to-become-president-and-ceo/", "web": "https://www.atproctors.org", "size": "Proctors main stage: about 2,700 seats (2,594 fixed)", "sizeSrc": "https://en.wikipedia.org/wiki/Proctor%27s_Theatre_(Schenectady,_New_York)"},
      {"k": "Museums & visual arts", "n": "The Hyde Collection", "lead": "Glens Falls", "t": "Old Masters and modern art in a 1912 Florentine-style villa.", "web": "https://www.hydecollection.org"},
      {"k": "Museums & visual arts", "n": "Tang Teaching Museum", "lead": "Skidmore College, Saratoga Springs", "t": "A teaching museum known for interdisciplinary contemporary exhibitions.", "web": "https://tang.skidmore.edu"},
      {"k": "Private schools", "n": "Emma Willard School", "lead": "Head of School Karen Lassey", "t": "Girls' boarding and day school in Troy, founded by Emma Willard in 1814.", "src": "https://www.emmawillard.org/about/leadership", "web": "https://www.emmawillard.org", "size": "365 students (NCES, 2021–22)", "sizeSrc": "https://projects.propublica.org/private-school-demographics/schools/emma-willard-school-00939731"},
      {"k": "Private schools", "n": "Albany Academy", "lead": "Head of School Michael G. Turner (from July 2026)", "t": "Founded 1813. Turner, formerly at The Shipley School, succeeded Chris Lauricella.", "src": "https://www.albanyacademy.org/p/~board/general-news/post/welcome-mr-turner-albany-academys-new-head-of-school", "web": "https://www.albanyacademy.org", "size": "671 students across the Albany Academies (NCES, 2021–22)", "sizeSrc": "https://projects.propublica.org/private-school-demographics/schools/albany-academies-A1902953"},
      {"k": "Private schools", "n": "Doane Stuart School", "lead": "Rensselaer", "t": "Coed day school formed in 1975 from an Episcopal and a Catholic school, the first such merger in the U.S.", "web": "https://www.doanestuart.org", "size": "168 students (NCES, 2021–22)", "sizeSrc": "https://projects.propublica.org/private-school-demographics/schools/doane-stuart-school-02045414"},
      {"k": "Private schools", "n": "Christian Brothers Academy", "lead": "Colonie", "t": "Catholic school for boys.", "web": "https://cbaalbany.org", "webNote": "listed by a directory; not opened", "size": "540 students (NCES, 2019–20)", "sizeSrc": "https://projects.propublica.org/private-school-demographics/schools/christian-brothers-academy-00924022"},
      {"k": "Private schools", "n": "Northwood School", "lead": "Head of School Gino Riffle · Lake Placid", "t": "Coed boarding school known for hockey and skiing programs.", "src": "https://northwoodschool.org/about/head-of-school-welcome/", "web": "https://northwoodschool.org", "size": "193 students, 82% boarding (2018)", "sizeSrc": "https://en.wikipedia.org/wiki/Northwood_School_(Lake_Placid,_New_York)"},
      {"k": "Clubs: golf, city & yacht", "n": "Fort Orange Club", "lead": "Washington Avenue, Albany", "t": "The capital's leading private club, founded in 1880.", "size": "$3.6M annual revenue (Form 990, FY Dec 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/140669680"},
      {"k": "Clubs: golf, city & yacht", "n": "Schuyler Meadows Club", "lead": "Loudonville", "t": "Private golf club north of Albany.", "src": "https://www.schuylermeadows.com/golf", "web": "https://www.schuylermeadows.com", "size": "$4.5M annual revenue (Form 990, FY Dec 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/141048370"},
      {"k": "Clubs: golf, city & yacht", "n": "Mohawk Golf Club", "lead": "Schenectady", "t": "Private golf club.", "size": "$3.0M annual revenue (Form 990, FY Dec 2018, latest available)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/140895440"},
      {"k": "Clubs: golf, city & yacht", "n": "Saratoga Golf & Polo Club", "lead": "Saratoga Springs", "t": "Member-owned private club with a nine-hole course dating to 1896.", "src": "https://www.saratoga.com/business/saratoga-golf-and-polo-club-5928/", "web": "https://saratogagolfpoloclub.clubhouseonline-e3.com/About_Our_Club", "size": "$3.1M annual revenue (Form 990, FY Dec 2025)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/141034870"},
      {"k": "Clubs: golf, city & yacht", "n": "Glens Falls Country Club", "lead": "Queensbury", "t": "Donald Ross course begun in 1912; host of the 103rd NYS Men's Amateur in July 2026.", "src": "https://nysga.org/communications-news/preview-2026-nys-mens-amateur-championship-at-glens-falls", "size": "$5.3M annual revenue (Form 990, FY Dec 2024)", "sizeSrc": "https://projects.propublica.org/nonprofits/organizations/140696490"}
    ]
  },

  // ---------------- HISTORY ----------------
  history: {
    buf: {
      legacy: [["The Rich family (Rich Products)", "Robert E. Rich Sr. founded Rich Products in Buffalo in 1945 after developing a non-dairy whipped topping. Still privately held; Robert E. Rich Jr. is chairman and Melinda (Mindy) Rich vice chairman. About $5B revenue (2023). Owns the Buffalo Bisons; held naming rights to Rich Stadium, 1973–98.", "https://en.wikipedia.org/wiki/Rich_Products"], ["The Knox family", "Seymour H. Knox I built a five-and-dime chain with his Woolworth cousins and received $12M when it merged into F. W. Woolworth in 1912; he chaired Marine Trust. Grandsons Seymour H. Knox III and Northrup Knox co-founded the Buffalo Sabres.", "https://en.wikipedia.org/wiki/Seymour_H._Knox_I"]],
      thesis: "A canal-end boomtown that became America's grain, steel and hydropower capital, then rebuilt around health care and banking.",
      eras: [
        ["Before 1800", "Seneca homeland, westernmost nation of the Haudenosaunee. The Holland Land Company surveys the region; Joseph Ellicott lays out New Amsterdam (Buffalo) on a radial plan in 1804."],
        ["1825–1900", "The Erie Canal makes Buffalo its western terminus. Joseph Dart's steam grain elevator (1842) makes it the world's largest grain port. Underground Railroad routes converge on the Niagara crossing to Canada."],
        ["1895–1929", "AC power from Niagara Falls (Adams plant, 1895, using Tesla's system) lights Buffalo first. The 1901 Pan-American Exposition is followed by McKinley's assassination and Theodore Roosevelt's inauguration at the Wilcox Mansion. Larkin Co. and Bethlehem Steel drive a wealthy era (Darwin Martin House, Olmsted parks)."],
        ["1950–2000", "St. Lawrence Seaway (1959) bypasses the port; steel closes at Lackawanna (1983). Love Canal (1978) becomes a national environmental scandal. Population falls by half from its 1950 peak."],
        ["2000–today", "Medical Campus, Canalside and the Buffalo Billion; Pegulas buy the Bills (2014) and open a new stadium in 2026. The 2022 Tops shooting shapes politics on the East Side."]
      ],
      figures: [["Millard Fillmore","13th President; first chancellor of the University at Buffalo"],["Grover Cleveland","Mayor of Buffalo, Governor, 22nd and 24th President"],["Father Nelson Baker","Built the Lackawanna charities and basilica"],["Darwin Martin","Larkin executive, Frank Lloyd Wright patron"],["Wilson Greatbatch","Invented the implantable pacemaker in Clarence"],["Bob Wilmers","Led M&T Bank from 1983 to 2017"]],
      stories: ["The 1901 Exposition's Temple of Music, where McKinley was shot, used electricity sent from the Falls 26 miles away.", "Lucille Ball grew up in Jamestown; the National Comedy Center opened there in 2018."]
    },
    roc: {
      legacy: [["The Wegman family (Wegmans)", "John and Walter Wegman started the Rochester Fruit and Vegetable Company in 1916. Now 114 stores in nine states and D.C. and 54,000+ employees, still family-run from Gates; Colleen Wegman is president and CEO, Danny Wegman chairman.", "https://en.wikipedia.org/wiki/Wegmans"], ["The Sands family (Constellation Brands)", "Marvin Sands founded the company that became Constellation Brands. In 2016 Mickey Sands and her sons Richard (board chair) and Rob (then president and CEO) gave $61M to create the Sands Family Supporting Foundation, the largest gift in the Rochester Area Community Foundation's history.", "https://www.racf.org/news/gift-from-the-sands-family-is-largest-in-history-of-rochester-area-community-foundation/"]],
      thesis: "Flour City, Flower City, then the world capital of imaging: a reform-minded city that birthed social movements and big-company paternalism.",
      eras: [
        ["1788–1840", "Phelps and Gorham Purchase opens Seneca lands. Nathaniel Rochester's mill village grows on the Genesee falls; the Erie Canal aqueduct (1823) makes it America's first boomtown and \"Flour City.\""],
        ["1830–1900", "The Burned-over District: Charles Finney's 1830–31 revival, the Latter-day Saints at Palmyra, Spiritualism at Hydesville. Frederick Douglass prints The North Star (1847); Susan B. Anthony is arrested for voting (1872). Ellwanger & Barry nurseries make it the \"Flower City.\""],
        ["1880–1970", "George Eastman's Kodak, Bausch & Lomb (1853) and Haloid/Xerox (the 914 copier, 1959) build a company town with Eastman School, URMC and generous philanthropy. Corning Glass Works moves to Corning (1868); Cornell is founded in Ithaca (1865)."],
        ["1964–2012", "The July 1964 uprising leads to FIGHT and Kodak hiring battles. Kodak peaks near 60,000 local jobs in the 1980s, then shrinks through bankruptcy (2012)."],
        ["Today", "University of Rochester, Rochester Regional and Wegmans lead; an optics-photonics cluster and Eastman Business Park reuse (Phoenix Tailings, 2026) carry the imaging legacy forward."]
      ],
      figures: [["George Eastman","Kodak founder and philanthropist"],["Frederick Douglass","Abolitionist publisher, buried at Mount Hope"],["Susan B. Anthony","Suffrage leader, buried at Mount Hope"],["Joseph C. Wilson","Built Xerox from Haloid"],["Robert Wegman","Grew Wegmans into a regional icon"],["Tom Golisano","Founded Paychex (1971); three-time governor candidate"]],
      stories: ["Mark Twain wrote much of Huckleberry Finn in his Quarry Farm study in Elmira.", "Glenn Curtiss's Hammondsport workshop made the Finger Lakes a cradle of early aviation."]
    },
    cny: {
      legacy: [["The Byrne family (Byrne Dairy)", "Matthew V. Byrne founded Byrne Dairy in Syracuse in 1933. Still run by the family; Carl Byrne, son of former president C. Vincent \"Vin\" Byrne, is president.", "https://www.byrnedairy.com/byrne-celebrates-90-years/"], ["The Congel family (Pyramid Management Group)", "Robert J. Congel founded Pyramid in Syracuse in 1968. The largest privately owned mall developer in the Northeast, with Destiny USA, Walden Galleria and Crossgates; Stephen J. Congel is CEO.", "https://en.wikipedia.org/wiki/Pyramid_Management_Group"]],
      thesis: "The Haudenosaunee heartland and the Salt City, where reform movements, canals and big manufacturers met.",
      eras: [
        ["Before 1790", "Onondaga Lake is where the Peacemaker and Hiawatha founded the Haudenosaunee Confederacy; the Onondaga keep its Central Fire. Revolutionary-era campaigns and treaties push most nations off their lands."],
        ["1790–1860", "Salt springs make Syracuse the \"Salt City\"; the Erie Canal runs down Erie Boulevard. The 1851 Jerry Rescue frees a fugitive from federal custody. Seneca Falls (1848) and Auburn (Harriet Tubman, William Seward) make the region a reform center."],
        ["1860–1960", "Utica textiles, Endicott-Johnson shoes, IBM's start in Endicott, Carrier air conditioning (to Syracuse in 1937), GE's Electronics Park and Smith-Corona build an industrial base. The Baseball Hall of Fame opens in Cooperstown in 1939."],
        ["1960–2020", "Deindustrialization: Carrier, GM and others leave. I-81 splits Syracuse's 15th Ward, a decision the city is now undoing. Upstate Medical and SU become the anchors."],
        ["Today", "Micron's Clay campus (groundbreaking January 2026) and the I-81 community grid set the region's direction."]
      ],
      figures: [["Harriet Tubman","Lived and is buried in Auburn"],["William H. Seward","Governor, senator, Secretary of State; Auburn"],["Elizabeth Cady Stanton","Organized the Seneca Falls Convention"],["Willis Carrier","Inventor of modern air conditioning"],["Thomas J. Watson Sr.","Built IBM from its Endicott base"],["Jermain Loguen","Syracuse's Underground Railroad leader"]],
      stories: ["Salt production funded the early Erie Canal through the state salt duty.", "The Oneida Community's silverware business outlasted its communal experiment by a century."]
    },
    alb: {
      legacy: [["The Golub family (Price Chopper)", "Brothers William and Bernard Golub opened their first supermarket in Green Island in 1932; the chain became Price Chopper in 1973. Family-owned until the 2021 merger with Tops created Northeast Grocery, headquartered in Schenectady.", "https://en.wikipedia.org/wiki/Price_Chopper_(Northeastern_United_States)"], ["The Dake family (Stewart's Shops)", "The Dake brothers bought a Ballston Spa dairy in 1945. Now over 400 shops in NY, VT and NH; chairman Bill Dake and CEO Gary Dake; employees own over 40% through an ESOP.", "https://www.stewartsshops.com/who-we-are/"]],
      thesis: "Dutch trading post, Revolutionary turning point and seat of state power, with industrial cities and the Adirondack wilderness to the north.",
      eras: [
        ["1609–1775", "Fort Orange (1624) and Beverwyck make Albany a Dutch fur-trading hub; the Dongan Charter (1686) is among the oldest municipal charters in the U.S. Franklin proposes the Albany Plan of Union in 1754."],
        ["1775–1850", "Battle of Saratoga (1777) turns the Revolution. Albany becomes capital (1797). The Erie Canal opens at Albany; Troy gets RPI (1824) and its \"Uncle Sam\" (Samuel Wilson). Martin Van Buren's Albany Regency invents the modern party machine."],
        ["1850–1950", "Schenectady becomes \"the city that lights and hauls the world\" (GE, 1892, and ALCO). Saratoga racing begins (1863). The Adirondack Park (1892) and \"Forever Wild\" clause (1894) protect the North Country. Dan O'Connell's Democratic machine runs Albany from 1921."],
        ["1950–2000", "Mayor Erastus Corning 2nd serves 1942–1983. Gov. Nelson Rockefeller builds the Empire State Plaza, razing a neighborhood. Lake Placid hosts the 1980 \"Miracle on Ice.\""],
        ["Today", "Albany NanoTech and GlobalFoundries (Malta, 2009 onward) make the region a chip center; Saratoga Springs and Lake George anchor tourism."]
      ],
      figures: [["Philip Schuyler","General and Albany patriarch"],["Martin Van Buren","8th President, from Kinderhook"],["Erastus Corning 2nd","Albany mayor for 41 years"],["Nelson Rockefeller","Governor; built the Empire State Plaza"],["Charles Steinmetz","GE engineer who shaped AC power"],["Mother Ann Lee","Founded the American Shakers"]],
      stories: ["Henry Hudson's Half Moon reached the Albany area in 1609, starting Dutch claims.", "Stewart's Shops, founded by the Dake family, is mostly employee-owned."]
    }
  },

  providers: {
   "note": "Leaders as named by each firm or local business press in 2026. Leading individuals and practice lists are drawn from Best Lawyers 2027 (released Aug. 2026), where \"Lawyer of the Year\" goes to one lawyer per practice per metro, and from Chambers USA 2026 Upstate New York. Nonprofit client counts are Cause IQ's tallies from IRS filings that name the auditor. Next generation: Best Lawyers: Ones to Watch 2027 and Chambers \"Up and Coming.\"",
   "buf": [
    {
     "k": "Leading individuals",
     "n": "David J. Murray",
     "lead": "Phillips Lytle · M&A",
     "t": "Chambers USA 2026 Band 1, Upstate NY Corporate/M&A; Best Lawyers 2027 Lawyer of the Year, Buffalo, for Mergers and Acquisitions Law.",
     "src": "https://phillipslytle.com/news-events/phillips-lytle-practices-and-attorneys-receive-notable-recognition-in-2026-chambers-usa-rankings/press-releases-chambers-2026-desktop/"
    },
    {
     "k": "Leading individuals",
     "n": "Brian J. Bocketti",
     "lead": "Lippes Mathias · M&A and banking (Chief Growth Officer)",
     "t": "Chambers USA 2026 Band 2, Upstate NY Corporate/M&A, ranked seven years; co-leads the firm's banking and financial transactions practice. Best Lawyers 2027, M&A Law.",
     "src": "https://chambers.com/department/lippes-mathias-llp-corporate-ma-usa-5:354:17820:1:22758739"
    },
    {
     "k": "Leading individuals",
     "n": "John J. Koeppel",
     "lead": "Lippes Mathias · private equity and M&A",
     "t": "Chambers USA 2026 Band 2; leads the firm's private equity and independent sponsor group. Best Lawyers 2027, M&A Law.",
     "src": "https://chambers.com/department/lippes-mathias-llp-corporate-ma-usa-5:354:17820:1:22758739"
    },
    {
     "k": "Leading individuals",
     "n": "John J. Zak",
     "lead": "Hodgson Russ · M&A",
     "t": "Chambers USA 2026 Band 2, Upstate NY Corporate/M&A.",
     "src": "https://chambers.com/department/hodgson-russ-llp-corporate-ma-usa-5:354:17820:1:65697"
    },
    {
     "k": "Leading individuals",
     "n": "Phillip A. Delmont",
     "lead": "Harter Secrest & Emery (Buffalo) · M&A",
     "t": "Chambers USA 2026 Band 3; Best Lawyers 2027 Lawyer of the Year, Buffalo, Business Organizations.",
     "src": "https://chambers.com/department/harter-secrest-emery-llp-corporate-ma-usa-5:354:17820:1:99302"
    },
    {
     "k": "Leading individuals",
     "n": "Kristen M. Birmingham",
     "lead": "Phillips Lytle · M&A",
     "t": "Chambers USA 2026 Band 3, Upstate NY Corporate/M&A.",
     "src": "https://phillipslytle.com/news-events/phillips-lytle-practices-and-attorneys-receive-notable-recognition-in-2026-chambers-usa-rankings/press-releases-chambers-2026-desktop/"
    },
    {
     "k": "Leading individuals",
     "n": "Christopher T. Greene · Brendan J. Rich · Thomas Hughes · Kevin R. Talbot",
     "lead": "Barclay Damon (Greene) · Lippes Mathias (Rich, Hughes) · Hodgson Russ (Talbot)",
     "t": "Each ranked Chambers USA 2026 Band 4, Upstate NY Corporate/M&A.",
     "src": "https://chambers.com/department/barclay-damon-llp-corporate-ma-usa-5:354:17820:1:120571"
    },
    {
     "k": "Leading individuals",
     "n": "Sharon L. Wick",
     "lead": "Phillips Lytle · trusts and estates",
     "t": "Best Lawyers 2027 Lawyer of the Year, Buffalo, for Trusts and Estates and for Trusts and Estates litigation.",
     "src": "https://phillipslytle.com/news-events/eighty-four-phillips-lytle-attorneys-earn-national-recognition-from-best-lawyers/press-releases-best-lawyers-2027-desktop/"
    },
    {
     "k": "Leading individuals",
     "n": "Nathan W. G. Berti",
     "lead": "Hodgson Russ · trusts and estates (Managing Partner)",
     "t": "Leads the firm since February 2026; practice in multi-jurisdictional estate planning for high-net-worth clients.",
     "src": "https://www.hodgsonruss.com/newsroom/news/hodgson-russ-llp-appoints-nathan-w-g-berti-as-managing-partner-to-lead-continued-growth-in-the-u-s-and-canada"
    },
    {
     "k": "Law firms",
     "n": "Hodgson Russ LLP",
     "lead": "Nathan W. G. Berti, Managing Partner (since Feb. 1, 2026)",
     "t": "Buffalo-founded firm with U.S. and Canadian offices. Berti, a trusts and estates lawyer, succeeded Benjamin M. Zuffranieri Jr., who stays on as co-chair through 2026. 97 attorneys ranked in Best Lawyers 2027.",
     "web": "https://www.hodgsonruss.com",
     "src": "https://www.hodgsonruss.com/newsroom/news/hodgson-russ-llp-appoints-nathan-w-g-berti-as-managing-partner-to-lead-continued-growth-in-the-u-s-and-canada"
    },
    {
     "k": "Law firms",
     "n": "Phillips Lytle LLP",
     "lead": "Douglas W. Dimitroff, Managing Partner",
     "t": "Buffalo-based firm expanding into Chicago in 2026; Chad W. Flansburg leads the Rochester office (named May 2026). 84 attorneys recognized by Best Lawyers 2027.",
     "web": "https://phillipslytle.com",
     "src": "https://phillipslytle.com/news-events/buffalo-business-first-2026-power-250-douglas-dimitroff/"
    },
    {
     "k": "Law firms",
     "n": "Lippes Mathias LLP",
     "lead": "Kevin J. Cross, Chairman and Managing Partner",
     "t": "Buffalo-based; entered the 200 largest U.S. firms by attorney headcount in the 2026 NLJ 500, having grown through a series of law-firm mergers. 115 attorneys in Best Lawyers 2027.",
     "web": "https://www.lippes.com",
     "src": "https://www.lippes.com/insights/lippes-mathias-managing-partner-and-chairman-kevin-j-cross-named-to-city-state-new-york-s-2026-upstate-power-100-3178.pdf"
    },
    {
     "k": "CPA firms",
     "n": "Withum (formerly Freed Maxick)",
     "lead": "Rich Wright, Partner-in-Charge, Buffalo, Rochester and Batavia",
     "t": "Buffalo's Freed Maxick combined its practice with national firm Withum in August 2025.",
     "web": "https://www.withum.com",
     "src": "https://www.withum.com/resources/rich-wright-named-to-western-new-york-business-leader-power-lists/"
    },
    {
     "k": "CPA firms",
     "n": "Lumsden McCormick",
     "lead": "Managing partner not confirmed this pass",
     "t": "Buffalo CPA firm. Cause IQ lists 308 nonprofit clients, including Olean General Hospital, St. Bonaventure University, Niagara Falls Memorial Medical Center and D'Youville University.",
     "src": "https://www.causeiq.com/vendors/lumsden-and-mccormick-llp,4471154511294728674",
     "web": "https://lumsdencpa.com"
    },
    {
     "k": "M&A and corporate attorneys",
     "n": "Christopher J. Milne · Edmund J. Russell III",
     "lead": "Hodgson Russ",
     "t": "Listed in Best Lawyers 2027 for Mergers and Acquisitions Law. Firm colleague Paul J. Vallone was named 2027 Lawyer of the Year for Corporate Law.",
     "src": "https://www.hodgsonruss.com/newsroom/news/97-hodgson-russ-llp-attorneys-ranked-in-2027-edition-of-best-lawyers-in-america"
    },
    {
     "k": "M&A and corporate attorneys",
     "n": "Brian J. Bocketti · John J. Koeppel · Paul A. Mitchell · Brendan J. Rich · Paul J. Schulz",
     "lead": "Lippes Mathias (Buffalo)",
     "t": "Listed in Best Lawyers 2027 for Mergers and Acquisitions Law.",
     "src": "https://www.lippes.com/insights/115-lippes-mathias-attorneys-recognized-in-the-2027-edition-of-the-best-lawyers-in-america-3193"
    },
    {
     "k": "Trusts & estates attorneys",
     "n": "Courtney Donahue Tasner · Charles E. Telford III",
     "lead": "Lippes Mathias (Buffalo)",
     "t": "Listed in Best Lawyers 2027 for Trusts and Estates (Tasner also for Trusts and Estates litigation).",
     "src": "https://www.lippes.com/insights/115-lippes-mathias-attorneys-recognized-in-the-2027-edition-of-the-best-lawyers-in-america-3193"
    },
    {
     "k": "Nonprofit CPAs",
     "n": "Lumsden McCormick",
     "lead": "308 nonprofit clients (Cause IQ)",
     "t": "Largest nonprofit client count found for a Buffalo-based firm this pass; clients include hospitals and colleges across Western New York.",
     "src": "https://www.causeiq.com/vendors/lumsden-and-mccormick-llp,4471154511294728674",
     "web": "https://lumsdencpa.com"
    },
    {
     "k": "Office leaders at multi-office firms",
     "n": "Harris Beach Murtha · Buffalo",
     "lead": "Melanie C. Marotto and Robert G. Murray, Co-Managing Partners (named July 2025)",
     "t": "Marotto practices commercial real estate.",
     "src": "https://www.harrisbeachmurtha.com/news/media-outlets-cover-new-capital-region-and-buffalo-office-managing-partners/",
     "web": "https://www.harrisbeachmurtha.com"
    },
    {
     "k": "M&A and corporate attorneys",
     "n": "Rich Day · Herb Glose · Chris Greene · Gary Maas · Ray McCabe · Mike Moore · Gary Mucci · Andy Oppenheimer · Robert Portin",
     "lead": "Barclay Damon (Buffalo)",
     "t": "Listed in Best Lawyers 2027 for Corporate Law (McCabe and Oppenheimer also for Tax Law).",
     "src": "https://www.barclaydamon.com/press-releases/184-barclay-damon-attorneys-listed-in-2027-editions-of-the-best-lawyers-in-america-and-the-best-lawyers-ones-to-watch-in-america"
    },
    {
     "k": "Trusts & estates attorneys",
     "n": "Victoria D'Angelo · Jen Flannery · David Luzon · Cathy Wettlaufer",
     "lead": "Barclay Damon (Buffalo)",
     "t": "Listed in Best Lawyers 2027 for Trusts and Estates.",
     "src": "https://www.barclaydamon.com/press-releases/184-barclay-damon-attorneys-listed-in-2027-editions-of-the-best-lawyers-in-america-and-the-best-lawyers-ones-to-watch-in-america"
    },
    {
     "k": "Next generation",
     "n": "Timothy P. Kucinski",
     "lead": "Phillips Lytle · M&A",
     "t": "Chambers USA 2026 \"Up and Coming,\" Upstate NY Corporate/M&A.",
     "src": "https://phillipslytle.com/news-events/phillips-lytle-practices-and-attorneys-receive-notable-recognition-in-2026-chambers-usa-rankings/press-releases-chambers-2026-desktop/"
    },
    {
     "k": "Next generation",
     "n": "J. Tyler Finn · Donell L. Gibson Jr. · MacKenzie E. Hamill · Mitchell J. Ream",
     "lead": "Lippes Mathias · M&A",
     "t": "Best Lawyers: Ones to Watch 2027, Mergers and Acquisitions Law, Buffalo.",
     "src": "https://www.lippes.com/insights/115-lippes-mathias-attorneys-recognized-in-the-2027-edition-of-the-best-lawyers-in-america-3193"
    },
    {
     "k": "Next generation",
     "n": "Jordan Kilijanski · Rex McKeon",
     "lead": "Barclay Damon · M&A and corporate",
     "t": "Best Lawyers: Ones to Watch 2027, Buffalo (Kilijanski for M&A and Corporate Law, McKeon for Corporate Law).",
     "src": "https://www.barclaydamon.com/press-releases/184-barclay-damon-attorneys-listed-in-2027-editions-of-the-best-lawyers-in-america-and-the-best-lawyers-ones-to-watch-in-america"
    },
    {
     "k": "Next generation",
     "n": "Lisa Zaccagnino · Christopher J. Phillips · Patricia A. Rauh",
     "lead": "Barclay Damon · Bond · Harris Beach Murtha · trusts and estates",
     "t": "Best Lawyers: Ones to Watch 2027, Trusts and Estates, Buffalo.",
     "src": "https://www.barclaydamon.com/press-releases/184-barclay-damon-attorneys-listed-in-2027-editions-of-the-best-lawyers-in-america-and-the-best-lawyers-ones-to-watch-in-america"
    },
    {
     "k": "Next generation",
     "n": "Salvatore A. Polidoro",
     "lead": "Hodgson Russ · trusts and estates",
     "t": "Best Lawyers: Ones to Watch 2027, Trusts and Estates.",
     "src": "https://www.hodgsonruss.com/newsroom/news/97-hodgson-russ-llp-attorneys-ranked-in-2027-edition-of-best-lawyers-in-america"
    }
   ],
   "roc": [
    {
     "k": "Leading individuals",
     "n": "Craig S. Wittlin",
     "lead": "Harter Secrest & Emery · M&A (Managing Partner)",
     "t": "Chambers USA 2026 Eminent Practitioner, Upstate NY Corporate/M&A; Best Lawyers 2027 Lawyer of the Year, Rochester, Business Organizations.",
     "src": "https://chambers.com/department/harter-secrest-emery-llp-corporate-ma-usa-5:354:17820:1:99302"
    },
    {
     "k": "Leading individuals",
     "n": "Thomas R. Anderson",
     "lead": "Harter Secrest & Emery · head of M&A",
     "t": "Chambers USA 2026 Band 1, Upstate NY Corporate/M&A.",
     "src": "https://chambers.com/department/harter-secrest-emery-llp-corporate-ma-usa-5:354:17820:1:99302"
    },
    {
     "k": "Leading individuals",
     "n": "Lori B. Green",
     "lead": "Nixon Peabody · M&A",
     "t": "Chambers USA 2026 Band 1, Upstate NY Corporate/M&A.",
     "src": "https://chambers.com/department/nixon-peabody-llp-corporate-ma-usa-5:354:17820:1:8939"
    },
    {
     "k": "Leading individuals",
     "n": "Tyler J. Savage",
     "lead": "Nixon Peabody · M&A",
     "t": "Chambers USA 2026 Band 3; Best Lawyers 2027 Lawyer of the Year, Rochester, for Mergers and Acquisitions Law.",
     "src": "https://www.nixonpeabody.com/about/media/2026/08/20/the-best-lawyers-in-america-recognizes-285-nixon-peabody-attorneys-12-as-lawyer-of-the-year"
    },
    {
     "k": "Leading individuals",
     "n": "Eric Tanck · Todd Tidgewell",
     "lead": "Nixon Peabody · M&A",
     "t": "Chambers USA 2026 Band 3, Upstate NY Corporate/M&A.",
     "src": "https://chambers.com/department/nixon-peabody-llp-corporate-ma-usa-5:354:17820:1:8939"
    },
    {
     "k": "Leading individuals",
     "n": "Gordon E. Forth",
     "lead": "Woods Oviatt Gilman · corporate",
     "t": "Listed in Best Lawyers for Corporate Law, Rochester, every year since 2001.",
     "src": "https://www.bestlawyers.com/lawyers/gordon-e-forth/32100"
    },
    {
     "k": "Leading individuals",
     "n": "Steven Y. Solomon",
     "lead": "Harter Secrest & Emery · corporate",
     "t": "Best Lawyers 2027 Lawyer of the Year, Rochester, for Corporate Law.",
     "src": "https://hselaw.com/news-and-information/press-releases/eleven-harter-secrest-emery-attorneys-recognized-as-2027-lawyer-of-the-year-by-best-lawyers/"
    },
    {
     "k": "Leading individuals",
     "n": "Alex McClean · Joseph Casion · Anthony Eugeni · Christian J. Henrich · David Clar",
     "lead": "Harter Secrest & Emery (McClean, Casion) · Woods Oviatt Gilman (Eugeni, Henrich) · Harris Beach Murtha (Clar)",
     "t": "Each ranked Chambers USA 2026 Band 4, Upstate NY Corporate/M&A.",
     "src": "https://chambers.com/legal-rankings/corporate-ma-new-york-upstate-5:354:17820:1"
    },
    {
     "k": "Leading individuals",
     "n": "Stephanie T. Seiffert",
     "lead": "Nixon Peabody · trusts and estates",
     "t": "Best Lawyers 2027 Lawyer of the Year, Rochester, for Trusts and Estates.",
     "src": "https://www.nixonpeabody.com/about/media/2026/08/20/the-best-lawyers-in-america-recognizes-285-nixon-peabody-attorneys-12-as-lawyer-of-the-year"
    },
    {
     "k": "Law firms",
     "n": "Harter Secrest & Emery LLP",
     "lead": "Craig S. Wittlin, Managing Partner (since 2016)",
     "t": "Rochester-based; led Upstate New York firms in the Chambers USA 2026 rankings, with 27 attorneys ranked. Eleven of its attorneys were 2027 Best Lawyers Lawyers of the Year.",
     "web": "https://hselaw.com",
     "src": "https://hselaw.com/news-and-information/press-releases/harter-secrest-emery-leads-in-chambers-usa-2026-ranking-among-upstate-new-york-law-firms/"
    },
    {
     "k": "Law firms",
     "n": "Nixon Peabody LLP (Rochester office)",
     "lead": "Matthew V. Carrigg, Rochester Office Managing Partner (since Feb. 2026)",
     "t": "Carrigg, an affordable housing and real estate lawyer, succeeded Jared Lusk, who led the office for nine years. Six Rochester lawyers were 2027 Lawyers of the Year.",
     "web": "https://www.nixonpeabody.com",
     "src": "https://www.nixonpeabody.com/about/media/2026/02/04/nixon-peabody-selects-matthew-carrigg-to-lead-firms-rochester-office"
    },
    {
     "k": "Law firms",
     "n": "Woods Oviatt Gilman LLP",
     "lead": "Mitchell S. Nusbaum, Managing Partner",
     "t": "Rochester-based firm; Nusbaum has led it for eight years per RBJ's 2026 Power 100.",
     "src": "https://rbj.net/2026/07/17/mitchell-s-nusbaum-10/",
     "web": "https://www.woodsoviattgilman.com"
    },
    {
     "k": "Law firms",
     "n": "Harris Beach Murtha",
     "lead": "Chris Jagel, CEO; Thomas Garry, Management Committee Chair (July 2026)",
     "t": "Formed in 2025 from Harris Beach PLLC and Murtha Cullina LLP; has since added Boston's Peabody & Arnold.",
     "web": "https://www.harrisbeachmurtha.com",
     "src": "https://www.harrisbeachmurtha.com/news/harris-beach-murtha-names-thomas-garry-new-leader-of-firms-management-committee/"
    },
    {
     "k": "CPA firms",
     "n": "The Bonadio Group",
     "lead": "Bruce Zicari, CEO and Managing Partner; Aimee Jozic, Rochester Regional Managing Partner (2026)",
     "t": "Rochester-based Accounting Today Top 100 firm, planning a new headquarters in Perinton. Jozic succeeds Nancy Snyder, who retires in May 2026.",
     "web": "https://www.bonadio.com",
     "src": "https://www.bonadio.com/news/the-bonadio-group-announces-key-leadership-changes/"
    },
    {
     "k": "CPA firms",
     "n": "EFPR Group (a Springline company)",
     "lead": "Jim Marasco, Managing Partner",
     "t": "Rochester CPA firm that partnered with Texas-based Springline Advisory in 2025. Cause IQ lists 223 nonprofit clients, including Keuka College and Arnot Ogden Medical Center.",
     "web": "https://efpradvisory.com",
     "src": "https://efpradvisory.com/news/efpr-a-springline-company-announces-promotion-of-three-new-partners/"
    },
    {
     "k": "CPA firms",
     "n": "MMB+CO (Mengel Metzger Barr)",
     "lead": "Mark Kovaleski, Managing Partner (15 years in the role per RBJ Power 100, 2026)",
     "t": "Rochester-area CPA firm (Fairport) with offices in Canandaigua, Elmira, Latham and Queensbury. Cause IQ lists 512 nonprofit clients, many of them New York City charter schools.",
     "src": "https://www.causeiq.com:443/vendors/mengel-metzger-barr-and-co-llp,4470345261686715505",
     "web": "https://www.mmbaccounting.com",
     "src2": "https://rbj.net/2026/02/13/mark-kovaleski-10/"
    },
    {
     "k": "CPA firms",
     "n": "Insero",
     "lead": "Nancy Catarisano, CEO",
     "t": "Rochester-based firm founded in 1972, with an Ithaca office; about 150 employees and $24.25M in revenue (INSIDE Public Accounting top 300). Took a private equity investment from Rallyday Partners in January 2025 and merged in Rochester's DeMott & Smith CPAs in October 2025.",
     "web": "https://inseroadvisors.com",
     "src": "https://www.cpapracticeadvisor.com/2025/11/10/insero-advisors-merges-in-demott-smith-cpas-in-new-york/172722/"
    },
    {
     "k": "M&A and corporate attorneys",
     "n": "Jeremy J. Wolk",
     "lead": "Lippes Mathias (Rochester)",
     "t": "Listed in Best Lawyers 2027 for Mergers and Acquisitions Law.",
     "src": "https://www.lippes.com/insights/115-lippes-mathias-attorneys-recognized-in-the-2027-edition-of-the-best-lawyers-in-america-3193"
    },
    {
     "k": "Trusts & estates attorneys",
     "n": "Rachelle Nuhfer · Lisa Arrington",
     "lead": "Barclay Damon (Rochester)",
     "t": "Both listed for Trusts and Estates in Best Lawyers 2027; Nuhfer was Lawyer of the Year for Closely Held Companies and Family Businesses Law, Arrington for Elder Law.",
     "src": "https://www.barclaydamon.com/press-releases/184-barclay-damon-attorneys-listed-in-2027-editions-of-the-best-lawyers-in-america-and-the-best-lawyers-ones-to-watch-in-america"
    },
    {
     "k": "Nonprofit CPAs",
     "n": "The Bonadio Group",
     "lead": "Not-for-profit contacts: Thomas Gianatasio (Regional Managing Partner, Capital Region) and Jeffrey Paille",
     "t": "Cause IQ lists 1,601 nonprofit clients under Bonadio & Co..",
     "src": "https://causeiq.com/vendors/bonadio-and-co-llp,4470344930181886080",
     "web": "https://www.bonadio.com"
    },
    {
     "k": "Nonprofit CPAs",
     "n": "MMB+CO · EFPR Group",
     "lead": "512 and 223 nonprofit clients (Cause IQ)",
     "t": "Rochester's other large nonprofit audit practices by client count.",
     "src": "https://causeiq.com/vendors/efpr-group-cpas-pllc,4480984402521025685",
     "web": "https://www.mmbaccounting.com"
    },
    {
     "k": "Office leaders at multi-office firms",
     "n": "Phillips Lytle · Rochester",
     "lead": "Chad W. Flansburg, Rochester Office Leader (May 2026)",
     "t": "Named as the firm expanded its Rochester office.",
     "src": "https://www.greaterrochesterchamber.com/2026/05/20/phillips-lytle-names-chad-w-flansburg-rochester-office-leader-building-on-strategic-office-expansion/",
     "web": "https://phillipslytle.com"
    },
    {
     "k": "Office leaders at multi-office firms",
     "n": "Hodgson Russ · Rochester",
     "lead": "Joshua Agins, Managing Partner of the downtown Rochester office",
     "t": "Per the firm's announcement.",
     "src": "https://www.hodgsonruss.com/newsroom/news/hodgson-russ-llp-names-joshua-agins-as-managing-partner-of-the-firms-downtown-rochester-office",
     "web": "https://www.hodgsonruss.com"
    },
    {
     "k": "Office leaders at multi-office firms",
     "n": "Lippes Mathias · Rochester",
     "lead": "Michael R. Overmyer, first Rochester Office Leader (Dec. 2025)",
     "t": "Banking and financial transactions lawyer.",
     "src": "https://www.lippes.com/insights/lippes-mathias-announces-new-office-leaders-across-established-national-footprint-2989",
     "web": "https://www.lippes.com"
    },
    {
     "k": "M&A and corporate attorneys",
     "n": "Bob Latella · Tim Muck · Nick Scarfone · Karen Schaefer",
     "lead": "Barclay Damon (Rochester)",
     "t": "Listed in Best Lawyers 2027 for Corporate Law (Muck, Scarfone and Schaefer also for Trusts and Estates).",
     "src": "https://www.barclaydamon.com/press-releases/184-barclay-damon-attorneys-listed-in-2027-editions-of-the-best-lawyers-in-america-and-the-best-lawyers-ones-to-watch-in-america"
    },
    {
     "k": "Trusts & estates attorneys",
     "n": "Terry Emmens · Tim Muck · Nick Scarfone · Karen Schaefer",
     "lead": "Barclay Damon (Rochester)",
     "t": "Listed in Best Lawyers 2027 for Trusts and Estates.",
     "src": "https://www.barclaydamon.com/press-releases/184-barclay-damon-attorneys-listed-in-2027-editions-of-the-best-lawyers-in-america-and-the-best-lawyers-ones-to-watch-in-america"
    },
    {
     "k": "Next generation",
     "n": "Amanda Delle Donne",
     "lead": "Barclay Damon (Rochester) · corporate, trusts and estates",
     "t": "Best Lawyers: Ones to Watch 2027 for Corporate Law and Trusts and Estates.",
     "src": "https://www.barclaydamon.com/press-releases/184-barclay-damon-attorneys-listed-in-2027-editions-of-the-best-lawyers-in-america-and-the-best-lawyers-ones-to-watch-in-america"
    },
    {
     "k": "Next generation",
     "n": "Ryan J. Belanger · Brendan H. Ewing",
     "lead": "Harris Beach Murtha (Pittsford) · trusts and estates",
     "t": "Best Lawyers: Ones to Watch 2027, Trusts and Estates.",
     "src": "https://www.harrisbeachmurtha.com/news/42-harris-beach-murtha-lawyers-named-2027-best-lawyers-ones-to-watch-in-america/"
    }
   ],
   "cny": [
    {
     "k": "Leading individuals",
     "n": "Gerald F. \"Gerry\" Stack",
     "lead": "Barclay Damon (Syracuse) · corporate, tax, trusts and estates",
     "t": "Listed in Best Lawyers since 1997 for Corporate Law, Tax Law and Trusts and Estates; a past managing director of the firm's Syracuse office.",
     "src": "https://www.bestlawyers.com/lawyers/gerald-f-gerry-stack/26992"
    },
    {
     "k": "Leading individuals",
     "n": "James (Jim) Canfield",
     "lead": "Barclay Damon (Syracuse) · M&A",
     "t": "Chambers USA 2026 Band 3, Upstate NY Corporate/M&A.",
     "src": "https://chambers.com/department/barclay-damon-llp-corporate-ma-usa-5:354:17820:1:120571"
    },
    {
     "k": "Leading individuals",
     "n": "Roderick C. McDonald",
     "lead": "Bond, Schoeneck & King · M&A",
     "t": "Chambers USA 2026 Band 4, Upstate NY Corporate/M&A; the only Bond lawyer individually ranked there.",
     "src": "https://chambers.com/department/bond-schoeneck-king-pllc-corporate-ma-usa-5:354:17820:1:66016"
    },
    {
     "k": "Leading individuals",
     "n": "Philip S. Bousquet",
     "lead": "Bousquet Holstein · corporate",
     "t": "Carries a Best Lawyers 2027 Lawyer of the Year badge in Syracuse; listed for Corporate Law.",
     "src": "https://www.bestlawyers.com/united-states/new-york/syracuse"
    },
    {
     "k": "Leading individuals",
     "n": "Cora A. Alsante",
     "lead": "Hancock Estabrook · trusts and estates",
     "t": "Best Lawyers 2027 Lawyer of the Year, Syracuse, for Trusts and Estates.",
     "src": "https://www.hancocklaw.com/news/32-hancock-estabrook-attorneys-recognized-by-the-best-lawyers-in-america-2027/"
    },
    {
     "k": "Law firms",
     "n": "Bond, Schoeneck & King PLLC",
     "lead": "Brian J. Butler, Chair (since 2024)",
     "t": "Syracuse-based. Butler, a litigator, succeeded Kevin M. Bernstein and was named to City & State's 2026 Upstate Power 100.",
     "web": "https://www.bsk.com",
     "src": "https://www.bsk.com/news-events-videos/brian-j-butler-named-to-2026-upstate-power-100-by-city-and-state-new-york"
    },
    {
     "k": "Law firms",
     "n": "Barclay Damon LLP",
     "lead": "M. Cornelia (Connie) Cahill, Managing Partner; David Burch, Deputy Managing Partner",
     "t": "Syracuse-rooted firm with offices including Boston and New Haven. 184 attorneys listed in Best Lawyers 2027.",
     "web": "https://www.barclaydamon.com",
     "src": "https://www.barclaydamon.com/press-releases/barclay-damon-announces-2026-changes-to-leadership-teams"
    },
    {
     "k": "Law firms",
     "n": "Hancock Estabrook, LLP",
     "lead": "Timothy P. Murphy, Managing Partner (since 2018)",
     "t": "Syracuse firm; 32 attorneys in Best Lawyers 2027. Added Ithaca's Barney, Grossman & Dubow.",
     "web": "https://www.hancocklaw.com",
     "src": "https://www.hancocklaw.com/people/timothy-p-murphy/"
    },
    {
     "k": "CPA firms",
     "n": "Dannible & McKee, LLP",
     "lead": "Victor W. Vaccaro Jr., Managing Partner (from July 1, 2026)",
     "t": "Syracuse CPA firm with 140+ professionals in Syracuse, Auburn, Binghamton, Schenectady and Tampa. Vaccaro succeeded the retiring Christopher Didio. Named Central New York's No. 1 CPA firm by number of CPAs in the CNY Business Journal's 2025 Book of Lists.",
     "src2": "https://www.dmcpas.com/news/dannible-mckee-secures-top-spot-as-1-cpa-firm-in-central-new-york-for-second-consecutive-year/",
     "src": "https://capitalregionchamber.com/news/dannible-mckee-names-victor-w-vaccaro-jr-managing-partner-to-lead-firms-next-chapter-of-growth/",
     "web": "https://www.dmcpas.com"
    },
    {
     "k": "CPA firms",
     "n": "Grossman St. Amour CPAs",
     "lead": "Managing partner not confirmed this pass",
     "t": "Syracuse CPA firm. Cause IQ lists 142 nonprofit clients, including Munson-Williams-Proctor Arts Institute and ProLiteracy Worldwide.",
     "src": "https://www.causeiq.com/vendors/grossman-st-amour-cpas-pllc,4470347585330333886/",
     "web": "https://gsacpas.com"
    },
    {
     "k": "M&A and corporate attorneys",
     "n": "Zachary R. Benjamin",
     "lead": "Costello, Cooney & Fearon",
     "t": "Listed in Best Lawyers 2027 for Mergers and Acquisitions Law, Syracuse.",
     "src": "https://www.ccf-law.com/costello-cooney-fearon-proudly-announces-attorneys-named-2027-best-lawyers/"
    },
    {
     "k": "Trusts & estates attorneys",
     "n": "Robert W. Connolly",
     "lead": "Costello, Cooney & Fearon",
     "t": "Listed in Best Lawyers 2027 for Trusts and Estates litigation, Syracuse.",
     "src": "https://www.ccf-law.com/costello-cooney-fearon-proudly-announces-attorneys-named-2027-best-lawyers/"
    },
    {
     "k": "Nonprofit CPAs",
     "n": "Grossman St. Amour CPAs",
     "lead": "142 nonprofit clients (Cause IQ)",
     "t": "Largest nonprofit client count found for a Central New York firm this pass; Dannible & McKee's count wasn't available.",
     "src": "https://www.causeiq.com/vendors/grossman-st-amour-cpas-pllc,4470347585330333886/",
     "web": "https://gsacpas.com"
    },
    {
     "k": "Office leaders at multi-office firms",
     "n": "Barclay Damon · Syracuse",
     "lead": "David Burch, Syracuse Office Managing Director (also firm Deputy Managing Partner)",
     "t": "Commercial litigator and white-collar defense lawyer.",
     "src": "https://www.barclaydamon.com/press-releases/barclay-damon-elects-deputy-managing-partner",
     "web": "https://www.barclaydamon.com"
    },
    {
     "k": "Office leaders at multi-office firms",
     "n": "Lippes Mathias · Syracuse",
     "lead": "Michael J. Compagni, Office Leader",
     "t": "Listed among Lippes Mathias office leaders in December 2025.",
     "src": "https://www.lippes.com/insights/lippes-mathias-announces-new-office-leaders-across-established-national-footprint-2989",
     "web": "https://www.lippes.com"
    },
    {
     "k": "M&A and corporate attorneys",
     "n": "Will Barclay · Chris Bonner · Jim Canfield · John Kelepurovski · Lynn Smith",
     "lead": "Barclay Damon (Syracuse)",
     "t": "Listed in Best Lawyers 2027 for Corporate Law.",
     "src": "https://www.barclaydamon.com/press-releases/184-barclay-damon-attorneys-listed-in-2027-editions-of-the-best-lawyers-in-america-and-the-best-lawyers-ones-to-watch-in-america"
    },
    {
     "k": "M&A and corporate attorneys",
     "n": "Roderick C. McDonald",
     "lead": "Bond, Schoeneck & King",
     "t": "A named contact for Bond's M&A practice (Syracuse phone); the firm is ranked in Chambers USA's Upstate NY Corporate/M&A Band 2.",
     "src": "https://www.bsk.com/uploads/Mergers-Acquisitions-2026.pdf"
    },
    {
     "k": "CPA firms",
     "n": "The Bonadio Group · Syracuse",
     "lead": "Office leader not re-verified this pass",
     "t": "Bonadio added Syracuse-based T. Gschwender & Associates, a credit risk management firm for banks, in August 2026.",
     "web": "https://www.bonadio.com",
     "src": "https://www.cpapracticeadvisor.com/2026/08/06/credit-risk-management-firm-joins-the-bonadio-group/188098/"
    },
    {
     "k": "Next generation",
     "n": "Amber L. Lawyer · Elizabeth L. Morgan",
     "lead": "Bond, Schoeneck & King (Syracuse) · M&A and corporate",
     "t": "Best Lawyers: Ones to Watch 2027 for Corporate Law, Mergers and Acquisitions, and Business Organizations.",
     "src": "https://www.bsk.com/news-events-videos/bond-announces-28-attorneys-named-to-2027-best-lawyers-in-america-ones-to-watch"
    },
    {
     "k": "Next generation",
     "n": "Daniel J. Nugent · Samantha E. Grossman",
     "lead": "Bond, Schoeneck & King (Syracuse)",
     "t": "Best Lawyers: Ones to Watch 2027 (Nugent for Business Organizations, Grossman for Trusts and Estates).",
     "src": "https://www.bsk.com/news-events-videos/bond-announces-28-attorneys-named-to-2027-best-lawyers-in-america-ones-to-watch"
    },
    {
     "k": "Next generation",
     "n": "Menachem Fischman · Danielle Katz · Karina Shahine",
     "lead": "Barclay Damon (Syracuse) · corporate, trusts and estates",
     "t": "Best Lawyers: Ones to Watch 2027 for Corporate Law; Katz and Shahine also for Trusts and Estates, Katz for Tax Law.",
     "src": "https://www.barclaydamon.com/press-releases/184-barclay-damon-attorneys-listed-in-2027-editions-of-the-best-lawyers-in-america-and-the-best-lawyers-ones-to-watch-in-america"
    },
    {
     "k": "Next generation",
     "n": "Maria C. Zumpano Withrow",
     "lead": "Harris Beach Murtha (Syracuse) · tax and family business",
     "t": "Best Lawyers: Ones to Watch 2027 for Tax Law and Closely Held Companies and Family Businesses Law.",
     "src": "https://www.harrisbeachmurtha.com/news/42-harris-beach-murtha-lawyers-named-2027-best-lawyers-ones-to-watch-in-america/"
    }
   ],
   "alb": [
    {
     "k": "Leading individuals",
     "n": "Brian Murphy",
     "lead": "Couch White (Albany) · head of Corporate/M&A",
     "t": "Chambers USA 2026 Band 4, Upstate NY Corporate/M&A; Couch White is headquartered in Albany.",
     "src": "https://chambers.com/department/couch-white-llp-corporate-ma-usa-5:354:17820:1:101456"
    },
    {
     "k": "Leading individuals",
     "n": "Charles Haviland · Justin Heller",
     "lead": "Whiteman Osterman & Hanna · co-chairs, business and corporate practice",
     "t": "Named by Chambers as the firm's key Corporate/M&A contacts (the firm is ranked Band 4; they are not individually banded).",
     "src": "https://chambers.com/department/whiteman-osterman-hanna-llp-corporate-ma-usa-5:354:17820:1:74249"
    },
    {
     "k": "Leading individuals",
     "n": "Jennifer M. Boll",
     "lead": "Bond, Schoeneck & King (Albany Managing Member) · corporate, M&A, succession",
     "t": "Advises privately held companies and individuals on M&A, tax, and estate and business succession planning.",
     "src": "https://www.bsk.com/news-events-videos/bond-names-new-leadership-for-its-albany-office"
    },
    {
     "k": "Leading individuals",
     "n": "Thomas J. Collura",
     "lead": "Hodgson Russ (Albany Office Managing Partner) · trusts and estates",
     "t": "Listed in Best Lawyers 2027 for Trusts and Estates.",
     "src": "https://www.hodgsonruss.com/newsroom/news/97-hodgson-russ-llp-attorneys-ranked-in-2027-edition-of-best-lawyers-in-america"
    },
    {
     "k": "Law firms",
     "n": "Whiteman Osterman & Hanna LLP",
     "lead": "Managing partner not confirmed this pass",
     "t": "Albany firm; 23 attorneys across 17 practice areas named to Best Lawyers 2027. Ranked Band 4 in Chambers USA Upstate NY Corporate/M&A.",
     "web": "https://woh.com",
     "src": "https://www.woh.com/news/3400/23-Whiteman-Osterman-Hanna-Attorneys-Named-to-Best-Lawyers-Lists-for-2027/"
    },
    {
     "k": "Law firms",
     "n": "Couch White, LLP",
     "lead": "Managing partner not confirmed this pass; Brian Murphy heads Corporate/M&A",
     "t": "Albany-headquartered firm with a Saratoga Springs office; ranked Band 4 in Chambers USA 2026 Upstate NY Corporate/M&A.",
     "web": "https://www.couchwhite.com",
     "src": "https://chambers.com/department/couch-white-llp-corporate-ma-usa-5:354:17820:1:101456"
    },
    {
     "k": "CPA firms",
     "n": "BST Gallagher Flynn",
     "lead": "Ron Guzior (BST & Co.) and Jason Hamilton (Gallagher, Flynn & Co.), managing partners of the merging firms",
     "t": "Latham's BST & Co. CPAs, which turned 50 in 2026, merged with South Burlington, Vt.-based Gallagher, Flynn & Co. in August 2026. Leadership of the combined firm wasn't stated.",
     "src": "https://www.cpapracticeadvisor.com/2026/08/19/bst-co-and-gallagher-flynn-merge-to-form-bst-gallagher-flynn/188762/",
     "web": "https://www.bstco.com"
    },
    {
     "k": "CPA firms",
     "n": "Teal Becker & Chiaramonte, CPAs",
     "lead": "Managing partner not confirmed this pass",
     "t": "Albany CPA firm. Cause IQ lists 167 nonprofit clients, including the New York State Sheriffs' Association.",
     "src": "https://www.causeiq.com/vendors/teal-becker-and-chiaramonte-cpas-pc,4471153040164304194",
     "web": "https://www.tbccpa.com"
    },
    {
     "k": "CPA firms",
     "n": "The Bonadio Group (Capital Region)",
     "lead": "Thomas Gianatasio, Regional Managing Partner, Capital Region",
     "t": "Gianatasio is also a named contact for Bonadio's not-for-profit practice.",
     "web": "https://www.bonadio.com",
     "src": "https://www.bonadio.com/industries/public-sector-not-for-profit/not-for-profit/"
    },
    {
     "k": "Nonprofit CPAs",
     "n": "Teal Becker & Chiaramonte · Bonadio (Capital Region)",
     "lead": "167 nonprofit clients (Teal Becker, Cause IQ)",
     "t": "Bonadio's statewide nonprofit book (1,601 clients) is led in part from its Capital Region office.",
     "src": "https://www.causeiq.com/vendors/teal-becker-and-chiaramonte-cpas-pc,4471153040164304194",
     "web": "https://www.tbccpa.com"
    },
    {
     "k": "Office leaders at multi-office firms",
     "n": "Barclay Damon · Albany",
     "lead": "Melissa M. Zambri, Albany Office Managing Director",
     "t": "Health care lawyer who has run the Albany office since 2018. Barclay Damon ranked No. 2 of 90 on the Albany Business Review's 2026 list of largest Albany-area law firms, with 42 Capital Region attorneys.",
     "src": "https://www.barclaydamon.com/news/barclay-damon-ranked-second-in-albany-business-review-largest-law-firms-in-the-albany-area-list-for-2026",
     "web": "https://www.barclaydamon.com"
    },
    {
     "k": "Office leaders at multi-office firms",
     "n": "Hodgson Russ · Albany",
     "lead": "Thomas J. Collura, Albany Office Managing Partner",
     "t": "Collura is also listed in Best Lawyers 2027 for Trusts and Estates.",
     "src": "https://www.hodgsonruss.com/contact/albany-office",
     "web": "https://www.hodgsonruss.com"
    },
    {
     "k": "Office leaders at multi-office firms",
     "n": "Bond, Schoeneck & King · Albany",
     "lead": "Jennifer M. Boll, Albany Managing Member; Robert F. Manfredo, Deputy (named Jan. 2023)",
     "t": "Boll's practice covers corporate, tax, M&A and estate and business succession planning.",
     "src": "https://www.bsk.com/news-events-videos/bond-names-new-leadership-for-its-albany-office",
     "web": "https://www.bsk.com"
    },
    {
     "k": "Office leaders at multi-office firms",
     "n": "Phillips Lytle · Albany",
     "lead": "Jeffrey B. Schwartz, Albany Office Leader",
     "t": "The office added a trusts and estates senior associate and a banking associate in July 2026.",
     "src": "https://phillipslytle.com/news-events/two-new-attorneys-join-phillips-lytles-albany-office/",
     "web": "https://phillipslytle.com"
    },
    {
     "k": "Office leaders at multi-office firms",
     "n": "Lippes Mathias · Albany and Saratoga Springs",
     "lead": "Leigh A. Hoffman (Albany); Karl J. Sleight (Saratoga Springs)",
     "t": "Named December 2025; Hoffman succeeded Keith R. Jacques. The Albany office moved to 677 Broadway.",
     "src": "https://www.lippes.com/insights/lippes-mathias-announces-new-office-leaders-across-established-national-footprint-2989",
     "web": "https://www.lippes.com"
    },
    {
     "k": "Office leaders at multi-office firms",
     "n": "Harris Beach Murtha · Albany and Saratoga Springs",
     "lead": "Mathew P. Barry, Office Managing Partner (named July 2025)",
     "t": "Co-leads the firm's financial institutions team.",
     "src": "https://www.harrisbeachmurtha.com/news/media-outlets-cover-new-capital-region-and-buffalo-office-managing-partners/",
     "web": "https://www.harrisbeachmurtha.com"
    },
    {
     "k": "M&A and corporate attorneys",
     "n": "Melissa Bennett",
     "lead": "Barclay Damon (Albany)",
     "t": "Listed in Best Lawyers 2027 for Corporate Law.",
     "src": "https://www.barclaydamon.com/press-releases/184-barclay-damon-attorneys-listed-in-2027-editions-of-the-best-lawyers-in-america-and-the-best-lawyers-ones-to-watch-in-america"
    },
    {
     "k": "Trusts & estates attorneys",
     "n": "Neil Breslin · Meaghan Murphy",
     "lead": "Barclay Damon (Albany)",
     "t": "Listed in Best Lawyers 2027 for Trusts and Estates.",
     "src": "https://www.barclaydamon.com/press-releases/184-barclay-damon-attorneys-listed-in-2027-editions-of-the-best-lawyers-in-america-and-the-best-lawyers-ones-to-watch-in-america"
    },
    {
     "k": "CPA firms",
     "n": "UHY",
     "lead": "Albany office leader not confirmed this pass",
     "t": "Named the Capital Region's largest accounting firm by number of CPAs on the Albany Business Review's list (March 2025); in the list's top five since 2016.",
     "web": "https://uhy-us.com",
     "src": "https://uhy-us.com/newsroom/2025/march/uhy-named-top-accounting-firm-in-capital-region-by-albany-business-review"
    },
    {
     "k": "Next generation",
     "n": "Jessica M. Blanchette",
     "lead": "Bond, Schoeneck & King (Albany) · corporate",
     "t": "Best Lawyers: Ones to Watch 2027, Corporate Law.",
     "src": "https://www.bsk.com/news-events-videos/bond-announces-28-attorneys-named-to-2027-best-lawyers-in-america-ones-to-watch"
    },
    {
     "k": "Next generation",
     "n": "Zana M. Beck · Amanda A. Johnson",
     "lead": "Harris Beach Murtha (Albany) · corporate",
     "t": "Best Lawyers: Ones to Watch 2027, Corporate Law.",
     "src": "https://www.harrisbeachmurtha.com/news/42-harris-beach-murtha-lawyers-named-2027-best-lawyers-ones-to-watch-in-america/"
    },
    {
     "k": "Next generation",
     "n": "Kaitlynn Chopra",
     "lead": "Barclay Damon (Albany) · trusts and estates",
     "t": "Best Lawyers: Ones to Watch 2027, Trusts and Estates.",
     "src": "https://www.barclaydamon.com/press-releases/184-barclay-damon-attorneys-listed-in-2027-editions-of-the-best-lawyers-in-america-and-the-best-lawyers-ones-to-watch-in-america"
    }
   ],
   "chambers": {
    "h": "Chambers USA: Corporate/M&A, New York Upstate",
    "src": "https://chambers.com/legal-rankings/corporate-ma-new-york-upstate-5:354:17820:1",
    "bands": [
     [
      "Band 1",
      "Harter Secrest & Emery · Hodgson Russ · Nixon Peabody"
     ],
     [
      "Band 2",
      "Barclay Damon · Bond, Schoeneck & King · Lippes Mathias · Phillips Lytle"
     ],
     [
      "Band 3",
      "Akerman · Woods Oviatt Gilman · Harris Beach Murtha"
     ],
     [
      "Band 4",
      "Couch White · Whiteman Osterman & Hanna"
     ]
    ]
   }
  },
  stateData: [["Industrial Development Agency project data (every IDA deal statewide, with incentives and jobs)", "https://abo.ny.gov/industrial-development-agencies-project-data"], ["NYS Comptroller local government data (budgets, debt, fiscal stress)", "https://www.osc.ny.gov/local-government/data"], ["Regional Economic Development Councils: Consolidated Funding Application awards", "https://regionalcouncils.ny.gov/cfa"], ["Open NY (state open data portal)", "https://data.ny.gov/"], ["NYS Board of Elections campaign finance search", "https://publicreporting.elections.ny.gov/"], ["NYS Department of State corporation and business entity search", "https://dos.ny.gov/corporation-and-business-entity-search-database"], ["Labor Market Briefings (NYS DOL)", "https://dol.ny.gov/labor-market-briefings"]],
  // Public companies headquartered in the four regions. Every HQ is taken from a recent SEC filing or company release (src).
  pubcos: [
    { n: "M&T Bank", tk: "MTB", ex: "NYSE", hq: "Buffalo", r: ["buf"], ind: "Banking", src: "https://www.sec.gov/Archives/edgar/data/0000036270/000119312526164027/d133845d8k.htm" },
    { n: "Moog Inc.", tk: "MOG.A", ex: "NYSE", hq: "East Aurora", r: ["buf"], ind: "Aerospace & motion controls", src: "https://www.sec.gov/Archives/edgar/data/67887/000162828026051250/ex991-73126.htm" },
    { n: "National Fuel Gas", tk: "NFG", ex: "NYSE", hq: "Williamsville", r: ["buf"], ind: "Natural gas utility & upstream", src: "https://www.sec.gov/Archives/edgar/data/0000070145/000119312526447515/d171064d8k.htm" },
    { n: "Constellation Brands", tk: "STZ", ex: "NYSE", hq: "Rochester", r: ["roc"], ind: "Beer, wine & spirits", src: "https://ir.cbrands.com/sec-filings/all-sec-filings/content/0000016918-26-000039/stzex992_10620268k.htm" },
    { n: "Paychex", tk: "PAYX", ex: "Nasdaq", hq: "Rochester", r: ["roc"], ind: "Payroll & HR services", src: "https://investor.paychex.com/sec-filings/all-sec-filings/content/0001193125-26-382807/d112120ddefa14a.htm" },
    { n: "Eastman Kodak", tk: "KODK", ex: "NYSE", hq: "Rochester", r: ["roc"], ind: "Print, advanced materials & chemicals", src: "https://www.sec.gov/Archives/edgar/data/0000031235/000119312526445409/kodk-20261103.htm" },
    { n: "Corning Incorporated", tk: "GLW", ex: "NYSE", hq: "Corning", r: ["roc"], ind: "Glass, optical fiber & materials", src: "https://www.sec.gov/Archives/edgar/data/0000024741/000002474126000273/glw-20261027.htm" },
    { n: "Plug Power", tk: "PLUG", ex: "Nasdaq", hq: "Slingerlands", r: ["alb"], ind: "Hydrogen & fuel cells", src: "https://www.sec.gov/Archives/edgar/data/0001093691/000110465926124487/tm2629363d1_8k.htm" },
    { n: "GlobalFoundries", tk: "GFS", ex: "Nasdaq", hq: "Malta", r: ["alb"], ind: "Semiconductors", src: "https://investors.gf.com/news-releases/news-release-details/globalfoundries-reports-third-quarter-2026-financial-results" },
    { n: "Gibraltar Industries", tk: "ROCK", ex: "Nasdaq", hq: "Buffalo", r: ["buf"], ind: "Building products", src: "https://www.sec.gov/Archives/edgar/data/912562/000091256226000173/rock-20260930.htm" },
    { n: "Graham Corp", tk: "GHM", ex: "NYSE", hq: "Batavia", r: ["buf"], ind: "Vacuum, heat-transfer and defense equipment", src: "https://www.sec.gov/Archives/edgar/data/716314/000119312526448595/ghm-20260930.htm" },
    { n: "Transcat", tk: "TRNS", ex: "Nasdaq", hq: "Rochester", r: ["roc"], ind: "Calibration services and test equipment", src: "https://www.sec.gov/Archives/edgar/data/99302/000162828026069462/trns-20260926.htm" },
    { n: "Monro, Inc.", tk: "MNRO", ex: "Nasdaq", hq: "Fairport", r: ["roc"], ind: "Automotive service", src: "https://www.sec.gov/Archives/edgar/data/876427/000087642726000012/mnro-20260926x10q.htm" },
    { n: "Vuzix", tk: "VUZI", ex: "Nasdaq", hq: "West Henrietta", r: ["roc"], ind: "Smart glasses", src: "https://www.sec.gov/Archives/edgar/data/1463972/000110465926126205/vuzi-20260930x10q.htm" },
    { n: "Seneca Foods", tk: "SENEA", ex: "Nasdaq", hq: "Marion", r: ["roc"], ind: "Packaged fruits and vegetables", src: "https://www.sec.gov/Archives/edgar/data/88948/000143774926034938/senea20261003_10q.htm" },
    { n: "Financial Institutions (Five Star Bank)", tk: "FISI", ex: "Nasdaq", hq: "Warsaw", r: ["roc"], ind: "Banking", src: "https://www.sec.gov/Archives/edgar/data/862831/000119312526453561/fisi-20260930.htm" },
    { n: "Community Financial System", tk: "CBU", ex: "NYSE", hq: "Syracuse", r: ["cny"], ind: "Banking, benefits and insurance", src: "https://www.sec.gov/Archives/edgar/data/723188/000110465926123882/cbu-20260930x10q.htm" },
    { n: "NBT Bancorp", tk: "NBTB", ex: "Nasdaq", hq: "Norwich", r: ["cny"], ind: "Banking", src: "https://www.sec.gov/Archives/edgar/data/790359/000114036126042473/ef20080579_10q.htm" },
    { n: "TrustCo Bank Corp NY", tk: "TRST", ex: "Nasdaq", hq: "Albany", r: ["alb"], ind: "Banking", src: "https://www.sec.gov/Archives/edgar/data/357301/000114036126042445/ef20080637_10q.htm" },
    { n: "Arrow Financial", tk: "AROW", ex: "Nasdaq", hq: "Glens Falls", r: ["alb"], ind: "Banking", src: "https://www.sec.gov/Archives/edgar/data/717538/000071753826000138/arow-20260930.htm" },
    { n: "Chemung Financial", tk: "CHMG", ex: "Nasdaq", hq: "Elmira", r: ["cny"], ind: "Banking", src: "https://www.sec.gov/Archives/edgar/data/763563/000162828026070818/chmg-20260930.htm" }
  ],
  // Material SEC filings and releases from the companies above. k: results | deal | people | capital | gov (governance/proxy).
  filings: [
    {"d": "2026-12-02", "tk": "GLW", "form": "8-K", "k": "people", "r": ["roc"], "h": "Corning adds Constellation Energy's Daniel Eggers to its board", "s": "Eggers, 51, Constellation's senior EVP for finance and data economy (CFO 2022–2025), joined the board Dec. 1 and the Audit and Finance committees; the board now has 11 directors. He stands for election at the 2027 annual meeting.", "src": "https://www.sec.gov/Archives/edgar/data/0000024741/000120677426000621/glw4723971-8k.htm"},
    {"d": "2026-11-23", "tk": "MNRO", "form": "8-K", "k": "gov", "r": ["roc"], "h": "Monro suspends its dividend", "s": "The board elected Nov. 19 not to declare a cash dividend for the fiscal 2027 third quarter (ending Dec. 26, 2026) and suspended future dividends until it acts again (Item 7.01).", "src": "https://www.sec.gov/Archives/edgar/data/876427/000119312526471010/d125105d8k.htm"},
    {"d": "2026-11-19", "tk": "CHMG", "form": "8-K", "k": "people", "r": ["cny"], "h": "Chemung director Robert H. Dalrymple to retire Dec. 31", "s": "Dalrymple notified the company Nov. 18 that he will retire from the boards of Chemung Financial and Chemung Canal Trust Company effective Dec. 31, 2026; no appointment was announced.", "src": "https://www.sec.gov/Archives/edgar/data/763563/000117184326007595/f8k_111926.htm"},
    {"d": "2026-11-20", "tk": "MOG.A", "form": "8-K", "k": "results", "r": ["buf"], "h": "Moog fiscal 2026 sales up 17% to $4.52B; guides $4.95B for 2027", "s": "Q4 sales $1,254.1M (up 20%), adjusted EPS $3.37. FY2026 sales $4,522.9M, adjusted EPS $12.36 (GAAP $13.11), free cash flow $307.2M. FY2027 guidance: $4,950M sales, adjusted EPS $13.30 ± $0.25.", "src": "https://www.sec.gov/Archives/edgar/data/0000067887/000162828026075170/ex991-112026.htm"},
    {"d": "2026-11-04", "tk": "NFG", "form": "8-K", "k": "results", "r": ["buf"], "h": "National Fuel fiscal 2026 adjusted EPS $7.55; Seneca Resources spin-off still 2H 2027", "s": "FY2026 adjusted EPS $7.55 vs $6.91 (GAAP $7.02). FY2027 guidance $6.00–$6.40 at $2.85 gas; capex $1.09B–$1.22B. Separation of the upstream and gathering business as Seneca Resources still expected in 2H calendar 2027.", "src": "https://www.sec.gov/Archives/edgar/data/0000070145/000007014526000037/nfg-9302026xexhibit99x8k.htm"},
    {"d": "2026-11-13", "tk": "VUZI", "form": "8-K", "k": "results", "r": ["roc"], "h": "Vuzix Q3 revenue falls to $0.7M; net loss $8.4M", "s": "Revenue $0.7M vs. $1.2M a year earlier; net loss $8.4M ($0.10 a share). Cash $9.2M with no debt.", "src": "https://www.ledinside.com/news/2026/11/2026_11_16_03"},
    {"d": "2026-11-05", "tk": "ROCK", "form": "8-K", "k": "people", "r": ["buf"], "h": "Gibraltar CFO Joe Lovechio resigns; Jeffrey Watorek interim", "s": "Effective Nov. 20; Treasurer Jeffrey Watorek steps in while the board searches.", "src": "https://ir.gibraltar1.com/node/25196/pdf"},
    {"d": "2026-11-05", "tk": "ROCK", "form": "8-K", "k": "results", "r": ["buf"], "h": "Gibraltar Q3 sales up 54% on OmniMax; 2026 outlook cut", "s": "Net sales $479.6M (OmniMax $160.7M); adjusted EPS $1.01. Guidance cut to $1.64B–$1.66B sales and $2.25–$2.40 adjusted EPS.", "src": "https://www.gurufocus.com/news/9174786/gibraltar-industries-reports-q3-eps-of-069-and-revenue-of-4796m-missing-expectations-amid-acquisition-costs"},
    {"d": "2026-11-05", "tk": "GHM", "form": "8-K", "k": "results", "r": ["buf"], "h": "Graham fiscal Q2 sales up 6%; record $561.3M backlog", "s": "Net sales $69.8M, diluted EPS $0.39, adjusted EBITDA $10.3M; guidance reiterated.", "src": "https://www.tipranks.com/news/company-announcements/graham-reports-strong-second-quarter-fiscal-2027-results"},
    {"d": "2026-11-03", "tk": "TRNS", "form": "8-K", "k": "results", "r": ["roc"], "h": "Transcat fiscal Q2 revenue up 18% to $97.1M", "s": "Service revenue $64.8M (16% organic growth); diluted EPS $0.25, adjusted $0.64. Service growth outlook raised.", "src": "https://www.fool.com/earnings/call-transcripts/2026/11/04/transcat-trns-q2-2027-earnings-call-transcript/"},
    { d: "2026-11-09", tk: "PLUG", form: "8-K", k: "results", r: ["alb"], h: "Plug Power reports third-quarter results", s: "Results filed Nov 9. Its Oct 15 preview guided Q3 revenue growth of more than 10% over Q3 2025 and net cash usage of about $28 million. The annual Plug Symposium is Nov 19.", src: "https://www.sec.gov/Archives/edgar/data/0001093691/000110465926124487/tm2629363d1_8k.htm" },
    { d: "2026-11-04", tk: "NFG", form: "8-K", k: "results", r: ["buf"], h: "National Fuel closes fiscal 2026 with adjusted EPS up 9%", s: "GAAP EPS $7.02 (vs. $5.68 in fiscal 2025); adjusted EPS $7.55. Raised the dividend for the 56th straight year, to $2.22 a share annually.", src: "https://www.sec.gov/Archives/edgar/data/0000070145/000007014526000037/nfg-9302026xexhibit99x8k.htm" },
    { d: "2026-11-04", tk: "GFS", form: "Release", k: "results", r: ["alb"], h: "GlobalFoundries Q3: revenue $1.9B, up 13% from a year ago", s: "Net revenue $1,899M. Diluted EPS $(0.49); non-IFRS EPS $0.53. Cash and securities $3.2B. Board approved a $0.12 dividend payable Jan 14, 2027.", src: "https://www.manilatimes.net/2026/11/04/tmt-newswire/globenewswire/globalfoundries-reports-third-quarter-2026-financial-results/2461608" },
    { d: "2026-11-03", tk: "KODK", form: "8-K", k: "results", r: ["roc"], h: "Kodak Q3: revenue up 3%, net income $21M", s: "Revenue $276M (vs. $269M); GAAP net income $21M (vs. $13M). Cash rose $27M in the quarter to $317M.", src: "https://www.sec.gov/Archives/edgar/data/0000031235/000119312526445409/kodk-ex99_1.htm" },
    { d: "2026-10-27", tk: "GLW", form: "8-K", k: "results", r: ["roc"], h: "Corning Q3 core sales up 19% to $5.08B", s: "Core EPS $0.91; GAAP EPS $0.78. Signed four long-term, multibillion-dollar customer agreements in the quarter, including Verizon and AT&T.", src: "https://www.sec.gov/Archives/edgar/data/0000024741/000002474126000273/glw-20261027xex99xq32026.htm" },
    { d: "2026-10-16", tk: "MTB", form: "8-K", k: "results", r: ["buf"], h: "M&T Bank Q3 net income $775M", s: "$5.04 per diluted share. Investor presentation posted the same day.", src: "https://www.sec.gov/Archives/edgar/data/0000036270/000003627026000057/mbt-20261016.htm" },
    { d: "2026-10-14", tk: "NFG", form: "8-K", k: "deal", r: ["buf"], h: "National Fuel plans to split into two public companies", s: "Plans a tax-free spin-off of its Integrated Upstream and Gathering business. Two weeks earlier (Oct 1) it closed the purchase of CenterPoint's Ohio gas utility.", src: "https://www.sec.gov/Archives/edgar/data/70145/000119312526420980/d100431d8k.htm" },
    { d: "2026-10-06", tk: "STZ", form: "8-K", k: "deal", r: ["roc"], h: "Constellation Brands buys RTD brand SpikedAde", s: "$75M at closing for 100% of the business, plus up to $278M more over five years based on performance. Filed alongside Q2 fiscal 2027 results.", src: "https://ir.cbrands.com/sec-filings/all-sec-filings/content/0000016918-26-000039/stzex992_10620268k.htm" },
    { d: "2026-09-17", tk: "PLUG", form: "8-K", k: "people", r: ["alb"], h: "Plug Power COO Dean Fullerton resigns", s: "Effective Oct 23, 2026, to take a position at another company.", src: "https://www.sec.gov/Archives/edgar/data/1093691/000110465926110021/tm2626024d1_8k.htm" },
    { d: "2026-09-04", tk: "PAYX", form: "DEF 14A", k: "gov", r: ["roc"], h: "Paychex proxy: 10 directors up for election Oct 15", s: "Board shrinks from 11 to 10 as director Kara Wilson does not stand again. CEO John Gibson joined ManpowerGroup's board in August 2026. Nominees include chairman Martin Mucci and Thomas Bonadio, founder of The Bonadio Group.", src: "https://investor.paychex.com/sec-filings/all-sec-filings/content/0001193125-26-382805/d111983ddef14a.htm" },
    { d: "2026-07-31", tk: "MOG.A", form: "8-K", k: "results", r: ["buf"], h: "Moog posts record Q3 and raises fiscal 2026 guidance", s: "Now guiding $4.4B in sales and $11.65 adjusted EPS (from $4.3B and $10.60).", src: "https://www.sec.gov/Archives/edgar/data/67887/000162828026051250/ex991-73126.htm" }
  ],
  // Early signals: WARN layoff/closure notices (t: warn), IDA incentive applications and agendas (t: ida), and major honors lists (t: honor).
  signals: [
    {"d": "2026-11-10", "t": "warn", "r": ["buf"], "h": "WARN: Health Research Inc. lists 760 positions at its Elm & Carlton Buffalo site", "s": "Reductions start Dec. 24 (reason: contract termination). The report ties it to a state bill (A11547/S10628) authorizing the transfer of HRI's Buffalo Division to Roswell Park Cancer Research Corporation, with employees moving to equivalent roles, so it reads as a transfer rather than a closure. Whether the bill has been signed was not confirmed. DOL listing not opened this pass.", "src": "https://whatnow.com/news/local-news/a-new-york-research-nonprofit-is-planning-760-layoffs-in-buffalo-campus/"},
    {"d": "2026-11-18", "t": "ida", "r": ["buf"], "h": "ECIDA agenda: $7.1M Buffalo Solar project in Alden", "s": "The Nov. 18 board agenda listed an inducement resolution for 12319 Broadway, LLC/Buffalo Solar: $749,368 in incentives on $7,149,090 of investment, plus an amendment for Upstate Niagara Cooperative. Vote outcome not confirmed (minutes not yet posted).", "src": "https://www.ecidany.com/documents/2026%20Board%20Documents/Agenda%20Only/ECIDA%20Board%20Agenda%20-November%202026.pdf"},
    {"d": "2026-11-21", "t": "ida", "r": ["buf"], "h": "Niagara County IDA: preliminary OK for a $15.47M Niagara Hyundai dealership", "s": "Joe Cecconi's Chrysler Complex seeks $574,251 in exemptions for the EV-servicing portion; hearing Dec. 2.", "src": "https://www.yahoo.com/news/us/articles/hyundai-dealership-seeking-ida-incentives-224600289.html"},
    {"d": "2026-11-20", "t": "ida", "r": ["buf"], "h": "Niagara County IDA: preliminary OK for Nexamp's $13.3M Pendleton battery site", "s": "$2.57M in property tax exemptions under a 25-year PILOT plus $850,000 in sales tax exemptions; hearing Dec. 1.", "src": "https://www.yahoo.com/news/us/articles/nexamp-seeking-ida-incentives-pendleton-045900122.html"},
    {"d": "2026-11-20", "t": "ida", "r": ["cny"], "h": "Oneida County IDA advances Copper Village and a Griffiss hotel", "s": "Preliminary approval for the $156.1M Copper Village (33-year PILOT, about $19.2M–$19.7M) and about $3.9M in breaks for Indus Hospitality's $23.8M, 90-room Home2 Suites at Griffiss park.", "src": "https://www.romesentinel.com/news/oneida-county-ida-advances-tax-breaks-for-rome-housing-hotel-projects/article_fd1ff90e-8180-4531-a174-b05af58a4c3b.html"},
    {"d": "2026-11-04", "t": "warn", "r": ["roc"], "h": "Watermark Retirement Communities: 29 Rochester jobs in WARN filing", "s": "Effective Dec. 1, 2026, per a WARN tracker (NYS DOL listing not opened).", "src": "https://warnact.io/state-new-york"},
    {"d": "2026-11-06", "t": "ida", "r": ["alb"], "h": "Rensselaer County IDA: $22M in breaks for MetLife's $288M data center", "s": "Approved after a Nov. 6 hearing; no new jobs.", "src": "https://www.datacenterdynamics.com/en/news/rensselaer-county-approves-22m-tax-breaks-for-metlife-new-york-data-center/"},
    { d: "2026-10-01", t: "warn", r: ["buf"], h: "Goodyear to lay off 51 in Niagara Falls", s: "Closing its Niagara Falls plant by year-end, along with a sister chemical facility in Texas.", src: "https://www.audacy.com/wben/news/business/a-number-of-goodyear-employees-to-be-laid-off" },
    { d: "2026-08-28", t: "warn", r: ["roc"], h: "KJ Quality Logistics closing in Rochester (41 jobs)", s: "Closure effective Nov 26, 2026.", src: "https://warnact.io/state-new-york" },
    { d: "2026-07-21", t: "warn", r: ["cny"], h: "Novanta closing North Syracuse site (49 jobs)", s: "Closure effective Mar 31, 2027.", src: "https://warnact.io/state-new-york" },
    { d: "2026-09-23", t: "ida", r: ["buf"], h: "ECIDA induces Niagara Power Transformer: $71.2M project in Cheektowaga", s: "$2.19M in incentives on $71,203,457 of private investment.", src: "https://www.ecidany.com/documents/2026%20Board%20Documents/Agenda%20Only/ECIDA%20Board%20Agenda%20-September%202026.pdf" },
    { d: "2026-07-14", t: "ida", r: ["roc"], h: "WDG2 seeks $1.6M in COMIDA abatements for Perinton apartments", s: "For the $10.6M Hartwell Heights project.", src: "https://rbj.net/tag/hartwell-heights/" },
    { d: "2026-10-09", t: "honor", r: ["roc"], h: "RBJ names 21 Icon Honors recipients", s: "For long-standing leadership in the Rochester business community; honored Dec 14 at the Genesee Valley Club and profiled Dec 18.", src: "https://rbj.net/2026/10/09/rbj-announces-2026-icon-honors-honorees/" },
    { d: "2026-09-18", t: "honor", r: ["roc"], h: "RBJ Forty Under 40, class of 2026", s: "Honored Nov 17 at The Strong; profiles in the Nov 20 issue.", src: "https://rbj.net/2026/09/18/2026-forty-under-40-honorees-announced/" },
    { d: "2026-07", t: "honor", r: ["buf","roc","cny","alb"], h: "City & State: 2026 Upstate Power 100", s: "Annual list of the most influential people from Western New York to the North Country.", src: "https://www.cityandstateny.com/power-lists/2026/07/2026-upstate-power-100/414939/" }
  ],
  // ---------------- SPORTS (added 2026-12-06): per region pro / college / hs cards and press; news with lvl ----------------
  sports: {
    note: "Major-league pro teams, Division I programs plus selected Division III schools, and high school champions and standouts named in local coverage. Every item links to its source.",
    buf: {
      pro: [
        {"n": "Buffalo Bills", "lead": "NFL · Highmark Stadium, Orchard Park", "t": "10-1 and leading the NFL after Week 12, with seven straight wins; the only loss was 29-26 at home to New England in Week 4. Joe Brady is in his first season as head coach after replacing Sean McDermott in January 2026. The Patriots rematch is set for Dec. 6.", "players": [["Josh Allen", "QB · franchise quarterback"], ["James Cook", "RB · 117 rushing yards and a TD in the Thanksgiving win over Kansas City; 107 vs. Minnesota"], ["Tyler Bass", "K · 57-yard field goal at the final whistle to beat the Chiefs 13-10; franchise-record 24 straight field goals as of Nov. 9"], ["Davison Igbinosun", "CB · rookie tied for the NFL lead with 14 passes defended, plus two interceptions"], ["Khalil Shakir", "WR · veteran receiver"]], "web": "https://www.buffalobills.com", "src": "https://www.buffalobills.com/news/that-s-our-motivation-for-the-week-buffalo-looks-for-redemption-against-the-patriots-in-week-13"},
        {"n": "Buffalo Sabres", "lead": "NHL · KeyBank Center, Buffalo", "t": "12-11-5 under coach Lindy Ruff after a 4-0 win at Calgary on Dec. 3, mid-way through a western road trip. A 7-4-3 start was built on comeback wins; the penalty kill has been a weak spot.", "players": [["Tage Thompson", "C · team-leading 17 goals as of Nov. 23"], ["Zach Benson", "LW · team-leading 17 assists as of Nov. 23; scored in his Dec. 3 return from injury"], ["Ukko-Pekka Luukkonen", "G · 100th NHL win Nov. 22; 35-save shutout at Calgary"], ["Rasmus Dahlin", "D · captain; 20 points in 25 games as of Dec. 3"], ["Jack Quinn", "RW · 13 goals as of Nov. 23"]], "web": "https://www.nhl.com/sabres", "src": "https://nhl.com/news/buffalo-sabres-calgary-flames-game-recap-december-3-2026"}
      ],
      college: [
        {"n": "University at Buffalo — football", "lead": "NCAA D-I FBS · Mid-American Conference", "t": "Pete Lembo's Bulls won seven straight to finish the regular season 9-3 (7-1 MAC), then lost the MAC Championship Game 17-16 to Toledo in Detroit on Dec. 5. Now 9-4; bowl destination not yet confirmed.", "players": [["Messiah Burch", "RB · 1,440 rushing yards entering the title game, most in the MAC and fifth in FBS"]], "web": "https://ubbulls.com", "src": "https://africa.espn.com/college-football/team/schedule/_/id/2084/buffalo"},
        {"n": "University at Buffalo — men's basketball", "lead": "NCAA D-I · Mid-American Conference", "t": "4-5 (1-1 MAC) after a home win over Miami (OH); beat Canisius but lost the Big 4 game at St. Bonaventure.", "players": [], "web": "https://ubbulls.com", "src": "https://africa.espn.com/mens-college-basketball/team/schedule/_/id/2084"},
        {"n": "St. Bonaventure — men's basketball", "lead": "NCAA D-I · Atlantic 10", "t": "8-1 in the first season under alumnus Mike MacDonald, hired from Daemen to succeed the retired Mark Schmidt. Only loss came in the opener; wins include Canisius, Buffalo and Florida Atlantic.", "players": [["Benjamin Bill", "F/C · 28 points on 13-of-15 shooting vs. Cornell"], ["Ari Fulton", "F · 14 points and 8 rebounds vs. Cornell"], ["Taj Au-Duke", "G · 10 points and 5 assists vs. Cornell"]], "web": "https://gobonnies.com", "src": "https://africa.espn.com/mens-college-basketball/team/schedule/_/id/179"},
        {"n": "Niagara — men's basketball", "lead": "NCAA D-I · MAAC", "t": "4-6 overall but 2-0 and atop the league after home wins over Mount St. Mary's and Rider (overtime). Non-conference schedule included road losses at West Virginia and Iowa State.", "players": [], "web": "https://purpleeagles.com", "src": "https://africa.espn.com/mens-college-basketball/team/schedule/_/id/315"},
        {"n": "Canisius — men's basketball", "lead": "NCAA D-I · MAAC", "t": "4-7 (0-2) after home losses to Rider and Mount St. Mary's to open league play. Season began at Penn State, its first opener against a Big Ten school since 1984-85.", "players": [], "web": "https://gogriffs.com", "src": "https://africa.espn.com/mens-college-basketball/team/schedule/_/id/2099"}
      ],
      hs: [
        {"n": "Section VI football — Class A", "lead": "West Seneca West · sectional champion", "t": "Came back from 12-0 down to beat Grand Island 21-18 at UB's stadium for its first Section VI title since 2017, then advanced to the Far West Regional against Hilton. First year the Section VI finals moved from Highmark Stadium to UB.", "players": [["Alex Quarantello", "West Seneca West · football · go-ahead TD catch, blocked punt and clinching interception in the final"], ["Mason Anderson", "West Seneca West · football · threw the go-ahead 12-yard TD pass in the final"], ["Owen Koziol", "West Seneca West · football · 24-yard blocked-punt return for a TD in the final"]], "src": "https://www.buffalobills.com/news/buffalo-bills-recognize-these-wny-high-school-football-coaches-week-11-2026"},
        {"n": "Section VI football — Albion/Medina OC Rivals", "lead": "First-year merged program · B1 co-champion", "t": "Shared the B1 title with West Seneca East at 6-1 and beat Pioneer 21-6 in the Class B semifinal; coach Eric Valley was B1 Coach of the Year. Class B final score not re-verified this pass.", "players": [["Elijah Doxey", "Albion/Medina · football · B1 Division Player of the Year"], ["Noah Harrison", "Albion/Medina · football · first-team B1 all-star; two TDs and 12 tackles in the semifinal"], ["Preston Woodworth", "Albion/Medina · football · first-team B1 all-star at quarterback"]], "src": "https://www.buffalobills.com/news/buffalo-bills-recognize-these-wny-high-school-football-coaches-week-10-2026"}
      ],
      press: [
        {"n": "The Buffalo News", "lead": "Buffalo daily · Bills, Sabres, colleges, high schools", "t": "Bills and Sabres beats, Big 4 colleges and Section VI.", "web": "https://buffalonews.com/sports/"},
        {"n": "WGR 550", "lead": "WGR 550 SportsRadio · Bills and Sabres flagship", "t": "Sports talk and radio home of both pro teams.", "web": "https://www.audacy.com/wgr550"},
        {"n": "WKBW 7 Sports", "lead": "WKBW (ABC) · TV sports", "t": "Pro, college and Section VI coverage, including sectional finals.", "web": "https://www.wkbw.com/sports"},
        {"n": "WGRZ 2 Sports", "lead": "WGRZ (NBC) · TV sports", "t": "Bills, Sabres and WNY high school coverage.", "web": "https://www.wgrz.com/sports"},
        {"n": "Buffalo Rumblings", "lead": "SB Nation · Bills", "t": "Bills analysis and news.", "web": "https://www.buffalorumblings.com"},
        {"n": "Die By The Blade", "lead": "SB Nation · Sabres", "t": "Sabres analysis and news.", "web": "https://www.diebytheblade.com"},
        {"n": "The Post-Journal", "lead": "Jamestown · Southern Tier sports", "t": "Chautauqua County high schools, the Bonnies and local colleges.", "web": "https://www.post-journal.com/sports/"},
        {"n": "Orleans Hub", "lead": "Orleans County sports", "t": "Albion, Medina and OC Rivals coverage and all-star teams.", "web": "https://orleanshub.com/local-sports/"},
        {"n": "The Batavian", "lead": "Genesee County sports", "t": "Batavia-area Section V high school coverage.", "web": "https://thebatavian.com"},
        {"n": "The Spectrum", "lead": "UB student newspaper · UB Bulls", "t": "Student coverage of UB football and basketball.", "web": "https://www.ubspectrum.com"}
      ]
    },
    roc: {
      pro: [
      ],
      college: [
        {"n": "Cornell — men's ice hockey", "lead": "NCAA D-I · ECAC Hockey · Lynah Rink, Ithaca", "t": "6-5-0 after a 3-2 overtime win over No. 14 Boston University on Dec. 4 and a 4-1 home win over RIT on Dec. 5; earlier beat Maine 3-2 at Madison Square Garden. ECAC start uneven, with losses to Quinnipiac, Yale and Clarkson. Holy Cross visits Dec. 8.", "players": [["Caton Ryan", "F · sophomore; OT winner vs. BU, five-game point streak"], ["Jake Kraft", "F · power-play winner vs. Maine; tying goal vs. BU"], ["Mathis Rousseau", "G · 36 saves vs. Maine, his former team"]], "web": "https://cornellbigred.com", "src": "https://www.fingerlakes1.com/2026/12/04/cornell-mens-hockey-hosts-no-14-boston-university-tonight-rit-saturday/"},
        {"n": "Cornell — women's ice hockey", "lead": "NCAA D-I · ECAC Hockey", "t": "No. 10 and 8-5-1 (4-3-1 ECAC) entering a Dec. 4–5 North Country trip to No. 5 Clarkson and St. Lawrence.", "players": [["Annelies Bergmann", "G · Cornell career records for wins (69) and shutouts (23)"], ["Piper Grober", "F · team-high 8 goals"], ["Lindzi Avar", "F · shares the team points lead (12)"]], "web": "https://cornellbigred.com", "src": "https://www.fingerlakes1.com/2026/12/02/cornell-womens-hockey-visits-no-5-clarkson-st-lawrence-this-weekend/"},
        {"n": "Cornell — football", "lead": "NCAA D-I FCS · Ivy League", "t": "Finished 4-6 (2-5 Ivy) after a 46-45 overtime loss to Columbia on a two-point pass on Nov. 21; Cornell gained 644 yards without punting in the finale.", "players": [], "web": "https://cornellbigred.com", "src": "https://www.fingerlakes1.com/2026/11/21/cornell-football-falls-to-columbia-46-45-on-two-point-pass-in-overtime/"},
        {"n": "RIT — men's hockey", "lead": "NCAA D-I · Atlantic Hockey America · Gene Polisseni Center", "t": "4-11-1 (2-5-0 AHA) under Matt Thomas after a 4-2 win at Colgate Dec. 4 and a 4-1 loss at Cornell Dec. 5. Scoring has been the problem all season.", "players": [["Jakub Krbecek", "G · junior starter; second-team all-AHA last season"], ["Matt Wilde", "LW · senior"]], "web": "https://ritathletics.com", "src": "https://ritathletics.com/sports/mens-ice-hockey/schedule/2026-27"},
        {"n": "RIT — women's hockey", "lead": "NCAA D-I · Atlantic Hockey America", "t": "8-14-0 overall but 8-6-0 in the AHA after a road sweep of Delaware Dec. 4–5; coach Celeste Brown's team was picked third in the preseason poll.", "players": [["Emma Pickering", "D · senior; preseason all-AHA"]], "web": "https://ritathletics.com", "src": "https://ritathletics.com/sports/womens-ice-hockey/schedule/2026-27"},
        {"n": "St. John Fisher — football", "lead": "NCAA D-III · Empire 8", "t": "8-3 under Ed Raby Jr., finishing with a 24-21 Whitelaw Bowl win over Allegheny on Nov. 21: a second straight winning season after 7-4 in 2025. Growney Stadium hosted the Section V football finals.", "players": [["Ryan Whitney", "QB · junior; four TD passes in the opener"], ["Jack Bierman", "LB · junior; Empire 8 co-defensive player of the week, Week 1"]], "web": "https://sjfathletics.com", "src": "https://sjfathletics.com/sports/football/schedule/2026"},
        {"n": "University of Rochester — field hockey", "lead": "NCAA D-III · Liberty League", "t": "The fourth-seeded Yellowjackets beat William Smith 3-0 in the Liberty League first round Nov. 3 to reach 13-6 and a semifinal at top-seeded RPI (later result not re-verified this pass).", "players": [["Hannah Mehta", "F · two goals and an assist in the playoff win"], ["Grayson Honig", "Senior · scored in the playoff win"]], "web": "https://uofrathletics.com", "src": "https://www.fingerlakes1.com/2026/11/03/william-smith-ends-field-hockey-season-with-3-0-playoff-loss-at-rochester/"},
        {"n": "University of Rochester — football", "lead": "NCAA D-III · Liberty League", "t": "Finished 4-6 (3-4) with a 14-6 win over St. Lawrence on Nov. 14; lost 14-13 at St. John Fisher in September.", "players": [], "web": "https://uofrathletics.com", "src": "https://uofrathletics.com/sports/football/schedule/2026"},
        {"n": "Hobart — men's lacrosse", "lead": "NCAA D-I · Atlantic 10 · Geneva", "t": "Off-season. The 2026 season ended 3-10 (1-5 A-10) with a 13-12 win at St. Bonaventure; Cornell visits Geneva Feb. 23, 2027.", "players": [], "web": "https://hwsathletics.com", "src": "https://www.fingerlakes1.com/2026/04/25/hobart-lacrosse-rallies-late-to-edge-st-bonaventure-on-hardings-game-winner/"}
      ],
      hs: [
        {"n": "Section V football — Hilton", "lead": "NYSPHSAA Class A state champion", "t": "Won the Class A state title Dec. 4 at the JMA Wireless Dome, beating Somers 28-27 with a goal-line stop on the final play, to finish 12-2 under coach Rich Lipani. Beat Auburn 28-7 in the state semifinal.", "players": [["Tyler Reger", "Hilton · football · senior RB; state final MVP with three TDs"], ["Matt Kosiorek", "Hilton · football · senior QB; TD pass, TD run and an interception in the state final"], ["Jha'Zae Dessources", "Hilton · football · first contact on the game-ending stop"]], "src": "https://pickinsplinters.com/2026/12/05/state-champs-hilton-holds-on-to-take-class-a/"},
        {"n": "Section V football — Rush-Henrietta", "lead": "Class AA sectional champion · state semifinalist", "t": "Beat Pittsford 39-21 for its first sectional title since 2011 and Bennett in the regional; season ended with a 48-7 state semifinal loss to CBA.", "players": [["Brendan Mangone", "Rush-Henrietta · football · senior QB; sectional final MVP with four TDs"], ["Travis Washington", "Rush-Henrietta · football · defensive player of the sectional final"]], "src": "https://pickinsplinters.com/2026/11/14/rush-henrietta-roars-to-first-sectional-title-since-2011/"},
        {"n": "Section V football — East/World of Inquiry", "lead": "Class B sectional champion (repeat) · state semifinalist", "t": "Beat Honeoye Falls-Lima 20-3 to repeat in Class B, then lost 43-33 to Maine-Endwell in the state semifinal.", "players": [["James Mobley", "East/WOIS · football · two TDs in the sectional final"], ["Trenton Vann", "East/WOIS · football · freshman QB; won the final in his first varsity start"]], "src": "https://pickinsplinters.com/2026/11/14/east-overcomes-adversity-and-honeoye-falls-lima-to-repeat-as-class-b-champions/"},
        {"n": "Section V football — Classes C and D", "lead": "Hornell/Arkport-Canaseraga (C) and Pavilion/York (D)", "t": "Hornell/A-C beat Caledonia-Mumford/Le Roy 22-12 for Class C; Pavilion/York beat Notre Dame Batavia/Byron-Bergen 41-3 for Class D. Both lost close state regionals. Canandaigua won Class A2.", "players": [["Tyrone Buchanan", "Hornell/Arkport-Canaseraga · football · Class C final MVP, two TDs and two interceptions"], ["John Ayers", "Pavilion/York · football · QB; Class D final MVP"]], "src": "https://pickinsplinters.com/2026/11/14/third-quarter-surge-powers-hornell-arkport-canaseraga-to-class-c-crown/"},
        {"n": "Section V soccer — state finalists", "lead": "Four NYSPHSAA finals, four one-goal losses", "t": "Spencerport (girls AA) lost 1-0 to Northport, Pittsford Sutherland (girls A, first state final) 1-0 to Rye, Geneseo (boys C) 4-3 to North Salem, and Northstar Christian (girls D) 1-0 to Chazy.", "players": [["Lizzie Riley", "Pittsford Sutherland · girls soccer · Monroe County Division IV Player of the Year, 24 goals"], ["Haley Drake", "Greece Athena · girls soccer · Section V-leading 40 goals; Division III Player of the Year"], ["Grace Janczak", "Victor · girls soccer · Division I Player of the Year"], ["Lucy Peters", "Brighton · girls soccer · Division II Player of the Year, 22 goals"]], "src": "https://pickinsplinters.com/2026/11/15/sunday-soccer-wrap-local-teams-fall-in-state-championship-games/"},
        {"n": "Section V girls volleyball", "lead": "Sectional champions", "t": "Victor won Class AA (its 21st sectional title), Pittsford Mendon swept top-seeded Canandaigua for Class A, and Midlakes beat Waterloo 3-1 for Class B; Midlakes boys won a fourth straight Class B2 title.", "players": [["Emma LaBour", "Midlakes · girls volleyball · 28 kills, tournament MVP"]], "src": "https://www.fingerlakes1.com/2026/11/07/girls-volleyball-midlakes-victor-capture-sectional-titles/"}
      ],
      press: [
        {"n": "Pickin' Splinters", "lead": "Independent · Rochester-area sports", "t": "Section V, the Amerks and RIT hockey; Paul Gotham covers high schools and Kevin Oklobzija covers hockey.", "web": "https://pickinsplinters.com/"},
        {"n": "Democrat and Chronicle Sports", "lead": "Rochester daily", "t": "Section V, area colleges and pro teams.", "web": "https://www.democratandchronicle.com/sports/"},
        {"n": "FingerLakes1.com", "lead": "Finger Lakes sports", "t": "Cornell athletics, Hobart and William Smith, and Wayne-Finger Lakes high school sports.", "web": "https://www.fingerlakes1.com/tag/section-v/"},
        {"n": "Spectrum News 1 Rochester", "lead": "Spectrum News · high school sports", "t": "TV coverage of Rochester-area high school sports.", "web": "https://spectrumlocalnews.com/nys/rochester/sports/hs-sports"},
        {"n": "WROC / RochesterFirst Sports", "lead": "WROC-TV · local sports", "t": "High school sectionals and local teams.", "web": "https://www.rochesterfirst.com/sports/"},
        {"n": "The Cornell Daily Sun", "lead": "Cornell student newspaper · Big Red athletics", "t": "Detailed coverage of Cornell hockey, lacrosse and football.", "web": "https://www.cornellsun.com/"}
      ],
      empty: {"pro": "No major-league team in this region."}
    },
    cny: {
      pro: [
      ],
      college: [
        {"n": "Syracuse — football", "lead": "NCAA D-I FBS · ACC", "t": "Finished 2026 at 5-7 (3-6 ACC) after a 52-17 home loss to Notre Dame on Nov. 28, which cost the Orange bowl eligibility; second straight year without a bowl.", "players": [["Umari Hatcher", "WR · led the ACC with 1,274 receiving yards; invited to the 2027 Senior Bowl and East-West Shrine Bowl"], ["Malachi Nelson", "QB · third-string starter in the Notre Dame finale"]], "web": "https://cuse.com/sports/football", "src": "https://chicago.suntimes.com/college-sports/2026/11/28/nd-dismantles-syracuse-to-close-out-regular-season"},
        {"n": "Syracuse — men's basketball", "lead": "NCAA D-I · ACC", "t": "6-2 and on a four-game win streak after a 66-62 win at Oklahoma in the ACC/SEC Challenge, their first road win. Host Mercyhurst Dec. 12 and Canisius Dec. 16; ACC play opens at Florida State Dec. 29.", "players": [["Amarri Monroe", "F · 19 points, including the late go-ahead basket, at Oklahoma"], ["Francis Folefac", "Siena transfer · 9-of-10 free throws off the bench at Oklahoma"]], "web": "https://cuse.com/sports/mens-basketball", "src": "https://cnycentral.com/sports/college/syracuse-edges-oklahoma-66-62-for-first-road-win-in-accsec-challenge"},
        {"n": "Syracuse — women's basketball", "lead": "NCAA D-I · ACC", "t": "Opened 4-0, beating Cornell 80-48 and Siena 82-58, before a 79-67 loss at Harvard on Nov. 18. Visit Le Moyne Dec. 16.", "players": [["Uche Izoje", "F/C · 23 points and 10 rebounds at Harvard"], ["Sarah Rambus", "G · 12 points at Harvard"]], "web": "https://cuse.com/sports/womens-basketball", "src": "https://cnycentral.com/sports/orange-zone/harvards-big-first-half-lead-proves-too-much-as-syracuse-women-fall-79-67"},
        {"n": "Syracuse — women's ice hockey", "lead": "NCAA D-I · Atlantic Hockey America", "t": "First season under head coach Brian Idalski, hired July 14, 2026; AHA schedule includes Mercyhurst, Penn State, RIT and Robert Morris.", "players": [], "web": "https://cuse.com/sports/ice-hockey", "src": "https://cuse.com/archives.aspx?path=wice"},
        {"n": "Clarkson — ice hockey", "lead": "NCAA D-I · ECAC Hockey", "t": "Men 6-4-1 (3-0 ECAC) after a 4-2 win at Cornell on Nov. 20. Women ranked No. 5 at 17-3-0 as of Dec. 2, unbeaten in 12 home games and on a seven-game win streak.", "players": [["Talon Sigurdson", "F (men) · two goals, including an empty-netter, at Cornell"], ["Shane Soderwall", "G (men) · 18 saves at Cornell"], ["Jessie Pellerin", "F (women) · 13 goals as of Nov. 14"]], "web": "https://clarksonathletics.com", "src": "https://www.fingerlakes1.com/2026/11/20/clarkson-holds-off-cornell-mens-hockey-4-2-at-lynah-rink/"},
        {"n": "St. Lawrence — ice hockey", "lead": "NCAA D-I · ECAC Hockey", "t": "Women 8-11-1 as of Dec. 2, coming off a sweep of Merrimack but 1-7-1 at Appleton Arena. Men's record not re-verified this pass.", "players": [], "web": "https://saintsathletics.com", "src": "https://www.fingerlakes1.com/2026/12/02/cornell-womens-hockey-visits-no-5-clarkson-st-lawrence-this-weekend/"},
        {"n": "Colgate athletics", "lead": "NCAA D-I · Patriot League (ECAC Hockey)", "t": "Football's 12-game 2026 schedule ended at Bucknell on Nov. 21 (result not re-verified this pass). Men's hockey reached the ECAC quarterfinals in March 2026.", "players": [], "web": "https://colgateathletics.com", "src": "https://colgateathletics.com/news/2026/1/2/colgate-football-announces-2026-schedule.aspx"},
        {"n": "Binghamton — men's basketball", "lead": "NCAA D-I · America East", "t": "Opened at Northwestern on Nov. 2, the earliest opener in program history. First-semester home games are at downtown Visions Veterans Memorial Arena while the Events Center is renovated.", "players": [], "web": "https://binghamtonbearcats.com", "src": "https://binghamtonbearcats.com/news/2026/8/14/mens-basketball-mens-basketball-announces-2026-27-non-conference-schedule.aspx"},
        {"n": "Le Moyne — basketball", "lead": "NCAA D-I · NEC", "t": "Men opened at Nebraska on Nov. 2 with 10 transfers on the roster. Women host Syracuse Dec. 16, the first ACC opponent to visit Ted Grant Court.", "players": [], "web": "https://lemoynedolphins.com", "src": "https://cuse.com/news/2026/7/21/womens-basketball-orange-travel-across-town-to-le-moyne-dec-16"},
        {"n": "Hamilton College — men's ice hockey", "lead": "NCAA D-III · NESCAC", "t": "Defending NCAA Division III champions: beat previously unbeaten Hobart 2-1 in overtime on March 29, 2026, finished 23-5-2 and No. 1 in the final USCHO poll. 2026-27 record not re-verified this pass.", "players": [["Luke Tchor", "F · 2025-26 NESCAC Player of the Year, class of 2027"]], "web": "https://athletics.hamilton.edu", "src": "https://athletics.hamilton.edu/news/2026/4/10/mens-ice-hockey-mens-hockey-ranked-no-1-in-final-uscho-com-poll-of-2025-26-season.aspx"},
        {"n": "SUNY Oswego — ice hockey", "lead": "NCAA D-III · SUNYAC", "t": "Men rose to No. 3 in the USCHO poll at 6-1-1 (3-0-1 SUNYAC) before a Dec. 4 game at No. 1 Hobart. Women 4-1-0 after a 3-2 SUNYAC-opening win at William Smith.", "players": [["Mia DeVivo", "G (women) · 17 saves in the SUNYAC opener"], ["Natalie Loncz", "F (women) · go-ahead goal against William Smith"]], "web": "https://oswegolakers.com", "src": "https://www.fingerlakes1.com/2026/11/30/hobart-holds-at-no-1-ahead-of-oswego-showdown/"}
      ],
      hs: [
        {"n": "Section III football — Class AA", "lead": "Christian Brothers Academy · sectional champion", "t": "CBA, 5-3 entering the final, beat unbeaten Liverpool 21-14 at the JMA Wireless Dome on Nov. 14 with a late go-ahead TD pass and two fourth-down stops.", "players": [["Gradyn Dixon", "Christian Brothers Academy · football · QB, threw the go-ahead fourth-down TD in the final"], ["Christian Giannone", "Christian Brothers Academy · football · late sack and fourth-down stop in the final"]], "src": "https://cnycentral.com/sports/christian-brothers-academy-tops-liverpool-21-14-to-claim-section-iii-class-aa-title"},
        {"n": "Section III football — Classes A and D", "lead": "Auburn (A) and Dolgeville (D) · sectional champions", "t": "Auburn beat Fayetteville-Manlius 36-13; Dolgeville routed Cato-Meridian 53-8 for its fifth Class D title in six years. Both advanced to regionals against Section IV champions.", "players": [["Caleb Herringshaw", "Dolgeville · football · three rushing TDs in the Class D final"], ["Amir Williams", "Auburn · football · 43-yard TD run in the Class A final"]], "src": "https://cnycentral.com/sports/section-iii-championships-dolgeville-claims-class-d-title-auburn-claims-class-a"},
        {"n": "Section III football — Class B", "lead": "Vernon-Verona-Sherrill · sectional champion", "t": "Unbeaten VVS won its first Section III football title since 1992, beating New Hartford 28-20 with a trick-play TD and a late pick-six.", "players": [["Deagan Williams", "Vernon-Verona-Sherrill · football · rushing TD and game-clinching pick-six in the final"], ["Gabe Wheeler", "Vernon-Verona-Sherrill · football · threw the go-ahead TD on a trick play"]], "src": "https://cnycentral.com/sports/trick-play-td-and-pick-six-spark-vvs-past-new-hartford-for-section-iii-class-b-title"},
        {"n": "Section III football — Class C", "lead": "Lowville · sectional champion", "t": "In its first season after moving up from Class D, Lowville beat previously unbeaten Bishop Ludden-Grimes 43-14 at the Dome.", "players": [], "src": "https://cnycentral.com/sports/fast-start-fuels-lowville-past-bishop-ludden-grimes-for-class-c-sectional-title"}
      ],
      press: [
        {"n": "CNYCentral Sports", "lead": "CNYCentral (WSTM/WTVH) · Syracuse TV sports", "t": "Syracuse University (Orange Zone) and Section III high school sports.", "web": "https://cnycentral.com/sports"},
        {"n": "Syracuse.com / The Post-Standard", "lead": "Syracuse.com · regional sports", "t": "Syracuse University athletics and Section III high school sports.", "web": "https://www.syracuse.com/sports/"},
        {"n": "Observer-Dispatch", "lead": "Utica · Mohawk Valley sports", "t": "Utica-area high schools and colleges.", "web": "https://www.uticaod.com/sports/"},
        {"n": "Press & Sun-Bulletin", "lead": "Binghamton · Southern Tier sports", "t": "Section IV high schools and Binghamton University.", "web": "https://www.pressconnects.com/sports/"},
        {"n": "Watertown Daily Times / NNY360", "lead": "Watertown · North Country sports", "t": "North Country Section III and Section X schools, plus Clarkson and St. Lawrence.", "web": "https://www.nny360.com/sports/"},
        {"n": "FingerLakes1.com", "lead": "Regional digital outlet · college and HS sports", "t": "Frequent recaps of Syracuse, ECAC and SUNYAC hockey and CNY college sports.", "web": "https://www.fingerlakes1.com"},
        {"n": "WAER Sports", "lead": "WAER 88.3 (Syracuse University) · Orange coverage", "t": "Radio and web coverage of Syracuse athletics.", "web": "https://www.waer.org/sports"},
        {"n": "Newhouse Sports Media Center", "lead": "Syracuse University · student sports journalism", "t": "Student-reported coverage of Syracuse football, basketball and other teams.", "web": "https://newhousesports.syr.edu"}
      ],
      empty: {"pro": "No major-league team in this region."}
    },
    alb: {
      pro: [
      ],
      college: [
        {"n": "UAlbany — football", "lead": "NCAA D-I FCS · CAA", "t": "First-year coach Tom Perkovich took a 2-10 team from 2025 to 8-4 and an at-large FCS playoff bid; the Great Danes lost 17-14 at No. 12 seed Lehigh on a field goal as time expired, finishing 8-5.", "players": [["Dillon Dunathan", "LB · CAA Defensive Player of the Week after the opening win over New Hampshire"]], "web": "https://ualbanysports.com", "src": "https://theanalyst.com/articles/fcs-playoffs-first-round-scoreboard-2026"},
        {"n": "UAlbany — men's basketball", "lead": "NCAA D-I · America East", "t": "4-7 after a hard non-conference slate that included Syracuse and Penn State on the road; most recently lost 93-86 to Army in triple overtime at home.", "players": [], "web": "https://ualbanysports.com", "src": "https://africa.espn.com/mens-college-basketball/team/schedule/_/id/399"},
        {"n": "Siena — men's basketball", "lead": "NCAA D-I · MAAC", "t": "First season under coach Nevada Smith for the defending conference champions. 7-3 and 2-0 in league play after beating Merrimack and winning 99-78 at Quinnipiac; low point was a 119-72 loss at No. 13 St. John's.", "players": [], "web": "https://sienasaints.com", "src": "https://www.espn.co.uk/mens-college-basketball/team/schedule/_/id/2561"},
        {"n": "RPI — men's ice hockey", "lead": "NCAA D-I · ECAC Hockey", "t": "6-10-2. Lost both October rivalry games to Union, then went 1-1-1 over the last two weekends, with a 4-0 shutout of Brown and a 4-1 win over Dartmouth.", "players": [], "web": "https://rpiathletics.com", "src": "https://collegehockeyinc.com/teams/rensselaer/schedule27.php"},
        {"n": "RPI — football", "lead": "NCAA D-III · Liberty League", "t": "Liberty League champions; reclaimed the Dutchman Shoes trophy with a 25-8 win over Union on Nov. 14 in Troy.", "players": [["Kayden White", "RB · senior; reached 50 career all-purpose touchdowns, a program record"]], "web": "https://rpiathletics.com", "src": "https://wnyt.com/big-board-sports/rpi-reclaims-dutchman-shoes-trophy-on-record-breaking-day-for-white/"},
        {"n": "Union — men's ice hockey", "lead": "NCAA D-I · ECAC Hockey", "t": "8-9-0 (3-5-0 ECAC). Swept RPI in October and split with Ohio State over Thanksgiving weekend, then lost at home to Dartmouth (8-2) and Harvard (4-3) on Dec. 4–5.", "players": [], "web": "https://unionathletics.com", "src": "https://collegehockeyinc.com/teams/union/schedule27.php"},
        {"n": "Skidmore College athletics", "lead": "NCAA D-III · Liberty League (hockey in SUNYAC)", "t": "Men's soccer beat Hobart on penalty kicks in the Liberty League tournament opener Nov. 3. Men's hockey lost 4-1 at home to No. 1 Hobart on Nov. 13.", "players": [["Mitchell Floccare", "Men's hockey · power-play goal against No. 1 Hobart"], ["Dante Fierro", "Men's soccer · goalkeeper in the shootout win over Hobart"]], "web": "https://skidmoreathletics.com", "src": "https://www.fingerlakes1.com/2026/11/03/hobart-rallies-for-3-3-tie-but-skidmore-advances-on-penalty-kicks/"}
      ],
      hs: [
        {"n": "Section II football — Class AA", "lead": "CBA (Albany) · sectional and state champion", "t": "Beat Saratoga Springs 61-14 in the Class AA Super Bowl after leading 41-0 at half, then beat CBA Syracuse 42-21 for the school's first NYSPHSAA football state title.", "players": [], "src": "https://wnyt.com/uncategorized/cba-albany-trounces-cba-syracuse-to-win-first-football-state-title/"},
        {"n": "Section II football — Class A", "lead": "Burnt Hills-Ballston Lake · sectional champion, state semifinalist", "t": "Beat Troy 23-21 for the Class A title, then beat Cornwall to reach the state semifinals for the first time since 2018.", "players": [["Logan Tomlinson", "Burnt Hills-Ballston Lake · football · senior; winning field goal with 17 seconds left in the Class A Super Bowl"], ["Talon Immel", "Burnt Hills-Ballston Lake · football · WNYT High School Athlete of the Week"]], "src": "https://wnyt.com/big-board-sports/instant-classic-tomlinsons-late-field-goal-delivers-class-a-title-to-burnt-hills-ballston-lake/"},
        {"n": "Section II football — Class B", "lead": "Glens Falls · sectional champion, state finalist", "t": "Beat Averill Park 28-21 in overtime for a third straight sectional title and Westlake 24-14 in the state semifinal, then lost to Maine-Endwell in the Class B state final.", "players": [["Brayden Bennett", "Glens Falls · football · overtime TD that won the sectional final"], ["Chase McTague", "Glens Falls · football · two TD passes and a rushing TD in the state semifinal; WNYT Athlete of the Week"]], "src": "https://wnyt.com/big-board-sports/glens-falls-beats-westlake-24-14-reaches-class-b-state-final/"},
        {"n": "Section II football — Classes C and D", "lead": "Schuylerville (C) and Greenwich (D) · three-peat champions", "t": "Schuylerville won a third straight Class C Super Bowl and reached the state semifinals; Greenwich beat Canajoharie/Fort Plain for a third straight Class D title.", "players": [], "src": "https://wnyt.com/big-board-sports/schuylerville-rolls-to-third-straight-class-c-super-bowl-win/"},
        {"n": "Section II volleyball", "lead": "Shenendehowa · sectional champions", "t": "Shenendehowa's girls won a sixth straight sectional title and its boys a fifth; Ichabod Crane's girls reached the state tournament for the first time.", "players": [], "src": "https://wnyt.com/big-board-sports/shen-girls-volleyball-claims-sixth-straight-sectional-title/"}
      ],
      press: [
        {"n": "WNYT Big Board Sports", "lead": "WNYT NewsChannel 13 · high school and college", "t": "Section II recaps, Athlete of the Week, Siena, RPI and Union.", "web": "https://wnyt.com/big-board-sports/"},
        {"n": "Times Union sports", "lead": "Albany Times Union · regional sports", "t": "The Capital Region's main daily for UAlbany, Siena, college hockey and Section II.", "web": "https://www.timesunion.com/sports/"},
        {"n": "The Daily Gazette sports", "lead": "Schenectady · Capital Region sports", "t": "Union, Section II and Adirondack-area sports.", "web": "https://www.dailygazette.com/sports/"},
        {"n": "The Post-Star sports", "lead": "Glens Falls · North Country high school", "t": "Glens Falls, Queensbury and Washington County programs.", "web": "https://poststar.com/sports/"},
        {"n": "Press-Republican sports", "lead": "Plattsburgh · Section VII", "t": "Clinton, Essex and Franklin county high school sports.", "web": "https://www.pressrepublican.com/sports/"},
        {"n": "The Saratogian / Troy Record sports", "lead": "Saratoga and Troy · local high school", "t": "Saratoga and Rensselaer county high school and college sports.", "web": "https://www.saratogian.com/sports/"},
        {"n": "Spectrum News Capital Region", "lead": "Spectrum News 1 · regional sports", "t": "UAlbany football and other college and high school features.", "web": "https://spectrumlocalnews.com/nys/capital-region/sports"}
      ],
      empty: {"pro": "No major-league team in this region."}
    },
    news: [
      {"d": "2026-12-06", "lvl": "college", "h": "Siena wins at Quinnipiac, starts 2-0 in league play", "s": "A 99-78 road win moved Siena to 7-3.", "src": "https://www.espn.co.uk/mens-college-basketball/team/schedule/_/id/2561", "r": ["alb"]},
      {"d": "2026-12-05", "lvl": "college", "h": "UB falls a point short in MAC title game", "s": "Toledo beat Buffalo 17-16 at Ford Field, ending the Bulls' seven-game win streak and their bid for a first MAC crown since 2008.", "src": "https://africa.espn.com/college-football/team/schedule/_/id/2084/buffalo", "r": ["buf"]},
      {"d": "2026-12-05", "lvl": "college", "h": "Cornell beats RIT in first meeting since 2010", "s": "Cornell won 4-1 at Lynah Rink a day after its overtime win over BU; RIT fell to 4-11-1.", "src": "https://ritathletics.com/sports/mens-ice-hockey/schedule/2026-27", "r": ["roc"]},
      {"d": "2026-12-05", "lvl": "college", "h": "RIT women sweep Delaware on the road", "s": "Wins of 5-1 and 2-1 moved RIT to 8-6 in AHA play.", "src": "https://ritathletics.com/sports/womens-ice-hockey/schedule/2026-27", "r": ["roc"]},
      {"d": "2026-12-05", "lvl": "college", "h": "Union drops home games to Dartmouth and Harvard", "s": "Losses of 8-2 and 4-3 left Union at 8-9-0.", "src": "https://collegehockeyinc.com/teams/union/schedule27.php", "r": ["alb"]},
      {"d": "2026-12-05", "lvl": "college", "h": "RPI takes a shootout from Harvard, then beats Dartmouth", "s": "RPI tied Harvard 3-3 and won the shootout, then beat Dartmouth 4-1 to reach 6-10-2.", "src": "https://collegehockeyinc.com/teams/rensselaer/schedule27.php", "r": ["alb"]},
      {"d": "2026-12-04", "lvl": "hs", "h": "Hilton holds off Somers for Class A state football title", "s": "Hilton led 28-7, gave up three quick scores, then stopped Somers at the goal line on the last play to win 28-27 at the Dome.", "src": "https://pickinsplinters.com/2026/12/05/state-champs-hilton-holds-on-to-take-class-a/", "r": ["roc"]},
      {"d": "2026-12-04", "lvl": "college", "h": "Caton Ryan's overtime goal lifts Cornell past No. 14 BU", "s": "Cornell came from behind twice, outshot BU 33-17 and won 3-2 early in overtime.", "src": "https://www.fingerlakes1.com/2026/12/04/cornell-mens-hockey-hosts-no-14-boston-university-tonight-rit-saturday/", "r": ["roc"]},
      {"d": "2026-12-04", "lvl": "college", "h": "Siena holds off Merrimack in its conference opener", "s": "Siena beat Merrimack 78-75 at home.", "src": "https://wnyt.com/big-board-sports/siena-mens-basketball-fends-off-merrimack-in-conference-opener/", "r": ["alb"]},
      {"d": "2026-12-03", "lvl": "pro", "h": "Bills seek revenge on Patriots", "s": "At 10-1, Buffalo prepared for a rematch with the only team to beat it; rookie corner Davison Igbinosun now shares the league lead in passes defended.", "src": "https://www.buffalobills.com/news/that-s-our-motivation-for-the-week-buffalo-looks-for-redemption-against-the-patriots-in-week-13", "r": ["buf"]},
      {"d": "2026-12-03", "lvl": "pro", "h": "Sabres blank Flames to end skid", "s": "Mattias Samuelsson scored twice and Luukkonen made 35 saves in a 4-0 win at Calgary.", "src": "https://nhl.com/news/buffalo-sabres-calgary-flames-game-recap-december-3-2026", "r": ["buf"]},
      {"d": "2026-12-03", "lvl": "college", "h": "Hatcher invited to two all-star games", "s": "Syracuse WR Umari Hatcher, the ACC leader in receiving yards, was invited to the 2027 Senior Bowl and East-West Shrine Bowl.", "src": "https://www.fingerlakes1.com/2026/12/03/syracuse-receiver-umari-hatcher-invited-to-senior-bowl-and-east-west-shrine-bowl/", "r": ["cny"]},
      {"d": "2026-12-01", "lvl": "college", "h": "Syracuse wins at Oklahoma", "s": "Amarri Monroe scored 19, including the late go-ahead basket, in a 66-62 win that moved Syracuse to 6-2.", "src": "https://cnycentral.com/sports/college/syracuse-edges-oklahoma-66-62-for-first-road-win-in-accsec-challenge", "r": ["cny"]},
      {"d": "2026-11-30", "lvl": "college", "h": "Oswego men climb to No. 3", "s": "Oswego moved up three spots to No. 3 in the USCHO D-III poll ahead of a Dec. 4 trip to top-ranked Hobart.", "src": "https://www.fingerlakes1.com/2026/11/30/hobart-holds-at-no-1-ahead-of-oswego-showdown/", "r": ["cny"]},
      {"d": "2026-11-28", "lvl": "college", "h": "Cornell edges Maine at Madison Square Garden", "s": "Jake Kraft scored the power-play winner and Mathis Rousseau made 36 saves in a 3-2 Frozen Apple win before 11,811.", "src": "https://www.fingerlakes1.com/2026/11/28/cornell-mens-hockey-holds-off-maine-3-2-in-frozen-apple/", "r": ["roc"]},
      {"d": "2026-11-28", "lvl": "hs", "h": "Rush-Henrietta and East/WOIS fall in state semifinals", "s": "CBA beat Rush-Henrietta 48-7 and Maine-Endwell beat East/WOIS 43-33, while Hilton beat Auburn 28-7 to reach the Class A final.", "src": "https://pickinsplinters.com/2026/11/28/connors-ferris-weekend-football-wrap-hilton-advances/", "r": ["roc"]},
      {"d": "2026-11-28", "lvl": "college", "h": "Notre Dame routs Syracuse in finale", "s": "Three Syracuse turnovers fed a 52-17 Notre Dame win that ended the Orange's season at 5-7 with no bowl.", "src": "https://chicago.suntimes.com/college-sports/2026/11/28/nd-dismantles-syracuse-to-close-out-regular-season", "r": ["cny"]},
      {"d": "2026-11-28", "lvl": "college", "h": "UAlbany's playoff run ends on a last-second kick at Lehigh", "s": "Lehigh won 17-14 in the FCS first round on a 20-yard field goal as time expired, ending the Great Danes' turnaround season at 8-5.", "src": "https://theanalyst.com/articles/fcs-playoffs-first-round-scoreboard-2026", "r": ["alb"]},
      {"d": "2026-11-28", "lvl": "college", "h": "Union splits with Ohio State", "s": "Union lost the opener 4-0 and won the rematch 3-2.", "src": "https://collegehockeyinc.com/teams/union/schedule27.php", "r": ["alb"]},
      {"d": "2026-11-27", "lvl": "college", "h": "UB closes regular season 9-3", "s": "A 17-9 win at Akron was the Bulls' seventh straight and sent them to the MAC Championship Game.", "src": "https://africa.espn.com/college-football/team/schedule/_/id/2084/buffalo", "r": ["buf"]},
      {"d": "2026-11-26", "lvl": "pro", "h": "Bass walk-off kick beats Chiefs on Thanksgiving", "s": "Tyler Bass hit a 57-yarder at the final whistle in rain and wind for a 13-10 win, moving the Bills to 10-1.", "src": "https://www.adn.com/sports/national-sports/2026/11/26/tyler-bass-hits-57-yard-field-goal-as-time-expires-to-lift-bills-past-chiefs-13-10/", "r": ["buf"]},
      {"d": "2026-11-22", "lvl": "pro", "h": "Luukkonen reaches 100 wins as Sabres rout Tampa Bay", "s": "Tage Thompson scored twice in a 6-2 win; Luukkonen became the seventh Sabres goalie with 100 wins.", "src": "https://www.nhl.com/sabres/news/buffalo-sabres-tampa-bay-lightning-recap-highlights-x9457", "r": ["buf"]},
      {"d": "2026-11-21", "lvl": "college", "h": "St. John Fisher wins Whitelaw Bowl to finish 8-3", "s": "Fisher beat Allegheny 24-21 in Meadville, Pa., for a second straight winning season.", "src": "https://sjfathletics.com/sports/football/schedule/2026", "r": ["roc"]},
      {"d": "2026-11-21", "lvl": "college", "h": "Cornell football loses finale to Columbia in overtime", "s": "A two-point pass gave Columbia a 46-45 win, leaving Cornell 4-6.", "src": "https://www.fingerlakes1.com/2026/11/21/cornell-football-falls-to-columbia-46-45-on-two-point-pass-in-overtime/", "r": ["roc"]},
      {"d": "2026-11-20", "lvl": "college", "h": "Clarkson men stay perfect in ECAC play", "s": "Clarkson won 4-2 at Cornell to move to 3-0 in the league.", "src": "https://www.fingerlakes1.com/2026/11/20/clarkson-holds-off-cornell-mens-hockey-4-2-at-lynah-rink/", "r": ["cny"]},
      {"d": "2026-11-18", "lvl": "hs", "h": "West Seneca West coach honored after Class A title", "s": "The Bills named Mike Vastola a coach of the week after West Seneca West rallied past Grand Island 21-18 for its first sectional crown since 2017.", "src": "https://www.fingerlakes1.com/2026/11/18/bills-honor-york-pavilions-kurt-schneider-and-west-seneca-wests-mike-vastola/", "r": ["buf"]},
      {"d": "2026-11-18", "lvl": "college", "h": "Harvard hands Syracuse women first loss", "s": "Syracuse fell 79-67 in Cambridge despite 23 points and 10 rebounds from Uche Izoje, dropping to 4-1.", "src": "https://cnycentral.com/sports/orange-zone/harvards-big-first-half-lead-proves-too-much-as-syracuse-women-fall-79-67", "r": ["cny"]},
      {"d": "2026-11-18", "lvl": "college", "h": "Siena routed at No. 13 St. John's", "s": "St. John's beat Siena 119-72, its highest-scoring game under Rick Pitino; Siena shot 34.7 percent.", "src": "https://www.tsn.ca/ncaa/basketball/article/no-13-st-johns-routs-siena-in-highest-scoring-game-under-coach-pitino/", "r": ["alb"]},
      {"d": "2026-11-15", "lvl": "hs", "h": "Four Section V soccer teams lose state finals by one goal", "s": "Spencerport, Pittsford Sutherland, Geneseo and Northstar Christian all fell by a single goal in NYSPHSAA finals.", "src": "https://pickinsplinters.com/2026/11/15/sunday-soccer-wrap-local-teams-fall-in-state-championship-games/", "r": ["roc"]},
      {"d": "2026-11-14", "lvl": "hs", "h": "Rush-Henrietta wins first Section V football title since 2011", "s": "QB Brendan Mangone accounted for four touchdowns in a 39-21 Class AA final win over Pittsford at St. John Fisher.", "src": "https://pickinsplinters.com/2026/11/14/rush-henrietta-roars-to-first-sectional-title-since-2011/", "r": ["roc"]},
      {"d": "2026-11-14", "lvl": "hs", "h": "CBA rallies past unbeaten Liverpool for Class AA crown", "s": "Christian Brothers Academy won the Section III Class AA final 21-14 at the Dome on a late touchdown and two fourth-down stops.", "src": "https://cnycentral.com/sports/christian-brothers-academy-tops-liverpool-21-14-to-claim-section-iii-class-aa-title", "r": ["cny"]},
      {"d": "2026-11-14", "lvl": "hs", "h": "VVS ends 34-year sectional drought", "s": "Vernon-Verona-Sherrill beat New Hartford 28-20 for the Class B title, its first Section III football championship since 1992.", "src": "https://cnycentral.com/sports/trick-play-td-and-pick-six-spark-vvs-past-new-hartford-for-section-iii-class-b-title", "r": ["cny"]},
      {"d": "2026-11-14", "lvl": "hs", "h": "Auburn and Dolgeville win sectional titles", "s": "Auburn pulled away from Fayetteville-Manlius 36-13 in Class A; Dolgeville beat Cato-Meridian 53-8 in Class D.", "src": "https://cnycentral.com/sports/section-iii-championships-dolgeville-claims-class-d-title-auburn-claims-class-a", "r": ["cny"]},
      {"d": "2026-11-14", "lvl": "hs", "h": "Lowville wins Class C in first year up", "s": "Lowville beat Bishop Ludden-Grimes 43-14 for the Section III Class C title.", "src": "https://cnycentral.com/sports/fast-start-fuels-lowville-past-bishop-ludden-grimes-for-class-c-sectional-title", "r": ["cny"]},
      {"d": "2026-11-14", "lvl": "college", "h": "RPI reclaims the Dutchman Shoes and the Liberty League crown", "s": "RPI beat Union 25-8 in Troy; senior back Kayden White set the program record for career all-purpose touchdowns.", "src": "https://wnyt.com/big-board-sports/rpi-reclaims-dutchman-shoes-trophy-on-record-breaking-day-for-white/", "r": ["alb"]},
      {"d": "2026-11-13", "lvl": "hs", "h": "Pavilion/York routs Notre Dame Batavia/Byron-Bergen for Class D title", "s": "Top-seeded Pavilion/York won 41-3, with QB John Ayers named MVP.", "src": "https://pickinsplinters.com/2026/11/13/pavilion-york-cruises-to-class-d-title/", "r": ["roc"]},
      {"d": "2026-11-13", "lvl": "college", "h": "Oswego women win SUNYAC opener", "s": "A go-ahead goal off an intercepted outlet pass gave Oswego a 3-2 win at William Smith and a 4-1-0 record.", "src": "https://www.fingerlakes1.com/2026/11/14/oswego-holds-off-william-smith-hockey-3-2-in-sunyac-opener/", "r": ["cny"]},
      {"d": "2026-11-13", "lvl": "college", "h": "No. 1 Hobart beats Skidmore hockey in Saratoga", "s": "Hobart scored three third-period goals to win 4-1 at Saratoga Springs City Rink.", "src": "https://www.fingerlakes1.com/2026/11/13/no-1-hobart-beats-skidmore-4-1-with-three-third-period-goals/", "r": ["alb"]},
      {"d": "2026-11-11", "lvl": "hs", "h": "OC Rivals reach Class B final in debut season", "s": "The merged Albion-Medina team beat Pioneer 21-6 in the Section VI semifinal, setting up a rematch with West Seneca East.", "src": "https://www.buffalobills.com/news/buffalo-bills-recognize-these-wny-high-school-football-coaches-week-10-2026", "r": ["buf"]},
      {"d": "2026-11-11", "lvl": "college", "h": "Bonnies overpower Cornell inside", "s": "St. Bonaventure won 88-64 behind 28 points from Benjamin Bill and outscored Cornell 60-28 in the paint.", "src": "https://www.fingerlakes1.com/2026/11/11/cornell-falls-to-st-bonaventure-88-64-as-bonnies-dominate-inside/", "r": ["buf"]},
      {"d": "2026-11-09", "lvl": "pro", "h": "Bills grind past Vikings to reach 7-1", "s": "Buffalo won 23-6 on Monday night; James Cook ran for 107 yards and Tyler Bass kicked three field goals.", "src": "https://www.adn.com/sports/national-sports/2026/11/10/josh-allen-and-the-bills-move-to-7-1-with-23-6-win-over-sputtering-vikings/", "r": ["buf"]},
      {"d": "2026-11-08", "lvl": "college", "h": "Syracuse women rout Cornell", "s": "Syracuse beat Cornell 80-48 at the JMA Wireless Dome during a 4-0 start.", "src": "https://www.fingerlakes1.com/2026/11/08/cornell-women-fall-to-syracuse-80-48-despite-leonards-15-points/", "r": ["cny"]},
      {"d": "2026-11-07", "lvl": "hs", "h": "Victor, Pittsford Mendon and Midlakes win volleyball sectionals", "s": "Victor won its 21st Section V title, Mendon upset top-seeded Canandaigua, and Midlakes won Class B.", "src": "https://www.fingerlakes1.com/2026/11/07/girls-volleyball-midlakes-victor-capture-sectional-titles/", "r": ["roc"]},
      {"d": "2026-11-03", "lvl": "pro", "h": "Penfield graduate Jason Kanzler named Mariners manager", "s": "Kanzler, 36, became Seattle's 22nd manager and is believed to be the first Rochester-born-and-raised full-time MLB manager.", "src": "https://pickinsplinters.com/2026/11/03/penfield-graduate-jason-kanzler-named-seattle-mariners-manager-first-full-time-rochester-born-and-raised-manager-in-mlb-history/", "r": ["roc"]},
      {"d": "2026-11-03", "lvl": "college", "h": "Rochester field hockey blanks William Smith", "s": "Hannah Mehta scored twice as the fourth-seeded Yellowjackets won their Liberty League opener 3-0.", "src": "https://www.fingerlakes1.com/2026/11/03/william-smith-ends-field-hockey-season-with-3-0-playoff-loss-at-rochester/", "r": ["roc"]},
      {"d": "2026-11-03", "lvl": "college", "h": "Skidmore men's soccer advances on penalty kicks", "s": "Skidmore and Hobart tied 3-3 after overtime in the Liberty League tournament opener; Skidmore won the shootout 4-1.", "src": "https://www.fingerlakes1.com/2026/11/03/hobart-rallies-for-3-3-tie-but-skidmore-advances-on-penalty-kicks/", "r": ["alb"]},
      {"d": "2026-11-02", "lvl": "pro", "h": "Sabres open November 7-4-3", "s": "Buffalo led the league in comebacks from two goals down behind strong starts from Quinn, Benson and Power, though its penalty kill ranked near the bottom of the NHL.", "src": "https://www.fingerlakes1.com/2026/11/02/sabres-enter-november-7-4-3-as-quinn-benson-and-power-fuel-strong-start/", "r": ["buf"]}
    ]
  },
  nextUp: [
    "Sports: Bills-Patriots (Dec. 6) and UB bowl; Section IV, VI (AA, B-D), VII and X fall champions; Cornell women's and St. Lawrence men's hockey records; Colgate football final; named Siena, UAlbany, RPI and Union players; all-state and all-area lists",
    "Service Providers: Albany and Syracuse Best Lawyers M&A Lawyers of the Year; managing partners at Lumsden McCormick, MMB+CO, Grossman St. Amour, Teal Becker and Whiteman Osterman & Hanna; Dannible & McKee and BST nonprofit client counts",
    "Rochester-area and Capital Region Assembly results (2026) and Monroe County Legislature",
    "Pending calls: AD-126 (Phillips +440 after Onondaga certification; confirm Lemondes concession and state certification by Dec. 15) and Chili supervisor hand recount (Dunning +62; no result yet). Erie County Legislature budget vote Dec. 3; Senate Democrats' choice of a permanent majority leader (Mayer, Bailey, Myrie; possibly at the retreat from Dec. 6)",
    "Follow up (not confirmed this pass): Death of former Kodak CEO George Fisher (RBJ Dec. 2; RBJ and the obituary could not be opened); ROC the Day Dec. 1 total (reported as $1M from 7,335 donations, only via an aggregator citing RBJ); 927 Broadway North Albany $5.6M conversion (Times Union blocked); Glenora Wine Cellars sale to FLX Family Winery LLC (fingerlakesdailynews.com; undated, sellers not stated); Bieler gift amount and Roswell Orchard Park cost; Gouverneur paper maker St. Lawrence IDA roof break (nny360 blocked); Watertown sale of 42 city-owned properties; WIVB \"Rich Products to eliminate 60 jobs in Buffalo\" (date unconfirmed); Albany and Schenectady counties combining death-investigation units (WAMC Nov. 29; page not reachable this pass); RBJ Crescent Beach foreclosure auction Dec. 9; Albany Med leadership (EVP and General Counsel Matthew Jones acting since Oct. 8; no permanent CEO named); Atlas Copco Voorheesville expansion; Scannell 252,000 sq ft Colonie warehouse; RBJ deal items (Flaum $7.7M Southview Commons, CourtSage $10M townhomes, Dallas buyer's $15.6M suburban Rochester hotel (RBJ blocked; check against the 2021 $15.6M Greece Home2 Suites sale)); COMIDA Nov. 18 approvals (\"670 jobs\"); Buffalo Diocese plan confirmation (Dec. 8 hearing); Times Union Omni Plaza $10.1M sale; Saratoga Springs $8.1M BOCES building purchase; ECIDA Nov. 18 vote outcomes once minutes post; Buffalo News \"ECIDA backs tax breaks for BOCES in Depew, BPS commissary\" (paywalled, date unconfirmed)",
    "Political donors from NYS Board of Elections and FEC filings, by region",
    "Episcopal, Methodist and Black church communities with current leaders",
    "Asian communities, second layer: Korean, Filipino and Pakistani congregations; Jain and Sikh detail in Buffalo and Albany",
    "Utica, Binghamton, Watertown and North Country business detail",
    "Money in Motion: Capital Region real estate and M&A (thin in public sources), and merge deals from the earlier PDF digests",
    "Culture: add Buffalo and Albany theater companies, Everson and Munson leadership; confirm heads at Canisius, St. Joe's, MPH and Aquinas; add club presidents and founding dates where clubs publish them",
    "Book list per region (histories and biographies)"
  ]
};
