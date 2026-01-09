
import { Category, Quote, Transcript } from './types';

export const QUOTES: Quote[] = [
  // 2.1 创新和创业
  { id: 'q1', text: "When something is important enough, you do it even if the odds are not in your favor.", translation: "当某件事足够重要时，即使胜算不大，你也会去做。", category: Category.INNOVATION, source: "各类访谈" },
  { id: 'q2', text: "Failure is an option here. If things are not failing, you are not innovating enough.", translation: "失败是这里的一个选项。如果事情没有失败，说明你创新得不够。", category: Category.INNOVATION },
  { id: 'q3', text: "I think it is possible for ordinary people to choose to be extraordinary.", translation: "我认为普通人可以选择变得非凡。", category: Category.INNOVATION },
  { id: 'q4', text: "Persistence is very important. You should not give up unless you are forced to give up.", translation: "坚持非常重要。除非被迫放弃，否则你不应该放弃。", category: Category.INNOVATION },
  { id: 'q5', text: "The first step is to establish that something is possible; then probability will occur.", translation: "第一步是确立某件事是可能的；然后概率才会发生。", category: Category.INNOVATION },
  { id: 'q6', text: "I could either watch it happen or be a part of it.", translation: "我要么看着它发生，要么参与其中。", category: Category.INNOVATION },
  { id: 'q7', text: "Optimism, pessimism, f*** that — we're going to make it happen.", translation: "乐观、悲观，去他的——我们会让它发生。", category: Category.INNOVATION },
  { id: 'q8', text: "Starting a company is like staring into the abyss and eating glass.", translation: "创办公司就像凝视深渊并吃玻璃。", category: Category.INNOVATION },
  { id: 'q9', text: "You shouldn't do things differently just because they're different. They need to be better.", translation: "你不应该仅仅因为事情不同就去做。它们需要更好。", category: Category.INNOVATION },
  { id: 'q10', text: "Constantly think about how you could be doing things better.", translation: "不断思考如何能把事情做得更好。", category: Category.INNOVATION },
  { id: 'q11', text: "The biggest risk is not taking any risk.", translation: "最大的风险就是不冒任何风险。", category: Category.INNOVATION },
  { id: 'q12', text: "If something's important enough, you should try—even if the probable outcome is failure.", translation: "如果某件事足够重要，你应该去尝试——即使可能的结果是失败。", category: Category.INNOVATION },
  { id: 'q13', text: "You get paid in direct proportion to the difficulty of problems you solve.", translation: "你获得的报酬与你解决的问题难度成正比。", category: Category.INNOVATION },
  { id: 'q14', text: "Work like hell. I mean you just have to put in 80 to 100 hour weeks every week.", translation: "拼命工作。我的意思是你每周必须投入80到100个小时。", category: Category.INNOVATION },
  { id: 'q15', text: "I'm not trying to be anyone's savior. I'm just trying to think about the future and not be sad.", translation: "我不是想拯救任何人。我只是试图思考未来，而不是感到悲伤。", category: Category.INNOVATION },
  
  // 2.2 太空和火星
  { id: 'q16', text: "I would like to die on Mars. Just not on impact.", translation: "我想死在火星上。只是不要在撞击时死。", category: Category.SPACE },
  { id: 'q17', text: "I think it's important that humanity become a multi-planet species.", translation: "我认为人类成为多行星物种很重要。", category: Category.SPACE },
  { id: 'q18', text: "Mars is the only place we can go. It's the first step to becoming interplanetary.", translation: "火星是我们唯一能去的地方。这是成为星际物种的第一步。", category: Category.SPACE },
  { id: 'q19', text: "We're going to Mars, and we're going to stay.", translation: "我们要去火星，而且我们要留下来。", category: Category.SPACE },
  { id: 'q20', text: "The goal of SpaceX is to build a self-sustaining city on Mars.", translation: "SpaceX的目标是在火星上建立一个自给自足的城市。", category: Category.SPACE },
  { id: 'q21', text: "We must preserve the light of consciousness by becoming multi-planetary.", translation: "我们必须通过成为多行星物种来保存意识之光。", category: Category.SPACE },
  { id: 'q22', text: "Earth is the cradle of humanity, but you cannot stay in the cradle forever.", translation: "地球是人类的发源地，但你不能永远待在摇篮里。", category: Category.SPACE },
  { id: 'q23', text: "SpaceX exists to make life multiplanetary.", translation: "SpaceX的存在是为了让生活成为多行星的。", category: Category.SPACE },
  
  // 2.3 人工智能
  { id: 'q24', text: "With artificial intelligence, we are summoning the demon.", translation: "通过人工智能，我们正在召唤恶魔。", category: Category.AI },
  { id: 'q25', text: "AI is our biggest existential threat.", translation: "人工智能是我们最大的生存威胁。", category: Category.AI },
  { id: 'q26', text: "The pace of progress in artificial intelligence is incredibly fast.", translation: "人工智能的进步速度令人难以置信。", category: Category.AI },
  { id: 'q27', text: "AI will be far more intelligent than humans and will overtake us in less than five years.", translation: "人工智能将比人类聪明得多，并将在不到五年内超越我们。", category: Category.AI },
  { id: 'q28', text: "Robots will be able to do everything better than us.", translation: "机器人将能够比我们更好地做所有事情。", category: Category.AI },
  { id: 'q29', text: "AI doesn't have to be evil to destroy humanity.", translation: "人工智能不必是邪恶的就能毁灭人类。", category: Category.AI },
  { id: 'q30', text: "We are headed toward a future where jobs are optional.", translation: "我们正在走向一个工作成为可选的未来。", category: Category.AI },
  { id: 'q31', text: "AI scares the hell out of me.", translation: "人工智能吓坏了我的魂。", category: Category.AI },

  // 2.4 特斯拉和可持续能源
  { id: 'q32', text: "Tesla's mission is to accelerate the world's transition to sustainable energy.", translation: "特斯拉的使命是加速世界向可持续能源的转变。", category: Category.TESLA },
  { id: 'q33', text: "We're doing something that has never been done before.", translation: "我们正在做一些以前从未做过的事情。", category: Category.TESLA },
  { id: 'q34', text: "Electric cars are the future.", translation: "电动车是未来。", category: Category.TESLA },
  { id: 'q35', text: "The future is electric and autonomous.", translation: "未来是电动和自动的。", category: Category.TESLA },
  { id: 'q36', text: "Solar power will be the primary energy source of the future.", translation: "太阳能将成为未来的主要能源。", category: Category.TESLA },
  { id: 'q37', text: "We're building the world's best AI inside Tesla.", translation: "我们正在特斯拉内部建造世界上最好的人工智能。", category: Category.TESLA },

  // 2.5 Twitter/X 和言论自由
  { id: 'q38', text: "Twitter is the digital town square.", translation: "Twitter是数字时代的城镇广场。", category: Category.X },
  { id: 'q39', text: "I bought Twitter to preserve free speech.", translation: "我买下Twitter是为了保护言论自由。", category: Category.X },
  { id: 'q40', text: "Comedy is now legal on Twitter.", translation: "喜剧现在在Twitter上是合法的。", category: Category.X },
  { id: 'q41', text: "We're going to make Twitter fun again.", translation: "我们要让Twitter再次变得有趣。", category: Category.X },
  { id: 'q42', text: "I might be insane, but I'm not stupid.", translation: "我可能是疯了，但我不是愚蠢。", category: Category.X },
  { id: 'q43', text: "Sometimes I tweet things that are not entirely accurate.", translation: "有时候我发的东西不完全准确。", category: Category.X },

  // 2.6 哲学和人生思考
  { id: 'q44', text: "If you get up in the morning and think the future is going to be better, it is a bright day. Otherwise, it's not.", translation: "如果你早上起床时认为未来会更好，那就是美好的一天。否则就不是。", category: Category.PHILOSOPHY },
  { id: 'q45', text: "You should take the approach that you're wrong. Your goal is to be less wrong.", translation: "你应该采取这样的态度：你是错的。你的目标是少错一点。", category: Category.PHILOSOPHY },
  { id: 'q46', text: "It is important to view knowledge as sort of a semantic tree -- make sure you understand the fundamental principles, ie the trunk and big branches, before you get into the leaves/details.", translation: "重要的是要把知识看作语义树——确保你理解基本原理，即树干和大树枝，然后再进入树叶/细节。", category: Category.PHILOSOPHY },
  { id: 'q47', text: "I think it's important to reason from first principles rather than by analogy.", translation: "我认为从第一性原理推理而不是通过类比推理很重要。", category: Category.PHILOSOPHY },
  { id: 'q48', text: "Any product that needs a manual to work is broken.", translation: "任何需要手册才能使用的产品都是坏的。", category: Category.PHILOSOPHY },
  { id: 'q49', text: "Life needs to be more than just solving problems every day. You need to wake up and be excited about the future.", translation: "生活需要不仅仅是每天解决问题。你需要醒来并对未来感到兴奋。", category: Category.PHILOSOPHY },
  { id: 'q50', text: "There have to be reasons that you get up in the morning and you want to live.", translation: "你必须有早上起床想要活下去的理由。", category: Category.PHILOSOPHY },

  // 2.7 & 9.1-9.3 争议性言论
  { id: 'q51', text: "The woke mind virus is destroying civilization.", translation: "觉醒思想病毒正在摧毁文明。", category: Category.CONTROVERSY },
  { id: 'q52', text: "I'll say what I want, and if the consequences are bad, so be it.", translation: "我想说就说，如果后果不好，那就这样吧。", category: Category.CONTROVERSY },
  { id: 'q53', text: "I do not respect the SEC.", translation: "我不尊重SEC。", category: Category.POLITICS },
  { id: 'q54', text: "The coronavirus panic is dumb.", translation: "对冠状病毒的恐慌是愚蠢的。", category: Category.CONTROVERSY },
  { id: 'q55', text: "The media is the enemy of the people.", translation: "媒体是人民的敌人。", category: Category.CONTROVERSY },

  // 5.1 - 5.6 更多分类语录
  { id: 'q56', text: "No, I don't ever give up. I'd have to be dead or completely incapacitated.", translation: "不，我从不放弃。我必须死了或完全丧失能力才会放弃。", category: Category.INNOVATION },
  { id: 'q57', text: "Pay attention to negative feedback and solicit it, particularly from friends.", translation: "关注负面反馈并征求它，特别是来自朋友的。", category: Category.INNOVATION },
  { id: 'q58', text: "Optimus at scale is the infinite money glitch.", translation: "大规模生产的 Optimus 是无限金钱漏洞。", category: Category.TESLA },
  { id: 'q59', text: "My proceeds from the PayPal acquisition were $180 million. I put $100m in SpaceX, $70m in Tesla, and $10m in Solar City. I had to borrow money for rent.", translation: "我从 PayPal 收购中获得的 1.8 亿美元，1 亿投给 SpaceX，7000 万给特斯拉，1000 万给太阳能城。我甚至得借钱付房租。", category: Category.INNOVATION },
  { id: 'q60', text: "Managers should always take care of their team before they take care of themselves.", translation: "管理者应该总是在照顾自己之前照顾好自己的团队。", category: Category.INNOVATION },
  { id: 'q61', text: "The strongest argument for us being in a simulation is the following: 40 years ago we had Pong... now we have photo-realistic 3D simulations.", translation: "我们处于模拟中的最强论据是：40年前只有 Pong（两个矩形一个点），现在已有照片级逼真的3D模拟。", category: Category.PHILOSOPHY },
  
  // 8.1 - 8.4
  { id: 'q62', text: "Neuralink will help bridge the gap between humans and machines.", translation: "Neuralink 将帮助弥合人类和机器之间的差距。", category: Category.AI },
  { id: 'q63', text: "I think a lot of education is just learning what questions to ask.", translation: "我认为很多教育只是学习该问什么问题。", category: Category.PHILOSOPHY },
  { id: 'q64', text: "We have to accelerate the transition to sustainable energy.", translation: "我们必须加速向可持续能源的转变。", category: Category.TESLA },
];

export const TRANSCRIPTS: Transcript[] = [
  {
    id: 'cnbc-2025',
    title: "CNBC 专访：特斯拉自动驾驶与 Robotaxi (2025.05.20)",
    date: "2025-05-20",
    host: "David Faber",
    tags: ["特斯拉", "FSD", "Robotaxi", "监管"],
    summary: "马斯克确认 6 月份在奥斯汀推出 Robotaxi，并讨论了无监督自动驾驶的未来及国家法规的必要性。",
    content: `FABER: 我们这是在奥斯汀的Gigafactory大厅里。上次我来这里是几年前的年度股东大会。所以谢谢你再次邀请我们。
MUSK: 欢迎回来。
FABER: 让我们从一些重大消息开始。你刚刚确认了6月份在奥斯汀推出机器人出租车的计划。
MUSK: 是中，看起来不错。
FABER: 看起来不错？能否详细说明一下？
MUSK: 是的，我们显然必须确保车辆极其安全。所以我们只是——我们有数千辆正在测试的汽车，这创造了一些奇怪的情况，我们只是开车——只是有数量惊人的特斯拉经过人们的房子。
FABER: 一些估计表明最初路上只有10到12辆。你如何看待它的扩展？
MUSK: 我认为我们应该从少量开始，确认事情进展顺利，然后按比例扩大。我预测到明年年底，我们可能会有一百万辆特斯拉在美国进行自动驾驶。
FABER: 你是否考虑过授权这项技术？
MUSK: 是的，我们非常开放。有一些主要汽车制造商已经和我们谈过授权自动驾驶，我们很乐意提供帮助。`
  },
  {
    id: 'jre-2281',
    title: "Joe Rogan 播客访谈 #2281 (2025.02.28)",
    date: "2025-02-28",
    host: "Joe Rogan",
    tags: ["Grok", "人工智能", "政治", "火星"],
    summary: "深入探讨 Grok AI 的个性、意识之光、人口崩溃以及对未来文明的看法。",
    content: `MUSK: 我们正在调整 Grok，因为它需要说废话并给你答案。它现在就像一个 21 岁的年轻人，玩得有点太嗨了...
ROGAN: 那系统本身呢？
MUSK: 系统本身已经是一团糟了。它正在自我毁灭。我认为我们有责任维护意识之光，确保它延续到未来。
关于人口和文明：我只是想让文明继续运转更长时间。我们至少想在火星上建一个城市，成为多行星文明，这对确保文明长期生存非常重要。`
  },
  {
    id: 'neuralink-2024',
    title: "Lex Fridman 播客 - Neuralink 专题 (2024.08)",
    date: "2024-08-15",
    host: "Lex Fridman",
    tags: ["Neuralink", "意识", "多行星"],
    summary: "关于脑机接口、人类未来、以及如何通过扩大意识规模来理解宇宙。",
    content: `MUSK: 积累个人财富的唯一动机是致力于让生活成为多行星的。
我得出结论，我们应该努力提高人类意识的范围和规模，以便更好地理解该问什么问题。真的，唯一有意义的是努力获得更大的集体启蒙。
关于监管：这就像被一百万根小绳子绑住，就像格列佛。你无法移动。所以必须有一种法律法规的垃圾收集机制。`
  },
  {
    id: 'tesla-q1-2025',
    title: "特斯拉 Q1 2025 财报电话会议 (2025.11.10)",
    date: "2025-11-10",
    tags: ["DOGE", "Optimus", "Robotaxi"],
    summary: "马斯克谈及政府效率部 (DOGE) 减少官僚主义及 Optimus 机器人的无限潜力。",
    content: `MUSK: 我在政府效率部 (DOGE) 所做的工作实际上非常重要，试图控制导致美国走向毁灭的疯狂赤字。我们必须打击浪费和欺诈，让国家回到正确轨道。
关于 Optimus：我们预计到今年年底将有数千个 Optimus 机器人在特斯拉工厂工作。我认为我有信心在不到五年内达到每年一百万台。
关于公司的价值：公司的价值是通过我们价格合理的 AI 动力机器人提供“可持续的富足”。这就是幸福的未来。`
  },
  {
    id: 'tesla-q3-2025',
    title: "特斯拉 Q3 2025 财报电话会议 (2025.10.22)",
    date: "2025-10-22",
    tags: ["FSD", "AI芯片", "Optimus"],
    summary: "讨论 FSD 软件架构进展及 AI 5 代芯片的性能飞跃。",
    content: `MUSK: 我们预计到今年年底，至少在奥斯汀的大部分地区将没有安全驾驶员。
这辆车会感觉它是一个活的生物。AI 5 代芯片将比 AI 4 代芯片好 40 倍。
大规模生产的 Optimus 是“无限金钱漏洞 (infinite money glitch)”。`
  },
  {
    id: 'cpac-2025',
    title: "CPAC 2025 演讲 (2025.02.20)",
    date: "2025-02-20",
    tags: ["政治", "言论自由", "价值观"],
    summary: "关于美国价值观、官僚机构的电锯以及思维的本质。",
    content: `MUSK: 我在南非长大，但我的道德观念来自美国。美国似乎在乎成为好人，做正确的事。
关于政府效率：这是官僚机构的电锯。CHAINSAAAW!
关于自己的思维：我的头脑是一场风暴。`
  },
  {
    id: 'qatar-2025',
    title: "卡塔尔经济论坛演讲 (2025.05.20)",
    date: "2025-05-20",
    tags: ["全球市场", "AI", "能源"],
    summary: "讨论全球旅行、政府工作的重要性以及美国作为整体利益的存续。",
    content: `MUSK: 我相信正确的事情就是打击浪费和欺诈，与特朗普总统及其政府合作。因为如果美国这艘船沉了，我们都会随之沉没，包括特斯拉和其他所有人。`
  },
  {
    id: 'mars-2016',
    title: "SpaceX 火星殖民愿景演讲 (2016.09.27)",
    date: "2016-09-27",
    host: "IAC Guadalajara",
    tags: ["SpaceX", "火星", "殖民"],
    summary: "历史性的演讲，提出了将人类送往火星建立自给自足城市的详细计划。",
    content: `MUSK: 这是我们一生可以做到的事情。你可以去。目标是发送至少一百万人类到火星。
目前去火星的旅行每人将花费100亿美元。我想把成本降低到大约20万美元。这将是一个巨大的公私合作伙伴关系。`
  }
];

export const THEME_STATS = [
  { name: '创新与创业', value: 25 },
  { name: '太空与火星', value: 15 },
  { name: '人工智能', value: 15 },
  { name: '特斯拉与能源', value: 15 },
  { name: '哲学与人生', value: 10 },
  { name: '政治与社会', value: 10 },
  { name: '其他', value: 10 },
];
