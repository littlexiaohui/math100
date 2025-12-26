/**
 * 结果页UI逻辑
 * 负责结果显示和错题分析
 */

class ResultPage {
    constructor(scoreCalculator) {
        this.scoreCalculator = scoreCalculator;
        this.init();
    }

    /**
     * 初始化结果页
     */
    init() {
        this.bindEvents();
    }

    /**
     * 绑定事件
     */
    bindEvents() {
        // 重新开始按钮
        const restartBtn = document.getElementById('restartBtn');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.handleRestart());
        }

        // 返回首页按钮
        const homeBtn = document.getElementById('homeBtn');
        if (homeBtn) {
            homeBtn.addEventListener('click', () => this.handleHome());
        }
    }

    /**
     * 显示练习结果
     * @param {Object} exerciseData - 练习数据
     */
    showResult(exerciseData) {
        console.log('showResult 被调用', exerciseData);

        const { questionCount, correctCount, wrongCount, questions, totalTime } = exerciseData;

        // 生成成绩报告
        const report = this.scoreCalculator.generateReport(exerciseData);
        console.log('成绩报告', report);

        // 更新成绩显示
        this.updateScoreDisplay(report);

        // 更新错题分析
        this.updateWrongQuestions(questions, exerciseData);

        // 显示结果页
        this.show();
    }

    /**
     * 更新成绩显示
     * @param {Object} report - 成绩报告
     */
    updateScoreDisplay(report) {
        console.log('更新成绩显示', report);

        // 总分
        const scoreElement = document.getElementById('finalScore');
        console.log('finalScore元素:', scoreElement);
        if (scoreElement) {
            scoreElement.textContent = report.score;
            console.log('设置总分:', report.score);
        }

        // 正确率
        const accuracyElement = document.getElementById('finalAccuracy');
        if (accuracyElement) {
            accuracyElement.textContent = report.accuracy + '%';
        }

        // 用时
        const timeElement = document.getElementById('finalTime');
        if (timeElement) {
            timeElement.textContent = report.totalTime;
        }

        // 成绩等级
        const gradeElement = document.getElementById('gradeInfo');
        console.log('gradeInfo元素:', gradeElement);
        if (gradeElement) {
            gradeElement.innerHTML = `
                <span style="color: ${report.grade.color}">${report.grade.emoji} ${report.grade.level}</span>
                <p style="margin-top: 10px; font-size: 14px;">${report.grade.message}</p>
            `;
        }
    }

    /**
     * 更新错题分析
     * @param {Array} questions - 题目列表
     * @param {Object} exerciseData - 练习数据
     */
    updateWrongQuestions(questions, exerciseData) {
        const wrongQuestions = questions.filter(q => !q.isCorrect);
        const container = document.getElementById('wrongQuestionsList');

        if (container) {
            if (wrongQuestions.length === 0) {
                container.innerHTML = '<p style="text-align: center; color: #4caf50;">🎉 太棒了！没有错题！</p>';
            } else {
                container.innerHTML = wrongQuestions.map((q, index) => `
                    <div class="wrong-item">
                        <span class="emoji">❌</span>
                        <span>${index + 1}. ${q.text} (你的答案: ${q.userAnswer || '未答'})</span>
                    </div>
                `).join('');
            }
        }

        // 更新改进建议
        const recommendationElement = document.getElementById('recommendation');
        if (recommendationElement && wrongQuestions.length > 0) {
            // 转换为 analyzeWrongQuestionTypes 期望的格式
            const formattedWrongQuestions = wrongQuestions.map(q => ({ question: q }));
            const typeAnalysis = this.scoreCalculator.analyzeWrongQuestionTypes(formattedWrongQuestions);
            recommendationElement.textContent = `📝 ${typeAnalysis.recommendation}`;
            recommendationElement.style.display = 'block';
        }
    }

    /**
     * 处理重新开始
     */
    handleRestart() {
        // 触发重新开始事件
        const event = new CustomEvent('restartExercise');
        document.dispatchEvent(event);
    }

    /**
     * 处理返回首页
     */
    handleHome() {
        // 触发返回首页事件
        const event = new CustomEvent('backToHome');
        document.dispatchEvent(event);
    }

    /**
     * 显示结果页
     */
    show() {
        document.getElementById('homePage').classList.add('hidden');
        document.getElementById('exercisePage').classList.add('hidden');
        document.getElementById('resultPage').classList.remove('hidden');
    }

    /**
     * 隐藏结果页
     */
    hide() {
        document.getElementById('resultPage').classList.add('hidden');
    }

    /**
     * 重置页面状态
     */
    reset() {
        // 清空错题列表
        const container = document.getElementById('wrongQuestionsList');
        if (container) {
            container.innerHTML = '';
        }
    }
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ResultPage;
}
