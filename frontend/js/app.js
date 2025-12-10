// 全局变量
let currentTaskId = null;
let pollingTimer = null;
let apiKey = null;

// DOM元素
const elements = {
    // 页面区域
    apiKeySection: document.getElementById('apiKeySection'),
    generateSection: document.getElementById('generateSection'),
    progressSection: document.getElementById('progressSection'),
    resultSection: document.getElementById('resultSection'),
    errorSection: document.getElementById('errorSection'),
    loadingOverlay: document.getElementById('loadingOverlay'),

    // API密钥
    apiKeyInput: document.getElementById('apiKey'),
    saveApiKeyBtn: document.getElementById('saveApiKey'),

    // 生成表单
    generateForm: document.getElementById('generateForm'),
    themeSelect: document.getElementById('theme'),
    customThemeGroup: document.getElementById('customThemeGroup'),
    customThemeInput: document.getElementById('customTheme'),
    titleInput: document.getElementById('title'),
    generateBtn: document.getElementById('generateBtn'),

    // 进度
    progressFill: document.getElementById('progressFill'),
    progressText: document.getElementById('progressText'),
    progressMessage: document.getElementById('progressMessage'),
    cancelBtn: document.getElementById('cancelBtn'),

    // 结果
    resultImage: document.getElementById('resultImage'),
    downloadBtn: document.getElementById('downloadBtn'),
    newGenerateBtn: document.getElementById('newGenerateBtn'),
    shareBtn: document.getElementById('shareBtn'),

    // 错误
    errorMessage: document.getElementById('errorMessage'),
    retryBtn: document.getElementById('retryBtn'),
    backBtn: document.getElementById('backBtn'),

    // 其他
    changeApiKeyBtn: document.getElementById('changeApiKey'),
    soundToggle: document.getElementById('soundToggle')
};

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // 检查是否已保存API密钥
    const savedApiKey = localStorage.getItem('nano_banana_api_key');
    if (savedApiKey) {
        apiKey = atob(savedApiKey); // 解码Base64
        showGenerateSection();
    } else {
        showApiKeySection();
    }

    // 绑定事件
    bindEvents();
}

function bindEvents() {
    // 音效开关
    elements.soundToggle.addEventListener('click', toggleSound);

    // API密钥相关
    elements.saveApiKeyBtn.addEventListener('click', saveApiKey);
    elements.changeApiKeyBtn.addEventListener('click', showApiKeySection);

    // 生成表单
    elements.generateForm.addEventListener('submit', startGeneration);
    elements.themeSelect.addEventListener('change', handleThemeChange);

    // 输入框音效
    document.querySelectorAll('input, select').forEach(input => {
        input.addEventListener('input', () => soundManager.playInput());
        input.addEventListener('focus', () => soundManager.playClick());
    });

    // 按钮音效
    document.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => soundManager.playClick());
    });

    // 进度控制
    elements.cancelBtn.addEventListener('click', cancelGeneration);

    // 结果操作
    elements.newGenerateBtn.addEventListener('click', resetToGenerate);
    elements.shareBtn.addEventListener('click', shareResult);

    // 错误处理
    elements.retryBtn.addEventListener('click', retryGeneration);
    elements.backBtn.addEventListener('click', resetToGenerate);
}

// API密钥管理
function saveApiKey() {
    const key = elements.apiKeyInput.value.trim();
    if (!key) {
        showToast('请输入API密钥', 'error');
        soundManager.playError();
        return;
    }

    // Base64编码后存储
    localStorage.setItem('nano_banana_api_key', btoa(key));
    apiKey = key;

    showToast('API密钥已保存', 'success');
    soundManager.playSuccess();
    showGenerateSection();
}

function showApiKeySection() {
    hideAllSections();
    elements.apiKeySection.style.display = 'block';
}

function showGenerateSection() {
    hideAllSections();
    elements.generateSection.style.display = 'block';
}

// 主题选择处理
function handleThemeChange() {
    const theme = elements.themeSelect.value;
    if (theme === 'custom') {
        elements.customThemeGroup.style.display = 'block';
        elements.customThemeInput.required = true;
    } else {
        elements.customThemeGroup.style.display = 'none';
        elements.customThemeInput.required = false;
        elements.customThemeInput.value = '';
    }
}

// 开始生成
async function startGeneration(e) {
    e.preventDefault();

    const theme = elements.themeSelect.value === 'custom'
        ? elements.customThemeInput.value.trim()
        : elements.themeSelect.value;

    const title = elements.titleInput.value.trim();

    if (!theme || !title) {
        showToast('请填写完整信息', 'error');
        return;
    }

    if (!apiKey) {
        showToast('请先设置API密钥', 'error');
        showApiKeySection();
        return;
    }

    try {
        // 显示加载中
        showLoading();

        // 生成提示词
        const prompt = promptGenerator.fillTemplate(theme, title);

        // 显示进度
        showProgress();

        // 生成图片
        const imageUrl = await apiClient.generateImage(prompt, apiKey, (progress, message) => {
            updateProgress(progress, message);
        });

        // 显示结果
        showResult(imageUrl);

    } catch (error) {
        console.error('生成失败:', error);
        hideLoading();
        showError(error.message || '生成失败，请检查网络连接和API密钥');
    }
}

// 更新进度显示
function updateProgress(progress, message) {
    // 确保进度值在有效范围内
    progress = Math.max(0, Math.min(100, progress));

    // 更新进度条宽度
    elements.progressFill.style.width = `${progress}%`;

    // 更新进度文本
    const roundedProgress = Math.round(progress);
    elements.progressText.textContent = `${roundedProgress}%`;

    // 添加弹跳动画
    if (roundedProgress > 0 && roundedProgress < 100) {
        elements.progressText.classList.add('bounce');
        setTimeout(() => {
            elements.progressText.classList.remove('bounce');
        }, 500);
    }

    // 更新进度消息
    elements.progressMessage.textContent = message;

    // 调试输出
    console.log(`进度更新: ${progress}% - ${message}`);
}

// 取消生成
function cancelGeneration() {
    // 由于我们使用的是直接API调用，无法真正取消正在进行的任务
    // 但可以停止UI更新
    if (pollingTimer) {
        clearTimeout(pollingTimer);
        pollingTimer = null;
    }

    showToast('已取消生成', 'info');
    resetToGenerate();
}

// 显示结果
function showResult(imageUrl) {
    hideAllSections();
    elements.resultSection.style.display = 'block';

    // 播放成功音效
    soundManager.playSuccess();

    // 设置图片
    elements.resultImage.src = imageUrl;
    elements.downloadBtn.href = imageUrl;

    // 更新下载文件名
    const title = elements.titleInput.value.trim();
    const filename = `${title}_识字小报.png`;
    elements.downloadBtn.download = filename;
}

// 分享功能
function shareResult() {
    if (navigator.share) {
        navigator.share({
            title: '儿童识字小报',
            text: '看看我生成的识字小报！',
            url: elements.resultImage.src
        }).catch(err => console.log('分享失败:', err));
    } else {
        // 复制图片链接到剪贴板
        navigator.clipboard.writeText(elements.resultImage.src)
            .then(() => showToast('图片链接已复制到剪贴板', 'success'))
            .catch(() => showToast('复制失败，请手动复制图片链接', 'error'));
    }
}

// 显示错误
function showError(message) {
    hideAllSections();
    elements.errorSection.style.display = 'block';
    elements.errorMessage.textContent = message;
    soundManager.playError();
}

// 重试生成
function retryGeneration() {
    elements.generateForm.dispatchEvent(new Event('submit'));
}

// 重置到生成页面
function resetToGenerate() {
    currentTaskId = null;
    if (pollingTimer) {
        clearTimeout(pollingTimer);
        pollingTimer = null;
    }
    showGenerateSection();
}

// 页面切换
function hideAllSections() {
    elements.apiKeySection.style.display = 'none';
    elements.generateSection.style.display = 'none';
    elements.progressSection.style.display = 'none';
    elements.resultSection.style.display = 'none';
    elements.errorSection.style.display = 'none';
    hideLoading();
}

function showProgress() {
    hideAllSections();
    elements.progressSection.style.display = 'block';
    // 重置进度
    updateProgress(0, '准备中...');
}

// 加载状态
function showLoading() {
    elements.loadingOverlay.style.display = 'flex';
}

function hideLoading() {
    elements.loadingOverlay.style.display = 'none';
}

// Toast提示
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast show';

    if (type === 'error') {
        toast.style.background = 'rgba(231, 76, 60, 0.9)';
    } else if (type === 'success') {
        toast.style.background = 'rgba(67, 233, 123, 0.9)';
    } else {
        toast.style.background = 'rgba(0, 0, 0, 0.8)';
    }

    setTimeout(() => {
        toast.className = 'toast';
    }, 3000);
}

// 音效开关
function toggleSound() {
    soundManager.resumeAudioContext();
    const enabled = soundManager.toggle();
    elements.soundToggle.textContent = enabled ? '🔊' : '🔇';
    elements.soundToggle.classList.toggle('muted', !enabled);
    showToast(enabled ? '音效已开启' : '音效已关闭', 'info');
}