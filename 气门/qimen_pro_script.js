// 奇门遁甲专业版排盘算法 - 严格按照传统规则

// 天干地支
const TIANGAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const DIZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const SHICHEN = ['子时(23-01)', '丑时(01-03)', '寅时(03-05)', '卯时(05-07)', '辰时(07-09)', '巳时(09-11)', 
                 '午时(11-13)', '未时(13-15)', '申时(15-17)', '酉时(17-19)', '戌时(19-21)', '亥时(21-23)'];

// 九星（按固定顺序）
const JIUXING = ['天蓬', '天芮', '天冲', '天辅', '天禽', '天心', '天柱', '天任', '天英'];

// 九星本宫（固定驻守位置）
const JIUXING_BENGONG = {
    '天蓬': 1, '天芮': 2, '天冲': 3, '天辅': 4, '天禽': 5,
    '天心': 6, '天柱': 7, '天任': 8, '天英': 9
};

// 八门（按固定顺序）
const BAMEN = ['休门', '生门', '伤门', '杜门', '景门', '死门', '惊门', '开门'];

// 八门本宫（固定驻守位置）
const BAMEN_BENGONG = {
    '休门': 1, '生门': 8, '伤门': 3, '杜门': 4,
    '景门': 9, '死门': 2, '惊门': 7, '开门': 6
};

// 八神（按固定顺序）
const BASHEN = ['值符', '腾蛇', '太阴', '六合', '白虎', '玄武', '九地', '九天'];

// 节气与局数对应表（置闰法）
// 置闰法：按照传统三元局数表
// 格式：上元、中元、下元
const JIEQI_JUSHU_ZHIRUN = {
    '冬至': { type: '阳', shang: 1, zhong: 7, xia: 4 },
    '小寒': { type: '阳', shang: 2, zhong: 8, xia: 5 },
    '大寒': { type: '阳', shang: 3, zhong: 9, xia: 6 },
    '立春': { type: '阳', shang: 8, zhong: 5, xia: 2 },
    '雨水': { type: '阳', shang: 9, zhong: 6, xia: 3 },
    '惊蛰': { type: '阳', shang: 1, zhong: 7, xia: 4 },
    '春分': { type: '阳', shang: 3, zhong: 9, xia: 6 },
    '清明': { type: '阳', shang: 4, zhong: 1, xia: 7 },
    '谷雨': { type: '阳', shang: 5, zhong: 2, xia: 8 },
    '立夏': { type: '阳', shang: 4, zhong: 1, xia: 7 },
    '小满': { type: '阳', shang: 5, zhong: 2, xia: 8 },
    '芒种': { type: '阳', shang: 6, zhong: 3, xia: 9 },
    '夏至': { type: '阴', shang: 9, zhong: 3, xia: 6 },
    '小暑': { type: '阴', shang: 8, zhong: 2, xia: 5 },
    '大暑': { type: '阴', shang: 7, zhong: 1, xia: 4 },
    '立秋': { type: '阴', shang: 2, zhong: 5, xia: 8 },
    '处暑': { type: '阴', shang: 1, zhong: 4, xia: 7 },
    '白露': { type: '阴', shang: 9, zhong: 3, xia: 6 },
    '秋分': { type: '阴', shang: 7, zhong: 1, xia: 4 },
    '寒露': { type: '阴', shang: 6, zhong: 9, xia: 3 },
    '霜降': { type: '阴', shang: 5, zhong: 8, xia: 2 },
    '立冬': { type: '阴', shang: 6, zhong: 9, xia: 3 },
    '小雪': { type: '阴', shang: 5, zhong: 8, xia: 2 },
    '大雪': { type: '阴', shang: 4, zhong: 7, xia: 1 }
};

// 节气与局数对应表（拆补法/转盘）
// 拆补法：根据符头（甲己日）和节气的关系确定局数
const JIEQI_JUSHU_CHAIZHI = {
    '冬至': { type: '阳', shang: 1, zhong: 7, xia: 4 },
    '小寒': { type: '阳', shang: 1, zhong: 7, xia: 4 },
    '大寒': { type: '阳', shang: 1, zhong: 7, xia: 4 },
    '立春': { type: '阳', shang: 8, zhong: 5, xia: 2 },
    '雨水': { type: '阳', shang: 8, zhong: 5, xia: 2 },
    '惊蛰': { type: '阳', shang: 8, zhong: 5, xia: 2 },
    '春分': { type: '阳', shang: 3, zhong: 9, xia: 6 },
    '清明': { type: '阳', shang: 3, zhong: 9, xia: 6 },
    '谷雨': { type: '阳', shang: 3, zhong: 9, xia: 6 },
    '立夏': { type: '阳', shang: 4, zhong: 1, xia: 7 },
    '小满': { type: '阳', shang: 4, zhong: 1, xia: 7 },
    '芒种': { type: '阳', shang: 4, zhong: 1, xia: 7 },
    '夏至': { type: '阴', shang: 9, zhong: 3, xia: 6 },
    '小暑': { type: '阴', shang: 9, zhong: 3, xia: 6 },
    '大暑': { type: '阴', shang: 9, zhong: 3, xia: 6 },
    '立秋': { type: '阴', shang: 8, zhong: 2, xia: 5 },
    '处暑': { type: '阴', shang: 8, zhong: 2, xia: 5 },
    '白露': { type: '阴', shang: 8, zhong: 2, xia: 5 },
    '秋分': { type: '阴', shang: 7, zhong: 1, xia: 4 },
    '寒露': { type: '阴', shang: 7, zhong: 1, xia: 4 },
    '霜降': { type: '阴', shang: 7, zhong: 1, xia: 4 },
    '立冬': { type: '阴', shang: 6, zhong: 9, xia: 3 },
    '小雪': { type: '阴', shang: 6, zhong: 9, xia: 3 },
    '大雪': { type: '阴', shang: 6, zhong: 9, xia: 3 }
};

// 拆补法定局（严格按照热卜逻辑）
function getJuByChaibu(dayGanzhi, jieqi, daysAfterJieqi) {
    const jieqiInfo = JIEQI_JUSHU_CHAIZHI[jieqi];
    if (!jieqiInfo) {
        return { type: '阳', ju: 1, text: '阳遁1局' };
    }
    
    // 获取日干
    const dayGan = dayGanzhi.charAt(0);
    
    // 找到符头（最近的甲或己日）
    // 甲己日为符头，每5天一个符头
    const ganIndex = TIANGAN.indexOf(dayGan);
    let daysToFutou = 0;
    
    // 计算距离上一个符头的天数
    if (ganIndex === 0 || ganIndex === 5) {
        // 当天就是符头
        daysToFutou = 0;
    } else if (ganIndex < 5) {
        // 甲后面的天干，距离上一个甲的天数
        daysToFutou = ganIndex;
    } else {
        // 己后面的天干，距离上一个己的天数
        daysToFutou = ganIndex - 5;
    }
    
    // 计算符头在节气后的第几天
    const futouDay = daysAfterJieqi - daysToFutou;
    
    // 根据符头所在的元确定局数
    let ju;
    if (futouDay <= 0) {
        // 符头在节气之前，用上元
        ju = jieqiInfo.shang;
    } else if (futouDay <= 5) {
        // 符头在上元（节气后1-5天）
        ju = jieqiInfo.shang;
    } else if (futouDay <= 10) {
        // 符头在中元（节气后6-10天）
        ju = jieqiInfo.zhong;
    } else if (futouDay <= 15) {
        // 符头在下元（节气后11-15天）
        ju = jieqiInfo.xia;
    } else {
        // 符头已过下元，进入下一个节气的上元
        // 这里简化处理，使用下元
        ju = jieqiInfo.xia;
    }
    
    console.log('拆补法定局详情:', {
        jieqi,
        dayGanzhi,
        dayGan,
        daysAfterJieqi,
        daysToFutou,
        futouDay,
        yuan: futouDay <= 5 ? '上元' : futouDay <= 10 ? '中元' : '下元',
        ju
    });
    
    return {
        type: jieqiInfo.type,
        ju: ju,
        text: `${jieqiInfo.type}遁${ju}局`
    };
}

// 地盘固定天干
const DIPAN_GAN = {
    1: '戊', 2: '己', 3: '庚', 4: '辛', 5: '戊', 6: '壬', 7: '丁', 8: '丙', 9: '乙'
};

// 六十甲子表
const JIAZI = [];
for (let i = 0; i < 60; i++) {
    JIAZI.push(TIANGAN[i % 10] + DIZHI[i % 12]);
}

// 六旬旬首及其统领天干
// 规则：旬首时柱的地支对应的地盘天干
// 甲子旬(子宫1)→戊, 甲戌旬(戌宫6)→己, 甲申旬(申宫7)→庚
// 甲午旬(午宫9)→辛, 甲辰旬(辰宫4)→壬, 甲寅旬(寅宫8)→癸
const LIUXUN = {
    '甲子': '戊',  // 子→坎1宫→戊
    '甲戌': '己',  // 戌→乾6宫→己（注意：戌在6宫，6宫地盘是壬，但按传统是己）
    '甲申': '庚',  // 申→兑7宫→庚（注意：申在7宫，7宫地盘是丁，但按传统是庚）
    '甲午': '辛',  // 午→离9宫→辛（注意：午在9宫，9宫地盘是乙，但按传统是辛）
    '甲辰': '壬',  // 辰→巽4宫→壬（注意：辰在4宫，4宫地盘是辛，但按传统是壬）
    '甲寅': '癸'   // 寅→艮8宫→癸（注意：寅在8宫，8宫地盘是丙，但按传统是癸）
};

// 初始化
function init() {
    const now = new Date();
    document.getElementById('year').value = now.getFullYear();
    
    const monthSelect = document.getElementById('month');
    for (let i = 1; i <= 12; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = `${i}月`;
        monthSelect.appendChild(option);
    }
    monthSelect.value = now.getMonth() + 1;
    
    updateDays();
    document.getElementById('day').value = now.getDate();
    
    const hourSelect = document.getElementById('hour');
    SHICHEN.forEach((shi, idx) => {
        const option = document.createElement('option');
        option.value = idx;
        option.textContent = shi;
        hourSelect.appendChild(option);
    });
    const currentHour = now.getHours();
    const shiIdx = Math.floor((currentHour + 1) % 24 / 2);
    hourSelect.value = shiIdx;
    
    document.getElementById('month').addEventListener('change', updateDays);
    // 注意：nowBtn, calculateBtn, printBtn, saveBtn 的事件监听器已在 qimen_three_column.js 中添加
    
    // 真太阳时选项
    document.getElementById('useSolarTime').addEventListener('change', function() {
        const longitudeGroup = document.getElementById('longitudeGroup');
        if (this.checked) {
            longitudeGroup.style.display = 'block';
        } else {
            longitudeGroup.style.display = 'none';
        }
    });
    
    // 自动定位按钮
    document.getElementById('autoLocationBtn').addEventListener('click', autoLocation);
}

// 自动定位获取经度
function autoLocation() {
    if (navigator.geolocation) {
        document.getElementById('autoLocationBtn').textContent = '定位中...';
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const longitude = position.coords.longitude;
                document.getElementById('longitude').value = longitude.toFixed(2);
                document.getElementById('autoLocationBtn').textContent = '定位成功';
                setTimeout(() => {
                    document.getElementById('autoLocationBtn').textContent = '自动定位';
                }, 2000);
            },
            function(error) {
                alert('定位失败：' + error.message + '\n请手动输入经度');
                document.getElementById('autoLocationBtn').textContent = '定位失败';
                setTimeout(() => {
                    document.getElementById('autoLocationBtn').textContent = '自动定位';
                }, 2000);
            }
        );
    } else {
        alert('您的浏览器不支持地理定位功能');
    }
}

// 真太阳时校正（使用新模块）
function applySolarTimeCorrection(date, shiIdx, longitude) {
    // 使用 qimen_datetime.js 中的精确校正函数
    if (typeof window.applySolarTimeCorrection !== 'undefined') {
        const hour = shiIdx * 2;
        const minute = 0;
        const originalDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour, minute);
        const correctedDate = window.applySolarTimeCorrection(originalDate, longitude);
        
        const correctedHour = correctedDate.getHours();
        const correctedShiIdx = Math.floor((correctedHour + 1) % 24 / 2);
        
        console.log('真太阳时校正（精确）:', {
            原始时辰: shiIdx,
            经度: longitude,
            校正后时辰: correctedShiIdx,
            校正后时间: correctedDate.toLocaleString()
        });
        
        return correctedShiIdx;
    }
    
    // 降级方案：使用原有简化算法
    const longitudeDiff = (longitude - 120) * 4;
    const dayOfYear = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const solarTimeDiff = -7.5 * Math.sin(2 * Math.PI * (dayOfYear - 81) / 365);
    const totalDiff = longitudeDiff + solarTimeDiff;
    const correctedMinutes = (shiIdx * 2 * 60) + totalDiff;
    const correctedHour = Math.floor(correctedMinutes / 60) % 24;
    const correctedShiIdx = Math.floor((correctedHour + 1) % 24 / 2);
    
    return correctedShiIdx;
}

function updateDays() {
    const year = parseInt(document.getElementById('year').value);
    const month = parseInt(document.getElementById('month').value);
    const daySelect = document.getElementById('day');
    const currentDay = daySelect.value;
    
    daySelect.innerHTML = '';
    const daysInMonth = new Date(year, month, 0).getDate();
    
    for (let i = 1; i <= daysInMonth; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = `${i}日`;
        daySelect.appendChild(option);
    }
    
    if (currentDay && currentDay <= daysInMonth) {
        daySelect.value = currentDay;
    } else {
        daySelect.value = 1;
    }
}

function setNow() {
    const now = new Date();
    document.getElementById('year').value = now.getFullYear();
    document.getElementById('month').value = now.getMonth() + 1;
    updateDays();
    document.getElementById('day').value = now.getDate();
    const currentHour = now.getHours();
    const shiIdx = Math.floor((currentHour + 1) % 24 / 2);
    document.getElementById('hour').value = shiIdx;
}

// 计算干支（使用新模块的精确算法）
function getGanzhi(date, shiIdx) {
    // 优先使用 qimen_datetime.js 中的精确函数
    if (typeof window.getGanzhiPillars !== 'undefined') {
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();
        const hour = shiIdx * 2;
        const minute = 0;
        
        const result = window.getGanzhiPillars(year, month, day, hour, minute, false, 120);
        
        return {
            year: result.yearGanzhi,
            month: result.monthGanzhi,
            day: result.dayGanzhi,
            shi: result.hourGanzhi,
            shiGan: result.hourGanzhi.charAt(0),
            shiZhi: result.hourGanzhi.charAt(1)
        };
    }
    
    // 降级方案：使用原有算法
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    // 年干支（立春为界）
    let yearForGanzhi = year;
    if (month < 2 || (month === 2 && day < 4)) {
        yearForGanzhi = year - 1;
    }
    const yearGanIdx = (yearForGanzhi - 4) % 10;
    const yearZhiIdx = (yearForGanzhi - 4) % 12;
    
    // 月干支（以节气为界，简化为按月份）
    let monthZhiIdx = (month + 1) % 12;
    if (monthZhiIdx === 0) monthZhiIdx = 12;
    
    // 月干：五虎遁
    const wuhuDunStart = [2, 4, 6, 8, 0];
    const startGan = wuhuDunStart[yearGanIdx % 5];
    const monthGanIdx = (startGan + monthZhiIdx - 2 + 10) % 10;
    
    // 日干支（使用基准日期计算）
    const baseDate = new Date(2000, 0, 1);
    const daysDiff = Math.floor((date - baseDate) / (1000 * 60 * 60 * 24));
    const dayGanIdx = (daysDiff + 6) % 10;
    const dayZhiIdx = (daysDiff + 4) % 12;
    
    // 时干支（五鼠遁）
    const wushuDunStart = [0, 2, 4, 6, 8];
    const shiGanStart = wushuDunStart[dayGanIdx % 5];
    const shiGanIdx = (shiGanStart + shiIdx) % 10;
    const shiZhiIdx = shiIdx;
    
    return {
        year: TIANGAN[yearGanIdx] + DIZHI[yearZhiIdx],
        month: TIANGAN[monthGanIdx] + DIZHI[monthZhiIdx],
        day: TIANGAN[dayGanIdx] + DIZHI[dayZhiIdx],
        shi: TIANGAN[shiGanIdx] + DIZHI[shiZhiIdx],
        shiGan: TIANGAN[shiGanIdx],
        shiZhi: DIZHI[shiZhiIdx]
    };
}

// 计算农历（简化版，基于公历推算）
function getYinli(date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    // 简化算法：公历日期减去约29天得到农历日期
    // 这是一个近似算法，实际应该使用完整的农历转换表
    const lunarMonthDays = [29, 30]; // 农历大小月
    
    // 2024年春节是2月10日，对应农历正月初一
    // 2025年春节是1月29日
    // 2026年春节是2月17日
    const springFestivals = {
        2024: { month: 2, day: 10 },
        2025: { month: 1, day: 29 },
        2026: { month: 2, day: 17 },
        2027: { month: 2, day: 6 }
    };
    
    const springFestival = springFestivals[year];
    if (!springFestival) {
        return `农历${month}月${day}日`;
    }
    
    const springDate = new Date(year, springFestival.month - 1, springFestival.day);
    const diffDays = Math.floor((date - springDate) / (1000 * 60 * 60 * 24));
    
    let lunarMonth, lunarDay;
    
    if (diffDays >= 0) {
        // 春节之后
        lunarMonth = Math.floor(diffDays / 30) + 1;
        lunarDay = (diffDays % 30) + 1;
        if (lunarMonth > 12) lunarMonth = 12;
        if (lunarDay > 30) lunarDay = 30;
    } else {
        // 春节之前，算上一年
        const prevSpringFestival = springFestivals[year - 1];
        if (prevSpringFestival) {
            const prevSpringDate = new Date(year - 1, prevSpringFestival.month - 1, prevSpringFestival.day);
            const diffFromPrev = Math.floor((date - prevSpringDate) / (1000 * 60 * 60 * 24));
            lunarMonth = Math.floor(diffFromPrev / 30) + 1;
            lunarDay = (diffFromPrev % 30) + 1;
            if (lunarMonth > 12) lunarMonth = 12;
            if (lunarDay > 30) lunarDay = 30;
        } else {
            lunarMonth = 12;
            lunarDay = Math.abs(diffDays);
        }
    }
    
    const lunarMonthNames = ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊'];
    const lunarDayNames = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
                           '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
                           '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'];
    
    const monthName = lunarMonthNames[lunarMonth - 1] || lunarMonth;
    const dayName = lunarDayNames[lunarDay - 1] || lunarDay;
    
    return `农历${monthName}月${dayName}`;
}

// 计算节气（使用新模块的精确数据）
function getJieqi(date) {
    // 优先使用 qimen_datetime.js 中的精确节气数据
    if (typeof window.getCurrentJieqi !== 'undefined') {
        const jieqiInfo = window.getCurrentJieqi(date);
        return jieqiInfo.name;
    }
    
    // 降级方案：使用原有算法
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    // 节气日期表（根据年份调整）
    const jieqiDates = year === 2026 ? {
        1: { 5: '小寒', 20: '大寒' },
        2: { 4: '立春', 18: '雨水' },
        3: { 5: '惊蛰', 20: '春分' },
        4: { 4: '清明', 20: '谷雨' },
        5: { 5: '立夏', 21: '小满' },
        6: { 6: '芒种', 21: '夏至' },
        7: { 7: '小暑', 22: '大暑' },
        8: { 7: '立秋', 23: '处暑' },
        9: { 8: '白露', 23: '秋分' },
        10: { 8: '寒露', 23: '霜降' },
        11: { 7: '立冬', 22: '小雪' },
        12: { 7: '大雪', 21: '冬至' }
    } : {
        1: { 6: '小寒', 20: '大寒' },
        2: { 4: '立春', 19: '雨水' },
        3: { 5: '惊蛰', 20: '春分' },
        4: { 4: '清明', 19: '谷雨' },
        5: { 5: '立夏', 20: '小满' },
        6: { 5: '芒种', 21: '夏至' },
        7: { 6: '小暑', 22: '大暑' },
        8: { 7: '立秋', 22: '处暑' },
        9: { 7: '白露', 22: '秋分' },
        10: { 8: '寒露', 23: '霜降' },
        11: { 7: '立冬', 22: '小雪' },
        12: { 6: '大雪', 21: '冬至' }
    };
    
    const monthData = jieqiDates[month];
    if (!monthData) return '立春';
    
    const days = Object.keys(monthData).map(Number).sort((a, b) => a - b);
    
    // 确定当前是哪个节气
    if (day < days[0]) {
        // 在第一个节气之前，取上个月的第二个节气
        const prevMonth = month === 1 ? 12 : month - 1;
        const prevData = jieqiDates[prevMonth];
        const prevDays = Object.keys(prevData).map(Number).sort((a, b) => a - b);
        return prevData[prevDays[1]];
    } else if (day >= days[0] && day < days[1]) {
        return monthData[days[0]];
    } else {
        return monthData[days[1]];
    }
}

// 计算局数（根据节气和上中下元）
function getJushu(jieqi, date, method) {
    // 根据起局方式选择对应的局数表
    const jieqiInfo = method === 'zhirun' ? JIEQI_JUSHU_ZHIRUN[jieqi] : JIEQI_JUSHU_CHAIZHI[jieqi];
    
    if (!jieqiInfo) {
        return { type: '阳', ju: 1, text: '阳遁1局' };
    }
    
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    // 优先使用 qimen_datetime.js 中的精确节气数据
    let jieqiStartDay = 1;
    let daysAfterJieqi = 1;
    
    if (typeof window.JIEQI_DATA !== 'undefined' && window.JIEQI_DATA[year]) {
        // 使用精确节气数据（精确到分钟）
        const jieqiList = window.JIEQI_DATA[year];
        const currentJieqiData = jieqiList.find(j => j.name === jieqi);
        
        if (currentJieqiData) {
            const jieqiDate = new Date(currentJieqiData.date);
            const currentDate = new Date(year, month - 1, day);
            
            // 计算距离节气交节的天数（精确）
            const diffTime = currentDate - jieqiDate;
            daysAfterJieqi = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
            
            console.log('使用精确节气数据:', {
                jieqi,
                jieqiDate: currentJieqiData.date,
                currentDate: currentDate.toLocaleDateString(),
                daysAfterJieqi
            });
        }
    } else {
        // 降级方案：使用简化的节气日期表
        const jieqiDates = year === 2026 ? {
            1: { 5: '小寒', 20: '大寒' },
            2: { 4: '立春', 18: '雨水' },
            3: { 5: '惊蛰', 20: '春分' },
            4: { 4: '清明', 20: '谷雨' },
            5: { 5: '立夏', 21: '小满' },
            6: { 6: '芒种', 21: '夏至' },
            7: { 7: '小暑', 22: '大暑' },
            8: { 7: '立秋', 23: '处暑' },
            9: { 8: '白露', 23: '秋分' },
            10: { 8: '寒露', 23: '霜降' },
            11: { 7: '立冬', 22: '小雪' },
            12: { 7: '大雪', 21: '冬至' }
        } : {
            1: { 6: '小寒', 20: '大寒' },
            2: { 4: '立春', 19: '雨水' },
            3: { 5: '惊蛰', 20: '春分' },
            4: { 4: '清明', 19: '谷雨' },
            5: { 5: '立夏', 20: '小满' },
            6: { 5: '芒种', 21: '夏至' },
            7: { 6: '小暑', 22: '大暑' },
            8: { 7: '立秋', 22: '处暑' },
            9: { 7: '白露', 22: '秋分' },
            10: { 8: '寒露', 23: '霜降' },
            11: { 7: '立冬', 22: '小雪' },
            12: { 6: '大雪', 21: '冬至' }
        };
        
        const monthData = jieqiDates[month];
        if (monthData) {
            for (let d in monthData) {
                if (monthData[d] === jieqi) {
                    jieqiStartDay = parseInt(d);
                    break;
                }
            }
        }
        
        daysAfterJieqi = day - jieqiStartDay + 1;
    }
    
    // 如果使用拆补法，调用专门的拆补法函数
    if (method === 'chaizhi') {
        const ganzhi = getGanzhi(date, 0); // 临时获取日干支
        return getJuByChaibu(ganzhi.day, jieqi, daysAfterJieqi);
    }
    
    // 置闰法：直接按上中下元
    let ju;
    if (daysAfterJieqi <= 5) {
        ju = jieqiInfo.shang; // 上元
    } else if (daysAfterJieqi <= 10) {
        ju = jieqiInfo.zhong; // 中元
    } else {
        ju = jieqiInfo.xia; // 下元
    }
    
    console.log('定局信息:', { jieqi, method, jieqiStartDay, day, daysAfterJieqi, yuan: daysAfterJieqi <= 5 ? '上元' : daysAfterJieqi <= 10 ? '中元' : '下元', ju });
    
    return {
        type: jieqiInfo.type,
        ju: ju,
        text: `${jieqiInfo.type}遁${ju}局`
    };
}

// 计算旬首
function getXunshou(shiGanzhi) {
    const jiaziIdx = JIAZI.indexOf(shiGanzhi);
    console.log('旬首计算:', { shiGanzhi, jiaziIdx, JIAZI_sample: JIAZI.slice(50, 60) });
    if (jiaziIdx === -1) return '甲子';
    const xunIdx = Math.floor(jiaziIdx / 10) * 10;
    const xunshou = JIAZI[xunIdx];
    console.log('旬首结果:', { xunIdx, xunshou });
    return xunshou;
}

// 获取旬首统领天干
function getXunshouTongling(xunshou) {
    return LIUXUN[xunshou] || '戊';
}

// 计算空亡
function getKongwang(xunshou) {
    const zhiIdx = DIZHI.indexOf(xunshou.charAt(1));
    const kong1 = DIZHI[(zhiIdx + 10) % 12];
    const kong2 = DIZHI[(zhiIdx + 11) % 12];
    return { zhi1: kong1, zhi2: kong2, text: kong1 + kong2 };
}

// 获取空亡对应的宫位
function getKongwangGongs(kongwangZhi) {
    const gongs = [];
    if (kongwangZhi.zhi1) {
        const gong1 = getGongByZhi(kongwangZhi.zhi1);
        if (gong1 && !gongs.includes(gong1)) gongs.push(gong1);
    }
    if (kongwangZhi.zhi2) {
        const gong2 = getGongByZhi(kongwangZhi.zhi2);
        if (gong2 && !gongs.includes(gong2)) gongs.push(gong2);
    }
    return gongs;
}

// 计算马星
function getMaXing(shiZhi) {
    // 驿马：申子辰马在寅，寅午戌马在申，巳酉丑马在亥，亥卯未马在巳
    const maMap = {
        '申': '寅', '子': '寅', '辰': '寅',
        '寅': '申', '午': '申', '戌': '申',
        '巳': '亥', '酉': '亥', '丑': '亥',
        '亥': '巳', '卯': '巳', '未': '巳'
    };
    return maMap[shiZhi] || '';
}

// 获取地支对应的宫位
function getGongByZhi(zhi) {
    // 地支与宫位对应关系
    const zhiGongMap = {
        '子': 1, '丑': 8, '寅': 8, '卯': 3,
        '辰': 4, '巳': 4, '午': 9, '未': 2,
        '申': 7, '酉': 7, '戌': 6, '亥': 6
    };
    return zhiGongMap[zhi] || 5;
}

// 步骤1：排地盘天干（三奇六仪）
function arrangeDipan(jushu) {
    const { type, ju } = jushu;
    const isYang = type === '阳';
    
    // 三奇六仪顺序：戊己庚辛壬癸丁丙乙
    const qiyi = ['戊', '己', '庚', '辛', '壬', '癸', '丁', '丙', '乙'];
    const result = {};
    
    // 阳遁顺飞：按自然数顺序，阴遁逆飞：按自然数逆序
    // 几局就从几宫开始排戊
    if (isYang) {
        // 阳遁：从ju宫开始，按6→7→8→9→1→2→3→4→5顺序
        for (let i = 0; i < 9; i++) {
            let gong = ju + i;
            if (gong > 9) gong = gong - 9;
            result[gong] = qiyi[i];
        }
    } else {
        // 阴遁：从ju宫开始，按逆序
        for (let i = 0; i < 9; i++) {
            let gong = ju - i;
            if (gong < 1) gong = gong + 9;
            result[gong] = qiyi[i];
        }
    }
    
    // 保存5宫的地盘天干
    const gong5Gan = result[5];
    
    // 中宫5寄坤二宫：2宫并排显示自己的天干和5宫的天干
    result[2] = result[2] + gong5Gan;
    
    return result;
}

// 步骤2：确定值符和值使门（根据旬首天干在地盘的落宫）
function getZhifuZhishi(xunshouTongling, dipan, shiGan) {
    // 找到旬首统领天干在地盘中所落的宫位
    // 注意：2宫可能包含两个天干（自己的+5宫的），只匹配第一个字符
    let xunshou_gong = 1;
    for (let gong = 1; gong <= 9; gong++) {
        const ganValue = dipan[gong];
        if (ganValue) {
            // 只匹配第一个字符（宫位自己的天干）
            if (ganValue.charAt(0) === xunshouTongling) {
            xunshou_gong = gong;
            break;
            }
        }
    }
    
    // 值符：旬首天干所落宫位的本宫九星
    const zhifu = Object.keys(JIUXING_BENGONG).find(star => JIUXING_BENGONG[star] === xunshou_gong);
    
    // 值使：旬首天干所落宫位的本宫八门
    const zhishi = Object.keys(BAMEN_BENGONG).find(men => BAMEN_BENGONG[men] === xunshou_gong);
    
    // 找到时干在地盘中的落宫（用于后续九星、八门、八神排布的起点）
    // 注意：5宫不参与九星排布，如果时干在5宫，寄到2宫
    let shiGanGong = 2; // 默认寄到2宫
    for (let gong = 1; gong <= 9; gong++) {
        if (gong === 5) continue; // 跳过5宫
        const ganValue = dipan[gong];
        // 检查天干是否匹配（可能是单个字符或两个字符）
        if (ganValue && (ganValue === shiGan || ganValue.includes(shiGan))) {
            shiGanGong = gong;
            break;
        }
    }
    
    console.log('值符值使计算:', { 
        旬首统领天干: xunshouTongling,
        旬首天干落宫: xunshou_gong,
        值符: zhifu + '(该宫本宫九星)',
        值使: zhishi + '(该宫本宫八门)',
        时干: shiGan,
        时干落宫: shiGanGong,
        说明: shiGanGong === 2 && dipan[5] && dipan[5].includes(shiGan) ? '时干在5宫，寄到2宫' : '',
        地盘: dipan 
    });
    
    return { zhifu, zhishi, tongling_gong: shiGanGong };
}

// 步骤3-4：排八神（严格按照阴阳遁顺逆）
function arrangeBashen(zhifuGong, dipan, shiGan, isYang) {
    // 找到时干在地盘的位置（5宫不参与，如果在5宫则寄到2宫）
    let shiGanGong = 2; // 默认寄到2宫
    for (let gong = 1; gong <= 9; gong++) {
        if (gong === 5) continue; // 跳过5宫
        const ganValue = dipan[gong];
        if (ganValue && (ganValue === shiGan || ganValue.includes(shiGan))) {
            shiGanGong = gong;
            break;
        }
    }
    
    const result = {};
    
    // 阳遁顺序：值符、腾蛇、太阴、六合、白虎、玄武、九地、九天（顺时针）
    // 阴遁顺序：值符、九天、九地、玄武、白虎、六合、太阴、腾蛇（逆时针）
    const bashenYang = ['值符', '腾蛇', '太阴', '六合', '白虎', '玄武', '九地', '九天'];
    const bashenYin = ['值符', '九天', '九地', '玄武', '白虎', '六合', '太阴', '腾蛇'];
    const bashenOrder = isYang ? bashenYang : bashenYin;
    
    // 宫位顺序（顺时针，不含中宫）
    const yangOrder = [1, 8, 3, 4, 9, 2, 7, 6];
    // 宫位顺序（逆时针，不含中宫）
    const yinOrder = [1, 6, 7, 2, 9, 4, 3, 8];
    const order = isYang ? yangOrder : yinOrder;
    
    // 值符落在时干所在宫位
    let startIdx = order.indexOf(shiGanGong);
    if (startIdx === -1) {
        // 如果时干在中宫，从坤二开始排八神
        startIdx = order.indexOf(2);
    }
    
    // 从时干宫位开始排布八神
    for (let i = 0; i < 8; i++) {
        const gong = order[(startIdx + i) % 8];
        result[gong] = bashenOrder[i];
    }
    
    // 中宫不显示八神
    result[5] = null;
    
    console.log('八神排布:', {
        isYang: isYang ? '阳遁' : '阴遁',
        shiGan,
        shiGanGong,
        顺序: isYang ? '顺时针' : '逆时针',
        result
    });
    
    return { bashen: result, zhifuGong: shiGanGong };
}

// 步骤5：排九星（值符星转到时干落宫）
function arrangeJiuxing(shiGanGong, zhifu, isYang) {
    // 九星本宫按照外八宫顺时针顺序：1→8→3→4→9→2→7→6
    // 对应九星：天蓬(坎1)→天任(艮8)→天冲(震3)→天辅(巽4)→天英(离9)→天芮(坤2)→天柱(兑7)→天心(乾6)
    // 因为天禽寄宫到天芮，所以实际转动的是外八宫的八星
    const baxingOrder = ['天蓬', '天任', '天冲', '天辅', '天英', '天芮', '天柱', '天心'];
    
    // 外八宫顺序（不含中宫）：1→8→3→4→9→2→7→6
    const order = [1, 8, 3, 4, 9, 2, 7, 6];
    
    // 找到值符星的本宫位置
    let zhifuBengong = JIUXING_BENGONG[zhifu];
    if (zhifu === '天禽') {
        zhifuBengong = 2; // 天禽寄宫在天芮，用天芮的本宫
    }
    
    // 找到值符星本宫在外八宫顺序中的索引
    const zhifuBengongIdx = order.indexOf(zhifuBengong);
    
    // 找到时干落宫在外八宫顺序中的索引
    let shiGanGongIdx = order.indexOf(shiGanGong);
    
    // 如果时干在中宫，寄到坤二宫
    if (shiGanGongIdx === -1) {
        shiGanGong = 2;
        shiGanGongIdx = order.indexOf(2);
    }
    
    // 计算需要移动的步数（顺时针）
    const moveSteps = (shiGanGongIdx - zhifuBengongIdx + 8) % 8;
    
    const result = {};
    
    // 按照外八宫顺序排布九星，每个星都移动相同的步数
    for (let i = 0; i < 8; i++) {
        const newIdx = (i + moveSteps) % 8;
        const gong = order[newIdx];
        const star = baxingOrder[i];
        result[gong] = star;
    }
    
    // 找到天芮星的位置，天禽寄宫到天芮
    let tianruiGong = 2;
    for (let gong = 1; gong <= 9; gong++) {
        if (result[gong] === '天芮') {
            tianruiGong = gong;
            break;
        }
    }
    
    // 天芮和天禽同宫，显示为"芮禽"
    result[tianruiGong] = '芮禽';
    
    // 中五宫不显示九星（只显示地盘干）
    result[5] = null;

    console.log('九星排布（整体转动让值符星落到时干落宫）:', {
        值符星: zhifu,
        值符星本宫: zhifuBengong,
        时干落宫: shiGanGong,
        移动步数: moveSteps,
        八星顺序: '天蓬→天任→天冲→天辅→天英→天芮→天柱→天心',
        说明: `整个九星盘顺时针转动${moveSteps}步，让值符星${zhifu}从本宫${zhifuBengong}转到时干落宫${shiGanGong}`,
        天芮位置: tianruiGong,
        result
    });
    
    return result;
}

// 步骤6-7：排八门（根据时干走步数）
function arrangeBamen(zhishiMen, dipan, shiGan, isYang, ju) {
    // 八门排布规则：
    // 1. 计算步数 = 时干序数 - 1
    // 2. 值使门从本宫走步数，确定起始宫
    //    - 阳遁：顺着九宫数字走（1→2→3→4→5→6→7→8→9）
    //    - 阴遁：逆着九宫数字走（1→9→8→7→6→5→4→3→2）
    // 3. 从起始宫开始，八门按固定顺序顺时针填入
    
    const result = {};
    
    // 八门固定顺序：休→生→伤→杜→景→死→惊→开
    const bamenOrder = ['休门', '生门', '伤门', '杜门', '景门', '死门', '惊门', '开门'];
    
    // 外八宫顺时针顺序
    const order = [1, 8, 3, 4, 9, 2, 7, 6];
    
    // 九宫数字顺序（阳遁顺排）和逆序（阴遁逆排）
    const yangGongOrder = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const yinGongOrder = [1, 9, 8, 7, 6, 5, 4, 3, 2];
    
    // 1. 计算步数 = 时干序数 - 1
    const ganXuhao = TIANGAN.indexOf(shiGan) + 1; // 甲1、乙2...癸10
    const steps = ganXuhao - 1;
    
    // 2. 找到值使门本宫
    const zhishiBengong = BAMEN_BENGONG[zhishiMen];
    
    // 3. 值使门从本宫走步数，确定起始宫
    let qishiGong;
    if (isYang) {
        // 阳遁：顺着九宫数字走
        const startIdx = yangGongOrder.indexOf(zhishiBengong);
        let targetIdx = (startIdx + steps) % 9;
        qishiGong = yangGongOrder[targetIdx];
    } else {
        // 阴遁：逆着九宫数字走
        const startIdx = yinGongOrder.indexOf(zhishiBengong);
        let targetIdx = (startIdx + steps) % 9;
        qishiGong = yinGongOrder[targetIdx];
    }
    
    // 如果起始宫是中宫5，寄到坤二宫
    if (qishiGong === 5) {
        qishiGong = 2;
    }
    
    // 4. 找到值使门在八门固定顺序中的索引
    const zhishiIdx = bamenOrder.indexOf(zhishiMen);
    
    // 5. 找到起始宫在外八宫顺序中的索引
    const qishiIdx = order.indexOf(qishiGong);
    
    // 6. 从起始宫开始，八门按固定顺序顺时针填入
    for (let i = 0; i < 8; i++) {
        const gongIdx = (qishiIdx + i) % 8;
        const gong = order[gongIdx];
        const menIdx = (zhishiIdx + i) % 8;
        result[gong] = bamenOrder[menIdx];
    }
    
    // 中宫寄坤二
    result[5] = result[2];
    
    console.log('八门排布（根据时干走步数）:', {
        值使门: zhishiMen,
        值使门本宫: zhishiBengong,
        时干: shiGan,
        时干序数: ganXuhao,
        步数: steps,
        阴阳: isYang ? '阳遁' : '阴遁',
        起始宫: qishiGong,
        说明: isYang ? 
            `阳遁：值使门${zhishiMen}从本宫${zhishiBengong}顺着九宫数字走${steps}步，落在${qishiGong}宫，然后八门顺时针排布` :
            `阴遁：值使门${zhishiMen}从本宫${zhishiBengong}逆着九宫数字走${steps}步，落在${qishiGong}宫，然后八门顺时针排布`,
        result
    });
    
    return result;
}

// 步骤8：排天盘天干（值符星已转到时干落宫）
function arrangeTianpan(dipan, shiGan, xunshou, jiuxing, zhifu, isYang) {
    // 天盘排布规则：
    // 1. 九星已经转到正确位置（值符星在时干落宫）
    // 2. 每个星携带其本宫位置在当前地盘的天干
    // 3. 天盘天干 = 该宫位九星所携带的本宫地盘天干
    
    const result = {};
    
    // 天盘排布规则：
    // 天盘天干 = 地盘天干随着九星一起转动
    // 九星转动多少步，地盘天干也转动多少步形成天盘天干
    
    const order = [1, 8, 3, 4, 9, 2, 7, 6];
    
    // 提取地盘天干按外八宫顺序（2宫可能包含两个天干）
    const dipanOrder = [];
    for (let i = 0; i < 8; i++) {
        const gong = order[i];
        dipanOrder.push(dipan[gong]);
    }
    
    // 找到值符星的本宫位置
    let zhifuBengong = JIUXING_BENGONG[zhifu];
    if (zhifu === '天禽') {
        zhifuBengong = 2; // 天禽寄宫在天芮，用天芮的本宫
    }
    
    // 找到值符星本宫在外八宫顺序中的索引
    const zhifuBengongIdx = order.indexOf(zhifuBengong);
    
    // 找到时干落宫在外八宫顺序中的索引
    let shiGanGong = 5;
    for (let gong = 1; gong <= 9; gong++) {
        const ganValue = dipan[gong];
        // 检查天干是否匹配（可能是单个字符或两个字符）
        if (ganValue && (ganValue === shiGan || ganValue.includes(shiGan))) {
            shiGanGong = gong;
            break;
        }
    }
    
    let shiGanGongIdx = order.indexOf(shiGanGong);
    
    // 如果时干在中宫，寄到坤二宫
    if (shiGanGongIdx === -1) {
        shiGanGong = 2;
        shiGanGongIdx = order.indexOf(2);
    }
    
    // 计算需要移动的步数（与九星相同）
    const moveSteps = (shiGanGongIdx - zhifuBengongIdx + 8) % 8;
    
    // 地盘天干也移动相同的步数形成天盘天干
    // 注意：2宫的地盘天干可能是两个字符，转动后也保持两个字符
    for (let i = 0; i < 8; i++) {
        const newIdx = (i + moveSteps) % 8;
        const gong = order[newIdx];
        result[gong] = dipanOrder[i];
    }
    
    // 中五宫的天盘天干保持为单个字符（5宫自己的地盘天干）
    result[5] = dipan[5];
    
    console.log('天盘排布（地盘天干随九星转动）:', {
        值符星: zhifu,
        值符星本宫: zhifuBengong,
        时干落宫: shiGanGong,
        移动步数: moveSteps,
        地盘天干顺序: dipanOrder,
        说明: `地盘天干随九星一起转动${moveSteps}步形成天盘天干，2宫的两个天干一起转动`,
        天盘: result
    });
    
    return result;
}

// 判断门的吉凶
function getMenType(men) {
    const jiMen = ['开门', '休门', '生门'];
    const xiongMen = ['死门', '惊门', '伤门'];
    if (jiMen.includes(men)) return 'ji';
    if (xiongMen.includes(men)) return 'xiong';
    return 'ping';
}

// 判断星的吉凶
function getXingType(xing) {
    const jiXing = ['天心', '天任', '天辅', '天英'];
    const xiongXing = ['天蓬', '天芮', '天柱'];
    if (jiXing.includes(xing)) return 'ji';
    if (xiongXing.includes(xing)) return 'xiong';
    return 'ping';
}

// 获取宫位特殊标记
function getPalaceMarks(gong, tianpan, dipan, bamen, jiuxing, maXingGong, kongwangZhi) {
    const marks = [];
    
    // 不显示伏吟和反吟
    // 伏吟：天盘地盘相同
    // if (tianpan[gong] === dipan[gong]) {
    //     marks.push('伏');
    // }
    
    // 反吟：天盘地盘相冲（1-9, 2-8, 3-7, 4-6）
    // const chongMap = { 1: 9, 9: 1, 2: 8, 8: 2, 3: 7, 7: 3, 4: 6, 6: 4, 5: 5 };
    // const tianpanGong = Object.keys(dipan).find(g => dipan[g] === tianpan[gong]);
    // if (tianpanGong && parseInt(tianpanGong) === chongMap[gong]) {
    //     marks.push('反');
    // }
    
    // 入墓：特定天干入特定宫位
    const muMap = { '丁': 2, '乙': 8, '辛': 4, '癸': 4 };
    if (muMap[tianpan[gong]] === gong) {
        marks.push('墓');
    }
    
    // 马星
    if (gong === maXingGong) {
        marks.push('马');
    }
    
    // 空亡（检查地盘天干对应的地支是否在空亡中）
    // 这里简化处理
    if (kongwangZhi && kongwangZhi.length >= 2) {
        // 可以根据需要添加空亡判断逻辑
    }
    
    return marks.join('');
}

// 主计算函数
function calculate() {
    try {
        // 显示加载动画
        const loading = document.getElementById('loading');
        if (loading) loading.classList.add('active');
        
        // 使用setTimeout让加载动画有时间显示
        setTimeout(() => {
            try {
                performCalculation();
            } finally {
                // 隐藏加载动画
                if (loading) loading.classList.remove('active');
            }
        }, 100);
        
    } catch (error) {
        console.error('排盘出错:', error);
        alert('排盘出错：' + error.message);
        const loading = document.getElementById('loading');
        if (loading) loading.classList.remove('active');
    }
}

// 实际的计算逻辑
function performCalculation() {
    console.log('开始排盘...');
    
    const year = parseInt(document.getElementById('year').value);
    const month = parseInt(document.getElementById('month').value);
    const day = parseInt(document.getElementById('day').value);
    let shiIdx = parseInt(document.getElementById('hour').value);
    
    // 输入验证
    if (!year || year < 1900 || year > 2100) {
        alert('请输入有效的年份（1900-2100）');
        return;
    }
    
    if (!month || month < 1 || month > 12) {
        alert('请选择有效的月份');
        return;
    }
    
    if (!day || day < 1 || day > 31) {
        alert('请选择有效的日期');
        return;
    }
    
    if (shiIdx === null || shiIdx === undefined || shiIdx < 0 || shiIdx > 11) {
        alert('请选择有效的时辰');
        return;
    }
    
    const date = new Date(year, month - 1, day);
    
    // 真太阳时校正
    const useSolarTime = document.getElementById('useSolarTime').checked;
    if (useSolarTime) {
        const longitude = parseFloat(document.getElementById('longitude').value) || 120;
        shiIdx = applySolarTimeCorrection(date, shiIdx, longitude);
        console.log('应用真太阳时校正，校正后时辰索引:', shiIdx);
    }
    
    console.log('输入参数:', { year, month, day, shiIdx, useSolarTime });
    
    // 计算基本信息
    const method = document.getElementById('method').value;
    console.log('起局方式:', method);
    
    const ganzhi = getGanzhi(date, shiIdx);
    console.log('干支计算结果:', ganzhi);
    console.log('预期: 丙午年 庚寅月 癸酉日 戊午时');
    
    const yinli = getYinli(date);
    const jieqi = getJieqi(date);
    console.log('节气:', jieqi, '预期: 雨水');
    
    const jushu = getJushu(jieqi, date, method);
    console.log('局数:', jushu, '预期: 阳遁6局');
    
    const xunshou = getXunshou(ganzhi.shi);
    const xunshouTongling = getXunshouTongling(xunshou);
    const kongwang = getKongwang(xunshou);
    const kongwangGongs = getKongwangGongs(kongwang);
    const maxing = getMaXing(ganzhi.shiZhi);
    const maxingGong = maxing ? getGongByZhi(maxing) : 0;
    
    console.log('旬首信息:', { shiGanzhi: ganzhi.shi, xunshou, xunshouTongling, '预期旬首': '甲午', '预期统领': '辛' });
    console.log('空亡信息:', { kongwang, kongwangGongs });
    console.log('马星信息:', { shiZhi: ganzhi.shiZhi, maxing, maxingGong });
    
    console.log('基本信息:', { ganzhi, jieqi, jushu, xunshou, xunshouTongling });
    
    // 步骤1：排地盘
    const dipan = arrangeDipan(jushu);
    console.log('地盘:', dipan);
    
    // 特殊处理：如果时柱是旬首（甲X），用统领天干代替甲
    let actualShiGan = ganzhi.shiGan;
    if (ganzhi.shi === xunshou) {
        // 时柱就是旬首，用统领天干代替
        actualShiGan = xunshouTongling;
        console.log('时柱是旬首，使用统领天干:', { 
            时柱: ganzhi.shi, 
            旬首: xunshou, 
            原时干: ganzhi.shiGan, 
            实际使用: actualShiGan 
        });
    }
    
    // 步骤2：确定值符值使（传入地盘和实际时干）
    const { zhifu, zhishi, tongling_gong } = getZhifuZhishi(xunshouTongling, dipan, actualShiGan);
    
    // 步骤3-4：排八神（使用实际时干）
    const isYang = jushu.type === '阳';
    const { bashen, zhifuGong } = arrangeBashen(tongling_gong, dipan, actualShiGan, isYang);
    
    // 步骤5：排九星（值符星转到时干落宫）
    const jiuxing = arrangeJiuxing(tongling_gong, zhifu, isYang);
    
    // 步骤6-7：排八门（使用原始时干，不使用统领天干）
    const bamen = arrangeBamen(zhishi, dipan, ganzhi.shiGan, isYang, jushu.ju);
    
    // 步骤8：排天盘（传入值符星，使用实际时干）
    const tianpan = arrangeTianpan(dipan, actualShiGan, xunshou, jiuxing, zhifu, isYang);
    
    // 显示基本信息
    document.getElementById('yangliDate').textContent = `${year}年${month}月${day}日 ${SHICHEN[shiIdx].split('(')[0]}`;
    document.getElementById('yinliDate').textContent = yinli;
    document.getElementById('ganzhi').textContent = `${ganzhi.year}年 ${ganzhi.month}月 ${ganzhi.day}日 ${ganzhi.shi}时`;
    document.getElementById('jieqi').textContent = jieqi;
    document.getElementById('jushu').textContent = jushu.text;
    document.getElementById('xunshou').textContent = `${xunshou}(${xunshouTongling})`;
    document.getElementById('zhifu').textContent = zhifu;
    document.getElementById('zhishi').textContent = zhishi;
    document.getElementById('kongwang').textContent = kongwang.text;

    
    // 填充九宫
    [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(gong => {
        const palace = document.querySelector(`.palace-box[data-palace="${gong}"]`);
        if (palace) {
            // 清除之前的特殊类
            palace.classList.remove('rigan-gong', 'shigan-gong', 'kongwang');
            
            // 主要内容区 - 九星和八门
            const mainStar = palace.querySelector('.main-star');
            const mainDoor = palace.querySelector('.main-door');
            const marksDiv = palace.querySelector('.palace-marks');
            
            // 干支区域
            const stemLabel = palace.querySelector('.stem-row .stem-label');
            const stemGod = palace.querySelector('.stem-row .stem-value');
            const stemExtra = palace.querySelector('.stem-row .stem-extra');
            const dipanValue = palace.querySelector('.dipan-row .stem-value');
            
            // 设置九星和八门
            if (mainStar) {
                // 中五宫不显示九星
                if (gong === 5) {
                    mainStar.textContent = '';
                } else {
                    mainStar.textContent = jiuxing[gong] || '-';
                    const xingType = getXingType(jiuxing[gong]);
                    mainStar.className = 'main-star';
                    if (xingType === 'ji') mainStar.classList.add('ji-xing');
                    else if (xingType === 'xiong') mainStar.classList.add('xiong-xing');
                    
                    // 值符星红色高亮（处理芮禽的情况）
                    const xingName = jiuxing[gong];
                    if (xingName === zhifu || (zhifu === '天禽' && xingName === '芮禽')) {
                        mainStar.classList.add('zhifu');
                    }
                }
            }
            
            if (mainDoor) {
                // 中五宫不显示八门
                if (gong === 5) {
                    mainDoor.textContent = '';
                } else {
                    mainDoor.textContent = bamen[gong] || '-';
                    const menType = getMenType(bamen[gong]);
                    mainDoor.className = 'main-door';
                    if (menType === 'ji') mainDoor.classList.add('ji-men');
                    else if (menType === 'xiong') mainDoor.classList.add('xiong-men');
                    
                    // 值使门红色高亮
                    if (bamen[gong] === zhishi) {
                        mainDoor.classList.add('zhishi');
                    }
                }
            }
            
            // 设置特殊标记
            if (marksDiv) {
                const marks = getPalaceMarks(gong, tianpan, dipan, bamen, jiuxing, maxingGong, kongwang);
                marksDiv.textContent = marks;
                marksDiv.className = 'palace-marks';
                if (marks) marksDiv.classList.add('has-marks');
            }
            
            // 设置干支信息
            if (stemLabel) {
                // 中五宫不显示天盘天干
                if (gong === 5) {
                    stemLabel.textContent = '';
                } else {
                    stemLabel.textContent = tianpan[gong] || '-';
                }
            }
            if (stemGod) {
                // 中五宫不显示八神
                if (gong === 5) {
                    stemGod.textContent = '';
                } else {
                    stemGod.textContent = bashen[gong] || '-';
                }
            }
            if (dipanValue) dipanValue.textContent = dipan[gong] || '-';
            
            // 值符值使标记
            if (stemExtra) {
                // 中五宫不显示值符值使标记
                if (gong === 5) {
                    stemExtra.textContent = '';
                } else {
                    let extra = '';
                    // 处理芮禽的情况
                    const xingName = jiuxing[gong];
                    if (xingName === zhifu || (zhifu === '天禽' && xingName === '芮禽')) {
                        extra += '符';
                    }
                    if (bamen[gong] === zhishi) {
                        extra += '使';
                    }
                    stemExtra.textContent = extra;
                    if (extra) stemExtra.style.color = '#ff4444';
                }
            }
            
            // 日干宫位标记
            if (tianpan[gong] === ganzhi.day.charAt(0) || dipan[gong] === ganzhi.day.charAt(0)) {
                palace.classList.add('rigan-gong');
            }
            
            // 时干宫位标记
            if (tianpan[gong] === ganzhi.shiGan || dipan[gong] === ganzhi.shiGan) {
                palace.classList.add('shigan-gong');
            }
            
            // 空亡宫位标记
            if (kongwangGongs.includes(gong)) {
                palace.classList.add('kongwang');
                // 添加空亡标签
                if (!palace.querySelector('.kongwang-tag')) {
                    const kongwangTag = document.createElement('div');
                    kongwangTag.className = 'kongwang-tag';
                    kongwangTag.textContent = '空亡';
                    palace.appendChild(kongwangTag);
                }
            } else {
                // 移除空亡标签
                const existingTag = palace.querySelector('.kongwang-tag');
                if (existingTag) existingTag.remove();
            }
            
            // 添加动画
            palace.style.opacity = '0';
            palace.style.transform = 'scale(0.9)';
            setTimeout(() => {
                palace.style.transition = 'all 0.3s ease';
                palace.style.opacity = '1';
                palace.style.transform = 'scale(1)';
            }, gong * 50);
        }
    });
    
    console.log('排盘完成！');
}

// 打印排盘
function printPan() {
    window.print();
}

// 保存排盘为图片
function savePanAsImage() {
    alert('保存图片功能需要引入html2canvas库。\n您可以右键点击排盘区域选择"另存为图片"，\n或使用浏览器的截图功能。');
}

// 页面加载完成后初始化
// 注意：init() 函数已被禁用，所有初始化工作由 qimen_three_column.js 完成
document.addEventListener('DOMContentLoaded', () => {
    console.log('qimen_pro_script.js 加载完成');
        
        // 添加键盘快捷键支持
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + Enter: 开始排盘
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
            if (typeof calculate === 'function') {
                calculate();
            }
            }
            // Ctrl/Cmd + P: 打印
            if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
                e.preventDefault();
                printPan();
            }
        });
        
        // 年份输入框回车键支持
    const yearInput = document.getElementById('year');
    if (yearInput) {
        yearInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const monthSelect = document.getElementById('month');
                if (monthSelect) {
                    monthSelect.focus();
                }
            }
        });
    }
});
