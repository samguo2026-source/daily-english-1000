/* 日常英语 1000 句 · 句子数据
 * 共 10 个生活场景，每个场景 100 句。
 * 本文件由 data/*.json 构建生成，可直接离线使用。
 */

const CATEGORIES = [
  {
    "id": "greetings",
    "name": "问候寒暄",
    "en": "Greetings & Small Talk",
    "color": "#d25e3b"
  },
  {
    "id": "routine",
    "name": "日常起居",
    "en": "Daily Routine",
    "color": "#c98928"
  },
  {
    "id": "family",
    "name": "家人朋友",
    "en": "Family & Friends",
    "color": "#b25a78"
  },
  {
    "id": "food",
    "name": "饮食购物",
    "en": "Food & Shopping",
    "color": "#9a6a2f"
  },
  {
    "id": "travel",
    "name": "出行交通",
    "en": "Travel & Transport",
    "color": "#3f7b74"
  },
  {
    "id": "work",
    "name": "工作学习",
    "en": "Work & Study",
    "color": "#4c6d95"
  },
  {
    "id": "health",
    "name": "健康运动",
    "en": "Health & Fitness",
    "color": "#5e7d67"
  },
  {
    "id": "leisure",
    "name": "休闲娱乐",
    "en": "Leisure & Fun",
    "color": "#9b5c40"
  },
  {
    "id": "feelings",
    "name": "情绪沟通",
    "en": "Feelings & Talk",
    "color": "#9e5069"
  },
  {
    "id": "practical",
    "name": "应急办事",
    "en": "Practical & Emergency",
    "color": "#5b6378"
  }
];

const SENTENCES = [
  {
    "id": "greetings-001",
    "cat": "greetings",
    "en": "How's your day going so far?",
    "zh": "你今天过得怎么样？"
  },
  {
    "id": "greetings-002",
    "cat": "greetings",
    "en": "Good morning! Did you sleep well last night?",
    "zh": "早上好！昨晚睡得好吗？"
  },
  {
    "id": "greetings-003",
    "cat": "greetings",
    "en": "Hey, it's been a while. How have you been?",
    "zh": "嘿，好久不见了。你最近怎么样？"
  },
  {
    "id": "greetings-004",
    "cat": "greetings",
    "en": "Nice to meet you. I'm Daniel, a friend of Sarah's.",
    "zh": "很高兴认识你。我叫丹尼尔，是萨拉的朋友。"
  },
  {
    "id": "greetings-005",
    "cat": "greetings",
    "en": "What a surprise running into you here!",
    "zh": "在这儿碰到你可真巧！"
  },
  {
    "id": "greetings-006",
    "cat": "greetings",
    "en": "How's everything at work these days?",
    "zh": "最近工作还顺利吗？"
  },
  {
    "id": "greetings-007",
    "cat": "greetings",
    "en": "Long time no see! You look great.",
    "zh": "好久不见！你气色真好。"
  },
  {
    "id": "greetings-008",
    "cat": "greetings",
    "en": "Let me introduce you to my colleague, Mike.",
    "zh": "我来给你介绍一下我的同事迈克。"
  },
  {
    "id": "greetings-009",
    "cat": "greetings",
    "en": "How are the kids doing this semester?",
    "zh": "孩子们这学期怎么样？"
  },
  {
    "id": "greetings-010",
    "cat": "greetings",
    "en": "Lovely weather today, isn't it?",
    "zh": "今天天气真好，是吧？"
  },
  {
    "id": "greetings-011",
    "cat": "greetings",
    "en": "Would you like to grab a coffee sometime?",
    "zh": "改天要不要一起喝杯咖啡？"
  },
  {
    "id": "greetings-012",
    "cat": "greetings",
    "en": "I don't think we've met before. I'm Lucy.",
    "zh": "我们好像没见过。我叫露西。"
  },
  {
    "id": "greetings-013",
    "cat": "greetings",
    "en": "Have a great weekend! See you Monday.",
    "zh": "周末愉快！周一见。"
  },
  {
    "id": "greetings-014",
    "cat": "greetings",
    "en": "Take care of yourself, and say hi to your family.",
    "zh": "照顾好自己，代我向你家人问好。"
  },
  {
    "id": "greetings-015",
    "cat": "greetings",
    "en": "What brings you to town this time?",
    "zh": "这次进城是有什么事吗？"
  },
  {
    "id": "greetings-016",
    "cat": "greetings",
    "en": "Sorry I'm late. The traffic was terrible.",
    "zh": "抱歉来晚了，路上堵得厉害。"
  },
  {
    "id": "greetings-017",
    "cat": "greetings",
    "en": "How was your trip to Seattle last month?",
    "zh": "上个月去西雅图的旅行怎么样？"
  },
  {
    "id": "greetings-018",
    "cat": "greetings",
    "en": "Can I get you something to drink?",
    "zh": "要不要我给你拿点喝的？"
  },
  {
    "id": "greetings-019",
    "cat": "greetings",
    "en": "It's freezing out there. You should bundle up.",
    "zh": "外面冷极了，你得多穿点。"
  },
  {
    "id": "greetings-020",
    "cat": "greetings",
    "en": "Great to see you again after all these years.",
    "zh": "这么多年过去，再次见到你真好。"
  },
  {
    "id": "greetings-021",
    "cat": "greetings",
    "en": "Please make yourself at home while I get dinner ready.",
    "zh": "我去准备晚饭，你就当自己家一样。"
  },
  {
    "id": "greetings-022",
    "cat": "greetings",
    "en": "Do you mind if I join you for a moment?",
    "zh": "介意我过来坐一会儿吗？"
  },
  {
    "id": "greetings-023",
    "cat": "greetings",
    "en": "I've heard so much about you from Tom.",
    "zh": "汤姆经常跟我提起你。"
  },
  {
    "id": "greetings-024",
    "cat": "greetings",
    "en": "How's your mom feeling after the surgery?",
    "zh": "你妈妈手术后恢复得怎么样？"
  },
  {
    "id": "greetings-025",
    "cat": "greetings",
    "en": "Looks like it's going to rain this afternoon.",
    "zh": "看样子下午要下雨。"
  },
  {
    "id": "greetings-026",
    "cat": "greetings",
    "en": "Hey there, stranger! Where have you been hiding?",
    "zh": "嘿，稀客！你最近躲哪儿去了？"
  },
  {
    "id": "greetings-027",
    "cat": "greetings",
    "en": "Welcome aboard! Let me show you around.",
    "zh": "欢迎加入！我带你四处看看。"
  },
  {
    "id": "greetings-028",
    "cat": "greetings",
    "en": "Thanks for coming. It really means a lot.",
    "zh": "谢谢你能来，这对我意义很大。"
  },
  {
    "id": "greetings-029",
    "cat": "greetings",
    "en": "Are you new here? I haven't seen you before.",
    "zh": "你是新来的吧？我以前没见过你。"
  },
  {
    "id": "greetings-030",
    "cat": "greetings",
    "en": "Let's catch up over lunch next week.",
    "zh": "下周午饭的时候我们好好聊聊。"
  },
  {
    "id": "greetings-031",
    "cat": "greetings",
    "en": "Congratulations on the new job! You deserve it.",
    "zh": "恭喜你找到新工作！这是你应得的。"
  },
  {
    "id": "greetings-032",
    "cat": "greetings",
    "en": "I'm sorry, I didn't catch your name.",
    "zh": "不好意思，我没听清你的名字。"
  },
  {
    "id": "greetings-033",
    "cat": "greetings",
    "en": "How do you two know each other?",
    "zh": "你们俩是怎么认识的？"
  },
  {
    "id": "greetings-034",
    "cat": "greetings",
    "en": "Excuse me, is this seat taken?",
    "zh": "打扰一下，这个位子有人吗？"
  },
  {
    "id": "greetings-035",
    "cat": "greetings",
    "en": "It was nice talking to you. Have a safe trip.",
    "zh": "跟你聊天很开心，一路平安。"
  },
  {
    "id": "greetings-036",
    "cat": "greetings",
    "en": "Can you believe how cold it got overnight?",
    "zh": "真不敢相信一夜之间这么冷了。"
  },
  {
    "id": "greetings-037",
    "cat": "greetings",
    "en": "I'm doing well, thanks for asking. And you?",
    "zh": "我挺好的，谢谢关心。你呢？"
  },
  {
    "id": "greetings-038",
    "cat": "greetings",
    "en": "Mind if I ask what you do for a living?",
    "zh": "介意我问一下你是做什么工作的吗？"
  },
  {
    "id": "greetings-039",
    "cat": "greetings",
    "en": "That's a lovely jacket. Where did you get it?",
    "zh": "这件外套真好看，你在哪儿买的？"
  },
  {
    "id": "greetings-040",
    "cat": "greetings",
    "en": "We should get together more often.",
    "zh": "我们应该多聚聚。"
  },
  {
    "id": "greetings-041",
    "cat": "greetings",
    "en": "I'm afraid I have to run. It was great seeing you.",
    "zh": "恐怕我得走了，见到你真高兴。"
  },
  {
    "id": "greetings-042",
    "cat": "greetings",
    "en": "Give my regards to your parents, okay?",
    "zh": "替我向你父母问好，好吗？"
  },
  {
    "id": "greetings-043",
    "cat": "greetings",
    "en": "How's the new apartment working out for you?",
    "zh": "新公寓住得习惯吗？"
  },
  {
    "id": "greetings-044",
    "cat": "greetings",
    "en": "Say, do you have a minute to chat?",
    "zh": "哎，你有空聊几句吗？"
  },
  {
    "id": "greetings-045",
    "cat": "greetings",
    "en": "Pardon me, could you say that again?",
    "zh": "不好意思，你能再说一遍吗？"
  },
  {
    "id": "greetings-046",
    "cat": "greetings",
    "en": "It's a small world, isn't it?",
    "zh": "这世界真小，是吧？"
  },
  {
    "id": "greetings-047",
    "cat": "greetings",
    "en": "I'm so glad you could make it tonight.",
    "zh": "今晚你能来我太高兴了。"
  },
  {
    "id": "greetings-048",
    "cat": "greetings",
    "en": "What have you been up to lately?",
    "zh": "你最近都在忙些什么？"
  },
  {
    "id": "greetings-049",
    "cat": "greetings",
    "en": "This is my first time here. Any recommendations?",
    "zh": "我是第一次来这儿，有什么推荐吗？"
  },
  {
    "id": "greetings-050",
    "cat": "greetings",
    "en": "Thank you for having us over for dinner.",
    "zh": "谢谢你请我们来吃晚饭。"
  },
  {
    "id": "greetings-051",
    "cat": "greetings",
    "en": "How's the weather back home these days?",
    "zh": "最近老家天气怎么样？"
  },
  {
    "id": "greetings-052",
    "cat": "greetings",
    "en": "Well, look who's here! Come on in.",
    "zh": "哟，看看谁来了！快进来。"
  },
  {
    "id": "greetings-053",
    "cat": "greetings",
    "en": "I hope you don't mind me dropping by.",
    "zh": "希望你不介意我顺路过来看看。"
  },
  {
    "id": "greetings-054",
    "cat": "greetings",
    "en": "Heard you got married. Congratulations to you both!",
    "zh": "听说你结婚了，祝贺你们俩！"
  },
  {
    "id": "greetings-055",
    "cat": "greetings",
    "en": "Would tomorrow morning work for you?",
    "zh": "明天上午你方便吗？"
  },
  {
    "id": "greetings-056",
    "cat": "greetings",
    "en": "Let me know if you need anything at all.",
    "zh": "有任何需要就告诉我。"
  },
  {
    "id": "greetings-057",
    "cat": "greetings",
    "en": "You must be exhausted after that long flight.",
    "zh": "飞了那么久，你一定累坏了吧。"
  },
  {
    "id": "greetings-058",
    "cat": "greetings",
    "en": "It's been a pleasure meeting you today.",
    "zh": "今天认识你很荣幸。"
  },
  {
    "id": "greetings-059",
    "cat": "greetings",
    "en": "Do you come here often?",
    "zh": "你常来这儿吗？"
  },
  {
    "id": "greetings-060",
    "cat": "greetings",
    "en": "I'll walk you to the door.",
    "zh": "我送你到门口。"
  },
  {
    "id": "greetings-061",
    "cat": "greetings",
    "en": "Spring is finally here. The flowers are blooming.",
    "zh": "春天终于来了，花都开了。"
  },
  {
    "id": "greetings-062",
    "cat": "greetings",
    "en": "Haven't seen you in ages. How's life treating you?",
    "zh": "好久不见了，日子过得怎么样？"
  },
  {
    "id": "greetings-063",
    "cat": "greetings",
    "en": "Please give me a call when you land.",
    "zh": "落地后给我打个电话。"
  },
  {
    "id": "greetings-064",
    "cat": "greetings",
    "en": "How's your project coming along these days?",
    "zh": "你那个项目最近进展如何？"
  },
  {
    "id": "greetings-065",
    "cat": "greetings",
    "en": "I'd better get going. My ride is here.",
    "zh": "我得走了，接我的车到了。"
  },
  {
    "id": "greetings-066",
    "cat": "greetings",
    "en": "It's a bit chilly. Want to borrow my scarf?",
    "zh": "有点凉，要不要借你条围巾？"
  },
  {
    "id": "greetings-067",
    "cat": "greetings",
    "en": "Welcome back! How was your vacation?",
    "zh": "欢迎回来！假期过得怎么样？"
  },
  {
    "id": "greetings-068",
    "cat": "greetings",
    "en": "Shall we grab a bite before the movie?",
    "zh": "看电影之前我们先吃点东西吧？"
  },
  {
    "id": "greetings-069",
    "cat": "greetings",
    "en": "I'm afraid we haven't been properly introduced.",
    "zh": "我们好像还没有正式认识过。"
  },
  {
    "id": "greetings-070",
    "cat": "greetings",
    "en": "What a coincidence meeting you at the airport!",
    "zh": "在机场碰到你真是太巧了！"
  },
  {
    "id": "greetings-071",
    "cat": "greetings",
    "en": "Drop by anytime. You're always welcome here.",
    "zh": "随时过来坐坐，这里永远欢迎你。"
  },
  {
    "id": "greetings-072",
    "cat": "greetings",
    "en": "Thanks for the invitation. I'd love to come.",
    "zh": "谢谢邀请，我很愿意来。"
  },
  {
    "id": "greetings-073",
    "cat": "greetings",
    "en": "How's business at the shop these days?",
    "zh": "店里最近生意怎么样？"
  },
  {
    "id": "greetings-074",
    "cat": "greetings",
    "en": "You look tired. Have you been sleeping enough?",
    "zh": "你看起来很累，最近睡眠够吗？"
  },
  {
    "id": "greetings-075",
    "cat": "greetings",
    "en": "Let me get the door for you.",
    "zh": "我来帮你开门。"
  },
  {
    "id": "greetings-076",
    "cat": "greetings",
    "en": "Could you introduce me to your friend over there?",
    "zh": "你能把我介绍给你那位朋友吗？"
  },
  {
    "id": "greetings-077",
    "cat": "greetings",
    "en": "I'm glad we finally got to meet in person.",
    "zh": "很高兴我们终于见面了。"
  },
  {
    "id": "greetings-078",
    "cat": "greetings",
    "en": "How's married life treating you?",
    "zh": "婚后生活过得怎么样？"
  },
  {
    "id": "greetings-079",
    "cat": "greetings",
    "en": "Stay dry out there. It's pouring.",
    "zh": "外面雨下得很大，别淋湿了。"
  },
  {
    "id": "greetings-080",
    "cat": "greetings",
    "en": "Thanks for stopping by. Drive home safely.",
    "zh": "谢谢你过来，开车回家注意安全。"
  },
  {
    "id": "greetings-081",
    "cat": "greetings",
    "en": "Would you mind speaking a little slower, please?",
    "zh": "你能说慢一点吗？"
  },
  {
    "id": "greetings-082",
    "cat": "greetings",
    "en": "I'm running late. Can we push it to three?",
    "zh": "我要迟到了，能推到三点吗？"
  },
  {
    "id": "greetings-083",
    "cat": "greetings",
    "en": "It's good to be back. I missed this place.",
    "zh": "回来的感觉真好，我很想念这个地方。"
  },
  {
    "id": "greetings-084",
    "cat": "greetings",
    "en": "How did the interview go this morning?",
    "zh": "今天上午的面试怎么样？"
  },
  {
    "id": "greetings-085",
    "cat": "greetings",
    "en": "Nice talking to you. Let's keep in touch.",
    "zh": "跟你聊得很好，我们保持联系。"
  },
  {
    "id": "greetings-086",
    "cat": "greetings",
    "en": "I hope the weather clears up for the picnic.",
    "zh": "希望野餐那天天气能放晴。"
  },
  {
    "id": "greetings-087",
    "cat": "greetings",
    "en": "Fancy meeting you here at this hour!",
    "zh": "这个点儿在这儿碰到你可真没想到！"
  },
  {
    "id": "greetings-088",
    "cat": "greetings",
    "en": "Have you eaten yet? I made too much food.",
    "zh": "你吃过了吗？我做多了。"
  },
  {
    "id": "greetings-089",
    "cat": "greetings",
    "en": "Thanks for making time for us today.",
    "zh": "谢谢你今天抽空过来。"
  },
  {
    "id": "greetings-090",
    "cat": "greetings",
    "en": "What time works best for your schedule?",
    "zh": "你什么时候最方便？"
  },
  {
    "id": "greetings-091",
    "cat": "greetings",
    "en": "Hey, how's it going? Long time no talk.",
    "zh": "嘿，最近怎么样？好久没聊了。"
  },
  {
    "id": "greetings-092",
    "cat": "greetings",
    "en": "My name is Chris. I work in accounting.",
    "zh": "我叫克里斯，在会计部门工作。"
  },
  {
    "id": "greetings-093",
    "cat": "greetings",
    "en": "Could I have your number so we can stay in touch?",
    "zh": "能留个电话吗？方便我们保持联系。"
  },
  {
    "id": "greetings-094",
    "cat": "greetings",
    "en": "Sorry to interrupt, but you have a visitor.",
    "zh": "抱歉打扰一下，有人来找你。"
  },
  {
    "id": "greetings-095",
    "cat": "greetings",
    "en": "How's your sister doing at her new school?",
    "zh": "你妹妹在新学校怎么样？"
  },
  {
    "id": "greetings-096",
    "cat": "greetings",
    "en": "The traffic was awful, but I made it.",
    "zh": "路上堵得厉害，不过我还是赶到了。"
  },
  {
    "id": "greetings-097",
    "cat": "greetings",
    "en": "Let's make plans for next weekend.",
    "zh": "我们安排一下下周末吧。"
  },
  {
    "id": "greetings-098",
    "cat": "greetings",
    "en": "Thanks again for all your help yesterday.",
    "zh": "再次感谢你昨天的帮忙。"
  },
  {
    "id": "greetings-099",
    "cat": "greetings",
    "en": "See you around. Don't be a stranger.",
    "zh": "回头见，别断了联系啊。"
  },
  {
    "id": "greetings-100",
    "cat": "greetings",
    "en": "I really enjoyed our chat at the party.",
    "zh": "聚会上跟你聊天我很开心。"
  },
  {
    "id": "routine-001",
    "cat": "routine",
    "en": "I hit the snooze button one time too many.",
    "zh": "我多按了一次贪睡键。"
  },
  {
    "id": "routine-002",
    "cat": "routine",
    "en": "Did you set your alarm for six tomorrow?",
    "zh": "你定好明天六点的闹钟了吗？"
  },
  {
    "id": "routine-003",
    "cat": "routine",
    "en": "My eyes are still half closed this morning.",
    "zh": "今天早上我的眼睛还睁不太开。"
  },
  {
    "id": "routine-004",
    "cat": "routine",
    "en": "Could you open the curtains? It's so dark in here.",
    "zh": "你能把窗帘拉开吗？屋里太暗了。"
  },
  {
    "id": "routine-005",
    "cat": "routine",
    "en": "I usually make the bed right after I get up.",
    "zh": "我一般起床后马上把床铺好。"
  },
  {
    "id": "routine-006",
    "cat": "routine",
    "en": "The cat woke me up at five again.",
    "zh": "猫五点又把我弄醒了。"
  },
  {
    "id": "routine-007",
    "cat": "routine",
    "en": "Don't forget to brush your teeth before bed.",
    "zh": "睡前别忘了刷牙。"
  },
  {
    "id": "routine-008",
    "cat": "routine",
    "en": "I need ten more minutes under the covers.",
    "zh": "我还想在床上赖十分钟。"
  },
  {
    "id": "routine-009",
    "cat": "routine",
    "en": "Why is the bathroom always occupied in the morning?",
    "zh": "早上卫生间怎么总是有人占着？"
  },
  {
    "id": "routine-010",
    "cat": "routine",
    "en": "Would you hand me a clean towel, please?",
    "zh": "能递给我一条干净的毛巾吗？"
  },
  {
    "id": "routine-011",
    "cat": "routine",
    "en": "I shaved a little too fast and cut myself.",
    "zh": "我刮胡子太快，结果刮破了。"
  },
  {
    "id": "routine-012",
    "cat": "routine",
    "en": "Let's get dressed and grab breakfast downstairs.",
    "zh": "咱们穿好衣服下楼吃早饭吧。"
  },
  {
    "id": "routine-013",
    "cat": "routine",
    "en": "Which shirt should I wear to the meeting today?",
    "zh": "今天开会我该穿哪件衬衫？"
  },
  {
    "id": "routine-014",
    "cat": "routine",
    "en": "These socks don't match; can you find another pair?",
    "zh": "这双袜子不成对，你能再找一双吗？"
  },
  {
    "id": "routine-015",
    "cat": "routine",
    "en": "I can't find my other shoe anywhere.",
    "zh": "我另一只鞋怎么也找不到。"
  },
  {
    "id": "routine-016",
    "cat": "routine",
    "en": "Hurry up, or we'll miss the bus again.",
    "zh": "快点，不然又要错过公交了。"
  },
  {
    "id": "routine-017",
    "cat": "routine",
    "en": "The coffee maker is making a strange noise.",
    "zh": "咖啡机发出奇怪的声音。"
  },
  {
    "id": "routine-018",
    "cat": "routine",
    "en": "I'll start the rice while you chop the vegetables.",
    "zh": "你切菜，我来把米饭煮上。"
  },
  {
    "id": "routine-019",
    "cat": "routine",
    "en": "Can you turn down the stove a little?",
    "zh": "你能把火关小一点吗？"
  },
  {
    "id": "routine-020",
    "cat": "routine",
    "en": "Something is burning; did you forget the toast?",
    "zh": "有东西糊了，你是不是忘了吐司？"
  },
  {
    "id": "routine-021",
    "cat": "routine",
    "en": "Please wipe the table before we eat.",
    "zh": "吃饭前请把桌子擦一下。"
  },
  {
    "id": "routine-022",
    "cat": "routine",
    "en": "We're out of milk and eggs again.",
    "zh": "我们牛奶和鸡蛋又用完了。"
  },
  {
    "id": "routine-023",
    "cat": "routine",
    "en": "Let me add a pinch of salt to the soup.",
    "zh": "让我往汤里加一小撮盐。"
  },
  {
    "id": "routine-024",
    "cat": "routine",
    "en": "Do you want to help me set the table?",
    "zh": "你想帮我摆餐具吗？"
  },
  {
    "id": "routine-025",
    "cat": "routine",
    "en": "I always burn my tongue on hot soup.",
    "zh": "我喝热汤总是烫到舌头。"
  },
  {
    "id": "routine-026",
    "cat": "routine",
    "en": "There's a strange smell coming from the fridge.",
    "zh": "冰箱里飘出一股怪味。"
  },
  {
    "id": "routine-027",
    "cat": "routine",
    "en": "Could you take out the trash on your way out?",
    "zh": "你出门的时候能把垃圾带下去吗？"
  },
  {
    "id": "routine-028",
    "cat": "routine",
    "en": "I'll do the dishes; you can relax for a bit.",
    "zh": "我来洗碗，你歇一会儿。"
  },
  {
    "id": "routine-029",
    "cat": "routine",
    "en": "Who left the dishes in the sink overnight?",
    "zh": "谁把碗泡在水池里过夜了？"
  },
  {
    "id": "routine-030",
    "cat": "routine",
    "en": "The dishwasher is already full of clean plates.",
    "zh": "洗碗机里已经装满干净的盘子了。"
  },
  {
    "id": "routine-031",
    "cat": "routine",
    "en": "I need to scrub the pans a little harder.",
    "zh": "这些锅我得再使劲刷一刷。"
  },
  {
    "id": "routine-032",
    "cat": "routine",
    "en": "Please put the leftovers in the fridge.",
    "zh": "请把剩菜放进冰箱。"
  },
  {
    "id": "routine-033",
    "cat": "routine",
    "en": "Let's clean up the kitchen together after dinner.",
    "zh": "晚饭后咱们一起收拾厨房吧。"
  },
  {
    "id": "routine-034",
    "cat": "routine",
    "en": "I spilled some sauce on the counter.",
    "zh": "我把酱汁洒在台面上了。"
  },
  {
    "id": "routine-035",
    "cat": "routine",
    "en": "Is there any more dish soap under the sink?",
    "zh": "水池下面还有洗洁精吗？"
  },
  {
    "id": "routine-036",
    "cat": "routine",
    "en": "I have to vacuum the living room this afternoon.",
    "zh": "我今天下午得吸一下客厅的地。"
  },
  {
    "id": "routine-037",
    "cat": "routine",
    "en": "The floor is sticky from the juice you spilled.",
    "zh": "你洒的果汁把地板弄得黏黏的。"
  },
  {
    "id": "routine-038",
    "cat": "routine",
    "en": "Can you dust the shelves while I mop?",
    "zh": "我拖地的时候你能擦一下架子吗？"
  },
  {
    "id": "routine-039",
    "cat": "routine",
    "en": "The windows are so dirty I can barely see out.",
    "zh": "窗户太脏了，我几乎看不清外面。"
  },
  {
    "id": "routine-040",
    "cat": "routine",
    "en": "I'll take the garbage out after I finish this.",
    "zh": "我弄完这个就去倒垃圾。"
  },
  {
    "id": "routine-041",
    "cat": "routine",
    "en": "Would you water the plants while I'm away?",
    "zh": "我不在的时候你能帮我浇花吗？"
  },
  {
    "id": "routine-042",
    "cat": "routine",
    "en": "The bathroom needs a good scrub this weekend.",
    "zh": "这周末卫生间得好好刷一遍。"
  },
  {
    "id": "routine-043",
    "cat": "routine",
    "en": "I keep forgetting to change the sheets.",
    "zh": "我老是忘记换床单。"
  },
  {
    "id": "routine-044",
    "cat": "routine",
    "en": "Let's pull the sofa out and vacuum behind it.",
    "zh": "咱们把沙发拉出来，吸一下后面的灰。"
  },
  {
    "id": "routine-045",
    "cat": "routine",
    "en": "The mirror is covered in toothpaste spots.",
    "zh": "镜子上全是牙膏点子。"
  },
  {
    "id": "routine-046",
    "cat": "routine",
    "en": "I need to sort the laundry into light and dark.",
    "zh": "我得把要洗的衣服按深浅分开。"
  },
  {
    "id": "routine-047",
    "cat": "routine",
    "en": "These jeans are still damp; hang them up again.",
    "zh": "这条牛仔裤还有点潮，再晾一下吧。"
  },
  {
    "id": "routine-048",
    "cat": "routine",
    "en": "Can you fold the towels? I'll handle the shirts.",
    "zh": "你叠毛巾行吗？衬衫我来弄。"
  },
  {
    "id": "routine-049",
    "cat": "routine",
    "en": "My white shirt turned pink in the wash.",
    "zh": "我的白衬衫洗完变成粉色的了。"
  },
  {
    "id": "routine-050",
    "cat": "routine",
    "en": "The dryer takes forever to finish these sheets.",
    "zh": "烘干机烘这几条床单要很久。"
  },
  {
    "id": "routine-051",
    "cat": "routine",
    "en": "Please hang your coat on the hook by the door.",
    "zh": "请把外套挂在门边的挂钩上。"
  },
  {
    "id": "routine-052",
    "cat": "routine",
    "en": "There are too many shoes piled at the entrance.",
    "zh": "门口堆了太多鞋子。"
  },
  {
    "id": "routine-053",
    "cat": "routine",
    "en": "I'll put the winter clothes in the storage box.",
    "zh": "我把冬天的衣服收进收纳箱。"
  },
  {
    "id": "routine-054",
    "cat": "routine",
    "en": "Where did you put the spare batteries?",
    "zh": "你把备用电池放哪儿了？"
  },
  {
    "id": "routine-055",
    "cat": "routine",
    "en": "Let's clear off this desk; it's a mess.",
    "zh": "咱们把这张桌子收拾一下吧，太乱了。"
  },
  {
    "id": "routine-056",
    "cat": "routine",
    "en": "The hallway closet is packed with old stuff.",
    "zh": "走廊的柜子里塞满了旧东西。"
  },
  {
    "id": "routine-057",
    "cat": "routine",
    "en": "I can't close this drawer because it's too full.",
    "zh": "这个抽屉太满了，关不上。"
  },
  {
    "id": "routine-058",
    "cat": "routine",
    "en": "Do you know where the toolbox is kept?",
    "zh": "你知道工具箱放哪儿吗？"
  },
  {
    "id": "routine-059",
    "cat": "routine",
    "en": "We should donate these clothes we never wear.",
    "zh": "这些我们从来不穿的衣服该捐掉。"
  },
  {
    "id": "routine-060",
    "cat": "routine",
    "en": "The light bulb in the hallway burned out.",
    "zh": "走廊的灯泡烧坏了。"
  },
  {
    "id": "routine-061",
    "cat": "routine",
    "en": "Can you fix the leak under the sink?",
    "zh": "你能修一下水池下面漏水的地方吗？"
  },
  {
    "id": "routine-062",
    "cat": "routine",
    "en": "The front door lock is a little stiff.",
    "zh": "大门的锁有点发涩。"
  },
  {
    "id": "routine-063",
    "cat": "routine",
    "en": "I think the toilet is running again.",
    "zh": "我觉得马桶又在不停地流水了。"
  },
  {
    "id": "routine-064",
    "cat": "routine",
    "en": "The internet went down for ten minutes.",
    "zh": "网络断了十分钟。"
  },
  {
    "id": "routine-065",
    "cat": "routine",
    "en": "Should we call someone about the heater?",
    "zh": "暖气的事我们要不要找人来看看？"
  },
  {
    "id": "routine-066",
    "cat": "routine",
    "en": "The smoke alarm keeps beeping every minute.",
    "zh": "烟雾报警器每分钟都在响。"
  },
  {
    "id": "routine-067",
    "cat": "routine",
    "en": "I'll grab my keys and head out now.",
    "zh": "我拿上钥匙就出门了。"
  },
  {
    "id": "routine-068",
    "cat": "routine",
    "en": "Did you lock the door when you left?",
    "zh": "你走的时候锁门了吗？"
  },
  {
    "id": "routine-069",
    "cat": "routine",
    "en": "I'm running late; I'll skip breakfast today.",
    "zh": "我要迟到了，今天早饭就不吃了。"
  },
  {
    "id": "routine-070",
    "cat": "routine",
    "en": "The elevator is broken, so take the stairs.",
    "zh": "电梯坏了，走楼梯吧。"
  },
  {
    "id": "routine-071",
    "cat": "routine",
    "en": "Text me when you get to the office.",
    "zh": "到公司给我发个消息。"
  },
  {
    "id": "routine-072",
    "cat": "routine",
    "en": "I forgot my umbrella and it's pouring.",
    "zh": "我忘带伞了，外面正下大雨。"
  },
  {
    "id": "routine-073",
    "cat": "routine",
    "en": "Do you want a ride to the station?",
    "zh": "要不要我送你去车站？"
  },
  {
    "id": "routine-074",
    "cat": "routine",
    "en": "I usually get home around seven on weekdays.",
    "zh": "工作日我一般七点左右到家。"
  },
  {
    "id": "routine-075",
    "cat": "routine",
    "en": "Traffic was terrible on the way back.",
    "zh": "回来路上堵得厉害。"
  },
  {
    "id": "routine-076",
    "cat": "routine",
    "en": "Can you pick up some bread on your way home?",
    "zh": "你回家路上能买点面包吗？"
  },
  {
    "id": "routine-077",
    "cat": "routine",
    "en": "I need to stop at the post office first.",
    "zh": "我得先去一趟邮局。"
  },
  {
    "id": "routine-078",
    "cat": "routine",
    "en": "Let's take the dog for a walk before dinner.",
    "zh": "晚饭前咱们带狗出去走走吧。"
  },
  {
    "id": "routine-079",
    "cat": "routine",
    "en": "The dog keeps barking at the mailman.",
    "zh": "狗一直冲着邮递员叫。"
  },
  {
    "id": "routine-080",
    "cat": "routine",
    "en": "Did you feed the fish this morning?",
    "zh": "你今天早上喂鱼了吗？"
  },
  {
    "id": "routine-081",
    "cat": "routine",
    "en": "I have to change the cat litter tonight.",
    "zh": "我今晚得换猫砂。"
  },
  {
    "id": "routine-082",
    "cat": "routine",
    "en": "The puppy chewed one of my shoes again.",
    "zh": "小狗又咬坏了我一只鞋。"
  },
  {
    "id": "routine-083",
    "cat": "routine",
    "en": "Please let the dog out for a few minutes.",
    "zh": "请把狗放出去待几分钟。"
  },
  {
    "id": "routine-084",
    "cat": "routine",
    "en": "Our neighbor's music is keeping me awake.",
    "zh": "邻居的音乐吵得我睡不着。"
  },
  {
    "id": "routine-085",
    "cat": "routine",
    "en": "I'm going to bed early; I'm exhausted.",
    "zh": "我要早点睡，我太累了。"
  },
  {
    "id": "routine-086",
    "cat": "routine",
    "en": "Could you keep the noise down after ten?",
    "zh": "十点以后能小点声吗？"
  },
  {
    "id": "routine-087",
    "cat": "routine",
    "en": "The kids next door are playing outside.",
    "zh": "隔壁的孩子们在外面玩。"
  },
  {
    "id": "routine-088",
    "cat": "routine",
    "en": "I said hello to the neighbor this morning.",
    "zh": "今天早上我跟邻居打了招呼。"
  },
  {
    "id": "routine-089",
    "cat": "routine",
    "en": "Someone left a package at our door.",
    "zh": "有人在我们门口放了个包裹。"
  },
  {
    "id": "routine-090",
    "cat": "routine",
    "en": "Let's invite the neighbors over this weekend.",
    "zh": "这周末请邻居来家里坐坐吧。"
  },
  {
    "id": "routine-091",
    "cat": "routine",
    "en": "It's already ten; I should turn in.",
    "zh": "都十点了，我该去睡了。"
  },
  {
    "id": "routine-092",
    "cat": "routine",
    "en": "Do you want to watch one more episode?",
    "zh": "你还想再看一集吗？"
  },
  {
    "id": "routine-093",
    "cat": "routine",
    "en": "I'll set my clothes out for tomorrow.",
    "zh": "我把明天要穿的衣服准备好。"
  },
  {
    "id": "routine-094",
    "cat": "routine",
    "en": "Please don't leave the lights on all night.",
    "zh": "请别让灯亮一整晚。"
  },
  {
    "id": "routine-095",
    "cat": "routine",
    "en": "I read for a while before falling asleep.",
    "zh": "我睡前看了一会儿书。"
  },
  {
    "id": "routine-096",
    "cat": "routine",
    "en": "My phone is charging on the nightstand.",
    "zh": "我的手机在床头柜上充电。"
  },
  {
    "id": "routine-097",
    "cat": "routine",
    "en": "Our mailbox is jammed with junk mail.",
    "zh": "我们的邮箱塞满了广告邮件。"
  },
  {
    "id": "routine-098",
    "cat": "routine",
    "en": "I set two alarms so I don't oversleep.",
    "zh": "我设了两个闹钟，免得睡过头。"
  },
  {
    "id": "routine-099",
    "cat": "routine",
    "en": "The weekend is my time to deep clean.",
    "zh": "周末是我做大扫除的时间。"
  },
  {
    "id": "routine-100",
    "cat": "routine",
    "en": "We should get a new mop; this one is falling apart.",
    "zh": "我们该买个新拖把了，这个快散架了。"
  },
  {
    "id": "family-001",
    "cat": "family",
    "en": "My sister is coming over for dinner tonight.",
    "zh": "我姐姐今晚要来家里吃饭。"
  },
  {
    "id": "family-002",
    "cat": "family",
    "en": "Dad always makes pancakes on Sunday mornings.",
    "zh": "爸爸总在周日早上做煎饼。"
  },
  {
    "id": "family-003",
    "cat": "family",
    "en": "Mom, can you help me find my other shoe?",
    "zh": "妈，你能帮我找另一只鞋吗？"
  },
  {
    "id": "family-004",
    "cat": "family",
    "en": "We usually eat dinner together at seven.",
    "zh": "我们通常七点一起吃晚饭。"
  },
  {
    "id": "family-005",
    "cat": "family",
    "en": "Could you set the table while I finish cooking?",
    "zh": "我做完菜之前你能摆好桌子吗？"
  },
  {
    "id": "family-006",
    "cat": "family",
    "en": "My brother borrowed my car again without asking.",
    "zh": "我弟弟又没打招呼就把我车开走了。"
  },
  {
    "id": "family-007",
    "cat": "family",
    "en": "She takes after her grandmother in so many ways.",
    "zh": "她在很多地方像她奶奶。"
  },
  {
    "id": "family-008",
    "cat": "family",
    "en": "We're out of milk, so I'll grab some.",
    "zh": "家里没牛奶了，我去买点。"
  },
  {
    "id": "family-009",
    "cat": "family",
    "en": "Don't forget to take out the trash before bed.",
    "zh": "睡前别忘了倒垃圾。"
  },
  {
    "id": "family-010",
    "cat": "family",
    "en": "Our apartment is too small for a big family dinner.",
    "zh": "我们公寓太小，办不了大家庭聚餐。"
  },
  {
    "id": "family-011",
    "cat": "family",
    "en": "The kids are finally asleep, thank goodness.",
    "zh": "孩子们总算睡了，谢天谢地。"
  },
  {
    "id": "family-012",
    "cat": "family",
    "en": "Can you pick up the kids from school today?",
    "zh": "你今天能去学校接孩子吗？"
  },
  {
    "id": "family-013",
    "cat": "family",
    "en": "He just started walking and he's into everything.",
    "zh": "他刚学会走路，什么都想碰。"
  },
  {
    "id": "family-014",
    "cat": "family",
    "en": "She refuses to eat anything green.",
    "zh": "她死活不肯吃任何绿色的东西。"
  },
  {
    "id": "family-015",
    "cat": "family",
    "en": "We're thinking about signing him up for soccer.",
    "zh": "我们想给他报个足球班。"
  },
  {
    "id": "family-016",
    "cat": "family",
    "en": "My daughter asked me a hundred questions today.",
    "zh": "我女儿今天问了我一百个问题。"
  },
  {
    "id": "family-017",
    "cat": "family",
    "en": "Please put your toys away before grandma arrives.",
    "zh": "奶奶来之前请把玩具收好。"
  },
  {
    "id": "family-018",
    "cat": "family",
    "en": "They grow up so fast, don't they?",
    "zh": "他们长得真快，不是吗？"
  },
  {
    "id": "family-019",
    "cat": "family",
    "en": "I read him a bedtime story every night.",
    "zh": "我每晚都给他读睡前故事。"
  },
  {
    "id": "family-020",
    "cat": "family",
    "en": "The baby kept us up until three in the morning.",
    "zh": "宝宝让我们熬到凌晨三点。"
  },
  {
    "id": "family-021",
    "cat": "family",
    "en": "Honey, do you want to watch a movie tonight?",
    "zh": "亲爱的，今晚想看个电影吗？"
  },
  {
    "id": "family-022",
    "cat": "family",
    "en": "My husband does the dishes, and I cook.",
    "zh": "我丈夫洗碗，我做饭。"
  },
  {
    "id": "family-023",
    "cat": "family",
    "en": "We met at a friend's wedding ten years ago.",
    "zh": "我们十年前在朋友的婚礼上认识。"
  },
  {
    "id": "family-024",
    "cat": "family",
    "en": "She always knows how to cheer me up.",
    "zh": "她总有办法让我开心起来。"
  },
  {
    "id": "family-025",
    "cat": "family",
    "en": "Let's take a walk after dinner, just the two of us.",
    "zh": "晚饭后我们走走吧，就我们俩。"
  },
  {
    "id": "family-026",
    "cat": "family",
    "en": "I'm sorry I snapped at you this morning.",
    "zh": "对不起，我今早对你发脾气了。"
  },
  {
    "id": "family-027",
    "cat": "family",
    "en": "We've been married for almost fifteen years.",
    "zh": "我们结婚快十五年了。"
  },
  {
    "id": "family-028",
    "cat": "family",
    "en": "Would you mind picking up some flowers on your way home?",
    "zh": "你回家路上能买点花吗？"
  },
  {
    "id": "family-029",
    "cat": "family",
    "en": "He surprised me with breakfast in bed.",
    "zh": "他给我做了早餐端到床上，让我很惊喜。"
  },
  {
    "id": "family-030",
    "cat": "family",
    "en": "We don't always agree, but we talk things through.",
    "zh": "我们不是事事都意见一致，但会把话说开。"
  },
  {
    "id": "family-031",
    "cat": "family",
    "en": "My parents are flying in next Thursday.",
    "zh": "我父母下周四飞过来。"
  },
  {
    "id": "family-032",
    "cat": "family",
    "en": "I call my mom every Sunday without fail.",
    "zh": "我每周日都会给我妈打电话，从不间断。"
  },
  {
    "id": "family-033",
    "cat": "family",
    "en": "Dad, do you need help with the grill?",
    "zh": "爸，需要我帮忙弄烧烤架吗？"
  },
  {
    "id": "family-034",
    "cat": "family",
    "en": "My father still fixes everything around the house.",
    "zh": "我父亲还是家里什么东西都能修。"
  },
  {
    "id": "family-035",
    "cat": "family",
    "en": "Mom worries about me more than she should.",
    "zh": "我妈为我操心太多了。"
  },
  {
    "id": "family-036",
    "cat": "family",
    "en": "They've lived in that house for forty years.",
    "zh": "他们在那栋房子里住了四十年。"
  },
  {
    "id": "family-037",
    "cat": "family",
    "en": "I should visit my parents more often.",
    "zh": "我应该多去看看父母。"
  },
  {
    "id": "family-038",
    "cat": "family",
    "en": "My mother taught me how to sew.",
    "zh": "我妈妈教我缝东西。"
  },
  {
    "id": "family-039",
    "cat": "family",
    "en": "How are your parents doing these days?",
    "zh": "你父母最近怎么样？"
  },
  {
    "id": "family-040",
    "cat": "family",
    "en": "He looks just like his dad in that photo.",
    "zh": "照片里他跟他爸长得一模一样。"
  },
  {
    "id": "family-041",
    "cat": "family",
    "en": "My aunt is staying with us for a week.",
    "zh": "我姑姑要来我们家住一周。"
  },
  {
    "id": "family-042",
    "cat": "family",
    "en": "All my cousins are coming to the reunion.",
    "zh": "我所有表兄妹都要来参加聚会。"
  },
  {
    "id": "family-043",
    "cat": "family",
    "en": "My uncle tells the same jokes every year.",
    "zh": "我叔叔每年都讲同样的笑话。"
  },
  {
    "id": "family-044",
    "cat": "family",
    "en": "We're visiting my grandparents this weekend.",
    "zh": "这个周末我们去看祖父母。"
  },
  {
    "id": "family-045",
    "cat": "family",
    "en": "Her nephew just graduated from college.",
    "zh": "她侄子刚从大学毕业。"
  },
  {
    "id": "family-046",
    "cat": "family",
    "en": "My in-laws are surprisingly easy to get along with.",
    "zh": "我公婆出奇地好相处。"
  },
  {
    "id": "family-047",
    "cat": "family",
    "en": "Is your cousin the one who lives in Chicago?",
    "zh": "你表姐是住在芝加哥的那位吗？"
  },
  {
    "id": "family-048",
    "cat": "family",
    "en": "My grandmother makes the best dumplings in the world.",
    "zh": "我奶奶包的饺子是世界上最好吃的。"
  },
  {
    "id": "family-049",
    "cat": "family",
    "en": "The whole family got together for her birthday.",
    "zh": "全家人聚在一起给她过生日。"
  },
  {
    "id": "family-050",
    "cat": "family",
    "en": "My niece loves drawing pictures of our dog.",
    "zh": "我侄女喜欢画我们家的狗。"
  },
  {
    "id": "family-051",
    "cat": "family",
    "en": "We're having a few friends over on Saturday.",
    "zh": "我们周六请几个朋友来家里。"
  },
  {
    "id": "family-052",
    "cat": "family",
    "en": "Do you want to grab a coffee after work?",
    "zh": "下班后想去喝杯咖啡吗？"
  },
  {
    "id": "family-053",
    "cat": "family",
    "en": "It's been way too long since we caught up.",
    "zh": "我们好久没聊过了。"
  },
  {
    "id": "family-054",
    "cat": "family",
    "en": "Let's split the bill this time.",
    "zh": "这次我们平摊吧。"
  },
  {
    "id": "family-055",
    "cat": "family",
    "en": "My best friend and I talk almost every day.",
    "zh": "我和我最好的朋友几乎每天都聊。"
  },
  {
    "id": "family-056",
    "cat": "family",
    "en": "She threw me a surprise party last year.",
    "zh": "去年她给我办了个惊喜派对。"
  },
  {
    "id": "family-057",
    "cat": "family",
    "en": "Come on, one more round of cards!",
    "zh": "来吧，再来一轮牌！"
  },
  {
    "id": "family-058",
    "cat": "family",
    "en": "We stayed up talking until midnight.",
    "zh": "我们聊到半夜才睡。"
  },
  {
    "id": "family-059",
    "cat": "family",
    "en": "He's the friend who always shows up when it matters.",
    "zh": "他是那种关键时刻总会出现的朋友。"
  },
  {
    "id": "family-060",
    "cat": "family",
    "en": "Can I bring anything to the party?",
    "zh": "聚会我能带点什么吗？"
  },
  {
    "id": "family-061",
    "cat": "family",
    "en": "We had a wonderful time at your place last night.",
    "zh": "昨晚在你们家我们过得很开心。"
  },
  {
    "id": "family-062",
    "cat": "family",
    "en": "I'm dropping by your place around six.",
    "zh": "我六点左右去你那儿。"
  },
  {
    "id": "family-063",
    "cat": "family",
    "en": "Go ahead and sit wherever you like.",
    "zh": "随便坐，想坐哪儿都行。"
  },
  {
    "id": "family-064",
    "cat": "family",
    "en": "Should I take my shoes off?",
    "zh": "我需要脱鞋吗？"
  },
  {
    "id": "family-065",
    "cat": "family",
    "en": "We'd love to have you stay for lunch.",
    "zh": "我们很想留你吃午饭。"
  },
  {
    "id": "family-066",
    "cat": "family",
    "en": "Let me know when you get home safe.",
    "zh": "到家了跟我说一声。"
  },
  {
    "id": "family-067",
    "cat": "family",
    "en": "The guest room is all made up for you.",
    "zh": "客房都给你铺好了。"
  },
  {
    "id": "family-068",
    "cat": "family",
    "en": "Sorry the place is a mess right now.",
    "zh": "抱歉家里现在有点乱。"
  },
  {
    "id": "family-069",
    "cat": "family",
    "en": "Thanks for the lovely afternoon.",
    "zh": "谢谢你，我今天下午过得很愉快。"
  },
  {
    "id": "family-070",
    "cat": "family",
    "en": "There's always a place for you here.",
    "zh": "这里永远有你的位置。"
  },
  {
    "id": "family-071",
    "cat": "family",
    "en": "Would you like to join us for dinner Friday?",
    "zh": "周五愿意来跟我们一起吃饭吗？"
  },
  {
    "id": "family-072",
    "cat": "family",
    "en": "We're throwing a barbecue next weekend.",
    "zh": "我们下周末办个烧烤。"
  },
  {
    "id": "family-073",
    "cat": "family",
    "en": "Are you free this Saturday afternoon?",
    "zh": "这周六下午你有空吗？"
  },
  {
    "id": "family-074",
    "cat": "family",
    "en": "I'd love to, but I already have plans.",
    "zh": "我很想去，但我已经有安排了。"
  },
  {
    "id": "family-075",
    "cat": "family",
    "en": "Let me check my calendar and get back to you.",
    "zh": "我看看日程再回复你。"
  },
  {
    "id": "family-076",
    "cat": "family",
    "en": "You should come; it won't be the same without you.",
    "zh": "你得来，没你就不一样了。"
  },
  {
    "id": "family-077",
    "cat": "family",
    "en": "Can I invite a couple of friends too?",
    "zh": "我能再叫几个朋友吗？"
  },
  {
    "id": "family-078",
    "cat": "family",
    "en": "Sorry, I have to take a rain check.",
    "zh": "抱歉，这次去不了，下次吧。"
  },
  {
    "id": "family-079",
    "cat": "family",
    "en": "What time should I show up?",
    "zh": "我该几点到？"
  },
  {
    "id": "family-080",
    "cat": "family",
    "en": "Thanks for thinking of me.",
    "zh": "谢谢你想到我。"
  },
  {
    "id": "family-081",
    "cat": "family",
    "en": "Our neighbors brought over cookies when we moved in.",
    "zh": "我们搬来时邻居送来了饼干。"
  },
  {
    "id": "family-082",
    "cat": "family",
    "en": "Could you turn the music down a little?",
    "zh": "音乐能小点声吗？"
  },
  {
    "id": "family-083",
    "cat": "family",
    "en": "He mows the lawn every other Saturday.",
    "zh": "他每隔一周的周六割一次草坪。"
  },
  {
    "id": "family-084",
    "cat": "family",
    "en": "The lady next door watches our cat when we travel.",
    "zh": "我们出门时隔壁的女士帮我们照看猫。"
  },
  {
    "id": "family-085",
    "cat": "family",
    "en": "We borrowed a ladder from the neighbors.",
    "zh": "我们从邻居那儿借了把梯子。"
  },
  {
    "id": "family-086",
    "cat": "family",
    "en": "Good fences make good neighbors, they say.",
    "zh": "俗话说，好篱笆造就好邻居。"
  },
  {
    "id": "family-087",
    "cat": "family",
    "en": "Did you hear about the new family down the street?",
    "zh": "你听说街那头新搬来的一家人了吗？"
  },
  {
    "id": "family-088",
    "cat": "family",
    "en": "Why don't we ask the neighbors over for a drink?",
    "zh": "不如请邻居过来喝一杯吧？"
  },
  {
    "id": "family-089",
    "cat": "family",
    "en": "I'll water their plants while they're away.",
    "zh": "他们不在时我会帮忙浇花。"
  },
  {
    "id": "family-090",
    "cat": "family",
    "en": "The neighborhood kids play outside every evening.",
    "zh": "小区的孩子们每天晚上都在外面玩。"
  },
  {
    "id": "family-091",
    "cat": "family",
    "en": "Congratulations on your new baby!",
    "zh": "恭喜你们添了小宝宝！"
  },
  {
    "id": "family-092",
    "cat": "family",
    "en": "I heard you got promoted; that's wonderful.",
    "zh": "听说你升职了，太好了。"
  },
  {
    "id": "family-093",
    "cat": "family",
    "en": "Here's a little something for your birthday.",
    "zh": "这是给你的生日小礼物。"
  },
  {
    "id": "family-094",
    "cat": "family",
    "en": "You didn't have to get me anything.",
    "zh": "你不用给我买东西的。"
  },
  {
    "id": "family-095",
    "cat": "family",
    "en": "Thank you so much; I absolutely love it.",
    "zh": "太谢谢你了，我特别喜欢。"
  },
  {
    "id": "family-096",
    "cat": "family",
    "en": "Let's take a group photo before everyone leaves.",
    "zh": "大家走之前我们拍张合影吧。"
  },
  {
    "id": "family-097",
    "cat": "family",
    "en": "Can you scoot in so we all fit?",
    "zh": "你能往里靠靠，让大家都入镜吗？"
  },
  {
    "id": "family-098",
    "cat": "family",
    "en": "You look great in that picture.",
    "zh": "你那张照片很好看。"
  },
  {
    "id": "family-099",
    "cat": "family",
    "en": "I'm here if you ever want to talk.",
    "zh": "你想聊的话我随时都在。"
  },
  {
    "id": "family-100",
    "cat": "family",
    "en": "Let's sit down and talk about yesterday.",
    "zh": "我们坐下来谈谈昨天的事吧。"
  },
  {
    "id": "food-001",
    "cat": "food",
    "en": "Could I get a table for two, please?",
    "zh": "请问有两人桌吗？"
  },
  {
    "id": "food-002",
    "cat": "food",
    "en": "We'd like to see the menu, please.",
    "zh": "我们想看一下菜单。"
  },
  {
    "id": "food-003",
    "cat": "food",
    "en": "What do you recommend for tonight?",
    "zh": "今晚有什么推荐吗？"
  },
  {
    "id": "food-004",
    "cat": "food",
    "en": "I'll have the grilled chicken with a side salad.",
    "zh": "我要烤鸡，配一份沙拉。"
  },
  {
    "id": "food-005",
    "cat": "food",
    "en": "Can I get that without onions?",
    "zh": "那道菜可以不放洋葱吗？"
  },
  {
    "id": "food-006",
    "cat": "food",
    "en": "How spicy is the curry here?",
    "zh": "这里的咖喱有多辣？"
  },
  {
    "id": "food-007",
    "cat": "food",
    "en": "Could we get the check, please?",
    "zh": "可以买单吗？"
  },
  {
    "id": "food-008",
    "cat": "food",
    "en": "Do you have any vegetarian options?",
    "zh": "你们有素食选择吗？"
  },
  {
    "id": "food-009",
    "cat": "food",
    "en": "I'm allergic to peanuts, so please check the sauce.",
    "zh": "我对花生过敏，请确认一下酱料。"
  },
  {
    "id": "food-010",
    "cat": "food",
    "en": "Could you box up the leftovers for me?",
    "zh": "能帮我把剩菜打包吗？"
  },
  {
    "id": "food-011",
    "cat": "food",
    "en": "This soup tastes a little bland to me.",
    "zh": "这汤对我来说有点淡。"
  },
  {
    "id": "food-012",
    "cat": "food",
    "en": "Could I get a refill on my coffee?",
    "zh": "能给我续杯咖啡吗？"
  },
  {
    "id": "food-013",
    "cat": "food",
    "en": "Is the tip already included in the bill?",
    "zh": "小费已经算在账单里了吗？"
  },
  {
    "id": "food-014",
    "cat": "food",
    "en": "We need one more minute to decide.",
    "zh": "我们还需要一分钟再决定。"
  },
  {
    "id": "food-015",
    "cat": "food",
    "en": "Can we split the bill three ways?",
    "zh": "我们可以三个人分摊账单吗？"
  },
  {
    "id": "food-016",
    "cat": "food",
    "en": "I'd like a large iced latte with oat milk.",
    "zh": "我要一杯大杯燕麦奶冰拿铁。"
  },
  {
    "id": "food-017",
    "cat": "food",
    "en": "Could you make that decaf, please?",
    "zh": "那杯能做成无咖啡因的吗？"
  },
  {
    "id": "food-018",
    "cat": "food",
    "en": "Do you have any dairy-free milk options?",
    "zh": "有不含乳制品的奶吗？"
  },
  {
    "id": "food-019",
    "cat": "food",
    "en": "Can I get my drink to go?",
    "zh": "我的饮料可以打包带走吗？"
  },
  {
    "id": "food-020",
    "cat": "food",
    "en": "What's your most popular drink?",
    "zh": "你们最受欢迎的饮品是什么？"
  },
  {
    "id": "food-021",
    "cat": "food",
    "en": "Could I have an extra shot of espresso?",
    "zh": "能多加一份浓缩咖啡吗？"
  },
  {
    "id": "food-022",
    "cat": "food",
    "en": "Is there a student discount on coffee?",
    "zh": "咖啡有学生折扣吗？"
  },
  {
    "id": "food-023",
    "cat": "food",
    "en": "Excuse me, where can I find the olive oil?",
    "zh": "打扰一下，橄榄油在哪里？"
  },
  {
    "id": "food-024",
    "cat": "food",
    "en": "Do you carry fresh basil in this store?",
    "zh": "这家店有新鲜的罗勒吗？"
  },
  {
    "id": "food-025",
    "cat": "food",
    "en": "How much is this per pound?",
    "zh": "这个每磅多少钱？"
  },
  {
    "id": "food-026",
    "cat": "food",
    "en": "Are these peaches ripe right now?",
    "zh": "这些桃子现在熟了吗？"
  },
  {
    "id": "food-027",
    "cat": "food",
    "en": "I'm just looking, thanks.",
    "zh": "我只是随便看看，谢谢。"
  },
  {
    "id": "food-028",
    "cat": "food",
    "en": "Could you help me reach that top shelf?",
    "zh": "能帮我拿一下最上层架子上的东西吗？"
  },
  {
    "id": "food-029",
    "cat": "food",
    "en": "Is this yogurt on sale this week?",
    "zh": "这酸奶这周特价吗？"
  },
  {
    "id": "food-030",
    "cat": "food",
    "en": "Where's the frozen food section?",
    "zh": "冷冻食品区在哪里？"
  },
  {
    "id": "food-031",
    "cat": "food",
    "en": "Do you have a loyalty card program?",
    "zh": "你们有会员卡计划吗？"
  },
  {
    "id": "food-032",
    "cat": "food",
    "en": "Can I get a rain check on this item?",
    "zh": "这件商品要是卖完了，能帮我登记一下，到货后按这个价买吗？"
  },
  {
    "id": "food-033",
    "cat": "food",
    "en": "This milk is past its expiration date.",
    "zh": "这牛奶已经过期了。"
  },
  {
    "id": "food-034",
    "cat": "food",
    "en": "Could I get half a pound of sliced turkey?",
    "zh": "能给我半磅火鸡片吗？"
  },
  {
    "id": "food-035",
    "cat": "food",
    "en": "Which aisle has the canned tomatoes?",
    "zh": "罐装番茄在哪排货架？"
  },
  {
    "id": "food-036",
    "cat": "food",
    "en": "Do you sell fresh bread in the bakery?",
    "zh": "面包房卖新鲜面包吗？"
  },
  {
    "id": "food-037",
    "cat": "food",
    "en": "Is there a limit on how many I can buy?",
    "zh": "这个限购多少？"
  },
  {
    "id": "food-038",
    "cat": "food",
    "en": "How much do these cost altogether?",
    "zh": "这些加起来多少钱？"
  },
  {
    "id": "food-039",
    "cat": "food",
    "en": "That seems a little expensive to me.",
    "zh": "我觉得这个有点贵。"
  },
  {
    "id": "food-040",
    "cat": "food",
    "en": "Is the price tag on the wrong shelf?",
    "zh": "价签是不是放错货架了？"
  },
  {
    "id": "food-041",
    "cat": "food",
    "en": "Could you check the price for me?",
    "zh": "能帮我查一下价格吗？"
  },
  {
    "id": "food-042",
    "cat": "food",
    "en": "Do you price match with other stores?",
    "zh": "你们会和别家店比价吗？"
  },
  {
    "id": "food-043",
    "cat": "food",
    "en": "That's cheaper than I expected.",
    "zh": "这比我预想的便宜。"
  },
  {
    "id": "food-044",
    "cat": "food",
    "en": "I'd like to pay with my credit card.",
    "zh": "我想用信用卡付款。"
  },
  {
    "id": "food-045",
    "cat": "food",
    "en": "Do you accept mobile payments here?",
    "zh": "这里可以用手机支付吗？"
  },
  {
    "id": "food-046",
    "cat": "food",
    "en": "Could I get cash back with this purchase?",
    "zh": "这次购物能顺便取点现金吗？"
  },
  {
    "id": "food-047",
    "cat": "food",
    "en": "Can I have a bag for these, please?",
    "zh": "能给我一个袋子吗？"
  },
  {
    "id": "food-048",
    "cat": "food",
    "en": "Would you like a receipt in the bag?",
    "zh": "收据需要放进袋子里吗？"
  },
  {
    "id": "food-049",
    "cat": "food",
    "en": "There's a mistake on my receipt.",
    "zh": "我的收据上有个错误。"
  },
  {
    "id": "food-050",
    "cat": "food",
    "en": "Could you scan this coupon for me?",
    "zh": "能帮我扫一下这张优惠券吗？"
  },
  {
    "id": "food-051",
    "cat": "food",
    "en": "I forgot my reusable bags at home.",
    "zh": "我把环保袋忘在家里了。"
  },
  {
    "id": "food-052",
    "cat": "food",
    "en": "I'd like to place an order for pickup.",
    "zh": "我想下一个到店自取的订单。"
  },
  {
    "id": "food-053",
    "cat": "food",
    "en": "How long will the delivery take?",
    "zh": "外卖要多久送到？"
  },
  {
    "id": "food-054",
    "cat": "food",
    "en": "Can you leave the food at the front door?",
    "zh": "能把餐放在门口吗？"
  },
  {
    "id": "food-055",
    "cat": "food",
    "en": "Do you deliver to this address?",
    "zh": "你们送这个地址吗？"
  },
  {
    "id": "food-056",
    "cat": "food",
    "en": "I think my order is missing a drink.",
    "zh": "我的订单好像少了一杯饮料。"
  },
  {
    "id": "food-057",
    "cat": "food",
    "en": "Could I change my delivery address, please?",
    "zh": "我能改一下送货地址吗？"
  },
  {
    "id": "food-058",
    "cat": "food",
    "en": "The food arrived cold and soggy.",
    "zh": "送来的食物又凉又湿软。"
  },
  {
    "id": "food-059",
    "cat": "food",
    "en": "Can I cancel my order before it's prepared?",
    "zh": "能在做好之前取消订单吗？"
  },
  {
    "id": "food-060",
    "cat": "food",
    "en": "Please make sure there are extra napkins.",
    "zh": "请务必多放点餐巾纸。"
  },
  {
    "id": "food-061",
    "cat": "food",
    "en": "Is there a delivery fee for this order?",
    "zh": "这单收配送费吗？"
  },
  {
    "id": "food-062",
    "cat": "food",
    "en": "I prefer my steak medium rare.",
    "zh": "我的牛排要三分熟。"
  },
  {
    "id": "food-063",
    "cat": "food",
    "en": "I'm not a big fan of cilantro.",
    "zh": "我不太喜欢香菜。"
  },
  {
    "id": "food-064",
    "cat": "food",
    "en": "Could you go easy on the salt?",
    "zh": "盐可以少放一点吗？"
  },
  {
    "id": "food-065",
    "cat": "food",
    "en": "I like my coffee with just a splash of milk.",
    "zh": "我喝咖啡只加一点点牛奶。"
  },
  {
    "id": "food-066",
    "cat": "food",
    "en": "This dessert is way too sweet for me.",
    "zh": "这甜点对我来说太甜了。"
  },
  {
    "id": "food-067",
    "cat": "food",
    "en": "I'd rather have water than soda.",
    "zh": "我宁愿喝水，也不喝汽水。"
  },
  {
    "id": "food-068",
    "cat": "food",
    "en": "Does this dish contain any MSG?",
    "zh": "这道菜含味精吗？"
  },
  {
    "id": "food-069",
    "cat": "food",
    "en": "I can't eat gluten, so I need to be careful.",
    "zh": "我不能吃麸质，得小心一点。"
  },
  {
    "id": "food-070",
    "cat": "food",
    "en": "Is there pork in the dumplings?",
    "zh": "这饺子里有猪肉吗？"
  },
  {
    "id": "food-071",
    "cat": "food",
    "en": "I have a severe shellfish allergy.",
    "zh": "我对贝类严重过敏。"
  },
  {
    "id": "food-072",
    "cat": "food",
    "en": "Could you tell the kitchen about my allergy?",
    "zh": "能把我过敏的情况告诉厨房吗？"
  },
  {
    "id": "food-073",
    "cat": "food",
    "en": "Is this sauce made with sesame oil?",
    "zh": "这酱料是用香油做的吗？"
  },
  {
    "id": "food-074",
    "cat": "food",
    "en": "I need to avoid nuts completely.",
    "zh": "我完全不能碰坚果。"
  },
  {
    "id": "food-075",
    "cat": "food",
    "en": "Does the bread contain any eggs?",
    "zh": "这面包含鸡蛋吗？"
  },
  {
    "id": "food-076",
    "cat": "food",
    "en": "I'm going to make pasta for dinner tonight.",
    "zh": "我今晚打算做意面当晚饭。"
  },
  {
    "id": "food-077",
    "cat": "food",
    "en": "Could you pass me the salt shaker?",
    "zh": "能把盐瓶递给我吗？"
  },
  {
    "id": "food-078",
    "cat": "food",
    "en": "How long should I boil these eggs?",
    "zh": "这些鸡蛋要煮多久？"
  },
  {
    "id": "food-079",
    "cat": "food",
    "en": "The recipe calls for two cups of flour.",
    "zh": "这个食谱需要两杯面粉。"
  },
  {
    "id": "food-080",
    "cat": "food",
    "en": "Let's order in instead of cooking tonight.",
    "zh": "今晚别做饭了，点外卖吧。"
  },
  {
    "id": "food-081",
    "cat": "food",
    "en": "I burned the toast again this morning.",
    "zh": "今天早上我又把吐司烤糊了。"
  },
  {
    "id": "food-082",
    "cat": "food",
    "en": "Do we have any garlic left in the fridge?",
    "zh": "冰箱里还有大蒜吗？"
  },
  {
    "id": "food-083",
    "cat": "food",
    "en": "Stir the soup so it doesn't stick.",
    "zh": "搅一搅汤，免得粘锅。"
  },
  {
    "id": "food-084",
    "cat": "food",
    "en": "Can you chop the onions while I heat the pan?",
    "zh": "我热锅的时候你能切洋葱吗？"
  },
  {
    "id": "food-085",
    "cat": "food",
    "en": "This chicken needs another ten minutes in the oven.",
    "zh": "这鸡肉还得再烤十分钟。"
  },
  {
    "id": "food-086",
    "cat": "food",
    "en": "I'm trying a new recipe for beef stew.",
    "zh": "我在试一个新的炖牛肉食谱。"
  },
  {
    "id": "food-087",
    "cat": "food",
    "en": "I'd like to return this shirt, please.",
    "zh": "我想退这件衬衫。"
  },
  {
    "id": "food-088",
    "cat": "food",
    "en": "Can I exchange this for a larger size?",
    "zh": "我能换成大一号的吗？"
  },
  {
    "id": "food-089",
    "cat": "food",
    "en": "It doesn't fit, so I need a refund.",
    "zh": "这件不合身，我需要退款。"
  },
  {
    "id": "food-090",
    "cat": "food",
    "en": "What's your return policy on sale items?",
    "zh": "打折商品的退货政策是什么？"
  },
  {
    "id": "food-091",
    "cat": "food",
    "en": "The zipper broke after one wear.",
    "zh": "拉链穿了一次就坏了。"
  },
  {
    "id": "food-092",
    "cat": "food",
    "en": "Could I get store credit instead of a refund?",
    "zh": "能退成店内消费额度，而不是退款吗？"
  },
  {
    "id": "food-093",
    "cat": "food",
    "en": "Where's the fitting room, please?",
    "zh": "请问试衣间在哪里？"
  },
  {
    "id": "food-094",
    "cat": "food",
    "en": "Do you have this in a medium?",
    "zh": "这件有中号的吗？"
  },
  {
    "id": "food-095",
    "cat": "food",
    "en": "These jeans are too tight around the waist.",
    "zh": "这条牛仔裤腰部太紧了。"
  },
  {
    "id": "food-096",
    "cat": "food",
    "en": "I'd like to try these shoes on.",
    "zh": "我想试穿这双鞋。"
  },
  {
    "id": "food-097",
    "cat": "food",
    "en": "This dress looks great on you.",
    "zh": "这条裙子你穿很好看。"
  },
  {
    "id": "food-098",
    "cat": "food",
    "en": "Do you have this style in another color?",
    "zh": "这款有别的颜色吗？"
  },
  {
    "id": "food-099",
    "cat": "food",
    "en": "Is this item eligible for the discount?",
    "zh": "这件商品能享受折扣吗？"
  },
  {
    "id": "food-100",
    "cat": "food",
    "en": "Could you apply my coupon to this order?",
    "zh": "能帮我把优惠券用到这单上吗？"
  },
  {
    "id": "travel-001",
    "cat": "travel",
    "en": "Excuse me, how do I get to the train station?",
    "zh": "打扰一下，请问火车站怎么走？"
  },
  {
    "id": "travel-002",
    "cat": "travel",
    "en": "Is this the right platform for the airport express?",
    "zh": "这是去机场快线的站台吗？"
  },
  {
    "id": "travel-003",
    "cat": "travel",
    "en": "You can take the number 12 bus downtown.",
    "zh": "你可以坐12路公交车去市中心。"
  },
  {
    "id": "travel-004",
    "cat": "travel",
    "en": "Does this bus stop near the museum?",
    "zh": "这趟车在博物馆附近停吗？"
  },
  {
    "id": "travel-005",
    "cat": "travel",
    "en": "I think I'm lost, could you help me out?",
    "zh": "我好像迷路了，你能帮我一下吗？"
  },
  {
    "id": "travel-006",
    "cat": "travel",
    "en": "Just go straight and turn left at the light.",
    "zh": "一直往前走，在红绿灯那儿左转。"
  },
  {
    "id": "travel-007",
    "cat": "travel",
    "en": "How far is it from here on foot?",
    "zh": "从这里走过去有多远？"
  },
  {
    "id": "travel-008",
    "cat": "travel",
    "en": "It's about a ten-minute walk from here.",
    "zh": "从这儿走大概十分钟。"
  },
  {
    "id": "travel-009",
    "cat": "travel",
    "en": "Which subway line goes to Times Square?",
    "zh": "哪条地铁线到时代广场？"
  },
  {
    "id": "travel-010",
    "cat": "travel",
    "en": "You need to transfer at the next station.",
    "zh": "你需要在下一站换乘。"
  },
  {
    "id": "travel-011",
    "cat": "travel",
    "en": "Could you tell me where the nearest subway entrance is?",
    "zh": "能告诉我最近的地铁入口在哪儿吗？"
  },
  {
    "id": "travel-012",
    "cat": "travel",
    "en": "I'll take a cab if it starts raining.",
    "zh": "要是下雨我就打车。"
  },
  {
    "id": "travel-013",
    "cat": "travel",
    "en": "Please drop me off at the main entrance.",
    "zh": "请把我送到正门。"
  },
  {
    "id": "travel-014",
    "cat": "travel",
    "en": "How much is the fare to the airport?",
    "zh": "到机场的车费是多少？"
  },
  {
    "id": "travel-015",
    "cat": "travel",
    "en": "Can you pull over right after the bridge?",
    "zh": "过了桥能靠边停一下吗？"
  },
  {
    "id": "travel-016",
    "cat": "travel",
    "en": "The traffic is terrible during rush hour.",
    "zh": "高峰期交通特别堵。"
  },
  {
    "id": "travel-017",
    "cat": "travel",
    "en": "I usually ride my bike to work in summer.",
    "zh": "夏天我一般骑自行车上班。"
  },
  {
    "id": "travel-018",
    "cat": "travel",
    "en": "Where can I park my car around here?",
    "zh": "这附近哪儿能停车？"
  },
  {
    "id": "travel-019",
    "cat": "travel",
    "en": "You can't park here, it's a tow-away zone.",
    "zh": "这儿不能停车，会被拖走的。"
  },
  {
    "id": "travel-020",
    "cat": "travel",
    "en": "I need to fill up the tank before we leave.",
    "zh": "出发前我得把油加满。"
  },
  {
    "id": "travel-021",
    "cat": "travel",
    "en": "Is there a gas station close to the highway?",
    "zh": "高速附近有加油站吗？"
  },
  {
    "id": "travel-022",
    "cat": "travel",
    "en": "Check the oil and the tire pressure, please.",
    "zh": "请检查一下机油和轮胎气压。"
  },
  {
    "id": "travel-023",
    "cat": "travel",
    "en": "My car won't start, so I'm calling a tow truck.",
    "zh": "我的车打不着火，所以我叫了拖车。"
  },
  {
    "id": "travel-024",
    "cat": "travel",
    "en": "Do you have change for the parking meter?",
    "zh": "你有停车计时器用的零钱吗？"
  },
  {
    "id": "travel-025",
    "cat": "travel",
    "en": "The parking garage closes at midnight on weekends.",
    "zh": "这个停车库周末半夜关门。"
  },
  {
    "id": "travel-026",
    "cat": "travel",
    "en": "I got a parking ticket downtown this morning.",
    "zh": "今天早上我在市中心吃了张停车罚单。"
  },
  {
    "id": "travel-027",
    "cat": "travel",
    "en": "We should leave early to beat the traffic.",
    "zh": "我们早点出发吧，免得堵车。"
  },
  {
    "id": "travel-028",
    "cat": "travel",
    "en": "How long does it take to get there by train?",
    "zh": "坐火车到那儿要多久？"
  },
  {
    "id": "travel-029",
    "cat": "travel",
    "en": "The next train arrives in about five minutes.",
    "zh": "下一班火车大约五分钟后到。"
  },
  {
    "id": "travel-030",
    "cat": "travel",
    "en": "Please stand behind the yellow line.",
    "zh": "请站在黄线后面。"
  },
  {
    "id": "travel-031",
    "cat": "travel",
    "en": "Do I need to tap my card when I get off?",
    "zh": "下车时需要刷一次卡吗？"
  },
  {
    "id": "travel-032",
    "cat": "travel",
    "en": "This train is packed, let's wait for the next one.",
    "zh": "这趟车太挤了，我们等下一班吧。"
  },
  {
    "id": "travel-033",
    "cat": "travel",
    "en": "Could you move over a little, please?",
    "zh": "能麻烦你稍微挪一下吗？"
  },
  {
    "id": "travel-034",
    "cat": "travel",
    "en": "I missed my stop because I fell asleep.",
    "zh": "我睡着了，坐过站了。"
  },
  {
    "id": "travel-035",
    "cat": "travel",
    "en": "Is anyone sitting here?",
    "zh": "这儿有人坐吗？"
  },
  {
    "id": "travel-036",
    "cat": "travel",
    "en": "What's the cheapest way to get to the airport?",
    "zh": "去机场最便宜的方式是什么？"
  },
  {
    "id": "travel-037",
    "cat": "travel",
    "en": "I'd like a window seat, please.",
    "zh": "我想要个靠窗的座位。"
  },
  {
    "id": "travel-038",
    "cat": "travel",
    "en": "Can I check this bag through to my final destination?",
    "zh": "这个包能直接托运到我的最终目的地吗？"
  },
  {
    "id": "travel-039",
    "cat": "travel",
    "en": "How many bags are you checking today?",
    "zh": "您今天要托运几件行李？"
  },
  {
    "id": "travel-040",
    "cat": "travel",
    "en": "Your gate is B12, and boarding starts at six.",
    "zh": "您的登机口是B12，六点开始登机。"
  },
  {
    "id": "travel-041",
    "cat": "travel",
    "en": "Please take out your laptop and liquids.",
    "zh": "请把笔记本电脑和液体拿出来。"
  },
  {
    "id": "travel-042",
    "cat": "travel",
    "en": "Do I need to take off my shoes at security?",
    "zh": "安检的时候需要脱鞋吗？"
  },
  {
    "id": "travel-043",
    "cat": "travel",
    "en": "I'm sorry, but your bag is over the weight limit.",
    "zh": "不好意思，您的行李超重了。"
  },
  {
    "id": "travel-044",
    "cat": "travel",
    "en": "Can I bring this water bottle through security?",
    "zh": "这瓶水能带过安检吗？"
  },
  {
    "id": "travel-045",
    "cat": "travel",
    "en": "My flight has been delayed by two hours.",
    "zh": "我的航班延误了两个小时。"
  },
  {
    "id": "travel-046",
    "cat": "travel",
    "en": "Is there a later flight to Chicago tonight?",
    "zh": "今晚还有更晚去芝加哥的航班吗？"
  },
  {
    "id": "travel-047",
    "cat": "travel",
    "en": "I'd like to change my return date, please.",
    "zh": "我想改一下回程日期。"
  },
  {
    "id": "travel-048",
    "cat": "travel",
    "en": "Is there a fee for changing the ticket?",
    "zh": "改签机票要手续费吗？"
  },
  {
    "id": "travel-049",
    "cat": "travel",
    "en": "Where do I pick up my checked luggage?",
    "zh": "我去哪儿取托运的行李？"
  },
  {
    "id": "travel-050",
    "cat": "travel",
    "en": "My suitcase didn't come out on the belt.",
    "zh": "我的行李箱没从传送带上出来。"
  },
  {
    "id": "travel-051",
    "cat": "travel",
    "en": "I need to report a lost bag, please.",
    "zh": "我要报失一件行李。"
  },
  {
    "id": "travel-052",
    "cat": "travel",
    "en": "Here's my baggage claim tag and my ticket.",
    "zh": "这是我的行李牌和机票。"
  },
  {
    "id": "travel-053",
    "cat": "travel",
    "en": "Will the airline deliver my bag to the hotel?",
    "zh": "航空公司会把行李送到酒店吗？"
  },
  {
    "id": "travel-054",
    "cat": "travel",
    "en": "I have a reservation under the name Wang.",
    "zh": "我订了房，姓王。"
  },
  {
    "id": "travel-055",
    "cat": "travel",
    "en": "Could I see your ID and a credit card?",
    "zh": "能看一下您的身份证件和信用卡吗？"
  },
  {
    "id": "travel-056",
    "cat": "travel",
    "en": "Is breakfast included in the room rate?",
    "zh": "房费里包含早餐吗？"
  },
  {
    "id": "travel-057",
    "cat": "travel",
    "en": "What time is check-out tomorrow morning?",
    "zh": "明天早上几点退房？"
  },
  {
    "id": "travel-058",
    "cat": "travel",
    "en": "Could I have a late check-out, please?",
    "zh": "我可以晚一点退房吗？"
  },
  {
    "id": "travel-059",
    "cat": "travel",
    "en": "The air conditioner in my room isn't working.",
    "zh": "我房间的空调坏了。"
  },
  {
    "id": "travel-060",
    "cat": "travel",
    "en": "Could you send someone up to fix it?",
    "zh": "能派个人上来修一下吗？"
  },
  {
    "id": "travel-061",
    "cat": "travel",
    "en": "I'd like to check out and settle my bill.",
    "zh": "我想退房，把账结了。"
  },
  {
    "id": "travel-062",
    "cat": "travel",
    "en": "Can I leave my bags here until this afternoon?",
    "zh": "我可以把行李寄放到今天下午吗？"
  },
  {
    "id": "travel-063",
    "cat": "travel",
    "en": "Do you have a map of the city center?",
    "zh": "你有市中心的地图吗？"
  },
  {
    "id": "travel-064",
    "cat": "travel",
    "en": "What's the best way to see the old town?",
    "zh": "看老城区最好的方式是什么？"
  },
  {
    "id": "travel-065",
    "cat": "travel",
    "en": "Are there any good restaurants near the hotel?",
    "zh": "酒店附近有什么好吃的餐馆吗？"
  },
  {
    "id": "travel-066",
    "cat": "travel",
    "en": "How much does a guided tour cost?",
    "zh": "有导游讲解的游览要多少钱？"
  },
  {
    "id": "travel-067",
    "cat": "travel",
    "en": "I'd like two tickets for the afternoon show.",
    "zh": "我想要两张下午场的票。"
  },
  {
    "id": "travel-068",
    "cat": "travel",
    "en": "Is the museum open on Monday mornings?",
    "zh": "博物馆周一上午开门吗？"
  },
  {
    "id": "travel-069",
    "cat": "travel",
    "en": "We got here too late, the palace is closed.",
    "zh": "我们到得太晚了，宫殿已经关门了。"
  },
  {
    "id": "travel-070",
    "cat": "travel",
    "en": "Can we skip the line with these tickets?",
    "zh": "有这些票我们可以不排队吗？"
  },
  {
    "id": "travel-071",
    "cat": "travel",
    "en": "Let's take a picture in front of the fountain.",
    "zh": "我们在喷泉前面拍张照吧。"
  },
  {
    "id": "travel-072",
    "cat": "travel",
    "en": "Excuse me, could you take a photo of us?",
    "zh": "打扰一下，能帮我们拍张照吗？"
  },
  {
    "id": "travel-073",
    "cat": "travel",
    "en": "Where can I rent a car for three days?",
    "zh": "哪儿能租三天车？"
  },
  {
    "id": "travel-074",
    "cat": "travel",
    "en": "I'd like a compact car with automatic transmission.",
    "zh": "我想要一辆自动挡的小型车。"
  },
  {
    "id": "travel-075",
    "cat": "travel",
    "en": "Does the rental include insurance and a GPS?",
    "zh": "租金包含保险和导航吗？"
  },
  {
    "id": "travel-076",
    "cat": "travel",
    "en": "Do I need to return the car with a full tank?",
    "zh": "还车的时候需要加满油吗？"
  },
  {
    "id": "travel-077",
    "cat": "travel",
    "en": "There's a scratch on the bumper, let's make a note of it.",
    "zh": "保险杠上有道划痕，我们记一下吧。"
  },
  {
    "id": "travel-078",
    "cat": "travel",
    "en": "What should I do if the car breaks down?",
    "zh": "车要是坏了该怎么办？"
  },
  {
    "id": "travel-079",
    "cat": "travel",
    "en": "Can I drop the car off at the airport?",
    "zh": "我可以在机场还车吗？"
  },
  {
    "id": "travel-080",
    "cat": "travel",
    "en": "The driver is waiting for us outside the terminal.",
    "zh": "司机在航站楼外面等我们。"
  },
  {
    "id": "travel-081",
    "cat": "travel",
    "en": "Could you turn on the meter, please?",
    "zh": "请打表。"
  },
  {
    "id": "travel-082",
    "cat": "travel",
    "en": "I'll pay with a card if that's okay.",
    "zh": "可以的话我刷卡。"
  },
  {
    "id": "travel-083",
    "cat": "travel",
    "en": "Can you recommend a good route to avoid traffic?",
    "zh": "能推荐一条避开堵车的路线吗？"
  },
  {
    "id": "travel-084",
    "cat": "travel",
    "en": "We're in a hurry, can you go a little faster?",
    "zh": "我们赶时间，能开快一点吗？"
  },
  {
    "id": "travel-085",
    "cat": "travel",
    "en": "This address is wrong, so let me check the map.",
    "zh": "这个地址不对，我查一下地图。"
  },
  {
    "id": "travel-086",
    "cat": "travel",
    "en": "Is it okay to leave the luggage in the trunk?",
    "zh": "行李放在后备箱里可以吗？"
  },
  {
    "id": "travel-087",
    "cat": "travel",
    "en": "How often does the ferry run on weekends?",
    "zh": "渡轮周末多久一班？"
  },
  {
    "id": "travel-088",
    "cat": "travel",
    "en": "Two round-trip tickets to Boston, please.",
    "zh": "请给我两张去波士顿的往返票。"
  },
  {
    "id": "travel-089",
    "cat": "travel",
    "en": "Which track does the express leave from?",
    "zh": "快车从哪个站台发车？"
  },
  {
    "id": "travel-090",
    "cat": "travel",
    "en": "Can I get an aisle seat instead?",
    "zh": "能换成靠过道的座位吗？"
  },
  {
    "id": "travel-091",
    "cat": "travel",
    "en": "What time does boarding begin for this flight?",
    "zh": "这趟航班几点开始登机？"
  },
  {
    "id": "travel-092",
    "cat": "travel",
    "en": "My connecting flight leaves in forty minutes.",
    "zh": "我的转机航班四十分钟后起飞。"
  },
  {
    "id": "travel-093",
    "cat": "travel",
    "en": "Where is the nearest restroom in this terminal?",
    "zh": "这个航站楼里最近的洗手间在哪儿？"
  },
  {
    "id": "travel-094",
    "cat": "travel",
    "en": "Is there a place to charge my phone here?",
    "zh": "这附近有地方给手机充电吗？"
  },
  {
    "id": "travel-095",
    "cat": "travel",
    "en": "The hotel shuttle picks guests up every half hour.",
    "zh": "酒店班车每半小时接一次客人。"
  },
  {
    "id": "travel-096",
    "cat": "travel",
    "en": "I left my passport in the hotel safe.",
    "zh": "我把护照落在酒店保险箱里了。"
  },
  {
    "id": "travel-097",
    "cat": "travel",
    "en": "Could you call a taxi for me, please?",
    "zh": "能帮我叫辆出租车吗？"
  },
  {
    "id": "travel-098",
    "cat": "travel",
    "en": "Thanks for the ride, and have a good day.",
    "zh": "谢谢你载我，祝你今天愉快！"
  },
  {
    "id": "travel-099",
    "cat": "travel",
    "en": "How do I pay for the bus without exact change?",
    "zh": "没有零钱的话，公交费怎么付？"
  },
  {
    "id": "travel-100",
    "cat": "travel",
    "en": "The subway is much faster than taking a taxi.",
    "zh": "坐地铁比打车快多了。"
  },
  {
    "id": "work-001",
    "cat": "work",
    "en": "Can we move the meeting to Thursday afternoon?",
    "zh": "我们能把会议改到周四下午吗？"
  },
  {
    "id": "work-002",
    "cat": "work",
    "en": "I'll send you the updated report by noon.",
    "zh": "我中午前会把更新后的报告发给你。"
  },
  {
    "id": "work-003",
    "cat": "work",
    "en": "Could you please copy me on that email?",
    "zh": "能不能把那封邮件抄送我一下？"
  },
  {
    "id": "work-004",
    "cat": "work",
    "en": "Let's go over the agenda before the call.",
    "zh": "我们在通话前过一遍议程吧。"
  },
  {
    "id": "work-005",
    "cat": "work",
    "en": "I'm not sure I follow your last point.",
    "zh": "我不太确定有没有听懂你最后说的那一点。"
  },
  {
    "id": "work-006",
    "cat": "work",
    "en": "Do you have a minute to talk about the budget?",
    "zh": "你有空聊一下预算的事吗？"
  },
  {
    "id": "work-007",
    "cat": "work",
    "en": "She's out of the office until next Monday.",
    "zh": "她下周一之前不在办公室。"
  },
  {
    "id": "work-008",
    "cat": "work",
    "en": "Please keep me posted on the project status.",
    "zh": "请随时告知我项目进展。"
  },
  {
    "id": "work-009",
    "cat": "work",
    "en": "I'll loop in the design team on this thread.",
    "zh": "我会把设计团队拉进这个邮件讨论串。"
  },
  {
    "id": "work-010",
    "cat": "work",
    "en": "Can you forward me the meeting notes?",
    "zh": "你能把会议记录转发给我吗？"
  },
  {
    "id": "work-011",
    "cat": "work",
    "en": "Let's schedule a quick check-in for tomorrow morning.",
    "zh": "我们安排明天上午快速碰个面吧。"
  },
  {
    "id": "work-012",
    "cat": "work",
    "en": "I'd like to request a day off next Friday.",
    "zh": "我想请下周五一天假。"
  },
  {
    "id": "work-013",
    "cat": "work",
    "en": "Would it be okay if I worked from home?",
    "zh": "我居家办公可以吗？"
  },
  {
    "id": "work-014",
    "cat": "work",
    "en": "I need to leave early for a doctor's appointment.",
    "zh": "我得早点走，因为约了医生。"
  },
  {
    "id": "work-015",
    "cat": "work",
    "en": "Thank you for covering for me yesterday.",
    "zh": "谢谢你昨天替我顶班。"
  },
  {
    "id": "work-016",
    "cat": "work",
    "en": "Who's taking minutes at today's meeting?",
    "zh": "今天谁做会议记录？"
  },
  {
    "id": "work-017",
    "cat": "work",
    "en": "Could we push the deadline back by two days?",
    "zh": "我们能把截止日期往后推两天吗？"
  },
  {
    "id": "work-018",
    "cat": "work",
    "en": "I think we should revisit this decision later.",
    "zh": "我觉得这个决定我们以后应该再讨论一下。"
  },
  {
    "id": "work-019",
    "cat": "work",
    "en": "Here's the summary of what we agreed on.",
    "zh": "这是我们达成一致的要点总结。"
  },
  {
    "id": "work-020",
    "cat": "work",
    "en": "Please make sure the file is saved correctly.",
    "zh": "请确保文件保存正确。"
  },
  {
    "id": "work-021",
    "cat": "work",
    "en": "Let me walk you through the new process.",
    "zh": "我来带你走一遍新流程。"
  },
  {
    "id": "work-022",
    "cat": "work",
    "en": "I've attached the proposal for your review.",
    "zh": "我附上了方案，供你审阅。"
  },
  {
    "id": "work-023",
    "cat": "work",
    "en": "Could you send that over when you get a chance?",
    "zh": "你有空的时候能把它发过来吗？"
  },
  {
    "id": "work-024",
    "cat": "work",
    "en": "I'm calling to confirm our appointment on Tuesday.",
    "zh": "我打电话来确认我们周二的预约。"
  },
  {
    "id": "work-025",
    "cat": "work",
    "en": "Sorry, the line is breaking up a little.",
    "zh": "抱歉，信号有点断断续续。"
  },
  {
    "id": "work-026",
    "cat": "work",
    "en": "Can I put you on hold for a moment?",
    "zh": "您稍等一下，可以吗？"
  },
  {
    "id": "work-027",
    "cat": "work",
    "en": "I'll call you back in about ten minutes.",
    "zh": "我大约十分钟后给你回电话。"
  },
  {
    "id": "work-028",
    "cat": "work",
    "en": "May I ask who's calling, please?",
    "zh": "请问您是哪位？"
  },
  {
    "id": "work-029",
    "cat": "work",
    "en": "Thanks for getting back to me so quickly.",
    "zh": "谢谢你这么快回复我。"
  },
  {
    "id": "work-030",
    "cat": "work",
    "en": "I'm afraid I have to reschedule our call.",
    "zh": "恐怕我得把我们的通话改期了。"
  },
  {
    "id": "work-031",
    "cat": "work",
    "en": "Could you tell me a little about yourself?",
    "zh": "你能简单介绍一下你自己吗？"
  },
  {
    "id": "work-032",
    "cat": "work",
    "en": "What interests you about this position?",
    "zh": "这个职位哪方面让你感兴趣？"
  },
  {
    "id": "work-033",
    "cat": "work",
    "en": "I have five years of experience in marketing.",
    "zh": "我有五年的市场营销经验。"
  },
  {
    "id": "work-034",
    "cat": "work",
    "en": "Where do you see yourself in five years?",
    "zh": "你觉得自己五年后会处于什么位置？"
  },
  {
    "id": "work-035",
    "cat": "work",
    "en": "Do you have any questions for us?",
    "zh": "你有什么问题想问我们吗？"
  },
  {
    "id": "work-036",
    "cat": "work",
    "en": "I'm really excited about this opportunity.",
    "zh": "我对这个机会真的很期待。"
  },
  {
    "id": "work-037",
    "cat": "work",
    "en": "My biggest strength is staying calm under pressure.",
    "zh": "我最大的优点是压力下能保持冷静。"
  },
  {
    "id": "work-038",
    "cat": "work",
    "en": "Can you give me an example of that?",
    "zh": "你能给我举个例子吗？"
  },
  {
    "id": "work-039",
    "cat": "work",
    "en": "I'll follow up about the interview next week.",
    "zh": "我下周会跟进面试的事。"
  },
  {
    "id": "work-040",
    "cat": "work",
    "en": "Thank you for taking the time to meet me.",
    "zh": "谢谢你抽时间见我。"
  },
  {
    "id": "work-041",
    "cat": "work",
    "en": "Let's divide the tasks so we finish faster.",
    "zh": "我们分工一下，这样能更快完成。"
  },
  {
    "id": "work-042",
    "cat": "work",
    "en": "Could you take a look at my draft?",
    "zh": "你能帮我看一下我的草稿吗？"
  },
  {
    "id": "work-043",
    "cat": "work",
    "en": "I can help you with that part if you want.",
    "zh": "如果你愿意，我可以帮你做那部分。"
  },
  {
    "id": "work-044",
    "cat": "work",
    "en": "Let's touch base after lunch to compare notes.",
    "zh": "午饭后我们碰个头，交流一下情况。"
  },
  {
    "id": "work-045",
    "cat": "work",
    "en": "I'll take care of the slides tonight.",
    "zh": "我今晚来处理幻灯片。"
  },
  {
    "id": "work-046",
    "cat": "work",
    "en": "Who's going to present at the client meeting?",
    "zh": "谁会在客户会议上做演示？"
  },
  {
    "id": "work-047",
    "cat": "work",
    "en": "That sounds like a good plan to me.",
    "zh": "我觉得这个计划不错。"
  },
  {
    "id": "work-048",
    "cat": "work",
    "en": "I appreciate you jumping in on short notice.",
    "zh": "谢谢你临时来帮忙。"
  },
  {
    "id": "work-049",
    "cat": "work",
    "en": "Let me know if you need anything else.",
    "zh": "还需要什么就告诉我。"
  },
  {
    "id": "work-050",
    "cat": "work",
    "en": "We should double-check the numbers together.",
    "zh": "我们应该一起把数字再核对一遍。"
  },
  {
    "id": "work-051",
    "cat": "work",
    "en": "Could you explain that rule one more time?",
    "zh": "你能把那条规则再解释一遍吗？"
  },
  {
    "id": "work-052",
    "cat": "work",
    "en": "I didn't catch what the teacher said.",
    "zh": "我没听清老师说的话。"
  },
  {
    "id": "work-053",
    "cat": "work",
    "en": "What page are we supposed to read tonight?",
    "zh": "我们今晚要读到第几页？"
  },
  {
    "id": "work-054",
    "cat": "work",
    "en": "Can I borrow your notes from yesterday's class?",
    "zh": "我能借你昨天课上的笔记吗？"
  },
  {
    "id": "work-055",
    "cat": "work",
    "en": "The lecture on climate change was really interesting.",
    "zh": "那堂关于气候变化的讲座真的很有意思。"
  },
  {
    "id": "work-056",
    "cat": "work",
    "en": "I need to hand in my assignment by Friday.",
    "zh": "我需要在周五前交作业。"
  },
  {
    "id": "work-057",
    "cat": "work",
    "en": "Our group project is due at the end of the month.",
    "zh": "我们的小组项目月底截止。"
  },
  {
    "id": "work-058",
    "cat": "work",
    "en": "Do we have to work in pairs for this?",
    "zh": "这个我们必须两人一组做吗？"
  },
  {
    "id": "work-059",
    "cat": "work",
    "en": "I'm struggling with the second question.",
    "zh": "第二题我有点卡住了。"
  },
  {
    "id": "work-060",
    "cat": "work",
    "en": "Could you go over the instructions again?",
    "zh": "你能再把说明讲一遍吗？"
  },
  {
    "id": "work-061",
    "cat": "work",
    "en": "I have two exams back to back on Monday.",
    "zh": "我周一连着有两场考试。"
  },
  {
    "id": "work-062",
    "cat": "work",
    "en": "How long do we have for the final?",
    "zh": "期末考试我们有多长时间？"
  },
  {
    "id": "work-063",
    "cat": "work",
    "en": "I stayed up all night studying for this test.",
    "zh": "我为了这次考试熬了一整夜。"
  },
  {
    "id": "work-064",
    "cat": "work",
    "en": "Do you think the exam will be hard?",
    "zh": "你觉得这次考试会难吗？"
  },
  {
    "id": "work-065",
    "cat": "work",
    "en": "I did much better than I expected.",
    "zh": "我考得比预想的好很多。"
  },
  {
    "id": "work-066",
    "cat": "work",
    "en": "Can we review the material together this weekend?",
    "zh": "这周末我们能一起复习一下材料吗？"
  },
  {
    "id": "work-067",
    "cat": "work",
    "en": "I keep forgetting the formulas we learned.",
    "zh": "我老是记不住我们学的那些公式。"
  },
  {
    "id": "work-068",
    "cat": "work",
    "en": "Let's quiz each other before the test.",
    "zh": "考试前我们互相提问吧。"
  },
  {
    "id": "work-069",
    "cat": "work",
    "en": "The professor allowed us to bring one page of notes.",
    "zh": "教授允许我们带一页笔记。"
  },
  {
    "id": "work-070",
    "cat": "work",
    "en": "I passed the exam with a decent score.",
    "zh": "我以不错的成绩通过了考试。"
  },
  {
    "id": "work-071",
    "cat": "work",
    "en": "Where can I find books on American history?",
    "zh": "我在哪儿能找到美国历史方面的书？"
  },
  {
    "id": "work-072",
    "cat": "work",
    "en": "Do you mind if I sit here?",
    "zh": "我坐这儿你介意吗？"
  },
  {
    "id": "work-073",
    "cat": "work",
    "en": "I'd like to renew these books for another week.",
    "zh": "我想把这些书再续借一周。"
  },
  {
    "id": "work-074",
    "cat": "work",
    "en": "Please keep your voice down in the library.",
    "zh": "请在图书馆里小声一点。"
  },
  {
    "id": "work-075",
    "cat": "work",
    "en": "The book I need is already checked out.",
    "zh": "我需要的那本书已经被人借走了。"
  },
  {
    "id": "work-076",
    "cat": "work",
    "en": "Can you help me find this article?",
    "zh": "你能帮我找一下这篇文章吗？"
  },
  {
    "id": "work-077",
    "cat": "work",
    "en": "I reserved a study room for three o'clock.",
    "zh": "我订了三点钟的自习室。"
  },
  {
    "id": "work-078",
    "cat": "work",
    "en": "The Wi-Fi password is posted by the front desk.",
    "zh": "Wi-Fi 密码贴在服务台旁边。"
  },
  {
    "id": "work-079",
    "cat": "work",
    "en": "I need a quiet place to focus on my paper.",
    "zh": "我需要一个安静的地方专心写论文。"
  },
  {
    "id": "work-080",
    "cat": "work",
    "en": "Do you know where the printers are?",
    "zh": "你知道打印机在哪儿吗？"
  },
  {
    "id": "work-081",
    "cat": "work",
    "en": "I'm taking an online course on public speaking.",
    "zh": "我在上一门关于公开演讲的网课。"
  },
  {
    "id": "work-082",
    "cat": "work",
    "en": "The video keeps freezing during the lesson.",
    "zh": "上课时视频老是卡住。"
  },
  {
    "id": "work-083",
    "cat": "work",
    "en": "Can you hear me clearly on this platform?",
    "zh": "在这个平台上你能听清我说话吗？"
  },
  {
    "id": "work-084",
    "cat": "work",
    "en": "I'll share my screen so everyone can see.",
    "zh": "我共享一下屏幕，这样大家都能看到。"
  },
  {
    "id": "work-085",
    "cat": "work",
    "en": "Let's mute our microphones when we're not talking.",
    "zh": "不说话的时候我们把麦克风静音吧。"
  },
  {
    "id": "work-086",
    "cat": "work",
    "en": "I missed the live session, so I watched the recording.",
    "zh": "我错过了直播课，所以看了回放。"
  },
  {
    "id": "work-087",
    "cat": "work",
    "en": "The deadline for the online quiz is tonight.",
    "zh": "在线测验的截止时间是今晚。"
  },
  {
    "id": "work-088",
    "cat": "work",
    "en": "Please upload your essay to the course page.",
    "zh": "请把你的文章上传到课程页面。"
  },
  {
    "id": "work-089",
    "cat": "work",
    "en": "I'm having trouble logging into my account.",
    "zh": "我登录不上我的账号。"
  },
  {
    "id": "work-090",
    "cat": "work",
    "en": "The instructor posts new materials every Monday.",
    "zh": "老师每周一都会发布新资料。"
  },
  {
    "id": "work-091",
    "cat": "work",
    "en": "I try to plan my week every Sunday evening.",
    "zh": "我尽量每周日晚上规划下一周。"
  },
  {
    "id": "work-092",
    "cat": "work",
    "en": "Let's break this big task into smaller steps.",
    "zh": "我们把这项大任务拆成小步骤吧。"
  },
  {
    "id": "work-093",
    "cat": "work",
    "en": "I keep putting off the report until the last minute.",
    "zh": "我总把报告拖到最后一刻才做。"
  },
  {
    "id": "work-094",
    "cat": "work",
    "en": "How do you manage to get so much done?",
    "zh": "你是怎么做到完成这么多事的？"
  },
  {
    "id": "work-095",
    "cat": "work",
    "en": "I set a timer to stay focused for an hour.",
    "zh": "我会设个计时器，让自己专注一小时。"
  },
  {
    "id": "work-096",
    "cat": "work",
    "en": "We should finish the easy tasks first.",
    "zh": "我们应该先完成简单的任务。"
  },
  {
    "id": "work-097",
    "cat": "work",
    "en": "Can we move our study session to Wednesday?",
    "zh": "我们能把学习时间改到周三吗？"
  },
  {
    "id": "work-098",
    "cat": "work",
    "en": "I need to block out time for deep work.",
    "zh": "我需要留出整块时间做深度工作。"
  },
  {
    "id": "work-099",
    "cat": "work",
    "en": "Don't forget to take a short break now and then.",
    "zh": "别忘了时不时休息一下。"
  },
  {
    "id": "work-100",
    "cat": "work",
    "en": "I'll write down tomorrow's priorities before I leave.",
    "zh": "我会在下班前写下明天的优先事项。"
  },
  {
    "id": "health-001",
    "cat": "health",
    "en": "I've had a sore throat since yesterday.",
    "zh": "我从昨天开始嗓子疼。"
  },
  {
    "id": "health-002",
    "cat": "health",
    "en": "I need to make an appointment with Dr. Lee.",
    "zh": "我需要跟李医生预约一下。"
  },
  {
    "id": "health-003",
    "cat": "health",
    "en": "My head hurts when I look at screens too long.",
    "zh": "我看屏幕太久就会头疼。"
  },
  {
    "id": "health-004",
    "cat": "health",
    "en": "Could you check my blood pressure, please?",
    "zh": "您能帮我量一下血压吗？"
  },
  {
    "id": "health-005",
    "cat": "health",
    "en": "I think I'm coming down with a cold.",
    "zh": "我觉得我要感冒了。"
  },
  {
    "id": "health-006",
    "cat": "health",
    "en": "How long have you had this cough?",
    "zh": "你咳嗽多久了？"
  },
  {
    "id": "health-007",
    "cat": "health",
    "en": "I feel dizzy every time I stand up quickly.",
    "zh": "我一站起来就头晕。"
  },
  {
    "id": "health-008",
    "cat": "health",
    "en": "Take one pill after dinner for three days.",
    "zh": "一天一片，晚饭后吃，连吃三天。"
  },
  {
    "id": "health-009",
    "cat": "health",
    "en": "Do I need a prescription for this cream?",
    "zh": "这个药膏需要处方吗？"
  },
  {
    "id": "health-010",
    "cat": "health",
    "en": "My stomach's been acting up all week.",
    "zh": "我这一周肠胃一直不舒服。"
  },
  {
    "id": "health-011",
    "cat": "health",
    "en": "Can you refill my allergy medication today?",
    "zh": "今天能给我补配过敏药吗？"
  },
  {
    "id": "health-012",
    "cat": "health",
    "en": "I'd like to schedule a checkup for next week.",
    "zh": "我想约下周做个体检。"
  },
  {
    "id": "health-013",
    "cat": "health",
    "en": "Please roll up your sleeve for the blood test.",
    "zh": "请卷起袖子，我们要抽血。"
  },
  {
    "id": "health-014",
    "cat": "health",
    "en": "I sprained my ankle playing basketball last night.",
    "zh": "我昨晚打篮球扭伤了脚踝。"
  },
  {
    "id": "health-015",
    "cat": "health",
    "en": "How often should I take these drops?",
    "zh": "这种滴剂一天要用几次？"
  },
  {
    "id": "health-016",
    "cat": "health",
    "en": "The doctor said I need to rest more.",
    "zh": "医生说我得多休息。"
  },
  {
    "id": "health-017",
    "cat": "health",
    "en": "My lower back's been killing me lately.",
    "zh": "我最近腰疼得厉害。"
  },
  {
    "id": "health-018",
    "cat": "health",
    "en": "Is it okay to exercise with a fever?",
    "zh": "发烧的时候还能锻炼吗？"
  },
  {
    "id": "health-019",
    "cat": "health",
    "en": "I'm allergic to penicillin, so please note that.",
    "zh": "我对青霉素过敏，请记一下。"
  },
  {
    "id": "health-020",
    "cat": "health",
    "en": "Let's go for a run in the park.",
    "zh": "我们去公园跑步吧。"
  },
  {
    "id": "health-021",
    "cat": "health",
    "en": "I try to hit the gym three times a week.",
    "zh": "我尽量每周去三次健身房。"
  },
  {
    "id": "health-022",
    "cat": "health",
    "en": "Can you show me how to use this machine?",
    "zh": "你能教我怎么用这台机器吗？"
  },
  {
    "id": "health-023",
    "cat": "health",
    "en": "I'm so out of shape right now.",
    "zh": "我现在体能太差了。"
  },
  {
    "id": "health-024",
    "cat": "health",
    "en": "Do you want to join my yoga class tonight?",
    "zh": "今晚要不要来上我的瑜伽课？"
  },
  {
    "id": "health-025",
    "cat": "health",
    "en": "Make sure you stretch before you start running.",
    "zh": "跑步前一定要先拉伸。"
  },
  {
    "id": "health-026",
    "cat": "health",
    "en": "I did twenty push-ups this morning.",
    "zh": "我今天早上做了二十个俯卧撑。"
  },
  {
    "id": "health-027",
    "cat": "health",
    "en": "My muscles are sore from yesterday's workout.",
    "zh": "我昨天锻炼完，肌肉酸痛。"
  },
  {
    "id": "health-028",
    "cat": "health",
    "en": "Try to get at least seven hours of sleep.",
    "zh": "尽量保证至少七个小时的睡眠。"
  },
  {
    "id": "health-029",
    "cat": "health",
    "en": "I keep waking up in the middle of the night.",
    "zh": "我半夜总是醒。"
  },
  {
    "id": "health-030",
    "cat": "health",
    "en": "Maybe you should cut back on coffee.",
    "zh": "你也许该少喝点咖啡。"
  },
  {
    "id": "health-031",
    "cat": "health",
    "en": "I'm trying to eat more vegetables these days.",
    "zh": "我最近尽量多吃蔬菜。"
  },
  {
    "id": "health-032",
    "cat": "health",
    "en": "How much water do you drink every day?",
    "zh": "你每天喝多少水？"
  },
  {
    "id": "health-033",
    "cat": "health",
    "en": "Skip the fries and get a side salad instead.",
    "zh": "别要薯条了，换成配菜沙拉吧。"
  },
  {
    "id": "health-034",
    "cat": "health",
    "en": "I've been feeling really stressed out lately.",
    "zh": "我最近压力特别大。"
  },
  {
    "id": "health-035",
    "cat": "health",
    "en": "It helps to talk to someone about your worries.",
    "zh": "跟人聊聊你的烦恼会有帮助。"
  },
  {
    "id": "health-036",
    "cat": "health",
    "en": "Does your insurance cover physical therapy?",
    "zh": "你的保险包括物理治疗吗？"
  },
  {
    "id": "health-037",
    "cat": "health",
    "en": "I need to fill out some paperwork first.",
    "zh": "我得先填一些表格。"
  },
  {
    "id": "health-038",
    "cat": "health",
    "en": "Please wait here until the nurse calls you.",
    "zh": "请在这里等护士叫你。"
  },
  {
    "id": "health-039",
    "cat": "health",
    "en": "I've been having trouble falling asleep.",
    "zh": "我一直很难入睡。"
  },
  {
    "id": "health-040",
    "cat": "health",
    "en": "Warm up for five minutes on the bike.",
    "zh": "先在动感单车上热身五分钟。"
  },
  {
    "id": "health-041",
    "cat": "health",
    "en": "Don't push yourself too hard on the first day.",
    "zh": "第一天别把自己逼得太狠。"
  },
  {
    "id": "health-042",
    "cat": "health",
    "en": "I feel much better after that walk.",
    "zh": "走了走之后我感觉好多了。"
  },
  {
    "id": "health-043",
    "cat": "health",
    "en": "Could you take my temperature real quick?",
    "zh": "能麻烦你帮我快速量一下体温吗？"
  },
  {
    "id": "health-044",
    "cat": "health",
    "en": "This medicine might make you a little sleepy.",
    "zh": "这药可能会让你有点犯困。"
  },
  {
    "id": "health-045",
    "cat": "health",
    "en": "I'm here for my annual physical exam.",
    "zh": "我来做年度体检。"
  },
  {
    "id": "health-046",
    "cat": "health",
    "en": "Have you been taking your vitamins regularly?",
    "zh": "你一直按时吃维生素吗？"
  },
  {
    "id": "health-047",
    "cat": "health",
    "en": "My knee still hurts when I climb stairs.",
    "zh": "我爬楼梯时膝盖还是疼。"
  },
  {
    "id": "health-048",
    "cat": "health",
    "en": "Let's grab a healthy lunch after the gym.",
    "zh": "健身完我们去吃顿健康的午饭吧。"
  },
  {
    "id": "health-049",
    "cat": "health",
    "en": "I can't lift my arm above my head.",
    "zh": "我胳膊抬不过头顶。"
  },
  {
    "id": "health-050",
    "cat": "health",
    "en": "The pharmacy closes at nine on weekdays.",
    "zh": "这家药店工作日九点关门。"
  },
  {
    "id": "health-051",
    "cat": "health",
    "en": "Do you have anything for a runny nose?",
    "zh": "你们有治流鼻涕的药吗？"
  },
  {
    "id": "health-052",
    "cat": "health",
    "en": "I've gained a few pounds this winter.",
    "zh": "今年冬天我胖了几磅。"
  },
  {
    "id": "health-053",
    "cat": "health",
    "en": "Try parking farther away and walking the rest.",
    "zh": "试着把车停远一点，剩下的路走过去。"
  },
  {
    "id": "health-054",
    "cat": "health",
    "en": "I get out of breath just carrying groceries.",
    "zh": "我提点买回来的东西就喘不上气。"
  },
  {
    "id": "health-055",
    "cat": "health",
    "en": "Let's take the stairs instead of the elevator.",
    "zh": "我们走楼梯吧，别坐电梯。"
  },
  {
    "id": "health-056",
    "cat": "health",
    "en": "She's been training for a marathon since spring.",
    "zh": "她从春天起就在为马拉松训练。"
  },
  {
    "id": "health-057",
    "cat": "health",
    "en": "How many steps did you get today?",
    "zh": "你今天走了多少步？"
  },
  {
    "id": "health-058",
    "cat": "health",
    "en": "I want to build some strength this year.",
    "zh": "今年我想练点力气。"
  },
  {
    "id": "health-059",
    "cat": "health",
    "en": "Can I get a receipt for my insurance?",
    "zh": "能给我开张收据用来报保险吗？"
  },
  {
    "id": "health-060",
    "cat": "health",
    "en": "The clinic opens at eight tomorrow morning.",
    "zh": "诊所明天早上八点开门。"
  },
  {
    "id": "health-061",
    "cat": "health",
    "en": "I need a doctor who speaks Mandarin.",
    "zh": "我需要一位会说中文的医生。"
  },
  {
    "id": "health-062",
    "cat": "health",
    "en": "Please breathe in deeply and hold it.",
    "zh": "请深吸一口气，然后憋住。"
  },
  {
    "id": "health-063",
    "cat": "health",
    "en": "Is this pain sharp or more like a dull ache?",
    "zh": "这种疼是刺痛，还是那种隐隐作痛？"
  },
  {
    "id": "health-064",
    "cat": "health",
    "en": "My throat feels scratchy and it hurts to swallow.",
    "zh": "我嗓子发痒，咽东西都疼。"
  },
  {
    "id": "health-065",
    "cat": "health",
    "en": "Let's reschedule your appointment for Friday afternoon.",
    "zh": "我们把你的预约改到周五下午吧。"
  },
  {
    "id": "health-066",
    "cat": "health",
    "en": "I forgot to take my medicine this morning.",
    "zh": "我今天早上忘了吃药。"
  },
  {
    "id": "health-067",
    "cat": "health",
    "en": "Do you feel better after a good night's sleep?",
    "zh": "睡了个好觉之后你好点了吗？"
  },
  {
    "id": "health-068",
    "cat": "health",
    "en": "A short nap can boost your energy.",
    "zh": "小睡一会儿能让你更有精神。"
  },
  {
    "id": "health-069",
    "cat": "health",
    "en": "Don't skip breakfast; it really matters.",
    "zh": "别不吃早饭，真的很重要。"
  },
  {
    "id": "health-070",
    "cat": "health",
    "en": "I'm cutting sugar out of my diet.",
    "zh": "我正在戒糖。"
  },
  {
    "id": "health-071",
    "cat": "health",
    "en": "How did you hurt your shoulder?",
    "zh": "你的肩膀是怎么弄伤的？"
  },
  {
    "id": "health-072",
    "cat": "health",
    "en": "You should ice it for twenty minutes.",
    "zh": "你应该冰敷二十分钟。"
  },
  {
    "id": "health-073",
    "cat": "health",
    "en": "I'm waiting for my test results.",
    "zh": "我在等检查结果。"
  },
  {
    "id": "health-074",
    "cat": "health",
    "en": "The results came back normal, which is great.",
    "zh": "结果一切正常，真是太好了。"
  },
  {
    "id": "health-075",
    "cat": "health",
    "en": "Please sign here and date this form.",
    "zh": "请在这儿签字并写上日期。"
  },
  {
    "id": "health-076",
    "cat": "health",
    "en": "My daughter needs a shot before school starts.",
    "zh": "我女儿开学前要打一针。"
  },
  {
    "id": "health-077",
    "cat": "health",
    "en": "I'd rather walk than drive to work.",
    "zh": "我宁愿走路也不开车上班。"
  },
  {
    "id": "health-078",
    "cat": "health",
    "en": "How's your mental health these days?",
    "zh": "你最近心理状态怎么样？"
  },
  {
    "id": "health-079",
    "cat": "health",
    "en": "Taking a break from screens helps me relax.",
    "zh": "离开屏幕休息一下能让我放松。"
  },
  {
    "id": "health-080",
    "cat": "health",
    "en": "I want to quit smoking this year.",
    "zh": "我想今年把烟戒了。"
  },
  {
    "id": "health-081",
    "cat": "health",
    "en": "Let's do a quick five-minute stretch together.",
    "zh": "我们一起做五分钟的快速拉伸吧。"
  },
  {
    "id": "health-082",
    "cat": "health",
    "en": "Can you recommend a good running shoe?",
    "zh": "你能推荐一款好的跑鞋吗？"
  },
  {
    "id": "health-083",
    "cat": "health",
    "en": "I sweat a lot during hot yoga.",
    "zh": "我练高温瑜伽时出好多汗。"
  },
  {
    "id": "health-084",
    "cat": "health",
    "en": "My feet ache after standing all day.",
    "zh": "站了一整天，我的脚很疼。"
  },
  {
    "id": "health-085",
    "cat": "health",
    "en": "You look exhausted; go home and rest.",
    "zh": "你看起来累坏了，回家休息吧。"
  },
  {
    "id": "health-086",
    "cat": "health",
    "en": "What time is your appointment tomorrow?",
    "zh": "你明天的预约是几点？"
  },
  {
    "id": "health-087",
    "cat": "health",
    "en": "I have a slight fever and a headache.",
    "zh": "我有点发烧，头也疼。"
  },
  {
    "id": "health-088",
    "cat": "health",
    "en": "Take a deep breath and try to relax.",
    "zh": "深呼吸，试着放松。"
  },
  {
    "id": "health-089",
    "cat": "health",
    "en": "Does this hurt when I press here?",
    "zh": "我按这里疼吗？"
  },
  {
    "id": "health-090",
    "cat": "health",
    "en": "I'll write you a note for your employer.",
    "zh": "我会给你开一张给单位的假条。"
  },
  {
    "id": "health-091",
    "cat": "health",
    "en": "Let's walk around the block after dinner.",
    "zh": "晚饭后我们在小区里走走。"
  },
  {
    "id": "health-092",
    "cat": "health",
    "en": "I need to renew my gym membership.",
    "zh": "我要续健身房会员。"
  },
  {
    "id": "health-093",
    "cat": "health",
    "en": "Do you have any openings this afternoon?",
    "zh": "你们今天下午还有空位吗？"
  },
  {
    "id": "health-094",
    "cat": "health",
    "en": "Keep your back straight while lifting weights.",
    "zh": "举重时保持背部挺直。"
  },
  {
    "id": "health-095",
    "cat": "health",
    "en": "I've been drinking less soda lately.",
    "zh": "我最近汽水喝得少了。"
  },
  {
    "id": "health-096",
    "cat": "health",
    "en": "My eyes feel tired from staring at the screen.",
    "zh": "一直盯着屏幕，我眼睛很累。"
  },
  {
    "id": "health-097",
    "cat": "health",
    "en": "Could you recommend something for muscle pain?",
    "zh": "你能推荐点治肌肉疼的药吗？"
  },
  {
    "id": "health-098",
    "cat": "health",
    "en": "I'm proud of sticking with my workouts.",
    "zh": "我为自己坚持锻炼感到骄傲。"
  },
  {
    "id": "health-099",
    "cat": "health",
    "en": "Remember to drink plenty of water when you exercise.",
    "zh": "运动时记得多喝水。"
  },
  {
    "id": "health-100",
    "cat": "health",
    "en": "We should get a first-aid kit for the house.",
    "zh": "我们该给家里备个急救箱了。"
  },
  {
    "id": "leisure-001",
    "cat": "leisure",
    "en": "Have you seen the new movie everyone's talking about?",
    "zh": "你看过大家都在聊的那部新电影吗？"
  },
  {
    "id": "leisure-002",
    "cat": "leisure",
    "en": "Let's catch the late show tonight if you're free.",
    "zh": "你要是有空，我们今晚去看晚场吧。"
  },
  {
    "id": "leisure-003",
    "cat": "leisure",
    "en": "I binge-watched the whole season in one weekend.",
    "zh": "我一个周末就把整季刷完了。"
  },
  {
    "id": "leisure-004",
    "cat": "leisure",
    "en": "What kind of music do you usually listen to?",
    "zh": "你平时都听什么类型的音乐？"
  },
  {
    "id": "leisure-005",
    "cat": "leisure",
    "en": "Could you turn the volume down a little?",
    "zh": "你能把音量调小一点吗？"
  },
  {
    "id": "leisure-006",
    "cat": "leisure",
    "en": "We're going hiking this Saturday if the weather holds.",
    "zh": "要是天气好，我们这周六去爬山。"
  },
  {
    "id": "leisure-007",
    "cat": "leisure",
    "en": "My dog goes crazy every time the doorbell rings.",
    "zh": "每次门铃一响，我家狗就激动得不行。"
  },
  {
    "id": "leisure-008",
    "cat": "leisure",
    "en": "Join us for pickup basketball if you're free.",
    "zh": "你要是有空，就来跟我们打场野球吧。"
  },
  {
    "id": "leisure-009",
    "cat": "leisure",
    "en": "I finally finished that novel you lent me.",
    "zh": "你借我的那本小说我终于看完了。"
  },
  {
    "id": "leisure-010",
    "cat": "leisure",
    "en": "Let's grab coffee and talk about the concert.",
    "zh": "我们去买杯咖啡，聊聊那场演唱会吧。"
  },
  {
    "id": "leisure-011",
    "cat": "leisure",
    "en": "The museum is free on the first Sunday of the month.",
    "zh": "博物馆每个月第一个周日免费开放。"
  },
  {
    "id": "leisure-012",
    "cat": "leisure",
    "en": "How often do you go to the gym?",
    "zh": "你多久去一次健身房？"
  },
  {
    "id": "leisure-013",
    "cat": "leisure",
    "en": "I'm thinking about taking up photography this year.",
    "zh": "我今年想试着学摄影。"
  },
  {
    "id": "leisure-014",
    "cat": "leisure",
    "en": "Could you walk me through how this camera works?",
    "zh": "你能带我把这台相机的用法过一遍吗？"
  },
  {
    "id": "leisure-015",
    "cat": "leisure",
    "en": "We should plan a camping trip before it gets cold.",
    "zh": "我们该趁天还没冷，安排一次露营。"
  },
  {
    "id": "leisure-016",
    "cat": "leisure",
    "en": "The band played for almost three hours last night.",
    "zh": "乐队昨晚差不多演了三个小时。"
  },
  {
    "id": "leisure-017",
    "cat": "leisure",
    "en": "Do you have any plans for the long weekend?",
    "zh": "这个长周末你有什么安排吗？"
  },
  {
    "id": "leisure-018",
    "cat": "leisure",
    "en": "I've been meaning to start reading more.",
    "zh": "我一直想着要多读点书。"
  },
  {
    "id": "leisure-019",
    "cat": "leisure",
    "en": "There's a new board game cafe downtown.",
    "zh": "市中心新开了一家桌游咖啡馆。"
  },
  {
    "id": "leisure-020",
    "cat": "leisure",
    "en": "Let's not stay out too late tonight.",
    "zh": "今晚别在外面待得太晚。"
  },
  {
    "id": "leisure-021",
    "cat": "leisure",
    "en": "My sister dragged me to a pottery class.",
    "zh": "我姐硬拉着我去上了一节陶艺课。"
  },
  {
    "id": "leisure-022",
    "cat": "leisure",
    "en": "What's your favorite thing to do on a rainy day?",
    "zh": "下雨天你最喜欢做什么？"
  },
  {
    "id": "leisure-023",
    "cat": "leisure",
    "en": "I usually play video games to unwind after work.",
    "zh": "我下班后通常打打游戏放松一下。"
  },
  {
    "id": "leisure-024",
    "cat": "leisure",
    "en": "Could you save me a seat at the show?",
    "zh": "你能在演出现场帮我留个座位吗？"
  },
  {
    "id": "leisure-025",
    "cat": "leisure",
    "en": "The trail was gorgeous, but the hike was tough.",
    "zh": "那条步道风景特别美，不过爬起来挺累的。"
  },
  {
    "id": "leisure-026",
    "cat": "leisure",
    "en": "Have you ever tried rock climbing indoors?",
    "zh": "你试过室内攀岩吗？"
  },
  {
    "id": "leisure-027",
    "cat": "leisure",
    "en": "We ended up watching three movies in a row.",
    "zh": "结果我们一口气连看了三部电影。"
  },
  {
    "id": "leisure-028",
    "cat": "leisure",
    "en": "I'd rather stay home than go to that party.",
    "zh": "我宁愿待在家里，也不想去那个派对。"
  },
  {
    "id": "leisure-029",
    "cat": "leisure",
    "en": "Do you mind if I bring my dog along?",
    "zh": "我带狗一起去，你介意吗？"
  },
  {
    "id": "leisure-030",
    "cat": "leisure",
    "en": "The exhibition closes at six, so let's hurry.",
    "zh": "展览六点关门，我们得快点。"
  },
  {
    "id": "leisure-031",
    "cat": "leisure",
    "en": "I'm not really into horror films, to be honest.",
    "zh": "说实话，我不太喜欢恐怖片。"
  },
  {
    "id": "leisure-032",
    "cat": "leisure",
    "en": "Want to come over and play some cards?",
    "zh": "想过来打几把牌吗？"
  },
  {
    "id": "leisure-033",
    "cat": "leisure",
    "en": "She's been practicing guitar every night this week.",
    "zh": "她这周每天晚上都在练吉他。"
  },
  {
    "id": "leisure-034",
    "cat": "leisure",
    "en": "How about we check out that new bookstore?",
    "zh": "我们要不去看看那家新开的书店？"
  },
  {
    "id": "leisure-035",
    "cat": "leisure",
    "en": "I missed the game because I fell asleep.",
    "zh": "我睡着了，错过了那场比赛。"
  },
  {
    "id": "leisure-036",
    "cat": "leisure",
    "en": "Let's take a walk along the river after dinner.",
    "zh": "晚饭后我们沿着河边走走吧。"
  },
  {
    "id": "leisure-037",
    "cat": "leisure",
    "en": "The aquarium was packed with kids on Saturday.",
    "zh": "周六水族馆里全是小孩，特别挤。"
  },
  {
    "id": "leisure-038",
    "cat": "leisure",
    "en": "Can I borrow your tennis racket for the weekend?",
    "zh": "这个周末我能借你的网球拍用一下吗？"
  },
  {
    "id": "leisure-039",
    "cat": "leisure",
    "en": "I signed up for a beginner's salsa class.",
    "zh": "我报了一个萨尔萨舞入门班。"
  },
  {
    "id": "leisure-040",
    "cat": "leisure",
    "en": "What do you think of this painting?",
    "zh": "你觉得这幅画怎么样？"
  },
  {
    "id": "leisure-041",
    "cat": "leisure",
    "en": "We drove up to the lake and rented a canoe.",
    "zh": "我们开车到湖边，租了一条独木舟。"
  },
  {
    "id": "leisure-042",
    "cat": "leisure",
    "en": "My neighbor's cat likes to watch birds all day.",
    "zh": "邻居家的猫喜欢一整天盯着鸟看。"
  },
  {
    "id": "leisure-043",
    "cat": "leisure",
    "en": "How about pizza and a movie at my place?",
    "zh": "要不要在我家点个披萨、看部电影？"
  },
  {
    "id": "leisure-044",
    "cat": "leisure",
    "en": "I've gotten really into true crime podcasts lately.",
    "zh": "我最近特别迷真实犯罪类播客。"
  },
  {
    "id": "leisure-045",
    "cat": "leisure",
    "en": "Let's meet at the theater around seven thirty.",
    "zh": "我们七点半左右在剧院碰面吧。"
  },
  {
    "id": "leisure-046",
    "cat": "leisure",
    "en": "The fireworks were louder than I expected.",
    "zh": "烟花比我预想的还要响。"
  },
  {
    "id": "leisure-047",
    "cat": "leisure",
    "en": "How long have you been collecting those records?",
    "zh": "你收藏这些唱片多久了？"
  },
  {
    "id": "leisure-048",
    "cat": "leisure",
    "en": "I keep forgetting to water my plants.",
    "zh": "我总是忘记给植物浇水。"
  },
  {
    "id": "leisure-049",
    "cat": "leisure",
    "en": "Would you like to try the escape room with us?",
    "zh": "你想跟我们一起去玩密室逃脱吗？"
  },
  {
    "id": "leisure-050",
    "cat": "leisure",
    "en": "He spends every Sunday fishing at the pier.",
    "zh": "他每个周日都在码头钓鱼。"
  },
  {
    "id": "leisure-051",
    "cat": "leisure",
    "en": "We should get tickets before they sell out.",
    "zh": "我们该在票卖完之前买好。"
  },
  {
    "id": "leisure-052",
    "cat": "leisure",
    "en": "Do you play any instruments besides the piano?",
    "zh": "除了钢琴，你还会别的乐器吗？"
  },
  {
    "id": "leisure-053",
    "cat": "leisure",
    "en": "My cousin talked me into running a 5K.",
    "zh": "我表哥说服我去跑了个五公里。"
  },
  {
    "id": "leisure-054",
    "cat": "leisure",
    "en": "The park has a great spot for a picnic.",
    "zh": "公园里有个特别适合野餐的地方。"
  },
  {
    "id": "leisure-055",
    "cat": "leisure",
    "en": "I lost track of time at the arcade.",
    "zh": "我在游戏厅玩得忘了时间。"
  },
  {
    "id": "leisure-056",
    "cat": "leisure",
    "en": "Can we stop by the record store on the way?",
    "zh": "我们能顺路去一下唱片店吗？"
  },
  {
    "id": "leisure-057",
    "cat": "leisure",
    "en": "She's rewatching her favorite show for the third time.",
    "zh": "她最喜欢的那部剧，她已经在看第三遍了。"
  },
  {
    "id": "leisure-058",
    "cat": "leisure",
    "en": "What time does the concert start on Friday?",
    "zh": "周五的演唱会几点开始？"
  },
  {
    "id": "leisure-059",
    "cat": "leisure",
    "en": "I'd love to see that play before it closes.",
    "zh": "我很想在它停演前去看那部话剧。"
  },
  {
    "id": "leisure-060",
    "cat": "leisure",
    "en": "Let's invite the whole crew for game night.",
    "zh": "我们把大家都叫来办个游戏之夜吧。"
  },
  {
    "id": "leisure-061",
    "cat": "leisure",
    "en": "The weather's perfect for a bike ride today.",
    "zh": "今天天气正好，适合骑自行车。"
  },
  {
    "id": "leisure-062",
    "cat": "leisure",
    "en": "Have you tried that new ramen place near the park?",
    "zh": "你试过公园旁边新开的那家拉面店吗？"
  },
  {
    "id": "leisure-063",
    "cat": "leisure",
    "en": "I'm going to the driving range with my dad.",
    "zh": "我要跟我爸去练习场打球。"
  },
  {
    "id": "leisure-064",
    "cat": "leisure",
    "en": "Care to check out the art fair with me?",
    "zh": "想跟我一起去逛逛艺术市集吗？"
  },
  {
    "id": "leisure-065",
    "cat": "leisure",
    "en": "We stayed up late talking about books.",
    "zh": "我们聊书聊到半夜。"
  },
  {
    "id": "leisure-066",
    "cat": "leisure",
    "en": "The kids built a fort out of couch cushions.",
    "zh": "孩子们用沙发靠垫搭了个堡垒。"
  },
  {
    "id": "leisure-067",
    "cat": "leisure",
    "en": "I could use a break from screens this weekend.",
    "zh": "这个周末我想离屏幕远一点，好好歇歇。"
  },
  {
    "id": "leisure-068",
    "cat": "leisure",
    "en": "Could you teach me how to play chess?",
    "zh": "你能教我怎么下国际象棋吗？"
  },
  {
    "id": "leisure-069",
    "cat": "leisure",
    "en": "My gym buddy canceled, so I skipped it too.",
    "zh": "一起健身的朋友临时不去了，所以我也没去。"
  },
  {
    "id": "leisure-070",
    "cat": "leisure",
    "en": "There's a jazz band playing at the bar tonight.",
    "zh": "今晚酒吧有一支爵士乐队演出。"
  },
  {
    "id": "leisure-071",
    "cat": "leisure",
    "en": "We should take the dogs to the park more often.",
    "zh": "我们该多带狗去公园走走。"
  },
  {
    "id": "leisure-072",
    "cat": "leisure",
    "en": "Do you have a favorite hiking trail around here?",
    "zh": "这附近你有喜欢的徒步路线吗？"
  },
  {
    "id": "leisure-073",
    "cat": "leisure",
    "en": "I'm planning to build a bookshelf this month.",
    "zh": "我打算这个月做个书架。"
  },
  {
    "id": "leisure-074",
    "cat": "leisure",
    "en": "The movie was funny, but the ending felt rushed.",
    "zh": "电影挺好笑的，但结尾感觉有点仓促。"
  },
  {
    "id": "leisure-075",
    "cat": "leisure",
    "en": "Let's book the campsite before the summer rush.",
    "zh": "我们趁夏天旺季前把营地订好吧。"
  },
  {
    "id": "leisure-076",
    "cat": "leisure",
    "en": "How was the concert last night?",
    "zh": "昨晚的演唱会怎么样？"
  },
  {
    "id": "leisure-077",
    "cat": "leisure",
    "en": "I accidentally deleted all my vacation photos.",
    "zh": "我不小心把度假的照片全删了。"
  },
  {
    "id": "leisure-078",
    "cat": "leisure",
    "en": "Want to grab a bite after the show?",
    "zh": "演出结束后要不要去吃点东西？"
  },
  {
    "id": "leisure-079",
    "cat": "leisure",
    "en": "He's been teaching himself to cook on weekends.",
    "zh": "他周末一直在自学做饭。"
  },
  {
    "id": "leisure-080",
    "cat": "leisure",
    "en": "The zoo was way more fun than I remembered.",
    "zh": "动物园比我记忆中有趣多了。"
  },
  {
    "id": "leisure-081",
    "cat": "leisure",
    "en": "I need a new hobby that doesn't involve screens.",
    "zh": "我需要一个不碰屏幕的新爱好。"
  },
  {
    "id": "leisure-082",
    "cat": "leisure",
    "en": "Shall we take the kids to the science museum?",
    "zh": "我们带孩子去科学博物馆好不好？"
  },
  {
    "id": "leisure-083",
    "cat": "leisure",
    "en": "We ran into each other at the movie theater.",
    "zh": "我们在电影院碰巧遇上了。"
  },
  {
    "id": "leisure-084",
    "cat": "leisure",
    "en": "Do you ever go bowling on weeknights?",
    "zh": "你平时工作日晚上会去打保龄球吗？"
  },
  {
    "id": "leisure-085",
    "cat": "leisure",
    "en": "I'm halfway through a pretty good mystery novel.",
    "zh": "我这本推理小说看了一半，还挺好看的。"
  },
  {
    "id": "leisure-086",
    "cat": "leisure",
    "en": "Let's set up the tent before it gets dark.",
    "zh": "我们趁天还没黑把帐篷搭好吧。"
  },
  {
    "id": "leisure-087",
    "cat": "leisure",
    "en": "My friends are coming over for a poker night.",
    "zh": "我朋友们要过来打扑克。"
  },
  {
    "id": "leisure-088",
    "cat": "leisure",
    "en": "The gallery tour lasted about two hours.",
    "zh": "画廊的导览大概持续了两个小时。"
  },
  {
    "id": "leisure-089",
    "cat": "leisure",
    "en": "Can you recommend a good podcast for my commute?",
    "zh": "你能给我推荐一个适合通勤时听的播客吗？"
  },
  {
    "id": "leisure-090",
    "cat": "leisure",
    "en": "I forgot my camera, so I used my phone.",
    "zh": "我忘带相机了，就用手机拍的。"
  },
  {
    "id": "leisure-091",
    "cat": "leisure",
    "en": "How about a board game marathon this Sunday?",
    "zh": "这个周日来场桌游马拉松怎么样？"
  },
  {
    "id": "leisure-092",
    "cat": "leisure",
    "en": "We watched the sunrise from the top of the hill.",
    "zh": "我们在山顶看了日出。"
  },
  {
    "id": "leisure-093",
    "cat": "leisure",
    "en": "I'm not much of a dancer, but I'll try.",
    "zh": "我不太会跳舞，不过可以试试。"
  },
  {
    "id": "leisure-094",
    "cat": "leisure",
    "en": "Would you be up for adopting a puppy?",
    "zh": "你想不想养只小狗？"
  },
  {
    "id": "leisure-095",
    "cat": "leisure",
    "en": "The festival had food trucks and live music.",
    "zh": "音乐节上有餐车，还有现场音乐。"
  },
  {
    "id": "leisure-096",
    "cat": "leisure",
    "en": "Let's take a break and stretch our legs.",
    "zh": "我们休息一下，活动活动腿吧。"
  },
  {
    "id": "leisure-097",
    "cat": "leisure",
    "en": "I've never been able to sit through a golf match.",
    "zh": "高尔夫比赛我从来都看不下去。"
  },
  {
    "id": "leisure-098",
    "cat": "leisure",
    "en": "Why don't we check out the farmer's market?",
    "zh": "我们要不去逛逛农夫市集？"
  },
  {
    "id": "leisure-099",
    "cat": "leisure",
    "en": "She keeps a journal of every book she reads.",
    "zh": "她每读一本书都会写读书笔记。"
  },
  {
    "id": "leisure-100",
    "cat": "leisure",
    "en": "Stop by anytime if you want to play catch.",
    "zh": "你想传接球的话，随时过来。"
  },
  {
    "id": "feelings-001",
    "cat": "feelings",
    "en": "I'm so happy to see you again.",
    "zh": "又能见到你，我真高兴。"
  },
  {
    "id": "feelings-002",
    "cat": "feelings",
    "en": "That really made my day.",
    "zh": "那件事真的让我开心了一整天。"
  },
  {
    "id": "feelings-003",
    "cat": "feelings",
    "en": "I can't stop smiling today.",
    "zh": "我今天笑得停不下来。"
  },
  {
    "id": "feelings-004",
    "cat": "feelings",
    "en": "Why do you look so down?",
    "zh": "你怎么看起来这么低落？"
  },
  {
    "id": "feelings-005",
    "cat": "feelings",
    "en": "I've been feeling a little off lately.",
    "zh": "我最近状态有点不太好。"
  },
  {
    "id": "feelings-006",
    "cat": "feelings",
    "en": "Don't worry, things will get better.",
    "zh": "别担心，事情会好起来的。"
  },
  {
    "id": "feelings-007",
    "cat": "feelings",
    "en": "Are you okay? You seem upset.",
    "zh": "你还好吗？你看起来不太高兴。"
  },
  {
    "id": "feelings-008",
    "cat": "feelings",
    "en": "I'm really sorry to hear that.",
    "zh": "听到这个消息，我很难过。"
  },
  {
    "id": "feelings-009",
    "cat": "feelings",
    "en": "Cheer up! It's not the end of the world.",
    "zh": "振作点！又不是世界末日。"
  },
  {
    "id": "feelings-010",
    "cat": "feelings",
    "en": "I'm here for you if you need to talk.",
    "zh": "你想聊的话，我随时都在。"
  },
  {
    "id": "feelings-011",
    "cat": "feelings",
    "en": "I got so frustrated with that driver.",
    "zh": "那个司机真把我气坏了。"
  },
  {
    "id": "feelings-012",
    "cat": "feelings",
    "en": "Please calm down and tell me what happened.",
    "zh": "你先冷静一下，告诉我发生了什么。"
  },
  {
    "id": "feelings-013",
    "cat": "feelings",
    "en": "I'm furious about the way they treated us.",
    "zh": "他们那样对待我们，我非常气愤。"
  },
  {
    "id": "feelings-014",
    "cat": "feelings",
    "en": "Why are you yelling at me?",
    "zh": "你干吗冲我吼？"
  },
  {
    "id": "feelings-015",
    "cat": "feelings",
    "en": "I'm worried about tomorrow's interview.",
    "zh": "我担心明天的面试。"
  },
  {
    "id": "feelings-016",
    "cat": "feelings",
    "en": "Try not to stress over small things.",
    "zh": "别为小事紧张。"
  },
  {
    "id": "feelings-017",
    "cat": "feelings",
    "en": "You look nervous. Is everything all right?",
    "zh": "你看起来很紧张，一切都还好吗？"
  },
  {
    "id": "feelings-018",
    "cat": "feelings",
    "en": "I think you're overthinking this.",
    "zh": "我觉得你想得太多了。"
  },
  {
    "id": "feelings-019",
    "cat": "feelings",
    "en": "Let me know if you need any help.",
    "zh": "需要帮忙随时告诉我。"
  },
  {
    "id": "feelings-020",
    "cat": "feelings",
    "en": "I completely agree with your point.",
    "zh": "我完全同意你的观点。"
  },
  {
    "id": "feelings-021",
    "cat": "feelings",
    "en": "I'm afraid I can't agree with that.",
    "zh": "恐怕我不能同意这一点。"
  },
  {
    "id": "feelings-022",
    "cat": "feelings",
    "en": "You've got a good point there.",
    "zh": "你这话说得有道理。"
  },
  {
    "id": "feelings-023",
    "cat": "feelings",
    "en": "I see it differently, to be honest.",
    "zh": "说实话，我的看法不太一样。"
  },
  {
    "id": "feelings-024",
    "cat": "feelings",
    "en": "Let's agree to disagree on this one.",
    "zh": "这件事我们各持己见吧。"
  },
  {
    "id": "feelings-025",
    "cat": "feelings",
    "en": "That's exactly what I was thinking.",
    "zh": "我正是这么想的。"
  },
  {
    "id": "feelings-026",
    "cat": "feelings",
    "en": "I'm not sure I follow you.",
    "zh": "我没太听明白你的意思。"
  },
  {
    "id": "feelings-027",
    "cat": "feelings",
    "en": "Could you explain that a bit more?",
    "zh": "你能再多解释一下吗？"
  },
  {
    "id": "feelings-028",
    "cat": "feelings",
    "en": "What do you mean by that exactly?",
    "zh": "你这话具体是什么意思？"
  },
  {
    "id": "feelings-029",
    "cat": "feelings",
    "en": "Sorry, I think I misunderstood you.",
    "zh": "抱歉，我想我误会你的意思了。"
  },
  {
    "id": "feelings-030",
    "cat": "feelings",
    "en": "Let me make sure I've got this right.",
    "zh": "让我确认一下我理解得对不对。"
  },
  {
    "id": "feelings-031",
    "cat": "feelings",
    "en": "That's not what I meant at all.",
    "zh": "我根本不是那个意思。"
  },
  {
    "id": "feelings-032",
    "cat": "feelings",
    "en": "Can we clear this up before we go on?",
    "zh": "我们能不能先说清楚再继续？"
  },
  {
    "id": "feelings-033",
    "cat": "feelings",
    "en": "I owe you an apology for earlier.",
    "zh": "早些时候的事，我该向你道个歉。"
  },
  {
    "id": "feelings-034",
    "cat": "feelings",
    "en": "I'm truly sorry for the misunderstanding.",
    "zh": "对这场误会，我真的非常抱歉。"
  },
  {
    "id": "feelings-035",
    "cat": "feelings",
    "en": "Thank you so much for your patience.",
    "zh": "非常感谢你的耐心。"
  },
  {
    "id": "feelings-036",
    "cat": "feelings",
    "en": "I really appreciate everything you've done.",
    "zh": "你做的这一切，我真的很感激。"
  },
  {
    "id": "feelings-037",
    "cat": "feelings",
    "en": "Please accept my sincere apologies.",
    "zh": "请接受我诚挚的歉意。"
  },
  {
    "id": "feelings-038",
    "cat": "feelings",
    "en": "Thanks a lot for covering for me.",
    "zh": "多谢你替我顶班。"
  },
  {
    "id": "feelings-039",
    "cat": "feelings",
    "en": "Don't mention it, it was nothing.",
    "zh": "别客气，举手之劳而已。"
  },
  {
    "id": "feelings-040",
    "cat": "feelings",
    "en": "I'm grateful for your honest advice.",
    "zh": "我很感谢你坦诚的建议。"
  },
  {
    "id": "feelings-041",
    "cat": "feelings",
    "en": "Could you give me a hand with this?",
    "zh": "这个你能帮我一下吗？"
  },
  {
    "id": "feelings-042",
    "cat": "feelings",
    "en": "Would you mind opening the window?",
    "zh": "你介意把窗户打开吗？"
  },
  {
    "id": "feelings-043",
    "cat": "feelings",
    "en": "Can I ask you a quick question?",
    "zh": "我能问你一个简短的问题吗？"
  },
  {
    "id": "feelings-044",
    "cat": "feelings",
    "en": "Do you have a minute to talk?",
    "zh": "你有空聊两句吗？"
  },
  {
    "id": "feelings-045",
    "cat": "feelings",
    "en": "I'd like to ask a small favor.",
    "zh": "我想请你帮个小忙。"
  },
  {
    "id": "feelings-046",
    "cat": "feelings",
    "en": "Could you please speak a little slower?",
    "zh": "你能说慢一点吗？"
  },
  {
    "id": "feelings-047",
    "cat": "feelings",
    "en": "Maybe you should get some rest.",
    "zh": "也许你该休息一下。"
  },
  {
    "id": "feelings-048",
    "cat": "feelings",
    "en": "Have you thought about talking to her?",
    "zh": "你有没有想过和她谈谈？"
  },
  {
    "id": "feelings-049",
    "cat": "feelings",
    "en": "Why don't we take a short break?",
    "zh": "我们为什么不休息一下呢？"
  },
  {
    "id": "feelings-050",
    "cat": "feelings",
    "en": "If I were you, I'd wait a bit.",
    "zh": "如果我是你，我会再等等。"
  },
  {
    "id": "feelings-051",
    "cat": "feelings",
    "en": "It might help to write things down.",
    "zh": "把事情写下来可能会有帮助。"
  },
  {
    "id": "feelings-052",
    "cat": "feelings",
    "en": "Let's talk it over before deciding.",
    "zh": "做决定之前我们先商量一下。"
  },
  {
    "id": "feelings-053",
    "cat": "feelings",
    "en": "In my opinion, we should try again.",
    "zh": "在我看来，我们应该再试一次。"
  },
  {
    "id": "feelings-054",
    "cat": "feelings",
    "en": "To be honest, I don't think it'll work.",
    "zh": "说实话，我觉得这行不通。"
  },
  {
    "id": "feelings-055",
    "cat": "feelings",
    "en": "Personally, I prefer the first option.",
    "zh": "就我个人而言，我更倾向第一个方案。"
  },
  {
    "id": "feelings-056",
    "cat": "feelings",
    "en": "The way I see it, we're out of time.",
    "zh": "依我看，我们时间不够了。"
  },
  {
    "id": "feelings-057",
    "cat": "feelings",
    "en": "I really don't think that's a good idea.",
    "zh": "我真的觉得那不是个好主意。"
  },
  {
    "id": "feelings-058",
    "cat": "feelings",
    "en": "That's a fair point, but hear me out.",
    "zh": "你说得有道理，不过先听我说完。"
  },
  {
    "id": "feelings-059",
    "cat": "feelings",
    "en": "I couldn't agree more with you.",
    "zh": "我完全同意。"
  },
  {
    "id": "feelings-060",
    "cat": "feelings",
    "en": "Honestly, I'm not convinced yet.",
    "zh": "老实说，我还没被说服。"
  },
  {
    "id": "feelings-061",
    "cat": "feelings",
    "en": "Let's just be honest with each other.",
    "zh": "我们就坦诚相待吧。"
  },
  {
    "id": "feelings-062",
    "cat": "feelings",
    "en": "I know this is hard, but you're doing great.",
    "zh": "我知道这很难，但你做得很好。"
  },
  {
    "id": "feelings-063",
    "cat": "feelings",
    "en": "Hang in there, you're almost done.",
    "zh": "坚持住，你快完成了。"
  },
  {
    "id": "feelings-064",
    "cat": "feelings",
    "en": "Don't be so hard on yourself.",
    "zh": "别对自己那么苛刻。"
  },
  {
    "id": "feelings-065",
    "cat": "feelings",
    "en": "You did your best, and that counts.",
    "zh": "你已经尽力了，这很重要。"
  },
  {
    "id": "feelings-066",
    "cat": "feelings",
    "en": "Take your time, there's no rush.",
    "zh": "慢慢来，不着急。"
  },
  {
    "id": "feelings-067",
    "cat": "feelings",
    "en": "Everything will work out, you'll see.",
    "zh": "一切都会解决的，你会看到的。"
  },
  {
    "id": "feelings-068",
    "cat": "feelings",
    "en": "I'm proud of how far you've come.",
    "zh": "你走到这一步，我为你骄傲。"
  },
  {
    "id": "feelings-069",
    "cat": "feelings",
    "en": "It's okay to feel that way sometimes.",
    "zh": "有时候有那种感觉没关系的。"
  },
  {
    "id": "feelings-070",
    "cat": "feelings",
    "en": "Thanks, I really needed to hear that.",
    "zh": "谢谢，我真的很需要听到这句话。"
  },
  {
    "id": "feelings-071",
    "cat": "feelings",
    "en": "That means a lot to me, thank you.",
    "zh": "这对我意义重大，谢谢你。"
  },
  {
    "id": "feelings-072",
    "cat": "feelings",
    "en": "I'm sorry, but I have to say no.",
    "zh": "抱歉，但我得拒绝。"
  },
  {
    "id": "feelings-073",
    "cat": "feelings",
    "en": "I'd love to, but I'm busy that day.",
    "zh": "我很想去，但那天我很忙。"
  },
  {
    "id": "feelings-074",
    "cat": "feelings",
    "en": "That's not really my thing, sorry.",
    "zh": "那不太合我的口味，抱歉。"
  },
  {
    "id": "feelings-075",
    "cat": "feelings",
    "en": "I can't make it this time, maybe next time.",
    "zh": "这次我去不了，下次吧。"
  },
  {
    "id": "feelings-076",
    "cat": "feelings",
    "en": "I'd rather not talk about it now.",
    "zh": "我现在不太想谈这个。"
  },
  {
    "id": "feelings-077",
    "cat": "feelings",
    "en": "No thanks, I'm good for now.",
    "zh": "不用了，谢谢，我现在不需要。"
  },
  {
    "id": "feelings-078",
    "cat": "feelings",
    "en": "I'm afraid that's not possible.",
    "zh": "恐怕那不行。"
  },
  {
    "id": "feelings-079",
    "cat": "feelings",
    "en": "You look great in that color.",
    "zh": "你穿那个颜色很好看。"
  },
  {
    "id": "feelings-080",
    "cat": "feelings",
    "en": "Nice job on the presentation today!",
    "zh": "今天的演讲做得很棒！"
  },
  {
    "id": "feelings-081",
    "cat": "feelings",
    "en": "Your English is getting really good.",
    "zh": "你的英语越来越好了。"
  },
  {
    "id": "feelings-082",
    "cat": "feelings",
    "en": "You're always so thoughtful. Thank you.",
    "zh": "你总是这么体贴，谢谢你。"
  },
  {
    "id": "feelings-083",
    "cat": "feelings",
    "en": "That was a smart way to handle it.",
    "zh": "那样处理很聪明。"
  },
  {
    "id": "feelings-084",
    "cat": "feelings",
    "en": "I'm proud of you, seriously.",
    "zh": "说真的，我为你感到骄傲。"
  },
  {
    "id": "feelings-085",
    "cat": "feelings",
    "en": "You've really improved since last time.",
    "zh": "和上次相比，你进步很大。"
  },
  {
    "id": "feelings-086",
    "cat": "feelings",
    "en": "I'm listening. Go ahead.",
    "zh": "我在听，你说吧。"
  },
  {
    "id": "feelings-087",
    "cat": "feelings",
    "en": "Tell me more about how you feel.",
    "zh": "再多跟我说说你的感受。"
  },
  {
    "id": "feelings-088",
    "cat": "feelings",
    "en": "I hear what you're saying.",
    "zh": "你说的我听到了。"
  },
  {
    "id": "feelings-089",
    "cat": "feelings",
    "en": "That sounds really tough. I'm sorry.",
    "zh": "听起来真不容易，真为你难过。"
  },
  {
    "id": "feelings-090",
    "cat": "feelings",
    "en": "I get what you mean, that happens to me too.",
    "zh": "我明白你的意思，我也遇到过。"
  },
  {
    "id": "feelings-091",
    "cat": "feelings",
    "en": "Take your time and tell me the whole story.",
    "zh": "慢慢说，把整件事告诉我。"
  },
  {
    "id": "feelings-092",
    "cat": "feelings",
    "en": "How did that make you feel?",
    "zh": "那让你感觉怎么样？"
  },
  {
    "id": "feelings-093",
    "cat": "feelings",
    "en": "I understand, and I don't blame you.",
    "zh": "我理解，我不怪你。"
  },
  {
    "id": "feelings-094",
    "cat": "feelings",
    "en": "Are you free to chat for a few minutes?",
    "zh": "你有空聊几分钟吗？"
  },
  {
    "id": "feelings-095",
    "cat": "feelings",
    "en": "Can we talk about what happened yesterday?",
    "zh": "我们能聊聊昨天发生的事吗？"
  },
  {
    "id": "feelings-096",
    "cat": "feelings",
    "en": "Let me know when you're ready to talk.",
    "zh": "你准备好谈的时候告诉我。"
  },
  {
    "id": "feelings-097",
    "cat": "feelings",
    "en": "I just need some time alone right now.",
    "zh": "我现在只是需要一个人待一会儿。"
  },
  {
    "id": "feelings-098",
    "cat": "feelings",
    "en": "I'm not mad, I'm just disappointed.",
    "zh": "我没生气，我只是有点失望。"
  },
  {
    "id": "feelings-099",
    "cat": "feelings",
    "en": "That's none of my business, I know.",
    "zh": "我知道那不关我的事。"
  },
  {
    "id": "feelings-100",
    "cat": "feelings",
    "en": "I didn't mean to hurt your feelings.",
    "zh": "我不是有意伤害你的感情。"
  },
  {
    "id": "practical-001",
    "cat": "practical",
    "en": "I'd like to open a checking account, please.",
    "zh": "我想开一个支票账户。"
  },
  {
    "id": "practical-002",
    "cat": "practical",
    "en": "My card got declined even though I have money.",
    "zh": "我的卡刷不了，可我账户里明明有钱。"
  },
  {
    "id": "practical-003",
    "cat": "practical",
    "en": "Can you tell me my account balance?",
    "zh": "你能帮我查一下账户余额吗？"
  },
  {
    "id": "practical-004",
    "cat": "practical",
    "en": "Someone used my credit card without permission.",
    "zh": "有人未经允许用了我的信用卡。"
  },
  {
    "id": "practical-005",
    "cat": "practical",
    "en": "I need to report a lost debit card.",
    "zh": "我要挂失一张借记卡。"
  },
  {
    "id": "practical-006",
    "cat": "practical",
    "en": "How long does a wire transfer usually take?",
    "zh": "电汇一般要多久到账？"
  },
  {
    "id": "practical-007",
    "cat": "practical",
    "en": "The ATM ate my card and kept it.",
    "zh": "ATM 机把我的卡吞了，没吐出来。"
  },
  {
    "id": "practical-008",
    "cat": "practical",
    "en": "I want to dispute a charge on my statement.",
    "zh": "我想对账单上的一笔消费提出异议。"
  },
  {
    "id": "practical-009",
    "cat": "practical",
    "en": "Could you help me set up online banking?",
    "zh": "你能帮我开通网上银行吗？"
  },
  {
    "id": "practical-010",
    "cat": "practical",
    "en": "There's a hold on my account for some reason.",
    "zh": "我的账户不知为什么被冻结了。"
  },
  {
    "id": "practical-011",
    "cat": "practical",
    "en": "I need to mail this package to California.",
    "zh": "我要把这个包裹寄到加州。"
  },
  {
    "id": "practical-012",
    "cat": "practical",
    "en": "How much does it cost to send this overnight?",
    "zh": "这个隔夜快递要多少钱？"
  },
  {
    "id": "practical-013",
    "cat": "practical",
    "en": "Can I get a tracking number for this letter?",
    "zh": "这封信能给我一个追踪单号吗？"
  },
  {
    "id": "practical-014",
    "cat": "practical",
    "en": "The package I mailed last week never arrived.",
    "zh": "我上周寄的包裹一直没到。"
  },
  {
    "id": "practical-015",
    "cat": "practical",
    "en": "I'd like to buy a book of stamps.",
    "zh": "我想买一版邮票。"
  },
  {
    "id": "practical-016",
    "cat": "practical",
    "en": "Do I need to fill out a customs form?",
    "zh": "我需要填海关申报单吗？"
  },
  {
    "id": "practical-017",
    "cat": "practical",
    "en": "Please send this to the address on the envelope.",
    "zh": "请把这个寄到信封上的地址。"
  },
  {
    "id": "practical-018",
    "cat": "practical",
    "en": "My mailbox key is stuck and won't turn.",
    "zh": "我的信箱钥匙卡住了，转不动。"
  },
  {
    "id": "practical-019",
    "cat": "practical",
    "en": "I'm calling about the apartment listed online.",
    "zh": "我打电话来问一下网上登的那套公寓。"
  },
  {
    "id": "practical-020",
    "cat": "practical",
    "en": "Is the rent negotiable if I sign a year lease?",
    "zh": "如果我签一年租约，房租能商量吗？"
  },
  {
    "id": "practical-021",
    "cat": "practical",
    "en": "The landlord still hasn't returned my security deposit.",
    "zh": "房东还没退还我的押金。"
  },
  {
    "id": "practical-022",
    "cat": "practical",
    "en": "My heater stopped working two days ago.",
    "zh": "我的暖气两天前就坏了。"
  },
  {
    "id": "practical-023",
    "cat": "practical",
    "en": "Can I see the place sometime this weekend?",
    "zh": "这个周末我能去看看房子吗？"
  },
  {
    "id": "practical-024",
    "cat": "practical",
    "en": "There's a leak under the kitchen sink.",
    "zh": "厨房水槽下面漏水。"
  },
  {
    "id": "practical-025",
    "cat": "practical",
    "en": "I need to give my landlord thirty days' notice.",
    "zh": "我需要提前三十天通知房东。"
  },
  {
    "id": "practical-026",
    "cat": "practical",
    "en": "Our neighbors are really loud every single night.",
    "zh": "邻居每天晚上都特别吵。"
  },
  {
    "id": "practical-027",
    "cat": "practical",
    "en": "Does the rent include water and electricity?",
    "zh": "房租包含水电费吗？"
  },
  {
    "id": "practical-028",
    "cat": "practical",
    "en": "I locked myself out and need a spare key.",
    "zh": "我把自己锁在门外了，需要一把备用钥匙。"
  },
  {
    "id": "practical-029",
    "cat": "practical",
    "en": "My toilet keeps running and won't stop.",
    "zh": "我的马桶一直流水，停不下来。"
  },
  {
    "id": "practical-030",
    "cat": "practical",
    "en": "Could you send a plumber as soon as possible?",
    "zh": "你们能尽快派个水管工来吗？"
  },
  {
    "id": "practical-031",
    "cat": "practical",
    "en": "The power went out in half the apartment.",
    "zh": "公寓有一半的区域停电了。"
  },
  {
    "id": "practical-032",
    "cat": "practical",
    "en": "My air conditioner is making a strange noise.",
    "zh": "我的空调发出奇怪的响声。"
  },
  {
    "id": "practical-033",
    "cat": "practical",
    "en": "When can someone come fix the dishwasher?",
    "zh": "什么时候能有人来修洗碗机？"
  },
  {
    "id": "practical-034",
    "cat": "practical",
    "en": "The front door lock is broken and unsafe.",
    "zh": "前门的锁坏了，很不安全。"
  },
  {
    "id": "practical-035",
    "cat": "practical",
    "en": "The repairman left without finishing the job.",
    "zh": "修理工没修完就走了。"
  },
  {
    "id": "practical-036",
    "cat": "practical",
    "en": "Is there a fee for the maintenance visit?",
    "zh": "维修上门要收费吗？"
  },
  {
    "id": "practical-037",
    "cat": "practical",
    "en": "Someone stole my bike from the garage.",
    "zh": "有人从车库里偷了我的自行车。"
  },
  {
    "id": "practical-038",
    "cat": "practical",
    "en": "I need to file a police report for insurance.",
    "zh": "我需要报个警，用于保险理赔。"
  },
  {
    "id": "practical-039",
    "cat": "practical",
    "en": "My wallet was stolen on the subway this morning.",
    "zh": "今天早上我的钱包在地铁上被偷了。"
  },
  {
    "id": "practical-040",
    "cat": "practical",
    "en": "I think I left my phone in the taxi.",
    "zh": "我觉得我把手机落在出租车上了。"
  },
  {
    "id": "practical-041",
    "cat": "practical",
    "en": "Has anyone turned in a black backpack?",
    "zh": "有人上交过一个黑色双肩包吗？"
  },
  {
    "id": "practical-042",
    "cat": "practical",
    "en": "Call an ambulance right now.",
    "zh": "马上叫救护车。"
  },
  {
    "id": "practical-043",
    "cat": "practical",
    "en": "There's been a car accident at the intersection.",
    "zh": "十字路口发生了一起车祸。"
  },
  {
    "id": "practical-044",
    "cat": "practical",
    "en": "My neighbor's dog is attacking people outside.",
    "zh": "邻居家的狗在外面咬人。"
  },
  {
    "id": "practical-045",
    "cat": "practical",
    "en": "I smell gas coming from the kitchen.",
    "zh": "我闻到厨房里有煤气味。"
  },
  {
    "id": "practical-046",
    "cat": "practical",
    "en": "Someone is trying to break into my house.",
    "zh": "有人正试图闯进我家。"
  },
  {
    "id": "practical-047",
    "cat": "practical",
    "en": "I lost my passport while traveling abroad.",
    "zh": "我在国外旅行时把护照弄丢了。"
  },
  {
    "id": "practical-048",
    "cat": "practical",
    "en": "Can you describe the person who took it?",
    "zh": "你能描述一下那个人的样子吗？"
  },
  {
    "id": "practical-049",
    "cat": "practical",
    "en": "The fire alarm is going off in my building.",
    "zh": "我们楼的火警报警器一直在响。"
  },
  {
    "id": "practical-050",
    "cat": "practical",
    "en": "My friend fainted and won't wake up.",
    "zh": "我朋友晕倒了，叫不醒。"
  },
  {
    "id": "practical-051",
    "cat": "practical",
    "en": "I locked my keys inside the car.",
    "zh": "我把钥匙锁在车里了。"
  },
  {
    "id": "practical-052",
    "cat": "practical",
    "en": "Did anyone find a set of keys near the park?",
    "zh": "有人在公园附近捡到一串钥匙吗？"
  },
  {
    "id": "practical-053",
    "cat": "practical",
    "en": "I'd like to renew my driver's license.",
    "zh": "我想续一下驾照。"
  },
  {
    "id": "practical-054",
    "cat": "practical",
    "en": "What documents do I need for a passport?",
    "zh": "办护照需要哪些材料？"
  },
  {
    "id": "practical-055",
    "cat": "practical",
    "en": "My ID card expired last month.",
    "zh": "我的身份证上个月过期了。"
  },
  {
    "id": "practical-056",
    "cat": "practical",
    "en": "Can I make an appointment at the DMV?",
    "zh": "我可以在车管所预约吗？"
  },
  {
    "id": "practical-057",
    "cat": "practical",
    "en": "I need a copy of my birth certificate.",
    "zh": "我需要一份出生证明的复印件。"
  },
  {
    "id": "practical-058",
    "cat": "practical",
    "en": "How long will it take to process my application?",
    "zh": "我的申请要多久才能批下来？"
  },
  {
    "id": "practical-059",
    "cat": "practical",
    "en": "I moved, so I need to update my address.",
    "zh": "我搬家了，所以需要更新地址。"
  },
  {
    "id": "practical-060",
    "cat": "practical",
    "en": "Do you accept a utility bill as proof of address?",
    "zh": "你们接受水电费账单作为地址证明吗？"
  },
  {
    "id": "practical-061",
    "cat": "practical",
    "en": "My visa application was rejected without explanation.",
    "zh": "我的签证申请被拒了，也没给理由。"
  },
  {
    "id": "practical-062",
    "cat": "practical",
    "en": "Where do I go to get my fingerprints taken?",
    "zh": "采指纹要去哪里办？"
  },
  {
    "id": "practical-063",
    "cat": "practical",
    "en": "I've been on hold for forty minutes.",
    "zh": "我打客服电话已经等了四十分钟。"
  },
  {
    "id": "practical-064",
    "cat": "practical",
    "en": "Can I speak to a manager, please?",
    "zh": "请问我能和经理谈谈吗？"
  },
  {
    "id": "practical-065",
    "cat": "practical",
    "en": "This is the third time I've called about this.",
    "zh": "这已经是我第三次为这事打电话了。"
  },
  {
    "id": "practical-066",
    "cat": "practical",
    "en": "I want a refund for the damaged item.",
    "zh": "这个损坏的商品我要退款。"
  },
  {
    "id": "practical-067",
    "cat": "practical",
    "en": "You charged me twice for one order.",
    "zh": "你们一个订单收了我两次钱。"
  },
  {
    "id": "practical-068",
    "cat": "practical",
    "en": "Nobody has answered my emails in a week.",
    "zh": "我发了一周邮件都没人回。"
  },
  {
    "id": "practical-069",
    "cat": "practical",
    "en": "The service technician never showed up today.",
    "zh": "维修师傅今天根本没来。"
  },
  {
    "id": "practical-070",
    "cat": "practical",
    "en": "I'd like to cancel my subscription immediately.",
    "zh": "我想立刻取消订阅。"
  },
  {
    "id": "practical-071",
    "cat": "practical",
    "en": "That's not what I was promised on the phone.",
    "zh": "电话里答应我的可不是这样。"
  },
  {
    "id": "practical-072",
    "cat": "practical",
    "en": "Can you explain why my bill went up?",
    "zh": "你能解释一下我的账单为什么涨了吗？"
  },
  {
    "id": "practical-073",
    "cat": "practical",
    "en": "I'm not happy with how this was handled.",
    "zh": "我对这件事的处理方式不满意。"
  },
  {
    "id": "practical-074",
    "cat": "practical",
    "en": "Please transfer me to the billing department.",
    "zh": "请帮我转到账单部门。"
  },
  {
    "id": "practical-075",
    "cat": "practical",
    "en": "My internet has been down since yesterday.",
    "zh": "从昨天开始我的网络就断了。"
  },
  {
    "id": "practical-076",
    "cat": "practical",
    "en": "The Wi-Fi keeps disconnecting every few minutes.",
    "zh": "Wi-Fi 每隔几分钟就断一次。"
  },
  {
    "id": "practical-077",
    "cat": "practical",
    "en": "Can you send a technician to check the line?",
    "zh": "你们能派技术人员来检查线路吗？"
  },
  {
    "id": "practical-078",
    "cat": "practical",
    "en": "My phone has no signal inside the building.",
    "zh": "我的手机在楼里没信号。"
  },
  {
    "id": "practical-079",
    "cat": "practical",
    "en": "I can't connect to the network at all.",
    "zh": "我完全连不上网络。"
  },
  {
    "id": "practical-080",
    "cat": "practical",
    "en": "The router you sent me doesn't work.",
    "zh": "你们寄来的路由器用不了。"
  },
  {
    "id": "practical-081",
    "cat": "practical",
    "en": "How do I reset my password for the account?",
    "zh": "我该怎么重置账户密码？"
  },
  {
    "id": "practical-082",
    "cat": "practical",
    "en": "Someone hacked my email and changed the password.",
    "zh": "有人黑了我的邮箱，还改了密码。"
  },
  {
    "id": "practical-083",
    "cat": "practical",
    "en": "Is there an outage in my neighborhood right now?",
    "zh": "我这附近现在是不是断网了？"
  },
  {
    "id": "practical-084",
    "cat": "practical",
    "en": "The speed is much slower than I paid for.",
    "zh": "网速比我买的套餐慢多了。"
  },
  {
    "id": "practical-085",
    "cat": "practical",
    "en": "My package says delivered, but nothing arrived.",
    "zh": "包裹显示已送达，可我什么都没收到。"
  },
  {
    "id": "practical-086",
    "cat": "practical",
    "en": "Can you leave the box with the front desk?",
    "zh": "能把箱子放在前台吗？"
  },
  {
    "id": "practical-087",
    "cat": "practical",
    "en": "The courier left my parcel in the rain.",
    "zh": "快递员把我的包裹放在雨里了。"
  },
  {
    "id": "practical-088",
    "cat": "practical",
    "en": "We need to change the delivery address.",
    "zh": "我们需要改一下收货地址。"
  },
  {
    "id": "practical-089",
    "cat": "practical",
    "en": "Where can I pick up my missed delivery?",
    "zh": "错过的快递要去哪里取？"
  },
  {
    "id": "practical-090",
    "cat": "practical",
    "en": "The box was crushed when it arrived.",
    "zh": "箱子送到的时候已经压坏了。"
  },
  {
    "id": "practical-091",
    "cat": "practical",
    "en": "Please ring the doorbell instead of knocking.",
    "zh": "请按门铃，别敲门。"
  },
  {
    "id": "practical-092",
    "cat": "practical",
    "en": "My order shipped to the wrong apartment.",
    "zh": "我的订单寄到别的公寓去了。"
  },
  {
    "id": "practical-093",
    "cat": "practical",
    "en": "I'd like to book a haircut for Saturday.",
    "zh": "我想预约周六剪头发。"
  },
  {
    "id": "practical-094",
    "cat": "practical",
    "en": "Can I reschedule my dentist appointment?",
    "zh": "我能改一下看牙的预约吗？"
  },
  {
    "id": "practical-095",
    "cat": "practical",
    "en": "We need to cancel our appointment tomorrow.",
    "zh": "我们得取消明天的预约。"
  },
  {
    "id": "practical-096",
    "cat": "practical",
    "en": "Can I get an appointment for next Monday?",
    "zh": "我能预约下周一吗？"
  },
  {
    "id": "practical-097",
    "cat": "practical",
    "en": "What time should I arrive for my appointment?",
    "zh": "我预约了，应该几点到？"
  },
  {
    "id": "practical-098",
    "cat": "practical",
    "en": "I'm running late and may miss my slot.",
    "zh": "我要迟到了，可能赶不上预约。"
  },
  {
    "id": "practical-099",
    "cat": "practical",
    "en": "Could you squeeze me in before noon?",
    "zh": "能把我安排到中午之前吗？"
  },
  {
    "id": "practical-100",
    "cat": "practical",
    "en": "The clinic called to confirm my visit.",
    "zh": "诊所打电话来确认我的就诊时间。"
  }
];
