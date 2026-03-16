// 八字命理知识库
// 本知识库包含传统八字命理的核心理论和解读规则

const BAZI_KNOWLEDGE = {
    // 天干基础知识
    tianGan: {
        '甲': {
            wuxing: '木',
            yinyang: '阳',
            traits: '正直刚健，有进取心，善于创新，领导能力强',
            career: '适合管理、创业、林业、木材、教育等行业',
            personality: '性格直爽，不拘小节，有时过于固执，不够圆滑',
            health: '注意肝胆、头部、神经系统的保养',
            season: '春季最旺，秋季受克',
            direction: '东方',
            color: '青色、绿色'
        },
        '乙': {
            wuxing: '木',
            yinyang: '阴',
            traits: '温和柔韧，善解人意，适应力强，富有同情心',
            career: '适合文艺、园艺、医疗、服务、教育等行业',
            personality: '性格温柔，善于沟通，有时优柔寡断，缺乏魄力',
            health: '注意肝脏、颈椎、四肢的保养',
            season: '春季最旺，秋季受克',
            direction: '东方',
            color: '青色、绿色'
        },
        '丙': {
            wuxing: '火',
            yinyang: '阳',
            traits: '热情开朗，积极向上，富有创造力，光明磊落',
            career: '适合传媒、演艺、能源、化工、餐饮等行业',
            personality: '性格外向，善于表达，有时急躁冲动，缺乏耐心',
            health: '注意心脏、血压、眼睛的保养',
            season: '夏季最旺，冬季受克',
            direction: '南方',
            color: '红色、紫色'
        },
        '丁': {
            wuxing: '火',
            yinyang: '阴',
            traits: '细腻敏感，思维敏捷，善于观察，富有艺术气质',
            career: '适合文化、艺术、设计、咨询、医疗等行业',
            personality: '性格内敛，心思细密，有时过于敏感，多愁善感',
            health: '注意心脏、血液、眼睛的保养',
            season: '夏季最旺，冬季受克',
            direction: '南方',
            color: '红色、紫色'
        },
        '戊': {
            wuxing: '土',
            yinyang: '阳',
            traits: '稳重踏实，诚实可靠，有责任心，包容性强',
            career: '适合房地产、建筑、农业、矿业、管理等行业',
            personality: '性格沉稳，做事认真，有时过于保守，缺乏变通',
            health: '注意脾胃、皮肤、肌肉的保养',
            season: '四季末月最旺',
            direction: '中央',
            color: '黄色、棕色'
        },
        '己': {
            wuxing: '土',
            yinyang: '阴',
            traits: '温和谦逊，善于协调，包容性强，注重细节',
            career: '适合服务、农业、食品、中介、行政等行业',
            personality: '性格温和，善解人意，有时缺乏主见，过于依赖',
            health: '注意脾胃、消化系统的保养',
            season: '四季末月最旺',
            direction: '中央',
            color: '黄色、棕色'
        },
        '庚': {
            wuxing: '金',
            yinyang: '阳',
            traits: '刚毅果断，意志坚定，有魄力，执行力强',
            career: '适合军警、金融、机械、五金、制造等行业',
            personality: '性格刚强，做事果断，有时过于强硬，不够圆融',
            health: '注意肺部、大肠、骨骼的保养',
            season: '秋季最旺，夏季受克',
            direction: '西方',
            color: '白色、金色'
        },
        '辛': {
            wuxing: '金',
            yinyang: '阴',
            traits: '细腻精致，追求完美，有品味，善于鉴赏',
            career: '适合珠宝、艺术、金融、法律、医疗等行业',
            personality: '性格细腻，注重细节，有时过于挑剔，完美主义',
            health: '注意肺部、呼吸系统、皮肤的保养',
            season: '秋季最旺，夏季受克',
            direction: '西方',
            color: '白色、金色'
        },
        '壬': {
            wuxing: '水',
            yinyang: '阳',
            traits: '灵活机智，聪明伶俐，善于变通，适应力强',
            career: '适合贸易、物流、旅游、水产、传媒等行业',
            personality: '性格灵活，善于应变，有时不够稳定，缺乏恒心',
            health: '注意肾脏、泌尿系统、生殖系统的保养',
            season: '冬季最旺，夏季受克',
            direction: '北方',
            color: '黑色、蓝色'
        },
        '癸': {
            wuxing: '水',
            yinyang: '阴',
            traits: '柔和内敛，富有想象力，善于感知，直觉敏锐',
            career: '适合文化、艺术、咨询、医疗、研究等行业',
            personality: '性格温柔，善解人意，有时过于被动，缺乏主动',
            health: '注意肾脏、内分泌、生殖系统的保养',
            season: '冬季最旺，夏季受克',
            direction: '北方',
            color: '黑色、蓝色'
        }
    },

    // 地支基础知识
    diZhi: {
        '子': { wuxing: '水', yinyang: '阳', season: '冬', month: 11, time: '23-01时', animal: '鼠', traits: '聪明机智，善于谋略' },
        '丑': { wuxing: '土', yinyang: '阴', season: '冬', month: 12, time: '01-03时', animal: '牛', traits: '勤劳踏实，任劳任怨' },
        '寅': { wuxing: '木', yinyang: '阳', season: '春', month: 1, time: '03-05时', animal: '虎', traits: '勇敢果断，有领导力' },
        '卯': { wuxing: '木', yinyang: '阴', season: '春', month: 2, time: '05-07时', animal: '兔', traits: '温和善良，善于交际' },
        '辰': { wuxing: '土', yinyang: '阳', season: '春', month: 3, time: '07-09时', animal: '龙', traits: '聪明睿智，志向远大' },
        '巳': { wuxing: '火', yinyang: '阴', season: '夏', month: 4, time: '09-11时', animal: '蛇', traits: '智慧深沉，善于思考' },
        '午': { wuxing: '火', yinyang: '阳', season: '夏', month: 5, time: '11-13时', animal: '马', traits: '热情奔放，积极进取' },
        '未': { wuxing: '土', yinyang: '阴', season: '夏', month: 6, time: '13-15时', animal: '羊', traits: '温和善良，富有同情心' },
        '申': { wuxing: '金', yinyang: '阳', season: '秋', month: 7, time: '15-17时', animal: '猴', traits: '机智灵活，善于变通' },
        '酉': { wuxing: '金', yinyang: '阴', season: '秋', month: 8, time: '17-19时', animal: '鸡', traits: '细致认真，追求完美' },
        '戌': { wuxing: '土', yinyang: '阳', season: '秋', month: 9, time: '19-21时', animal: '狗', traits: '忠诚可靠，有责任心' },
        '亥': { wuxing: '水', yinyang: '阴', season: '冬', month: 10, time: '21-23时', animal: '猪', traits: '善良淳朴，心地宽厚' }
    },

    // 十神详解
    shishen: {
        '比肩': {
            meaning: '与日主同类，代表兄弟姐妹、朋友、同事',
            positive: '独立自主，自信果断，竞争意识强，善于把握机会',
            negative: '过于自我，不善合作，容易与人争执，财运波动',
            career: '适合自主创业、独立经营、竞争性行业',
            relationship: '朋友多，但易有竞争，婚姻需注意配偶关系',
            wealth: '财运起伏，适合靠自己努力赚钱，不宜合伙'
        },
        '劫财': {
            meaning: '与日主同类但阴阳相反，代表竞争、夺取',
            positive: '行动力强，敢于冒险，善于抓住机会，执行力佳',
            negative: '冲动鲁莽，易破财，人际关系紧张，婚姻不稳',
            career: '适合销售、竞技、投资等需要冲劲的行业',
            relationship: '人际关系复杂，易有口舌是非，需注意防小人',
            wealth: '财来财去，不宜投机，需谨慎理财'
        },
        '食神': {
            meaning: '日主所生，代表才华、表达、享受',
            positive: '才华横溢，善于表达，乐观开朗，有艺术天赋',
            negative: '过于理想化，缺乏实际，有时懒散，不够进取',
            career: '适合文艺创作、教育、餐饮、娱乐等行业',
            relationship: '人缘好，善于交际，异性缘佳',
            wealth: '财运平稳，适合靠才华赚钱，晚年富足'
        },
        '伤官': {
            meaning: '日主所生但克制官星，代表才华、叛逆',
            positive: '聪明机智，创新能力强，多才多艺，善于表现',
            negative: '傲慢自负，不服管教，易得罪人，婚姻不顺',
            career: '适合艺术、设计、科技、自由职业',
            relationship: '个性强，不易相处，婚姻需注意沟通',
            wealth: '财运波动，适合靠技术和创意赚钱'
        },
        '偏财': {
            meaning: '日主所克，代表意外之财、投资',
            positive: '财运机会多，善于把握商机，交际能力强，慷慨大方',
            negative: '财来财去，不够稳定，易有桃花，婚姻波折',
            career: '适合投资、贸易、金融、销售等行业',
            relationship: '异性缘好，但需注意婚姻稳定',
            wealth: '偏财运旺，适合投资理财，但需谨慎'
        },
        '正财': {
            meaning: '日主所克，代表正当收入、妻子',
            positive: '财运稳定，勤劳致富，理财有道，家庭和睦',
            negative: '过于保守，缺乏冒险精神，有时吝啬',
            career: '适合稳定职业、财务、会计、经营等',
            relationship: '婚姻稳定，重视家庭，夫妻和睦',
            wealth: '正财运佳，适合稳健理财，积少成多'
        },
        '七杀': {
            meaning: '克制日主，代表权威、压力、挑战',
            positive: '魄力十足，果断坚毅，有领导才能，能成大事',
            negative: '压力大，易有灾祸，性格刚烈，不够圆融',
            career: '适合军警、管理、竞争性强的行业',
            relationship: '性格强势，需注意与人相处之道',
            wealth: '财运波动，适合高风险高回报的投资'
        },
        '正官': {
            meaning: '克制日主，代表名誉、地位、责任',
            positive: '责任心强，遵纪守法，事业运佳，有贵人相助',
            negative: '过于保守，压力大，有时缺乏变通',
            career: '适合公职、管理、法律、教育等行业',
            relationship: '婚姻稳定，重视名誉，家庭和睦',
            wealth: '财运稳定，适合稳健发展，名利双收'
        },
        '枭神': {
            meaning: '生助日主但克制食神，代表偏门学问',
            positive: '思维独特，善于钻研，有特殊才能，直觉敏锐',
            negative: '孤僻古怪，不善交际，有时钻牛角尖',
            career: '适合技术、研究、玄学、医疗等专业领域',
            relationship: '人际关系一般，需注意与长辈关系',
            wealth: '财运一般，适合靠专业技能赚钱'
        },
        '正印': {
            meaning: '生助日主，代表学问、贵人、母亲',
            positive: '学习能力强，贵人运好，善良仁慈，有文化修养',
            negative: '依赖性强，缺乏主动，有时过于理想化',
            career: '适合学术、教育、文化、公职等行业',
            relationship: '贵人多助，人际和谐，孝顺父母',
            wealth: '财运平稳，适合稳定职业，名利双全'
        }
    },

    // 五行生克关系
    wuxingRelation: {
        sheng: {
            '木': '火',
            '火': '土',
            '土': '金',
            '金': '水',
            '水': '木'
        },
        ke: {
            '木': '土',
            '土': '水',
            '水': '火',
            '火': '金',
            '金': '木'
        }
    },

    // 五行平衡分析规则
    wuxingBalance: {
        tooStrong: {
            threshold: 4,
            advice: '五行过旺需要泄耗，建议多接触相生的五行，或从事相关行业来平衡'
        },
        tooWeak: {
            threshold: 0,
            advice: '五行缺失需要补充，建议在生活中多接触该五行属性的事物'
        },
        balanced: {
            range: [1, 3],
            advice: '五行较为平衡，命局稳定，发展较为顺利'
        }
    },

    // 格局判断规则
    geju: {
        '从强格': {
            condition: '比劫过旺，无官杀制约',
            traits: '个性强烈，独立自主，适合自主创业',
            advice: '顺其自然，发挥个人优势，不宜受制于人'
        },
        '从弱格': {
            condition: '日主极弱，官杀或食伤过旺',
            traits: '善于顺应环境，适应力强',
            advice: '顺势而为，借助外力，不宜强出头'
        },
        '食伤生财格': {
            condition: '食伤旺且生财',
            traits: '才华横溢，善于赚钱',
            advice: '发挥才华，多方经营，财运亨通'
        },
        '官印相生格': {
            condition: '正官旺且有印星',
            traits: '事业运佳，有贵人相助',
            advice: '适合公职，稳步发展，名利双收'
        },
        '财官双美格': {
            condition: '财星和官星都旺',
            traits: '财运事业两旺',
            advice: '把握机会，积极进取，前途光明'
        }
    },

    // 用神喜忌
    yongshen: {
        rules: [
            '日主弱，喜印比帮身',
            '日主强，喜官杀食伤泄耗',
            '财多身弱，喜比劫帮身',
            '官杀重，喜食伤制杀或印化杀',
            '食伤旺，喜印制或财泄',
            '寒湿命局，喜火土调候',
            '燥热命局，喜水木调候'
        ]
    },

    // 大运流年分析
    dayunLiunian: {
        favorable: '遇到喜用神大运流年，事业财运感情都会顺利，是发展的好时机',
        unfavorable: '遇到忌神大运流年，需谨慎行事，避免重大决策，以守为攻',
        transition: '大运交接之年，运势变化较大，需注意调整心态和策略'
    }
};

// 导出知识库
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BAZI_KNOWLEDGE;
}

// 浏览器环境
if (typeof window !== 'undefined') {
    window.BAZI_KNOWLEDGE = BAZI_KNOWLEDGE;
}











