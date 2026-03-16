// 八字命理案例库
// 包含经典案例和分析模板

const BAZI_CASES = {
    // 经典案例
    classicCases: [
        {
            id: 'case001',
            title: '甲木日主，食神生财格',
            bazi: {
                year: '丙寅',
                month: '庚寅',
                day: '甲午',
                hour: '丙寅'
            },
            analysis: {
                geju: '食神生财格',
                wuxing: '木旺火旺，金弱水缺',
                yongshen: '水为用神，金为喜神',
                traits: '此命木火通明，食神生财，才华横溢，善于表达。木旺需水润，金水为用。',
                career: '适合文化创意、教育培训、餐饮娱乐等行业，靠才华赚钱。',
                wealth: '财运较好，中年后财富积累，但需注意理财。',
                marriage: '感情丰富，异性缘佳，但需注意专一。',
                health: '注意肝火旺盛，需养肝护肝，多喝水。'
            }
        },
        {
            id: 'case002',
            title: '庚金日主，官印相生格',
            bazi: {
                year: '壬子',
                month: '癸丑',
                day: '庚申',
                hour: '壬午'
            },
            analysis: {
                geju: '官印相生格',
                wuxing: '金水两旺，火弱木缺',
                yongshen: '火为用神，木为喜神',
                traits: '此命金水相涵，官印相生，聪明睿智，有贵人相助。需火木调候。',
                career: '适合公职、金融、法律、管理等行业，事业运佳。',
                wealth: '财运稳定，名利双收，中晚年富贵。',
                marriage: '婚姻稳定，配偶贤惠，家庭和睦。',
                health: '注意寒湿体质，需温补，多晒太阳。'
            }
        },
        {
            id: 'case003',
            title: '丙火日主，身旺财弱',
            bazi: {
                year: '甲寅',
                month: '丙寅',
                day: '丙午',
                hour: '甲午'
            },
            analysis: {
                geju: '炎上格（从强格）',
                wuxing: '木火极旺，金水全无',
                yongshen: '顺其旺势，忌金水',
                traits: '此命木火通明，炎上格局，性格热情，积极进取，有领导才能。',
                career: '适合能源、传媒、演艺、教育等火旺行业，自主创业为佳。',
                wealth: '财运波动，适合高风险高回报的投资。',
                marriage: '性格强势，需注意婚姻沟通，配偶宜温和。',
                health: '注意心火旺盛，血压问题，需清心降火。'
            }
        },
        {
            id: 'case004',
            title: '癸水日主，七杀制身',
            bazi: {
                year: '戊戌',
                month: '戊午',
                day: '癸亥',
                hour: '戊午'
            },
            analysis: {
                geju: '杀重身轻',
                wuxing: '土火旺，水弱金缺',
                yongshen: '金为用神，水为喜神',
                traits: '此命七杀重重，压力较大，但有亥水根基，能承受压力。需金水帮身。',
                career: '适合竞争性行业、管理岗位，压力大但能成事。',
                wealth: '财运起伏，需谨慎理财，避免投机。',
                marriage: '婚姻压力大，需注意沟通，配偶宜温柔体贴。',
                health: '注意肾脏、泌尿系统，压力导致的健康问题。'
            }
        },
        {
            id: 'case005',
            title: '乙木日主，伤官配印',
            bazi: {
                year: '癸卯',
                month: '丁巳',
                day: '乙酉',
                hour: '癸未'
            },
            analysis: {
                geju: '伤官配印格',
                wuxing: '五行较平衡',
                yongshen: '水为用神，木为喜神',
                traits: '此命伤官配印，才华与学识并重，聪明多才，有艺术天赋。',
                career: '适合文化艺术、设计创意、教育咨询等行业。',
                wealth: '财运平稳，靠才华和技能赚钱。',
                marriage: '感情细腻，但需注意沟通方式，避免伤官克夫。',
                health: '整体健康，注意肝胆和神经系统。'
            }
        }
    ],

    // 分析模板
    analysisTemplates: {
        // 五行分析模板
        wuxingAnalysis: {
            balanced: '命局五行较为平衡，{wuxing1}和{wuxing2}相对较旺，整体运势平稳，发展顺利。',
            tooStrong: '命局{wuxing}过旺（{count}个），需要{solution}来平衡。建议多接触{favorable}属性的事物。',
            tooWeak: '命局缺{wuxing}，{effect}。建议在生活中多接触{wuxing}属性的事物，如{examples}。',
            veryWeak: '命局{wuxing}极弱，{effect}。需要特别注意{advice}。'
        },

        // 性格分析模板
        personalityAnalysis: {
            intro: '根据日主{rigan}（{wuxing}）的特质，您的性格{traits}。',
            positive: '优点：{strengths}',
            negative: '需要注意：{weaknesses}',
            advice: '建议：{suggestions}'
        },

        // 事业分析模板
        careerAnalysis: {
            suitable: '根据命局特点，您适合从事{industries}等行业。',
            direction: '{shishen}较旺，{meaning}，{advice}。',
            timing: '在{age}岁左右，事业运势较好，是发展的关键时期。',
            warning: '需要注意{risks}，建议{solutions}。'
        },

        // 财运分析模板
        wealthAnalysis: {
            strong: '命局财星{status}，财运{level}。{advice}',
            weak: '命局财星较弱，{reason}。建议{solutions}。',
            timing: '{period}财运较好，适合{actions}。',
            warning: '需要注意{risks}，避免{mistakes}。'
        },

        // 婚姻分析模板
        marriageAnalysis: {
            male: {
                good: '命局财星{status}，婚姻运{level}。配偶{traits}。',
                bad: '命局{problem}，婚姻需要注意{issues}。建议{advice}。',
                timing: '在{age}岁左右，姻缘运较好。'
            },
            female: {
                good: '命局官星{status}，婚姻运{level}。配偶{traits}。',
                bad: '命局{problem}，婚姻需要注意{issues}。建议{advice}。',
                timing: '在{age}岁左右，姻缘运较好。'
            }
        },

        // 健康分析模板
        healthAnalysis: {
            general: '根据五行分析，需要注意{organs}的保养。',
            strong: '{wuxing}过旺，容易导致{symptoms}，建议{advice}。',
            weak: '{wuxing}较弱，容易{symptoms}，建议{advice}。',
            prevention: '日常保健：{methods}'
        },

        // 大运分析模板
        dayunAnalysis: {
            current: '当前大运{ganzhi}，{wuxing}运，{effect}。',
            favorable: '此大运为喜用神运，{benefits}，是发展的好时机。',
            unfavorable: '此大运为忌神运，{challenges}，需谨慎行事。',
            advice: '建议：{suggestions}'
        }
    },

    // 常用术语解释
    terminology: {
        '日主': '八字中的日干，代表命主本人',
        '用神': '命局中最需要的五行，能够平衡命局',
        '喜神': '辅助用神的五行',
        '忌神': '对命局不利的五行',
        '格局': '八字的整体结构和层次',
        '大运': '每十年一个阶段的运势',
        '流年': '每一年的运势',
        '十神': '根据日主与其他干支的关系确定的十种神煞',
        '纳音': '六十甲子的五行属性',
        '藏干': '地支中隐藏的天干'
    },

    // 五行对应事物
    wuxingCorrespondence: {
        '木': {
            organs: '肝、胆、眼睛、筋骨',
            direction: '东方',
            season: '春季',
            color: '青色、绿色',
            taste: '酸味',
            industries: '林业、木材、家具、纺织、造纸、教育、文化',
            items: '植物、花草、木制品、书籍',
            numbers: '3、8',
            advice: '多接触大自然，养花种草，穿绿色衣服'
        },
        '火': {
            organs: '心脏、小肠、血液、眼睛',
            direction: '南方',
            season: '夏季',
            color: '红色、紫色',
            taste: '苦味',
            industries: '能源、化工、餐饮、娱乐、传媒、电子',
            items: '灯光、电器、红色物品',
            numbers: '2、7',
            advice: '多晒太阳，穿红色衣服，从事热情的活动'
        },
        '土': {
            organs: '脾、胃、肌肉、皮肤',
            direction: '中央',
            season: '四季末月',
            color: '黄色、棕色',
            taste: '甘味',
            industries: '房地产、建筑、农业、矿业、陶瓷',
            items: '陶瓷、玉石、黄色物品',
            numbers: '5、10',
            advice: '多接触土地，穿黄色衣服，吃甜食'
        },
        '金': {
            organs: '肺、大肠、鼻子、皮肤',
            direction: '西方',
            season: '秋季',
            color: '白色、金色',
            taste: '辛味',
            industries: '金融、金属、机械、汽车、珠宝',
            items: '金属制品、珠宝、白色物品',
            numbers: '4、9',
            advice: '佩戴金属饰品，穿白色衣服，吃辛辣食物'
        },
        '水': {
            organs: '肾、膀胱、耳朵、生殖系统',
            direction: '北方',
            season: '冬季',
            color: '黑色、蓝色',
            taste: '咸味',
            industries: '水产、物流、旅游、贸易、清洁',
            items: '水、饮料、黑色物品、鱼缸',
            numbers: '1、6',
            advice: '多喝水，穿黑色衣服，接近水边'
        }
    },

    // 分析流程
    analysisProcess: [
        '1. 确定日主强弱',
        '2. 分析五行平衡',
        '3. 确定用神喜忌',
        '4. 判断格局高低',
        '5. 分析十神关系',
        '6. 解读性格特质',
        '7. 预测事业财运',
        '8. 分析婚姻感情',
        '9. 提示健康注意',
        '10. 给出人生建议'
    ],

    // 常见问题解答
    faq: {
        '八字准吗': '八字是中国传统文化的重要组成部分，有其理论体系和实践经验。但命运不是完全注定的，三分天注定，七分靠打拼。八字可以作为人生参考，但不应完全依赖。',
        '缺什么补什么吗': '不一定。要看命局的整体平衡，有时缺的五行反而是忌神，补了反而不好。关键是找准用神。',
        '改名能改运吗': '名字确实有一定影响，但不是决定性的。好的名字可以起到辅助作用，但更重要的是个人的努力和选择。',
        '大运什么时候开始': '大运的起运时间根据出生时间到节气的距离计算，用"三天折一岁"的方法。',
        '流年怎么看': '流年就是每一年的运势，要结合大运和命局一起看。遇到喜用神的流年运势好，遇到忌神的流年需谨慎。'
    }
};

// 导出案例库
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BAZI_CASES;
}

// 浏览器环境
if (typeof window !== 'undefined') {
    window.BAZI_CASES = BAZI_CASES;
}











