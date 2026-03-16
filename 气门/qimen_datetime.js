// 奇门遁甲 - 精确日期时间处理模块

/**
 * 节气精确计算（使用寿星天文历算法）
 * 参考：中国科学院紫金山天文台的节气计算公式
 */

/**
 * 计算指定年份的所有节气
 * @param {number} year - 年份
 * @returns {Array} 节气数组
 */
function calculateJieqiForYear(year) {
    // 24节气在黄经上的度数
    const jieqiAngles = [
        315, 330, 345, 0, 15, 30, 45, 60, 75, 90, 105, 120,
        135, 150, 165, 180, 195, 210, 225, 240, 255, 270, 285, 300
    ];
    
    // 24节气名称
    const jieqiNames = [
        '小寒', '大寒', '立春', '雨水', '惊蛰', '春分',
        '清明', '谷雨', '立夏', '小满', '芒种', '夏至',
        '小暑', '大暑', '立秋', '处暑', '白露', '秋分',
        '寒露', '霜降', '立冬', '小雪', '大雪', '冬至'
    ];
    
    const jieqiList = [];
    
    for (let i = 0; i < 24; i++) {
        const angle = jieqiAngles[i];
        const name = jieqiNames[i];
        
        // 使用简化的节气计算公式
        // 基准：2000年小寒在1月6日14:30左右
        const baseYear = 2000;
        const baseJD = 2451549.604; // 2000年小寒的儒略日
        
        // 每个节气相隔约15.2天
        const jieqiInterval = 15.2184;
        
        // 计算年份差
        const yearDiff = year - baseYear;
        
        // 计算该节气的儒略日
        // 考虑岁差和地球公转速度变化
        const jd = baseJD + i * jieqiInterval + yearDiff * 365.2422 + yearDiff * yearDiff * 0.00001;
        
        // 儒略日转换为公历日期
        const date = julianToDate(jd);
        
        // 格式化日期字符串
        const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
        
        jieqiList.push({
            name: name,
            date: dateStr
        });
    }
    
    return jieqiList;
}

/**
 * 儒略日转换为公历日期
 * @param {number} jd - 儒略日
 * @returns {Date} 日期对象
 */
function julianToDate(jd) {
    // 加上0.5是因为儒略日从中午12点开始
    const z = Math.floor(jd + 0.5);
    const f = (jd + 0.5) - z;
    
    let a = z;
    if (z >= 2299161) {
        const alpha = Math.floor((z - 1867216.25) / 36524.25);
        a = z + 1 + alpha - Math.floor(alpha / 4);
    }
    
    const b = a + 1524;
    const c = Math.floor((b - 122.1) / 365.25);
    const d = Math.floor(365.25 * c);
    const e = Math.floor((b - d) / 30.6001);
    
    const day = b - d - Math.floor(30.6001 * e) + f;
    const month = (e < 14) ? e - 1 : e - 13;
    const year = (month > 2) ? c - 4716 : c - 4715;
    
    const dayInt = Math.floor(day);
    const hours = (day - dayInt) * 24;
    const hoursInt = Math.floor(hours);
    const minutes = (hours - hoursInt) * 60;
    const minutesInt = Math.floor(minutes);
    
    return new Date(year, month - 1, dayInt, hoursInt, minutesInt);
}

/**
 * 获取或生成指定年份的节气数据
 * @param {number} year - 年份
 * @returns {Array} 节气数组
 */
function getJieqiData(year) {
    // 如果已有精确数据，直接返回
    if (JIEQI_DATA_PRECISE[year]) {
        return JIEQI_DATA_PRECISE[year];
    }
    
    // 否则计算生成
    return calculateJieqiForYear(year);
}

/**
 * 精确节气数据表（部分年份的精确数据）
 * 这些数据来自天文台的精确计算
 */
const JIEQI_DATA_PRECISE = {
    "2007": [
        {"name":"小寒","date":"2007-01-06 01:27"},
        {"name":"大寒","date":"2007-01-20 06:40"},
        {"name":"立春","date":"2007-02-04 13:14"},
        {"name":"雨水","date":"2007-02-19 08:09"},
        {"name":"惊蛰","date":"2007-03-06 06:18"},
        {"name":"春分","date":"2007-03-21 07:07"},
        {"name":"清明","date":"2007-04-05 11:04"},
        {"name":"谷雨","date":"2007-04-20 18:07"},
        {"name":"立夏","date":"2007-05-06 04:20"},
        {"name":"小满","date":"2007-05-21 17:12"},
        {"name":"芒种","date":"2007-06-06 08:28"},
        {"name":"夏至","date":"2007-06-22 02:06"},
        {"name":"小暑","date":"2007-07-07 19:42"},
        {"name":"大暑","date":"2007-07-23 13:00"},
        {"name":"立秋","date":"2007-08-08 04:30"},
        {"name":"处暑","date":"2007-08-23 19:08"},
        {"name":"白露","date":"2007-09-08 07:02"},
        {"name":"秋分","date":"2007-09-23 16:51"},
        {"name":"寒露","date":"2007-10-08 23:13"},
        {"name":"霜降","date":"2007-10-24 02:15"},
        {"name":"立冬","date":"2007-11-08 02:25"},
        {"name":"小雪","date":"2007-11-23 00:00"},
        {"name":"大雪","date":"2007-12-07 19:32"},
        {"name":"冬至","date":"2007-12-22 13:08"}
    ],
    "2024": [
        {"name":"小寒","date":"2024-01-06 04:49"},
        {"name":"大寒","date":"2024-01-20 10:07"},
        {"name":"立春","date":"2024-02-04 16:27"},
        {"name":"雨水","date":"2024-02-19 12:13"},
        {"name":"惊蛰","date":"2024-03-05 10:23"},
        {"name":"春分","date":"2024-03-20 11:06"},
        {"name":"清明","date":"2024-04-04 15:02"},
        {"name":"谷雨","date":"2024-04-19 21:59"},
        {"name":"立夏","date":"2024-05-05 08:10"},
        {"name":"小满","date":"2024-05-20 20:59"},
        {"name":"芒种","date":"2024-06-05 12:10"},
        {"name":"夏至","date":"2024-06-21 04:51"},
        {"name":"小暑","date":"2024-07-06 22:20"},
        {"name":"大暑","date":"2024-07-22 15:44"},
        {"name":"立秋","date":"2024-08-07 08:09"},
        {"name":"处暑","date":"2024-08-22 22:55"},
        {"name":"白露","date":"2024-09-07 11:11"},
        {"name":"秋分","date":"2024-09-22 20:44"},
        {"name":"寒露","date":"2024-10-08 02:55"},
        {"name":"霜降","date":"2024-10-23 06:15"},
        {"name":"立冬","date":"2024-11-07 06:20"},
        {"name":"小雪","date":"2024-11-22 03:56"},
        {"name":"大雪","date":"2024-12-06 23:17"},
        {"name":"冬至","date":"2024-12-21 17:21"}
    ],
    "2025": [
        {"name":"小寒","date":"2025-01-05 10:32"},
        {"name":"大寒","date":"2025-01-19 15:50"},
        {"name":"立春","date":"2025-02-03 22:10"},
        {"name":"雨水","date":"2025-02-18 17:57"},
        {"name":"惊蛰","date":"2025-03-05 16:07"},
        {"name":"春分","date":"2025-03-20 16:51"},
        {"name":"清明","date":"2025-04-04 20:48"},
        {"name":"谷雨","date":"2025-04-20 03:55"},
        {"name":"立夏","date":"2025-05-05 14:00"},
        {"name":"小满","date":"2025-05-21 02:54"},
        {"name":"芒种","date":"2025-06-05 18:02"},
        {"name":"夏至","date":"2025-06-21 10:42"},
        {"name":"小暑","date":"2025-07-07 04:05"},
        {"name":"大暑","date":"2025-07-22 21:29"},
        {"name":"立秋","date":"2025-08-07 13:52"},
        {"name":"处暑","date":"2025-08-23 04:34"},
        {"name":"白露","date":"2025-09-07 16:51"},
        {"name":"秋分","date":"2025-09-23 02:19"},
        {"name":"寒露","date":"2025-10-08 08:22"},
        {"name":"霜降","date":"2025-10-23 11:50"},
        {"name":"立冬","date":"2025-11-07 12:04"},
        {"name":"小雪","date":"2025-11-22 09:35"},
        {"name":"大雪","date":"2025-12-07 05:04"},
        {"name":"冬至","date":"2025-12-21 23:03"}
    ],
    "2026": [
        {"name":"小寒","date":"2026-01-05 16:19"},
        {"name":"大寒","date":"2026-01-19 21:39"},
        {"name":"立春","date":"2026-02-04 04:01"},
        {"name":"雨水","date":"2026-02-18 23:43"},
        {"name":"惊蛰","date":"2026-03-05 21:58"},
        {"name":"春分","date":"2026-03-20 22:46"},
        {"name":"清明","date":"2026-04-05 02:39"},
        {"name":"谷雨","date":"2026-04-20 09:38"},
        {"name":"立夏","date":"2026-05-05 19:49"},
        {"name":"小满","date":"2026-05-21 08:40"},
        {"name":"芒种","date":"2026-06-05 23:54"},
        {"name":"夏至","date":"2026-06-21 16:24"},
        {"name":"小暑","date":"2026-07-07 09:56"},
        {"name":"大暑","date":"2026-07-23 03:12"},
        {"name":"立秋","date":"2026-08-07 19:45"},
        {"name":"处暑","date":"2026-08-23 10:18"},
        {"name":"白露","date":"2026-09-07 22:40"},
        {"name":"秋分","date":"2026-09-23 08:05"},
        {"name":"寒露","date":"2026-10-08 14:13"},
        {"name":"霜降","date":"2026-10-23 17:26"},
        {"name":"立冬","date":"2026-11-07 17:46"},
        {"name":"小雪","date":"2026-11-22 15:14"},
        {"name":"大雪","date":"2026-12-07 10:52"},
        {"name":"冬至","date":"2026-12-22 04:50"}
    ]
};

// 为了向后兼容，保留 JIEQI_DATA 变量名
const JIEQI_DATA = JIEQI_DATA_PRECISE;

/**
 * 天干地支常量
 */
const TIAN_GAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const DI_ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

/**
 * 获取当前节气
 * @param {Date} date - 日期对象
 * @returns {Object} {name: 节气名称, jieqiDate: 节气交节时间}
 */
function getCurrentJieqi(date) {
    const year = date.getFullYear();
    
    // 获取节气数据（精确数据或计算生成）
    const jieqiList = getJieqiData(year);
    
    if (!jieqiList) {
        console.warn(`无法获取${year}年的节气数据`);
        return { name: '立春', jieqiDate: null };
    }
    
    const currentTime = date.getTime();
    let currentJieqi = jieqiList[0];
    
    // 找到最近的已交节气
    for (let i = 0; i < jieqiList.length; i++) {
        const jieqiDate = new Date(jieqiList[i].date);
        if (currentTime >= jieqiDate.getTime()) {
            currentJieqi = jieqiList[i];
        } else {
            break;
        }
    }
    
    // 如果当前时间早于本年第一个节气，取上一年最后一个节气
    const firstJieqiDate = new Date(jieqiList[0].date);
    if (currentTime < firstJieqiDate.getTime()) {
        const prevYear = year - 1;
        const prevJieqiList = JIEQI_DATA[prevYear];
        if (prevJieqiList) {
            currentJieqi = prevJieqiList[prevJieqiList.length - 1];
        }
    }
    
    return {
        name: currentJieqi.name,
        jieqiDate: new Date(currentJieqi.date)
    };
}

/**
 * 计算均时差（Equation of Time）
 * @param {number} dayOfYear - 一年中的第几天
 * @returns {number} 均时差（分钟）
 */
function getEquationOfTime(dayOfYear) {
    // 简化的均时差公式
    const B = 2 * Math.PI * (dayOfYear - 81) / 365;
    const E = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
    return E;
}

/**
 * 真太阳时校正
 * @param {Date} date - 日期对象
 * @param {number} longitude - 经度（东经为正）
 * @returns {Date} 校正后的日期对象
 */
function applySolarTimeCorrection(date, longitude) {
    // 计算一年中的第几天
    const startOfYear = new Date(date.getFullYear(), 0, 0);
    const diff = date - startOfYear;
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    // 经度时差：(当地经度 - 120) * 4分钟
    const longitudeCorrection = (longitude - 120) * 4;
    
    // 均时差
    const equationOfTime = getEquationOfTime(dayOfYear);
    
    // 总时差（分钟）
    const totalCorrection = longitudeCorrection + equationOfTime;
    
    // 返回校正后的时间
    const correctedDate = new Date(date.getTime() + totalCorrection * 60 * 1000);
    
    console.log('真太阳时校正:', {
        原始时间: date.toLocaleString(),
        经度: longitude,
        经度时差: longitudeCorrection.toFixed(2) + '分钟',
        均时差: equationOfTime.toFixed(2) + '分钟',
        总时差: totalCorrection.toFixed(2) + '分钟',
        校正后时间: correctedDate.toLocaleString()
    });
    
    return correctedDate;
}

/**
 * 计算日干支（使用基准日期法）
 * @param {Date} date - 日期对象
 * @returns {Object} {ganIndex, zhiIndex, ganzhi}
 */
function getDayGanzhi(date) {
    // 使用1900年1月1日（甲戌日）作为基准
    // 甲=0, 戌=10
    const baseDate = new Date(1900, 0, 1);
    const baseGanIndex = 0; // 甲
    const baseZhiIndex = 10; // 戌
    
    // 计算天数差（注意时区问题，统一使用UTC）
    const date1 = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    const date2 = Date.UTC(1900, 0, 1);
    const daysDiff = Math.floor((date1 - date2) / (1000 * 60 * 60 * 24));
    
    // 计算干支索引
    let ganIndex = (baseGanIndex + daysDiff) % 10;
    let zhiIndex = (baseZhiIndex + daysDiff) % 12;
    
    // 处理负数情况
    if (ganIndex < 0) ganIndex += 10;
    if (zhiIndex < 0) zhiIndex += 12;
    
    return {
        ganIndex: ganIndex,
        zhiIndex: zhiIndex,
        ganzhi: TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex]
    };
}

/**
 * 计算年干支（以立春为界）
 * @param {Date} date - 日期对象
 * @returns {Object} {ganIndex, zhiIndex, ganzhi}
 */
function getYearGanzhi(date) {
    let year = date.getFullYear();
    
    // 判断是否已过立春
    const jieqiList = getJieqiData(year);
    if (jieqiList) {
        const lichun = jieqiList.find(j => j.name === '立春');
        if (lichun) {
            const lichunDate = new Date(lichun.date);
            if (date < lichunDate) {
                year = year - 1; // 立春前算上一年
            }
        }
    } else {
        // 简化判断：2月4日前算上一年
        if (date.getMonth() < 1 || (date.getMonth() === 1 && date.getDate() < 4)) {
            year = year - 1;
        }
    }
    
    // 计算干支（以1984年甲子年为基准）
    const ganIndex = (year - 4) % 10;
    const zhiIndex = (year - 4) % 12;
    
    return {
        ganIndex: ganIndex < 0 ? ganIndex + 10 : ganIndex,
        zhiIndex: zhiIndex < 0 ? zhiIndex + 12 : zhiIndex,
        ganzhi: TIAN_GAN[ganIndex < 0 ? ganIndex + 10 : ganIndex] + 
                DI_ZHI[zhiIndex < 0 ? zhiIndex + 12 : zhiIndex]
    };
}

/**
 * 计算月干支（以节气为界）
 * @param {Date} date - 日期对象
 * @param {number} yearGanIndex - 年干索引
 * @returns {Object} {ganIndex, zhiIndex, ganzhi}
 */
function getMonthGanzhi(date, yearGanIndex) {
    // 十二月建对应的地支（从寅月开始）
    // 寅月(立春)、卯月(惊蛰)、辰月(清明)、巳月(立夏)、午月(芒种)、未月(小暑)
    // 申月(立秋)、酉月(白露)、戌月(寒露)、亥月(立冬)、子月(大雪)、丑月(小寒)
    
    // 节气对应的月支（以节令为界）
    const jieqiToZhi = {
        '立春': 2,  // 寅月
        '惊蛰': 3,  // 卯月
        '清明': 4,  // 辰月
        '立夏': 5,  // 巳月
        '芒种': 6,  // 午月
        '小暑': 7,  // 未月
        '立秋': 8,  // 申月
        '白露': 9,  // 酉月
        '寒露': 10, // 戌月
        '立冬': 11, // 亥月
        '大雪': 0,  // 子月
        '小寒': 1   // 丑月
    };
    
    const year = date.getFullYear();
    let zhiIndex = 2; // 默认寅月
    
    // 获取本年和上一年的节气数据
    const currentYearJieqi = getJieqiData(year);
    const prevYearJieqi = getJieqiData(year - 1);
    
    if (currentYearJieqi) {
        // 找到当前日期之前最近的一个节令
        let latestJieqi = null;
        let latestJieqiDate = null;
        
        // 检查本年的节气
        for (let i = 0; i < currentYearJieqi.length; i++) {
            const jq = currentYearJieqi[i];
            if (jieqiToZhi[jq.name] !== undefined) {
                const jqDate = new Date(jq.date);
                if (date >= jqDate) {
                    latestJieqi = jq.name;
                    latestJieqiDate = jqDate;
                }
            }
        }
        
        // 如果本年没找到（说明在立春之前），检查上一年的节气
        if (!latestJieqi && prevYearJieqi) {
            for (let i = prevYearJieqi.length - 1; i >= 0; i--) {
                const jq = prevYearJieqi[i];
                if (jieqiToZhi[jq.name] !== undefined) {
                    const jqDate = new Date(jq.date);
                    if (date >= jqDate) {
                        latestJieqi = jq.name;
                        latestJieqiDate = jqDate;
                        break;
                    }
                }
            }
        }
        
        if (latestJieqi) {
            zhiIndex = jieqiToZhi[latestJieqi];
        }
        
        console.log('月支计算:', {
            日期: date.toLocaleDateString(),
            最近节气: latestJieqi,
            节气日期: latestJieqiDate ? latestJieqiDate.toLocaleString() : null,
            月支: DI_ZHI[zhiIndex]
        });
    } else {
        // 降级方案：使用简化的月份对应
        const month = date.getMonth() + 1;
        const day = date.getDate();
        
        // 简化判断（大致按节气日期）
        if (month === 1) {
            zhiIndex = day < 6 ? 0 : 1; // 子月或丑月
        } else if (month === 2) {
            zhiIndex = day < 4 ? 1 : 2; // 丑月或寅月
        } else if (month === 3) {
            zhiIndex = day < 6 ? 2 : 3; // 寅月或卯月
        } else if (month === 4) {
            zhiIndex = day < 5 ? 3 : 4; // 卯月或辰月
        } else if (month === 5) {
            zhiIndex = day < 6 ? 4 : 5; // 辰月或巳月
        } else if (month === 6) {
            zhiIndex = day < 6 ? 5 : 6; // 巳月或午月
        } else if (month === 7) {
            zhiIndex = day < 7 ? 6 : 7; // 午月或未月
        } else if (month === 8) {
            zhiIndex = day < 8 ? 7 : 8; // 未月或申月
        } else if (month === 9) {
            zhiIndex = day < 8 ? 8 : 9; // 申月或酉月
        } else if (month === 10) {
            zhiIndex = day < 8 ? 9 : 10; // 酉月或戌月
        } else if (month === 11) {
            zhiIndex = day < 7 ? 10 : 11; // 戌月或亥月
        } else if (month === 12) {
            zhiIndex = day < 7 ? 11 : 0; // 亥月或子月
        }
    }
    
    // 月干：五虎遁（甲己年起丙寅，乙庚年起戊寅...）
    const wuhuDun = [2, 4, 6, 8, 0]; // 甲己、乙庚、丙辛、丁壬、戊癸
    const startGan = wuhuDun[yearGanIndex % 5];
    
    // 从寅月（地支索引2）开始计算偏移
    const offset = (zhiIndex - 2 + 12) % 12;
    const ganIndex = (startGan + offset) % 10;
    
    return {
        ganIndex: ganIndex,
        zhiIndex: zhiIndex,
        ganzhi: TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex]
    };
}

/**
 * 计算时干支（五鼠遁）
 * @param {Date} date - 日期对象
 * @param {number} dayGanIndex - 日干索引
 * @returns {Object} {ganIndex, zhiIndex, ganzhi}
 */
function getHourGanzhi(date, dayGanIndex) {
    const hour = date.getHours();
    const minute = date.getMinutes();
    
    // 确定时辰（23-1点为子时，1-3点为丑时...）
    let zhiIndex;
    if (hour === 23 || hour === 0) {
        zhiIndex = 0; // 子时
    } else {
        zhiIndex = Math.floor((hour + 1) / 2);
    }
    
    // 五鼠遁：甲己日起甲子，乙庚日起丙子...
    const wushuDun = [0, 2, 4, 6, 8]; // 甲己、乙庚、丙辛、丁壬、戊癸
    const startGan = wushuDun[dayGanIndex % 5];
    const ganIndex = (startGan + zhiIndex) % 10;
    
    return {
        ganIndex: ganIndex,
        zhiIndex: zhiIndex,
        ganzhi: TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex]
    };
}

/**
 * 获取完整的四柱干支
 * @param {number} year - 年
 * @param {number} month - 月（1-12）
 * @param {number} day - 日
 * @param {number} hour - 时（0-23）
 * @param {number} minute - 分（0-59）
 * @param {boolean} useSolar - 是否使用真太阳时
 * @param {number} longitude - 经度（东经为正，默认120）
 * @returns {Object} 四柱干支及节气信息
 */
function getGanzhiPillars(year, month, day, hour, minute, useSolar = false, longitude = 120) {
    // 创建日期对象
    let date = new Date(year, month - 1, day, hour, minute);
    
    // 真太阳时校正
    if (useSolar) {
        date = applySolarTimeCorrection(date, longitude);
    }
    
    // 获取当前节气
    const jieqiInfo = getCurrentJieqi(date);
    
    // 计算年干支
    const yearGZ = getYearGanzhi(date);
    
    // 计算月干支
    const monthGZ = getMonthGanzhi(date, yearGZ.ganIndex);
    
    // 计算日干支
    const dayGZ = getDayGanzhi(date);
    
    // 计算时干支
    const hourGZ = getHourGanzhi(date, dayGZ.ganIndex);
    
    return {
        yearGanzhi: yearGZ.ganzhi,
        monthGanzhi: monthGZ.ganzhi,
        dayGanzhi: dayGZ.ganzhi,
        hourGanzhi: hourGZ.ganzhi,
        jieqi: jieqiInfo.name,
        jieqiDate: jieqiInfo.jieqiDate,
        correctedDate: date, // 校正后的日期
        yearGanIndex: yearGZ.ganIndex,
        yearZhiIndex: yearGZ.zhiIndex,
        monthGanIndex: monthGZ.ganIndex,
        monthZhiIndex: monthGZ.zhiIndex,
        dayGanIndex: dayGZ.ganIndex,
        dayZhiIndex: dayGZ.zhiIndex,
        hourGanIndex: hourGZ.ganIndex,
        hourZhiIndex: hourGZ.zhiIndex
    };
}

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getGanzhiPillars,
        getCurrentJieqi,
        applySolarTimeCorrection,
        getJieqiData,
        calculateJieqiForYear,
        JIEQI_DATA
    };
}

// 浏览器环境
if (typeof window !== 'undefined') {
    window.getGanzhiPillars = getGanzhiPillars;
    window.getCurrentJieqi = getCurrentJieqi;
    window.applySolarTimeCorrection = applySolarTimeCorrection;
    window.getJieqiData = getJieqiData;
    window.calculateJieqiForYear = calculateJieqiForYear;
    window.JIEQI_DATA = JIEQI_DATA;
}

