/**
 * 儿童识字小报提示词生成器
 * 移植自后端的 prompt_generator.py
 */
class PromptGenerator {
    constructor() {
        // 主题词汇库
        this.themeVocabulary = {
            "超市": {
                characters: [
                    { pinyin: "shōu yín yuán", chinese: "收银员" },
                    { pinyin: "lǐ huò yuán", chinese: "理货员" },
                    { pinyin: "gù kè", chinese: "顾客" },
                    { pinyin: "bǎo ān", chinese: "保安" }
                ],
                facilities: [
                    { pinyin: "huò jià", chinese: "货架" },
                    { pinyin: "shōu yín tái", chinese: "收银台" },
                    { pinyin: "tuī chē", chinese: "推车" },
                    { pinyin: "chū kǒu", chinese: "出口" },
                    { pinyin: "rù kǒu", chinese: "入口" },
                    { pinyin: "cún bāo chù", chinese: "存包处" }
                ],
                items: [
                    { pinyin: "píng guǒ", chinese: "苹果" },
                    { pinyin: "niú nǎi", chinese: "牛奶" },
                    { pinyin: "miàn bāo", chinese: "面包" },
                    { pinyin: "jī dàn", chinese: "鸡蛋" },
                    { pinyin: "xiāng jiāo", chinese: "香蕉" },
                    { pinyin: "bǐng gān", chinese: "饼干" },
                    { pinyin: "qiáo kè lì", chinese: "巧克力" },
                    { pinyin: "guǒ zhī", chinese: "果汁" },
                    { pinyin: "yá gāo", chinese: "牙膏" },
                    { pinyin: "shā fā", chinese: "沙发" }
                ],
                environment: [
                    { pinyin: "dēng", chinese: "灯" },
                    { pinyin: "qiáng", chinese: "墙" },
                    { pinyin: "mén", chinese: "门" },
                    { pinyin: "chuāng hù", chinese: "窗户" },
                    { pinyin: "jià qiān", chinese: "价签" },
                    { pinyin: "guǎng gào pái", chinese: "广告牌" }
                ]
            },
            "医院": {
                characters: [
                    { pinyin: "yī shēng", chinese: "医生" },
                    { pinyin: "hù shì", chinese: "护士" },
                    { pinyin: "bìng rén", chinese: "病人" },
                    { pinyin: "bà bà", chinese: "爸爸" },
                    { pinyin: "mā mā", chinese: "妈妈" }
                ],
                facilities: [
                    { pinyin: "zhěn suǒ", chinese: "诊所" },
                    { pinyin: "guà hào chù", chinese: "挂号处" },
                    { pinyin: "yào fáng", chinese: "药房" },
                    { pinyin: "zhù shè shì", chinese: "注射室" },
                    { pinyin: "bing chuáng", chinese: "病床" },
                    { pinyin: "lún yǐ", chinese: "轮椅" }
                ],
                items: [
                    { pinyin: "tǐ wēn jì", chinese: "体温计" },
                    { pinyin: "yào", chinese: "药" },
                    { pinyin: "tīng zhěn qì", chinese: "听诊器" },
                    { pinyin: "yì miáo", chinese: "疫苗" },
                    { pinyin: "miǎn yì zhèng", chinese: "免疫证" },
                    { pinyin: "miǎn yí", chinese: "棉签" },
                    { pinyin: "shā bù", chinese: "纱布" }
                ],
                environment: [
                    { pinyin: "zǒu láng", chinese: "走廊" },
                    { pinyin: "dēng guāng", chinese: "灯光" },
                    { pinyin: "qiáng bì", chinese: "墙壁" },
                    { pinyin: "guà hào pái", chinese: "挂号牌" },
                    { pinyin: "zhǐ shǒu yè", chinese: "指示牌" }
                ]
            },
            "公园": {
                characters: [
                    { pinyin: "lǎo yé ye", chinese: "老爷爷" },
                    { pinyin: "lǎo nǎi nai", chinese: "老奶奶" },
                    { pinyin: "xiǎo péng yǒu", chinese: "小朋友" },
                    { pinyin: "mā ma", chinese: "妈妈" },
                    { pinyin: "bà ba", chinese: "爸爸" }
                ],
                facilities: [
                    { pinyin: "qiāo qiāo bǎn", chinese: "跷跷板" },
                    { pinyin: "qiū qiān", chinese: "秋千" },
                    { pinyin: "huá tī", chinese: "滑梯" },
                    { pinyin: "cháng yǐ", chinese: "长椅" },
                    { pinyin: "guǎng chǎng", chinese: "广场" },
                    { pinyin: "huā tán", chinese: "花坛" }
                ],
                items: [
                    { pinyin: "shù", chinese: "树" },
                    { pinyin: "huā", chinese: "花" },
                    { pinyin: "xiǎo niǎo", chinese: "小鸟" },
                    { pinyin: "hú dié", chinese: "蝴蝶" },
                    { pinyin: "gǒu", chinese: "狗" },
                    { pinyin: "māo", chinese: "猫" },
                    { pinyin: "fēng zheng", chinese: "风筝" }
                ],
                environment: [
                    { pinyin: "cǎo dì", chinese: "草地" },
                    { pinyin: "xiǎo lù", chinese: "小路" },
                    { pinyin: "tài yáng", chinese: "太阳" },
                    { pinyin: "yún", chinese: "云" },
                    { pinyin: "shí zǐ", chinese: "石头" }
                ]
            },
            "学校": {
                characters: [
                    { pinyin: "lǎo shī", chinese: "老师" },
                    { pinyin: "tóng xué", chinese: "同学" },
                    { pinyin: "xiào zhǎng", chinese: "校长" },
                    { pinyin: "bǎo ān", chinese: "保安" },
                    { pinyin: "shí táng ā yí", chinese: "食堂阿姨" }
                ],
                facilities: [
                    { pinyin: "jiào shì", chinese: "教室" },
                    { pinyin: "cāo chǎng", chinese: "操场" },
                    { pinyin: "tú shū guǎn", chinese: "图书馆" },
                    { pinyin: "shí táng", chinese: "食堂" },
                    { pinyin: "hēi bǎn", chinese: "黑板" },
                    { pinyin: "kè zhuō", chinese: "课桌" }
                ],
                items: [
                    { pinyin: "shū", chinese: "书" },
                    { pinyin: "bǐ", chinese: "笔" },
                    { pinyin: "zuò yè běn", chinese: "作业本" },
                    { pinyin: "wén jù hé", chinese: "文具盒" },
                    { pinyin: "shū bāo", chinese: "书包" },
                    { pinyin: "qián bǐ", chinese: "铅笔" }
                ],
                environment: [
                    { pinyin: "xiào mén", chinese: "校门" },
                    { pinyin: "guó qí", chinese: "国旗" },
                    { pinyin: "zǒu láng", chinese: "走廊" },
                    { pinyin: "chuāng hu", chinese: "窗户" },
                    { pinyin: "dēng", chinese: "灯" }
                ]
            },
            "动物园": {
                characters: [
                    { pinyin: "sì yǎng yuán", chinese: "饲养员" },
                    { pinyin: "yǎu kè", chinese: "游客" },
                    { pinyin: "xiǎo péng yǒu", chinese: "小朋友" },
                    { pinyin: "jiě shuō yuán", chinese: "解说员" }
                ],
                facilities: [
                    { pinyin: "lóng zi", chinese: "笼子" },
                    { pinyin: "xiǎo mài bù", chinese: "小卖部" },
                    { pinyin: "wěi shēng jiān", chinese: "卫生间" },
                    { pinyin: "zhǐ shí pái", chinese: "指示牌" },
                    { pinyin: "xiū xi cháng yǐ", chinese: "休息长椅" }
                ],
                items: [
                    { pinyin: "dà xiàng", chinese: "大象" },
                    { pinyin: "lǎo hǔ", chinese: "老虎" },
                    { pinyin: "hóu zi", chinese: "猴子" },
                    { pinyin: "xióng māo", chinese: "熊猫" },
                    { pinyin: "cháng jǐng lù", chinese: "长颈鹿" },
                    { pinyin: "shī zi", chinese: "狮子" },
                    { pinyin: "kǒng què", chinese: "孔雀" },
                    { pinyin: "píng guǒ", chinese: "苹果" },
                    { pinyin: "xiāng jiāo", chinese: "香蕉" }
                ],
                environment: [
                    { pinyin: "shù mù", chinese: "树木" },
                    { pinyin: "cǎo dì", chinese: "草地" },
                    { pinyin: "shān", chinese: "山" },
                    { pinyin: "shuǐ chí", chinese: "水池" },
                    { pinyin: "tài yáng", chinese: "太阳" }
                ]
            }
        };

        // 提示词模板
        this.template = `# 儿童识字小报：{{主题/场景}}

## {{标题}}

### 主题词汇表

#### 人物角色
{{这里请列出你联想到的3-5个核心大词，如：shōu yín yuán 收银员, huò jià 货架...}}

#### 常用物品
{{这里请列出你联想到的5-8个常用物品词，如：píng guǒ 苹果, niú nǎi 牛奶, tuī chē 推车...}}

#### 环境元素
{{这里请列出你联想到的3-5个环境词，如：chū kǒu 出口, dēng 灯, qiáng 墙...}}

### 绘画要求
请创作一幅温馨有趣的儿童识字小报插图，展现{{主题/场景}}的场景。

1. 画面风格：
   - 采用儿童插画风格，色彩鲜艳明快
   - 线条简洁流畅，适合儿童观看
   - 主体突出，布局清晰

2. 内容要求：
   - 融入上面列出的所有中文词汇对应的元素
   - 每个元素都要清晰可辨，便于儿童认识和学习
   - 场景要生动自然，符合{{主题/场景}}的特点

3. 文字标注：
   - 在图中对应元素旁边标注拼音和中文
   - 字体要清晰易读，大小适中
   - 颜色要与背景形成对比

4. 整体效果：
   - 画面充满童趣和教育意义
   - 布局平衡，主次分明
   - 适合5-9岁儿童学习和认知`;
    }

    /**
     * 生成随机数
     * @param {number} min 最小值
     * @param {number} max 最大值
     * @returns {number} 随机数
     */
    randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    /**
     * 随机打乱数组
     * @param {Array} array 要打乱的数组
     * @returns {Array} 打乱后的数组
     */
    shuffle(array) {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    /**
     * 根据主题生成词汇列表
     * @param {string} theme 主题
     * @returns {Array} 词汇列表
     */
    generateVocabulary(theme) {
        if (!this.themeVocabulary[theme]) {
            // 如果主题不在库中，使用默认的通用词汇
            return [
                { pinyin: "shù", chinese: "树" },
                { pinyin: "huā", chinese: "花" },
                { pinyin: "fáng zi", chinese: "房子" },
                { pinyin: "tài yáng", chinese: "太阳" },
                { pinyin: "yún", chinese: "云" },
                { pinyin: "xiǎo niǎo", chinese: "小鸟" },
                { pinyin: "māo", chinese: "猫" },
                { pinyin: "gǒu", chinese: "狗" },
                { pinyin: "chē", chinese: "车" },
                { pinyin: "lù", chinese: "路" }
            ];
        }

        const vocabDict = this.themeVocabulary[theme];
        const allVocabs = [];

        // 从每个类别中选择词汇
        ["characters", "facilities", "items", "environment"].forEach(category => {
            const vocabs = vocabDict[category] || [];
            // 随机选择该类别中的部分词汇
            const numToSelect = Math.min(vocabs.length, this.randomInt(3, 5));
            const selected = this.shuffle(vocabs).slice(0, numToSelect);
            allVocabs.push(...selected);
        });

        // 随机打乱并返回前18个词汇
        return this.shuffle(allVocabs).slice(0, 18);
    }

    /**
     * 填充提示词模板
     * @param {string} theme 主题
     * @param {string} title 标题
     * @returns {string} 填充后的提示词
     */
    fillTemplate(theme, title) {
        // 生成词汇
        const vocabularies = this.generateVocabulary(theme);

        // 分类词汇
        const characters = [];
        const facilities = [];
        const items = [];
        const environment = [];

        // 根据汉字特征分类
        vocabularies.forEach(vocab => {
            const { pinyin, chinese } = vocab;
            if (["员", "师", "生", "客", "爸", "妈", "爷", "奶"].some(char => chinese.includes(char))) {
                characters.push(`${pinyin} ${chinese}`);
            } else if (["台", "架", "室", "处", "所", "床", "椅", "板", "梯", "笼"].some(char => chinese.includes(char))) {
                facilities.push(`${pinyin} ${chinese}`);
            } else if (["树", "花", "鸟", "草", "云", "石", "水", "墙", "门", "窗"].some(char => chinese.includes(char))) {
                environment.push(`${pinyin} ${chinese}`);
            } else {
                items.push(`${pinyin} ${chinese}`);
            }
        });

        // 确保每个类别至少有3个词
        while (characters.length < 3 && vocabularies.length > characters.length) {
            const vocab = vocabularies[characters.length];
            characters.push(`${vocab.pinyin} ${vocab.chinese}`);
        }
        while (facilities.length < 3 && vocabularies.length > characters.length + facilities.length) {
            const vocab = vocabularies[characters.length + facilities.length];
            facilities.push(`${vocab.pinyin} ${vocab.chinese}`);
        }
        while (environment.length < 3 && vocabularies.length > 0) {
            const vocab = vocabularies[vocabularies.length - 1];
            environment.push(`${vocab.pinyin} ${vocab.chinese}`);
        }

        // 替换模板中的占位符
        let result = this.template.replace(/{{主题\/场景}}/g, theme);
        result = result.replace(/{{标题}}/g, title);

        // 替换词汇部分
        const coreChars = characters.slice(0, 5).join(", ");
        const coreItems = items.length >= 8 ?
            items.slice(0, 8).join(", ") :
            [...items, ...environment.slice(0, 8 - items.length)].join(", ");
        const coreEnv = environment.slice(0, 5).join(", ");

        result = result.replace(
            /{{这里请列出你联想到的3-5个核心大词，如：shōu yín yuán 收银员, huò jià 货架\.\.\.}}/g,
            coreChars
        );
        result = result.replace(
            /{{这里请列出你联想到的5-8个常用物品词，如：píng guǒ 苹果, niú nǎi 牛奶, tuī chē 推车\.\.\.}}/g,
            coreItems
        );
        result = result.replace(
            /{{这里请列出你联想到的3-5个环境词，如：chū kǒu 出口, dēng 灯, qiáng 墙\.\.\.}}/g,
            coreEnv
        );

        return result;
    }
}

// 导出生成器实例
const promptGenerator = new PromptGenerator();