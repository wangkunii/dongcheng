// 题库数据
window.quizBank = {
    singleChoice: [
        {
            id: 1,
            question: "手持电动工具主安规标准系列是？",
            options: ["A. IEC 60335", "B. IEC 60745", "C. IEC 60529", "D. IEC 61000"],
            answer: "B",
            explanation: "IEC 60745是手持电动工具的核心安全标准系列，涵盖了电动工具的电气安全、机械安全、热安全等各方面要求。IEC 60335是家电标准，IEC 60529是IP防护等级标准，IEC 61000是EMC标准系列。"
        },
        {
            id: 2,
            question: "电动工具&家电通用EMC骚扰标准是？",
            options: ["A. EN 55014", "B. EN 300328", "C. EN 60950", "D. EN 62477"],
            answer: "A",
            explanation: "EN 55014是电动工具和家用电器的EMC骚扰标准，分为-1部分（骚扰限值）和-2部分（抗扰度）。EN 300328是无线设备标准，EN 60950是IT设备安全标准。"
        },
        {
            id: 3,
            question: "IP防护等级标准编号是？",
            options: ["A. IEC 60664", "B. IEC 60529", "C. IEC 60745", "D. IEC 60335"],
            answer: "B",
            explanation: "IEC 60529规定了外壳防护等级（IP代码）的测试方法和要求。第一位数字表示防尘等级（0-6），第二位数字表示防水等级（0-8）。"
        },
        {
            id: 4,
            question: "爬电距离与电气间隙核心标准？",
            options: ["A. IEC 60664", "B. IEC 60245", "C. IEC 60884", "D. IEC 61000-4-2"],
            answer: "A",
            explanation: "IEC 60664是爬电距离和电气间隙的核心标准，规定了不同电压等级和污染等级下的最小爬电距离和电气间隙要求，是电气安全设计的基础。"
        },
        {
            id: 5,
            question: "ESD静电抗扰标准编号？",
            options: ["A. IEC 61000-4-2", "B. IEC 61000-4-3", "C. IEC 61000-4-4", "D. IEC 61000-4-5"],
            answer: "A",
            explanation: "IEC 61000-4-2是静电放电抗扰度测试标准，规定了接触放电和空气放电的测试方法和等级要求。常见等级：接触放电±6kV，空气放电±8kV。"
        },
        {
            id: 6,
            question: "实验室CNAS认可依据标准？",
            options: ["A. ISO 9001", "B. ISO/IEC 17025", "C. IEC 60745", "D. GB 4706"],
            answer: "B",
            explanation: "ISO/IEC 17025是实验室能力认可的核心标准，规定了实验室在管理和技术方面的要求。CNAS（中国合格评定国家认可委员会）依据此标准对实验室进行认可。"
        },
        {
            id: 7,
            question: "电快速脉冲EFT对应标准？",
            options: ["A. 61000-4-2", "B. 61000-4-4", "C. 61000-4-5", "D. 61000-4-8"],
            answer: "B",
            explanation: "IEC 61000-4-4是电快速脉冲群抗扰度测试标准，模拟电网中的瞬态干扰。常见等级：电源端口±2kV，信号端口±1kV。"
        },
        {
            id: 8,
            question: "家用和类似电器安规国标？",
            options: ["A. GB 3883", "B. GB 4706", "C. GB 2423", "D. GB 17625"],
            answer: "B",
            explanation: "GB 4706是家用电器安全的国家标准系列，等同采用IEC 60335。GB 3883是电动工具国标，GB 2423是环境试验标准，GB 17625是谐波标准。"
        },
        {
            id: 9,
            question: "环境可靠性试验国标系列？",
            options: ["A. GB/T 2423", "B. GB 3883", "C. GB 4706", "D. GB 17625"],
            answer: "A",
            explanation: "GB/T 2423是电工电子产品环境试验的国家标准系列，等同采用IEC 60068，涵盖高低温、温湿度循环、冷热冲击、盐雾等环境试验方法。"
        },
        {
            id: 10,
            question: "浪涌雷击测试标准？",
            options: ["A. 61000-4-3", "B. 61000-4-5", "C. 61000-4-6", "D. 61000-4-2"],
            answer: "B",
            explanation: "IEC 61000-4-5是浪涌（雷击）抗扰度测试标准，模拟雷电感应或开关操作引起的过电压。常见等级：线-线±1kV，线-地±2kV。"
        },
        {
            id: 11,
            question: "Class I电动工具的特点是？",
            options: ["A. 双重绝缘", "B. 加强绝缘", "C. 接地保护", "D. 安全特低电压"],
            answer: "C",
            explanation: "Class I工具依靠接地保护来确保安全，工具外壳通过接地线连接到大地。Class II是双重绝缘/加强绝缘，Class III是安全特低电压。"
        },
        {
            id: 12,
            question: "耐压测试的目的是？",
            options: ["A. 测试接地连续性", "B. 验证绝缘强度", "C. 测量温升", "D. 检查泄漏电流"],
            answer: "B",
            explanation: "耐压测试（Dielectric Withstand Test）用于验证产品绝缘系统在规定电压下的耐压能力，确保不会发生绝缘击穿导致电击危险。"
        },
        {
            id: 13,
            question: "锂电池安全标准是？",
            options: ["A. IEC 60745", "B. IEC 62133", "C. IEC 60335", "D. IEC 60529"],
            answer: "B",
            explanation: "IEC 62133是便携式锂电池的安全标准，涵盖了锂电池的电气安全、机械安全和环境安全要求，包括过充、过放、短路、挤压、穿刺等测试。"
        },
        {
            id: 14,
            question: "传导骚扰测试频率范围通常是？",
            options: ["A. 30MHz-1GHz", "B. 150kHz-30MHz", "C. 2.4GHz-5GHz", "D. 50Hz-60Hz"],
            answer: "B",
            explanation: "传导骚扰测试频率范围通常为150kHz-30MHz，通过电源线传播的电磁骚扰。辐射骚扰测试频率范围通常为30MHz-1GHz。"
        },
        {
            id: 15,
            question: "谐波电流标准是？",
            options: ["A. IEC 61000-3-2", "B. IEC 61000-3-3", "C. IEC 61000-4-2", "D. IEC 61000-4-5"],
            answer: "A",
            explanation: "IEC 61000-3-2是谐波电流发射限值标准，限制非线性负载注入电网的谐波电流，防止电网污染。IEC 61000-3-3是电压闪烁标准。"
        }
    ],
    trueFalse: [
        {
            id: 1,
            question: "GB 3883 对应等同采用 IEC 60745。",
            answer: true,
            explanation: "正确。GB 3883是我国电动工具安全国家标准，等同采用IEC 60745国际标准，两者技术内容完全一致。"
        },
        {
            id: 2,
            question: "EN 55014 只有辐射骚扰，不含传导骚扰。",
            answer: false,
            explanation: "错误。EN 55014-1同时包含辐射骚扰和传导骚扰两部分测试要求，是电动工具和家电的完整EMC骚扰标准。"
        },
        {
            id: 3,
            question: "IP等级第一位是防尘，第二位是防水。",
            answer: true,
            explanation: "正确。IP代码由两位数字组成，第一位表示防尘等级（0-6），第二位表示防水等级（0-8）。例如IP54表示防尘、防溅水。"
        },
        {
            id: 4,
            question: "ISO/IEC 17025 只管设备，不管人员能力。",
            answer: false,
            explanation: "错误。ISO/IEC 17025对人员能力有明确要求，包括人员资质、培训、考核和能力评估，是实验室管理体系的重要组成部分。"
        },
        {
            id: 5,
            question: "温升测试属于安规必测项目，不属于可靠性。",
            answer: false,
            explanation: "错误。温升测试既是安规必测项目（考核安全风险），也是可靠性测试项目（考核长期使用稳定性）。温升过高会加速绝缘老化，影响产品寿命。"
        },
        {
            id: 6,
            question: "Class B设备的EMC限值比Class A更严格。",
            answer: true,
            explanation: "正确。Class B适用于住宅和商业环境，限值更严格；Class A适用于工业环境，限值相对宽松。"
        },
        {
            id: 7,
            question: "ESD测试只需要进行接触放电。",
            answer: false,
            explanation: "错误。ESD测试包括接触放电和空气放电两种方式，接触放电模拟人体直接接触，空气放电模拟静电感应放电。"
        },
        {
            id: 8,
            question: "锂电池挤压测试是为了验证电池的机械安全性。",
            answer: true,
            explanation: "正确。锂电池挤压测试是滥用测试的一种，模拟电池受到挤压时的安全性，要求不发生起火、爆炸等危险。"
        },
        {
            id: 9,
            question: "接地电阻测试只需要测量一次即可。",
            answer: false,
            explanation: "错误。接地电阻测试需要在不同条件下进行，包括冷态和热态测试，确保接地系统在各种工况下都能正常工作。"
        },
        {
            id: 10,
            question: "浪涌测试只需要测试线对地。",
            answer: false,
            explanation: "错误。浪涌测试需要测试线对线和线对地两种情况，模拟不同的雷击场景，确保设备在各种浪涌情况下都能正常工作。"
        }
    ],
    essay: [
        {
            id: 1,
            question: "简单说明：电动工具安规测试，核心目的是控制哪几类安全风险？",
            answer: "电动工具安规测试的核心目的是控制以下几类安全风险：\n\n1. 电击风险：通过绝缘测试、耐压测试、接地连续性测试等，防止用户触电。\n\n2. 火灾风险：通过温升测试、异常工况测试（堵转、过载、短路）等，防止过热引发火灾。\n\n3. 机械伤害风险：通过机械强度测试、跌落测试、开关寿命测试等，防止外壳破裂、零件脱落等造成的机械伤害。\n\n4. 能量危险：对于电池驱动工具，通过电池滥用测试（挤压、穿刺、短路）等，防止电池起火或爆炸。",
            keyPoints: ["电击风险", "火灾风险", "机械伤害风险", "能量危险"]
        },
        {
            id: 2,
            question: "简单说明：EMC测试里 Class A 和 Class B 大致适用什么产品场景？",
            answer: "Class A和Class B是EMC骚扰限值的两个等级：\n\n1. Class A：适用于工业环境使用的设备。这类设备通常安装在工厂、车间等工业场所，周围电磁环境相对恶劣，限值要求相对宽松。\n\n2. Class B：适用于住宅、商业和轻工业环境使用的设备。这类设备通常直接面向消费者，使用环境靠近居民生活区，限值要求更严格，以保护广播、电视和其他电子设备不受干扰。\n\n电动工具如果用于工业场景可申请Class A，如果面向普通消费者家用则需满足Class B要求。",
            keyPoints: ["Class A适用于工业环境", "Class B适用于住宅/商业环境", "Class B限值更严格"]
        },
        {
            id: 3,
            question: "简单说明：锂电池安全测试主要包含哪些项目？",
            answer: "锂电池安全测试主要包含以下项目：\n\n1. 电气安全测试：过充保护、过放保护、短路保护、过流保护、温度保护等功能测试。\n\n2. 机械安全测试：挤压测试、穿刺测试、跌落测试、冲击测试等滥用测试。\n\n3. 环境安全测试：高温测试、低温测试、温度循环测试、热滥用测试等。\n\n4. 充电安全测试：正常充电、异常充电（如反接、过压充电）等测试。",
            keyPoints: ["电气安全测试", "机械安全测试", "环境安全测试", "充电安全测试"]
        },
        {
            id: 4,
            question: "简单说明：ISO/IEC 17025对实验室设备管理有哪些要求？",
            answer: "ISO/IEC 17025对实验室设备管理的要求主要包括：\n\n1. 设备校准：所有测量设备需定期校准或检定，校准证书需包含必要信息。\n\n2. 设备标识：设备需有清晰的标识，标明校准状态（合格/不合格/准用）。\n\n3. 期间核查：对于使用频繁或关键设备，需进行期间核查以确保设备持续符合要求。\n\n4. 设备维护：建立设备维护计划，定期进行保养和维护。\n\n5. 设备记录：建立设备台账，记录设备的购置、校准、维护、使用等信息。",
            keyPoints: ["定期校准", "状态标识", "期间核查", "维护保养", "记录管理"]
        },
        {
            id: 5,
            question: "简单说明：EMC整改中，辐射骚扰超标的常见整改措施有哪些？",
            answer: "辐射骚扰超标的常见整改措施包括：\n\n1. 优化接地布局：确保良好的接地系统，减小接地环路面积。\n\n2. 增加屏蔽措施：对辐射源进行屏蔽，使用屏蔽材料包裹关键部件。\n\n3. 优化滤波电路：增加EMI滤波器，特别是共模电感和X/Y电容。\n\n4. 降低开关频率：适当降低开关电源的开关频率，减少高频辐射。\n\n5. 优化PCB布线：减小信号环路面积，使用地线平面，合理布局敏感电路。",
            keyPoints: ["优化接地", "增加屏蔽", "优化滤波", "降低频率", "PCB优化"]
        }
    ]
};

// 当前考试题目
let currentQuiz = {
    singleChoice: [],
    trueFalse: [],
    essay: []
};

// 用户答案
let userAnswers = {
    singleChoice: {},
    trueFalse: {},
    essay: {}
};

// 显示指定模块
function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    document.querySelectorAll('.nav-tabs button').forEach(btn => {
        btn.classList.remove('active');
        // 根据sectionId设置对应按钮为active
        if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(sectionId)) {
            btn.classList.add('active');
        }
    });
    document.getElementById(sectionId).classList.add('active');
}

// 随机抽取题目
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// 开始考试
function startQuiz() {
    // 随机抽取题目
    currentQuiz.singleChoice = shuffleArray(quizBank.singleChoice).slice(0, 10);
    currentQuiz.trueFalse = shuffleArray(quizBank.trueFalse).slice(0, 5);
    currentQuiz.essay = shuffleArray(quizBank.essay).slice(0, 2);

    // 重置用户答案
    userAnswers = {
        singleChoice: {},
        trueFalse: {},
        essay: {}
    };

    // 显示考试内容
    document.getElementById('quizContent').style.display = 'block';
    document.getElementById('resultPanel').style.display = 'none';

    // 生成单选题
    generateSingleChoiceQuestions();

    // 生成判断题
    generateTrueFalseQuestions();

    // 生成简答题
    generateEssayQuestions();

    // 更新进度条
    updateProgress();
}

// 生成单选题
function generateSingleChoiceQuestions() {
    const container = document.getElementById('singleChoiceQuestions');
    container.innerHTML = '';

    currentQuiz.singleChoice.forEach((q, index) => {
        const questionItem = document.createElement('div');
        questionItem.className = 'question-item';
        questionItem.innerHTML = `
            <div class="question">${index + 1}. ${q.question}</div>
            <div class="options">
                ${q.options.map(option => `
                    <button class="option-btn" onclick="selectAnswer('singleChoice', ${q.id}, '${option.charAt(0)}', this)">${option}</button>
                `).join('')}
            </div>
            <div class="explanation" id="exp_sc_${q.id}">
                <h4>💡 答案解析</h4>
                <p>正确答案：${q.answer}<br>${q.explanation}</p>
            </div>
        `;
        container.appendChild(questionItem);
    });
}

// 生成判断题
function generateTrueFalseQuestions() {
    const container = document.getElementById('trueFalseQuestions');
    container.innerHTML = '';

    currentQuiz.trueFalse.forEach((q, index) => {
        const questionItem = document.createElement('div');
        questionItem.className = 'question-item';
        questionItem.innerHTML = `
            <div class="question">${index + 1}. ${q.question}</div>
            <div class="options">
                <button class="option-btn" onclick="selectAnswer('trueFalse', ${q.id}, true, this)">✓ 正确</button>
                <button class="option-btn" onclick="selectAnswer('trueFalse', ${q.id}, false, this)">✗ 错误</button>
            </div>
            <div class="explanation" id="exp_tf_${q.id}">
                <h4>💡 答案解析</h4>
                <p>正确答案：${q.answer ? '正确' : '错误'}<br>${q.explanation}</p>
            </div>
        `;
        container.appendChild(questionItem);
    });
}

// 生成简答题
function generateEssayQuestions() {
    const container = document.getElementById('essayQuestions');
    container.innerHTML = '';

    currentQuiz.essay.forEach((q, index) => {
        const questionItem = document.createElement('div');
        questionItem.className = 'question-item';
        questionItem.innerHTML = `
            <div class="question">${index + 1}. ${q.question}</div>
            <textarea class="option-btn" style="min-height: 120px; resize: vertical;" placeholder="请输入你的答案..." oninput="userAnswers.essay[${q.id}] = this.value"></textarea>
            <div class="explanation" id="exp_essay_${q.id}">
                <h4>💡 参考答案</h4>
                <p>${q.answer}</p>
            </div>
        `;
        container.appendChild(questionItem);
    });
}

// 选择答案
function selectAnswer(type, questionId, answer, element) {
    // 保存答案
    userAnswers[type][questionId] = answer;

    // 更新UI
    const options = element.parentElement.querySelectorAll('.option-btn');
    options.forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');

    updateProgress();
}

// 更新进度
function updateProgress() {
    const totalQuestions = 10 + 5 + 2;
    let answered = 0;

    answered += Object.keys(userAnswers.singleChoice).length;
    answered += Object.keys(userAnswers.trueFalse).length;
    answered += Object.keys(userAnswers.essay).filter(id => userAnswers.essay[id] && userAnswers.essay[id].trim()).length;

    const progress = (answered / totalQuestions) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
}

// 提交考试
function submitQuiz() {
    // 计算得分
    let score = 0;
    let total = 0;

    // 单选题：每题5分
    total += 10 * 5;
    currentQuiz.singleChoice.forEach(q => {
        if (userAnswers.singleChoice[q.id] === q.answer) {
            score += 5;
        }
    });

    // 判断题：每题4分
    total += 5 * 4;
    currentQuiz.trueFalse.forEach(q => {
        if (userAnswers.trueFalse[q.id] === q.answer) {
            score += 4;
        }
    });

    // 简答题：每题15分
    total += 2 * 15;
    currentQuiz.essay.forEach(q => {
        const userAnswer = userAnswers.essay[q.id] || '';
        let essayScore = 0;
        q.keyPoints.forEach(point => {
            if (userAnswer.includes(point)) {
                essayScore += 5;
            }
        });
        score += Math.min(essayScore, 15);
    });

    // 显示结果
    document.getElementById('scoreDisplay').textContent = `${score}/${total}`;
    document.getElementById('feedbackDisplay').textContent = getFeedback(score, total);
    document.getElementById('resultPanel').style.display = 'block';
}

// 获取反馈
function getFeedback(score, total) {
    const percentage = (score / total) * 100;
    if (percentage >= 90) return '🎉 优秀！你是安规专家！';
    if (percentage >= 80) return '👍 很好！继续保持！';
    if (percentage >= 70) return '💪 不错！还有提升空间！';
    if (percentage >= 60) return '📚 需要加强学习！';
    return '⏰ 加油！多复习知识点！';
}

// 显示答案解析
function showAnswers() {
    // 显示单选题解析
    currentQuiz.singleChoice.forEach(q => {
        const explanation = document.getElementById(`exp_sc_${q.id}`);
        explanation.classList.add('show');

        // 标记正确/错误答案
        const options = explanation.parentElement.querySelectorAll('.option-btn');
        options.forEach(opt => {
            opt.classList.remove('selected', 'correct', 'incorrect');
            if (opt.textContent.charAt(0) === q.answer) {
                opt.classList.add('correct');
            } else if (opt.textContent.charAt(0) === userAnswers.singleChoice[q.id]) {
                opt.classList.add('incorrect');
            }
        });
    });

    // 显示判断题解析
    currentQuiz.trueFalse.forEach(q => {
        const explanation = document.getElementById(`exp_tf_${q.id}`);
        explanation.classList.add('show');

        const options = explanation.parentElement.querySelectorAll('.option-btn');
        options.forEach(opt => {
            opt.classList.remove('selected', 'correct', 'incorrect');
            const isTrueOption = opt.textContent.includes('正确');
            if ((isTrueOption && q.answer) || (!isTrueOption && !q.answer)) {
                opt.classList.add('correct');
            } else if ((isTrueOption && userAnswers.trueFalse[q.id] === true) || 
                       (!isTrueOption && userAnswers.trueFalse[q.id] === false)) {
                opt.classList.add('incorrect');
            }
        });
    });

    // 显示简答题解析
    currentQuiz.essay.forEach(q => {
        const explanation = document.getElementById(`exp_essay_${q.id}`);
        explanation.classList.add('show');
    });
}

// 重置考试
function resetQuiz() {
    document.getElementById('quizContent').style.display = 'none';
    document.getElementById('resultPanel').style.display = 'none';
    document.getElementById('progressFill').style.width = '0%';
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    // 默认显示首页
    showSection('home');
});
