# 儿童识字小报生成器

一个基于AI的儿童识字小报生成器，专为5-9岁儿童设计，帮助他们通过有趣的图片和标签学习中文汉字。**纯前端应用，无需部署服务器！**

## 功能特点

- 🎨 **AI生成图片**：使用Nano Banana Pro模型生成高质量的儿童友好插图
- 📚 **智能识字**：自动生成15-20个与主题相关的中文词汇，包含拼音标注
- 🎯 **场景丰富**：支持超市、医院、公园、学校、动物园等多种主题
- 🖼️ **A4竖版**：生成的图片适合打印和使用
- 🔒 **本地存储**：API密钥安全存储在浏览器本地
- 💻 **纯前端**：无需后端服务器，直接在浏览器中运行

## 技术架构

- **前端**：纯HTML/CSS/JavaScript（无框架）
- **API**：Nano Banana Pro (Kie AI) - 直接调用
- **部署**：静态文件，可本地运行或部署到任何静态托管服务

## 快速开始

### 1. 下载项目

```bash
git clone [项目地址]
cd names-pictures
```

### 2. 获取API密钥

访问 [Kie AI API密钥管理](https://kie.ai/api-key) 获取您的API密钥。

### 3. 运行应用

**方式一：直接打开**
- 双击 `index.html` 文件即可在浏览器中打开

**方式二：使用本地服务器（推荐）**
```bash
# 使用Python
python -m http.server 8000

# 或使用Node.js
npx serve .

# 或使用任何其他静态文件服务器
```

然后访问 `http://localhost:8000`

### 4. 使用说明

1. **首次使用**：输入您的Nano Banana Pro API密钥
2. **选择主题**：从下拉菜单选择或输入自定义主题
3. **输入标题**：为识字小报起一个有趣的标题
4. **点击生成**：等待AI生成识字小报（通常需要30秒-2分钟）
5. **下载使用**：生成完成后可以下载PNG格式的图片

## 项目结构

```
names-pictures/
├── index.html           # 主页面
├── frontend/            # 前端资源
│   ├── css/
│   │   └── style.css    # 样式文件
│   └── js/
│       ├── app.js        # 主应用逻辑
│       ├── api-client.js # API客户端
│       └── prompt-generator.js # 提示词生成器
├── ai-docs/             # AI文档
│   ├── prompt.md        # 提示词模板
│   └── api-nona-bana-pro.md  # API文档
└── README.md
```

## 部署方式

### 静态托管服务

可以部署到任何静态托管服务：
- **GitHub Pages**：免费，适合开源项目
- **Netlify**：免费，支持自定义域名
- **Vercel**：免费，性能优秀
- **Firebase Hosting**：Google提供的免费托管

### 部署到GitHub Pages示例

1. 将项目推送到GitHub仓库
2. 进入仓库Settings -> Pages
3. 选择Source为"Deploy from a branch"
4. 选择main分支和/root文件夹
5. 点击Save，等待部署完成

## 注意事项

### CORS问题
由于是纯前端应用，直接调用API可能会遇到CORS（跨域）问题。如果遇到此问题，可以：

1. **使用代理服务**（推荐）：
   - 部署一个简单的代理服务器
   - 或使用免费的CORS代理服务

2. **使用浏览器插件**：
   - 安装CORS插件临时解决（仅限开发测试）

3. **使用本地服务器**：
   - 通过本地服务器运行可以避免某些CORS问题

### API密钥安全
- API密钥仅存储在您的浏览器本地（localStorage）
- 不会上传到任何服务器
- 请妥善保管您的API密钥

### 生成限制
- 图片生成时间：30秒-2分钟
- 取决于API服务器的负载情况
- 请确保网络连接稳定

## 开发说明

### 添加新主题

在 `frontend/js/prompt-generator.js` 的 `themeVocabulary` 对象中添加新主题：

```javascript
"新主题": {
    characters: [
        { pinyin: "pinyin", chinese: "汉字" },
        // 更多词汇...
    ],
    facilities: [/* ... */],
    items: [/* ... */],
    environment: [/* ... */]
}
```

### 自定义提示词模板

修改 `frontend/js/prompt-generator.js` 中的 `template` 字符串来调整生成图片的风格和内容。

## 优势对比

### 改造前（前后端分离）
- ❌ 需要部署和维护后端服务器
- ❌ 需要处理跨域问题
- ❌ 增加了系统复杂度
- ❌ 服务器成本

### 改造后（纯前端）
- ✅ 无需服务器，零成本部署
- ✅ 开箱即用，双击HTML文件即可运行
- ✅ 代码更简洁，维护更容易
- ✅ 响应更快，直接调用API

## 许可证

本项目仅供学习和个人使用。

## 贡献

欢迎提交Issue和Pull Request！

## 联系方式

如有问题，请通过Issue联系我们。