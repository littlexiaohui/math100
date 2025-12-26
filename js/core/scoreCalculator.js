/**
 * 成绩统计器
 * 负责计算各种成绩指标和统计数据
 */

class ScoreCalculator {
    /**
     * 计算总分（100分制）
     * @param {number} totalQuestions - 总题数
     * @param {number} correctCount - 正确题数
     * @returns {number} 总分
     */
    calculateTotalScore(totalQuestions, correctCount) {
        if (totalQuestions === 0) return 0;
        return Math.round((correctCount / totalQuestions) * 100);
    }

    /**
     * 计算正确率
     * @param {number} totalQuestions - 总题数
     * @param {number} correctCount - 正确题数
     * @returns {number} 正确率百分比
     */
    calculateAccuracy(totalQuestions, correctCount) {
        if (totalQuestions === 0) return 0;
        return Math.round((correctCount / totalQuestions) * 100);
    }

    /**
     * 格式化时间
     * @param {number} seconds - 秒数
     * @returns {string} 格式化后的时间字符串
     */
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}分${secs}秒`;
    }

    /**
     * 计算平均答题时间
     * @param {number} totalTime - 总时间（秒）
     * @param {number} totalQuestions - 总题数
     * @returns {number} 平均时间（秒/题）
     */
    calculateAverageTimePerQuestion(totalTime, totalQuestions) {
        if (totalQuestions === 0) return 0;
        return Math.round(totalTime / totalQuestions);
    }

    /**
     * 获取成绩等级
     * @param {number} score - 得分
     * @returns {Object} 等级信息
     */
    getGrade(score) {
        if (score >= 90) {
            return {
                level: '优秀',
                emoji: '🏆',
                color: '#4caf50',
                message: '太棒了！继续保持！'
            };
        } else if (score >= 80) {
            return {
                level: '良好',
                emoji: '👍',
                color: '#2196f3',
                message: '不错哦！继续加油！'
            };
        } else if (score >= 70) {
            return {
                level: '中等',
                emoji: '💪',
                color: '#ff9800',
                message: '还有提升空间，加油！'
            };
        } else if (score >= 60) {
            return {
                level: '及格',
                emoji: '📚',
                color: '#9c27b0',
                message: '刚好及格，要更加努力哦！'
            };
        } else {
            return {
                level: '需要努力',
                emoji: '📖',
                color: '#f44336',
                message: '别气馁，多练习一定会有进步！'
            };
        }
    }

    /**
     * 分析错题类型分布
     * @param {Array} wrongQuestions - 错题数组
     * @returns {Object} 错题类型统计
     */
    analyzeWrongQuestionTypes(wrongQuestions) {
        const distribution = {
            addition: 0,
            subtraction: 0,
            multiplication: 0,
            division: 0
        };

        wrongQuestions.forEach(q => {
            if (distribution[q.question.type] !== undefined) {
                distribution[q.question.type]++;
            }
        });

        // 找出最薄弱的环节
        const weakestType = Object.entries(distribution).reduce((weakest, [type, count]) =>
            count > weakest.count ? { type, count } : weakest,
            { type: null, count: 0 }
        );

        return {
            distribution,
            weakestType: weakestType.type,
            recommendation: this.getRecommendation(weakestType.type)
        };
    }

    /**
     * 获取改进建议
     * @param {string} weakestType - 最薄弱的题目类型
     * @returns {string} 建议文案
     */
    getRecommendation(weakestType) {
        const recommendations = {
            addition: '建议多练习加法运算，特别是进位加法',
            subtraction: '建议多练习减法运算，特别注意借位减法',
            multiplication: '建议熟记九九乘法表，加强乘法练习',
            division: '建议结合乘法表练习除法，理解乘除法关系'
        };

        return recommendations[weakestType] || '继续保持，多练习就会有进步！';
    }

    /**
     * 生成成绩报告
     * @param {Object} exerciseData - 练习数据
     * @returns {Object} 完整的成绩报告
     */
    generateReport(exerciseData) {
        const { questionCount, correctCount, wrongCount, totalTime, questions } = exerciseData;

        // 从 questions 中过滤出错题
        const wrongQuestions = questions ? questions.filter(q => !q.isCorrect).map(q => ({ question: q })) : [];

        const score = this.calculateTotalScore(questionCount, correctCount);
        const accuracy = this.calculateAccuracy(questionCount, correctCount);
        const avgTime = this.calculateAverageTimePerQuestion(totalTime, questionCount);
        const grade = this.getGrade(score);
        const typeAnalysis = this.analyzeWrongQuestionTypes(wrongQuestions);

        return {
            score,
            accuracy,
            totalTime: this.formatTime(totalTime),
            avgTimePerQuestion: this.formatTime(avgTime),
            grade,
            typeAnalysis,
            details: {
                totalQuestions: questionCount,
                correctCount,
                wrongCount,
                correctRate: `${accuracy}%`
            }
        };
    }
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ScoreCalculator;
}
