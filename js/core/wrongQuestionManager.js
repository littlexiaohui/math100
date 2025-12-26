/**
 * 错题管理器
 * 负责错题收集、权重计算和智能重练
 */

class WrongQuestionManager {
    constructor(dataManager) {
        this.dataManager = dataManager;
    }

    /**
     * 记录错题
     * @param {Object} question - 题目对象
     * @param {number} userAnswer - 用户答案
     */
    recordWrongQuestion(question, userAnswer) {
        const wrongQuestion = {
            question: {
                ...question,
                userAnswer: userAnswer
            },
            timestamp: new Date().toISOString()
        };

        this.dataManager.saveWrongQuestion(wrongQuestion);
    }

    /**
     * 获取加权随机错题列表
     * @param {number} count - 需要获取的错题数量
     * @returns {Array} 加权后的错题列表
     */
    getWeightedWrongQuestions(count) {
        const wrongQuestions = this.dataManager.getWrongQuestions();

        if (wrongQuestions.length === 0) {
            return [];
        }

        // 计算权重
        const weightedQuestions = wrongQuestions.map(q => {
            const weight = this.calculateWeight(q);
            return {
                ...q,
                weight: weight
            };
        });

        // 权重随机选择
        const selected = [];
        const available = [...weightedQuestions];

        while (selected.length < count && available.length > 0) {
            const totalWeight = available.reduce((sum, q) => sum + q.weight, 0);
            let random = Math.random() * totalWeight;
            let selectedIndex = 0;

            for (let i = 0; i < available.length; i++) {
                random -= available[i].weight;
                if (random <= 0) {
                    selectedIndex = i;
                    break;
                }
            }

            selected.push(available[selectedIndex]);
            available.splice(selectedIndex, 1);
        }

        return selected.map(q => q.question);
    }

    /**
     * 计算错题权重
     * @param {Object} wrongQuestion - 错题对象
     * @returns {number} 权重值
     */
    calculateWeight(wrongQuestion) {
        let weight = 1;

        // 出错次数越多，权重越高
        weight += wrongQuestion.wrongCount * 0.5;

        // 距离上次出错时间越近，权重越高
        const daysSinceLastWrong = this.getDaysSinceLastWrong(wrongQuestion.lastWrongDate);
        if (daysSinceLastWrong < 1) {
            weight += 2;
        } else if (daysSinceLastWrong < 3) {
            weight += 1;
        } else if (daysSinceLastWrong < 7) {
            weight += 0.5;
        }

        // 题目类型权重
        const typeWeightMap = {
            addition: 1,
            subtraction: 1.2,  // 减法稍难
            multiplication: 1.1,
            division: 1.3  // 除法最难
        };
        weight *= typeWeightMap[wrongQuestion.question.type] || 1;

        return weight;
    }

    /**
     * 获取距离上次错题的天数
     * @param {string} lastWrongDate - 上次错题日期
     * @returns {number} 天数
     */
    getDaysSinceLastWrong(lastWrongDate) {
        const lastWrong = new Date(lastWrongDate);
        const now = new Date();
        const diffTime = Math.abs(now - lastWrong);
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }

    /**
     * 获取错题统计信息
     * @returns {Object} 统计信息
     */
    getWrongQuestionStats() {
        const wrongQuestions = this.dataManager.getWrongQuestions();

        const stats = {
            total: wrongQuestions.length,
            byType: {
                addition: 0,
                subtraction: 0,
                multiplication: 0,
                division: 0
            },
            recentWrong: 0  // 最近7天错题数
        };

        const now = new Date();
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

        wrongQuestions.forEach(q => {
            // 按类型统计
            if (stats.byType[q.question.type] !== undefined) {
                stats.byType[q.question.type]++;
            }

            // 最近7天错题
            const lastWrong = new Date(q.lastWrongDate);
            if (lastWrong >= sevenDaysAgo) {
                stats.recentWrong++;
            }
        });

        return stats;
    }

    /**
     * 清空错题库
     */
    clearWrongQuestions() {
        const wrongQuestions = this.dataManager.getWrongQuestions();
        wrongQuestions.forEach(q => {
            this.dataManager.deleteWrongQuestion(q.question.id);
        });
    }
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WrongQuestionManager;
}
