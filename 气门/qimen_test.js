// 奇门遁甲排盘引擎 - 测试验证模块

// 节气数据常量
const JIEQI_YANG = ['冬至', '小寒', '大寒', '立春', '雨水', '惊蛰', '春分', '清明', '谷雨', '立夏', '小满', '芒种'];
const JIEQI_YIN = ['夏至', '小暑', '大暑', '立秋', '处暑', '白露', '秋分', '寒露', '霜降', '立冬', '小雪', '大雪'];

// 拆补法局数表（上中下元）
const JU_SHU_YANG = {
    '冬至': [1,7,4], '小寒': [1,7,4], '大寒': [1,7,4],
    '立春': [8,5,2], '雨水': [8,5,2], '惊蛰': [8,5,2],
    '春分': [3,9,6], '清明': [3,9,6], '谷雨': [3,9,6],
    '立夏': [4,1,7], '小满': [4,1,7], '芒种': [4,1,7]
};

const JU_SHU_YIN = {
    '夏至': [9,3,6], '小暑': [9,3,6], '大暑': [9,3,6],
    '立秋': [8,2,5], '处暑': [8,2,5], '白露': [8,2,5],
    '秋分': [7,1,4], '寒露': [7,1,4], '霜降': [7,1,4],
    '立冬': [6,9,3], '小雪': [6,9,3], '大雪': [6,9,3]
};

// 测试用例（与热卜APP对照）
const TEST_CASES = [
    {
        name: '测试1：2026年2月28日午时',
        date: new Date(2026, 1, 28),
        shiIdx: 6,
        method: 'chaizhi',
        expected: {
            jieqi: '雨水',
            jushu: '阳遁6局',
            xunshou: '甲午',
            zhifu: '天心',
            zhishi: '开门'
        }
    },
    {
        name: '测试2：2024年7月15日子时',
        date: new Date(2024, 6, 15),
        shiIdx: 0,
        method: 'chaizhi',
        expected: {
            jieqi: '小暑',
            jushu: '阴遁8局',
            xunshou: '甲子',
            zhifu: '天任',
            zhishi: '生门'
        }
    }
];

// 运行测试
function runTests() {
    console.log('='.repeat(60));
    console.log('奇门遁甲排盘引擎 - 测试验证');
    console.log('='.repeat(60));
    
    let passCount = 0;
    let failCount = 0;
    
    TEST_CASES.forEach((testCase, index) => {
        console.log(`\n测试 ${index + 1}: ${testCase.name}`);
        console.log('-'.repeat(60));
        
        try {
            // 执行排盘
            const ganzhi = getGanzhi(testCase.date, testCase.shiIdx);
            const jieqi = getJieqi(testCase.date);
            const jushu = getJushu(jieqi, testCase.date, testCase.method);
            const xunshou = getXunshou(ganzhi.shi);
            const xunshouTongling = getXunshouTongling(xunshou);
            
            const dipan = arrangeDipan(jushu);
            const { zhifu, zhishi } = getZhifuZhishi(xunshouTongling, dipan);
            
            // 验证结果
            const results = {
                jieqi: jieqi,
                jushu: jushu.text,
                xunshou: xunshou,
                zhifu: zhifu,
                zhishi: zhishi
            };
            
            console.log('实际结果:', results);
            console.log('预期结果:', testCase.expected);
            
            // 比对
            let passed = true;
            for (let key in testCase.expected) {
                if (results[key] !== testCase.expected[key]) {
                    console.log(`❌ ${key}: 预期 "${testCase.expected[key]}", 实际 "${results[key]}"`);
                    passed = false;
                }
            }
            
            if (passed) {
                console.log('✅ 测试通过');
                passCount++;
            } else {
                console.log('❌ 测试失败');
                failCount++;
            }
            
        } catch (error) {
            console.log('❌ 测试出错:', error.message);
            failCount++;
        }
    });
    
    console.log('\n' + '='.repeat(60));
    console.log(`测试完成: 通过 ${passCount}/${TEST_CASES.length}, 失败 ${failCount}/${TEST_CASES.length}`);
    console.log('='.repeat(60));
}

// 导出测试函数
if (typeof window !== 'undefined') {
    window.runQimenTests = runTests;
}

