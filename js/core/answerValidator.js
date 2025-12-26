/**
 * 答案验证器
 * 负责验证答案正确性
 */

class AnswerValidator {
    /**
     * 验证答案
     * @param {Object} question - 题目对象
     * @param {number} userAnswer - 用户答案
     * @returns {Object} 验证结果
     */
    validate(question, userAnswer) {
        if (userAnswer === null || userAnswer === undefined || userAnswer === '') {
            return {
                isCorrect: false,
                correctAnswer: question.answer,
                message: '请输入答案'
            };
        }

        const isCorrect = parseInt(userAnswer) === question.answer;

        return {
            isCorrect,
            correctAnswer: question.answer,
            message: isCorrect ? '正确！' : '错误'
        };
    }

    /**
     * 计算得分
     * @param {number} totalQuestions - 总题数
     * @param {number} correctCount - 正确题数
     * @returns {number} 得分（100分制）
     */
    calculateScore(totalQuestions, correctCount) {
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
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnswerValidator;
}
