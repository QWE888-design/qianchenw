// 奇门遁甲排盘 - 标准数据结构模块

/**
 * 构建标准的宫位数据结构
 * @param {number} gong - 宫位数字（1-9）
 * @param {object} dipan - 地盘数据
 * @param {object} tianpan - 天盘数据
 * @param {object} bamen - 八门数据
 * @param {object} jiuxing - 九星数据
 * @param {object} bashen - 八神数据
 * @param {object} options - 其他选项（空亡、马星等）
 * @returns {object} 标准宫位数据
 */
function buildPalaceData(gong, dipan, tianpan, bamen, jiuxing, bashen, options = {}) {
    // 宫位索引映射：1坎→0, 2坤→1, 3震→2, 4巽→3, 5中→4, 6乾→5, 7兑→6, 8艮→7, 9离→8
    const indexMap = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 7: 6, 8: 7, 9: 8 };
    const nameMap = { 1: '坎', 2: '坤', 3: '震', 4: '巽', 5: '中', 6: '乾', 7: '兑', 8: '艮', 9: '离' };
    const numberMap = { 1: '一', 2: '二', 3: '三', 4: '四', 5: '五', 6: '六', 7: '七', 8: '八', 9: '九' };
    
    const palaceData = {
        palaceIndex: indexMap[gong],
        gong: gong,
        name: nameMap[gong],
        number: numberMap[gong],
        fullName: `${nameMap[gong]}${numberMap[gong]}`,
        
        // 八神
        shen: bashen[gong] || '',
        
        // 九星
        xing: jiuxing[gong] || '',
        
        // 八门
        men: bamen[gong] || '',
        
        // 天盘干
        tianGan: tianpan[gong] || '',
        
        // 地盘干
        diGan: dipan[gong] || '',
        
        // 隐干（可选，暂不实现）
        yinGan: '',
        
        // 神煞列表
        extra: [],
        
        // 特殊标记
        marks: {
            isZhifu: false,      // 是否值符
            isZhishi: false,     // 是否值使
            isRiganGong: false,  // 是否日干宫
            isShiganGong: false, // 是否时干宫
            isKongwang: false,   // 是否空亡
            isMaXing: false,     // 是否马星
            isFuyin: false,      // 是否伏吟
            isFanyin: false,     // 是否反吟
            isRumu: false        // 是否入墓
        }
    };
    
    // 添加神煞标记
    if (options.kongwangGongs && options.kongwangGongs.includes(gong)) {
        palaceData.extra.push('空亡');
        palaceData.marks.isKongwang = true;
    }
    
    if (options.maxingGong === gong) {
        palaceData.extra.push('马星');
        palaceData.marks.isMaXing = true;
    }
    
    // 伏吟
    if (tianpan[gong] === dipan[gong]) {
        palaceData.extra.push('伏吟');
        palaceData.marks.isFuyin = true;
    }
    
    // 反吟
    const chongMap = { 1: 9, 9: 1, 2: 8, 8: 2, 3: 7, 7: 3, 4: 6, 6: 4, 5: 5 };
    const tianpanGong = Object.keys(dipan).find(g => dipan[g] === tianpan[gong]);
    if (tianpanGong && parseInt(tianpanGong) === chongMap[gong]) {
        palaceData.extra.push('反吟');
        palaceData.marks.isFanyin = true;
    }
    
    // 入墓
    const muMap = { '丁': 2, '乙': 8, '辛': 4, '癸': 4 };
    if (muMap[tianpan[gong]] === gong) {
        palaceData.extra.push('入墓');
        palaceData.marks.isRumu = true;
    }
    
    // 值符值使标记
    if (options.zhifu && jiuxing[gong] === options.zhifu) {
        palaceData.marks.isZhifu = true;
    }
    
    if (options.zhishi && bamen[gong] === options.zhishi) {
        palaceData.marks.isZhishi = true;
    }
    
    // 日干时干标记
    if (options.rigan && (tianpan[gong] === options.rigan || dipan[gong] === options.rigan)) {
        palaceData.marks.isRiganGong = true;
    }
    
    if (options.shigan && (tianpan[gong] === options.shigan || dipan[gong] === options.shigan)) {
        palaceData.marks.isShiganGong = true;
    }
    
    return palaceData;
}

/**
 * 构建完整的九宫数据
 * @param {object} dipan - 地盘数据
 * @param {object} tianpan - 天盘数据
 * @param {object} bamen - 八门数据
 * @param {object} jiuxing - 九星数据
 * @param {object} bashen - 八神数据
 * @param {object} options - 其他选项
 * @returns {array} 九宫数据数组（索引0-8对应坎一至离九）
 */
function buildAllPalaces(dipan, tianpan, bamen, jiuxing, bashen, options = {}) {
    const palaces = [];
    
    // 按照索引顺序：0坎一,1坤二,2震三,3巽四,4中五,5乾六,6兑七,7艮八,8离九
    const gongOrder = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    
    for (const gong of gongOrder) {
        const palaceData = buildPalaceData(gong, dipan, tianpan, bamen, jiuxing, bashen, options);
        palaces.push(palaceData);
    }
    
    return palaces;
}

/**
 * 渲染单个宫位到DOM
 * @param {object} palaceData - 宫位数据
 * @param {HTMLElement} container - 容器元素
 */
function renderPalace(palaceData, container) {
    container.innerHTML = '';
    
    // 清除之前的类
    container.className = 'palace';
    container.setAttribute('data-palace', palaceData.gong);
    
    // 添加特殊类
    if (palaceData.marks.isRiganGong) container.classList.add('highlight-rigan');
    if (palaceData.marks.isShiganGong) container.classList.add('highlight-shigan');
    if (palaceData.marks.isKongwang) container.classList.add('kongwang-palace');
    if (palaceData.gong === 5) container.classList.add('center');
    
    // 宫位名称
    const nameDiv = document.createElement('div');
    nameDiv.className = 'name';
    nameDiv.textContent = palaceData.fullName;
    container.appendChild(nameDiv);
    
    // 神煞标记（右上角）
    if (palaceData.extra.length > 0) {
        const extraDiv = document.createElement('div');
        extraDiv.className = 'extra-marks';
        extraDiv.textContent = palaceData.extra.join(' ');
        container.appendChild(extraDiv);
    }
    
    // 八神
    const shenDiv = document.createElement('div');
    shenDiv.className = 'shen';
    shenDiv.textContent = palaceData.shen;
    container.appendChild(shenDiv);
    
    // 九星
    const xingDiv = document.createElement('div');
    xingDiv.className = 'xing';
    if (palaceData.marks.isZhifu) xingDiv.classList.add('zhiFu');
    xingDiv.textContent = palaceData.xing;
    container.appendChild(xingDiv);
    
    // 八门
    const menDiv = document.createElement('div');
    menDiv.className = 'men';
    if (palaceData.marks.isZhishi) menDiv.classList.add('zhiShi');
    menDiv.textContent = palaceData.men;
    container.appendChild(menDiv);
    
    // 天盘干 + 地盘干
    const ganDiv = document.createElement('div');
    ganDiv.className = 'gan';
    
    const tianGanSpan = document.createElement('span');
    tianGanSpan.className = 'tian-gan';
    tianGanSpan.textContent = palaceData.tianGan;
    
    const diGanSpan = document.createElement('span');
    diGanSpan.className = 'di-gan';
    diGanSpan.textContent = palaceData.diGan;
    
    ganDiv.appendChild(tianGanSpan);
    ganDiv.appendChild(diGanSpan);
    container.appendChild(ganDiv);
    
    // 值符值使标记
    if (palaceData.marks.isZhifu || palaceData.marks.isZhishi) {
        const markDiv = document.createElement('div');
        markDiv.className = 'zhifu-zhishi-mark';
        markDiv.textContent = (palaceData.marks.isZhifu ? '符' : '') + (palaceData.marks.isZhishi ? '使' : '');
        container.appendChild(markDiv);
    }
}

/**
 * 渲染整个九宫格
 * @param {array} palaces - 九宫数据数组
 * @param {string} containerId - 容器ID
 */
function renderJiugong(palaces, containerId = 'jiugong') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    // 九宫格布局顺序：巽四、离九、坤二、震三、中五、兑七、艮八、坎一、乾六
    const layoutOrder = [3, 8, 1, 2, 4, 6, 7, 0, 5]; // 对应palaces数组的索引
    
    for (const index of layoutOrder) {
        const palaceDiv = document.createElement('div');
        palaceDiv.className = 'palace';
        renderPalace(palaces[index], palaceDiv);
        container.appendChild(palaceDiv);
    }
}

// 导出函数（如果使用模块化）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        buildPalaceData,
        buildAllPalaces,
        renderPalace,
        renderJiugong
    };
}

