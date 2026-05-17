import type { SurveyBank } from "@/survey/types"

export const SURVEY_BANK: SurveyBank = {
  version: "v1",
  scale: {
    min: 1,
    max: 5,
    labels: {
      1: "非常不同意",
      2: "比较不同意",
      3: "不确定",
      4: "比较同意",
      5: "非常同意",
    },
  },
  sections: [
    {
      id: "A",
      title: "关系满意度与需求落差",
      description: "聚焦“我想要什么”与“现实发生了什么”。",
      itemIds: ["q1", "q2", "q3", "q4", "q5", "q6"],
    },
    {
      id: "B",
      title: "沟通与冲突方式",
      description: "聚焦冲突升级点、回避/攻击模式，以及修复能力。",
      itemIds: ["q7", "q8", "q9", "q10", "q11", "q12", "q13"],
    },
    {
      id: "C",
      title: "依恋焦虑（安全感）",
      description: "聚焦担心失去、求证需求与分离焦虑。",
      itemIds: ["q14", "q15", "q16", "q17", "q18", "q19"],
    },
    {
      id: "D",
      title: "依恋回避（亲密距离）",
      description: "聚焦回避表达、害怕被控制与亲密距离的拉扯。",
      itemIds: ["q20", "q21", "q22", "q23", "q24", "q25"],
    },
    {
      id: "E",
      title: "信任与嫉妒",
      description: "聚焦事实与猜测、边界共识与第三方敏感。",
      itemIds: ["q26", "q27", "q28", "q29", "q30", "q31"],
    },
    {
      id: "F",
      title: "情绪调节与冲动",
      description: "聚焦失控、后悔、报复性行为与自我降温能力。",
      itemIds: ["q32", "q33", "q34", "q35", "q36"],
    },
    {
      id: "G",
      title: "自我价值与关系自尊",
      description: "聚焦自我否定、讨好依赖、边界与自我感。",
      itemIds: ["q37", "q38", "q39", "q40", "q41"],
    },
    {
      id: "H",
      title: "低落/焦虑线索（轻筛）",
      description: "仅用于当前状态线索提示，不替代任何诊断。",
      itemIds: ["q42", "q43", "q44", "q45"],
    },
  ],
  items: [
    { id: "q1", dimension: "relationship_satisfaction", prompt: "我能在这段关系里感到被理解和被支持。", reverse: true },
    { id: "q2", dimension: "relationship_satisfaction", prompt: "我常觉得对方并不知道我真正想要什么。", risk: "medium" },
    { id: "q3", dimension: "relationship_satisfaction", prompt: "这段关系让我更像“更好的自己”。", reverse: true },
    { id: "q4", dimension: "relationship_satisfaction", prompt: "我经常为了维持关系而压下自己的真实需求。", risk: "medium" },
    { id: "q5", dimension: "relationship_satisfaction", prompt: "我对未来是否能一起走下去缺乏清晰感。", risk: "medium" },
    { id: "q6", dimension: "relationship_satisfaction", prompt: "我们能比较公平地分担责任与付出。", reverse: true },

    { id: "q7", dimension: "communication_conflict", prompt: "我们在发生分歧时，最终能回到“解决问题”而不是互相伤害。", reverse: true },
    { id: "q8", dimension: "communication_conflict", prompt: "我在冲突时会用更强烈的话来证明自己有多委屈。", risk: "medium" },
    { id: "q9", dimension: "communication_conflict", prompt: "冲突后，我更倾向于冷处理/回避沟通。", risk: "medium" },
    { id: "q10", dimension: "communication_conflict", prompt: "我能在情绪上来时先暂停，而不是立刻升级争吵。", reverse: true },
    { id: "q11", dimension: "communication_conflict", prompt: "我经常反复翻旧账来证明对方不可靠。", risk: "medium" },
    { id: "q12", dimension: "communication_conflict", prompt: "我们能在冲突后做“修复”（道歉、解释、约定下一次怎么做）。", reverse: true },
    { id: "q13", dimension: "communication_conflict", prompt: "我觉得沟通没有用，所以我会放弃表达。", risk: "medium" },

    { id: "q14", dimension: "attachment_anxiety", prompt: "当对方回复慢/不在身边时，我会很快联想到“不在乎我/要离开我”。", risk: "medium" },
    { id: "q15", dimension: "attachment_anxiety", prompt: "我需要对方频繁确认爱我，才会安心。", risk: "medium" },
    { id: "q16", dimension: "attachment_anxiety", prompt: "我会因为害怕失去而做出自己也不喜欢的行为（比如纠缠、试探、拉扯）。", risk: "medium" },
    { id: "q17", dimension: "attachment_anxiety", prompt: "即使对方解释了，我还是很难真正放心。", risk: "medium" },
    { id: "q18", dimension: "attachment_anxiety", prompt: "我更在意“对方会不会离开”，而不是“我们如何一起变好”。", risk: "medium" },
    { id: "q19", dimension: "attachment_anxiety", prompt: "当关系稳定时，我反而会不习惯，担心“是不是暴风雨前的平静”。", risk: "medium" },

    { id: "q20", dimension: "attachment_avoidance", prompt: "当对方需要靠近或谈深层感受时，我会想退开或转移话题。", risk: "medium" },
    { id: "q21", dimension: "attachment_avoidance", prompt: "我更习惯自己消化情绪，不太愿意让对方看到脆弱。", risk: "medium" },
    { id: "q22", dimension: "attachment_avoidance", prompt: "我担心亲密会让我失去自由或被控制。", risk: "medium" },
    { id: "q23", dimension: "attachment_avoidance", prompt: "我会用忙/冷淡来避免冲突进一步扩大。", risk: "medium" },
    { id: "q24", dimension: "attachment_avoidance", prompt: "我很难说出“我需要你怎么做”，更倾向于沉默。", risk: "medium" },
    { id: "q25", dimension: "attachment_avoidance", prompt: "我有时会用“断联/拉黑/分手”来结束压力。", risk: "high" },

    { id: "q26", dimension: "trust_jealousy", prompt: "我愿意相信对方说的话，除非有明确证据推翻。", reverse: true },
    { id: "q27", dimension: "trust_jealousy", prompt: "我会反复检查细节（朋友圈、聊天、定位等）来获得安全感。", risk: "medium" },
    { id: "q28", dimension: "trust_jealousy", prompt: "只要出现潜在第三方，我就很难保持平静。", risk: "medium" },
    { id: "q29", dimension: "trust_jealousy", prompt: "我能区分“事实”与“猜测”，并在沟通时说清楚两者。", reverse: true },
    { id: "q30", dimension: "trust_jealousy", prompt: "我们对边界（与异性互动、社交透明度等）有相对一致的共识。", reverse: true },
    { id: "q31", dimension: "trust_jealousy", prompt: "我经常在脑内演练最坏结果，导致更难信任。", risk: "medium" },

    { id: "q32", dimension: "emotion_regulation", prompt: "我会因为情绪失控做出伤害关系的行为，之后又强烈后悔。", risk: "medium" },
    { id: "q33", dimension: "emotion_regulation", prompt: "我能在情绪强烈时用一些方法让自己降温（呼吸、离开现场、写下来等）。", reverse: true },
    { id: "q34", dimension: "emotion_regulation", prompt: "我常感觉自己被情绪推着走，很难停下来。", risk: "medium" },
    { id: "q35", dimension: "emotion_regulation", prompt: "我会通过报复/冷暴力来让对方“感受到我的痛”。", risk: "high" },
    { id: "q36", dimension: "emotion_regulation", prompt: "我能在事后更清楚地复盘：我当时到底在害怕什么/想要什么。", reverse: true },

    { id: "q37", dimension: "self_worth", prompt: "我经常怀疑自己不够好，所以配不上被好好对待。", risk: "medium" },
    { id: "q38", dimension: "self_worth", prompt: "我会为了不被抛弃而讨好、过度付出或降低底线。", risk: "medium" },
    { id: "q39", dimension: "self_worth", prompt: "我能在关系里保留自己的生活与边界，而不是把全部重心放在对方身上。", reverse: true },
    { id: "q40", dimension: "self_worth", prompt: "当对方做不到我期待的样子时，我会把问题归咎为“是我不值得”。", risk: "medium" },
    { id: "q41", dimension: "self_worth", prompt: "我能坚定表达底线，即使对方可能不开心。", reverse: true },

    { id: "q42", dimension: "mood_anxiety", prompt: "最近两周，我经常感到情绪低落、提不起劲。", risk: "medium" },
    { id: "q43", dimension: "mood_anxiety", prompt: "最近两周，我经常感到紧张、焦虑或坐立不安。", risk: "medium" },
    { id: "q44", dimension: "mood_anxiety", prompt: "最近两周，我对很多事失去兴趣或快乐感。", risk: "medium" },
    { id: "q45", dimension: "mood_anxiety", prompt: "最近两周，我很难放松，脑子停不下来。", risk: "medium" },
  ],
}

export const QUESTION_ORDER = SURVEY_BANK.sections.flatMap((s) => s.itemIds)
