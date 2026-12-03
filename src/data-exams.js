/* CET-4 / CET-6 真题风格题库
 * 说明：以下为按四六级命题风格原创编写的练习材料（含逐题解析），
 *       不含官方历年真题原文，可放心公开分发。
 *       如需接入你已获授权的真题内容，用「设置 → 导入题库」按同一结构导入即可。
 *
 * 结构：
 *  type: reading | cloze | matching | translation | writing
 *  weight: 每题在 710 分制中所占百分比
 */
window.CET_EXAMS = [
{
  id: "c4-read-01",
  level: 4,
  type: "reading",
  tag: "仔细阅读 · Section C",
  title: "The Quiet Return of the Urban Bee",
  weight: 2,
  minutes: 9,
  passage: `For most of human history, bees have belonged to the countryside. Yet over the past two decades, beehives have quietly appeared on the rooftops of offices, hotels and universities in cities across Europe and North America. What began as a fashionable hobby among a handful of environmentalists has grown into a movement that some city governments now actively encourage.

The appeal is not difficult to understand. Urban bees often produce more honey per hive than their rural cousins, because cities offer a longer flowering season and a wider variety of plants. Parks, window boxes, railway embankments and roadside trees together create a surprisingly rich patchwork of food sources. In contrast, modern farmland frequently consists of a single crop stretching to the horizon, offering abundant food for a few weeks and almost nothing for the rest of the year.

However, not everyone is pleased. Ecologists point out that honeybees are, in effect, domesticated livestock, and that placing too many hives in a small area may crowd out wild pollinators such as bumblebees and solitary bees, which are far more threatened. A rooftop hive is a charming image, they argue, but it does nothing to solve the deeper problem: the loss of meadows, hedgerows and pesticide-free land on which all pollinators depend.

City planners have responded with a compromise. In several cities, would-be beekeepers must now register their hives, complete a short training course and agree to plant additional flowers. The aim, officials say, is not to discourage enthusiasm but to channel it. A resident who keeps bees is far more likely to notice disappearing butterflies, to object to the spraying of parks, and to vote for greener policies.

Perhaps that is the real value of urban beekeeping. The honey is a bonus; the attention is the point.`,
  questions: [
    { id: "q1", stem: "46. What do we learn about urban beekeeping from the first paragraph?", options: [
      "A) It has become a government-run industry.",
      "B) It developed from a small hobby into a wider movement.",
      "C) It was first practised by university researchers.",
      "D) It has replaced traditional farming in Europe."
    ], answer: 1, explain: "第一段末句 'What began as a fashionable hobby among a handful of environmentalists has grown into a movement' 直接对应 B。A 错在 'government-run'（政府只是鼓励）；C、D 原文无据。" },
    { id: "q2", stem: "47. Why do urban bees often produce more honey than rural bees?", options: [
      "A) They are better looked after by their owners.",
      "B) They face fewer natural enemies in cities.",
      "C) They enjoy a longer flowering season and more varied plants.",
      "D) They are a more productive species of bee."
    ], answer: 2, explain: "第二段指出城市 'offer a longer flowering season and a wider variety of plants'，即 C。B、D 属于原文未提及的推断；A 与产量无因果论述。" },
    { id: "q3", stem: "48. What concern do ecologists raise about rooftop hives?", options: [
      "A) They may harm the survival of wild pollinators.",
      "B) They produce honey of poor quality.",
      "C) They make buildings structurally unsafe.",
      "D) They distract residents from deeper issues of housing."
    ], answer: 0, explain: "第三段：过多蜂箱可能 'crowd out wild pollinators such as bumblebees and solitary bees'，即 A。B、C 原文未提；D 偷换概念（原文谈的是生态问题，非住房问题）。" },
    { id: "q4", stem: "49. How have city planners dealt with the disagreement?", options: [
      "A) By banning hives in crowded districts.",
      "B) By requiring registration, training and extra planting.",
      "C) By paying subsidies to wild-bee researchers.",
      "D) By transferring all hives to the countryside."
    ], answer: 1, explain: "第四段 'a compromise... must now register their hives, complete a short training course and agree to plant additional flowers'，对应 B。A、D 与 'not to discourage enthusiasm' 矛盾。" },
    { id: "q5", stem: "50. What does the author suggest is the real value of urban beekeeping?", options: [
      "A) The income it brings to city hotels.",
      "B) The honey it supplies to local markets.",
      "C) The public awareness of the environment it creates.",
      "D) The scientific data it provides to ecologists."
    ], answer: 2, explain: "末段 'The honey is a bonus; the attention is the point' 与前文 'more likely to notice disappearing butterflies... vote for greener policies' 共同指向 C。" }
  ]
},
{
  id: "c4-read-02",
  level: 4,
  type: "reading",
  tag: "仔细阅读 · Section C",
  title: "Notebooks, Screens and the Struggle to Remember",
  weight: 2,
  minutes: 9,
  passage: `Ask a room full of university students how they take notes in lectures, and most will reach for a laptop. Typing is faster, the result is searchable, and the file can be shared with classmates in seconds. Yet a growing body of research suggests that this convenience comes at a cost.

In one well-known study, students watched a short talk and then took notes either by hand or on a computer. When tested soon afterwards, the typists had recorded far more words, but they answered conceptual questions less well than those who wrote by hand. The explanation offered was simple: because typing is so quick, typists tend to copy the speaker almost word for word, without pausing to decide what matters. Handwriting is slow, and slowness forces selection. To write down only the key point, you must first understand it.

Critics warn against reading too much into a single experiment. Later studies produced mixed results, and some found no significant difference at all. What does seem consistent, however, is that the danger lies less in the device itself than in how it is used. A laptop becomes a problem when it invites a student to transcribe passively, or to check messages during a difficult explanation.

The practical advice for students is therefore less about abandoning technology than about changing habits. Close unnecessary tabs. Review and rewrite your notes within a day, since the act of reorganising them forces the same kind of thinking that handwriting produces naturally. Test yourself instead of rereading: rereading feels productive but leaves knowledge fragile, while attempting to recall it, even unsuccessfully, strengthens memory.

None of this is comfortable. Learning that sticks usually involves a certain amount of effortful struggle, and the tools that make studying feel easy are not always the ones that make it work.`,
  questions: [
    { id: "q1", stem: "46. Why do most university students prefer taking notes on laptops?", options: [
      "A) Laptops are cheaper than notebooks.",
      "B) Typing is fast and the notes are easy to search and share.",
      "C) Teachers require them to use digital devices.",
      "D) Handwritten notes cannot be read later."
    ], answer: 1, explain: "第一段列举 'Typing is faster, the result is searchable, and the file can be shared'，即 B。A、C、D 原文未提。" },
    { id: "q2", stem: "47. What did the well-known study find about students who typed their notes?", options: [
      "A) They wrote down more but understood less of the key ideas.",
      "B) They remembered the talk better in every respect.",
      "C) They copied less from the speaker than handwriters.",
      "D) They answered factual questions far more poorly."
    ], answer: 0, explain: "第二段：打字者 'recorded far more words, but they answered conceptual questions less well'，即 A。C 与原文相反；D 错在把'概念题'换成'事实题'。" },
    { id: "q3", stem: "48. According to the passage, why is handwriting said to help understanding?", options: [
      "A) It produces tidier notes for revision.",
      "B) It is a more enjoyable activity than typing.",
      "C) Its slowness forces students to select what matters.",
      "D) It prevents students from taking too many notes."
    ], answer: 2, explain: "第二段 'Handwriting is slow, and slowness forces selection'，即 C。D 偷换概念（手写笔记并不一定更少）。" },
    { id: "q4", stem: "49. What do critics of the study argue?", options: [
      "A) Laptops should be banned from lecture halls.",
      "B) One experiment is not enough to draw firm conclusions.",
      "C) Students should return to handwritten notes.",
      "D) Later studies proved the original results correct."
    ], answer: 1, explain: "第三段 'Critics warn against reading too much into a single experiment'，即 B。D 与 'mixed results' 矛盾；A、C 并非批评者的观点。" },
    { id: "q5", stem: "50. Which of the following is recommended in the last two paragraphs?", options: [
      "A) Rereading notes repeatedly before an exam.",
      "B) Giving up laptops altogether.",
      "C) Trying to recall information rather than simply rereading it.",
      "D) Sharing notes with classmates immediately after a lecture."
    ], answer: 2, explain: "第四段 'Test yourself instead of rereading... attempting to recall it... strengthens memory'，即 C。A 被原文明确否定；B 与 'less about abandoning technology' 矛盾。" }
  ]
},
{
  id: "c4-cloze-01",
  level: 4,
  type: "cloze",
  tag: "选词填空 · Section A",
  title: "The Rise of the Repair Café",
  weight: 0.5,
  minutes: 8,
  bank: [
    ["A","abandon"],["B","alternative"],["C","available"],["D","decline"],
    ["E","deliberately"],["F","fix"],["G","furniture"],["H","gather"],
    ["I","hesitate"],["J","knowledge"],["K","permanent"],["L","repair"],
    ["M","sensitive"],["N","skill"],["O","volunteer"]
  ],
  passage: `In a community centre on the edge of the city, a dozen tables are set up every second Saturday morning. Retired electricians, university students and amateur enthusiasts sit side by side, waiting for neighbours to arrive with broken toasters, torn coats and wobbly chairs. This is a repair café, a meeting place where people bring damaged household items and, with a little help, learn to _1_ them themselves.

The idea began in Amsterdam in 2009 and has since spread to thousands of locations worldwide. Its founders acted _2_ : they were responding to the plain observation that modern consumers throw away enormous quantities of goods that could easily be saved. When a product fails, most of us lack the tools, the _3_ or the confidence to open it up. Buying a replacement feels quicker, and so the broken item joins the rubbish.

Repair cafés offer an _4_ . Volunteers give advice rather than simply doing the work, because the real goal is to pass on _5_ , not just to rescue one object. A visitor who leaves with a working lamp has also gained a small piece of practical competence, and is more likely to _6_ the next problem instead of avoiding it.

Not everyone is convinced. Some economists point out that cheap, well-made replacements are already widely _7_ , and that spending a Saturday morning with a soldering iron is an inefficient use of time. Others worry that the movement romanticises poverty, treating as a hobby what many families are forced to do by necessity.

The organisers do not _8_ to argue about economics. For them the value lies elsewhere: in the conversations across a table, in the refusal to accept that everything broken is _9_ , and in the quiet pleasure of holding something that works again because you helped to make it so. By noon a small crowd has begun to _10_ around the tables, and the room smells of solder and instant coffee.`,
  questions: [
    { id: "1", stem: "1", options: null, answer: 11, explain: "learn to ___ them themselves，空处需动词原形，宾语是 broken items。L) repair『修理』与全文主题 repair café 呼应，为最佳答案。F) fix 语义相近，但已在第 6 空使用，且 repair 更贴合『把损坏的东西修好』的语境。" },
    { id: "2", stem: "2", options: null, answer: 4, explain: "Its founders acted ___ : they were responding to the plain observation...，需副词修饰 acted。E) deliberately『有意地、刻意地』表示创办者是有意识地针对这一现象采取行动，与后文冒号引出的解释一致。" },
    { id: "3", stem: "3", options: null, answer: 13, explain: "lack the tools, the ___ or the confidence，三个并列名词，中间一项需为可缺少的能力。N) skill『技能』与 tools（工具）、confidence（信心）构成合理并列。J) knowledge 留给第 5 空的固定搭配 pass on knowledge。" },
    { id: "4", stem: "4", options: null, answer: 1, explain: "offer an ___，冠词 an 提示需以元音音素开头的单数名词。B) alternative『替代方案』指修理咖啡馆提供了『买新的』之外的另一条路。" },
    { id: "5", stem: "5", options: null, answer: 9, explain: "pass on ___，需不可数名词作宾语。pass on knowledge『传授知识』为固定搭配，与 give advice rather than simply doing the work 相呼应。选 J) knowledge。" },
    { id: "6", stem: "6", options: null, answer: 5, explain: "more likely to ___ the next problem instead of avoiding it，需动词原形，与 problem 搭配且与 avoiding 形成反义对照。F) fix『解决、修理』最合适。L) repair 已用于第 1 空。" },
    { id: "7", stem: "7", options: null, answer: 2, explain: "are already widely ___，系动词后需形容词作表语。C) available『可获得的』表示便宜的替代品随处可买，构成对修理运动的质疑。" },
    { id: "8", stem: "8", options: null, answer: 8, explain: "do not ___ to argue about economics，需动词原形接不定式。I) hesitate『迟疑』，hesitate to do sth 为固定搭配。" },
    { id: "9", stem: "9", options: null, answer: 10, explain: "the refusal to accept that everything broken is ___，需形容词作表语，与『坏了就扔』的默认假设相对。K) permanent『永久的』表示拒绝承认坏掉的东西就再也无法使用。" },
    { id: "10", stem: "10", options: null, answer: 7, explain: "a small crowd has begun to ___ around the tables，需动词原形，主语是 crowd。H) gather『聚集』符合语境，与开头的 a dozen tables are set up 首尾呼应。" }
  ]
},
{
  id: "c4-match-01",
  level: 4,
  type: "matching",
  tag: "长篇阅读 · Section B",
  title: "Why Cities Are Planting Food, Not Just Flowers",
  weight: 1,
  minutes: 10,
  note: "以下段落标记为 A–E。请为每个陈述选择对应段落。注意：一个段落可能被选中一次以上。",
  paragraphs: [
    ["A", "When the price of vegetables rose sharply three years ago, a group of residents in a run-down district decided to do something unexpected: they dug up an unused car park and planted potatoes. The harvest was small, but the effect on the neighbourhood was not. People who had lived for years without speaking began exchanging advice about soil and water. Local officials, initially suspicious, eventually supplied tools."],
    ["B", "Urban agriculture now takes many forms. Rooftop greenhouses supply restaurants with salad leaves within hours of picking. School gardens teach children where food comes from. Allotments—small plots rented by the city to individuals—remain popular among older residents who remember growing food as a necessity rather than a leisure activity."],
    ["C", "The environmental argument is often overstated, researchers caution. Growing food in a heated greenhouse in winter can use more energy than transporting it from a warmer region. City soil may also contain lead and other pollutants, which raises safety questions that enthusiastic gardeners sometimes prefer to ignore. Honest assessment, they say, requires measuring full costs rather than celebrating local production as an automatic good."],
    ["D", "What survives such criticism is the social value. Studies of community gardens repeatedly find improvements in reported well-being, stronger ties between neighbours of different ages and backgrounds, and a greater sense of ownership over public space. For city planners working with tight budgets, these are outcomes that few other interventions deliver so cheaply."],
    ["E", "Several cities have responded by writing food production into official plans. New housing developments in one northern city must set aside ground-floor space for growing; another has mapped every vacant public plot and published the list online so that residents can request one. The logic is practical: land is scarce and expensive, so opportunities must be protected before development removes them."]
  ],
  questions: [
    { id: "s1", stem: "36. Some residents started growing food after vegetable prices went up sharply.", options: null, answer: "A", explain: "A 段首句 'When the price of vegetables rose sharply three years ago... they dug up an unused car park and planted potatoes' 完全对应。" },
    { id: "s2", stem: "37. Researchers warn that locally grown food is not necessarily better for the environment.", options: null, answer: "C", explain: "C 段 'The environmental argument is often overstated... growing food in a heated greenhouse in winter can use more energy than transporting it' 对应。" },
    { id: "s3", stem: "38. Community gardens have been shown to improve people's sense of well-being.", options: null, answer: "D", explain: "D 段 'Studies of community gardens repeatedly find improvements in reported well-being' 直接对应。" },
    { id: "s4", stem: "39. One city has listed all empty public land online for residents to apply for.", options: null, answer: "E", explain: "E 段 'another has mapped every vacant public plot and published the list online so that residents can request one' 对应。" },
    { id: "s5", stem: "40. Plots rented to individuals are especially popular with older city residents.", options: null, answer: "B", explain: "B 段 'Allotments—small plots rented by the city to individuals—remain popular among older residents' 对应。" }
  ]
},
{
  id: "c4-trans-01",
  level: 4,
  type: "translation",
  tag: "段落翻译",
  title: "共享单车与城市出行",
  weight: 15,
  minutes: 20,
  prompt: `近年来，共享单车在中国城市中迅速普及。人们只需用手机扫描二维码，就可以骑车前往目的地，到达后把车停在路边供下一位使用者骑行。这种出行方式不仅价格便宜、使用方便，还有助于减少交通拥堵和空气污染。因此，越来越多的上班族选择在短途出行时使用共享单车。`,
  reference: `In recent years, shared bicycles have spread rapidly in Chinese cities. People need only scan a QR code with their mobile phones to ride to their destination, and after arriving they can leave the bike by the roadside for the next user. This mode of travel is not only cheap and convenient but also helps to reduce traffic congestion and air pollution. As a result, an increasing number of commuters choose to use shared bicycles for short journeys.`,
  points: [
    "『近年来』译为 In recent years（注意用现在完成时 spread/have spread）",
    "『迅速普及』译出 spread rapidly / become widely popular",
    "『扫描二维码』译为 scan a QR code",
    "『不仅…还有助于…』使用 not only... but also... 结构",
    "『交通拥堵和空气污染』译为 traffic congestion and air pollution",
    "『越来越多的上班族』译为 an increasing number of commuters / more and more office workers"
  ],
  tip: "翻译评分要点：① 译文准确达意（无重大误译、漏译）② 语法结构与用词恰当 ③ 行文连贯。避免逐字硬译，中文的流水句应先拆分主谓再重组。"
},
{
  id: "c4-write-01",
  level: 4,
  type: "writing",
  tag: "短文写作",
  title: "The Importance of Managing Time in College",
  weight: 15,
  minutes: 30,
  prompt: `Directions: For this part, you are allowed 30 minutes to write a short essay on the importance of managing time in college. You should write at least 120 words but no more than 180 words.`,
  outline: [
    "第一段：提出大学生活中时间管理的问题，并表明观点",
    "第二段：说明时间管理的具体好处（学习效率、减少焦虑、兼顾社团与休息）",
    "第三段：给出可行建议并总结"
  ],
  sample: `College life offers a freedom that few students have experienced before: no one tells you when to study, when to sleep or when to relax. Yet this very freedom is why time management matters so much.

Students who plan their week tend to achieve more with less stress. Setting aside fixed hours for reading means assignments are finished before the deadline rather than the night before it, and the quality of the work improves accordingly. Just as important, a clear schedule protects time for exercise, clubs and sleep, which are easily sacrificed when everything is left to the last minute.

The habit need not be complicated. Writing down three priorities each morning, keeping a simple weekly calendar, and reviewing progress every Sunday are enough for most people. In short, time is the one resource that every college student possesses in equal measure; what separates them is how deliberately they choose to spend it.`,
  words: [120, 180],
  checklist: [
    "字数在 120–180 之间",
    "三段结构完整：提出问题 → 论证好处 → 给出建议并总结",
    "使用了连接词（Yet / Just as important / In short 等）",
    "至少出现 2 个较高级表达（如 accordingly / be left to the last minute / in equal measure）",
    "无明显主谓一致、时态或冠词错误"
  ]
},
{
  id: "c6-read-01",
  level: 6,
  type: "reading",
  tag: "仔细阅读 · Section C",
  title: "Automation and the Persistence of Ordinary Work",
  weight: 2,
  minutes: 9,
  passage: `Predictions that machines will soon eliminate most human labour are not new. Each wave of technology has produced a comparable wave of alarm, and each time the alarm has proved at least partly misplaced: jobs disappeared, but others emerged, and total employment continued to rise. On this record, it is tempting to dismiss current anxieties about automation as another instance of a very old mistake.

That dismissal would be premature. Earlier machines replaced muscle; the newest ones substitute for judgement. When a system can summarise a legal document, draft a report or diagnose a rash from a photograph, the tasks affected are no longer confined to the factory floor. They belong to the professions whose members were taught, quite reasonably, that education protected them from technological displacement.

Still, the scale of the coming change is easily exaggerated. Most occupations are bundles of many different tasks, and automation typically consumes some of those tasks rather than the whole bundle. Where a portion of a job becomes cheap to perform, demand for the remaining portions often grows, because the service as a whole becomes more affordable. Radiologists, on this logic, may not vanish; instead, more scans get read, and the human expert concentrates on the ambiguous cases that software flags but cannot resolve.

The genuine difficulty lies in distribution rather than in aggregate numbers. Even if employment levels hold up, the rewards may flow unevenly to those who own the systems or possess the scarce skills that complement them. Workers whose particular expertise has been automated face a painful transition, however healthy the economy appears in official statistics.

Policy responses remain underdeveloped. Retraining programmes have a poor record when they are short, generic and disconnected from actual employers. What works better, the evidence suggests, is combining classroom instruction with paid work in a real setting, targeted at sectors where vacancies already exist.`,
  questions: [
    { id: "q1", stem: "46. What does the author say about earlier warnings of mass unemployment?", options: [
      "A) They were entirely unfounded and can be ignored today.",
      "B) They were partly wrong because new jobs appeared.",
      "C) They were based on flawed economic statistics.",
      "D) They came mainly from workers on the factory floor."
    ], answer: 1, explain: "第一段 'each time the alarm has proved at least partly misplaced: jobs disappeared, but others emerged'，即 B。A 过于绝对，且与第二段 'That dismissal would be premature' 矛盾。" },
    { id: "q2", stem: "47. How do the newest machines differ from earlier ones?", options: [
      "A) They are far cheaper to operate.",
      "B) They work faster than any human employee.",
      "C) They replace judgement rather than physical effort.",
      "D) They are used mainly in heavy industry."
    ], answer: 2, explain: "第二段 'Earlier machines replaced muscle; the newest ones substitute for judgement'，即 C。B、D 原文未提；A 与题干比较维度不符。" },
    { id: "q3", stem: "48. Why does the author think the scale of change may be exaggerated?", options: [
      "A) Because most jobs consist of many tasks, only some of which get automated.",
      "B) Because governments have banned the most disruptive systems.",
      "C) Because professionals refuse to adopt new software.",
      "D) Because machines still cannot read medical scans."
    ], answer: 0, explain: "第三段 'Most occupations are bundles of many different tasks, and automation typically consumes some of those tasks rather than the whole bundle'，即 A。D 与原文相反（软件已可标记病例）。" },
    { id: "q4", stem: "49. What is described as the genuine difficulty of automation?", options: [
      "A) The fall in total employment numbers.",
      "B) The unequal distribution of its benefits.",
      "C) The shortage of classroom teachers.",
      "D) The unreliability of official statistics."
    ], answer: 1, explain: "第四段首句 'The genuine difficulty lies in distribution rather than in aggregate numbers'，即 B。A 被 'rather than in aggregate numbers' 明确排除。" },
    { id: "q5", stem: "50. According to the last paragraph, which retraining approach works better?", options: [
      "A) Short generic courses offered to everyone.",
      "B) Online self-study without supervision.",
      "C) Instruction combined with paid work in real settings.",
      "D) Programmes designed solely by universities."
    ], answer: 2, explain: "末段 'combining classroom instruction with paid work in a real setting, targeted at sectors where vacancies already exist'，即 C。A 正是原文批评的做法。" }
  ]
},
{
  id: "c6-read-02",
  level: 6,
  type: "reading",
  tag: "仔细阅读 · Section C",
  title: "Sleep, Memory and the Myth of the All-Nighter",
  weight: 2,
  minutes: 9,
  passage: `University culture still harbours a curious admiration for the all-nighter. The student who stays awake until dawn, fuelled by coffee and determination, is treated as proof that effort can substitute for preparation. Neuroscience offers a less flattering picture.

Memory does not settle into place at the moment of learning. After new information is acquired, it remains fragile, easily disrupted by whatever the brain encounters next. Consolidation—the process by which a temporary trace becomes a durable one—occurs substantially during sleep, and different stages appear to serve different functions. Slow-wave sleep is associated with the strengthening of declarative facts, while later, dream-rich stages seem to integrate that material with what is already known, producing the sudden insight students describe as "understanding it in the morning".

Depriving oneself of sleep therefore attacks the very process that revision depends upon. Experiments in which participants learn a task and are then kept awake consistently show poorer recall than in matched groups allowed to sleep, even when the sleep-deprived group is given extra study time and stimulants. The effect is not confined to the night itself: a single poor night impairs attention the following day, which in turn degrades whatever one attempts to learn then.

The implications for exam preparation are awkward but clear. Spreading study across several days and sleeping normally beats compressing it into one night, not marginally but substantially. The feeling of having covered the material is a poor guide to actually retaining it, and rereading notes at three in the morning generates that feeling efficiently while delivering little in return.

None of this suggests that effort is irrelevant. It suggests that effort should be timed. A curriculum that ends classes at midnight and begins examinations at nine is asking students to fail in a particular, predictable and entirely preventable way.`,
  questions: [
    { id: "q1", stem: "46. What does the author imply about the all-nighter in university culture?", options: [
      "A) It is a rational response to heavy workloads.",
      "B) It is admired despite being counterproductive.",
      "C) It has been banned by most universities.",
      "D) It is more common among postgraduate students."
    ], answer: 1, explain: "第一段：校园文化对通宵 'still harbours a curious admiration'，但 'Neuroscience offers a less flattering picture'，即 B。A 与作者立场相反。" },
    { id: "q2", stem: "47. What do we learn about consolidation from the second paragraph?", options: [
      "A) It happens immediately when information is first acquired.",
      "B) It occurs mainly during sleep, with different stages serving different functions.",
      "C) It depends almost entirely on caffeine intake.",
      "D) It is stronger for facts than for insights in all cases."
    ], answer: 1, explain: "第二段 'Consolidation... occurs substantially during sleep, and different stages appear to serve different functions'，即 B。A 与 'does not settle into place at the moment of learning' 矛盾。" },
    { id: "q3", stem: "48. What did the experiments mentioned in paragraph three show?", options: [
      "A) Extra study time fully compensated for lost sleep.",
      "B) Stimulants restored recall to normal levels.",
      "C) Sleep-deprived participants recalled less than those who slept.",
      "D) Attention improved the day after a poor night."
    ], answer: 2, explain: "第三段 'consistently show poorer recall than in matched groups allowed to sleep, even when... given extra study time and stimulants'，即 C。A、B、D 均与原文相反。" },
    { id: "q4", stem: "49. Why does the author say the feeling of having covered the material is unreliable?", options: [
      "A) Because rereading produces familiarity without durable retention.",
      "B) Because students usually exaggerate how much they have studied.",
      "C) Because exam questions never match the notes.",
      "D) Because memory cannot be measured objectively."
    ], answer: 0, explain: "第四段 'rereading notes at three in the morning generates that feeling efficiently while delivering little in return'，即 A。B、C、D 属于原文未涉及的推断。" },
    { id: "q5", stem: "50. What is the author's main recommendation to students?", options: [
      "A) Give up coffee and other stimulants.",
      "B) Study less but sleep far longer.",
      "C) Distribute study over several days and protect sleep.",
      "D) Ask universities to cancel morning examinations."
    ], answer: 2, explain: "第四段 'Spreading study across several days and sleeping normally beats compressing it into one night' 与末段 'effort should be timed'，即 C。D 曲解原文（作者批评的是课程安排，而非要求取消早考）。" }
  ]
},
{
  id: "c6-cloze-01",
  level: 6,
  type: "cloze",
  tag: "选词填空 · Section A",
  title: "The Economics of Attention",
  weight: 0.5,
  minutes: 8,
  bank: [
    ["A","accumulate"],["B","bias"],["C","compete"],["D","consequence"],
    ["E","diminish"],["F","dominant"],["G","empirical"],["H","endure"],
    ["I","explicit"],["J","inevitable"],["K","persuade"],["L","revenue"],
    ["M","scarcity"],["N","subtle"],["O","withdraw"]
  ],
  passage: `Most of us describe the internet as free. We pay nothing for search, for maps, for the ability to post photographs and read what others have posted. Yet something is plainly being exchanged, and the terms of that exchange are rarely made _1_ .

The business model behind much of the modern web is advertising, and advertising requires attention. Since human attention is finite while the supply of content is not, platforms must _2_ fiercely for it. Every design decision—the infinite scroll, the red notification badge, the video that starts playing before you ask it to—can be understood as a bid in that competition.

Under this model, the user is not the customer but the product. A platform's _3_ rises with the length and frequency of visits, so the incentive is always to keep people online a little longer than they intended. The _4_ is measurable: average session times have grown steadily, and surveys consistently report that people spend more time online than they believe is good for them.

Defenders argue that this arrangement is mutually beneficial. Users receive genuinely useful services at no monetary cost, and advertisers reach audiences more precisely than any previous medium allowed. Both claims have _5_ support. The question is not whether value is created but how it is divided, and whether a _6_ preference for engagement crowds out other values that are harder to measure.

There is a further and more _7_ effect. Systems optimised for attention learn, over time, which material provokes the strongest reaction, and they distribute it accordingly. Anger travels faster than nuance. The _8_ that platforms introduce into public discussion was not designed by anyone in particular; it emerged from the logic of the model itself.

Whether that logic can be changed remains to be seen. Those who try to _9_ us that attention markets can simply be regulated away misunderstand how deeply the incentives are embedded: some measure of self-discipline is _10_ , because regulation, better design and individual effort must all play a part. None of them will succeed, however, while we continue to describe as free a transaction whose price we have never bothered to calculate.`,
  questions: [
    { id: "1", stem: "1", options: null, answer: 8, explain: "'are rarely made ___'，需形容词作宾补。make sth explicit '使…明确'，与后文'交易条款很少被说清'呼应。选 I) explicit。" },
    { id: "2", stem: "2", options: null, answer: 2, explain: "'platforms must ___ fiercely for it'，需动词原形与 for 搭配。compete for '争夺'。选 C) compete。" },
    { id: "3", stem: "3", options: null, answer: 11, explain: "'A platform's ___ rises with...'，需名词。revenue '收入'，与广告商业模式直接相关。选 L) revenue。" },
    { id: "4", stem: "4", options: null, answer: 3, explain: "'The ___ is measurable'，需名词，承接上文'让用户多停留'的结果。consequence '后果'。选 D) consequence。" },
    { id: "5", stem: "5", options: null, answer: 6, explain: "'have ___ support'，需形容词修饰 support。empirical support '实证支持'，与 'Both claims' 需证据的语境契合。选 G) empirical。" },
    { id: "6", stem: "6", options: null, answer: 5, explain: "'a ___ preference for engagement'，需形容词。dominant preference '占主导地位的偏好'。选 F) dominant。J) inevitable 语法可行但语义上修饰 'preference' 不如 dominant 准确。" },
    { id: "7", stem: "7", options: null, answer: 13, explain: "'a further and more ___ effect'，需形容词，与后文'并非有人刻意设计'呼应，subtle '微妙而不易察觉的'。选 N) subtle。" },
    { id: "8", stem: "8", options: null, answer: 1, explain: "'The ___ that platforms introduce into public discussion'，需名词作主语。bias '偏见'，与前文 'Anger travels faster than nuance' 对应。选 B) bias。" },
    { id: "9", stem: "9", options: null, answer: 10, explain: "Those who try to ___ us that attention markets can simply be regulated away，try to ___ sb that... 需动词原形。K) persuade『说服』符合句意：试图说服我们相信注意力市场单靠监管就能解决的人，误解了激励机制的根深蒂固。" },
    { id: "10", stem: "10", options: null, answer: 9, explain: "some measure of self-discipline is ___，系动词后需形容词作表语。J) inevitable『不可避免的』与后文 because regulation, better design and individual effort must all play a part 构成因果解释。M) scarcity 为名词，语法不符。" }
  ]
},
{
  id: "c6-trans-01",
  level: 6,
  type: "translation",
  tag: "段落翻译",
  title: "中国传统园林",
  weight: 15,
  minutes: 25,
  prompt: `中国传统园林讲究“虽由人作，宛自天开”，追求人工建筑与自然景色的和谐统一。造园者常借山、水、花木与亭台楼阁的组合，在有限的空间里创造出层次丰富的景观。游人沿曲径前行，每转一处，眼前景象便随之改变，因而有“步移景异”之说。园林不仅是休憩之所，更寄托了古代文人对山水田园生活的向往。`,
  reference: `Traditional Chinese gardens emphasise the principle that "though made by human hands, they should appear as if created by nature", pursuing a harmonious unity between man-made structures and natural scenery. Garden designers usually combine hills, water, plants and pavilions to create richly layered landscapes within a limited space. As visitors walk along winding paths, the scene before them changes at every turn, which gives rise to the saying that "the view shifts with every step". A garden is not merely a place of rest; it also embodies the longing of ancient scholars for an idyllic life among hills and fields.`,
  points: [
    "『讲究…追求…』译为 emphasise... pursuing...，注意分词作伴随状语",
    "『虽由人作，宛自天开』采用引号直译并保留对比 though... as if...",
    "『和谐统一』译为 harmonious unity",
    "『亭台楼阁』概括为 pavilions（不必逐字列举）",
    "『步移景异』译为 the view shifts with every step，并用 give rise to the saying that 引出",
    "『不仅…更…』使用 not merely... but also... / it also embodies...",
    "『寄托了…向往』译为 embodies/carries the longing of... for..."
  ],
  tip: "六级翻译重文化负载词的处理：成语与四字格宜意译，避免逐字堆砌；长句应先判断主干（谁—做什么），再用分词、定语从句或同位语附加修饰成分。"
},
{
  id: "c6-write-01",
  level: 6,
  type: "writing",
  tag: "短文写作",
  title: "On the Value of Useless Knowledge",
  weight: 15,
  minutes: 30,
  prompt: `Directions: For this part, you are allowed 30 minutes to write an essay commenting on the saying "Some of the most valuable knowledge appears to be of no immediate use." You should write at least 150 words but no more than 200 words.`,
  outline: [
    "第一段：引出观点——在功利视角下『无用』的知识常被轻视",
    "第二段：论证其价值（长期回报、跨界迁移、塑造判断力与审美）",
    "第三段：给出平衡的看法并总结"
  ],
  sample: `"Some of the most valuable knowledge appears to be of no immediate use." The claim sounds paradoxical in an age that measures education by starting salaries, yet history supports it more often than we admit.

Useful knowledge is narrow by design: it answers a defined question and depreciates when the question changes. Knowledge that seems idle—philosophy, literature, ancient history, pure mathematics—behaves differently. It rarely solves a problem directly, but it changes the person who faces the problem. Reading widely teaches one to notice assumptions, to weigh evidence and to tolerate ambiguity; studying a discipline with no market value trains the mind to think in structures rather than in slogans. Many of the technologies that define our century grew out of research nobody could justify at the time.

This is not an argument for neglecting practical skills. Employers are right to ask what a graduate can do. The point is rather that a curriculum built only on immediate usefulness produces people who can operate the present but cannot imagine what comes next. The most defensible education combines both: a craft to live by, and a body of apparently useless learning that determines how well one lives by it.`,
  words: [150, 200],
  checklist: [
    "字数在 150–200 之间",
    "开篇明确回应题干名言，不跑题",
    "论证有层次：提出对立观点 → 分析 → 让步 → 结论",
    "使用了较复杂句式（定语从句、分词结构、让步状语从句）",
    "词汇丰富且准确（如 depreciate / idle / tolerate ambiguity / defensible）",
    "无明显语法、拼写与标点错误"
  ]
}
];
