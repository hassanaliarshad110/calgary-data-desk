# Audit: 2027-01-02 HISTORY, "Calgary, On This Day": 1912 Calgary street railway profit (round 1)

Auditor: independent fact check. I reviewed the narration (section 1), the on-screen text (section 3), the claims table (section 6) and the caption (section 7). I did not review any reasoning notes.

## Sources I checked myself
- **Metadata** (https://archive.org/metadata/EDH_1912010201). `date: 1912-01-02`, `title: The Edmonton daily bulletin (1912-01-02, MORNING EDITION)`, collections peel / university_of_alberta_libraries.
- **Page 1 image** (n0_w2400.jpg, 4660x5778). I cropped it myself.
  - Date line: "VOL. II., NO. 211. ... EDMONTON, ALBERTA, TUESDAY MORNING, JANUARY 2, 1912. ... TEN PAGES. PRICE FIVE CENTS".
  - Nameplate: "Edmonton Daily Bulletin." flanked by "MORNING EDITION".
  - Article in column 7: **"Calgary Street Railway Profit.** Calgary, Jan. 1—Though complete returns are not in yet, nevertheless it is known that the Calgary street railway owned by the city, made a profit over everything of $125,000. The street railway pays interest on investment, sinking fund taxes and every other charge." The package transcript is exact.
  - Neighbours: directly above is the end of a fire report ("property loss ... $60,000 ... four men injured"). Directly below is the headline "SOLVING C.N. EXPRESS ROBBERY IN REGINA".
- **OCR** (djvu.txt). It is garbled, but the item is present: "Calgary Street Rajiway Profit", "...it is Known that the Calgary street...".
- **Weekday:** January 2, 1912 was a Tuesday (computed).
- **Calgary Transit history page** (HTTP 200): "We've been moving Calgarians since 1909 when streetcar service was first introduced." / "The last streetcar ran in 1950 and then it was restored and moved to Heritage Park" / "In 1972, we joined The City of Calgary in the Transportation Department and were named Calgary Transit."
- **Wikipedia, Calgary municipal railway** (REST HTML, 200): "operated a system of streetcar routes in Calgary, Alberta, from 1909, until 1950." / "In 1946, the system was renamed the 'Calgary Transit System'". The sentence "On 5 July 1909, the City of Calgary inaugurated its street railway system" is present, but only inside a reference's quote, not in the article body.
- **Yahoo syndication of the Calgary Herald** (200). The page's provider is "Calgary Herald". Byline: Scott Strasser, "Updated Thu, December 3, 2026". Headline: "City council grapples with Calgary Transit's worsening cost recovery". Text: "Transit's declining cost recovery, which is currently 27 per cent. That means for every dollar the city spends on public transit, the system only earns back about 27 cents through fare revenue."
- **Crops used in the video:**
  - cArt.jpg shows only the headline and the item's eight lines. It excludes both the fire report and the robbery headline. The only other marks are a few illegible letter fragments ("ic", "ta") at the right edge from the next column.
  - cMast.jpg shows the nameplate and date line only, with no headlines.

## 1. Claims

| # | Claim as worded | Verdict | Checked against |
|---|---|---|---|
| C1 | Paper/date: Edmonton Daily Bulletin, Morning Edition, Tue Jan 2, 1912. Chips "ON THIS DAY · JAN 2, 1912", "PAGE 1 · JAN 2, 1912", "Edmonton Daily Bulletin · p. 1", plus the credits | **PASS** | Two sources: IA metadata `1912-01-02`, and the p. 1 date line "TUESDAY MORNING, JANUARY 2, 1912". The item is on p. 1 (image n0). Tuesday confirmed. |
| C2a | Narration line 0: "On this day in nineteen twelve, Calgary's streetcars made money." | **FAIL** | The paper says "Though complete returns are not in yet, nevertheless it is known that ... made a profit over everything of $125,000." Two problems: (a) the profit was not made on Jan 2, 1912. What happened that day is that the paper *reported* it, and the article gives no period. (b) The figure was preliminary, so stating it flatly as fact presents an estimate as settled. **Correct wording:** "On this day in nineteen twelve, Calgary's streetcars were reported to be making money." (This keeps the required "On this day in <year>, Calgary..." opening.) |
| C2b | Frame 0 on screen: chip "THE PAPER REPORTED:" + "Calgary's city-owned streetcars made a" + "$125,000 PROFIT" + stamp "IN THE BLACK" | **PASS** | Attributed by the chip. It matches "the Calgary street railway owned by the city, made a profit over everything of $125,000". "In the black" fairly represents "profit over everything". |
| C2c | Caption first line: "On this day in Calgary, 1912: the city's own streetcars made a profit 🚋" | **FAIL** | Same problem as C2a: it dates the profit to Jan 2 and states a preliminary report as fact. **Correct wording:** "On this day in Calgary, 1912: a paper reported the city's own streetcars had made a profit 🚋" (still no other numbers). |
| C3 | "A hundred and fifteen years ago today" / "115 YEARS AGO TODAY" | **PASS** | 2027 − 1912 = 115, and today is Jan 2, the issue's date. The words match the figure. |
| C4 | "the Edmonton Bulletin printed this news from Calgary." / "News sent from Calgary, Jan. 1" | **PASS** | Dateline "Calgary, Jan. 1—" in the Jan 2 Edmonton Daily Bulletin. "Edmonton Bulletin" is acceptable shorthand, and the full title is on screen. |
| C5 | "The street railway, owned by the city, made a profit of a hundred and twenty-five thousand dollars." / counter "$125,000" "PROFIT" / "owned by the city" | **PASS** | "the Calgary street railway owned by the city, made a profit over everything of $125,000". The words equal $125,000. The line comes straight after line 1's attribution and is qualified by line 3. |
| C6 | "That was after paying interest, and every other charge." / stamp "AFTER EVERY CHARGE" | **PASS** | "profit over everything" + "pays interest on investment, sinking fund taxes and every other charge." The paraphrase is fair: dropping "sinking fund taxes" is covered by "every other charge". |
| C7 | "And the full returns weren't even in yet." / quote card "“complete returns are not in yet”" | **PASS** | "Though complete returns are not in yet". The quote is verbatim. (See advisory A1 on the word "even".) |
| C8 | "The streetcars had only started in nineteen oh nine." / "1909 · FIRST STREETCARS" | **PASS** | Two sources. Calgary Transit: "since 1909 when streetcar service was first introduced". Wikipedia: "from 1909, until 1950". |
| C9 | "The last one ran in nineteen fifty." / "1950 · LAST STREETCAR" | **PASS** | Two sources. Calgary Transit: "The last streetcar ran in 1950". Wikipedia: "from 1909, until 1950". |
| C10 | "1912 · THIS REPORT" | **PASS** | The issue year (C1). |
| C11 | "Today, that city system is Calgary Transit." / "CALGARY TRANSIT" | **PASS** | Wikipedia: "In 1946, the system was renamed the 'Calgary Transit System'". Calgary Transit counts its own history from the 1909 streetcars ("We've been moving Calgarians since 1909...") and took the name Calgary Transit in 1972. The line is supported. |
| C12 | "The Calgary Herald reports fares earn back about twenty-seven cents of every transit dollar." / coin "27¢ of every $1" · "earned back by fares" · "Calgary Herald, Dec 2026" | **PASS** | Herald (Strasser, Dec 3, 2026): "for every dollar the city spends on public transit, the system only earns back about 27 cents through fare revenue." Attributed in both the voice and on screen. The words equal 27 cents, and the date chip is correct. |
| C13 | Drawn illustrations, each labelled "drawn illustration" | **PASS** | Generic and labelled. No real buildings or logos. |
| C14 | "Should transit pay for itself? Yes or no?" | **PASS** | Neutral yes/no question with two sides. See advisory A2 on overall framing. |
| C15 | Caption body: "The Edmonton Bulletin reported that Calgary's city-owned street railway had made a profit, after paying interest and every other charge. Today, fares cover only part of what Calgary Transit costs." | **PASS** (facts) / flagged for wording (F3) | First sentence: attributed, and matches C5/C6. Second sentence: supported by the Herald's 27 cents per dollar. "only" is flagged for neutrality in F3. |
| C16 | First comment link, calgaryinsight.ca/?view=infra | n/a | Site link, not a factual claim. |

## 2. Date and year rules
- The article is printed in the January 2, 1912 issue (Tuesday). Two sources: IA metadata and the paper's own date line. Today is Jan 2, 2027. **PASS.**
- 1912 is within 1900-1969. **PASS.**
- Dates beyond the article (1909, 1950, and the "is Calgary Transit" lineage) each have two sources (Calgary Transit + Wikipedia). **PASS.**

## 3. Content checks
- **Claims table completeness:** every spoken and on-screen factual line maps to a claim. The follow pill and "calgaryinsight.ca" are promotional, not claims. **PASS.**
- **Estimates stated as fact:** the $125,000 was preliminary ("complete returns are not in yet ... it is known that"). The body of the video discloses this (line 3 and the quote card), but the spoken opener and the caption's first line state it flatly as fact, tied to "this day". **FLAG (F1 = C2a/C2c).**
- **Attribution of the 27-cent figure:** named in the voice ("The Calgary Herald reports") and on screen ("Calgary Herald, Dec 2026"). **PASS.**
- **Hook payoff:** "streetcars made money / $125,000 PROFIT" is paid off by lines 2-3 and the article crop. **PASS.**
- **First-time viewer:**
  - "street railway" is bridged by "streetcars" in line 0 and the drawn streetcar.
  - "full returns" is understandable in context.
  - "sinking fund" is not spoken.
  - No blocking issue.
- **"made money" / "profit" vs "a profit over everything of $125,000":** a fair representation of the amount and of it being net of charges. The problem is only the date and certainty framing in line 0 and caption line 1 (F1).
- **"after paying interest, and every other charge" vs "pays interest on investment, sinking fund taxes and every other charge":** a fair paraphrase. **PASS.**
- **"that city system is Calgary Transit":** supported (Wikipedia 1946 rename; Calgary Transit dates its own history to the 1909 streetcars). **PASS.**

## 4. House rules
- First spoken line starts "On this day in nineteen twelve, Calgary's..." **PASS** on format (but see F1 on content).
- Frame 0 shows "ON THIS DAY IN CALGARY" + "JAN 2, 1912" + the hook line. **PASS.**
- Closing question is neutral and two-sided. **PASS.**
- No crime, death or tragedy shown: cArt.jpg excludes the fire report (injuries) and the "EXPRESS ROBBERY" headline, and cMast.jpg excludes the p. 1 headlines. I viewed both. **PASS.**
- **Caption:**
  - First line follows the "On this day in Calgary, 1912: <hook>" format (wording fails, F1).
  - The only number is "1912".
  - #CalgaryOnThisDay is present.
  - No YouTube link.
  - **PASS** on format.
- No "Hassan", no "Today in Calgary History". Metric/neutral: no units used. **PASS.**

## 5. No-repeat (/home/claude/studio/log.json)
- **HISTORY years used Dec 26 - Jan 1:**
  - 12-26: 1907
  - 12-27: 1901
  - 12-28: 1900
  - 12-29: 1906
  - 12-30: 1904
  - 12-31: 1908
  - 01-01: 1903
  - **No 1912. PASS.** The last HISTORY use of 1912 was Dec 21 (12 days ago).
- **Same story in the last 30 days (Dec 3 - Jan 1):** no entry covers Calgary street railway finances or profit. No entry contains "cost recovery", "27 cents" or "27 per cent". **PASS.**
- **Related items found in that window:**
  - Dec 16 CIVIC "Calgary Transit fares change January 1: two-hour transfers" (fare changes; a different topic).
  - Dec 17 PM "Marda Loop's name hides two people and a streetcar".
  - Dec 16 ORIGINS Ogden Part 2 (Ogden streetcar).
  - Jan 1 FLAGSHIP Beltline (streetcar belt line; status blocked-by-audit).
  - Dec 26 YTLONG (blocked-by-audit).
  - Several HISTORY runs dropped streetcar items mentioning street-railway extensions or heaters.
  - None is about the railway's finances.
- **Nov 19 FLAGSHIP** "Calgary's Forgotten Streetcars: How Rail Vanished and Came Back as the CTrain": 44 days ago, outside 30 days. Its log entry contains no "profit" or "125,000".
- Small inaccuracy in the package's own notes: it calls the fares story "Dec 14 CIVIC", but the log has it on Dec 16. It doesn't change the outcome.

## 6. Tone and neutrality
Light and civic overall. The 1912 profit → today's 27 cents → "Should transit pay for itself?" arc is live politically (Calgary Transit cost recovery is before council). The facts are accurate and attributed, and the question is posed two-sided. However, the unattributed "only" in the caption ("fares cover only part") editorialises (F3).

## Flags

**Blocking:**
- **F1 (C2a, narration line 0).** "On this day in nineteen twelve, Calgary's streetcars made money." dates the profit to Jan 2, 1912 and states a preliminary reported figure as fact.
  - Fix: "On this day in nineteen twelve, Calgary's streetcars were reported to be making money."
- **F2 (C2c, caption line 1).** "On this day in Calgary, 1912: the city's own streetcars made a profit 🚋" has the same problem.
  - Fix: "On this day in Calgary, 1912: a paper reported the city's own streetcars had made a profit 🚋"
- **F3 (caption body, neutrality).** "Today, fares cover only part of what Calgary Transit costs." The word "only" is an unattributed value judgement on a live transit-funding debate.
  - Fix: "Today, fares cover part of what Calgary Transit costs."

**Advisory (non-blocking; suggested):**
- **A1.** Line 3, "And the full returns weren't even in yet." The word "even" frames the caveat as a boast (implying more profit to come), when the final figure could have been higher or lower.
  - Suggest: "And the full returns weren't in yet."
- **A2.** The 1912 "profit over everything" and today's fare-only cost recovery are different measures. The script doesn't claim they are comparable, and it shouldn't add any line that does.

**Pass items of note:** the article is genuinely printed on Jan 2, 1912 (p. 1, column 7, transcript exact); both crops are clean; every number matches its words; the 27-cent figure is correctly attributed to the Calgary Herald (Dec 3, 2026); 1909, 1950 and the Calgary Transit lineage are each backed by two sources; the no-repeat checks pass.

VERDICT: NOT APPROVED
