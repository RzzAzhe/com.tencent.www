$(function () {
    // 【页头部分】
    (function () {
        let v = $(window).scrollTop();
        if (v != 0) {
            $('.wrap-head').stop().css({
                top: -72
            })
        }
    })()
    $('.logo a').addClass('logo_show');
    $('.head-nav .nav-item>.title').addClass('title_hover');
    $('.head-con .lang').addClass('lang_show');
    $('.head-con .lang>a').addClass('a_show');

    // 移入移出导航
    $('.head-nav').hover(function () {
            $('.nav-hook').show();
            $('.head-show').stop().animate({
                opacity: 1,
                height: 374
            }, 300)
        },
        function () {
            let v = $(window).scrollTop();
            $('.nav-hook').hide();
            $('.head-show').stop().animate({
                opacity: 0,
                height: 0
            }, 160)
        })

    // 导航列表移入移出
    $('.head-nav .nav-item').hover(function () {
        $(this).find('.nav-list').hide().show().addClass('list_hover');
        $(this).siblings('.nav-item').find('.nav-list').hide().removeClass('list_hover');
    }, function () {
        $('.head-nav .nav-item .nav-list').hide().removeClass('list_hover');
    })

    // 【语言切换功能】
    var currentLang = localStorage.getItem('siteLanguage') || 'zh-cn';
    var savedScrollPosition = 0;
    var showReturnButton = false;
    var originalTextNodes = [];

    // 保存所有文本节点
    function saveAllTextNodes() {
        originalTextNodes = [];
        $('body *:not(script):not(style):not(noscript)').contents().filter(function() {
            return this.nodeType === 3 && this.nodeValue.trim() !== '';
        }).each(function(index) {
            originalTextNodes.push({
                node: this,
                originalValue: this.nodeValue,
                parent: this.parentNode
            });
        });
    }

    // 简繁单个字符转换映射
    var charZhTwMap = {
        '简': '簡', '繁': '繁', '简': '簡', '介': '介', '绍': '紹', '公': '公', '司': '司',
        '愿': '願', '景': '景', '及': '及', '使': '使', '命': '命', '发': '發', '展': '展',
        '历': '歷', '程': '程', '业': '業', '务': '務', '架': '架', '构': '構', '管': '管',
        '理': '理', '团': '團', '队': '隊', '企': '企', '文': '文', '化': '化', '办': '辦',
        '地': '地', '点': '點', '面': '面', '向': '向', '用': '用', '户': '戶', '创': '創',
        '新': '新', '科': '科', '技': '技', '员': '員', '工': '工', '人': '人', '才': '才',
        '腾': '騰', '讯': '訊', '学': '學', '院': '院', '环': '環', '境': '境', '活': '活',
        '动': '動', '责': '責', '任': '任', '全': '全', '球': '球', '战': '戰', '疫': '疫',
        '践': '踐', '行': '行', '承': '承', '诺': '諾', '支': '支', '持': '持', '善': '善',
        '举': '舉', '鼓': '鼓', '励': '勵', '社': '社', '会': '會', '报': '報', '告': '告',
        '资': '資', '者': '者', '财': '財', '务': '務', '闻': '聞', '公': '公', '告': '告',
        '财': '財', '务': '務', '报': '報', '告': '告', '业': '業', '绩': '績', '电': '電',
        '话': '話', '会': '會', '路': '路', '演': '演', '具': '具', '包': '包', '证': '證',
        '券': '券', '债': '債', '信': '信', '息': '息', '管': '管', '治': '治', '媒': '媒',
        '体': '體', '动': '動', '态': '態', '视': '視', '角': '角', '资': '資', '料': '料',
        '库': '庫', '关': '關', '注': '注', '我': '我', '们': '們', '加': '加', '入': '入',
        '招': '招', '聘': '聘', '校': '校', '园': '園', '国': '國', '际': '際', '联': '聯',
        '系': '系', '客': '客', '户': '戶', '服': '服', '务': '務', '合': '合', '作': '作',
        '洽': '洽', '谈': '談', '采': '采', '购': '購', '媒': '媒', '体': '體', '及': '及',
        '投': '投', '资': '資', '者': '者', '法': '法', '律': '律', '信': '信', '息': '息',
        '协': '協', '议': '議', '隐': '隱', '私': '私', '政': '政', '策': '策', '知': '知',
        '识': '識', '产': '產', '权': '權', '声': '聲', '明': '明', '阳': '陽', '光': '光',
        '准': '準', '则': '則', '网': '網', '站': '站', '地': '地', '图': '圖', '号': '號',
        '为': '為', '本': '本', '向': '向', '善': '善', '返': '返', '回': '回', '顶': '頂',
        '部': '部', '现': '現', '在': '在', '年': '年', '月': '月', '连': '連', '接': '接',
        '你': '你', '我': '我', '企': '企', '业': '業', '科': '科', '技': '技', '公': '公',
        '益': '益', '共': '共', '生': '生', '未': '未', '来': '來', '滑': '滑', '动': '動',
        '腾': '騰', '讯': '訊', '是': '是', '一': '一', '家': '家', '以': '以', '互': '互',
        '联': '聯', '网': '網', '为': '為', '基': '基', '础': '礎', '的': '的', '平': '平',
        '台': '台', '公': '公', '司': '司', '通': '通', '过': '過', '技': '技', '术': '術',
        '丰': '豐', '富': '富', '互': '互', '联': '聯', '网': '網', '用': '用', '户': '戶',
        '的': '的', '生': '生', '活': '活', '助': '助', '力': '力', '企': '企', '业': '業',
        '数': '數', '字': '字', '化': '化', '升': '升', '级': '級', '我': '我', '们': '們',
        '的': '的', '使': '使', '命': '命', '是': '是', '用': '用', '户': '戶', '为': '為',
        '本': '本', '科': '科', '技': '技', '向': '向', '善': '善', '让': '讓', '生': '生',
        '活': '活', '更': '更', '便': '便', '捷': '捷', '更': '更', '多': '多', '彩': '彩',
        '数': '數', '字': '字', '化': '化', '助': '助', '手': '手', '助': '助', '力': '力',
        '产': '產', '业': '業', '升': '升', '级': '級', '搜': '搜', '索': '索', '面': '面',
        '向': '向', '未': '未', '来': '來', '的': '的', '创': '創', '新': '新', '科': '科',
        '技': '技', '通': '通', '信': '信', '与': '與', '社': '社', '交': '交', '连': '連',
        '接': '接', '人': '人', '与': '與', '人': '人', '提': '提', '供': '供', '功': '功',
        '能': '能', '丰': '豐', '富': '富', '的': '的', '即': '即', '时': '時', '通': '通',
        '信': '信', '和': '和', '社': '社', '交': '交', '平': '平', '台': '台', '让': '讓',
        '沟': '溝', '通': '通', '更': '更', '便': '便', '捷': '捷', '数': '數', '字': '字',
        '内': '內', '容': '容', '基': '基', '于': '於', '优': '優', '质': '質', '内': '內',
        '容': '容', '以': '以', '技': '技', '术': '術', '为': '為', '驱': '驅', '动': '動',
        '引': '引', '擎': '擎', '探': '探', '索': '索', '社': '社', '交': '交', '和': '和',
        '内': '內', '容': '容', '融': '融', '合': '合', '的': '的', '下': '下', '一': '一',
        '代': '代', '形': '形', '态': '態', '金': '金', '融': '融', '科': '科', '技': '技',
        '服': '服', '务': '務', '连': '連', '接': '接', '用': '用', '户': '戶', '商': '商',
        '户': '戶', '和': '和', '金': '金', '融': '融', '机': '機', '构': '構', '提': '提',
        '供': '供', '安': '安', '全': '全', '专': '專', '业': '業', '便': '便', '捷': '捷',
        '的': '的', '金': '金', '融': '融', '产': '產', '品': '品', '与': '與', '服': '服',
        '务': '務', '工': '工', '具': '具', '提': '提', '供': '供', '多': '多', '种': '種',
        '工': '工', '具': '具', '性': '性', '软': '軟', '件': '件', '帮': '幫', '助': '助',
        '用': '用', '户': '戶', '快': '快', '速': '速', '直': '直', '接': '接', '解': '解',
        '决': '決', '各': '各', '项': '項', '具': '具', '体': '體', '需': '需', '求': '求',
        '广': '廣', '告': '告', '营': '營', '销': '銷', '大': '大', '数': '數', '据': '據',
        '营': '營', '销': '銷', '平': '平', '台': '台', '汇': '匯', '聚': '聚', '騰': '騰',
        '讯': '訊', '全': '全', '量': '量', '应': '應', '用': '用', '场': '場', '景': '景',
        '提': '提', '供': '供', '一': '一', '体': '體', '化': '化', '数': '數', '字': '字',
        '化': '化', '营': '營', '销': '銷', '方': '方', '案': '案', '云': '雲', '提': '提',
        '供': '供', '领': '領', '先': '先', '的': '的', '云': '雲', '产': '產', '品': '品',
        '与': '與', '云': '雲', '服': '服', '务': '務', '辅': '輔', '助': '助', '企': '企',
        '业': '業', '走': '走', '向': '向', '数': '數', '字': '字', '化': '化', '和': '和',
        '全': '全', '球': '球', '化': '化', '智': '智', '慧': '慧', '产': '產', '业': '業',
        '通': '通', '过': '過', '云': '雲', '安': '安', '全': '全', '人': '人', '工': '工',
        '智': '智', '能': '能', '大': '大', '数': '數', '据': '據', '分': '分', '析': '析',
        '支': '支', '付': '付', '小': '小', '程': '程', '序': '序', '互': '互', '联': '聯',
        '网': '網', '前': '前', '沿': '沿', '技': '技', '术': '術', '和': '和', '产': '產',
        '品': '品', '打': '打', '造': '造', '智': '智', '慧': '慧', '产': '產', '业': '業',
        '方': '方', '案': '案', '助': '助', '力': '力', '产': '產', '业': '業', '数': '數',
        '字': '字', '化': '化', '升': '升', '级': '級', '人': '人', '工': '工', '智': '智',
        '能': '能', '运': '運', '用': '用', '多': '多', '种': '種', '技': '技', '术': '術',
        '资': '資', '产': '產', '提': '提', '升': '升', '人': '人', '工': '工', '智': '智',
        '能': '能', '实': '實', '力': '力', '惠': '惠', '及': '及', '人': '人', '类': '類',
        '和': '和', '世': '世', '界': '界', '物': '物', '联': '聯', '网': '網', '通': '通',
        '过': '過', '云': '雲', '物': '物', '联': '聯', '网': '網', '致': '致', '力': '力',
        '提': '提', '供': '供', '全': '全', '栈': '棧', '产': '產', '品': '品', '和': '和',
        '解': '解', '决': '決', '方': '方', '案': '案', '多': '多', '媒': '媒', '体': '體',
        '实': '實', '验': '驗', '室': '室', '专': '專', '注': '注', '音': '音', '视': '視',
        '频': '頻', '通': '通', '信': '信', '技': '技', '术': '術', '的': '的', '前': '前',
        '瞻': '瞻', '性': '性', '研': '研', '究': '究', '探': '探', '索': '索', '携': '攜',
        '手': '手', '合': '合', '作': '作', '伙': '夥', '伴': '伴', '探': '探', '索': '索',
        '未': '未', '来': '來', '和': '和', '相': '相', '关': '關', '技': '技', '术': '術',
        '帮': '幫', '助': '助', '解': '解', '决': '決', '全': '全', '球': '球', '在': '在',
        '食': '食', '物': '物', '能': '能', '源': '源', '和': '和', '水': '水', '源': '源',
        '方': '方', '面': '面', '的': '的', '挑': '挑', '战': '戰', '责': '責', '任': '任',
        '与': '與', '信': '信', '任': '任', '聚': '聚', '合': '合', '微': '微', '小': '小',
        '善': '善', '行': '行', '以': '以', '科': '科', '技': '技', '让': '讓', '世': '世',
        '界': '界', '更': '更', '美': '美', '好': '好', '全': '全', '球': '球', '战': '戰',
        '疫': '疫', '一': '一', '起': '起', '行': '行', '动': '動', '在': '在', '新': '新',
        '冠': '冠', '肺': '肺', '炎': '炎', '疫': '疫', '情': '情', '之': '之', '战': '戰',
        '中': '中', '騰': '騰', '讯': '訊', '秉': '秉', '持': '持', '科': '科', '技': '技',
        '向': '向', '善': '善', '以': '以', '互': '互', '联': '聯', '网': '網', '科': '科',
        '技': '技', '的': '的', '力': '力', '量': '量', '通': '通', '过': '過', '我': '我',
        '们': '們', '的': '的', '技': '技', '术': '術', '和': '和', '产': '產', '品': '品',
        '为': '為', '全': '全', '球': '球', '战': '戰', '疫': '疫', '提': '提', '供': '供',
        '支': '支', '持': '持', '公': '公', '益': '益', '每': '每', '年': '年', '一': '一',
        '度': '度', '于': '於', '举': '舉', '行': '行', '全': '全', '民': '民', '活': '活',
        '动': '動', '透': '透', '过': '過', '网': '網', '上': '上', '平': '平', '台': '台',
        '将': '將', '大': '大', '众': '眾', '在': '在', '活': '活', '动': '動', '期': '期',
        '间': '間', '网': '網', '上': '上', '作': '作', '出': '出', '的': '的', '捐': '捐',
        '款': '款', '进': '進', '行': '行', '匹': '匹', '配': '配', '长': '長', '城': '城',
        '保': '保', '护': '護', '项': '項', '目': '目', '基': '基', '金': '金', '会': '會',
        '与': '與', '中': '中', '国': '國', '文': '文', '物': '物', '保': '保', '护': '護',
        '基': '基', '金': '金', '会': '會', '共': '共', '同': '同', '合': '合', '作': '作',
        '吸': '吸', '引': '引', '公': '公', '众': '眾', '关': '關', '注': '注', '和': '和',
        '参': '參', '与': '與', '长': '長', '城': '城', '保': '保', '护': '護', '的': '的',
        '文': '文', '化': '化', '遗': '遺', '产': '產', '类': '類', '项': '項', '目': '目',
        '为': '為', '村': '村', '根': '根', '据': '據', '乡': '鄉', '村': '村', '使': '使',
        '用': '用', '场': '場', '景': '景', '定': '定', '制': '制', '微': '微', '信': '信',
        '公': '公', '众': '眾', '号': '號', '形': '形', '成': '成', '由': '由', '乡': '鄉',
        '镇': '鎮', '区': '區', '县': '縣', '州': '州', '市': '市', '组': '組', '成': '成',
        '公': '公', '众': '眾', '号': '號', '集': '集', '群': '群', '服': '服', '务': '務',
        '村': '村', '民': '民', '打': '打', '造': '造', '手': '手', '机': '機', '上': '上',
        '服': '服', '务': '務', '中': '中', '心': '心', '才': '才', '与': '與', '发': '發',
        '展': '展', '激': '激', '发': '發', '活': '活', '力': '力', '助': '助', '力': '力',
        '成': '成', '长': '長', '价': '價', '值': '值', '观': '觀', '正': '正', '直': '直',
        '坚': '堅', '守': '守', '底': '底', '线': '線', '以': '以', '德': '德', '为': '為',
        '先': '先', '坦': '坦', '诚': '誠', '公': '公', '正': '正', '不': '不', '唯': '唯',
        '上': '上', '进': '進', '取': '取', '无': '無', '功': '功', '便': '便', '是': '是',
        '过': '過', '勇': '勇', '于': '於', '突': '突', '破': '破', '有': '有', '担': '擔',
        '当': '當', '协': '協', '作': '作', '开': '開', '放': '放', '协': '協', '同': '同',
        '持': '持', '续': '續', '进': '進', '化': '化', '创': '創', '造': '造', '超': '超',
        '越': '越', '创': '創', '新': '新', '探': '探', '索': '索', '未': '未', '来': '來',
        '下': '下', '列': '列', '城': '城', '市': '市', '深': '深', '圳': '圳', '总': '總',
        '部': '部', '邮': '郵', '编': '編', '总': '總', '机': '機', '电': '電', '话': '話',
        '终': '終', '身': '身', '荣': '榮', '誉': '譽', '顾': '顧', '问': '問', '荣': '榮',
        '誉': '譽', '院': '院', '长': '長', '发': '發', '起': '起', '人': '人', '兼': '兼',
        '理': '理', '事': '事', '长': '長', '主': '主', '要': '要', '创': '創', '办': '辦',
        '人': '人', '首': '首', '席': '席', '信': '信', '息': '息', '官': '官', '运': '運',
        '营': '營', '官': '官', '互': '互', '动': '動', '娱': '娛', '乐': '樂', '事': '事',
        '业': '業', '群': '群', '总': '總', '裁': '裁', '平': '平', '台': '台', '与': '與',
        '内': '內', '容': '容', '事': '事', '业': '業', '群': '群', '集': '集', '团': '團',
        '高': '高', '级': '級', '执': '執', '行': '行', '副': '副', '总': '總', '裁': '裁',
        '微': '微', '信': '信', '事': '事', '业': '業', '群': '群', '战': '戰', '略': '略',
        '官': '官', '云': '雲', '与': '與', '智': '智', '慧': '慧', '产': '產', '业': '業',
        '群': '群', '音': '音', '乐': '樂', '娱': '娛', '乐': '樂', '集': '集', '团': '團',
        '董': '董', '事': '事', '长': '長', '技': '技', '术': '術', '工': '工', '程': '程',
        '事': '事', '业': '業', '群': '群', '市': '市', '场': '場', '与': '與', '全': '全',
        '球': '球', '品': '品', '牌': '牌', '主': '主', '席': '席', '首': '首', '席': '席',
        '探': '探', '索': '索', '官': '官', '高': '高', '级': '級', '副': '副', '总': '總',
        '裁': '裁', '财': '財', '务': '務', '官': '官', '高': '高', '级': '級', '管': '管',
        '理': '理', '顾': '顧', '问': '問', '新': '新', '业': '業', '务': '務', '孵': '孵',
        '化': '化', '和': '和', '新': '新', '业': '業', '态': '態', '探': '探', '索': '索',
        '平': '平', '台': '台', '推': '推', '动': '動', '包': '包', '括': '括', '基': '基',
        '础': '礎', '支': '支', '付': '付', '金': '金', '融': '融', '应': '應', '用': '用',
        '在': '在', '内': '內', '金': '金', '融': '融', '科': '科', '技': '技', '业': '業',
        '务': '務', '广': '廣', '告': '告', '营': '營', '销': '銷', '服': '服', '务': '務',
        '和': '和', '国': '國', '际': '際', '业': '業', '务': '務', '等': '等', '领': '領',
        '域': '域', '发': '發', '展': '展', '和': '和', '创': '創', '新': '新', '同': '同',
        '时': '時', '作': '作', '为': '為', '专': '專', '业': '業', '支': '支', '持': '持',
        '平': '平', '台': '台', '为': '為', '公': '公', '司': '司', '及': '及', '各': '各',
        '事': '事', '业': '業', '群': '群', '提': '提', '供': '供', '战': '戰', '略': '略',
        '规': '規', '划': '劃', '投': '投', '资': '資', '并': '併', '购': '購', '投': '投',
        '资': '資', '者': '者', '关': '關', '系': '係', '及': '及', '国': '國', '际': '際',
        '传': '傳', '讯': '訊', '市': '市', '场': '場', '公': '公', '关': '關', '等': '等',
        '专': '專', '业': '業', '支': '支', '持': '持', '推': '推', '进': '進', '云': '雲',
        '与': '與', '产': '產', '业': '業', '互': '互', '联': '聯', '网': '網', '战': '戰',
        '略': '略', '依': '依', '托': '托', '云': '雲', '安': '安', '全': '全', '人': '人',
        '工': '工', '智': '智', '能': '能', '等': '等', '技': '技', '术': '術', '创': '創',
        '新': '新', '打': '打', '造': '造', '智': '智', '慧': '慧', '产': '產', '业': '業',
        '升': '升', '级': '級', '方': '方', '案': '案', '探': '探', '索': '索', '用': '用',
        '户': '戶', '与': '與', '产': '產', '业': '業', '的': '的', '创': '創', '新': '新',
        '互': '互', '动': '動', '打': '打', '通': '通', '产': '產', '业': '業', '上': '上',
        '下': '下', '游': '游', '不': '不', '同': '同', '企': '企', '业': '業', '联': '聯',
        '动': '動', '线': '線', '上': '上', '线': '線', '下': '下', '的': '的', '场': '場',
        '景': '景', '与': '與', '资': '資', '源': '源', '助': '助', '力': '力', '零': '零',
        '售': '售', '医': '醫', '疗': '療', '教': '教', '育': '育', '交': '交', '通': '通',
        '等': '等', '产': '產', '业': '業', '数': '數', '字': '字', '化': '化', '升': '升',
        '级': '級', '同': '同', '时': '時', '协': '協', '助': '助', '企': '企', '业': '業',
        '更': '更', '智': '智', '能': '能', '地': '地', '服': '服', '务': '務', '用': '用',
        '户': '戶', '构': '構', '建': '建', '连': '連', '接': '接', '用': '用', '户': '戶',
        '与': '與', '商': '商', '业': '業', '的': '的', '智': '智', '慧': '慧', '产': '產',
        '业': '業', '新': '新', '生': '生', '态': '態', '发': '發', '展': '展', '网': '網',
        '络': '絡', '游': '遊', '戏': '戲', '电': '電', '竞': '競', '等': '等', '互': '互',
        '动': '動', '娱': '娛', '乐': '樂', '业': '業', '务': '務', '打': '打', '造': '造',
        '一': '一', '个': '個', '从': '從', '策': '策', '划': '劃', '研': '研', '发': '發',
        '发': '發', '行': '行', '运': '運', '营': '營', '及': '及', '营': '營', '销': '銷',
        '垂': '垂', '直': '直', '生': '生', '态': '態', '链': '鏈', '致': '致', '力': '力',
        '为': '為', '中': '中', '国': '國', '以': '以', '及': '及', '全': '全', '球': '球',
        '游': '遊', '戏': '戲', '用': '用', '户': '戶', '创': '創', '造': '造', '高': '高',
        '品': '品', '质': '質', '产': '產', '品': '品', '并': '並', '通': '通', '过': '過',
        '在': '在', '线': '線', '游': '遊', '戏': '戲', '直': '直', '播': '播', '和': '和',
        '线': '線', '下': '下', '电': '電', '竞': '競', '赛': '賽', '事': '事', '联': '聯',
        '动': '動', '用': '用', '户': '戶', '提': '提', '升': '升', '总': '總', '体': '體',
        '游': '遊', '戏': '戲', '体': '體', '验': '驗', '推': '推', '进': '進', '互': '互',
        '联': '聯', '网': '網', '平': '平', '台': '台', '和': '和', '内': '內', '容': '容',
        '文': '文', '化': '化', '生': '生', '态': '態', '融': '融', '合': '合', '发': '發',
        '展': '展', '整': '整', '合': '合', '空': '空', '间': '間', '等': '等', '社': '社',
        '交': '交', '平': '平', '台': '台', '和': '和', '应': '應', '用': '用', '宝': '寶',
        '浏': '覽', '器': '器', '等': '等', '流': '流', '量': '量', '平': '平', '台': '台',
        '以': '以', '及': '及', '新': '新', '闻': '聞', '资': '資', '讯': '訊', '视': '視',
        '频': '頻', '体': '體', '育': '育', '直': '直', '播': '播', '动': '動', '漫': '漫',
        '影': '影', '业': '業', '等': '等', '内': '內', '容': '容', '平': '平', '台': '台',
        '为': '為', '内': '內', '容': '容', '生': '生', '态': '態', '创': '創', '造': '造',
        '更': '更', '好': '好', '的': '的', '生': '生', '长': '長', '环': '環', '境': '境',
        '同': '同', '时': '時', '以': '以', '技': '技', '术': '術', '驱': '驅', '动': '動',
        '推': '推', '动': '動', '跨': '跨', '平': '平', '台': '台', '多': '多', '形': '形',
        '态': '態', '发': '發', '展': '展', '为': '為', '更': '更', '多': '多', '用': '用',
        '户': '戶', '创': '創', '造': '造', '多': '多', '样': '樣', '化': '化', '的': '的',
        '优': '優', '质': '質', '数': '數', '字': '字', '内': '內', '容': '容', '体': '體',
        '验': '驗', '為': '為', '公': '公', '司': '司', '及': '及', '各': '各', '事': '事',
        '业': '業', '群': '群', '提': '提', '供': '供', '技': '技', '术': '術', '及': '及',
        '运': '運', '营': '營', '平': '平', '台': '台', '支': '支', '持': '持', '研': '研',
        '发': '發', '管': '管', '理': '理', '数': '數', '据': '據', '中': '中', '心': '心',
        '的': '的', '建': '建', '设': '設', '与': '與', '运': '運', '营': '營', '并': '並',
        '为': '為', '用': '用', '户': '戶', '提': '提', '供': '供', '全': '全', '线': '線',
        '产': '產', '品': '品', '的': '的', '客': '客', '户': '戶', '服': '服', '务': '務',
        '作': '作', '为': '為', '运': '運', '营': '營', '着': '著', '亚': '亞', '洲': '洲',
        '最': '最', '大': '大', '网': '網', '络': '絡', '服': '服', '务': '務', '器': '器',
        '集': '集', '群': '群', '和': '和', '数': '數', '据': '據', '中': '中', '心': '心',
        '的': '的', '事': '事', '业': '業', '群': '群', '并': '並', '牵': '牽', '头': '頭',
        '騰': '騰', '讯': '訊', '技': '技', '术': '術', '委': '委', '员': '員', '会': '會',
        '通': '通', '过': '過', '内': '內', '部': '部', '分': '分', '布': '布', '式': '式',
        '开': '開', '源': '源', '协': '協', '同': '同', '加': '加', '强': '強', '基': '基',
        '础': '礎', '研': '研', '发': '發', '建': '建', '设': '設', '技': '技', '术': '術',
        '中': '中', '台': '台', '等': '等', '措': '措', '施': '施', '支': '支', '持': '持',
        '业': '業', '务': '務', '创': '創', '新': '新', '搭': '搭', '建': '建', '和': '和',
        '运': '運', '营': '營', '微': '微', '信': '信', '生': '生', '态': '態', '体': '體',
        '系': '系', '依': '依', '托': '托', '微': '微', '信': '信', '基': '基', '础': '礎',
        '平': '平', '台': '台', '以': '以', '及': '及', '微': '微', '信': '信', '公': '公',
        '众': '眾', '号': '號', '小': '小', '程': '程', '序': '序', '支': '支', '付': '付',
        '企': '企', '业': '業', '搜': '搜', '索': '索', '等': '等', '开': '開', '放': '放',
        '平': '平', '台': '台', '为': '為', '各': '各', '行': '行', '各': '各', '业': '業',
        '的': '的', '智': '智', '慧': '慧', '化': '化', '升': '升', '级': '級', '提': '提',
        '供': '供', '解': '解', '决': '決', '方': '方', '案': '案', '和': '和', '连': '連',
        '接': '接', '能': '能', '力': '力', '同': '同', '时': '時', '开': '開', '发': '發',
        '和': '和', '运': '運', '营': '營', '包': '包', '括': '括', '邮': '郵', '箱': '箱',
        '通': '通', '讯': '訊', '录': '錄', '读': '讀', '书': '書', '等': '等', '产': '產',
        '品': '品'
    };

    // 简体到繁体的字符转换函数
    function charToTraditional(text) {
        var result = '';
        for (var i = 0; i < text.length; i++) {
            var char = text.charAt(i);
            if (charZhTwMap[char]) {
                result += charZhTwMap[char];
            } else {
                result += char;
            }
        }
        return result;
    }

    // 英文翻译映射（完整文本匹配）
    var enFullMap = {
        '简': 'CN', '繁': 'TW', 'EN': 'EN',
        '简介': 'About', '公司简介': 'Company Overview', '愿景及使命': 'Vision & Mission',
        '发展历程': 'Milestones', '业务架构': 'Business Structure', '管理团队': 'Management',
        '企业文化': 'Corporate Culture', '办公地点': 'Office Locations',
        '业务': 'Business', '面向用户': 'For Consumers', '面向企业': 'For Enterprises',
        '创新科技': 'Innovation',
        '员工': 'Careers', '人才发展': 'Talent Development', '腾讯学院': 'Tencent Academy',
        '工作环境': 'Work Environment', '员工活动': 'Employee Activities',
        '企业责任': 'Corporate Responsibility', '全球战役': 'Global COVID-19 Response',
        '全球战疫 一起行动': 'Global COVID-19 Response',
        '践行承诺': 'Keeping Promises', '支持善举': 'Supporting Good Causes',
        '鼓励创新': 'Encouraging Innovation', '企业社会责任报告': 'CSR Report',
        '投资者': 'Investors', '财务新闻': 'Financial News', '公告及财务报告': 'Announcements & Reports',
        '业绩电话会及路演': 'Earnings Calls & Roadshows', '投资者工具包': 'Investor Toolkit',
        '证券及债券信息': 'Securities & Bonds', '企业管治': 'Corporate Governance',
        '媒体': 'Media', '企业动态': 'Corporate News', '腾讯视角': 'Tencent Perspectives',
        '媒体资料库': 'Media Library',
        '关注我们': 'Follow Us', '加入我们': 'Join Us',
        '社会招聘': 'Experienced Hires', '校园招聘': 'Campus Recruitment', '国际招聘': 'International Hires',
        '联系我们': 'Contact Us', '客户服务': 'Customer Service', '合作洽谈': 'Partnerships',
        '腾讯采购': 'Tencent Procurement', '媒体及投资者': 'Media & Investors',
        '法律信息': 'Legal Information', '服务协议': 'Service Agreement',
        '隐私政策': 'Privacy Policy', '知识产权': 'Intellectual Property',
        '法律声明': 'Legal Notice', '阳光准则': 'Sunshine Code', '网站地图': 'Sitemap',
        '腾讯公司': 'Tencent', '返回': 'Back', '回到顶部': 'Top', '现在': 'Now',
        '年': 'Year', '月': 'Month',
        '连接': 'Connect', '你我': 'People', '企业': 'Enterprise', '科技': 'Technology',
        '公益': 'Charity', '共生未来': 'Future Together', '滑动': 'Scroll',
        '腾讯是一家以互联网为基础的平台公司，': 'Tencent is an internet-based platform company.',
        '通过技术丰富互联网用户的生活，助力企业数字化升级。': 'Enriching internet users\' lives through technology and empowering enterprises with digital upgrades.',
        '我们的使命是"用户为本 科技向善"。': 'Our mission is "Value for Users, Tech for Good".',
        '我们的使命是"用户为本 科技向善"。': 'Our mission is "Value for Users, Tech for Good".',
        '公司简介': 'About Tencent', '企业文化': 'Corporate Culture', '办公地点': 'Locations',
        '连接用户与生活': 'Connecting Users & Life', '让生活更便捷更多彩': 'Making life easier and more colorful',
        '连接企业与科技': 'Connecting Enterprises & Technology', '数字化助手，助力产业升级': 'Digital assistant, empowering industry upgrade',
        '连接现在与未来': 'Connecting Now & Future', '搜索面向未来的创新科技': 'Exploring future-facing innovative technologies',
        '通信与社交': 'Communication & Social', '数字内容': 'Digital Content', '金融科技服务': 'FinTech Services',
        '工具': 'Tools', '腾讯广告营销': 'Tencent Ads', '腾讯云': 'Tencent Cloud',
        '智慧产业': 'Smart Industries', '人工智能': 'Artificial Intelligence', '物联网': 'IoT',
        '多媒体': 'Multimedia', '腾讯探索': 'Tencent Research',
        '责任与信任': 'Responsibility & Trust', '聚合微小善行，以科技让世界更美好': 'Aggregate small kindness, make the world better with technology',
        '人才与发展': 'Talent & Development', '激发活力，助力成长': 'Inspire vitality, fuel growth',
        '价值观': 'Values', '正直': 'Integrity', '进取': 'Proactivity', '协作': 'Collaboration',
        '创造': 'Creativity', '下列城市': 'Cities', '深圳总部': 'Shenzhen Headquarters',
        '邮编': 'Postal Code', '总机电话': 'Tel', '终身荣誉顾问': 'Honorary Advisor',
        '腾讯学院荣誉院长': 'Honorary Dean of Tencent Academy',
        '腾讯公益慈善基金会发起人兼荣誉理事长': 'Founder & Honorary Chairman of Tencent Charity Foundation',
        '主要创办人': 'Co-Founder', '首席信息官': 'Chief Information Officer',
        '首席运营官': 'Chief Operating Officer', '互动娱乐事业群总裁': 'President of IEG',
        '平台与内容事业群总裁': 'President of PCG', '集团高级执行副总裁': 'Senior Executive Vice President',
        '微信事业群总裁': 'President of WXG', '首席战略官': 'Chief Strategy Officer',
        '云与智慧产业事业群总裁': 'President of CSIG', '腾讯音乐娱乐集团董事长': 'Chairman of TME',
        '技术工程事业群总裁': 'President of TEG', '集团市场与全球品牌主席': 'Chairman of Global Marketing',
        '首席探索官': 'Chief Exploration Officer', '集团高级副总裁': 'Senior Vice President',
        '首席财务官': 'Chief Financial Officer', '高级管理顾问': 'Senior Management Advisor',
        '腾讯学院': 'Tencent Academy', '企业发展事业群': 'Corporate Development Group',
        '在新冠肺炎疫情之战中，腾讯秉持科技向善，以互联网科技的力量，通过我们的技术和产品为全球战疫提供支持。': 'Amid the COVID-19 pandemic, Tencent upholds "Tech for Good" and uses the power of internet technology to support the global response through our technologies and products.',
        '99 公益日': '99 Charity Day',
        '每年一度于9月举行的全民公益活动，透过网上平台将大众在活动期间网上作出的捐款进行匹配。': 'An annual nationwide charity event held in September, matching online donations made by the public during the event through online platforms.',
        '腾讯长城保护项目': 'Tencent Great Wall Protection Project',
        '腾讯公益慈善基金会与中国文物保护基金会共同合作，吸引公众关注和参与长城保护的文化遗产类公益项目。': 'A cultural heritage charity project in collaboration between Tencent Charity Foundation and China Foundation for Cultural Heritage Conservation, attracting public attention and participation in Great Wall protection.',
        '腾讯为村': 'Tencent Weicun',
        '根据乡村使用场景定制微信公众号，形成由村、乡镇、区县、州市组成的公众号集群服务村民，打造手机上的"为村服务中心"。': 'Custom WeChat Official Accounts for rural usage scenarios, forming a cluster of accounts covering villages, towns, districts, and cities to serve villagers, creating a "Village Service Center" on mobile phones.',
        '根据乡村使用场景定制微信公众号，形成由村、乡镇、区县、州市组成的公众号集群服务村民，打造手机上的"为村服务中心"。': 'Custom WeChat Official Accounts for rural usage scenarios, forming a cluster of accounts covering villages, towns, districts, and cities to serve villagers, creating a "Village Service Center" on mobile phones.',
        '连接人与人，提供功能丰富的即时通信和社交平台，让沟通更便捷。': 'Connecting people, providing feature-rich instant messaging and social platforms for more convenient communication.',
        '基于优质内容，以技术为驱动引擎，探索社交和内容融合的下一代形态。': 'Based on premium content, using technology as the driving engine to explore the next generation of social and content integration.',
        '连接用户、商户和金融机构，提供安全、专业、便捷的金融产品与服务。': 'Connecting users, merchants, and financial institutions, providing secure, professional, and convenient financial products and services.',
        '提供多种工具性软件，帮助用户快速直接解决各项具体需求。': 'Providing various utility software to help users quickly and directly solve specific needs.',
        '大数据营销平台，汇聚腾讯全量应用场景，提供一体化数字化营销方案。': 'Big data marketing platform, integrating all Tencent application scenarios, providing integrated digital marketing solutions.',
        '提供领先的云产品与云服务，辅助企业走向数字化和全球化。': 'Providing leading cloud products and services, assisting enterprises in digitalization and globalization.',
        '通过云、AI、大数据分析、安全、支付、小程序、LBS等互联网前沿技术和产品，打造智慧产业方案，助力产业数字化升级。': 'Through cutting-edge internet technologies and products such as Cloud, AI, Big Data Analytics, Security, Payment, Mini Programs, and LBS, creating smart industry solutions to empower industry digital upgrade.',
        '运用多种技术资产，提升人工智能实力，惠及人类和世界。': 'Utilizing various technology assets to enhance AI capabilities for the benefit of humanity and the world.',
        '通过腾讯云物联网，致力提供IoT全栈产品和解决方案。': 'Through Tencent Cloud IoT, committed to providing full-stack IoT products and solutions.',
        '腾讯多媒体实验室专注音视频通信技术的前瞻性研究。': 'Tencent Multimedia Lab focuses on forward-looking research in audio and video communication technologies.',
        '携手合作伙伴探索未来和相关技术，帮助解决全球在食物、能源和水源方面的挑战。': 'Working with partners to explore future technologies, helping address global challenges in food, energy, and water.'
    };

    // 按文本长度排序的英文映射（长文本优先）
    var sortedEnKeys = Object.keys(enFullMap).sort(function(a, b) {
        return b.length - a.length;
    });

    // 这些是只能精确匹配的短文本（避免部分替换）
    var exactMatchOnlyKeys = ['简', '繁', 'EN', '简介', '业务', '员工', '媒体', '年', '月', '连接', '你我', '企业', '科技', '公益', '滑动', '工具'];

    function switchLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('siteLanguage', lang);
        
        $('body').removeClass('lang-zh-cn lang-zh-tw lang-en').addClass('lang-' + lang);
        
        $('.lang a').removeClass('current');
        if (lang === 'zh-cn') {
            $('.lang a').filter(function() {
                return $(this).text().trim() === '简' || $(this).text().trim() === '簡' || $(this).text().trim() === 'CN';
            }).addClass('current');
        } else if (lang === 'zh-tw') {
            $('.lang a').filter(function() {
                return $(this).text().trim() === '繁' || $(this).text().trim() === 'TW';
            }).addClass('current');
        } else if (lang === 'en') {
            $('.lang a').filter(function() {
                return $(this).text().trim() === 'EN';
            }).addClass('current');
        }

        if (lang === 'zh-cn') {
            for (var i = 0; i < originalTextNodes.length; i++) {
                var item = originalTextNodes[i];
                if (item.node && item.node.parentNode) {
                    item.node.nodeValue = item.originalValue;
                }
            }
        } else if (lang === 'zh-tw') {
            for (var i = 0; i < originalTextNodes.length; i++) {
                var item = originalTextNodes[i];
                if (item.node && item.node.parentNode) {
                    item.node.nodeValue = charToTraditional(item.originalValue);
                }
            }
        } else if (lang === 'en') {
            for (var i = 0; i < originalTextNodes.length; i++) {
                var item = originalTextNodes[i];
                if (item.node && item.node.parentNode) {
                    var originalText = item.originalValue;
                    var normalizedText = originalText
                        .replace(/[\u201C\u201D]/g, '"')
                        .replace(/[\u2018\u2019]/g, "'");
                    var trimmedText = normalizedText.trim();
                    var translated = originalText;
                    var matched = false;
                    
                    for (var j = 0; j < sortedEnKeys.length; j++) {
                        var key = sortedEnKeys[j];
                        var normalizedKey = key
                            .replace(/[\u201C\u201D]/g, '"')
                            .replace(/[\u2018\u2019]/g, "'");
                        
                        if (trimmedText === normalizedKey) {
                            translated = enFullMap[key];
                            matched = true;
                            break;
                        }
                    }
                    
                    if (!matched) {
                        for (var j = 0; j < sortedEnKeys.length; j++) {
                            var key = sortedEnKeys[j];
                            var normalizedKey = key
                                .replace(/[\u201C\u201D]/g, '"')
                                .replace(/[\u2018\u2019]/g, "'");
                            
                            if (exactMatchOnlyKeys.indexOf(key) === -1) {
                                if (trimmedText.indexOf(normalizedKey) !== -1) {
                                    var regex = new RegExp(normalizedKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
                                    var normalizedTranslated = normalizedText.replace(regex, enFullMap[key]);
                                    translated = normalizedTranslated;
                                }
                            }
                        }
                    }
                    
                    item.node.nodeValue = translated;
                }
            }
        }
    }

    $('.lang a').click(function() {
        var text = $(this).text().trim();
        if (text === '简' || text === '簡' || text === 'CN') {
            switchLanguage('zh-cn');
        } else if (text === '繁' || text === 'TW') {
            switchLanguage('zh-tw');
        } else if (text === 'EN') {
            switchLanguage('en');
        }
    });

    saveAllTextNodes();
    switchLanguage(currentLang);

    var $backToTop = $('<a href="javascript:;" class="back-to-top">回到顶部</a>');
    var $returnToPosition = $('<a href="javascript:;" class="return-to-position">返回</a>');
    $('body').append($backToTop);
    $('body').append($returnToPosition);

    $returnToPosition.hide();

    $(window).scroll(function() {
        var scrollTop = $(this).scrollTop();
        
        if (scrollTop > 100) {
            $backToTop.fadeIn(300);
        } else {
            if (!showReturnButton) {
                $backToTop.fadeOut(300);
            }
        }
    });

    $backToTop.click(function() {
        savedScrollPosition = $(window).scrollTop();
        showReturnButton = true;
        
        $('html, body').animate({
            scrollTop: 0
        }, 500, function() {
            $backToTop.hide();
            $returnToPosition.fadeIn(300);
        });
    });

    $returnToPosition.click(function() {
        $('html, body').animate({
            scrollTop: savedScrollPosition
        }, 500, function() {
            showReturnButton = false;
            $returnToPosition.fadeOut(300);
            if ($(window).scrollTop() > 100) {
                $backToTop.fadeIn(300);
            }
        });
    });

    var currentTheme = localStorage.getItem('siteTheme') || 'auto';
    var currentFontSize = localStorage.getItem('siteFontSize') || 'medium';
    var originalHeaderBg = $('.wrap-head').css('background-color');

    function applyTheme(theme) {
        currentTheme = theme;
        localStorage.setItem('siteTheme', theme);
        
        $('.theme-toggle .theme-btn').removeClass('current');
        $('.theme-toggle .theme-btn[data-theme="' + theme + '"]').addClass('current');
        
        $('body').removeClass('light-mode dark-mode');
        
        if (theme === 'light') {
            $('body').addClass('light-mode');
            applyLightTheme();
        } else if (theme === 'dark') {
            $('body').addClass('dark-mode');
            applyDarkTheme();
        } else {
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                $('body').addClass('dark-mode');
                applyDarkTheme();
            } else {
                $('body').addClass('light-mode');
                applyLightTheme();
            }
        }
    }

    function applyDarkTheme() {
        $('body').css({
            'background-color': '#1a1a1a',
            'color': '#e0e0e0'
        });
        $('.wrap-head').css({
            'background-color': '#2d2d2d'
        });
        $('.wrap-footer').css({
            'background-color': '#2d2d2d'
        });
        $('.wrap-footer .follow_us p, .wrap-footer h3, .wrap-footer a, .wrap-footer .copyright, .wrap-footer .links a').css({
            'color': '#b0b0b0'
        });
        $('.wrap-footer .follow_us').css({
            'border-bottom-color': '#444'
        });
        $('.head-show').css({
            'background-color': '#2d2d2d'
        });
        $('.tenet').css({
            'color': '#b0b0b0'
        });
    }

    function applyLightTheme() {
        $('body').css({
            'background-color': '',
            'color': ''
        });
        $('.wrap-head').css({
            'background-color': originalHeaderBg
        });
        $('.wrap-footer').css({
            'background-color': ''
        });
        $('.wrap-footer .follow_us p, .wrap-footer h3, .wrap-footer a, .wrap-footer .copyright, .wrap-footer .links a').css({
            'color': ''
        });
        $('.wrap-footer .follow_us').css({
            'border-bottom-color': ''
        });
        $('.head-show').css({
            'background-color': ''
        });
        $('.tenet').css({
            'color': ''
        });
    }

    $('.theme-btn').click(function() {
        var theme = $(this).data('theme');
        applyTheme(theme);
    });

    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
            if (currentTheme === 'auto') {
                if (e.matches) {
                    $('body').addClass('dark-mode').removeClass('light-mode');
                    applyDarkTheme();
                } else {
                    $('body').addClass('light-mode').removeClass('dark-mode');
                    applyLightTheme();
                }
            }
        });
    }

    function applyFontSize(size) {
        currentFontSize = size;
        localStorage.setItem('siteFontSize', size);
        
        $('.font-size .font-btn').removeClass('current');
        $('.font-size .font-btn[data-size="' + size + '"]').addClass('current');
        
        $('body').removeClass('font-small font-medium font-large');
        $('body').addClass('font-' + size);
        
        var baseSize = 14;
        if (size === 'small') {
            baseSize = 12;
        } else if (size === 'large') {
            baseSize = 16;
        }
        
        $('body').css('font-size', baseSize + 'px');
        $('.tenet').css('font-size', (baseSize + 10) + 'px');
        $('.connect-tab li h3').css('font-size', (baseSize + 16) + 'px');
        $('.connect-tab li p').css('font-size', (baseSize + 2) + 'px');
        $('.wrap-footer h3').css('font-size', (baseSize + 6) + 'px');
        $('.wrap-footer a, .wrap-footer .copyright').css('font-size', baseSize + 'px');
    }

    $('.font-btn').click(function() {
        var size = $(this).data('size');
        applyFontSize(size);
    });

    var searchKeywords = {
        '简介': './about.html',
        '公司简介': './about.html#about-con-1',
        '愿景': './about.html#about-con-2',
        '使命': './about.html#about-con-2',
        '发展历程': './about.html#about-con-3',
        '业务架构': './about.html#about-con-4',
        '管理团队': './about.html#about-con-5',
        '企业文化': './about.html#about-con-6',
        '办公地点': './about.html#about-con-7',
        '业务': './business.html',
        '面向用户': './business.html',
        '面向企业': './business_to-b.html',
        '创新科技': './business_innovation.html',
        '员工': './employees.html',
        '人才发展': './employees.html#staff-con-1',
        '腾讯学院': './employees.html#staff-con-2',
        '工作环境': './employees.html#staff-con-3',
        '员工活动': './employees.html#staff-con-4',
        '企业责任': './responsibility.html',
        '全球战疫': './responsibility.html#respon-con-0',
        '践行承诺': './responsibility.html#respon-con-1',
        '支持善举': './responsibility.html#respon-con-2',
        '鼓励创新': './responsibility.html#respon-con-3',
        '社会责任报告': './responsibility.html#respon-con-4',
        '投资者': './investors.html',
        '财务新闻': './investors.html#investors-con-1',
        '公告': './investors.html#investors-con-2',
        '财务报告': './investors.html#investors-con-2',
        '业绩电话会': './investors.html#investors-con-3',
        '路演': './investors.html#investors-con-3',
        '投资者工具包': './investors.html#investors-con-4',
        '证券': './investors.html#investors-con-5',
        '债券': './investors.html#investors-con-5',
        '企业管治': './investors.html#investors-con-6',
        '媒体': './media.html',
        '企业动态': './media.html#media-con-1',
        '腾讯视角': './media.html#media-con-3',
        '媒体资料库': './media.html#media-con-4',
        '联系我们': './enquiry.html',
        '客户服务': './enquiry.html',
        '合作洽谈': './enquiry.html',
        '招聘': './employees.html',
        '加入我们': './employees.html',
        'about': './about.html',
        'business': './business.html',
        'careers': './employees.html',
        'responsibility': './responsibility.html',
        'investors': './investors.html',
        'media': './media.html',
        'contact': './enquiry.html'
    };

    function performSearch(keyword) {
        if (!keyword || keyword.trim() === '') {
            return;
        }
        
        keyword = keyword.trim().toLowerCase();
        
        for (var key in searchKeywords) {
            if (key.toLowerCase().indexOf(keyword) !== -1 || keyword.indexOf(key.toLowerCase()) !== -1) {
                window.location.href = searchKeywords[key];
                return;
            }
        }
        
        alert('未找到相关内容，请尝试其他关键词');
    }

    $('#searchBtn').click(function() {
        var keyword = $('#searchInput').val();
        performSearch(keyword);
    });

    $('#searchInput').keypress(function(e) {
        if (e.which === 13) {
            var keyword = $(this).val();
            performSearch(keyword);
        }
    });

    applyTheme(currentTheme);
    applyFontSize(currentFontSize);

})