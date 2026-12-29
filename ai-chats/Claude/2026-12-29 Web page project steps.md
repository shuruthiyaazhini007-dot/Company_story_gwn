```
Web page project steps
Claude · claude-sonnet-5-6 · 29 December 2026
https://claude.ai/chat/c716fb71-ca25-3a03-8cf7-5980a83462ff
```

# `You` 

```
what do we do now first tell me step by step
```

```
[File: filesure.in 879c0767.pdf]
```

# `Claude` 

```
You have until Thursday, 31 December, 11:59 pm, which is almost 3 days for a
task of about 3 hours. You're building one web page that explains a made-up
company's filings so a business owner understands it in a minute.
```

`1. Set up (today). Get a laptop if you can, a GitHub account and a free Vercel or Netlify account (or use GitHub Pages).` 

`2. Download the data. On "The project" tab, tap Download the filings (JSON) and attach the file here.` 

```
3. Understand the data. We go through it together. It has problems hidden on
purpose, such as possibly missing years, duplicates or numbers that don't match.
Finding them matters a lot.
```

`4. Decide the design. You choose what a reader sees first, how to show revenue and profit, and how to explain each problem.` 

`5. Build the page. I write the code, and you test it and tell me what to change. 6. Check it. Try it on phone and laptop, compare the numbers with the JSON, and check how it handles empty, wrong or very long input.` 

```
7. Put it online. Push the code to a public GitHub repository and publish the
page.
```

`8. Save the AI chats. Export every chat about this task, including this one, as .md files into an ai-chats folder. Add the share links too.` 

`9. Record the video (about 5 minutes). Show your screen, face and voice. Speak in your own words. They forbid AI-written scripts, so I won't write one, but I can quiz you so you understand your project.` 

```
10. Send once. Open every link in a private window first, because you can submit
only one time.
```

```
How to score well: "AI steering" is the biggest part (35 of 100). Don't just
accept what I give you. Question it, and note any mistake of mine and how you
caught it, since the video asks for that.
```

```
Privacy check: your screenshots show a Snapchat notification with a contact's
name. A shared chat may expose it, so check what the share link and export show
before you send them.
```

```
Do this now: attach the JSON file, and tell me whether you have a laptop and
have used GitHub before.
```

```
You
```

```
filings 577eec98.json
```

# `Claude` 

```
I've read the file. We're now at step 3, understanding the data. These are the
problems I found; check each against the JSON.
```

```
#   | Problem                                          | Where
```

```
| My suggestion
```

```
----+--------------------------------------------------
```

```
+--------------------------------------
+---------------------------------------------
1   | Money is in rupees, lakhs and crores             | Accounts
| Convert everything to one unit
2   | 2023-24 says revenue is 8.91 lakhs, between 638 and 1,124.6 lakhs. It's
probably crores | S1239                                | Show as 891 lakhs,
marked "our assumption"
```

```
3   | Same filing appears twice, with different date formats | S1081
| Count it once
4   | 2021-22 accounts were revised                    | S1166, S1171
| Use the revised one and mention the original
5   | No accounts for 2020-21                          | Missing
| Show a gap, don't guess
```

```
6   | Loan shows as repaid (June 2019) before it was registered (Jan 2020) |
S1190, S1102                         | Flag it as unexplained
7   | Annual returns are missing for several years     | 2018-19 to 2021-22,
2023-24, 2024-25 | Say "not in this data", not "never filed"
```

```
Also, there's nothing for 2025-26. Those filings would normally be due by now,
so the page should say the data stops at 2024-25.
```

```
₹
```

```
The story after these fixes ( lakhs)₹
```

```
Year    | Revenue       | Profit
--------+---------------+-------------
2016-17 | 18.4          | -3.1
2017-18 | 96.4          | 4.1
2018-19 | 214.7         | 18.2
2019-20 | 198.3         | -22.6
2020-21 | missing       | missing
2021-22 | 412.9         | 29.8
2022-23 | 638           | 54
2023-24 | 891 (assumed) | 77 (assumed)
2024-25 | 1,124.6       | 102.3
```

```
Your turn. These choices are yours, and you'll need to explain them in the
video:
```

```
1. For 2023-24, would you correct the number, or show it as filed with a
warning? Why?
```

```
2. What should a business owner see first: a one-line summary, a chart or the
problems?
```

```
3. Should money be shown in lakhs, or in crores?
```

```
Answer in your own simple words, and tell me if you disagree with anything
above. Also, do you have a laptop and a GitHub account?
```

# `You` 

```
explain it simply the whole thing i want to understand it in tanglish but
english letters
```

```
Claude
```

```
Full project, simple-aa
```

# `Enna pannanum?` 

```
FileSure nu oru company job-ku oru test project kuduthirukanga. Oru made-up
company (Tarangini Packaging) oda filings data irukku. Adha oru web page-aa
maathanum. Business owner paatha 1 minute-la company-ku enna nadandhuchu nu
puriyanum.
```

```
Filings na enna? Company government-ku anuppura forms: varushathuku evlo sales
(revenue), evlo profit, yaaru directors, loan vaanginaangala, apdi.
```

```
Company story
```

```
- 2016-la start aachu. First year loss.
```

```
- Appuram nalla valarndhuchu.
```

```
- 2019-20-la sales konjam koranju, loss vandhuchu.
- Adhukku appuram periya growth. 2024-25-la sales 11.25 crore, profit 1.02₹₹
crore.
```

```
Data-la olinju irukka problems (idha kandupudikradhu dhaan main test)
```

```
1. Units mix: sila idam rupees, sila idam lakhs, sila idam crores. Ellathayum
ore unit-ku maathanum.
```

```
2. 2023-24 thappu pola: 8.91 "lakhs" nu irukku, aana crores-aa irukkanum nu
thonudhu.
```

```
3. Duplicate: 2018-19 accounts rendu thadava irukku. Oru thadava dhaan count
pannanum.
```

```
4. Revised: 2021-22-ku rendu vera numbers. Pudhu (revised) number edukanum.
5. Missing: 2020-21 accounts illa. Guess panna koodadhu, "data illa" nu
kaatanum.
```

```
6. Loan confusion: loan register aagradhukku munnadiye repay panna madhiri
irukku.
```

```
7. Annual returns sila varushathuku illa.
```

```
Neenga enna submit pannanum?
```

```
1. Live website link
```

```
2. GitHub-la code
```

```
3. AI chats (share link + .md files)
```

```
4. Video, about 5 min: screen, face, voice. Script paathu padikka koodadhu.
```

```
Deadline: Dec 31, night 11:59. Innum rendu naal mela irukku. Oru thadava dhaan
submit panna mudiyum.
```

```
Ippo neenga sollunga
```

```
1. 2023-24 number-a namma correct pannalama, illa file-la irukka madhiriye kaati
warning podalama?
2. Page open pannadhum first enna theriyanum: summary-aa, chart-aa, problems-aa?
3. Laptop and GitHub account irukka?
```

```
Edhaavadhu puriyala na, andha point number mattum sollunga.
```

```
You
```

```
1.cheri first wanthu warning kammuchu aprm keelayae correct pani kaatalam
2.page open panathum first explain what the web is about next summary ya last ah
vechuklm first charts aprm keelaya atha explain pani problems aprm summary
3.enta elmae iruku
```

```
Claude
```

```
Super, unga choices: warning, keela correction. Order: intro → charts →
explanation → problems → summary. Ippo first version build panren.
```

```
company-story 16213c7e.zip
```

```
First version ready: company-story.zip. Phone and laptop size rendu-layum test
panniten; side scroll illa, error illa.
```

```
Page order (neenga sonna madhiri): intro → warning + correction → charts → year
by year → problems → summary.
```

```
Naan eduthukitta decisions (pidikalana maathalam):
```

```
- 1 crore-ku mela irundha crore-la, keela irundha lakh-la kaatum.
```

- `Vera JSON file upload panni test panra option add panniruken, empty / wrong input-ku.` 

```
Ippo neenga pannunga
```

```
1. Zip-a extract pannunga.
```

```
2. Andha folder-la terminal open panni python -m http.server run pannunga.
Browser-la localhost:8000 open pannunga. (index.html direct-aa double click
panna work aagadhu.)
```

```
3. JSON-oda oppittu numbers check pannunga. Phone-la epdi irukum nu paaka
browser-la F12 → phone icon.
```

```
4. Enna pidikala, enna maathanum nu sollunga. Idhu dhaan "AI steering" mark, so
kandippa yosichu kelunga.
```

```
Adhukku appuram GitHub upload, live link.
```

```
Video-ku oru real example: first-la 0.77 lakh-a page "0.8 lakh" nu round panni
kaatuchu. Naan 2 decimals-ku maathiten. Idha naan dhaan kandupudichen, so video-
la "naan kandupudichen" nu solla koodadhu. Neenga test pannum bodhu kandupudikra
vishayam dhaan best example.
```

```
Oru question (video-la kepaanga): 2023-24 number thappu nu namakku epdi
theriyum? Unga words-la sollunga.
```

```
You
```

```
enaku itha inu oru line la explain pandriya nama actually enna pandrom antha
data vechu antha data la enna iruku and also problems nu nama yetha soldrom etha
correct pandrom
```

```
Claude
```

```
Oru line-la: oru made-up company-oda filings-a eduthu, business owner-ku 1
minute-la puriyara oru page panrom; data-la irukka thappugala kaati, mudinjadha
correct panrom.
```

```
Data-la enna irukku? 2016 to 2025 varaikum:
```

- `Sales and profit (accounts)` 

- `Shareholders (annual returns)` 

- `Company start aanadhu, pudhu shares, loan, directors maathunadhu` 

```
Namma correct panradhu
```

```
Problem                                | Enna panrom
```

```
---------------------------------------+---------------------------------
Rupees, lakhs, crores mix              | Ore unit-ku maathrom
Date format vera vera                  | Ore format-ku maathrom
2018-19 filing rendu thadava           | Oru thadava count panrom
2021-22 rendu vera numbers             | Pudhu revised number edukrom
2023-24 lakhs nu thappa irukka madhiri | Crores-a maathrom, warning kaati
```

```
Correct panna mudiyaadhadhu (sollradhu mattum)
Problem                                    | Enna solrom
```

```
+-------------------------------------------------
2020-21 accounts illa                      | "Data illa"
Sila annual returns illa                   | "Indha data-la illa"
Loan register aagradhukku munnadiye repaid | "Date otthu pogala, original
document check pannunga"
```

```
Simple rule: proof irundha correct panrom, illa na guess panna maatom. 2023-24
mattum namma assumption, adhanaala dhaan warning.
```

# `You` 

```
okeyyy ipoo purityuthu ennaku thank you ithula vera features add panlaa maa?
illa athu theva illatha tha irukuma?
```

# `Claude` 

```
Konjam add pannalaam, aana adhigam venaam. Judge panravanga CA, lawyers,
business owners, so page simple-a, nambara madhiri irukkanum.
```

# `Add panna worth` 

```
1. "Indha number enga irundhu vandhuchu?" Ovvoru year-layum filing ID (S1042
madhiri) kaatradhu. CA-ku check panna easy. Idhu dhaan naan first suggest
panradhu.
```

`2. Problem irukka year-la chinna` ⚠️� `mark. Adha thotta andha problem-ku pogum. Ippo 2023-24-ku warning mattum dhaan irukku, link illa. 3. Revenue-la evlo profit nu oru line: " ₹ 100 sales-la 9 profit". Business ₹ owner-ku udane puriyum.` 

# `Venaam` 

```
- Chatbot, login, animations, dark mode
```

- `Future sales prediction (guess panna koodadhu nu namma rule)` 

```
Extra features-a vida phone-la clean-a irukkaradhu mukkiyam. Design-ku 10 marks
dhaan, AI steering-ku 35.
```

```
Neenga mudivu pannunga: 1, 2, 3-la edhu venum, yen? Illa unga own idea irundha
sollunga. First page-a open panni paatheengala? Paathu "idhu puriyala" nu
thonura idam irundha, adha fix panradhu pudhu feature-a vida nalladhu.
```

# `You` 

```
cheri ithu elam add pani zip file ah improve and update pani tharingala???
```

# `Claude` 

```
Seri, moonu features-um add panren.
```

```
company-story 3365c4ad.zip
```

```
Moonu features-um add panni, company-story.zip update panniten. Phone, laptop
size rendu-layum test panninen; error illa.
```

# `Pudhusa enna irukku` 

```
1. Filing ID: year-by-year section-la ovvoru number / event pakkathula [filing
S1042] madhiri varum.
```

`2.` ⚠️� `link: problem irukka year-a thotta andha problem-ku pogum; anga irundhu` 

```
thirumba year-ku varalaam.
3. 100 kanakku: "₹₹100 sales-la 9.1 profit" madhiri. Loss year-la "lost" nu₹
kaatum.
```

```
Ippo check pannunga
```

- `Pazhaya folder-a delete panni, pudhu zip extract pannunga.` 

- `python -m http.server run panni localhost:8000 open pannunga.` 

- `Randomaa 2-3 numbers eduthu, filing ID vechu JSON-la match aagudha nu` 

- `paarunga.` 

- ⚠️� `links click panni paarunga.` 

```
Onnu gavaninga: "Mixed date formats" madhiri sila problems oru year-ku mattum
sondham illa, so adhuku link irukaadhu.
```

```
Ellam ok na adutha step GitHub upload + live link. GitHub account-la login panni
"ready" nu sollunga, step by step solren.
```

```
You
```

```
nee inu onu sollu mitha ella compatetors um itha thana panuvanga nan vithaysama
iruka enna pananu?
```

```
Claude
```

```
Unmai dhaan, neraya per AI use panni charts and problems kaatuvaanga. Vithyaasam
features ennikkai-la illa, yosichu panradhula irukku.
```

`1. Loan problem-la innum aazhama ponga` 

```
JSON-la filing IDs-a paarunga. Pothuvaa date yera yera ID-um yerudhu. Aana loan
repaid S1190, date 2019. Adhu S1171 (Dec 2022) and S1204 (Oct 2023) naduvula
irukku. So 2019 date thappa irukkalaam, unmaiyaana repayment 2022-23-la
irukkalaam.
```

```
Idhu oru clue dhaan, proof illa. Naan first version-la idha miss panniten.
Neengale JSON-la check pannunga.
```

```
2. "Company kitta kekka vendiya questions"
```

```
CA / lawyer-ku useful:
```

- `2020-21 accounts enga?` 

- `2023-24 figures crores-aa? - Loan eppo repay aachu?` 

`3. Ovvoru year-kum trust label` 

```
"Filed-a irukka madhiri" / "Revised" / "Namma assumption" / "Data illa". Paatha
udane endha number-a nambalaam nu theriyum.
```

`4. Video (idhu romba mukkiyam)` 

- `Unga sondha words-la pesunga` 

- `AI enga thappu pannuchu, neenga epdi kandupudicheenga nu kaatunga` 

- `Neenga edha venaam nu sonneenga, yen nu sollunga` 

```
Ennoda suggestion: 1 and 2 pannalaam. Aana mudhalla neengale S1190-a JSON-la
paathu, unga words-la sollunga: adhula enna thappa thonudhu? Puriyaama add
panna, video-la explain panna kashtam aagum.
```

# `You` 

```
ok nan antha file ah check pandren
```

# `Claude` 

```
------
Seri. filings.json-a Notepad or VS Code-la open panni idha paarunga:
```

```
1. Ctrl+F panni S1190 thedunga. filed date enna, form enna nu paarunga.
```

```
2. S1102 thedunga (loan register). Adhoda date-a S1190 date-oda oppidunga.
```

```
3. S1190-ku mela and keela irukka filings-oda ID and date-a paarunga.
```

`4. id numbers mela irundhu keela yera yera, dates-um yerudha nu paarunga. Edhu otthu pogala?` 

```
Paathutu indha rendu kelvikku unga words-la badhil sollunga:
```

```
- S1190-la enna vithyaasama theriyudhu?
```

```
- Idhu proof-aa, illa sandhegam mattum-aa? Yen?
```

```
"Puriyala" nu thonuchu na adhaiyum sollunga, serndhu paakalaam.
```

```
You
```

```
---
financial year null nu kaatudhu
```

# `Claude` 

```
Adhu normal dhaan, thappu illa.
```

```
financial_year Accounts and Annual return-ku mattum dhaan irukkum, yenna adhu
oru full varushathoda report. Loan, director, shares ellam oru naal-la nadakkara
events, so null (empty). S1102, S1077, S1130 paarunga, adhulayum null dhaan.
```

```
Andha madhiri events-ku namma page filed date vechu varusham kandupudikkudhu.
April to March oru year, so 30 June 2019 na 2019-20.
```

```
Ippo S1190-la filed date paarunga:
```

```
1. Enna date irukku?
```

```
2. Adhukku mela irukka filing (S1171) and keela irukka filing (S1204) dates
enna?
```

```
Moonu date-um inga type pannunga. Edhu otthu pogala nu theriyudha?
```

# `You` 

```
date ah? aprm form vanthu anga accounts nu kaatudhu inga loan repaid nu kaatuthu
```

# `Claude` 

```
Aamaa, correct-aa dhaan paakureenga. form na enna type filing nu artham.
Accounts na varusha kanakku, Loan repaid na loan thiruppi kuduthadhu. Rendum
vera vera type, so adhu problem illa.
```

```
Ippo form-a vittutu, id and filed date mattum paarunga:
```

```
id    | form        | filed
------+-------------+-----------
S1171 | Accounts    | 2022-12-15
S1190 | Loan repaid | 2019-06-30
S1204 | Accounts    | 2023-10-29
```

```
ID-a oru token number madhiri nenachikonga. Token 171 kuduthadhu 2022-la, token
```

```
204 kuduthadhu 2023-la. Appo naduvula irukka token 190 eppo kuduthirukkanum?
```

```
Adha type pannunga. Aprm andha answer file-la irukka date-oda match aagudha nu
sollunga.
```

```
You
```

```
22 la irundhu 23 kulla tha kuduthirukanu
```

# `Claude` 

```
Correct! Super. 👏 Token number padi S1190 2022 Dec-kum 2023 Oct-kum naduvula
kuduthirukkanum. Aana date 2019 nu irukku. Idha neengale JSON-la paathu
purinjukiteenga, so video-la sollalaam.
```

```
Oru question, idhai judge kandippa kepaanga: idhu proof-aa, illa sandhegam-aa?
```

```
Yosikka oru hint: token numbers eppovume date order-la dhaan irukkanum-nu
yaaravadhu sonnaangala? S1129 and S1130 dates-a paarunga:
```

```
id    | filed
```

```
------+-----------
S1129 | 2021-01-12
S1130 | 2020-12-02
```

```
Inga-yum order konjam maaruthu. Appo namma page-la enna ezhudhanum?
```

- `A. "Loan date thappu. Correct date 2023."` 

- `B. "Loan date sandhegamaa irukku. Original document check pannunga."` 

```
A-aa B-aa? Yen nu oru line-la sollunga.
```

```
You
---
```

```
b
```

# `Claude` 

```
Correct, B. S1129-S1130 order-um maari irukku, so ID vechu date-a confirm panna
mudiyaadhu. Andha clue-a page-la sandhegam-a mattum add panren.
```

```
company-story 75ea2038.zip
```

```
company-story.zip update panniten. "Loan dates do not add up" problem-la ippo
indha ID clue irukku, "clue dhaan, proof illa" nu clear-aa solli.
```

```
Video-ku idha gnyaabagam vechukonga (script illa, points mattum):
```

- `S1190 ID and date` 

- `S1129 / S1130` 

- `Yen B choose panneenga` 

```
Idhu neenga file-a paathu yosicha nalla example. Aana clue-a mudhalla naan dhaan
sonnen, so "naan dhaan kandupudichen" nu solla venaam. "AI sonnuchu, naan JSON-
la check pannen, proof illa nu mudivu pannen" nu unmaiya sollunga.
```

```
Adutha step: online-la podradhu (deadline 31st night)
```

`1. Pudhu zip extract panni localhost:8000-la loan problem paarunga.` 

`2. https://github.com-la login pannunga.` 

```
3. Mela + → New repository → name company-story → Public → Create.
```

```
Repository create aanadhum "ready" nu sollunga. Files upload and live link epdi
nu solren.
```

```
You
```

```
cheriii ipoo neenga intha zip full ah english maatum thana use panirukinga nama
chat maatum thab tanglish athu elam english la tha irukanu
```

# `Claude` 

```
Aamaa, zip-la ellam English dhaan: page text, code, comments, README ellam.
Tanglish namma chat-la mattum.
```

```
filings.json avanga kuduthadhu, maathala. ai-chats folder ippo empty-aa irukku;
neenga export panra chats adhula podanum.
```

```
Chats pathi: Tanglish-la irundhaalum translate or edit panna koodadhu, avanga
"unedited" dhaan kekkuraanga. Venum na "Anything we should know?" box-la idha
ezhudhalaam:
```

```
> My AI chat is in Tanglish (Tamil written in English letters).
```

```
GitHub repository create panniteengala? "Ready" nu sollunga.
```

# `You` 

```
nan ipo net la irundhu ui and ux design eduthu kudtha antha mari pani
tharuvingala??
```

# `Claude` 

```
Panni tharen. Neenga pudicha design-oda screenshot 1 illa 2 anupunga, adhula
enna pidichirukku nu sollunga: colour-aa, cards-aa, chart style-aa, font-aa.
```

```
Andha design-a appadiye copy panna maaten, logo, images ellam edukka maaten.
Andha style-a inspiration-aa eduthu namma page-ku design panren.
```

# `Nalla design thedumbodhu` 

- `"financial dashboard mobile UI" illa "timeline UI design" nu search pannunga.` 

- `Simple, white, padikka easy aana design edunga. CA, lawyers-ku dhaan page.` 

- `Romba animation, dark gradient irukkaradhu venaam.` 

- `filesure.in-oda purple colour-ku match aagura madhiri irundha nalladhu.` 

```
Time gavaninga: design-ku 10 marks dhaan, video and AI chats illaama project-a
review-ye panna maattaanga. So design-ku oru 1 maniku mela selavu pannaadheenga.
```

```
Screenshot anupunga, illa na naane innum clean-aa oru design panni tharattuma?
```

# `You` 

```
like live ah moving sliding elam irundhlaum add pana mudiyum la? neenha sooninga
nan enku puduchatha screenshot anupuven
```

```
Claude
```

```
Mudiyum. Chinna, smooth animations dhaan nalladhu:
```

- `Chart bars scroll pannum bodhu valarndhu varradhu` 

- `Year cards keela irundhu slide aagi varradhu` 

- `Problem link thotta andha card oru second highlight aagradhu` 

```
Venaam: eppovum odikitte irukkara text, auto-slide aagura carousel. Judge-ku "1
minute-la puriyanum", adhuku idhu thadaya irukkum. Phone-la "reduce motion" on
panni irundha animation off aagura madhiri pannuven.
```

```
Screenshot anupunga. Screenshot-la movement theriyaadhu, so enna eppadi move
aaganum nu oru line ezhudhunga, illa andha website link kudunga.
```

# `You` 

```
intha maari ok va last varikum video paarunga athula side la slide agara mari
elam iruku paarunga intha maari tha venu and colour um ithuvae video la iruka
mariyaa use pannunga
```

```
[File: Screen Recording 2026-12-29 145216 d067865a.mp4]
```

# `Claude` 

```
Video paathen: pastel colour cards (blue, peach, cream), orange highlight,
periya headings, slide aagi varra sections. Andha style-a namma page-ku pandren.
```

```
company-story d244c390.zip
```

```
Video style-la design maathi company-story.zip update panniten. Phone, laptop
size-la test panninen; error illa.
```

# `Enna maariyirukku` 

- `Pastel blocks (blue, peach, cream), orange colour, periya headings` 

- `Year cards side-la slide aagum: phone-la swipe pannunga, illa ← → button` 

- `Scroll pannum bodhu chart bars valarum, cards side-la irundhu slide aagi varum` 

```
Andha site-oda images, logo, text edhuvum edukkala, style mattum dhaan.
Adhanaala appadiye same-aa irukkaadhu. Kadaisila irukka side-la odikitte irukka
reviews madhiri auto-slide podala, padikka kashtam.
```

# `Paathu sollunga` 

`1. Pudhu zip extract panni localhost:8000 open pannunga (Ctrl+F5 pannunga). 2. Colour and slide pidichirukka? Edha maathanum?` 

```
Design ok na indha stage-la niruthalaam. Innum GitHub upload, live link, chats
export, video irukku; deadline naalai illa naalaiku naal (31st) night. GitHub
repository ready-aa?
```

# `You` 

```
live link epudi pandrthu?
```

```
Claude
```

```
GitHub Pages vechu free-aa pannalaam.
```

`1. Repository create` 

```
https://github.com → + → New repository → name company-story → Public → Create
```

```
repository.
```

`2. Files upload` 

- `Zip-a mudhalla extract pannunga (zip-aave upload panna koodadhu).` 

- `Repository page-la "uploading an existing file" link click pannunga.` 

- `index.html, app.js, effects.js, filings.json, README.md drag pannunga.` 

- `Keela Commit changes click pannunga.` 

`3. Live link on pannradhu` 

- `Settings → left-la Pages` 

- `Source: Deploy from a branch` 

- `Branch: main, folder / (root) → Save` 

`4. 1-2 minute wait pannitu refresh pannunga. Link ippadi varum:` 

```
https://unga-username.github.io/company-story/
```

`5. Check` 

- `Link-a incognito window-la open pannunga (sign in illaama open aaganum).` 

- `Phone-layum open panni slide, charts paarunga.` 

```
ai-chats folder-a chats export pannadhukku appuram add pannalaam.
```

```
Link vandhadhum inga anupunga. Edhaavadhu step-la stuck aana screenshot
anupunga.
```

# `You` 

```
ennaku vanathu romba basic ah feel aguthu and keela box text box elam nala illa
fonts mae vera try panalam also colours vanthu suit agala go with pastel
purple,pink,light blue,burgendy,violet orey page la stuck aana mari iruku enaku
inu improve pani tharingala please
```

# `Claude` 

```
Puriyudhu. Unga colours, pudhu fonts, box look illaama oru full redesign
pandren.
```

```
company-story fdb9bce3.zip
```

```
Full-aa redesign panni company-story.zip update panniten. Phone, laptop size-la
test panninen; error illa.
```

```
Enna maariyirukku
```

- `Colours: pastel purple, pink, light blue, burgundy, violet` 

- `Fonts: headings-ku Fraunces, text-ku Outfit` 

- `Boxes koraichiten: problems ippo 1, 2, 3 nu periya numbers and lines` 

- `Year cards: pudhu shape, side slide` 

- `Stuck feel pogaa: ovvoru part-kum thani colour, mela Money · Years · Problems · Summary menu` 

- `Profit chart-la loss ippo burgundy, profit blue` 

```
GitHub-la upload pannum bodhu ippo files 6: index.html, app.js, effects.js,
fonts.css (pudhusu), filings.json, README.md. fonts.css vidupattaa fonts
maaraadhu.
```

```
Pazhaya folder delete panni pudhu zip extract pannunga, aprm Ctrl+F5. Phone-
layum paathu, pidikaadha oru idam irundha screenshot anupunga.
```

```
You
```

```
after running this what should i do
```

# `Claude` 

```
After running it locally, do these in order:
```

`1. Check the page. Open it, swipe the year cards, tap the menu and` ⚠️� `links, and match 2-3 numbers against filings.json using the filing IDs.` 

```
2. Upload to GitHub. In your public company-story repository, upload the 6
files: index.html, app.js, effects.js, fonts.css, filings.json, README.md.
3. Turn on the live link. Settings → Pages → Deploy from a branch → main, /
(root) → Save. Open the link in incognito and on your phone.
```

```
4. Export your AI chats. Use a chat-export browser extension to save every chat
about this task as .md. Upload them into an ai-chats folder: Add file → Create
new file, type ai-chats/notes.txt to make the folder, then upload the .md files
inside it. Also copy each chat's share link. Open the files and check for
private details first.
```

```
5. Record the video (about 5 minutes; screen, face and voice). No script, just
these points:
```

- `What you built` 

- `One example from JSON to page` 

- `Your decisions` 

- `How you steered the AI` 

- `One thing AI got wrong and how you noticed` 

`6. Submit once. Upload the video (unlisted YouTube, Loom or Drive with "anyone with link"), test every link in incognito, then press Send my project.` 

```
Export the chats after you finish changing the page, so nothing is missed. Try
to submit by Wednesday night (30th) to keep a spare day.
```

```
Now: do step 1 and tell me what looks wrong, or send me your live link after
step 3.
```

# `You` 

```
and where is the ai chat?
```

# `Claude` 

```
The "AI chat" is this conversation, plus any other chats you used for this task
(older ones are under Library → Recents). You need each one in two forms:
```

# `1. Share link` 

```
Open the chat, click Share at the top right, and copy the link. It should look
like https://claude.ai/share/..., not the address in your browser bar.
```

`2. Markdown file (.md)` 

- `On your laptop, open Chrome and install a chat-export extension (search "Claude export markdown" in the Chrome Web Store). Check its reviews first.` 

- `Open this chat, click the extension, and export as Markdown.` 

- `Open the .md file and check that your messages appear in full.` 

- `Put it in the ai-chats folder in your GitHub repository.` 

```
Don't ask me to write out the chat. FileSure says that counts as a rewrite, not
the chat.
```

```
Before sharing: your repository is public, and this chat includes your
attachments and file contents. Your screenshots showed a Snapchat notification
with a contact's name, so check what the share link and .md file reveal. Don't
edit the chat text, since they ask for it unedited. If something private shows,
mention it to FileSure before submitting.
```

```
Do this last, after your page changes are finished, so the export includes
everything.
```

```
You
```

```
ok caan u do me a help open a new chat make all our coversation in english and
give the chat link please
```

```
Claude
```

```
Sorry, I can't do that one. I can't open a new chat or create a share link, and
an English version of our conversation wouldn't be the real chat anyway.
FileSure asks for unedited chats and says an AI-written version is a rewrite.
Sending it as your chat could get your project rejected.
```

```
Tanglish is your real way of working, so send it as it is. The parts where you
made choices, checked S1190 in the JSON and picked "suspicion, not proof" are
good evidence of your steering.
```

```
You can put this in the "Anything we should know?" box:
```

```
> My AI chat is in Tanglish (Tamil in English letters). It is shared unedited.
```

```
If it helps the reviewers, I can also write a short English summary of the main
decisions, clearly labelled as an AI-written summary and kept in addition to the
original chat, never instead of it.
```

```
To get the link, open this chat and click Share at the top right.
```

# `You` 

```
do it
```

# `Claude` 

```
[File: english-summary ebf55886.md]
```

```
I made english-summary.md, a short English summary of our decisions. It's
clearly marked as written by AI.
```

- `Read it first. If anything doesn't match what you did or think, tell me and I'll fix it.` 

- `Add it to your repository in the ai-chats folder. It does not replace your real chat export or share link.` 

- `Don't read from it in the video. Speak from your own memory.` 

```
In the "Anything we should know?" box, you can write:
```

```
> My AI chat is in Tanglish and shared unedited. ai-chats/english-summary.md is
an AI-written summary.
```

