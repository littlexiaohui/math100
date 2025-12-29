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

        // 更新结果图标和标题
        this.updateResultHeader(report);

        // 更新成绩显示
        this.updateScoreDisplay(report);

        // 更新错题分析
        this.updateWrongQuestions(questions, exerciseData);

        // 显示结果页
        this.show();
    }

    /**
     * 更新结果页标题区域
     * @param {Object} report - 成绩报告
     */
    updateResultHeader(report) {
        const resultEmoji = document.getElementById('resultEmoji');
        const resultTitle = document.getElementById('resultTitle');
        const resultSubtitle = document.getElementById('resultSubtitle');

        // 根据成绩选择合适的emoji和文案
        const resultData = this.getResultContent(report.accuracy);

        if (resultEmoji) resultEmoji.textContent = resultData.emoji;
        if (resultTitle) resultTitle.textContent = resultData.title;
        if (resultSubtitle) resultSubtitle.textContent = resultData.subtitle;
    }

    /**
     * 根据成绩获取结果内容
     * @param {number} accuracy - 正确率
     * @returns {Object} 结果内容
     */
    getResultContent(accuracy) {
        if (accuracy === 100) {
            return {
                emoji: '🏆',
                title: '太厉害了！',
                subtitle: '全对！你是数学小天才！'
            };
        } else if (accuracy >= 90) {
            return {
                emoji: '🌟',
                title: '非常优秀！',
                subtitle: '差一点就满分了，继续保持！'
            };
        } else if (accuracy >= 80) {
            return {
                emoji: '😊',
                title: '表现不错！',
                subtitle: '再接再厉，可以做得更好！'
            };
        } else if (accuracy >= 60) {
            return {
                emoji: '💪',
                title: '继续加油！',
                subtitle: '有进步空间，多练习会更好！'
            };
        } else {
            return {
                emoji: '📚',
                title: '勤能补拙',
                subtitle: '多练习几次，你一定可以进步的！'
            };
        }
    }

    /**
     * 更新成绩显示
     * @param {Object} report - 成绩报告
     */
    updateScoreDisplay(report) {
        console.log('更新成绩显示', report);

        // 总分 - 带数字滚动动画
        const scoreElement = document.getElementById('finalScore');
        console.log('finalScore元素:', scoreElement);
        if (scoreElement) {
            this.animateNumber(scoreElement, 0, report.score, 1000);
            console.log('设置总分:', report.score);
        }

        // 正确率
        const accuracyElement = document.getElementById('finalAccuracy');
        if (accuracyElement) {
            this.animateNumber(accuracyElement, 0, report.accuracy, 1000, '%');
        }

        // 用时
        const timeElement = document.getElementById('finalTime');
        if (timeElement) {
            timeElement.textContent = report.totalTime;
        }

        // 成绩等级 - 使用徽章样式
        const gradeElement = document.getElementById('gradeInfo');
        console.log('gradeInfo元素:', gradeElement);
        if (gradeElement) {
            const gradeClass = this.getGradeClass(report.accuracy);
            gradeElement.innerHTML = `
                <div class="grade-badge ${gradeClass}">
                    ${report.grade.emoji} ${report.grade.level}
                </div>
                <p style="margin-top: 10px; font-size: 14px; color: var(--color-text-secondary);">${report.grade.message}</p>
            `;
        }
    }

    /**
     * 获取等级样式类名
     * @param {number} accuracy - 正确率
     * @returns {string} 样式类名
     */
    getGradeClass(accuracy) {
        if (accuracy >= 90) return 'excellent';
        if (accuracy >= 75) return 'good';
        if (accuracy >= 60) return 'average';
        return 'needs-practice';
    }

    /**
     * 数字滚动动画
     * @param {HTMLElement} element - 目标元素
     * @param {number} start - 起始值
     * @param {number} end - 结束值
     * @param {number} duration - 动画时长
     * @param {string} suffix - 后缀
     */
    animateNumber(element, start, end, duration, suffix = '') {
        const startTime = performance.now();
        const isPercentage = suffix === '%';

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // 使用缓动函数
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (end - start) * easeOut);

            element.textContent = isPercentage ? `${current}%` : current;

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    /**
     * 更新错题分析
     * @param {Array} questions - 题目列表
     * @param {Object} exerciseData - 练习数据
     */
    updateWrongQuestions(questions, exerciseData) {
        const wrongQuestions = questions.filter(q => !q.isCorrect);
        const wrongSection = document.getElementById('wrongSection');
        const container = document.getElementById('wrongQuestionsList');

        // 根据是否有错题显示/隐藏区域
        if (wrongSection) {
            wrongSection.style.display = wrongQuestions.length > 0 ? 'block' : 'none';
        }

        if (container) {
            if (wrongQuestions.length === 0) {
                // 无错题时的显示
                container.innerHTML = `
                    <div class="wrong-item" style="background: linear-gradient(145deg, #E8F8F5 0%, #F0FFF9 100%); border-color: #7EDCD2;">
                        <span class="emoji">🎉</span>
                        <span style="color: #1A6B5F; font-weight: 600;">太棒了！本次练习全部正确！</span>
                    </div>
                `;
            } else {
                container.innerHTML = wrongQuestions.map((q, index) => `
                    <div class="wrong-item">
                        <span class="emoji">📝</span>
                        <div style="flex: 1;">
                            <div class="question">${q.text}</div>
                            <div style="margin-top: 4px; font-size: 12px;">
                                正确答案: <span class="answer-correct">${q.answer}</span>
                                <span style="margin: 0 6px; color: var(--color-text-light);">|</span>
                                你的答案: <span class="answer-wrong">${q.userAnswer || '未答'}</span>
                            </div>
                        </div>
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

            recommendationElement.innerHTML = `
                <div class="recommendation-title">
                    <span class="emoji">💡</span>
                    <span>学习建议</span>
                </div>
                <div>${typeAnalysis.recommendation}</div>
            `;
            recommendationElement.style.display = 'block';
        } else if (recommendationElement) {
            recommendationElement.style.display = 'none';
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

        // 隐藏错题区域和建议区域
        const wrongSection = document.getElementById('wrongSection');
        const recommendation = document.getElementById('recommendation');
        if (wrongSection) wrongSection.style.display = 'none';
        if (recommendation) recommendation.style.display = 'none';
    }
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ResultPage;
}
