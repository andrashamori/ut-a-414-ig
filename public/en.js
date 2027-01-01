// Angol változat. Soronként: magyar | angol.   * = bármi (név, szövegrész), # = szám a ragjával együtt. $1, $2: a talált részek.
// Új szövegnél ide is vegyél fel egy sort, különben angolul is magyarul jelenik meg. A próba kiírja, mi hiányzik: python3 demo/angol.py
const T = `
Bezárás|Close
Váratlan hiba. Próbáld újra.|Something went wrong. Try again.
Nincs net. Eltettem, és elküldöm, amint lehet.|You're offline. Saved, and it will be sent as soon as possible.
Nincs net. Próbáld újra.|You're offline. Try again.
A mintában csak a gomb látszik, értesítés nem jön.|This is a demo, no notifications here.
Előbb tedd ki az appot a kezdőképernyőre, és onnan nyisd meg.|First add the app to your Home Screen and open it from there.
Ez a böngésző nem tud értesítést. Próbáld Chrome-ban.|This browser can't do notifications. Try Chrome.
Bekapcsolva, küldtünk egy próbát. Ha nem látod, nézd meg, nincs-e Ne zavarjanak módban a telefonod.|On. We sent you a test. If you don't see it, check that Do Not Disturb is off.
Nem sikerült bekapcsolni (*). Próbáld újra, vagy írd meg ezt a szöveget Andrisnak.|Couldn't turn it on ($1). Try again, or send this text to Andris.
*, foglalt|$1, taken
vállalásod|your pledge
Az ágyam mellett|Next to my bed
Konyhában|In the kitchen
Irodában|At the office
Iskolában|At school
Edzésen|At the gym
az ágyam mellett|next to my bed
a konyhában|in the kitchen
az irodában|at the office
az iskolában|at school
edzésen|at the gym
Könnyű|Easy
Nehéz|Hard
Kemény|Brutal
könnyű|easy
nehéz|hard
kemény|brutal
Ment magától|It just flowed
Rávettem magam|Had to push
Semmi kedvem|Zero motivation
ment magától|it just flowed
rávettem magam|had to push myself
semmi kedvem|zero motivation
Az erdő|The Forest
A fagyos völgy|The Frozen Valley
A sziklafal|The Rock Wall
A vízesés|The Waterfall
Az első gerinc|The First Ridge
A napos oldal|The Sunny Side
A kőmező|The Boulder Field
A viharzóna|The Storm Zone
A második gerinc|The Second Ridge
A ködhatár|The Fog Line
A jégfal|The Ice Wall
A csúcs|The Summit
# egyben, és megdöntöd a rekordodat.|$1 in one go and you beat your record.
Ha most megcsinálod a maradék #, ma végzel a legkorábban.|Do the last $1 now and it's your earliest finish yet.
# egyben, és te vezetsz a párbajban.|$1 in one go and you lead the duel.
#, és megvan a mai nap.|$1, and today is done.
# sorozat, egyenként #, és megvan a mai nap.|$1 sets of $2 and today is done.
Az első sorozatod legyen reggel 9 előtt.|Do your first set before 9 am.
Az utolsó sorozatod legyen a legnagyobb.|Make your last set the biggest.
Végezz legfeljebb négy sorozatból.|Finish in four sets or fewer.
Bökj meg valakit, aki még nem végzett.|Nudge someone who isn't done yet.
Csinálj tízzel többet a kelleténél.|Do ten more than you have to.
Csinálj ma négy egyforma sorozatot.|Do four identical sets today.
Kékes: *|Kékes: $1
A heted|Your week
Bemelegítés|Warm-up
A mai emelkedő|Today's climb
Ki hol tart ma|Who is where today
# / # fent|$1 / $2 at the top
Együtt ma|Together today
az #|of $1
a #|of $1
# darabbal jobb vagy, mint a tegnapi éned|You're $1 ahead of yesterday's you
A tegnapi éned # darabbal előtted jár|Yesterday's you is $1 ahead
Fej fej mellett a tegnapi éneddel|Neck and neck with yesterday's you
Ma|Today
Tegnap|Yesterday
ma|today
tegnap|yesterday
holnap|tomorrow
aznap|that day
Tegnap ilyenkor|This time yesterday
# darab, és már csak # marad.|$1 reps and only $2 left.
# darab, és kész a mai nap.|$1 reps and today is done.
Megvan a #|Did $1
Van fél perced?|Got 30 seconds?
Elszakadt a köteled|Your rope snapped
Koppints ide. Van valami, amit látnod kell.|Tap here. There's something you need to see.
Tegnapról hiányzik #|$1 missing from yesterday
Ha megcsináltad, délig még beírhatod. Utána lezárul a nap.|If you did them, you can still log them until noon. Then the day closes.
* kihívott|$1 challenged you
Ki nyom # egyben? Koppints a részletekért.|Who can do $1 in one go? Tap for details.
Párbaj: te #, * #|Duel: you $1, $2 $3
Vasárnap estig tart.|Ends Sunday night.
Vasárnap estig tart|Ends Sunday night
Személyes leveled van|You have a personal letter
Kinyílt a közös levél|The team letter is open
Csak neked szól.|It's just for you.
Mindannyian megérkeztetek.|You all made it.
Törd fel a pecsétet.|Break the seal.
Visszaút: #. nap az #|Way back: day $1 of $2
Visszaút: #. nap a #|Way back: day $1 of $2
Ma # a pótlás. # órakor, *.|$1 extra today. At $2:00, $3.
Húzd ki a heti lapodat|Draw your weekly card
Három lap, egyet fordíthatsz fel.|Three cards, you can flip one.
Három lap, egyet fordíthatsz fel|Three cards, you can flip one
Heti próba: *|Weekly trial: $1
Megcsináltad.|You did it.
# kinyitva, # vár|$1 opened, $2 waiting
59 levél vár az út mentén|59 letters are waiting along the way
Levelek|Letters
Egy sorozat, és megvagy.|One set and you're done.
# sorozat, egyenként #, és megvagy.|$1 sets of $2 and you're done.
Te megvagy|You're done
* még úton. Bökd meg, ha kell.|$1 still on the way. Nudge if needed.
Ma is tart a kötél|The rope holds today
Mindenki megcsinálta a mait.|Everyone did today's.
Meredek előtted az út|It's steep ahead
Még # órád van. *|You have $1 hours. $2
Még kevesebb mint egy órád van. *|Less than an hour left. $1
Te jársz elöl|You're in the lead
Kezdd el egy kicsivel|Start with a small one
* # darabbal előtted jár|$1 is $2 ahead of you
Még #, és te vezetsz.|$1 more and you lead.
* már végzett|$1 is already done
Legfrissebb|Latest
Visszaszámláló|Countdown
Bevezető újra|Watch the intro again
Ezt ígérted|You promised this
Bezárom|Close
Beviszem az első sorozatom|Log my first set
Éjfélkor indulunk. Az első nap: 50.|We start at midnight. Day one: 50.
Boldog új évet!|Happy New Year!
Elindult.|It has begun.
Ez az első nap a 365-ből. Ma 50. Akármi van.|This is day one of 365. 50 today. No matter what.
Kezdjük|Let's go
nap a rajtig|days to go
#, még #|of $1, $2 to go
megvan a mai|today is done
Új sorozat beírása|Log a set
Meghívok|Invite
365 nap.|365 days.
darab egy év alatt|reps in one year
Bekapcsolom|Turn on
Nincs bekapcsolva az értesítés|Notifications are off
Így nem tudunk szólni, ha elfelejted.|We can't remind you if you forget.
Az első állomás|First stop
A szakasz kapuja|Stage gate
Következő állomás|Next stop
Ma odaértek|You get there today
# nap múlva|in $1 days
nap múlva|days away
* már a kötélen|$1 already on the rope
Hívd meg a többieket|Invite the others
Értesítés bekapcsolva|Notifications are on
Kapcsold be az értesítést|Turn on notifications
Írj be egy próbasorozatot|Log a practice set
Hamarosan indul|Starting soon
január 1., péntek|Friday, January 1
Beállítások|Settings
Nincs kapcsolat. Az utolsó ismert állást látod.|No connection. This is the last known state.
Január 1-jén|On January 1
Utána naponta eggyel több. December 31-én #, összesen #.|Then one more every day. $1 on December 31, $2 in total.
Készen állsz?|Are you ready?
#. nap|Day $1
#. nap megvan|Day $1 done
*, vasárnap|Sunday, $1
*, hétfő|Monday, $1
*, kedd|Tuesday, $1
*, szerda|Wednesday, $1
*, csütörtök|Thursday, $1
*, péntek|Friday, $1
*, szombat|Saturday, $1
# az #|$1 of $2
# a #|$1 of $2
Vasárnap, *|Sunday, $1
Hétfő, *|Monday, $1
Kedd, *|Tuesday, $1
Szerda, *|Wednesday, $1
Csütörtök, *|Thursday, $1
Péntek, *|Friday, $1
Szombat, *|Saturday, $1
vasárnap|Sunday
hétfő|Monday
kedd|Tuesday
szerda|Wednesday
csütörtök|Thursday
péntek|Friday
szombat|Saturday
Vasárnap|Sunday
Hétfő|Monday
Kedd|Tuesday
Szerda|Wednesday
Csütörtök|Thursday
Péntek|Friday
Szombat|Saturday
# nap egyben|$1 days in a row
Hogy esett ma?|How did it feel today?
napja tart|days holding
most elszakadt|just snapped
Január 1. óta|Since January 1
ismétlés|reps
A kötél|The rope
Valami van itt|Something's here
#. szakasz, *|Stage $1, $2
Innen indultok|You start here
Január 1. Az első állomás: *.|January 1. First stop: $1.
Ez még ködben van|Still in the fog
* 1-jén nyílik meg.|Opens on $1 1.
# nap megvan az #|$1 of $2 days done
# nap megvan a #|$1 of $2 days done
# darab ezen a szakaszon.|$1 reps on this stage.
# nap múlva értek oda|You'll be there in $1 days
Még #, és eléred|$1 more and you're there
Elérted|You made it
Az egész hegy|The whole mountain
12 szakasz, 365 nap|12 stages, 365 days
#. nap a 365-ből|Day $1 of 365
Az út alján álltok|You're at the bottom
Január 1-jén indul a mászás.|The climb starts on January 1.
#% van mögöttetek|$1% behind you
Következő: *, # nap múlva|Next: $1, in $2 days
Ez az utolsó szakasz.|This is the final stage.
Vissza a kezdőlapra|Back to home
Előző szakasz|Previous stage
Következő szakasz|Next stage
Vissza oda, ahol álltok|Back to where you are
Ide, ahol álltok|To where you are
Egész hegy|Full view
Az út|The path
* megbökte: *|$1 nudged $2
Még csend van|It's quiet
Írj elsőként. A többiek értesítést kapnak.|Say something first. The others get a notification.
Beszélgetés|Chat
Akármi van|No matter what
Rajtad a sor|Your turn
Szép volt|Well done
Üzenet|Message
Üzenet a csapatnak|Message to the team
Küldés|Send
visszaúton|on the way back
készen áll|ready
elszakadt|snapped
még #|$1 to go
kész, #|done, $1
kész|done
Még egyedül tartod|You're holding it alone
# / # a kötélen|$1 / $2 on the rope
Ketten tartjátok|Two of you hold it
Hárman tartjátok|Three of you hold it
Négyen tartjátok|Four of you hold it
Öten tartjátok|Five of you hold it
Hatan tartjátok|Six of you hold it
# tartjátok|$1 of you hold it
* kötele elszakadt|$1's rope snapped
# napja tart|Holding for $1 days
Ma újra megfeszül|Tight again today
Január 1-jén feszül meg|Goes tight on January 1
Próbák és bingó|Trials & bingo
Kihívok valakit|Challenge someone
# nap, # visszatérés|$1 days, $2 comebacks
# nap, hibátlan|$1 days, flawless
Leghosszabb sorozat|Longest streak
A közös kötél|The shared rope
előző hét: *|last week: $1
előző hónap: *|last month: $1
a rajt óta|since the start
Első hét|First week
Harminc nap|Thirty days
Száz nap|A hundred days
Tíz nehéz nap|Ten hard days
Negyven egyben|Forty in one go
Teli bingó|Full bingo
Kétszáz nap|Two hundred days
Tízezer darab|Ten thousand reps
Csak a vállalás, 30 nap|Pledge only, 30 days
Statisztika|Stats
A rajt után telik meg|Fills up after the start
Hét|Week
Hónap|Month
Rajt óta|All time
Az erőd|Your strength
Erősödsz|You're getting stronger
az előző héten *|$1 last week
az előző 30 napban *|$1 in the previous 30 days
Sorozat naponta|Sets per day
Átlagosan ekkor végzel|Average finish
Egyben a legtöbb|Most in one go
még nincs|none yet
Legkorábban kész|Earliest finish
# óra körül vagy a legerősebb|You're strongest around $1:00
Még nincs elég adat|Not enough data yet
# darab|$1 reps
Gyakorlatok|Exercises
Elszakadt|Snapped
Visszajöttél|Came back
alkalommal|times
Minden darab tíz centi fölfelé. *: # m, még # darab.|Every rep is ten centimetres up. $1: $2 m, $3 reps to go.
Minden darab tíz centi fölfelé. Az Everest fölött jársz.|Every rep is ten centimetres up. You're above Everest.
Az év napjai|Days of the year
Egy sorozat átlaga naponta|Average set per day
nap, amikor semmi kedved nem volt, és mégis megcsináltad|days you had zero motivation and did it anyway
Fehér: kedv nélkül is megvolt. Színes: rendben ment.|White: done without motivation. Colour: it went fine.
Egy sorozatod átlaga|Your average set
Mikor nyomod|When you do it
5 óra|5:00
6 óra|6:00
Pontok|Points
kész, #|done
megvan, +# ráadás|done, +$1 extra
+# ráadás. Az úton nem visz előrébb, de számít.|+$1 extra. It doesn't move you further on the path, but it counts.
Megvan, és +#.|Done, and +$1.
A napi adagod megvan. Innentől ráadás.|You hit today's number. Everything from here is extra.
Ráadás|Extra
a napi adagon felül|beyond the daily number
ebből pont|points from it
legnagyobb nap|biggest day
Ha a napi adagod után is nyomsz, itt gyűlik.|Keep going after your daily number and it adds up here.
ebből ráadás #|$1 from extra
Első ráadás|First extra
Száz ráadás|A hundred extra
Ezer ráadás|A thousand extra
Dupla nap|Double day
* a legnagyobb ráadást * nyomta: +#.|$1's biggest extra: +$3 ($2).
ismétlés ráadásként a héten|extra reps this week
A legtöbb: *, +#|Most: $1, +$2
+# a napi adagokon felül|+$1 beyond the daily numbers
Ebből # ráadás volt. Azt senki nem kérte.|$1 of them were extra. Nobody asked for those.
# pont egy ismétlés|$1 points per rep
1 pont egy ismétlés|1 point per rep
Ami a napi adagon felül van. Az úton nem visz előrébb, de a pontodba és a statisztikádba beleszámít.|Anything beyond your daily number. It doesn't move you further on the path, but it counts in your points and stats.
A nehezebb többet ér.|Harder is worth more.
Az úton mindenki egyszerre halad. A pont csak azt mutatja, ki mennyit tett bele.|Everyone moves along the path together. Points just show how much each of you put in.
Bevezető újranézése|Watch the intro again
Ma indul|It starts today
Valami furcsa? Küldj egy képet.|Something off? Send a picture.
Hiba, ötlet, vagy valami nem világos? Csinálj egy képernyőképet, és küldd el Andrisnak. Ebből lesz jobb az app.|A bug, an idea, or something unclear? Take a screenshot and send it to Andris. That's how the app gets better.
Hiba vagy ötlet?|Bug or idea?
Csinálj egy képernyőképet, és küldd el Andrisnak.|Take a screenshot and send it to Andris.
# vár. Nyisd meg az appot, és kezdd el.|$1 are waiting. Open the app and start.
# méter magasan|$1 metres high
Apró győzelmek|Small wins
Gerlachfalvi-csúcs|Gerlach Peak
Kilimandzsáró|Kilimanjaro
Mennyi volt?|How many?
Tegnapi sorozat|Yesterday's set
Még # kell|$1 to go
A napi adagod megvan|You hit today's number
A csillagos a vállalásod. Sérülésnél válts másikra: ugyanannyi darab, és a statisztikában látszik.|The star marks your pledge. If you're injured, switch: same number of reps, and it shows in your stats.
mind: #|all: $1
Utolsó törlése: #|Undo last: $1
Törlés|Delete
Beírom|Log it
Megvan a próba|Practice done
* még úton|$1 still on the way
Testben|Body
Fejben, a beosztással együtt|Mind, including finding the time
Ez a #. ilyen napod. Ezekből áll az egész kihívás.|That's day number $1 like this. These days are the whole challenge.
Tedd el ezt az érzést a nehéz napokra.|Save this feeling for the hard days.
Nehéz volt, és megvan. Ennyi.|It was hard and it's done. That's it.
Ebből rajzolódik ki a mai napod.|This paints your day.
Eltettem|Save it
Aznapi adag|That day's number
Addig még|Reps until then
Neked szóló levél|A letter for you
Lezárt levél, csak neked|Sealed letter, just for you
Lezárt csapatkártya|Sealed team card
Lezárt közös levél|Sealed team letter
Az a nap nem lett meg. Akkor nyílik ki, ha végigmész a visszaúton.|You missed that day. It opens once you finish the way back.
* még nem ért ide. Akkor nyílik ki, ha visszaér, de legkésőbb egy hét múlva.|$1 not here yet. It opens once they're back, or in a week at the latest.
Akkor nyílik ki, ha aznap megvan a # darabod.|Opens if you do your $1 reps that day.
Akkor nyílik ki, ha ma megvan a # darabod.|Opens if you do your $1 reps today.
Akkor nyílik ki, ha aznap mindenki megcsinálta.|Opens if everyone does theirs that day.
Akkor nyílik ki, ha ma mindenki megcsinálta.|Opens if everyone does theirs today.
Akkor nyílik ki, ha aznap megvan a napod.|Opens if you finish that day.
Akkor nyílik ki, ha ma megvan a napod.|Opens if you finish today.
megérkezett|here
még nincs itt|not here yet
Elolvasom újra|Read again
Feltöröm a pecsétet|Break the seal
Valami van itt a ködben|Something's in the fog
Aznap derül ki, mi az, és mit kér tőled.|You'll find out that day what it is and what it asks of you.
Rejtett próba, megvan|Hidden trial, done
A mai rejtett próba|Today's hidden trial
Rejtett próba, elment|Hidden trial, missed
Ekkor még nem voltál a kötélen.|You weren't on the rope yet.
Testben: *. Fejben: *.|Body: $1. Mind: $2.
Csak neked szól|Just for you
Közös levél|Team letter
Ezt rajtad kívül senki nem látja.|Nobody else can see this.
Mindenki megérkezett, ezért kinyílt. Mindannyian ugyanezt olvassátok.|Everyone made it, so it's open. You're all reading the same one.
Megosztom|Share
Elteszem|Keep it
Következő|Next
Koppints a folytatáshoz|Tap to continue
Nyisd meg a telefon Beállítások alkalmazását.|Open your phone's Settings app.
Értesítések, majd keresd meg az app nevét.|Notifications, then find this app's name.
Kapcsold be: Értesítések engedélyezése.|Turn on Allow Notifications.
Tartsd nyomva az app ikonját, és nyisd meg az alkalmazásinfót.|Long-press the app icon and open App info.
Értesítések.|Notifications.
Kapcsold be, majd gyere vissza ide.|Turn them on, then come back here.
Rendben|OK
A telefonod letiltotta|Your phone blocked it
Innen nem tudjuk visszakapcsolni, csak te, a telefon beállításaiban.|We can't turn it back on from here. You can, in your phone's settings.
Visszaúton van: # nap alatt pótol #.|On the way back: making up $2 in $1 days.
Elszakadt a kötele, de még visszajöhet. Bökd meg.|Their rope snapped, but they can come back. Give them a nudge.
Készen áll a rajtra.|Ready for the start.
Ma még # van hátra neki.|$1 left for them today.
A mai napja megvan.|Done for today.
Megbököm|Nudge
Kihívom|Challenge
Kihívás|Challenge
Ki nyom többet egyben, vasárnap estig?|Who can do more in one go by Sunday night?
Kevesebb|Fewer
Több|More
egyben|in one go
Kit hívsz ki?|Who do you challenge?
Aki előbb eléri, vagy vasárnapig közelebb jut hozzá, az nyer. Ezért fontos, hogy mindenki rögtön beírja a sorozatait.|First to reach it, or closest by Sunday, wins. That's why everyone should log sets right away.
Vége a párbajnak|The duel is over
Párbaj|Duel
Nyertes: *|Winner: $1
Döntetlen|It's a tie
a rekordja|record
eddig|so far
Most nem|Not now
Állom|I'm in
Beírok egy sorozatot|Log a set
Ki nyom # egyben?|Who can do $1 in one go?
Próbák|Trials
Január 1-jén nyílnak meg|Opens on January 1
Hetente húzol egy lapot, havonta pedig jön egy bingó. A lapok hozzád igazodnak, ezért decemberben is teljesíthetők.|You draw one card a week, and there's a bingo every month. The cards adapt to you, so they stay doable in December.
Te húzod a hetedet|You draw your week
Vasárnapig van időd|You have until Sunday
Lefordított lap|Face-down card
*, megvan|$1, done
megvan|done
nincs meg|not done
Elindítom a csendet|Start the silence
Ha nem tetszik, egyszer húzhatsz helyette másikat.|Don't like it? You can redraw once.
*i bingó|$1 bingo
Megvan a csend|Silence done
Írd be, mennyi volt|Enter how many
Összesen hány darab?|How many reps in total?
Hány sorozatból?|In how many sets?
# perc|$1 min
Koppints, ha minden megvan|Tap when you're done
Tényleg itt a vége?|Is this really the end?
Itt elszakadt.|It snapped here.
* kimaradt # darab.|$1, $2 reps were missed.
Mutasd az utat|Show me the way
Most még nem|Not yet
Van egy út vissza.|There is a way back.
Ezt csak az látja, akinek elszakadt. # darabbal tartozol a hegynek.|Only those whose rope snapped can see this. You owe the mountain $1 reps.
A visszautad|Your way back
# darab, te osztod be|$1 reps, you decide how
# nap|$1 days
Visszajövök|I'm coming back
Minden nap # órakor, * megcsinálom a pótlást.|Every day at $1:00, $2, I'll do my extra reps.
Mikor?|When?
Hol?|Where?
A csapat is látja, és ekkor értesítést kapsz. Ha közben kimarad egy nap, elölről kezded.|The team sees this too, and you'll get a reminder then. Miss a day and you start over.
Próba küldése|Send a test
Értesítés bekapcsolása|Turn on notifications
Kimásolom|Copy
Csapattag meghívása|Invite a teammate
Kilépek erről a telefonról|Log out on this phone
Frissítés keresése|Check for updates
Neved|Your name
*, naponta eggyel több|$1, one more every day
Mentés|Save
Színed|Your colour
Nyelv|Language
Mikor szóljunk, ha még nem végeztél?|When should we remind you if you're not done?
Belépőkulcs|Login key
Új telefonon ezzel lépsz vissza. Ne add ki másnak.|Use this to log in on a new phone. Don't share it.
Változat: *|Version: $1
Elküldöm a linket|Send the link
Hívd meg egy linkkel|Invite with a link
A linkben benne van a kód, azt nem kell beírnia. A telefonján nyissa meg: iPhone-on Safariban, Androidon Chrome-ban. Onnan az app végigvezeti.|The code is in the link, no typing needed. Open it on a phone: Safari on iPhone, Chrome on Android. The app does the rest.
Meghívókód, ha külön kérné|Invite code, if asked
Január 1-jén megcsinálok #. Utána naponta eggyel többet.|On January 1 I do $1. Then one more every day.
December 31-én # lesz. Naponta csak egyetlen darab a különbség.|It will be $1 on December 31. The difference is one single rep a day.
Minden sorozatot rögtön beírok.|I log every set right away.
Így számít a rekordba, a párbajba és a próbákba is. Két koppintás.|That's how it counts for records, duels and trials. Two taps.
A csapat számít rám.|The team counts on me.
Egy kötélen vagytok. Akkor tart, ha te is megcsinálod.|You're on one rope. It holds if you do your part.
Ha kihagyok egy napot, elszakad.|If I miss a day, it snaps.
Nincs kihagyott nap. Valódi sérülésnél másik gyakorlat is ér, ugyanannyi darabbal.|No missed days. If you're truly injured, another exercise counts too, with the same number of reps.
Vissza a kötélre|Back on the rope
A belépőkulcsod vagy a kapott egyszeri kód kell hozzá|You need your login key or a one-time code
Belépek|Log in
Vissza|Back
Koppints erre a jelre|Tap this symbol
A Safari alsó sávjában van. Ha nem látod, előbb a három pontra koppints.|It's in Safari's bottom bar. If you don't see it, tap the three dots first.
Főképernyőhöz adás|Add to Home Screen
Görgess lejjebb a listában. A „Megnyitás webappként” maradjon bekapcsolva.|Scroll down in the list. Leave “Open as Web App” turned on.
Nyisd meg az új ikonról|Open it from the new icon
Ott lépj be, és engedélyezd az értesítést.|Sign up there and allow notifications.
Koppints a három pontra|Tap the three dots
A Chrome jobb felső sarkában van.|Top right corner in Chrome.
Hozzáadás a kezdőképernyőhöz|Add to Home screen
Vagy ha ezt látod: Telepítés.|Or, if you see it: Install.
Nyisd meg a böngészőben|Open it in your browser
Itt, egy másik appon belül nem lehet telepíteni|You can't install it inside another app
Másold ki a linket, és illeszd be a Safariba.|Copy the link and paste it into Safari.
Másold ki a linket, és illeszd be a Chrome-ba.|Copy the link and paste it into Chrome.
A meghívókódod benne van.|Your invite code is in it.
Kimásolom a linket|Copy the link
Tedd ki a kezdőképernyőre|Add it to your Home Screen
Így lesz belőle app, és így tud értesítést küldeni|That makes it an app that can send notifications
Így lesz belőle app, saját ikonnal és értesítéssel|That makes it an app, with its own icon and notifications
A meghívókódod:|Your invite code:
. Jegyezd meg, ha az új ikon kérné.|. Remember it in case the new icon asks.
Telepítem|Install
Nem sikerül? Folytatás a böngészőben|Not working? Continue in the browser
Kint van.|It's on your phone.
Zárd be ezt az oldalt, és nyisd meg az új ikonról:|Close this page and open it from the new icon:
Egy koppintás, és kint van a telefonodon.|One tap and it's on your phone.
Meghívókód|Invite code
Én indítom a csapatot|I'm starting the team
Kötélre lépek|Join the rope
Már tag vagyok|I'm already a member
365 nap. Akármi van.|365 days. Every single one.
Naponta eggyel több. Egy kötélen.|One more every day. On one rope.
Tovább|Next
A neved|Your name
Könnyebb|Easier
Közepes|Medium
Mit vállalsz minden napra?|What do you commit to, every day?
Január 1-jén #, onnan naponta eggyel több|$1 on January 1, then one more every day
Férfiaknak ez a kötelező. Nincs alku.|Mandatory for men. No negotiating.
Ezt vállalom|I commit to this
Fáradt vagyok.|I'm tired.
Rossz napom volt.|I had a bad day.
Nincs időm.|I don't have time.
Buli van.|There's a party.
Majd holnap.|Maybe tomorrow.
Értem|Got it
Akkor is.|Do it anyway.
Ez nem edzés. Ez egy döntés.|This isn't a workout. It's a decision.
Reggel, felkelés után|Right after waking up
Amíg lefő a kávé|While the coffee brews
Ebéd előtt|Before lunch
Két hívás között|Between two calls
Fogmosás előtt|Before brushing your teeth
Megvan a mai nap|Today is done
Fél perced mindig van.|You always have 30 seconds.
Öt-tíz darab bárhol, bármikor. Aztán két koppintás, és be van írva. Bármilyen napod is van, ez belefér.|Five or ten reps, anywhere, anytime. Two taps and it's logged. Whatever your day is like, this fits.
A csillag a te vállalásod.|The star is your pledge.
Te erre tettél ígéretet:|You promised:
. Ha megsérülsz, a napi beírásnál átválthatsz másikra. A darabszám marad, és a statisztikában látszik.|. If you get injured, you can switch when logging. The number stays the same, and it shows in your stats.
Kapcsold be az értesítést.|Turn on notifications.
Ha estig nem végeztél, ha valaki megbök, vagy ha kihívnak. Naponta pár üzenet, nem több. A telefon felugró kérdésénél az Engedélyezés gombra koppints.|If you're not done by evening, if someone nudges you, or if you're challenged. A few a day, no more. When your phone asks, tap Allow.
Elfogadom|I accept
Nincs kapcsolat|No connection
Újra|Retry
Hegy|Mountain
Csapat|Team
Bekerült a beszélgetésbe.|Posted to the chat.
Ekkora sorozatot nem hiszek el.|I don't believe a set that big.
Új rekord: # egyben.|New record: $1 in one go.
Megbökted.|Nudged.
Elment a kihívás.|Challenge sent.
Írd be mindkét számot.|Enter both numbers.
Jó, hogy itt vagy. Induljunk.|Good to have you back. Let's go.
Kimásoltam. Tedd el egy biztos helyre.|Copied. Keep it somewhere safe.
Biztos? A belépőkulcsod nélkül nem jössz vissza. Koppints újra.|Sure? Without your login key you can't get back in. Tap again.
365 nap, minden egyes nap. Akármi van. Gyere te is. Nyisd meg a telefonodon.|365 days, every single day. No matter what. Join us. Open this on your phone.
Kimásoltam a linket.|Link copied.
A meghívókód 8 jegyű.|The invite code has 8 characters.
Írd be a neved.|Enter your name.
Beírva: #. Még #.|Logged: $1. $2 to go.
A mintában nincs értesítés.|No notifications in the demo.
Küldjük a próbát…|Sending the test…
*: akkor nyílik, ha megvan a napod.|$1: opens when you finish that day.
*: akkor nyílik, ha mindenki ideért.|$1: opens when everyone gets there.
Kimásoltam.|Copied.
Mostantól ez a neved.|That's your name from now on.
Ez a kulcs vagy kód nem jó.|That key or code is wrong.
Ez a kód már nem él. Kérj újat.|That code has expired. Ask for a new one.
A kulcs 16, az egyszeri kód 8 jegyű.|The key has 16 characters, the one-time code has 8.
Nincs kapcsolat. Töltsd újra az oldalt.|No connection. Reload the page.
Kész. Nyisd meg az új ikonról.|Done. Open it from the new icon.
Elveszett a kulcsa|Lost their key
* belépőkódja|$1's login code
Ezt küldd el neki. 48 óráig él, egyszer használható. Az új telefonján: Már tag vagyok, majd ez a kód. A régi telefonja ekkor kilép.|Send this to them. Valid for 48 hours, works once. On the new phone: I'm already a member, then this code. The old phone gets logged out.
Kimásolom a kódot|Copy the code
Biztos? Ezzel az ő fiókjába lehet belépni. Koppints újra.|Sure? This lets someone into their account. Tap again.
Magyar|Magyar
Poszter|Poster
Díjkiosztó|Awards
Pillanatok|Moments
A hét rácsa|The week grid
Havi csapatkártya|Monthly team card
Papírlevél|Paper letter
Tükör|Mirror
Bizonyíték|Proof
A nap órái|Hours of the day
Ki ért fel először|First to the top
Ezt írtátok|What you wrote
A meredek|The steep
Itt már nem a lendület visz. Te viszed.|Momentum isn't carrying you anymore. You're carrying it.
Rossz napokon olvasd el újra ezt a levelet.|Read this letter again on bad days.
Nem kell, hogy könnyű legyen. Elég, ha megvan.|It doesn't have to be easy. It just has to get done.
Aki kedv nélkül is megcsinálja, azt nehéz megállítani.|Someone who does it without feeling like it is hard to stop.
Egy nap mindig csak egy nap. Ennyit kell legyőznötök.|A day is only ever one day. That's all you have to beat.
Emlékeztek, milyen messzinek tűnt innen a rajt?|Remember how far away this looked at the start?
Ne a csúcsot nézzétek. A következő sorozatot.|Don't look at the summit. Look at the next set.
Senki nem csinálta meg helyettetek.|Nobody did it for you.
Ennyi reggel, ennyi este. Mind a tiétek.|All those mornings, all those nights. All yours.
egyedül|alone
ketten|two of you
hárman|three of you
négyen|four of you
öten|five of you
hatan|six of you
heten|seven of you
nyolcan|eight of you
Egyedül. Hét nap.|Alone. Seven days.
Ketten. Hét nap.|Two of you. Seven days.
Hárman. Hét nap.|Three of you. Seven days.
Négyen. Hét nap.|Four of you. Seven days.
Öten. Hét nap.|Five of you. Seven days.
Hatan. Hét nap.|Six of you. Seven days.
egy tízemeletes ház|a ten-storey building
tízemeletes ház|ten-storey buildings
Tízemeletes ház|10-storey building
Parlament|Budapest Parliament
Eiffel-torony|Eiffel Tower
Kékes|Kékes
a Parlament|the Budapest Parliament
az Eiffel-torony|the Eiffel Tower
a Kékes|Mount Kékes
a Gerlachfalvi-csúcs|Gerlach Peak
a Mont Blanc|Mont Blanc
az Everest|Everest
Csak neked|Just you
Mindenkinek|For everyone
ismétlés ezen a héten,|reps this week,
Ti, # m|You, $1 m
Összesen # méter|$1 metres in total
Ha minden ismétlés tíz centi lenne, január 1. óta # métert másztatok volna. Ez * * egymáson.|If every rep were ten centimetres, you'd have climbed $1 metres since January 1. That's $2 × $3, stacked.
Ha minden ismétlés tíz centi lenne, január 1. óta # métert másztatok volna. Már magasabb, mint *.|If every rep were ten centimetres, you'd have climbed $1 metres since January 1. Taller than $2 already.
Ha minden ismétlés tíz centi lenne, január 1. óta # métert másztatok volna. Még egy kicsi, és megvan *.|If every rep were ten centimetres, you'd have climbed $1 metres since January 1. Nearly as tall as $2.
ismétlés egy hét alatt, *|reps in one week, $1
# méter január 1. óta|$1 metres since January 1
Hajnali madár|Early bird
*-kor már nyomta|already at it by $1
Egy lélegzet|One breath
# egyben|$1 in one go
Utolsó percek embere|Last-minute hero
*-kor lett kész, de kész lett|finished at $1, but finished
Sok kicsi|Many small ones
# sorozat hét nap alatt|$1 sets in seven days
Óramű|Clockwork
mindig nagyjából ugyanakkor végzett|always finished around the same time
Gyorsvonat|Express train
vasárnap *-kor már kész volt|done by $1 on Sunday
hétfő *-kor már kész volt|done by $1 on Monday
kedd *-kor már kész volt|done by $1 on Tuesday
szerda *-kor már kész volt|done by $1 on Wednesday
csütörtök *-kor már kész volt|done by $1 on Thursday
péntek *-kor már kész volt|done by $1 on Friday
szombat *-kor már kész volt|done by $1 on Saturday
Nagy falat|Big bites
* egy sorozatban, átlagosan|$1 per set on average
Szurkoló|Cheerleader
ő hajtotta a legtöbbet a többieket|pushed the others the most
Egy roham|One charge
egy egész nap # sorozatból|a whole day in $1 sets
Akkor is|Anyway
# nap kedv nélkül, mégis megvolt|$1 days without motivation, done anyway
Heti díjkiosztó|Weekly awards
# díj|$1 awards
* már nyomta.|$1 was already at it.
A héten senki nem kezdett ilyen korán.|Nobody started this early all week.
*, # egyben.|$1, $2 in one go.
Ennyi volt a hét legnagyobb sorozata.|The biggest set of the week.
* utolsó darabja.|$1's last rep.
Későn. De megvolt.|Late. But done.
# alkalommal volt, hogy valakinek semmi kedve nem volt. Mégis itt vagytok.|$1 times someone had zero motivation. And yet here you are.
Mind itt vagytok.|You're all here.
ismétlés egy hét alatt, együtt|reps in one week, together
Legkorábban: *, *|Earliest: $1, $2
A villám: aznap semmi kedve nem volt. Ez # ilyen nap, és mind megvan.|Lightning: zero motivation that day. That's $1 of those, all done.
Ki melyik nap végzett|Who finished on which day
nap megvolt|days done
nap megvolt a héten|days done this week
# kedv nélkül|$1 without motivation
sorozat naponta, fejenként|sets a day, per person
egyben, *|in one go, $1
nap kedv nélkül|days without motivation
* megvan|$1 done
ismétlés, *|reps, $1
Ennyi sorozatból jött össze:|In this many sets:
sorozat|sets
ismétlés *ban, *|reps in $1, $2
ismétlés *ben, *|reps in $1, $2
# nap kedv nélkül|$1 days without motivation
Mikor nyomtátok|When you did it
A nap # órájában nyomta valaki.|Someone was at it in $1 different hours of the day.
# óra körül vagytok a legerősebbek. A legkorábbi *, *-kor.|You're strongest around $1:00. Earliest: $2 at $3.
# óra körül vagytok a legerősebbek.|You're strongest around $1:00.
óra egy napban, amikor valaki nyomta|hours of the day when someone was at it
Legerősebb: # óra|Strongest: $1:00
Ezen a héten még senki|Nobody yet this week
Holtverseny a héten|A tie this week
* ért fel először, # napon|$1 got there first on $2 days
Reggel öttől éjfélig. Aki végzett, az húzta a többieket.|From 5 am to midnight. Whoever finished pulled the others.
Ki végzett először a héten?|Who finished first this week?
*: # nap|$1: $2 days
Ezt írtátok.|This is what you wrote.
Ezekre fogtok emlékezni decemberben.|You'll remember these in December.
Ezt írtuk a héten|What we wrote this week
egyben, új rekord|in one go, new record
ismétlés egy hét alatt|reps in one week
# sorozatban|in $1 sets
Ennyi jutott egy napra|Reps per day
Kedv nélkül is|Without motivation
Az első heted|Your first week
Most|Now
Ugyanaz az ember?|Same person?
A napi adagod emelkedése|How your daily number grew
Naponta csak egyet léptél.|Just one step a day.
# is soknak tűnt. Most # a napi adagod, és # villám van az úton: azokon a napokon semmi kedved nem volt.|Even $1 seemed like a lot. Now you do $2 a day, and there are $3 lightning bolts on the way: days you had zero motivation.
# is soknak tűnt. Most # a napi adagod.|Even $1 seemed like a lot. Now you do $2 a day.
a napi adagom|my daily number
# volt az első napon|$1 on the first day
Ezeken a napokon semmi kedved nem volt.|On these days you had zero motivation.
Mindegyik megvan. Eddig # ilyen napod volt. Csak így tovább.|You did every one. That's $1 of those days so far. Keep going.
Ebben a hónapban egyszer sem írtad, hogy semmi kedved.|Not once this month did you say you had zero motivation.
Ha jön egy ilyen nap, erre gondolj: # sorozat van mögötted csak ezen a héten.|When that day comes, remember: $1 sets behind you this week alone.
nap kedv nélkül, és mind megvan|days without motivation, all done
* semmi kedved nem volt, és mégis megcsináltad.|$1 you had zero motivation, and you did it anyway.
Nyomtál # egyben. Ennyit még soha.|You did $1 in one go. Never that many before.
* már *-kor kész voltál.|$1 you were done by $2.
Ezen a héten # ismétlés ment le, # sorozatban.|This week: $1 reps in $2 sets.
Fekvőtámasz|Push-ups
fekvőtámasz|push-ups
Fekvőtámasz 💪|Push-ups 💪
Felülés|Sit-ups
felülés|sit-ups
Guggolás|Squats
guggolás|squats
Kitörés|Lunges
kitörés|lunges
Csípőemelés|Hip raises
csípőemelés|hip raises
Térdelő fekvőtámasz|Knee push-ups
Tolódzkodás|Dips
tolódzkodás|dips
Hegymászó|Mountain climbers
hegymászó|mountain climbers
Lábemelés|Leg raises
lábemelés|leg raises
Hasprés|Crunches
hasprés|crunches
1 pont|1 pt
# pont|$1 pts
Egy ismétlés ennyit ér:|One rep is worth:
térdelő fekvőtámasz|knee push-ups
Korall|Coral
Narancs|Orange
Borostyán|Amber
Nap|Sun
Citrom|Lemon
Lime|Lime
Smaragd|Emerald
Menta|Mint
Türkiz|Turquoise
Lagúna|Lagoon
Égbolt|Sky
Kobalt|Cobalt
Indigó|Indigo
Ibolya|Violet
Orchidea|Orchid
Fukszia|Fuchsia
Pink|Pink
Málna|Raspberry
Barack|Peach
Rózsa|Rose
Levendula|Lavender
Jég|Ice
Pisztácia|Pistachio
Hó|Snow
Hajnali negyed|Dawn quarter
Egyik nap reggel 8 előtt legyen meg az adagod negyede, most # darab.|One day, do a quarter of your number before 8 am: $1 reps right now.
Csendpróba|Silence trial
Egy napi adag zene és számláló nélkül. Az app elsötétül, a végén írod be.|A full day's number with no music and no counter. The screen goes dark, you log it at the end.
Csinálj meg egyben # darabot.|Do $1 reps in one go.
Egy óra|One hour
Az adagod fele, # darab, legyen meg hatvan percen belül.|Do half your number, $1 reps, within sixty minutes.
Naplemente előtt|Before sunset
Egyik nap végezz 16 óra előtt.|Finish before 4 pm one day.
Négy felvonás|Four acts
Egyik nap oszd négy külön alkalomra, legalább egy óra szünettel.|One day, split it into four sessions at least an hour apart.
Sorozat reggel 7 előtt|A set before 7 am
Kész délig|Done by noon
Kész 22 óra után|Done after 10 pm
Kedv nélkül is megvolt|Done without motivation
Megböktél valakit|Nudged someone
Három sorozatból kész|Done in three sets
Hét nap egyben|Seven days in a row
Új egyéni rekord|New personal record
Erdei sátor|Forest Tent
Favágókunyhó|Woodcutter's Hut
Tisztás|The Clearing
Őrtorony|Watchtower
Az erdő kapuja|Forest Gate
Befagyott tó|Frozen Lake
Jégtűmező|Icicle Field
Menedékház|Mountain Refuge
A völgy kapuja|Valley Gate
Kőhalom|Stone Cairn
Denevérbarlang|Bat Cave
Függőhíd|Rope Bridge
Falmászótábor|Climbers' Camp
A fal teteje|Top of the Wall
Zúgó|The Rapids
Halászkunyhó|Fisherman's Hut
Pallóhíd|Plank Bridge
Vízfüggöny-barlang|Water Curtain Cave
A forrás kapuja|Gate of the Spring
Széljelzők|Wind Flags
Kilátó|Lookout Tower
Gerinctábor|Ridge Camp
Régi harang|Old Bell
A gerinc kapuja|Ridge Gate
Tengerszem|Mountain Tarn
Pásztorkunyhó|Shepherd's Hut
Esti tűz|Evening Fire
Útjelző|Signpost
Félút kapuja|Halfway Gate
Kőtornyok|Stone Towers
Hűvös üreg|Cool Hollow
Négy út|Four Paths
Sziklatábor|Rock Camp
Kőkapu|Stone Gate
Viharharang|Storm Bell
Viharház|Storm House
Tépett zászlók|Torn Flags
Villámbarlang|Lightning Cave
A vihar vége|End of the Storm
Gerinchíd|Ridge Bridge
Csillagvizsgáló|Observatory
Magasi tűz|High Fire
Szélfigyelő|Wind Watch
A felhők kapuja|Cloud Gate
Elveszett tábla|Lost Sign
Ködharang|Fog Bell
Ködtábor|Fog Camp
Suttogó barlang|Whispering Cave
A köd széle|Edge of the Fog
Jégtornyok|Ice Towers
Jégbarlang|Ice Cave
Jéghíd|Ice Bridge
Utolsó ház|The Last House
A jégfal teteje|Top of the Ice Wall
Magashegyi tábor|High Camp
Csúcszászlók|Summit Flags
Utolsó kőhalom|The Last Cairn
Hajnali tűz|Dawn Fire
Fénylő üreg|Glowing Hollow
Régi tűzhely|Old Fireplace
Elhagyott harang|Abandoned Bell
Titkos tó|Secret Lake
Eltűnt útjelző|Missing Signpost
Kristálymező|Crystal Field
Hiányzik valami a belépéshez.|Something is missing.
Ez a meghívókód nem jó.|That invite code is wrong.
Betelt a csapat.|The team is full.
Ezt a színt közben elvitték. Válassz másikat.|Someone just took that colour. Pick another.
Ilyen név már van.|That name is taken.
* kötélre lépett|$1 joined the rope
Eggyel többen vagytok.|You're one stronger.
Ez a szám nem jó.|That number isn't valid.
Ezt a napot már nem lehet módosítani.|That day can't be changed anymore.
Mindenki megérkezett az állomásra. Nyissátok meg.|Everyone made it to the stop. Open it.
* megcsinálta a mait|$1 finished today's
Neked még # van hátra.|You have $1 to go.
Ez a szín foglalt.|That colour is taken.
Most nincs mit megtervezni.|There's nothing to plan right now.
* visszakapaszkodik|$1 is climbing back
# nap alatt utolér titeket. Bökd meg, ha elakad.|They'll catch up in $1 days. Nudge them if they get stuck.
Ez a lap nincs a kezedben.|That card isn't in your hand.
Ezen a héten már nem húzhatsz újat.|You can't draw again this week.
Üres üzenet.|Empty message.
Őt nem lehet megbökni.|You can't nudge them.
Ma már megbökted.|You already nudged them today.
* megbökött|$1 nudged you
Még #. Akármi van.|$1 to go. No matter what.
Szép volt ma.|Well done today.
Ez a kihívás nem jó.|That challenge isn't valid.
Ki nyom # egyben? Nézd meg, és döntsd el.|Who can do $1 in one go? Take a look and decide.
* állja|$1 is in
* most kihagyja|$1 passes this time
Indul a párbaj, vasárnap estig tart.|The duel is on until Sunday night.
Hívd ki máskor.|Challenge them another time.
Tíz darab, és elindult a mai nap.|Ten reps and today is on its way.
Még # van hátra|$1 to go
# órád van. Kezdd el egy kis sorozattal.|You have $1 hours. Start with a small set.
Meredek az út: még #|It's steep: $1 to go
Három sorozat, egyenként #. Éjfélig megvan.|Three sets of $1. Done by midnight.
Ezt ígérted magadnak|You promised yourself this
Ma # darab pótlás is jár a kötélhez.|$1 extra reps today for the rope.
Új hét, új lap|New week, new card
Húzd ki a heti próbádat.|Draw your weekly trial.
Itt elszakadt|It snapped here
Nyisd meg az appot. Van valami, amit látnod kell.|Open the app. There's something you need to see.
Még visszahúzhatjátok. Bökd meg.|You can still pull them back. Give a nudge.
Még # hiányzik|$1 still missing
Nem értél vissza a kötélhez. Tervezd meg újra.|You didn't make it back to the rope. Plan it again.
* visszaért|$1 is back
Újra együtt a kötélen.|Together on the rope again.
Lépj be újra.|Please log in again.
Működik az értesítés|Notifications work
Innentől szólunk, ha kell. Akármi van.|We'll let you know when it matters. No matter what.
* új belépőkódot kért neked|$1 requested a new login code for you
Ha nem te kérted tőle, szólj neki.|If you didn't ask for it, tell them.
volt a legnagyobb sorozat, * nyomta|was the biggest set, by $1
# ismétlés szünet nélkül|$1 reps without a break
napon nem volt kedvünk, mégis megvolt|days we didn't feel like it and did it anyway
sorozat jutott egy emberre naponta|sets a day per person
ismétlés szünet nélkül, új rekord|reps without a break, new record
Hibás válasz.|That answer isn't valid.
Hibás időpont.|That time isn't valid.
Ez most nem megy.|That's not possible right now.
Nincs ilyen kihívás.|That challenge doesn't exist.
Ismeretlen művelet.|Unknown action.
Hibás feliratkozás.|Notification sign-up failed.
Ismeretlen értesítési szolgáltató.|Unknown notification service.
# nap múlva|in $1 days
59 egy évben, tizenhárom stílusban|59 a year, in thirteen styles
Stílusok|Styles
Az egész év|The whole year
A csapat heti darabszáma és a közös magasság, híres épülethez vagy hegyhez mérve.|The team's weekly reps and shared height, next to a famous building or mountain.
Közös, évente #|Shared, $1 a year
Személyes, évente #|Personal, $1 a year
Mindenki kap egy díjat abból, amiben a héten ő volt az első.|Everyone gets an award for what they led that week.
Négy kép: a legkorábbi kezdés, a legnagyobb sorozat, a legkésőbbi befejezés és a hét zárása.|Four pictures: earliest start, biggest set, latest finish and the end of the week.
Ki melyik nap végzett. Villám, ahol valakinek semmi kedve nem volt.|Who finished on which day. A bolt where someone had zero motivation.
Hónapzáró: közös darabszám, tagonként bontva.|End of the month: shared reps, split by member.
Levél a heted legjobb pillanatairól.|A letter about the best moments of your week.
Az első heted és a mostani egymás mellett.|Your first week next to this one.
Azok a napjaid, amikor semmi kedved nem volt, mégis megvolt.|The days you had zero motivation and did it anyway.
A 24 óra köre: melyik órában ki nyomta.|The 24-hour circle: who was at it in which hour.
Naponta ki végzett először.|Who finished first each day.
A legjobb mondataitok a chatből.|Your best lines from the chat.
Ki mennyit csinált a kötelezőn felül.|How much each of you did beyond the target.
A napi adagod emelkedése, rajta a nehéz napok.|How your daily number grew, with the hard days marked.
közös|shared
személyes|personal
A mai sorozatok helyére|In place of today's sets
Legfelül, mindig|At the top, always
Ha negyedórája nem írtál be semmit|If you haven't logged anything for 15 minutes
Lejjebb, minden második nap|Further down, every other day
Lejjebb, mindig|Further down, always
Kitartás|Persistence
# nap megvolt a hétből|$1 days done this week
Munkabírás|Work rate
# ismétlés egy hét alatt|$1 reps in one week
Csendes erő|Quiet strength
# sorozat, szó nélkül|$1 sets, no fuss
Letöltés|Download
Tedd ki a telefonodra. Fél perc az egész.|Put it on your phone. It takes half a minute.
Három koppintás|Three taps
Így kerül ki a telefonodra|This puts it on your phone
A webcím mellett, bal oldalt.|Next to the web address, on the left.
A webcím mellett, jobb oldalt. Utána: Megosztás.|Next to the web address, on the right. Then: Share.
A böngésző menüjében van.|It's in the browser menu.
Középen, a képernyő alján.|In the middle, at the bottom of the screen.
Görgess le a listában. Ha nem látod, koppints a Továbbiak gombra.|Scroll down the list. If you don't see it, tap More.
Hozzáadás|Add
Kész. Nyisd meg az új ikonról.|Done. Open it from the new icon.
Meghívókód, ha kérné:|Invite code, if it asks:
Fordítás|Translate
Fordítom…|Translating…
Nincs kapcsolat. Próbáld újra.|No connection. Try again.
Most nem sikerült lefordítani. Próbáld később.|Couldn't translate it now. Try later.
# üzenettel hajtotta a többieket|drove the others on with $1 messages
Éjszakai műszak|Night shift
# sorozat este tíz után|$1 sets after 10 pm
Kávé helyett|Instead of coffee
# sorozat reggel kilenc előtt|$1 sets before 9 am
Ebédszünet|Lunch break
# sorozat ebédidőben|$1 sets at lunchtime
Hétvégén sincs szünet|No days off
# ismétlés szombaton és vasárnap|$1 reps on Saturday and Sunday
Hétfőgyilkos|Monday slayer
hétfőn *-kor már kész volt|done by $1 on Monday
Péntek esti hős|Friday night hero
# sorozat péntek este|$1 sets on Friday night
Svájci bicska|Swiss army knife
# féle gyakorlat egy hét alatt|$1 different exercises in a week
Kerek perec|Round numbers
egész héten csak kerek számok, mindig felfelé kerekítve|only round numbers all week, always rounded up
Patikamérleg|To the gram
# napon pontosan annyi, amennyi kellett|exactly the target, on $1 days
Nincs pihenő|No rest
két sorozat között # perc|$1 min between two sets
Visszajött érte|Came back for it
# óra szünet után is folytatta|carried on after a $1-hour break
Egész napos műszak|All-day shift
# óra telt el az első és az utolsó között|$1 hours between the first set and the last
Rekorder|Record breaker
a régi rekordja # volt, most #|the old record was $1, now it's $2
Könnyű kézzel|Light touch
# napon simán ment fejben|easy on the mind on $1 days
Bökdöső|The nudger
# bökés a többieknek|$1 nudges to the others

Másolópapír|Copy paste
# sorozat, mind # ismétlés|$1 sets of exactly $2 reps
Regényíró|Novelist
# karakter egyetlen üzenetben|$1 characters in one message
Előfutár|Front runner
# napon ő végzett először a csapatból|first of the team to finish on $1 days
Ő tette teljessé|Made it complete
# napon ő volt az utolsó láncszem, és nem engedte el|the last link on $1 days, and never let go
Most te jössz|Now it's your turn
Az iPhone-on ezt egy gomb nem teheti meg helyetted. Három koppintás:|On iPhone, a button can't do this for you. Three taps:
Három koppintás, és kint van:|Three taps and it's there:
Töltődik…|Downloading…
Pár másodperc, és ott az ikon a telefonodon.|A few seconds and the icon is on your phone.
Holnap indul. Fuss át rajta még egyszer.|It starts tomorrow. Run through it once more.
Ma indul. Fuss át rajta még egyszer.|It starts today. Run through it once more.
Holnap kezdünk|We start tomorrow
Megy a visszaszámlálás|The countdown is on
Nézd meg, mennyi van még éjfélig. A bevezetőt is újra megnézheted.|See how long until midnight. You can watch the intro again too.
Holnap kezdünk.|We start tomorrow.
Megvan a névsor. Mindenki számít rád.|The line-up is set. Everyone is counting on you.
Egy kötélen vagytok. Nézd meg, kivel.|You're on one rope. See who with.
Éjfélkor indul. Már csak pár óra.|It starts at midnight. Just a few hours left.
Utolsó este a táborban. Gyere a tűzhöz.|Last night at camp. Come to the fire.
50 vár. Ezt te ígérted magadnak.|50 to do. You promised this to yourself.
50 vár. Légy az az egy a százból.|50 to do. Be the one in a hundred.
50 vár. Írd alá, és kezdd el.|50 to do. Sign it and start.
50 vár. Az első lépés a legkisebb.|50 to do. The first step is the smallest.
Szép volt, csapat|Well done, team
Szép volt, csapat.|Well done, team.
Közösen megtettétek az első lépést.|You took the first step together.
Bezárult az első kör. Mindenki megvan.|The first circle is closed. Everyone made it.
Egy nap megvan a 365-ből.|One day down out of 365.
Mindenki befutott. Nézd meg, ki mikor.|Everyone's in. See who finished when.
Mindenki számít rád. És te is rájuk.|Everyone is counting on you. And you on them.
Holnap az első ötven vár.|The first fifty are waiting tomorrow.
Készen állok|I'm ready
* vagytok egy kötélen. Ha te tartod, a többiek is tartják.|$1 of you on one rope. If you hold on, so do the others.
A kötél készen áll. Holnap te is.|The rope is ready. Tomorrow, so are you.
Tartom|I'm holding on
Még ennyi van éjfélig|Time left until midnight
Éjfél után már nincs „majd holnap”. Csak ma van, és ötven ismétlés.|After midnight there's no “tomorrow”. Just today, and fifty reps.
Várom|I'm in
Utolsó este a táborban.|Last night at camp.
Holnap kezdünk. Ötven vár rád. Aludj jól.|We start tomorrow. Fifty are waiting for you. Sleep well.
Holnap kezdünk. Ötven vár rád, és még # ember. Aludj jól.|We start tomorrow. Fifty reps are waiting for you, and $1 more people. Sleep well.
Holnap találkozunk|See you tomorrow
Ezt nem a csapatnak ígérted.|You didn't promise this to the team.
Nem is az appnak.|Or to the app.
Magadnak.|To yourself.
Amit magadnak ígérsz, azt megcsinálod. Akármi van. Ezen múlik minden más is.|What you promise yourself, you do. No matter what. Everything else depends on it.
Kezdem|Let's start
Ma sokan fogadnak meg valamit.|Today many people make a promise.
Kevesen viszik végig.|Few see it through.
Légy az az egy a százból.|Be the one in a hundred.
Nem attól leszel az, hogy erősebb vagy. Attól, hogy amit megígértél magadnak, azt megcsinálod. Akármi van.|Not because you're stronger. Because what you promised yourself, you do. No matter what.
Az leszek|I will be
2027. január 1.|January 1, 2027
Én, *, megígérem magamnak, hogy idén minden nap megcsinálom.|I, $1, promise myself that I'll do it every single day this year.
Fáradtan is. Rossz napon is. Kedv nélkül is. Nem azért, mert valaki számon kéri, hanem mert ezt mondtam.|Tired. On bad days. Without motivation. Not because someone is checking, but because I said so.
Aláírom|I sign
Egy nap alatt semmi nem látszik.|In one day, nothing shows.
„Majd holnap”|“Maybe tomorrow”
365 nap alatt minden.|In 365 days, everything.
Ma csak az első lépcső a dolgod. Te megígérted, úgyhogy meg is csinálod. Akármi van.|Today your only job is the first step. You promised, so you'll do it. No matter what.
Az első lépcső|The first step
Közösen megtettük az első lépést.|We took the first step together.
Az első lépés megvan.|The first step is done.
Együtt # ismétlés.|$1 reps together.
Volt, akinek könnyen ment, volt, akinek nem. De senki nem hiányzik a képről.|Some had it easy, some didn't. But nobody is missing from the picture.
Holnap jön a következő.|The next one comes tomorrow.
Holnap folytatjuk|We go on tomorrow
Megcsináltad.|You did it.
Mindketten megcsináltátok.|Both of you did it.
Mindhárman megcsináltátok.|All three of you did it.
Mind a négyen megcsináltátok.|All four of you did it.
Mind az öten megcsináltátok.|All five of you did it.
Mind a hatan megcsináltátok.|All six of you did it.
Mind a heten megcsináltátok.|All seven of you did it.
Mind a nyolcan megcsináltátok.|All eight of you did it.
Mind a kilencen megcsináltátok.|All nine of you did it.
Mind a tízen megcsináltátok.|All ten of you did it.
Mind a tizenegyen megcsináltátok.|All eleven of you did it.
Mind a tizenketten megcsináltátok.|All twelve of you did it.
Az első lépés közös volt. A többi is az lesz.|We took the first step together. The rest will be the same.
Egyszerre csak ennyi a dolgunk: egy nap. Ezt ma közösen megcsináltuk.|That's all we ever have to do: one day. Today we did it together.
Holnap 51.|51 tomorrow.
Holnap 51|51 tomorrow
Mindenki befutott.|Everyone's in.
Volt, aki korán, volt, aki későn. De az első lépést mind megtettük.|Some early, some late. But we all took the first step.
éjfélig|by midnight
kilencen|nine of you
tízen|ten of you
tizenegyen|eleven of you
tizenketten|twelve of you
Kilencen|Nine
Tízen|Ten
Tizenegyen|Eleven
Tizenketten|Twelve
Ő az első ma. Neked még # van hátra.|First one today. You have $1 left.
Már csak te hiányzol|Only you are missing
Mindenki más megvan. Neked még # van hátra.|Everyone else is done. You have $1 left.
Ennyivel mentetek túl a célon.|That's how far past the target you went.
* a legnagyobbat * nyomta: +#. Ez már nem kötelesség, ez akarat.|$1 did the biggest one $2: +$3. That's not duty anymore, that's will.
Ebből # ráadás volt. Azt magadtól tetted hozzá.|$1 of those were extra. You added them on your own.
Hét nap, hét pipa. Egy sem maradt el.|Seven days, seven ticks. Not one missed.
Erre a rácsra gondoljatok, amikor egyszer semmi kedvetek nem lesz.|Think of this grid on a day when you have zero motivation.
volt a legkorábbi kezdés, *|was the earliest start, by $1
# sorozatból|from $1 sets
Ismétlés egy hét alatt|Reps in one week
Repülők útja|Flight path
Ejtőernyős világrekord|Skydiving world record
Világűr határa|Edge of space
Már magasabb, mint a repülők útja.|Already higher than where planes fly.
Már magasabb, mint az ejtőernyős világrekord.|Already higher than the skydiving world record.
Már magasabb, mint a világűr határa.|Already higher than the edge of space.
Ezt csak te látod|Only you can see this
Az első lépés közös volt.|We took the first step together.
A többi is az lesz.|The rest will be the same.
Volt, akinek könnyen ment, volt, akinek nem.|Some had it easy, some didn't.
De senki nem hiányzik a képről.|But nobody is missing from the picture.
Volt, aki korán, volt, aki későn.|Some early, some late.
De az első lépést mind megtettük.|But we all took the first step.
Egyszerre csak ennyi a dolgunk: egy nap.|That's all we ever have to do: one day.
Ezt ma közösen megcsináltuk.|Today we did it together.
Ketten|Two
Hárman|Three
Négyen|Four
Öten|Five
Hatan|Six
Heten|Seven
Nyolcan|Eight
Iránytű|Compass
Régi kulcs|Old key
Kristály|Crystal
Viharlámpás|Storm lantern
Csigakövület|Fossil shell
Sastoll|Eagle feather
Rézharang|Copper bell
Farkasnyom|Wolf print
Karabiner|Carabiner
Homokóra|Hourglass
Hópehely|Snowflake
Jégcsákány|Ice axe
Távcső|Spyglass
Patkó|Horseshoe
Amulett|Amulet
Csillagkő|Star stone
Térképdarab|Piece of a map
Kulacs|Canteen
Pajzs|Shield
Holdkő|Moonstone
Aranyrög|Gold nugget
Gyűrű|Ring
Korona|Crown
Csúcszászló|Summit flag
Csinálj ma legalább hat sorozatot.|Do at least six sets today.
Az utolsó sorozatod legyen a mai legnagyobb.|Make your last set the biggest one today.
Írj egy mondatot a csapatnak a mai napodról.|Write the team one sentence about your day.
Végezz legfeljebb négy sorozatból.|Finish in four sets at most.
Csinálj legalább két különböző gyakorlatot.|Do at least two different exercises.
Végezz 18 óra előtt.|Finish before 6 pm.
Csinálj három sorozatot egy órán belül.|Do three sets within one hour.
Pontosan annyit csinálj, amennyi kell. Se többet, se kevesebbet.|Do exactly the target. No more, no less.
Pontosan annyit csinálj, amennyi kell.|Do exactly the target.
Se többet, se kevesebbet.|No more, no less.
Minden sorozatod legyen legalább tíz.|Make every set at least ten.
Legyen egy sorozatod reggel 7 előtt vagy este 9 után.|Do a set before 7 am or after 9 pm.
Megcsináltad.|You did it.
Valami van a ködben|Something in the fog
Rejtett próba vár a hegyen. Éjfélig a tiéd lehet.|A hidden challenge is waiting on the mountain. It can be yours until midnight.
Rejtett próba vár a hegyen. Éjfélig a tiéd lehet, ami ott van.|A hidden challenge is waiting on the mountain. What's there can be yours until midnight.
Aznap derül ki, mit kér tőled. Éjfélig lesz rá időd, és ha megcsinálod, egy lelet a tiéd.|You'll find out that day. You'll have until midnight, and if you do it, you keep a find.
A tiéd, *|Yours, $1
Rejtett próba|Hidden challenge
*. Éjfélig lehet a tiéd.|$1. Yours until midnight.
Mit kell tennem?|What do I have to do?
Ez most elment|This one got away
Ezt kérte: *|It asked: $1
Csak a tiéd|Only yours
Megtaláltad|You found it
lelet a tiéd|finds are yours
van még hátra, éjfélig|left, until midnight
és egy lelet, # / 24|and a find, $1 / 24
+50 pont|+50 points
pont|points
Megcsinálom|I'll do it
Leletek|Finds
Havonta kétszer rejtett próba vár a hegyen. Aznap éjfélig teljesítheted, és egy lelet meg 50 pont jár érte.|Twice a month a hidden challenge waits on the mountain. You have until midnight, and it earns you a find and 50 points.
Még nincs meg|Not found yet
Első lelet|First find
Tizenkét lelet|Twelve finds
Minden lelet|All finds
Csak neked szól. Menj fel érte a hegyre.|It's just for you. Go up the mountain for it.
Mindannyian megérkeztetek. Menj fel érte a hegyre.|You all made it. Go up the mountain for it.
Menj fel érte a hegyre.|Go up the mountain for it.
Felveszem a levelet|Pick up the letter
Ha minden ismétlés tíz centi lenne, január 1. óta # métert másztatok volna. Már magasabb, mint a repülők útja. Ez * Everest egymáson.|If every rep were ten centimetres, you'd have climbed $1 metres since January 1. Higher than planes fly, or $2 Everests stacked.
Ha minden ismétlés tíz centi lenne, január 1. óta # métert másztatok volna. Már magasabb, mint az ejtőernyős világrekord. Ez * Everest egymáson.|If every rep were ten centimetres, you'd have climbed $1 metres since January 1. Higher than the skydiving record, or $2 Everests stacked.
Ha minden ismétlés tíz centi lenne, január 1. óta # métert másztatok volna. Már magasabb, mint a világűr határa. Ez * Everest egymáson.|If every rep were ten centimetres, you'd have climbed $1 metres since January 1. Past the edge of space, or $2 Everests stacked.
Hét nap.|Seven days.
No matter|No matter
`;
const HO = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'], MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], mo = (h) => MO[HO.indexOf(h.toLowerCase())];
const EX = new Map(), PT = []; for (const l of T.split('\n')) { const i = l.indexOf('|'); if (i < 1) continue; const h = l.slice(0, i), e = l.slice(i + 1); if (!/[*#]/.test(h)) EX.set(h, e); else PT.push([new RegExp('^' + h.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '(.+?)').replace(/#/g, '(\\d[\\d\\u00a0 ]*)(?:-[a-záéíóöőúüű]+)?') + '$'), e, h.replace(/[*#]/g, '').length]); } PT.sort((a, b) => b[2] - a[2]);
const HR = HO.join('|'), memo = new Map(); export const NYERS = '\u2063', hiany = new Set();
const tidy = (s) => s.replace(new RegExp(`(${HR}) (\\d+)-(?:jén|án|én)`, 'gi'), (_, m, d) => `On ${mo(m)} ${d}`).replace(new RegExp(`(${HR}) (\\d+)\\.`, 'gi'), (_, m, d) => `${mo(m)} ${d}`).replace(new RegExp(`^(${HR})$`, 'i'), (m) => mo(m)).replace(/ és /g, ' and ');
/** Egy szöveg angolul. A NYERS jellel kezdődő (felhasználó írta) változatlan marad. */
export function en(s) {
  const t = s.trim(); if (!t || t[0] === NYERS || !/\p{L}/u.test(t)) return s; let r = memo.get(t);
  if (r === undefined) {
    r = EX.get(t); if (r === undefined) for (const [re, e] of PT) { const m = re.exec(t); if (m) { r = e.replace(/\$(\d)/g, (_, i) => en(m[i])); break; } }
    if (r === undefined) { const p = t.split(/(?<=[.!?…:]) (?=\p{Lu}|\d)/u); if (p.length > 1) { const q = p.map(en); if (q.some((x, i) => x !== p[i])) r = q.join(' '); } }
    if (r === undefined && t.includes(', ')) { const p = t.split(', '), q = p.map((x) => tidy(EX.get(x) ?? en(x))); if (q.every((x, i) => x !== p[i])) r = q.join(', ').replace(/\.,/g, ','); }
    if (r === undefined) { r = tidy(t); if ((r === t && /\p{L}{3}/u.test(t)) || /[áéíóöőúüű]/i.test(r) || /(^|[ ,.])\p{Ll}{2,}/u.test(r.replace(/ and /g, ' '))) hiany.add(t); } else { r = tidy(r); if (/[íóöőúüű]|[a-z][áé]|[áé][a-z]{2}/i.test(r.replace(/Kékes/g, ''))) hiany.add(t + '  ->  ' + r); } if (memo.size > 5000) memo.clear(); memo.set(t, r);
  }
  return s.replace(t, () => r);
}
const ki = (s) => s.replace(/&#(\d+);/g, (_, c) => String.fromCharCode(c)), be = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
/** Kész HTML szövegei angolul: a címkék közti szöveg, a leírások és a mezők feliratai. */
export const enHtml = (h) => h.replace(/>([^<>]+)</g, (_, t) => '>' + (/\p{L}/u.test(t) ? be(en(ki(t))) : t) + '<').replace(/(aria-label|placeholder)="([^"]+)"/g, (_, a, t) => `${a}="${be(en(ki(t)))}"`);
