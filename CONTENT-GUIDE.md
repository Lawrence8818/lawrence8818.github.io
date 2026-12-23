# 内容维护手册(写给 Lawrence)

这个网站的所有内容都是**普通文件**,你(或帮你维护的人 / Claude)改文件、推送到 GitHub,网站就自动更新。不需要懂编程。

---

## 📌 现行规则(2026-11-11 定下,2026-12-18 更新,全站适用)

这一节是你最近定下来的规矩。以后做新页面、改旧页面,都照这里走;
和下面旧章节有冲突的,**以这一节为准**。

### 0. Claude 怎么问 Lawrence 问题(2026-11-17 定下)

- **有问题要问时,一律用弹出的选择题来问**(Claude 的提问工具),不要把一串问题写在长长的回复里等他打字回答。
- 每一题给出几个可以直接点的选项,把最推荐的放第一个;Lawrence 也可以选「Other」自己填答案。
- 一次最多问四题;题目本身要写清楚是关于哪一页、哪一件事,让他不用往回翻也看得懂。
- 能从资料、现有规则或合理的默认做法里自己决定的,就不要问;只问真正需要他拿主意的事。

### 1. 只讲月供;没有月供时才显示 SPA 售价

- 原则上网站不出现售价(项目页、项目卡、首页、页面描述、落地页),只讲月供。
- 显示的是月供,例如 `From RM 2,060 / month`;数字来自 `Project-Info-Master` 的 `monthly_from` 栏。
- **例外(2026-11-26 定下):没有月供数字、但资料里有 SPA 售价的在售项目,显示 SPA 起价**,
  例如 `SPA from RM 419,800`(中文「SPA 售价 RM 419,800 起」)。卡片、项目页顶部、问答、地段对比表、
  llms.txt 都一样。**有月供的项目一律只显示月供,不显示售价**;补上月供数字后,SPA 售价会自动换成月供。
  售价来自 `Project-Info-Master` 的 `price_from` 栏。
- 月供和 SPA 售价都没有的项目显示 `Instalment on request`;已售完的显示 `Fully sold`(不显示售价)。
  **不拿售价去推算月供**(你现有的月供不是按固定公式算的)。
- 首页的配对小测验、项目列表的预算筛选,都改成按月供。
- 项目页不放贷款计算器(它会把售价填在输入框里);Buyer Guide 页的通用计算器保留。
- 售价留在 CSV 的 `price_from` 栏,照常同步;只有在没有月供数字时才会上网站(见上面的例外)。

### 2. 不显示所属公司

- 全站不出现所属公司名称;奖项只写名称和年份,不带颁奖机构。
  (例外:英文版首屏和 About 页的 "IQI Prestige Awards" 你决定保留,见第 9 条。)
- 落地页顶部不放 "Independent Marketing Site by …" 那一行。
- 落地页底部不放 Appointed Agency、公司注册号、执照号和公司地址,
  只留姓名、REN 26610 和 WhatsApp。
- 例外:落地页最底部的**法律免责声明**里仍有公司名称(说明本站不是发展商官网、
  由谁运营)。这是保护你的条文,目前保留。

### 3. 示范单位怎么回答

- 问到能不能看示范单位:只回答有,**不写示范单位或销售画廊的名称、地址、开放时间**。
- 统一接一句:`Message me and I will arrange a slot and meet you there.`
- 页面其他位置也一样(登记区、步骤说明、位置介绍、页脚、执照披露栏):
  不出现画廊名称、所在大楼、地址、地图或开放时间,一律写成由你安排,
  例如 `A viewing appointment, arranged by me`。

### 4. 地点的写法

- 格式是「地区, 州属或城市」,例如 `Kwasa Damansara, Selangor`、`Sri Petaling, Kuala Lumpur`。
- 2026-11-11 更正了 17 个项目的地点,Quaver Residence 也移到 Selangor 筛选分组。
- 这些更正已经写进 `Project-Info-Master`(2026-11-12 确认),网站和资料仓库现在一致。
- 以后如果你先在网站这边更正了某个栏位、资料仓库还没改,Claude 会把它暂时记在
  `scripts/sync-from-master.mjs` 的 `SITE_OVERRIDES` 里,免得被每日同步改回去;
  资料仓库跟上后,同步会提示可以删掉。

### 5. 给 AI 搜索看的资料(AEO)都是自动生成的

- **项目页**(83 页):事实摘要、常见问题、结构化数据,全部由项目资料自动写出来。
  CSV 改了,每日同步后页面自动跟着变,不用手写。
- **落地页**(9 页):问答标记从页面上的问答原文自动生成;你的身份资料、正确网址也是构建时自动补上。
- **`llms.txt`**:给 AI 看的网站目录,自动生成。
- 落地页已经列进 sitemap(现在共 126 条)。

### 6. 客户故事分两种,照实标

- 客户故事页(`/spasignings`)的 35 个故事存在 `src/data/client-stories.ts`。
- **客户自己的话**(第一人称,例如 "I viewed 17 projects…")标 `ownWords: true`,
  给搜索引擎和 AI 的资料里会标成「客户评价」,作者是客户。目前 19 个。
- **你代写的个案**(第三人称,例如 "Tan only planned to take a look…")不标,
  资料里写明是你写的案例,不冒充客户的原话。目前 16 个。
- 不写星级:页面上的五颗星是版面设计,不是客户逐条打的分数。
- 新增故事时照实标就行;拿不准就不标。

### 7. 指南和区域页是正式内容

- 顶部「等待 · Pending」的黄色横幅已经拿掉,这些页面视为你审过的正式内容。

### 8. 中文版(2026-11-12 上线)

- **英文是默认语言,网址都没变。**中文版在 `/zh/` 下面,例如 `/zh/about/`。
  网站不会按访客的语言自动跳转,要访客自己点切换。
- **切换按钮**:电脑和平板在右上角;手机在菜单(三条线)里;页面最底部也有。
- **第一批有中文的页面**(共 96 页):首页、关于我、项目列表、83 个项目页、
  买房指南列表和 9 篇文章。哪些页面有中文版,登记在 `src/i18n/index.ts` 的 `hasZh`。
- **改中文内容去哪里改**:
  - 首页、关于我、配对测验的中文文案 → `src/i18n/copy-zh.ts`
  - 9 篇指南的中文 → `src/content/guides-zh/`,文件名和英文版一一对应
  - 项目页的中文句型 → `src/lib/property-facts.ts` 后半段。句子是自动生成的,
    资料改了(每日同步)中文页会自动跟着变,不用手写。
- **加一篇新指南**:英文放 `src/content/guides/`,中文放 `src/content/guides-zh/`,
  两边文件名要一样。只放英文的话,中文版就没有这一篇。
- **保留英文的东西**:项目名称、地名(句子里会补上城市或州属的中文名)、
  客户的原话、奖项的正式名称。
- **中文页里指向英文页的链接**都标了「（英文）」。
- **现行规则在中文版同样适用**:不写售价只讲月供、不显示所属公司(奖项也不写颁奖机构)、
  示范单位只回答有。

### 9. 首页的排法(2026-11-16 改版)

- **版块顺序**:首屏 → 数字栏 → 精选项目 → 配对问答 → 客户见证 → 服务 → 三个理念 + 个人故事
  → 视频 → 区域 → 联系。原则是来找房子的人先看到项目和月供,个人故事放后面。
- **首屏只放一句定位 + 一行奖项 + 两个按钮**,不放长篇自我介绍。
  手机上的顺序是 名字 → 一句话 → 按钮 → 照片,按钮要在第一屏就看得到。
  完整的自我介绍在 About 页,首屏有 "Read my full story" 连过去。
- **数字只说一次**:十年、2,000+ 买家、1,500+ 屋主、Top 47 只放在数字栏。
  滚动字条放服务范围,首屏文字和理念卡片都不再重复这些数字。
- **个人故事在首页是短版**:一段 "How I Got Here",连到 About 页。
  第一单的完整故事和复出的完整故事都在 About 页,要改完整版去那里改。
- **精选项目下面有两排快捷入口**(按月供 / 按区域),点了直接到 All Properties 页对应的筛选。
  按钮后面的数字是在售项目实际符合的个数,自动算的;没有在售项目的区域不显示。
- **精选项目和客户见证保持自动滚动**(你决定保留)。
- **区域板块是一排入口**,只有区域名字;介绍文字在各自的区域页里。
- **结尾号召**(全站每一页结尾共用):`Tell me your budget — I’ll shortlist 3 projects that fit.`,
  按钮 `WhatsApp Me`。用 "I / me",不用 "us"。
- **你决定保留的两处**:首屏奖项那一行的 "IQI Prestige Awards"(第 2 条的例外,只此一处英文),
  和个人故事里的 "RM2 million"(这是你自己第一单的成交价,不是在售项目的售价,不算违反第 1 条)。
- **改首页文字去哪里改**:英文在 `src/pages/index.astro`(首屏、字条)和
  `src/components/PillarsAndStory.astro`(理念卡片、短故事);中文在 `src/i18n/copy-zh.ts`;
  结尾号召在 `src/components/CTASection.astro`。

### 10. 照片会自动出省流量的版本

- 照片照旧放进 `public/images/`(JPG 或 PNG),**不用自己压缩或转格式**。
- 每次发布时会自动给每张照片多出两张较小的 WebP(480 和 960 宽),
  首页、项目卡片、项目页会按访客的屏幕大小取合适的一张;原图不变,旧浏览器照样用原图。
- 这些小图是自动生成的(`public/images/opt/`),不进仓库,不用管它。

### 11. 给 Google 和 AI 搜索的基本功(2026-11-16)

- **标题和描述会自动控制长度**:搜索结果里标题大约只显示 60 个字符、描述大约 160 个。
  网站会自动处理:标题后面接 `| Lawrence Law`,放不下就只留页面标题;
  描述太长就在一句话结束的地方截断。规则在 `src/lib/seo.ts`。
- **指南文章可以另填一个短标题**:在文章开头加 `seoTitle: "…"`(60 个字符内),
  只用在搜索结果里;页面上的大标题仍是 `title`。不填就用 `title`。
- **页面之间的链接是自动生成的**,不用手写:
  - 项目页:同地段 / 同区的 3 个项目卡片、同区全部项目的文字链接、该区的区域页、3 篇相关指南。
  - 指南文章:结尾 3 篇相关文章(同分类优先),加上到全部项目和全部指南的链接。
  - 区域页:该区在售的全部项目(附月供),加上 3 篇指南。
  - 新增项目或文章后,这些链接会自动更新。
- **All Properties 页**的大标题是 "All Properties"(不是 "Featured Properties",那是首页版块的名字),
  并且带有项目清单标记,让搜索引擎和 AI 读得出这是全部项目的目录。
- **落地页的标题和描述是各页手写的**,不受上面的自动规则管。
- **落地页的 FAQ 标记是自动加的**:9 个落地页(中英文共 18 页)页面上的问答,构建时会原文生成
  给搜索引擎和 AI 看的 FAQ 标记(`scripts/enrich-landing-pages.mjs`)。改了页面上的问答,标记自动跟着变。
- **IndexNow(2026-12-08 上线)**:网站每次更新后,自动把**有变化的页面**通知 Bing 等搜索引擎
  (ChatGPT、Copilot 的搜索用 Bing 的资料)。内容没变的日子不会提交。不用你做任何事。
  - 做法在 `scripts/indexnow.mjs`;验证文件是 `public/41a3e4d187dbcfad3cb8979192521be0.txt`,**不要删也不要改名**。
  - Google 不用 IndexNow,它靠 sitemap —— 要在 Google Search Console 提交
  - **sitemap 更新日期(2026-12-23)**:`scripts/indexnow.mjs manifest` 会给 sitemap 写 `lastmod`。只看标题、描述和正文文字,真的改了才换成当天;改页脚、样式不算。日期存在线上的 `indexnow-manifest.json`,不用手动填。
    `https://www.lawrencelawproperty.com/sitemap-index.xml`。
  - 通知只是请搜索引擎来看,收不收录、排第几由它们决定。
- **站内链接一律以 `/` 结尾**(2026-12-03):例如 `/allproperties/`、`/spasignings/`。
  少了结尾的 `/`,访客点了会先跳转一次(301)才到页面,Google 也要多走一步。
  2026-12-03 修好了页尾的 Properties 和 Testimonials 两个链接;新加链接时照这个写法。

### 12. 地段对比页(Bukit Jalil 2026-11-16 上线;KLCC、Bangsar、Kwasa Damansara 2026-11-17 上线)

- 一共四页:`/areas/bukit-jalil/`、`/areas/klcc/`、`/areas/bangsar/`、`/areas/kwasa-damansara/`。
  每页把该地段在售的项目并排比较(月供、面积、地契、完工),按月供从低到高排。
- KLCC 页按筛选分组取项目(All Properties 页分在 KLCC 组的都算,包括 Bukit Bintang、TRX、Jalan Ampang);
  Bangsar 页把 Bangsar 和 Bangsar South 放在一起,每个项目名下面注明确切地点。
- **对比表、标题里的项目数、前 5 个问答都是自动的**,跟着项目资料变;已售完的项目自动从这一页消失。
- 手写的部分(开头介绍、三个重点、正文、后 3 个问答)在 `src/content/areas/` 里各自的文件
  (`bukit-jalil.md`、`klcc.md`、`bangsar.md`、`kwasa-damansara.md`)。
- **想给别的地段也做一页**(例如 KLCC、Bangsar、Kwasa Damansara):在 `src/content/areas/` 加一个文件,
  写上 `locality: "地段名"`(项目地点里有这个名字的都会被列进去;地点写法不统一的地段改用 `matchRegion`),其余照 Bukit Jalil 那个文件的格式。
- 区域页顶部的背景:占位图上有「待替换」字样,所以不显示;换成真实照片(`heroImage`)后才会显示。
- **项目售完了**:最好在 Project-Info-Master 把 status 改成 `fully-sold`。如果先告诉了 Claude,
  会暂时记在 `scripts/sync-from-master.mjs` 的 `SITE_OVERRIDES`(例如 2026-11-16 的 Kingswoodz),
  资料仓库跟上后再删掉。

### 13. 视频页合并、中文版第二批(2026-11-17)

- **Buyer Guide 页和 Videos 列表页合并成一页**:`/videos/`。旧网址 `/buyerguide/` 会自动转过去。
  菜单里 "Buyer Guides" 指的是文章(`/guides/`),"Videos" 指的是视频,不再混在一起。
- **中文版第二批已上线**:区域页(列表 + 9 个区域 / 地段页)、视频页(列表 + 9 支)、联系页。
  - 区域页的中文文字在 `src/content/areas-zh/`,文件名和英文版一一对应;对比表和自动问答会自己出中文。
  - 视频的中文标题是 `titleZh`,中文简介是 `descriptionZh`,都写在 `src/content/videos/` 各自的文件里。
  - 联系页和表格的中文直接写在 `src/pages/contact.astro`、`src/components/LeadMagnetForm.astro`。
- **OAKA 落地页**不再出现 price 字样,改讲月供(2026-11-17)。
- **9 个落地页都有中文版了**(2026-11-17),网址是 `/zh/<落地页名>/`,例如 `/zh/vividzexsim/`。
  - 英文落地页(`landing-pages/<名>.html`)仍是唯一的源文件。中文版是构建时自动生成的:
    译文放在 `landing-pages/zh/<名>.json`,是「英文原文 → 中文」的对照表。
  - **改英文落地页的字之后**,那一段没有对应的译文,中文页会暂时显示英文,构建时会提示有几段没翻。
    跑 `node scripts/landing-i18n.mjs check` 可以看每一页还有几段没翻;把新句子的中文补进对照表即可。
  - 项目名、发展商名、地名、设施的品牌名、执照和准证号码保留英文。
  - 中英文落地页的左下角各有一个切换语言的小按钮。

### 14. 招募页(2026-11-17 上线)

- 网址 `/join/`(英文)和 `/zh/join/`(中文),菜单和页脚都有入口("Join My Team" / 「加入团队」)。
- 中英文内容都写在 `src/pages/join.astro` 里,每一段英文旁边就是对应的中文。
- Lawrence 定下的写法:给新人 leads、广告支持、工具和素材;欢迎兼职;
  **不写所属公司、不写佣金和费用的数字、不写第一单要多久、不放收入数字或截图**;只用 WhatsApp 申请。
- 暂时没有队员见证。以后有队员的成绩或原话,可以在「你会跟谁学」后面加一段。

### 15. 五篇新指南(2026-11-17 上线)

- 新增五篇,中英文各一份(英文在 `src/content/guides/`,中文在 `src/content/guides-zh/`,文件名相同):
  - `stamp-duty-legal-fees` 印花税和律师费怎么算
  - `mrta-vs-mlta` MRTA 和 MLTA 的分别
  - `foreigner-buying-property-malaysia` 外国人在马来西亚买房
  - `bumi-lot-explained` Bumi lot 是什么
  - `progressive-interest-explained` 建筑期利息怎么算
- 指南现在一共 14 篇。新文章会自动出现在指南列表、相关文章、sitemap 和 llms.txt。
- **这几篇里有会变的数字,每年预算案之后要检查一次**:印花税级距和首购族豁免、外国人的印花税和 RPGT、
  律师费收费表、各州的外国人最低购买价、各州的 Bumi 折扣、Schedule H 的付款阶段。
  2026-11-17 写的时候:数字主要来自报章、律师楼和房产网站的二手来源;其中律师费收费表、
  2027 年预算案的首购族豁免(当时还是提案)、雪兰莪和槟城大陆的外国人门槛,
  来源说法不完全一致,文章里已经照实写明「买之前要查证」。Lawrence 看过后决定照这样上线。
- Bumi lot 那一篇**不写吉隆坡的折扣**(来源有 5% 和 7% 两种说法,Lawrence 2026-11-17 决定拿掉),只写雪兰莪、柔佛、槟城。
- 文章里不提任何代理公司、不点名或标价任何项目;举例用的是一般的数字(例如「一间 RM 50 万的房子」)。

### 16. 工具连不上时怎么办(2026-11-17)

- **Claude 的 connector(例如转文字的 WhisperAI)是在对话开始的那一刻读取的。**
  对话进行到一半才去授权或重新授权,这个对话读不到;设置里显示「已连接」也一样。
  解决方法是**新开一个对话**,不需要先 disconnect 再 connect。
- 所以遇到 connector 连不上:Claude 应该直接告诉 Lawrence「到 claude.ai/customize/connectors 确认已连接,
  然后新开一个对话」,并附上可以直接贴到新对话里的一段话,不要让他反复重新授权。
- **视频文字稿的做法**:在新对话里用 WhisperAI 把视频转成文字,把文字稿贴回原来的对话;
  Claude 整理成每个视频页的「重点整理」和文字稿,给 Lawrence 看过才上线。
  只用视频里的原话,不按题目自己编内容。
- **Claude 这边打不开的网站**(例如设计参考站):对话的网络设置不允许访问时,请 Lawrence 截图发过来最快。
- **检查正式网站**(2026-12-03):网络设置(Default 环境)已允许 `www.lawrencelawproperty.com`
  和 `lawrencelawproperty.com`,Claude 可以直接打开正式网站测试,不用再批准。
  检查内容:sitemap 里每一页能否打开、站内链接和图片有没有坏、电脑和手机各开主要页面。
  测试时 Google Analytics、Facebook Pixel、YouTube 会显示载入失败——那是 Claude 这边的网络挡住了,
  访客那边正常,不是网站问题。2026-12-03 全站 267 页、约 590 个链接和图片都正常。

### 17. 视频页的重点整理和文字稿(2026-11-17 上线)

- 9 支短视频的页面都加了「重点整理」和「文字稿」,每页从大约 100 个字增加到 400 字以上,
  搜索引擎和 AI 现在读得到视频里讲了什么。
- **中文页**(`/zh/videos/<名>/`):重点整理 + 文字稿。文字稿是 Lawrence 在视频里的原话,
  保留口语(啦、咯、嘛、中英夹杂)。内容在 `src/content/videos-zh/<名>.md`。
- **英文页**(`/videos/<名>/`):Key takeaways + 英文翻译("What I say in the video"),
  并连到中文原话。内容写在 `src/content/videos/<名>.md` 的正文里。
- 两个档的文件名相同。文字稿原文也放进了给搜索引擎看的视频标记(transcript)。
- **加一支新视频时**:先照「加一支视频」那一节建英文档;有了文字稿(用 Whisper 转)之后,
  英文档正文写重点和英文翻译,另外在 `videos-zh/` 建同名的档放中文重点和文字稿。
  只用视频里的原话,不按题目自己编。
- 2026-11-17 整理时,原始转录里有几处听不清,按上下文定了字,Lawrence 发现不对随时改:
  月供「控制在家庭收入的三分之一」、「贷 35 年…700K 的房子」、「六七十巴仙的 furnished」、
  「卖 500K…卖你一个百万」、「bare unit」、「保养费」、「用一些 app 去 verify」。

### 18. 新落地页:先给 A/B/C 三个排版,确认 OK 才上线(2026-12-18 定下)

- **固定流程(2026-12-19 定下)**:每有新项目,Lawrence 会把该项目的 **sales kit** 发到这个对话,
  Claude 就照他存好的 **landing page skill**(`landing-page`)整套走:
  ① 从 sales kit 锁定项目事实(缺的写明,不编)→ ② 做落地页 A/B/C 三个排版 + 比较页 →
  ③ 合规检查(skill 的 copy-compliance + 发展商广告规定)→ ④ 关键词 Stage 1 候选清单(全部 UNVALIDATED)
  → ⑤ 流程 SOP 页(含填好的 Gemini prompt 和 Stage 3 prompt)→ ⑥ Lawrence 拿 Gemini 报告回来后,
  出带 Copy 按钮的广告文案工具页。中文版落地页同时做好。
- 做新项目落地页时,**一定先做 A、B、C 三个不同排版**给 Lawrence 选,不能只给一个设计。
  三个选项内容相同(文字、户型、问答都一样),只有排版和风格不同,
  并附一个比较页(每个选项的电脑版、手机版第一屏并排,标明 A / B / C,附完整页面链接)。
- Lawrence 选定排版(可以混搭)→ 照他的意见修改 → 再给他看。
- **他确认没有其他修改、明确说 OK 之后才上线**。没说 OK 之前,不加进网站、不改 Project-Info-Master。
- EXSIM 项目另外要等拿到 APDL(广告准证)号码填进页尾披露栏才能上线。
- **设计重点一律以该项目的定位(positioning)为主**(Lawrence 定的规则,2026-12-19 写进这里):
  先问清楚这个项目卖给谁、主打什么(自住还是投资、核心卖点),首屏、卖点、问答都围绕这个定位写;
  对定位没帮助的资料(例如地段面积几英亩)就不放。Lawrence 有讲到的地理优势和卖点一定要带出来。
  - 例:Camdenz Suites = **投资型**。主打低密度(249 个单位)、EXSIM 自家 Mana Mana 托管短租、
    靠近 MITEC、约 5 分钟到 Solaris Dutamas / Publika,租客是来参展和商务出差的外国人。
    1.17 英亩不写。
  - ⚠ 和发展商广告规定冲突时要先讲清楚:EXSIM 的规定写「ANYTHING RELATED TO AIRBNB (DEPENDS ON
    PROPERTY TYPE)」不准宣传;Camdenz 的 sales kit 自己有写 Mana Mana 托管,Lawrence 决定照写。
    页面只写由谁托管、租客从哪里来,不写任何租金、回报率或保证的字眼。
- 来历:2026-12-18 做 Camdenz Suites 时只给了一个设计;同步过来的 landing page skill 里没有这一步,
  所以写在这里,以后不管哪个对话都照做。

### 还没做完的

- **待办事项不记在这份文件里。**这份文件放在公开的代码仓库,所以待补的月供数字、待更新的资料等
  都记在 Lawrence 自己的待办清单(Claude 里的私人 artifact「网站待办事项」),不写在这里。
- **部分在售项目还没有月供数字**,目前显示 `Instalment on request`。补法:在 Project-Info-Master 的
  `monthly_from` 栏填上,或在待办清单里直接填。
- **Google 商家资料(Google Business Profile)**:开通并请老客户去留评价。这是 AEO 第 5 项里
  最有用的一步,只有你能做。开通后把链接给 Claude,会加进网站的身份资料里。
- **还只有英文的页面**:客户故事页、贷款计算器。

---

## ✅ 上线前检查清单(必做)

- [ ] `src/data/site.ts`:填真实 **WhatsApp 号码**(格式 `60123456789`,不带 +)
- [ ] `src/data/site.ts`:填真实 **REN 编号**(所属公司名称不显示,见上方「现行规则」第 2 条)
- [ ] `src/data/site.ts`:填社媒链接(TikTok / FB / IG / YouTube / 小红书,没有的留空)
- [ ] `src/data/awards.ts`:换成**真实奖项**和真实数字(年资、成交组数)
- [ ] `src/content/testimonials.json`:把 6 条**示例见证换成真实客户见证**(示例数据带 `"placeholder": true`,替换后把这个字段删掉或改成 `false`,页面上的"示例"标签就会消失)。⚠️ 见证必须真实,虚构见证有法律与信誉风险
- [ ] `src/content/videos/`:把每个文件里 `videoUrl` 的 `TODO-替换` 链接换成你的真实视频链接
- [ ] 照片:见下方「换照片」
- [ ] 全站搜一次 `TODO`,确认没有漏网:项目里所有待办都带这个标记

## 🔗 每次改完之后:一定给你这两个链接(标准交付)

**规则(写死):以后网站只要有任何一处改动 / 修改 / 更新,交付时必须同时给你下面这两种链接,缺一不可。** 这样你既能"看效果",又能"拿去发布"。

1. **检查链接(预览 / Preview)** —— 打开就能直接看到改完后的网站长什么样,用来核对效果对不对。
   - 例:`https://claude.ai/code/artifact/b6335b6e-8e30-4079-a296-8896ddaa41d2`
2. **Copy HTML 工具链接** —— 打开后下拉选页面 → 点「📋 Copy」→ 把整份 HTML 贴到你的发布平台(qiai)。这是你真正拿去上线用的。
   - 例:`https://claude.ai/code/artifact/d9a43e29-3031-4dda-95d0-7da407611eab`

> 说明:这两个链接每次都是**同一个网址**(内容会刷新成最新版),所以你可以收藏起来,每次改完打开就是最新的。
> 如果哪次交付只给了其中一个,请直接回一句"另一个链接呢",按规矩两个都要给齐。

### ✅ 交付前自检(强制,Claude 每次交付前必须做完才能给链接)

> 来历:2026-07-21 发生过一次事故——文件生成了,但 **Copy HTML 那个链接忘了重新发布**,用户复制到的是旧版(旧价格、没有新筛选按钮)。为杜绝再发生,定下这条规矩。

每次交付前,按顺序检查,**五条全部通过才可以把链接发给用户**:

1. **两个链接都真的重新发布过了**——不是只重新生成了文件,而是「检查链接(预览)」和「Copy HTML 工具」两个 Artifact **都执行了发布动作**,且都返回成功。
2. **本轮改动在发布的内容里查得到**——用这一轮修改的**具体内容**(新价格、新按钮名、新文字)去发布的文件里逐项 grep 验证:新内容必须查得到,被替换掉的旧内容必须是 0 残留。
3. **项目总数点算(只要这一轮动过"项目",就是强制)**——凡是新增、删除、改分类、改筛选等任何涉及项目的改动,交付前必须点算清楚:
   - 以**用户给的清单**为准算出应有的总数(已存在跳过、FULLY SOLD 跳过、资料不全跳过的,逐一列明去向,一个都不能不明不白地消失);
   - 逐项核对:**All 的总数**、**每个地区按钮的数字**、**Special(如 Penthouse)的数字**,三者都要和实际渲染出来的卡片数一致(用构建产物数卡片,分页的要翻页加总);
   - 数字对不上 = 不许交付,**马上查明原因、修正、重新点算**,直到全部对上为止,然后才走第 1、2 条重新发布验证。
4. **预览链接必须"能打开"验证(强制)**——来历:2026-07-22 预览多次因为文件太大 / 内联图片太多,在 claude.ai 查看器里打不开(尤其手机)。以后每次发预览前必须做到:
   - **体积门槛**:`site-preview.html` 必须 **≤ 5MB(目标 ~4MB)**。超了就把预览工具的图片压得更狠(降 width / quality)、或把重复内联的图片(如跑马灯的多份拷贝)在预览里collapse 成一份,重建到达标为止。**注意**:这只压「预览」这一个工具的图,**不动网站源码、也不动 Copy HTML 工具**(Copy HTML 按路径引用图片,体积与画质都不受影响)。
   - **真机加载验证**:用无头浏览器实际加载重建后的 `site-preview.html`,确认①首页能渲染、②本轮改的那一页(切到对应标签)能渲染出预期内容、③控制台 **0 报错**。
   - 体积或加载任一不过 = 不许把预览链接发给用户,先修到过为止。
5. **只有 1–4 全部通过才交付**;任何一条失败,先修好、重新发布、重新验证,然后才回复用户。

> 用户侧的快速抽查法:打开 Copy HTML 工具,随便搜一个这轮刚改的字眼(比如新价格)。搜不到 = 我没交付对,直接叫我重发。

### ⚠️ 新开 subpage 标准流程(qiai)—— 照做就不会再出"顶栏被压缩"的问题

> **背景(2026-07 踩过的坑)**:Subpage 2 曾经整页在手机上被压缩(顶栏 logo 变小、两侧白边)。查出来的原因:那一页的代码**被 qiai 的 AI 改写过**——文字被改、排版被改、圆角被改,我们代码里自带的手机适配也被丢掉了。**只要是"直接贴源代码"建的页(像 main page 那样),就完全正常。**

**以后每次新开 subpage,严格走这四步:**

1. **只从「Copy HTML 工具」拿代码**,选对应页面 → 点 📋 Copy。
2. **用"直接贴源代码"的入口贴**(和 main page 同一种建法)。**绝对不要**把代码丢给 qiai 的 AI 去"生成/转换/优化"——AI 会重写整页,问题就是这么来的。
3. **必须整份贴**:从第一行 `<!doctype html>` 一直到最后的 `</html>`,不能删、不能只贴一段。
4. **贴完 30 秒验收(三个暗号,手机上看):**
   - ✅ 顶栏和 main page **一样大**:金徽标 + LLP/PROPERTY + 金色 WHATSAPP 按钮(带 WhatsApp 图标)+ ☰,深蓝条**贴满屏幕两边**(没有白边);
   - ✅ 页面上的**英文句子和 Copy HTML 里一字不差**(被 AI 改写过的页,句子会"意思一样但字不一样");
   - ✅ 整页字号正常,没有"整页缩小、字变小变挤"的感觉。
   - ❌ 三条里任何一条不对 → 说明这页又被平台改写了:删掉整页内容,回到第 2 步重贴一次。

**如果直贴后手机上仍然整页缩小**(极少见):去 qiai **该页的页面设置**找"移动端适配 / 手机版 / viewport"开关打开,并对照 main page 那页的设置照抄(main page 是正常的,它的设置就是标准答案)。

> 💡 想在工具里多加一个页面(比如 About 页也要发布)?直接跟 Claude 说一声"把 About 加进 Copy HTML 的 list",马上加。

---

## 🎞️ 数字渐增动画标准(定稿,2026-07-22)

**规则:全站任何"数字从小数到大"的 motion(数据条、以后新加的统计数字等),时长一律 1.6 秒**(ease-out 缓动、滚进视野才开始、计数中金色、数完落回深蓝)。这是踩了很多轮坑之后定下来的原版 Vividz landing page 规格——之前放到 3.2 秒反而在部分手机上失效,不要再调慢。技术实现固定用"真实文字 + requestAnimationFrame 改写"(双通道:`<script>` + 图片 onerror 后备),不要再用纯 CSS counter 方案(iPhone 上不可靠)。

---

## 🧩 统一顶栏(全站每一页都一模一样 · 标准)

**规则:全站每一个页面 —— 不管新页面还是旧页面 —— 顶部的这一条导航栏必须完全一致(logo、按钮、菜单、颜色全部相同)。** 和页脚一样,这是为了让整个网站看起来是同一个品牌、同一个网站。

**同样是"自动强制"的,你什么都不用做。**
全站的顶栏只有**一份代码**(`src/components/Header.astro`),每一页都通过统一版式(`BaseLayout`)自动套用。所以新页面一建出来、Copy HTML 导出的每一页,顶部都**自动是这条一模一样的栏**。想改就**只改这一个地方**,全站 34 页同时更新。

**顶栏的标准内容(以此为准,任何页面都应长这样):**

- **深蓝色吸顶条**(往下滚动时一直固定在最上面)。
- **左边**:金色六边形徽标 + 两行字 **LLP**(白色)/ **PROPERTY**(金色)。
- **右边**:金色 **WHATSAPP** 按钮 + **汉堡菜单 ☰**(点开是全部页面链接:Properties / Buyer Guides / Videos / Areas / Testimonials / About / Contact)。

> ⚠️ 和页脚同理:千万不要在某个页面手写/贴一个不同的顶栏。要改就改 `Header.astro`(logo、按钮、菜单)或 `src/data/site.ts`(WhatsApp 号码),保证全站永远统一。

---

## 🧩 统一页脚(全站每一页都一模一样 · 标准)

**规则:全站每一个页面 —— 不管新页面还是旧页面 —— 底部的页脚必须完全一致(文字、内容、排版全部相同)。** 这是为了让整个网站看起来是同一个品牌、同一个网站,不会东一块西一块、颜色乱七八糟。

**好消息:这条规则已经"自动强制"了,你什么都不用做。**
全站的页脚只有**一份代码**(`src/components/Footer.astro`),每一页都通过统一版式(`BaseLayout`)自动套用它。所以:

- 你**新加的任何页面**(文章、视频、区域、落地页…)一建出来,底部就**自动是这个页脚**,不用手动复制;
- 用「Copy HTML 工具」导出的**每一页**,里面都已经**内建了这个一模一样的页脚**;
- 想改页脚?**只改这一个地方**(`Footer.astro` 或 `src/data/site.ts` 里的联系方式),全站 34 页**同时更新**,永远不会出现两页页脚不一样。

**页脚的标准内容(以此为准,任何页面都应长这样):**

- **CONTACT(左栏)**
  - 📞 +6019-9939 860
  - ✉️ LawrenceLawProperty@gmail.com
  - 📍 No. 11G, Medan Kelang Lama 28, No. 419, Jalan Kelang Lama, 58000 Kuala Lumpur
  - 社媒链接(每个链接前面**必须带对应平台的 logo 图标**,图标随文字同色、hover 变金,全站统一):
    - Facebook(f 标志)
    - Instagram(相机标志)
    - YouTube(播放键标志)
    - XHS · Lawrence Law 刘智权(「红」字小方块标志)
    - 图标是画在 `Footer.astro` 里的内嵌 SVG,不依赖外部图片,贴去任何平台都能显示;新增社媒时也要照这个规矩配 logo。
- **QUICK LINKS(中栏)**
  - Properties · Buyer Guides · Videos · Areas · Testimonials · About · Contact
- **品牌区(右栏,靠右对齐)**
  - **Lawrence Law 刘智权**
  - New Property Specialist with Subsales Expertise. Serving the entire Malaysia New Properties.
  - REN 26610 · REGISTERED REN
- **底部版权条(居中)**
  - Content on this site is for general reference only and does not constitute investment or legal advice.
  - © 2026 Lawrence Law Property™ · All Rights Reserved · Privacy Policy | Terms of Service

> ⚠️ 千万不要在某个页面里**手写/贴一个不同的页脚**。要改就改 `Footer.astro`(版式/链接)或 `src/data/site.ts`(电话、邮箱、地址、社媒),这样才能保证全站永远统一。上面的电话/邮箱/地址/社媒都是从 `src/data/site.ts` 读的,改一处、全站页脚同步。

---

## 📷 换照片(照着这张表命名,上传即自动生效)

把照片文件**用下面的确切文件名**上传到 GitHub 仓库的 `public/images/` 文件夹
(GitHub 网页 → 进入 `public/images/` → Add file → Upload files → Commit)。
文件名对了,网站下次部署时自动显示;没上传的位置会继续显示占位图,不会破图。

| 上传文件名(必须一字不差) | 用在哪里 | 建议尺寸/比例 |
| --- | --- | --- |
| `logo.png` | 页首 logo(金色楼宇那个) | 正方形,≥200×200 |
| `lawrence-portrait.jpg` | 首页 Hero + About 大照片 | 竖版 4:5,宽 ≥800px |
| `certificate-first-deal.jpg` | About「首单故事」证书照 + 奖项区第 1 张 | 横/竖均可 |
| `award-2.jpg` / `award-3.jpg` | 奖项区第 2、3 张(名称也要告诉我) | 4:3 |
| `property-oaka.jpg` | OAKA Residence 房源卡 | 横版 3:2,宽 ≥1200px |
| `property-queenswoodz.jpg` | Queenswoodz 房源卡 | 横版 3:2 |
| `property-ayanna.jpg` | Ayanna Residence 房源卡 | 横版 3:2 |
| `property-ren.jpg` | REN Residence 房源卡 | 横版 3:2 |
| `property-kingswoodz.jpg` | Kingswoodz 房源卡 | 横版 3:2 |
| `property-park-green.jpg` | Park Green 房源卡 | 横版 3:2 |
| `testimonial-adrian.jpg` | 见证:Adrian | 横版 4:3 |
| `testimonial-hoong-tat.jpg` | 见证:Hoong Tat | 横版 4:3 |
| `testimonial-sook-fun.jpg` | 见证:Sook Fun | 横版 4:3 |
| `testimonial-lily-yong.jpg` | 见证:Lily Yong | 横版 4:3 |
| `testimonial-kavita.jpg` | 见证:Kavita | 横版 4:3 |
| `testimonial-lee.jpg` | 见证:Lee | 横版 4:3 |

注意:文件名全部小写;后缀 `.jpg`(如果你的文件是 .png/.jpeg,改名成 .jpg 或告诉我帮你改代码);
上传前先压缩(tinypng.com),单张 ≤300KB 最理想。

**新增房源的照片规则**:每个新项目的照片一律命名 `property-<项目名小写连字符>.jpg`(例如 Gen Starz → `property-gen-starz.jpg`、Riverville 2 → `property-riverville-2.jpg`),上传到 `public/images/` 即自动显示;没上传前显示品牌占位图,不会破图。


## ✍️ 加一篇买房指南文章

在 `src/content/guides/` 新建 `文件名.md`(文件名用英文小写加连字符,会成为网址):

```markdown
---
title: 文章标题
description: 一两句摘要(会显示在列表和 Google 搜索结果)
category: 避坑指南        # 只能是:买房知识 / 避坑指南 / 贷款攻略 / 购房流程
publishDate: 2026-08-01
featured: true            # 可选:true = 出现在首页精选
faqs:                     # 可选:会变成 FAQ 手风琴 + Google FAQ 结构化数据
  - question: 问题?
    answer: 答案。
---

正文用 Markdown 写:## 二级标题、**加粗**、- 列表 …
```

💡 最省力的做法:**每支短视频的主题写成一篇文章**,把视频里讲的话展开成文字。一支视频 = 一篇文章 = 一个 Google 搜索入口。

## 🎬 加一支视频

在 `src/content/videos/` 新建 `文件名.md`:

```markdown
---
title: 视频标题
platform: tiktok          # youtube / tiktok / instagram / facebook
videoUrl: https://www.tiktok.com/@你的账号/video/1234567890
category: 避坑            # 只能是:避坑 / 贷款 / 流程 / 项目 / 答疑
publishDate: 2026-08-01
featured: true            # 可选:首页精选
---
```

**YouTube 长视频**(重点!)加两个字段,并把要点写进正文:

```markdown
---
title: 长视频标题
platform: youtube
videoId: dQw4w9WgXcQ       # YouTube 链接 v= 后面那串
videoUrl: https://www.youtube.com/watch?v=dQw4w9WgXcQ
category: 流程
publishDate: 2026-08-01
featured: true
longform: true
---

## 本期要点

- 00:00 章节一
- 05:30 章节二
```

发布长视频后,**把这个页面的网址放进 YouTube 描述区**("完整图文版:链接"),把观众导回你自己的网站。

## 💬 加客户见证

有两处:

- **首页那几条**:`src/content/testimonials.json`(下面这段说明)。
- **客户故事页的全部故事**:`src/data/client-stories.ts`,复制一段花括号改内容即可。
  客户自己的话要加一行 `ownWords: true`,见上方「现行规则」第 6 条。

打开 `src/content/testimonials.json`,复制一段花括号 `{...}` 改内容即可。`featured: true` 的会出现在首页(首页只显示前 3 条 featured)。

## 🗺️ 更新区域页

`src/content/areas/*.md` 每个文件是一个区域。可以随时:
- 更新正文(板块分析);
- 在 frontmatter 加 `hotProjects` 列出近期值得关注的项目:

```yaml
hotProjects:
  - name: 项目名
    type: 服务式公寓
    note: 靠近 MRT
```

(不要写 `priceFrom` —— 全站不显示售价,见「现行规则」第 1 条。)

## 🎯 加一个项目落地页(landing page)

落地页在 **网站这个 session 做**(这里有品牌样式、项目数据、追踪代码)。
旧平台 qiai 已经停用,落地页现在直接由这个仓库上线:

```
① 你在这个 session 让 Claude 做落地页
        ↓
② 源码存进 landing-pages/<网址最后一段>.html
        ↓
③ 合并上线后,网址就是 www.lawrencelawproperty.com/<网址最后一段>/
     · 项目卡、详情页的「Full Project Tour」按钮自动接到这一页
     · 问答标记、身份资料、sitemap 都在构建时自动补上
```

**新落地页先给 A/B/C 三个排版让你选,你确认 OK 才上线**(见「现行规则」第 18 条)。

**新落地页必须照「现行规则」做**:不写售价、不写所属公司、顶部不放
"Independent Marketing Site" 横幅、示范单位只回答有。细节见 `landing-pages/README.md`。

**撤下一个落地页**:跟 Claude 说一声,把 `landing-pages/` 里那个文件拿掉即可。
卡片会自动改回站内的项目详情页,不会留下死链接。

## 🔄 改完之后怎么发布?

1. 所有改动 push 到 GitHub 的 `main` 分支;
2. GitHub Actions 会自动构建 + 部署(约 2 分钟),Actions 页签能看进度;
3. 最简单的方式:直接开一个 Claude 会话说"帮我在网站加一篇文章,主题是 XXX"。

## 📊 启用数据统计(建议上线后一周内做)

1. 注册 [Google Analytics 4](https://analytics.google.com),拿到 `G-XXXXXXXXXX`,填入 `src/data/site.ts` 的 `ga4Id`;
2. 有投放 FB/IG 广告计划的话,把 Meta Pixel ID 填入 `metaPixelId`;
3. 注册 [Google Search Console](https://search.google.com/search-console),验证网站并提交 sitemap(`网址/sitemap-index.xml`)——这一步能让 Google 更快收录你的文章;
4. 建议同时注册/完善 **Google Business Profile**(Google 地图商家),对本地搜索帮助很大。
