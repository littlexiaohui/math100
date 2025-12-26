/**
 * 答题页UI逻辑
 * 负责答题过程的交互和数据显示
 */

class ExercisePage {
    constructor(questionGenerator, timer, answerValidator) {
        this.questionGenerator = questionGenerator;
        this.timer = timer;
        this.answerValidator = answerValidator;

        this.currentQuestionIndex = 0;
        this.questions = [];
        this.correctCount = 0;
        this.wrongCount = 0;
        this.questionCount = 0;

        this.init();
    }

    /**
     * 初始化答题页
     */
    init() {
        this.bindEvents();
    }

    /**
     * 绑定事件
     */
    bindEvents() {
        // 提交答案按钮
        const submitBtn = document.getElementById('submitBtn');
        if (submitBtn) {
            submitBtn.addEventListener('click', () => this.handleSubmit());
        }

        // 回车提交
        const answerInput = document.getElementById('answerInput');
        if (answerInput) {
            answerInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleSubmit();
                }
            });
        }
    }

    /**
     * 开始练习
     * @param {number} questionCount - 题目数量
     */
    start(questionCount) {
        this.questionCount = questionCount;
        this.currentQuestionIndex = 0;
        this.correctCount = 0;
        this.wrongCount = 0;

        // 重置题目生成器
        this.questionGenerator.reset();

        // 生成题目列表
        this.questions = this.questionGenerator.generateQuestionList(questionCount);

        // 显示答题页
        this.show();

        // 更新题目计数显示
        this.updateModeDisplay();

        // 启动计时器
        this.startTimer();

        // 显示第一题
        this.displayQuestion();
    }

    /**
     * 启动计时器
     */
    startTimer() {
        this.timer.start(
            // onTick
            (elapsed) => {
                document.getElementById('timer').textContent = this.timer.formatTime(elapsed);
            },
            // onFinish
            (totalTime) => {
                console.log('计时完成:', totalTime);
            }
        );
    }

    /**
     * 显示当前题目
     */
    displayQuestion() {
        if (this.currentQuestionIndex < this.questions.length) {
            const question = this.questions[this.currentQuestionIndex];

            // 更新题目编号
            document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;

            // 更新题目文本
            document.getElementById('questionText').textContent = question.text;

            // 清空输入框并聚焦
            const answerInput = document.getElementById('answerInput');
            answerInput.value = '';
            answerInput.focus();

            // 更新进度条
            this.updateProgress();

            // 更新得分显示（模拟）
            const score = this.correctCount * 10;
            document.getElementById('score').textContent = score;

            // 更新统计
            this.updateStats();
        }
    }

    /**
     * 处理提交答案
     */
    handleSubmit() {
        const userAnswer = parseInt(document.getElementById('answerInput').value);

        if (!userAnswer && userAnswer !== 0) {
            alert('请输入答案！');
            return;
        }

        const question = this.questions[this.currentQuestionIndex];
        const result = this.answerValidator.validate(question, userAnswer);

        // 记录用户答案到题目对象
        question.userAnswer = userAnswer;
        question.isCorrect = result.isCorrect;

        if (result.isCorrect) {
            this.correctCount++;
        } else {
            this.wrongCount++;
        }

        // 专注模式：不显示即时反馈，直接进入下一题
        this.nextQuestion();
    }

    /**
     * 进入下一题
     */
    nextQuestion() {
        this.currentQuestionIndex++;

        if (this.currentQuestionIndex < this.questions.length) {
            this.displayQuestion();
        } else {
            this.finishExercise();
        }
    }

    /**
     * 完成练习
     */
    finishExercise() {
        // 停止计时器
        this.timer.stop();

        // 收集错题
        this.collectWrongQuestions();

        // 准备结果数据
        const exerciseData = {
            questionCount: this.questionCount,
            correctCount: this.correctCount,
            wrongCount: this.wrongCount,
            questions: this.questions,
            totalTime: this.timer.getElapsedTime()
        };

        // 触发完成事件
        const event = new CustomEvent('finishExercise', {
            detail: exerciseData
        });
        document.dispatchEvent(event);
    }

    /**
     * 收集错题
     */
    collectWrongQuestions() {
        // 这里可以集成错题管理器
        // 暂时跳过，实现时需要传入错题管理器实例
    }

    /**
     * 更新模式显示
     */
    updateModeDisplay() {
        document.getElementById('modeDisplay').textContent = `${this.questionCount}题`;
    }

    /**
     * 更新进度条
     */
    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        document.getElementById('progressFill').style.width = progress + '%';
    }

    /**
     * 更新统计数据
     */
    updateStats() {
        // 更新顶部得分显示
        document.getElementById('score').textContent = this.correctCount * 10;
    }

    /**
     * 显示答题页
     */
    show() {
        document.getElementById('homePage').classList.add('hidden');
        document.getElementById('exercisePage').classList.remove('hidden');
        document.getElementById('resultPage').classList.add('hidden');
    }

    /**
     * 隐藏答题页
     */
    hide() {
        document.getElementById('exercisePage').classList.add('hidden');
    }

    /**
     * 重置页面状态
     */
    reset() {
        this.currentQuestionIndex = 0;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.questions = [];
        this.timer.reset();
    }
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ExercisePage;
}
