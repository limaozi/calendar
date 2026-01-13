// mbti.js - MBTI测试页面

// MBTI题库 - 每个维度5道题，共20道题，随机选择5道
const MBTI_QUESTIONS = [
  // E/I 维度 (外向/内向)
  {
    question: "在社交聚会中，你更倾向于：",
    options: ["主动与陌生人交谈", "只与熟悉的人聊天"],
    dimension: "EI",
    optionA: "E",
    optionB: "I"
  },
  {
    question: "周末你更愿意：",
    options: ["参加聚会或活动", "在家休息或做自己喜欢的事"],
    dimension: "EI",
    optionA: "E",
    optionB: "I"
  },
  {
    question: "做决定时，你更倾向于：",
    options: ["与他人讨论后再决定", "独自思考后决定"],
    dimension: "EI",
    optionA: "E",
    optionB: "I"
  },
  {
    question: "在团队中，你更愿意：",
    options: ["积极参与讨论", "先观察再发言"],
    dimension: "EI",
    optionA: "E",
    optionB: "I"
  },
  {
    question: "面对压力时，你更倾向于：",
    options: ["向他人寻求支持", "独自处理"],
    dimension: "EI",
    optionA: "E",
    optionB: "I"
  },
  
  // S/N 维度 (感觉/直觉)
  {
    question: "你更关注：",
    options: ["具体的事实和细节", "可能性和潜在意义"],
    dimension: "SN",
    optionA: "S",
    optionB: "N"
  },
  {
    question: "阅读时，你更偏好：",
    options: ["直接明了的说明", "富有想象力的故事"],
    dimension: "SN",
    optionA: "S",
    optionB: "N"
  },
  {
    question: "学习新知识时，你更倾向于：",
    options: ["通过实际练习", "通过理论理解"],
    dimension: "SN",
    optionA: "S",
    optionB: "N"
  },
  {
    question: "你更相信：",
    options: ["经验证明的事实", "直觉和灵感"],
    dimension: "SN",
    optionA: "S",
    optionB: "N"
  },
  {
    question: "解决问题时，你更倾向于：",
    options: ["使用已知的方法", "尝试创新的方法"],
    dimension: "SN",
    optionA: "S",
    optionB: "N"
  },
  
  // T/F 维度 (思考/情感)
  {
    question: "做决定时，你更注重：",
    options: ["逻辑和客观分析", "价值观和他人感受"],
    dimension: "TF",
    optionA: "T",
    optionB: "F"
  },
  {
    question: "面对冲突时，你更倾向于：",
    options: ["直接指出问题", "考虑对方感受"],
    dimension: "TF",
    optionA: "T",
    optionB: "F"
  },
  {
    question: "评价他人时，你更看重：",
    options: ["能力和效率", "人品和态度"],
    dimension: "TF",
    optionA: "T",
    optionB: "F"
  },
  {
    question: "工作中，你更重视：",
    options: ["完成任务的质量", "团队和谐的氛围"],
    dimension: "TF",
    optionA: "T",
    optionB: "F"
  },
  {
    question: "批评他人时，你更倾向于：",
    options: ["直接指出错误", "委婉表达建议"],
    dimension: "TF",
    optionA: "T",
    optionB: "F"
  },
  
  // J/P 维度 (判断/感知)
  {
    question: "你更偏好：",
    options: ["有计划的生活", "灵活自由的生活"],
    dimension: "JP",
    optionA: "J",
    optionB: "P"
  },
  {
    question: "面对截止日期，你更倾向于：",
    options: ["提前完成", "在截止前完成"],
    dimension: "JP",
    optionA: "J",
    optionB: "P"
  },
  {
    question: "旅行时，你更愿意：",
    options: ["制定详细计划", "随性探索"],
    dimension: "JP",
    optionA: "J",
    optionB: "P"
  },
  {
    question: "工作方式上，你更倾向于：",
    options: ["按计划执行", "根据情况调整"],
    dimension: "JP",
    optionA: "J",
    optionB: "P"
  },
  {
    question: "你更享受：",
    options: ["完成任务的成就感", "探索过程的新鲜感"],
    dimension: "JP",
    optionA: "J",
    optionB: "P"
  }
];

// MBTI类型描述
const MBTI_DESCRIPTIONS = {
  "INTJ": "建筑师 - 富有想象力和战略性的思想家，对自己的计划坚定不移。",
  "INTP": "逻辑学家 - 具有创新精神的思想家，对知识有着不可抑制的渴望。",
  "ENTJ": "指挥官 - 大胆、富有想象力且意志坚强的领导者，总能找到或创造解决方法。",
  "ENTP": "辩论家 - 聪明好奇的思想家，从不回避智力上的挑战。",
  "INFJ": "提倡者 - 富有创造力和洞察力的理想主义者，总是准备着帮助他人。",
  "INFP": "调停者 - 诗意、善良的利他主义者，总是热情地为好的事业提供帮助。",
  "ENFJ": "主人公 - 富有魅力、鼓舞人心的领导者，有使听众着迷的能力。",
  "ENFP": "竞选者 - 热情、有创造力且社交自由的人，永远不会被生活所困。",
  "ISTJ": "物流师 - 实用且注重事实的人，可靠性无可争议。",
  "ISFJ": "守卫者 - 非常专注而温暖的保护者，随时准备保护所爱的人。",
  "ESTJ": "总经理 - 出色的管理者，在管理事物或人员方面无与伦比。",
  "ESFJ": "执政官 - 极有同情心、受欢迎且尽责的人，总是热情地为他人提供帮助。",
  "ISTP": "鉴赏家 - 大胆而实用的实验家，善于使用各种工具。",
  "ISFP": "探险家 - 灵活而迷人的艺术家，随时准备探索新的可能性。",
  "ESTP": "企业家 - 聪明、精力充沛且善于感知的人，真正享受生活。",
  "ESFP": "表演者 - 自发的、精力充沛且热情的人，生活永远不会无聊。"
};

// 随机选择5道题，确保每个维度至少有一道题
function getRandomQuestions() {
  // 按维度分组
  const questionsByDimension = {
    EI: MBTI_QUESTIONS.filter(q => q.dimension === 'EI'),
    SN: MBTI_QUESTIONS.filter(q => q.dimension === 'SN'),
    TF: MBTI_QUESTIONS.filter(q => q.dimension === 'TF'),
    JP: MBTI_QUESTIONS.filter(q => q.dimension === 'JP')
  };
  
  // 从每个维度随机选择一道题
  const selected = [];
  const dimensions = ['EI', 'SN', 'TF', 'JP'];
  dimensions.forEach(dim => {
    const dimQuestions = questionsByDimension[dim];
    const randomIndex = Math.floor(Math.random() * dimQuestions.length);
    selected.push(dimQuestions[randomIndex]);
  });
  
  // 从所有题目中随机选择第5道题
  const remaining = MBTI_QUESTIONS.filter(q => !selected.includes(q));
  const randomIndex = Math.floor(Math.random() * remaining.length);
  selected.push(remaining[randomIndex]);
  
  // 打乱顺序
  return selected.sort(() => Math.random() - 0.5);
}

Page({
  data: {
    questions: [],
    currentQuestion: 0,
    totalQuestions: 5,
    currentQuestionData: {},
    selectedOption: null,
    answers: [],
    showResult: false,
    mbtiType: "",
    mbtiDescription: ""
  },
  
  onLoad() {
    // 随机选择5道题
    const randomQuestions = getRandomQuestions();
    this.setData({
      questions: randomQuestions,
      currentQuestionData: randomQuestions[0],
      answers: []
    });
  },
  
  // 选择选项
  selectOption(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      selectedOption: index
    });
  },
  
  // 下一题或提交
  nextQuestion() {
    if (this.data.selectedOption === null) {
      return;
    }
    
    const currentQ = this.data.questions[this.data.currentQuestion];
    const answer = {
      dimension: currentQ.dimension,
      choice: this.data.selectedOption === 0 ? currentQ.optionA : currentQ.optionB
    };
    
    const answers = [...this.data.answers, answer];
    
    if (this.data.currentQuestion < this.data.totalQuestions - 1) {
      // 下一题
      this.setData({
        currentQuestion: this.data.currentQuestion + 1,
        currentQuestionData: this.data.questions[this.data.currentQuestion + 1],
        selectedOption: null,
        answers: answers
      });
    } else {
      // 提交测试，计算MBTI类型
      this.submitTest(answers);
    }
  },
  
  // 提交测试并计算MBTI类型
  submitTest(answers) {
    // 统计每个维度的得分
    const scores = {
      E: 0, I: 0,
      S: 0, N: 0,
      T: 0, F: 0,
      J: 0, P: 0
    };
    
    answers.forEach(answer => {
      scores[answer.choice]++;
    });
    
    // 确定每个维度的类型
    const ei = scores.E >= scores.I ? 'E' : 'I';
    const sn = scores.S >= scores.N ? 'S' : 'N';
    const tf = scores.T >= scores.F ? 'T' : 'F';
    const jp = scores.J >= scores.P ? 'J' : 'P';
    
    const mbtiType = ei + sn + tf + jp;
    const description = MBTI_DESCRIPTIONS[mbtiType] || "您的性格类型：" + mbtiType;
    
    this.setData({
      showResult: true,
      mbtiType: mbtiType,
      mbtiDescription: description
    });
  },
  
  // 重新测试
  restartTest() {
    const randomQuestions = getRandomQuestions();
    this.setData({
      questions: randomQuestions,
      currentQuestion: 0,
      currentQuestionData: randomQuestions[0],
      selectedOption: null,
      answers: [],
      showResult: false,
      mbtiType: "",
      mbtiDescription: ""
    });
  },
  
  // 返回首页
  goBack() {
    wx.navigateBack();
  }
});
