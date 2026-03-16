// 三栏布局交互脚本

document.addEventListener('DOMContentLoaded', function() {
    // 标签切换功能
    const tabBtns = document.querySelectorAll('.tab-btn');
    const paipanContainers = document.querySelectorAll('.paipan-container');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // 切换标签激活状态
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 切换排盘容器显示
            paipanContainers.forEach(container => {
                container.classList.remove('active');
                container.style.display = 'none';
            });
            
            const targetContainer = document.querySelector(`.${targetTab}-paipan`);
            if (targetContainer) {
                targetContainer.classList.add('active');
                targetContainer.style.display = 'block';
            }
            
            // 切换相关的侧边栏内容
            toggleSidebarContent(targetTab);
        });
    });
    
    // 切换侧边栏内容显示
    function toggleSidebarContent(tab) {
        // 隐藏所有特定标签的内容
        document.querySelectorAll('.qimen-only').forEach(el => {
            el.style.display = tab === 'qimen' ? '' : 'none';
        });
        
        document.querySelectorAll('.bazi-only').forEach(el => {
            el.style.display = tab === 'bazi' ? '' : 'none';
        });
        
        document.querySelectorAll('.liuren-only').forEach(el => {
            el.style.display = tab === 'liuren' ? '' : 'none';
        });
    }
    
    // 真太阳时复选框
    const useSolarTimeCheckbox = document.getElementById('useSolarTime');
    const longitudeGroup = document.getElementById('longitudeGroup');
    
    if (useSolarTimeCheckbox && longitudeGroup) {
        useSolarTimeCheckbox.addEventListener('change', function() {
            longitudeGroup.style.display = this.checked ? 'block' : 'none';
        });
    }
    
    // 初始化日期选择器
    initializeDateSelectors();
    
    // 当前时间按钮
    const nowBtn = document.getElementById('nowBtn');
    if (nowBtn) {
        nowBtn.addEventListener('click', function() {
            setCurrentDateTime();
        });
    }
    
    // 开始排盘按钮
    const calculateBtn = document.getElementById('calculateBtn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', function() {
            const activeTab = document.querySelector('.tab-btn.active').getAttribute('data-tab');
            
            if (activeTab === 'qimen') {
                startQimenCalculation();
            } else if (activeTab === 'bazi') {
                startBaziCalculation();
            } else if (activeTab === 'liuren') {
                alert('大六壬排盘功能开发中...');
            }
        });
    }
    
    // 打印功能
    const printBtn = document.getElementById('printBtn');
    if (printBtn) {
        printBtn.addEventListener('click', function() {
            window.print();
        });
    }

    // 保存图片功能
    const saveBtn = document.getElementById('saveBtn');
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            alert('保存图片功能开发中...');
        });
    }

    // 分享链接功能
    const shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
        shareBtn.addEventListener('click', function() {
            const url = window.location.href;
            
            if (navigator.clipboard) {
                navigator.clipboard.writeText(url).then(() => {
                    alert('链接已复制到剪贴板！');
                });
            } else {
                alert('当前链接：' + url);
            }
        });
    }
    
    // AI分析按钮
    const aiAnalyzeBtn = document.getElementById('aiAnalyzeBtn');
    if (aiAnalyzeBtn) {
        aiAnalyzeBtn.addEventListener('click', function() {
            analyzeBaziWithAI();
        });
    }
    
    // 初始化显示
    toggleSidebarContent('qimen');
});

// 初始化日期选择器
function initializeDateSelectors() {
    const monthSelect = document.getElementById('month');
    const daySelect = document.getElementById('day');
    const hourSelect = document.getElementById('hour');
    
    // 填充月份
    if (monthSelect) {
        for (let i = 1; i <= 12; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = i + '月';
            monthSelect.appendChild(option);
        }
    }
    
    // 填充日期
    if (daySelect) {
        for (let i = 1; i <= 31; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = i + '日';
            daySelect.appendChild(option);
        }
    }
    
    // 填充时辰
    if (hourSelect) {
        const hours = [
            '子时(23-01)', '丑时(01-03)', '寅时(03-05)', '卯时(05-07)',
            '辰时(07-09)', '巳时(09-11)', '午时(11-13)', '未时(13-15)',
            '申时(15-17)', '酉时(17-19)', '戌时(19-21)', '亥时(21-23)'
        ];
        
        hours.forEach((hour, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = hour;
            hourSelect.appendChild(option);
        });
    }
}

// 设置当前日期时间
function setCurrentDateTime() {
    const now = new Date();
    
    document.getElementById('year').value = now.getFullYear();
    document.getElementById('month').value = now.getMonth() + 1;
    document.getElementById('day').value = now.getDate();
    
    // 计算当前时辰
    const hour = now.getHours();
    let shiIndex = 0;
    
    if (hour >= 23 || hour < 1) shiIndex = 0;
    else if (hour >= 1 && hour < 3) shiIndex = 1;
    else if (hour >= 3 && hour < 5) shiIndex = 2;
    else if (hour >= 5 && hour < 7) shiIndex = 3;
    else if (hour >= 7 && hour < 9) shiIndex = 4;
    else if (hour >= 9 && hour < 11) shiIndex = 5;
    else if (hour >= 11 && hour < 13) shiIndex = 6;
    else if (hour >= 13 && hour < 15) shiIndex = 7;
    else if (hour >= 15 && hour < 17) shiIndex = 8;
    else if (hour >= 17 && hour < 19) shiIndex = 9;
    else if (hour >= 19 && hour < 21) shiIndex = 10;
    else if (hour >= 21 && hour < 23) shiIndex = 11;
    
    document.getElementById('hour').value = shiIndex;
}

// 开始奇门排盘计算
function startQimenCalculation() {
    // 调用 qimen_pro_script.js 中的 calculate 函数
    if (typeof calculate === 'function') {
        calculate();
    } else {
        alert('奇门排盘功能未加载');
    }
}

// 开始八字排盘计算
function startBaziCalculation() {
    const loading = document.getElementById('loading');
    if (loading) {
        loading.classList.add('active');
    }
    
    setTimeout(() => {
        calculateBazi();
        
        if (loading) {
            loading.classList.remove('active');
        }
    }, 500);
}

// 八字排盘计算（调用奇门系统的精确算法）
function calculateBazi() {
    const year = parseInt(document.getElementById('year').value);
    const month = parseInt(document.getElementById('month').value);
    const day = parseInt(document.getElementById('day').value);
    const hourIndex = parseInt(document.getElementById('hour').value);
    
    if (!year || !month || !day || hourIndex === null || hourIndex === undefined) {
        alert('请输入完整的日期信息');
        return;
    }
    
    // 使用 qimen_datetime.js 中的精确干支计算函数
    let ganzhi;
    if (typeof window.getGanzhiPillars === 'function') {
        // 使用精确的干支计算
        const hour = hourIndex * 2; // 时辰索引转换为小时
        const minute = 0;
        
        // 检查是否使用真太阳时
        const useSolarTime = document.getElementById('useSolarTime').checked;
        const longitude = useSolarTime ? parseFloat(document.getElementById('longitude').value) || 120 : 120;
        
        ganzhi = window.getGanzhiPillars(year, month, day, hour, minute, useSolarTime, longitude);
        
        console.log('八字排盘 - 使用精确算法:', ganzhi);
    } else if (typeof getGanzhi === 'function') {
        // 降级方案：使用 qimen_pro_script.js 中的 getGanzhi 函数
        const date = new Date(year, month - 1, day);
        ganzhi = getGanzhi(date, hourIndex);
        
        console.log('八字排盘 - 使用降级算法:', ganzhi);
    } else {
        alert('干支计算函数未加载，请刷新页面重试');
        return;
    }
    
    // 提取四柱干支
    const nianGan = ganzhi.yearGanzhi ? ganzhi.yearGanzhi.charAt(0) : ganzhi.year.charAt(0);
    const nianZhi = ganzhi.yearGanzhi ? ganzhi.yearGanzhi.charAt(1) : ganzhi.year.charAt(1);
    const yueGan = ganzhi.monthGanzhi ? ganzhi.monthGanzhi.charAt(0) : ganzhi.month.charAt(0);
    const yueZhi = ganzhi.monthGanzhi ? ganzhi.monthGanzhi.charAt(1) : ganzhi.month.charAt(1);
    const riGan = ganzhi.dayGanzhi ? ganzhi.dayGanzhi.charAt(0) : ganzhi.day.charAt(0);
    const riZhi = ganzhi.dayGanzhi ? ganzhi.dayGanzhi.charAt(1) : ganzhi.day.charAt(1);
    const shiGan = ganzhi.hourGanzhi ? ganzhi.hourGanzhi.charAt(0) : ganzhi.shi.charAt(0);
    const shiZhi = ganzhi.hourGanzhi ? ganzhi.hourGanzhi.charAt(1) : ganzhi.shi.charAt(1);
    
    // 更新四柱显示
    document.getElementById('nianGan').textContent = nianGan;
    document.getElementById('nianZhi').textContent = nianZhi;
    document.getElementById('yueGan').textContent = yueGan;
    document.getElementById('yueZhi').textContent = yueZhi;
    document.getElementById('riGan').textContent = riGan;
    document.getElementById('riZhi').textContent = riZhi;
    document.getElementById('shiGan').textContent = shiGan;
    document.getElementById('shiZhi').textContent = shiZhi;
    
    // 计算纳音
    const nianNayin = getNayin(nianGan + nianZhi);
    const yueNayin = getNayin(yueGan + yueZhi);
    const riNayin = getNayin(riGan + riZhi);
    const shiNayin = getNayin(shiGan + shiZhi);
    
    document.getElementById('nianNayin').textContent = nianNayin;
    document.getElementById('yueNayin').textContent = yueNayin;
    document.getElementById('riNayin').textContent = riNayin;
    document.getElementById('shiNayin').textContent = shiNayin;
    
    // 计算十神
    const nianShishen = getShishen(riGan, nianGan);
    const yueShishen = getShishen(riGan, yueGan);
    const shiShishen = getShishen(riGan, shiGan);
    
    document.getElementById('nianShishen').textContent = nianShishen;
    document.getElementById('yueShishen').textContent = yueShishen;
    document.getElementById('shiShishen').textContent = shiShishen;
    
    // 计算藏干
    const nianCanggan = getCanggan(nianZhi);
    const yueCanggan = getCanggan(yueZhi);
    const riCanggan = getCanggan(riZhi);
    const shiCanggan = getCanggan(shiZhi);
    
    document.getElementById('nianCanggan').textContent = nianCanggan;
    document.getElementById('yueCanggan').textContent = yueCanggan;
    document.getElementById('riCanggan').textContent = riCanggan;
    document.getElementById('shiCanggan').textContent = shiCanggan;
    
    // 更新基本信息
    const SHICHEN = ['子时', '丑时', '寅时', '卯时', '辰时', '巳时', '午时', '未时', '申时', '酉时', '戌时', '亥时'];
    document.getElementById('yangliDate').textContent = `${year}年${month}月${day}日 ${SHICHEN[hourIndex]}`;
    
    const ganzhiText = ganzhi.yearGanzhi ? 
        `${ganzhi.yearGanzhi}年 ${ganzhi.monthGanzhi}月 ${ganzhi.dayGanzhi}日 ${ganzhi.hourGanzhi}时` :
        `${ganzhi.year}年 ${ganzhi.month}月 ${ganzhi.day}日 ${ganzhi.shi}时`;
    document.getElementById('ganzhi').textContent = ganzhiText;
    
    // 计算五行分析
    updateWuxingAnalysis(nianGan, nianZhi, yueGan, yueZhi, riGan, riZhi, shiGan, shiZhi);
    
    // 计算大运（如果需要）
    const gender = document.querySelector('input[name="gender"]:checked').value;
    calculateDayun(nianGan, riGan, riZhi, yueGan, yueZhi, year, month, day, gender);
    
    // 保存八字数据供AI分析使用
    const wuxingCount = { '金': 0, '木': 0, '水': 0, '火': 0, '土': 0 };
    const ganWuxing = {
        '甲': '木', '乙': '木', '丙': '火', '丁': '火',
        '戊': '土', '己': '土', '庚': '金', '辛': '金',
        '壬': '水', '癸': '水'
    };
    const zhiWuxing = {
        '子': '水', '亥': '水', '寅': '木', '卯': '木',
        '巳': '火', '午': '火', '申': '金', '酉': '金',
        '辰': '土', '戌': '土', '丑': '土', '未': '土'
    };
    [nianGan, yueGan, riGan, shiGan].forEach(gan => {
        const wx = ganWuxing[gan];
        if (wx) wuxingCount[wx]++;
    });
    [nianZhi, yueZhi, riZhi, shiZhi].forEach(zhi => {
        const wx = zhiWuxing[zhi];
        if (wx) wuxingCount[wx]++;
    });
    
    saveBaziData(nianGan, nianZhi, yueGan, yueZhi, riGan, riZhi, shiGan, shiZhi,
                 nianShishen, yueShishen, shiShishen, wuxingCount, gender);
}

// 纳音五行对照表
function getNayin(ganzhi) {
    const nayinTable = {
        '甲子': '海中金', '乙丑': '海中金',
        '丙寅': '炉中火', '丁卯': '炉中火',
        '戊辰': '大林木', '己巳': '大林木',
        '庚午': '路旁土', '辛未': '路旁土',
        '壬申': '剑锋金', '癸酉': '剑锋金',
        '甲戌': '山头火', '乙亥': '山头火',
        '丙子': '涧下水', '丁丑': '涧下水',
        '戊寅': '城头土', '己卯': '城头土',
        '庚辰': '白蜡金', '辛巳': '白蜡金',
        '壬午': '杨柳木', '癸未': '杨柳木',
        '甲申': '泉中水', '乙酉': '泉中水',
        '丙戌': '屋上土', '丁亥': '屋上土',
        '戊子': '霹雳火', '己丑': '霹雳火',
        '庚寅': '松柏木', '辛卯': '松柏木',
        '壬辰': '长流水', '癸巳': '长流水',
        '甲午': '砂中金', '乙未': '砂中金',
        '丙申': '山下火', '丁酉': '山下火',
        '戊戌': '平地木', '己亥': '平地木',
        '庚子': '壁上土', '辛丑': '壁上土',
        '壬寅': '金箔金', '癸卯': '金箔金',
        '甲辰': '覆灯火', '乙巳': '覆灯火',
        '丙午': '天河水', '丁未': '天河水',
        '戊申': '大驿土', '己酉': '大驿土',
        '庚戌': '钗钏金', '辛亥': '钗钏金',
        '壬子': '桑柘木', '癸丑': '桑柘木',
        '甲寅': '大溪水', '乙卯': '大溪水',
        '丙辰': '沙中土', '丁巳': '沙中土',
        '戊午': '天上火', '己未': '天上火',
        '庚申': '石榴木', '辛酉': '石榴木',
        '壬戌': '大海水', '癸亥': '大海水'
    };
    return nayinTable[ganzhi] || '未知';
}

// 十神计算
// 逻辑：正（异性）vs 偏（同性），但比劫例外
function getShishen(riGan, targetGan) {
    const tianGan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
    const riIdx = tianGan.indexOf(riGan);
    const targetIdx = tianGan.indexOf(targetGan);
    
    if (riIdx === -1 || targetIdx === -1) return '-';
    
    // 阴阳属性：0=阳干（甲丙戊庚壬），1=阴干（乙丁己辛癸）
    const riYinYang = riIdx % 2;
    const targetYinYang = targetIdx % 2;
    
    // 判断阴阳关系
    const isSameYinYang = (riYinYang === targetYinYang); // true=同性, false=异性
    
    // 五行关系（通过天干序号差值判断）
    const diff = (targetIdx - riIdx + 10) % 10;
    
    // 根据五行关系和阴阳关系推导十神
    // 注意：一般规则是异性为正，同性为偏；但比劫相反
    
    if (diff === 0) {
        // 同我者：同一天干
        return '比肩';
    }
    else if (diff === 1) {
        // 同我者：相邻天干（同五行）
        // 比劫特殊：同性=比肩，异性=劫财
        return isSameYinYang ? '比肩' : '劫财';
    }
    else if (diff === 2 || diff === 3) {
        // 我生者：食伤
        // 同性=食神，异性=伤官
        return isSameYinYang ? '食神' : '伤官';
    }
    else if (diff === 4 || diff === 5) {
        // 我克者：财星
        // 同性=偏财，异性=正财
        return isSameYinYang ? '偏财' : '正财';
    }
    else if (diff === 6 || diff === 7) {
        // 克我者：官杀
        // 同性=七杀（偏官），异性=正官
        return isSameYinYang ? '七杀' : '正官';
    }
    else if (diff === 8 || diff === 9) {
        // 生我者：印星
        // 同性=枭神（偏印），异性=正印
        return isSameYinYang ? '枭神' : '正印';
    }
    
    return '-';
}

// 地支藏干
function getCanggan(zhi) {
    const cangganTable = {
        '子': '癸',
        '丑': '己癸辛',
        '寅': '甲丙戊',
        '卯': '乙',
        '辰': '戊乙癸',
        '巳': '丙戊庚',
        '午': '丁己',
        '未': '己丁乙',
        '申': '庚壬戊',
        '酉': '辛',
        '戌': '戊辛丁',
        '亥': '壬甲'
    };
    return cangganTable[zhi] || '-';
}

// 计算起运岁数（三天折一岁）
function calculateQiyunAge(birthYear, birthMonth, birthDay, isShun) {
    // 获取出生日期的节气信息
    const birthDate = new Date(birthYear, birthMonth - 1, birthDay);
    
    // 尝试使用精确的节气数据
    if (typeof window.getJieqiData === 'function') {
        const jieqiList = window.getJieqiData(birthYear);
        
        if (jieqiList && jieqiList.length > 0) {
            let targetJieqi = null;
            let minDiff = Infinity;
            
            // 节令（用于起运计算的节气）
            const jieList = ['立春', '惊蛰', '清明', '立夏', '芒种', '小暑', 
                            '立秋', '白露', '寒露', '立冬', '大雪', '小寒'];
            
            if (isShun) {
                // 顺行：找出生后的下一个节
                for (let jq of jieqiList) {
                    if (jieList.includes(jq.name)) {
                        const jqDate = new Date(jq.date);
                        const diff = jqDate - birthDate;
                        if (diff > 0 && diff < minDiff) {
                            minDiff = diff;
                            targetJieqi = jqDate;
                        }
                    }
                }
                
                // 如果本年没找到，查找下一年的第一个节
                if (!targetJieqi) {
                    const nextYearJieqi = window.getJieqiData(birthYear + 1);
                    if (nextYearJieqi) {
                        for (let jq of nextYearJieqi) {
                            if (jieList.includes(jq.name)) {
                                targetJieqi = new Date(jq.date);
                                minDiff = targetJieqi - birthDate;
                                break;
                            }
                        }
                    }
                }
            } else {
                // 逆行：找出生前的上一个节
                for (let jq of jieqiList) {
                    if (jieList.includes(jq.name)) {
                        const jqDate = new Date(jq.date);
                        const diff = birthDate - jqDate;
                        if (diff > 0 && diff < minDiff) {
                            minDiff = diff;
                            targetJieqi = jqDate;
                        }
                    }
                }
                
                // 如果本年没找到，查找上一年的最后一个节
                if (!targetJieqi) {
                    const prevYearJieqi = window.getJieqiData(birthYear - 1);
                    if (prevYearJieqi) {
                        for (let i = prevYearJieqi.length - 1; i >= 0; i--) {
                            const jq = prevYearJieqi[i];
                            if (jieList.includes(jq.name)) {
                                targetJieqi = new Date(jq.date);
                                minDiff = birthDate - targetJieqi;
                                break;
                            }
                        }
                    }
                }
            }
            
            if (targetJieqi) {
                // 计算天数差
                const daysDiff = Math.abs(minDiff) / (1000 * 60 * 60 * 24);
                
                // 三天折一岁
                const years = Math.floor(daysDiff / 3);
                const remainDays = daysDiff % 3;
                const months = Math.floor(remainDays * 4); // 1天=4个月
                
                console.log('起运计算:', {
                    出生日期: birthDate.toLocaleDateString(),
                    目标节气: targetJieqi.toLocaleString(),
                    天数差: daysDiff.toFixed(2),
                    起运: `${years}岁${months}个月`,
                    顺逆: isShun ? '顺行' : '逆行'
                });
                
                return years > 0 ? years : 1; // 至少1岁起运
            }
        }
    }
    
    // 降级方案：简化计算
    // 假设平均15天到下一个节气
    const avgDaysToJie = 15;
    const years = Math.floor(avgDaysToJie / 3);
    return years > 0 ? years : 1;
}

// 大运计算
function calculateDayun(nianGan, riGan, riZhi, yueGan, yueZhi, birthYear, birthMonth, birthDay, gender) {
    const dayunList = document.getElementById('dayunList');
    if (!dayunList) return;
    
    dayunList.innerHTML = '';
    
    const tianGan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
    const diZhi = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
    
    let ganIdx = tianGan.indexOf(yueGan);
    let zhiIdx = diZhi.indexOf(yueZhi);
    
    // 使用年干判断阴阳（不是日干！）
    // 阳年干：甲丙戊庚壬（索引0,2,4,6,8）
    // 阴年干：乙丁己辛癸（索引1,3,5,7,9）
    const nianGanIdx = tianGan.indexOf(nianGan);
    const isYangNian = nianGanIdx % 2 === 0;
    const isMale = gender === 'male';
    
    // 阳男阴女顺排，阴男阳女逆排
    const isShun = (isYangNian && isMale) || (!isYangNian && !isMale);
    
    const step = isShun ? 1 : -1;
    
    // 计算起运岁数
    const qiyunAge = calculateQiyunAge(birthYear, birthMonth, birthDay, isShun);
    
    console.log('大运计算:', {
        年干: nianGan,
        年干阴阳: isYangNian ? '阳' : '阴',
        性别: isMale ? '男' : '女',
        大运方向: isShun ? '顺行' : '逆行',
        起运岁数: qiyunAge
    });
    
    // 获取当前年份，判断当前大运
    const currentYear = new Date().getFullYear();
    const currentAge = currentYear - birthYear;
    
    for (let i = 0; i < 8; i++) {
        ganIdx = (ganIdx + step + 10) % 10;
        zhiIdx = (zhiIdx + step + 12) % 12;
        
        const startAge = qiyunAge + i * 10;
        const endAge = startAge + 9;
        const startYear = birthYear + startAge;
        
        // 判断是否为当前大运
        const isActive = currentAge >= startAge && currentAge <= endAge;
        
        // 计算大运天干的十神
        const dayunGan = tianGan[ganIdx];
        const dayunZhi = diZhi[zhiIdx];
        const dayunShishen = getShishen(riGan, dayunGan);
        
        const dayunItem = document.createElement('div');
        dayunItem.className = 'dayun-item' + (isActive ? ' active' : '');
        dayunItem.innerHTML = `
            <div class="dayun-seal">運</div>
            <div class="dayun-age-top">${startAge}</div>
            <div class="dayun-content">
                <div class="dayun-ganzhi">
                    <span class="dayun-gan">${dayunGan}</span>
                    <span class="dayun-zhi">${dayunZhi}</span>
                </div>
            </div>
            <div class="dayun-shishen">${dayunShishen}</div>
            <div class="dayun-year-range">${startAge}-${endAge}岁</div>
        `;
        
        // 添加点击事件展开流年
        dayunItem.addEventListener('click', function() {
            toggleLiunian(this, dayunGan, dayunZhi, startYear, riGan, birthYear);
        });
        
        dayunList.appendChild(dayunItem);
    }
    
    // 添加性别和方向指示器
    const genderIcon = document.createElement('div');
    genderIcon.className = 'gender-indicator gender-' + gender;
    genderIcon.innerHTML = isMale ? 
        '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="4"/><path d="M12 13c-3.5 0-6 2-6 4v2h12v-2c0-2-2.5-4-6-4z"/></svg>' :
        '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M12 12c-3 0-5.5 2-5.5 4.5V19h11v-2.5c0-2.5-2.5-4.5-5.5-4.5z"/></svg>';
    
    const directionIndicator = document.createElement('div');
    directionIndicator.className = 'dayun-direction';
    directionIndicator.innerHTML = `
        <span>${isShun ? '顺排' : '逆排'}</span>
        <div class="direction-icon">
            ${isShun ? 
                '<svg viewBox="0 0 24 24"><path d="M12 4l-8 8h6v8h4v-8h6z"/></svg>' :
                '<svg viewBox="0 0 24 24"><path d="M12 20l8-8h-6V4h-4v8H4z"/></svg>'
            }
        </div>
    `;
    
    const dayunSection = dayunList.parentElement;
    if (dayunSection) {
        // 移除旧的指示器
        const oldGender = dayunSection.querySelector('.gender-indicator');
        const oldDirection = dayunSection.querySelector('.dayun-direction');
        if (oldGender) oldGender.remove();
        if (oldDirection) oldDirection.remove();
        
        // 添加新的指示器
        dayunSection.appendChild(genderIcon);
        dayunSection.appendChild(directionIndicator);
    }
    
    // 添加滚动指示器
    addScrollIndicators(dayunList);
}

// 切换流年展开/收起
function toggleLiunian(dayunElement, dayunGan, dayunZhi, startYear, riGan, birthYear) {
    const dayunSection = dayunElement.closest('.dayun-section');
    if (!dayunSection) return;
    
    // 检查是否已经展开
    let liunianPanel = dayunSection.querySelector('.liunian-panel');
    
    if (liunianPanel && dayunElement.classList.contains('expanded')) {
        // 已展开，收起
        liunianPanel.style.maxHeight = '0';
        setTimeout(() => {
            liunianPanel.remove();
        }, 300);
        dayunElement.classList.remove('expanded');
    } else {
        // 关闭其他已展开的流年
        const allPanels = dayunSection.querySelectorAll('.liunian-panel');
        allPanels.forEach(panel => {
            panel.style.maxHeight = '0';
            setTimeout(() => panel.remove(), 300);
        });
        dayunSection.querySelectorAll('.dayun-item.expanded').forEach(item => {
            item.classList.remove('expanded');
        });
        
        // 展开当前流年
        dayunElement.classList.add('expanded');
        liunianPanel = createLiunianPanel(dayunGan, dayunZhi, startYear, riGan, birthYear);
        
        // 插入到 dayun-scroll 容器之后
        const dayunScroll = dayunSection.querySelector('.dayun-scroll');
        if (dayunScroll && dayunScroll.nextSibling) {
            dayunSection.insertBefore(liunianPanel, dayunScroll.nextSibling);
        } else if (dayunScroll) {
            dayunSection.appendChild(liunianPanel);
        }
        
        // 强制浏览器重绘，然后展开
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                liunianPanel.style.maxHeight = liunianPanel.scrollHeight + 'px';
            });
        });
    }
}

// 创建流年面板
function createLiunianPanel(dayunGan, dayunZhi, startYear, riGan, birthYear) {
    const tianGan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
    const diZhi = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
    
    const panel = document.createElement('div');
    panel.className = 'liunian-panel';
    
    let liunianHTML = '<div class="liunian-title">流年详情</div><div class="liunian-grid">';
    
    // 生成10年的流年
    for (let i = 0; i < 10; i++) {
        const year = startYear + i;
        const age = year - birthYear;
        
        // 使用正确的年份干支计算方法（以立春为界）
        // 简化计算：直接用年份计算，不考虑立春（因为这里只是显示流年概况）
        const ganIdx = (year - 4) % 10;
        const zhiIdx = (year - 4) % 12;
        const liunianGan = tianGan[ganIdx < 0 ? ganIdx + 10 : ganIdx];
        const liunianZhi = diZhi[zhiIdx < 0 ? zhiIdx + 12 : zhiIdx];
        
        // 计算流年天干的十神
        const liunianShishen = getShishen(riGan, liunianGan);
        
        // 判断是否为当前年份
        const currentYear = new Date().getFullYear();
        const isCurrent = year === currentYear;
        
        liunianHTML += `
            <div class="liunian-item${isCurrent ? ' current' : ''}">
                <div class="liunian-year">${year}年</div>
                <div class="liunian-ganzhi">${liunianGan}${liunianZhi}</div>
                <div class="liunian-age">${age}岁</div>
                <div class="liunian-shishen">${liunianShishen}</div>
            </div>
        `;
    }
    
    liunianHTML += '</div>';
    panel.innerHTML = liunianHTML;
    
    console.log('创建流年面板 - 起始年份:', startYear, '出生年份:', birthYear);
    console.log('流年HTML:', liunianHTML);
    
    return panel;
}

// 添加滚动指示器
function addScrollIndicators(scrollContainer) {
    const parent = scrollContainer.parentElement;
    if (!parent) return;
    
    // 移除旧的指示器
    const oldLeft = parent.querySelector('.scroll-indicator-left');
    const oldRight = parent.querySelector('.scroll-indicator-right');
    if (oldLeft) oldLeft.remove();
    if (oldRight) oldRight.remove();
    
    // 创建左侧指示器
    const leftIndicator = document.createElement('div');
    leftIndicator.className = 'scroll-indicator scroll-indicator-left';
    leftIndicator.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>';
    leftIndicator.addEventListener('click', () => {
        scrollContainer.scrollBy({ left: -200, behavior: 'smooth' });
    });
    
    // 创建右侧指示器
    const rightIndicator = document.createElement('div');
    rightIndicator.className = 'scroll-indicator scroll-indicator-right';
    rightIndicator.innerHTML = '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
    rightIndicator.addEventListener('click', () => {
        scrollContainer.scrollBy({ left: 200, behavior: 'smooth' });
    });
    
    parent.appendChild(leftIndicator);
    parent.appendChild(rightIndicator);
    
    // 更新指示器可见性
    function updateIndicators() {
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;
        leftIndicator.style.opacity = scrollLeft > 0 ? '1' : '0';
        rightIndicator.style.opacity = scrollLeft < scrollWidth - clientWidth - 5 ? '1' : '0';
    }
    
    scrollContainer.addEventListener('scroll', updateIndicators);
    updateIndicators();
}

// 更新五行分析
function updateWuxingAnalysis(nianGan, nianZhi, yueGan, yueZhi, riGan, riZhi, shiGan, shiZhi) {
    // 天干五行
    const ganWuxing = {
        '甲': '木', '乙': '木',
        '丙': '火', '丁': '火',
        '戊': '土', '己': '土',
        '庚': '金', '辛': '金',
        '壬': '水', '癸': '水'
    };
    
    // 地支五行
    const zhiWuxing = {
        '子': '水', '亥': '水',
        '寅': '木', '卯': '木',
        '巳': '火', '午': '火',
        '申': '金', '酉': '金',
        '辰': '土', '戌': '土', '丑': '土', '未': '土'
    };
    
    // 统计五行数量
    const wuxingCount = { '金': 0, '木': 0, '水': 0, '火': 0, '土': 0 };
    
    // 统计天干
    [nianGan, yueGan, riGan, shiGan].forEach(gan => {
        const wx = ganWuxing[gan];
        if (wx) wuxingCount[wx]++;
    });
    
    // 统计地支
    [nianZhi, yueZhi, riZhi, shiZhi].forEach(zhi => {
        const wx = zhiWuxing[zhi];
        if (wx) wuxingCount[wx]++;
    });
    
    // 更新显示
    const jinCount = document.getElementById('jinCount');
    const muCount = document.getElementById('muCount');
    const shuiCount = document.getElementById('shuiCount');
    const huoCount = document.getElementById('huoCount');
    const tuCount = document.getElementById('tuCount');
    
    if (jinCount) jinCount.textContent = wuxingCount['金'];
    if (muCount) muCount.textContent = wuxingCount['木'];
    if (shuiCount) shuiCount.textContent = wuxingCount['水'];
    if (huoCount) huoCount.textContent = wuxingCount['火'];
    if (tuCount) tuCount.textContent = wuxingCount['土'];
}

// ========================================
// AI分析功能
// ========================================

// API配置
const AI_CONFIG = {
    provider: 'deepseek',
    deepseek: {
        endpoint: 'https://api.deepseek.com/v1/chat/completions',
        apiKey: 'YOUR_DEEPSEEK_KEY',
        model: 'deepseek-chat'
    },
    useSimulation: true // 设置为false启用真实API
};

// 存储当前八字数据
let currentBaziData = null;

// AI分析八字
async function analyzeBaziWithAI() {
    const resultDiv = document.getElementById('aiAnalysisResult');
    const textDiv = resultDiv.querySelector('.ai-analysis-text');
    const btn = document.getElementById('aiAnalyzeBtn');
    
    // 检查是否已排盘
    if (!currentBaziData) {
        alert('请先进行八字排盘！');
        return;
    }
    
    // 显示加载状态
    resultDiv.style.display = 'block';
    textDiv.innerHTML = '<div class="ai-analysis-loading">AI正在分析中...</div>';
    btn.disabled = true;
    
    try {
        const analysis = await getAIBaziAnalysis(currentBaziData);
        textDiv.innerHTML = formatAnalysisText(analysis);
    } catch (error) {
        textDiv.innerHTML = `<div class="ai-analysis-error">分析失败：${error.message}</div>`;
    } finally {
        btn.disabled = false;
    }
}

// 获取AI八字分析
async function getAIBaziAnalysis(baziData) {
    if (AI_CONFIG.useSimulation) {
        return await simulateBaziAnalysis(baziData);
    } else {
        return await callAIAPI(baziData);
    }
}

// 模拟AI分析（使用本地知识库）
async function simulateBaziAnalysis(data) {
    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const { nianGan, nianZhi, yueGan, yueZhi, riGan, riZhi, shiGan, shiZhi, 
            nianShishen, yueShishen, shiShishen, wuxing, gender } = data;
    
    // 使用知识库
    const knowledge = window.BAZI_KNOWLEDGE || {};
    const cases = window.BAZI_CASES || {};
    
    let analysis = `【八字命盘智能分析】\n\n`;
    analysis += `四柱：${nianGan}${nianZhi}年 ${yueGan}${yueZhi}月 ${riGan}${riZhi}日 ${shiGan}${shiZhi}时\n`;
    analysis += `日主：${riGan}（${getWuxingByGan(riGan)}）\n`;
    analysis += `性别：${gender === 'male' ? '男' : '女'}\n\n`;
    
    // ===== 五行分析 =====
    analysis += `【五行分析】\n`;
    analysis += `金${wuxing.金}  木${wuxing.木}  水${wuxing.水}  火${wuxing.火}  土${wuxing.土}\n\n`;
    
    const maxWuxing = Object.keys(wuxing).reduce((a, b) => wuxing[a] > wuxing[b] ? a : b);
    const minWuxing = Object.keys(wuxing).reduce((a, b) => wuxing[a] < wuxing[b] ? a : b);
    
    if (wuxing[maxWuxing] >= 4) {
        analysis += `五行${maxWuxing}过旺（${wuxing[maxWuxing]}个），`;
        if (knowledge.wuxingRelation) {
            const shengWuxing = knowledge.wuxingRelation.sheng[maxWuxing];
            analysis += `需要${shengWuxing}来泄耗。`;
        }
        analysis += `\n`;
    }
    
    if (wuxing[minWuxing] === 0) {
        analysis += `命局缺${minWuxing}，`;
        if (cases.wuxingCorrespondence && cases.wuxingCorrespondence[minWuxing]) {
            const corr = cases.wuxingCorrespondence[minWuxing];
            analysis += `建议多接触${minWuxing}属性的事物，如${corr.items}。\n`;
            analysis += `可以穿${corr.color}的衣服，从事${corr.industries}等相关行业。\n`;
        }
    } else if (wuxing[minWuxing] === 1) {
        analysis += `${minWuxing}较弱，需要适当补充。\n`;
    }
    
    // 五行平衡判断
    const wuxingValues = Object.values(wuxing);
    const isBalanced = Math.max(...wuxingValues) - Math.min(...wuxingValues) <= 2;
    if (isBalanced) {
        analysis += `整体五行较为平衡，命局稳定，发展顺利。\n`;
    }
    analysis += `\n`;
    
    // ===== 日主特质分析 =====
    analysis += `【日主特质】\n`;
    if (knowledge.tianGan && knowledge.tianGan[riGan]) {
        const riGanInfo = knowledge.tianGan[riGan];
        analysis += `${riGan}${riGanInfo.wuxing}日主（${riGanInfo.yinyang}），${riGanInfo.traits}。\n\n`;
        analysis += `性格特点：${riGanInfo.personality}\n\n`;
        analysis += `适合行业：${riGanInfo.career}\n\n`;
        analysis += `健康提示：${riGanInfo.health}\n\n`;
    }
    
    // ===== 十神格局分析 =====
    analysis += `【十神格局】\n`;
    analysis += `年柱${nianShishen}，月柱${yueShishen}，时柱${shiShishen}。\n\n`;
    
    // 统计十神
    const shishenCount = {};
    [nianShishen, yueShishen, shiShishen].forEach(ss => {
        shishenCount[ss] = (shishenCount[ss] || 0) + 1;
    });
    
    // 分析主要十神
    Object.keys(shishenCount).forEach(ss => {
        if (shishenCount[ss] >= 2 && knowledge.shishen && knowledge.shishen[ss]) {
            const ssInfo = knowledge.shishen[ss];
            analysis += `${ss}较多：${ssInfo.meaning}\n`;
            analysis += `优势：${ssInfo.positive}\n`;
            analysis += `注意：${ssInfo.negative}\n`;
            analysis += `事业建议：${ssInfo.career}\n\n`;
        }
    });
    
    // 单个十神分析
    if (shishenCount[Object.keys(shishenCount)[0]] === 1) {
        [nianShishen, yueShishen, shiShishen].forEach((ss, index) => {
            if (knowledge.shishen && knowledge.shishen[ss]) {
                const ssInfo = knowledge.shishen[ss];
                const position = ['年柱', '月柱', '时柱'][index];
                analysis += `${position}${ss}：${ssInfo.meaning}。${ssInfo.positive}\n`;
            }
        });
        analysis += `\n`;
    }
    
    // ===== 事业财运分析 =====
    analysis += `【事业财运】\n`;
    
    // 根据五行旺衰判断
    const riGanWuxing = getWuxingByGan(riGan);
    if (wuxing[riGanWuxing] >= 3) {
        analysis += `日主较旺，适合自主创业，独立经营。\n`;
    } else if (wuxing[riGanWuxing] <= 1) {
        analysis += `日主较弱，适合团队合作，借助外力发展。\n`;
    }
    
    // 财星分析
    const caiWuxing = knowledge.wuxingRelation ? 
        Object.keys(knowledge.wuxingRelation.ke).find(k => knowledge.wuxingRelation.ke[k] === riGanWuxing) : null;
    if (caiWuxing) {
        const caiCount = wuxing[caiWuxing] || 0;
        if (caiCount >= 2) {
            analysis += `财星较旺，财运机会多，`;
            if (wuxing[riGanWuxing] >= 2) {
                analysis += `且日主有力，能够把握财富，财运亨通。\n`;
            } else {
                analysis += `但日主稍弱，需要帮扶才能守住财富。\n`;
            }
        } else if (caiCount === 0) {
            analysis += `命局财星较弱，需要靠自己努力积累财富。\n`;
        }
    }
    
    // 根据十神判断事业方向
    if (shishenCount['食神'] || shishenCount['伤官']) {
        analysis += `命局有食伤，适合靠才华和技能赚钱，如文化创意、技术研发等。\n`;
    }
    if (shishenCount['正官'] || shishenCount['七杀']) {
        analysis += `命局有官杀，适合管理岗位或公职，事业运较好。\n`;
    }
    if (shishenCount['正财'] || shishenCount['偏财']) {
        analysis += `命局财星明显，财运机会多，适合经商投资。\n`;
    }
    analysis += `\n`;
    
    // ===== 婚姻感情分析 =====
    analysis += `【婚姻感情】\n`;
    if (gender === 'male') {
        // 男命看财星
        const caiCount = wuxing[caiWuxing] || 0;
        if (caiCount >= 2) {
            analysis += `财星较旺，异性缘好，感情机会多。`;
            if (caiCount >= 3) {
                analysis += `但需注意专一，避免感情纠葛。\n`;
            } else {
                analysis += `婚姻运较好。\n`;
            }
        } else if (caiCount === 0) {
            analysis += `财星较弱，姻缘来得较晚，需主动争取。\n`;
        } else {
            analysis += `财星适中，婚姻运平稳。\n`;
        }
    } else {
        // 女命看官星
        const guanWuxing = knowledge.wuxingRelation ? 
            knowledge.wuxingRelation.ke[riGanWuxing] : null;
        const guanCount = guanWuxing ? (wuxing[guanWuxing] || 0) : 0;
        if (guanCount >= 2) {
            analysis += `官星较旺，异性缘好，感情机会多。`;
            if (guanCount >= 3) {
                analysis += `但需注意选择，避免感情波折。\n`;
            } else {
                analysis += `婚姻运较好。\n`;
            }
        } else if (guanCount === 0) {
            analysis += `官星较弱，姻缘需要耐心等待，或主动创造机会。\n`;
        } else {
            analysis += `官星适中，婚姻运平稳。\n`;
        }
    }
    
    // 根据十神判断
    if (shishenCount['伤官'] >= 2) {
        analysis += `伤官较多，个性较强，婚姻需要注意沟通和包容。\n`;
    }
    if (shishenCount['比肩'] || shishenCount['劫财']) {
        analysis += `比劫较多，竞争意识强，需注意婚姻中的合作与妥协。\n`;
    }
    analysis += `\n`;
    
    // ===== 健康提示 =====
    analysis += `【健康提示】\n`;
    
    // 根据五行旺衰判断
    Object.keys(wuxing).forEach(wx => {
        if (wuxing[wx] >= 4 && cases.wuxingCorrespondence && cases.wuxingCorrespondence[wx]) {
            const corr = cases.wuxingCorrespondence[wx];
            analysis += `${wx}过旺，注意${corr.organs}的保养。\n`;
        } else if (wuxing[wx] === 0 && cases.wuxingCorrespondence && cases.wuxingCorrespondence[wx]) {
            const corr = cases.wuxingCorrespondence[wx];
            analysis += `缺${wx}，${corr.organs}相对较弱，需要注意保养。\n`;
        }
    });
    
    analysis += `\n日常保健建议：保持良好作息，适当运动，饮食均衡，心态平和。\n\n`;
    
    // ===== 人生建议 =====
    analysis += `【人生建议】\n`;
    analysis += `1. 发挥优势：根据命局特点，发挥${maxWuxing}的优势，从事相关行业。\n`;
    analysis += `2. 补足短板：适当补充${minWuxing}，平衡五行，提升运势。\n`;
    analysis += `3. 把握时机：在喜用神大运流年，积极进取，把握机会。\n`;
    analysis += `4. 谨慎行事：在忌神大运流年，稳健为主，避免冒险。\n`;
    analysis += `5. 修身养性：保持积极心态，多行善事，积累福报。\n\n`;
    
    // ===== 温馨提示 =====
    analysis += `【温馨提示】\n`;
    analysis += `八字命理是中国传统文化的智慧结晶，可以作为人生参考，但不应完全依赖。\n`;
    analysis += `命运掌握在自己手中，三分天注定，七分靠打拼。\n`;
    analysis += `保持积极心态，努力奋斗，善待他人，方能创造美好未来！\n\n`;
    
    analysis += `━━━━━━━━━━━━━━━━━━━━\n`;
    analysis += `本分析基于传统八字命理理论，结合AI智能算法生成。\n`;
    analysis += `分析时间：${new Date().toLocaleString('zh-CN')}\n`;
    
    return analysis;
}

// 调用真实AI API
async function callAIAPI(baziData) {
    const config = AI_CONFIG[AI_CONFIG.provider];
    
    if (!config || !config.apiKey || config.apiKey.includes('YOUR_')) {
        throw new Error('请先配置AI API密钥！');
    }
    
    const prompt = `你是一位专业的八字命理分析师。请根据以下八字信息进行详细分析：

四柱：${baziData.nianGan}${baziData.nianZhi}年 ${baziData.yueGan}${baziData.yueZhi}月 ${baziData.riGan}${baziData.riZhi}日 ${baziData.shiGan}${baziData.shiZhi}时
日主：${baziData.riGan}
性别：${baziData.gender === 'male' ? '男' : '女'}
五行：金${baziData.wuxing.金} 木${baziData.wuxing.木} 水${baziData.wuxing.水} 火${baziData.wuxing.火} 土${baziData.wuxing.土}
十神：年柱${baziData.nianShishen}，月柱${baziData.yueShishen}，时柱${baziData.shiShishen}

请从以下几个方面进行分析：
1. 五行平衡与喜忌
2. 日主特质与性格
3. 十神格局与命运走向
4. 事业财运建议
5. 健康注意事项

请用专业但易懂的语言，给出详细的分析和建议。`;

    try {
        const response = await fetch(config.endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${config.apiKey}`
            },
            body: JSON.stringify({
                model: config.model,
                messages: [
                    {
                        role: 'system',
                        content: '你是一位精通中国传统命理学的专业分析师，擅长八字命理分析。你的分析要专业、准确、易懂，并给出实用的建议。'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.7,
                max_tokens: 2000
            })
        });
        
        if (!response.ok) {
            throw new Error(`API请求失败 (${response.status})`);
        }
        
        const data = await response.json();
        return data.choices[0].message.content;
        
    } catch (error) {
        console.error('AI API调用错误:', error);
        throw error;
    }
}

// 格式化分析文本
function formatAnalysisText(text) {
    // 将换行符转换为HTML
    let formatted = text.replace(/\n/g, '<br>');
    
    // 高亮标题
    formatted = formatted.replace(/【([^】]+)】/g, '<strong>【$1】</strong>');
    
    // 高亮数字
    formatted = formatted.replace(/(\d+)/g, '<span style="color: #c8553d;">$1</span>');
    
    return `<div style="white-space: pre-wrap;">${formatted}</div>`;
}

// 获取天干对应的五行
function getWuxingByGan(gan) {
    const ganWuxing = {
        '甲': '木', '乙': '木',
        '丙': '火', '丁': '火',
        '戊': '土', '己': '土',
        '庚': '金', '辛': '金',
        '壬': '水', '癸': '水'
    };
    return ganWuxing[gan] || '';
}

// 在八字排盘完成后保存数据
function saveBaziData(nianGan, nianZhi, yueGan, yueZhi, riGan, riZhi, shiGan, shiZhi, 
                      nianShishen, yueShishen, shiShishen, wuxingCount, gender) {
    currentBaziData = {
        nianGan, nianZhi, yueGan, yueZhi, riGan, riZhi, shiGan, shiZhi,
        nianShishen, yueShishen, shiShishen,
        wuxing: wuxingCount,
        gender: gender
    };
    console.log('八字数据已保存:', currentBaziData);
}

