/**
 * Nano Banana Pro API 客户端
 * 直接调用 Nano Banana Pro API 生成图片
 */
class NanoBananaClient {
    constructor() {
        this.baseURL = 'https://api.kie.ai/api/v1';
        this.timeout = 600000; // 10分钟超时
        this.pollingInterval = 5000; // 5秒轮询间隔
        this.requestTimeout = 30000; // 单个请求30秒超时
    }

    /**
     * 创建图片生成任务
     * @param {string} prompt - 提示词
     * @param {string} apiKey - API密钥
     * @param {string} aspectRatio - 宽高比，默认 "2:3"
     * @param {string} resolution - 分辨率，默认 "4K"
     * @returns {Promise<string>} 任务ID
     */
    async createTask(prompt, apiKey, aspectRatio = "2:3", resolution = "4K") {
        const url = `${this.baseURL}/jobs/createTask`;
        const payload = {
            model: "nano-banana-pro",
            input: {
                prompt: prompt,
                aspect_ratio: aspectRatio,
                resolution: resolution,
                output_format: "png",
                image_input: []
            }
        };

        const headers = {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        };

        // 创建 AbortController 用于请求超时
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.requestTimeout);

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: headers,
                body: JSON.stringify(payload),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(`创建任务失败: ${errorData.message || response.statusText}`);
            }

            const data = await response.json();
            if (data.code !== 200) {
                throw new Error(`创建任务失败: ${data.message || '未知错误'}`);
            }

            return data.data.taskId;
        } catch (error) {
            clearTimeout(timeoutId);
            if (error.name === 'AbortError') {
                throw new Error('请求超时：创建任务超时，请检查网络连接');
            }
            if (error instanceof TypeError && error.message.includes('fetch')) {
                throw new Error('网络错误：无法连接到 API 服务器，请检查网络连接');
            }
            throw error;
        }
    }

    /**
     * 查询任务状态
     * @param {string} taskId - 任务ID
     * @param {string} apiKey - API密钥
     * @returns {Promise<Object>} 任务状态信息
     */
    async getTaskStatus(taskId, apiKey) {
        const url = `${this.baseURL}/jobs/recordInfo`;
        const params = new URLSearchParams({ taskId });

        const headers = {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        };

        // 创建 AbortController 用于请求超时
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.requestTimeout);

        try {
            const response = await fetch(`${url}?${params}`, {
                method: 'GET',
                headers: headers,
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(`查询任务状态失败: ${errorData.message || response.statusText}`);
            }

            const data = await response.json();
            console.log('状态查询返回数据:', data);

            if (data.code !== 200) {
                throw new Error(`查询任务状态失败: ${data.message || '未知错误'}`);
            }

            // 检查数据结构
            console.log('data.data:', data.data);
            // API返回的是 state 而不是 status
            const taskState = data.data.state || data.data.status;
            console.log('任务状态:', taskState);
            console.log('任务状态类型:', typeof taskState);

            // 解析图片URL
            let imageUrl = null;
            // 支持多种成功状态值
            const successStatuses = ['success', 'completed', 'done', 'finish'];
            if (successStatuses.includes(taskState)) {
                try {
                    if (data.data.resultJson) {
                        const resultJson = JSON.parse(data.data.resultJson);
                        console.log('解析后的resultJson:', resultJson);
                        if (resultJson.resultUrls && resultJson.resultUrls.length > 0) {
                            imageUrl = resultJson.resultUrls[0];
                            console.log('获取到图片URL:', imageUrl);
                        }
                    }
                } catch (e) {
                    console.error('解析resultJson失败:', e);
                    console.error('原始数据:', data.data.resultJson);
                }
            }

            return {
                taskId: taskId,
                status: taskState, // 使用实际的状态字段
                progress: successStatuses.includes(taskState) ? 100 :
                         taskState === 'pending' || taskState === 'processing' ? 50 : 0,
                imageUrl: imageUrl,
                errorMessage: taskState === 'fail' ? data.data.failMsg : null
            };
        } catch (error) {
            clearTimeout(timeoutId);
            if (error.name === 'AbortError') {
                throw new Error('请求超时：查询状态超时，请检查网络连接');
            }
            if (error instanceof TypeError && error.message.includes('fetch')) {
                throw new Error('网络错误：无法连接到 API 服务器，请检查网络连接');
            }
            throw error;
        }
    }

    /**
     * 轮询任务直到完成
     * @param {string} taskId - 任务ID
     * @param {string} apiKey - API密钥
     * @param {function} onProgress - 进度回调函数
     * @returns {Promise<string>} 图片URL
     */
    async pollUntilComplete(taskId, apiKey, onProgress) {
        const startTime = Date.now();
        let lastProgress = 30; // 初始进度30%
        let progressIncrement = 5; // 每次轮询增加的进度
        let pollingCount = 0;

        console.log(`开始轮询任务 ${taskId}，超时时间: ${this.timeout}ms`);

        while (Date.now() - startTime < this.timeout) {
            pollingCount++;
            const elapsed = Date.now() - startTime;
            console.log(`第 ${pollingCount} 次轮询，已用时: ${elapsed}ms`);

            try {
                const status = await this.getTaskStatus(taskId, apiKey);
                console.log(`任务状态: ${status.status}, 进度: ${status.progress}%`);

                // 更新进度
                if (onProgress) {
                    let message = '';
                    let currentProgress = lastProgress;

                    // 标准化状态值
                    const normalizedStatus = status.status.toLowerCase();
                    console.log('标准化后的状态:', normalizedStatus);

                    if (normalizedStatus === 'pending' || normalizedStatus === 'processing') {
                        // pending状态下，每次轮询稍微增加进度
                        currentProgress = Math.min(lastProgress + progressIncrement, 90);
                        message = '🪄 AI 正在施展魔法，创作中...';
                    } else if (normalizedStatus === 'fail' || normalizedStatus === 'failed' || normalizedStatus === 'error') {
                        message = '💔 魔法出错了：' + (status.errorMessage || '未知错误');
                        currentProgress = 0;
                    } else if (normalizedStatus === 'success' || normalizedStatus === 'completed' || normalizedStatus === 'done') {
                        message = '🎉 魔法完成啦！';
                        currentProgress = 100;
                    } else {
                        // 未知状态
                        message = `🔍 未知状态: ${status.status}`;
                        currentProgress = lastProgress;
                    }

                    onProgress(currentProgress, message);
                    lastProgress = currentProgress;
                }

                // 检查是否完成
                const normalizedStatus = status.status.toLowerCase();
                console.log('检查状态是否完成:', normalizedStatus);

                if (normalizedStatus === 'success' || normalizedStatus === 'completed' || normalizedStatus === 'done') {
                    console.log('✅ 检测到成功状态，图片URL:', status.imageUrl);
                    if (!status.imageUrl) {
                        console.error('❌ 状态为成功但没有图片URL!');
                        console.error('完整的status对象:', status);
                    }
                    console.log('准备返回图片URL，退出轮询');
                    return status.imageUrl;
                } else if (normalizedStatus === 'fail' || normalizedStatus === 'failed' || normalizedStatus === 'error') {
                    console.log('❌ 检测到失败状态:', status.errorMessage);
                    throw new Error(status.errorMessage || '图片生成失败');
                } else {
                    console.log(`⏳ 任务仍在进行中，原始状态: ${status.status}, 标准化后: ${normalizedStatus}`);
                }

                // 等待下次轮询
                await new Promise(resolve => setTimeout(resolve, this.pollingInterval));
            } catch (error) {
                console.error('轮询错误:', error);
                // 对于轮询中的错误，不要立即退出，继续尝试
                // 如果是致命错误（如无效的任务ID），会通过后续的状态检查发现
                // 继续之前等待一段时间
                await new Promise(resolve => setTimeout(resolve, 1000));
                continue;
            }
        }

        const totalElapsed = Date.now() - startTime;
        console.error(`任务超时！总用时: ${totalElapsed}ms, 轮询次数: ${pollingCount}`);
        throw new Error(`任务超时，请稍后重试（已等待${Math.round(totalElapsed/1000)}秒）`);
    }

    /**
     * 生成图片（完整流程）
     * @param {string} prompt - 提示词
     * @param {string} apiKey - API密钥
     * @param {function} onProgress - 进度回调函数
     * @returns {Promise<string>} 图片URL
     */
    async generateImage(prompt, apiKey, onProgress) {
        try {
            // 更新初始进度
            if (onProgress) {
                onProgress(10, '🔮 正在准备魔法材料...');
            }

            // 创建任务
            const taskId = await this.createTask(prompt, apiKey);

            // 更新进度
            if (onProgress) {
                onProgress(25, '🪄 魔法任务已创建...');
            }

            // 轮询直到完成
            const imageUrl = await this.pollUntilComplete(taskId, apiKey, onProgress);

            return imageUrl;
        } catch (error) {
            // 发生错误时更新进度
            if (onProgress) {
                onProgress(0, '❌ 魔法失败了: ' + error.message);
            }
            throw error;
        }
    }
}

// 导出客户端实例
const apiClient = new NanoBananaClient();