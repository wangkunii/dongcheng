// 知识详情和标准链接功能

// 加载知识详情数据
let knowledgeDetails = {};
let standardsMapping = {};

// 异步加载数据
async function loadData() {
    try {
        const [knowledgeRes, standardsRes] = await Promise.all([
            fetch('data/knowledge-details.json'),
            fetch('data/standards-mapping.json')
        ]);
        
        knowledgeDetails = await knowledgeRes.json();
        standardsMapping = await standardsRes.json();
        
        // 初始化页面
        initializeClickableItems();
    } catch (error) {
        console.error('加载数据失败:', error);
    }
}

// 初始化可点击项目
function initializeClickableItems() {
    // 为知识条目添加点击事件
    document.querySelectorAll('.knowledge-item').forEach(item => {
        const title = item.querySelector('.title');
        if (title) {
            const titleText = title.textContent.trim();
            const knowledgeKey = findKnowledgeKey(titleText);
            if (knowledgeKey) {
                item.classList.add('clickable');
                item.onclick = () => showKnowledgeDetail(knowledgeKey);
            }
        }
    });

    // 为标准条目添加点击事件
    document.querySelectorAll('.standard-item').forEach(item => {
        const code = item.querySelector('.code');
        if (code) {
            const codeText = code.textContent.trim();
            const standardInfo = findStandardInfo(codeText);
            if (standardInfo) {
                item.classList.add('clickable');
                item.onclick = () => showStandardDetail(standardInfo);
            }
        }
    });
}

// 查找知识键
function findKnowledgeKey(title) {
    const mapping = {
        '绝缘等级详解': 'insulation',
        '耐压测试详解': 'voltageTest',
        '接地连续性详解': 'grounding',
        '爬电距离与电气间隙详解': 'creepage',
        '温升测试详解': 'temperature',
        'IP防护等级详解': 'ipRating',
        '辐射骚扰测试详解': 'emcRadiated',
        '传导骚扰测试详解': 'emcConducted',
        'Class A与Class B详解': 'emcClassAB',
        'ESD静电放电抗扰度详解': 'esd',
        'EFT电快速脉冲群详解': 'eft',
        '浪涌抗扰度详解': 'surge',
        '谐波电流测试详解': 'harmonic',
        '锂电池安全测试详解': 'batterySafety',
        'ISO/IEC 17025实验室认可详解': 'iso17025'
    };
    
    for (const [key, value] of Object.entries(mapping)) {
        if (title.includes(key) || key.includes(title)) {
            return value;
        }
    }
    return null;
}

// 查找标准信息
function findStandardInfo(code) {
    for (const category of Object.values(standardsMapping)) {
        if (category[code]) {
            return category[code];
        }
    }
    return null;
}

// 显示知识详情
function showKnowledgeDetail(key) {
    const knowledge = knowledgeDetails[key];
    if (!knowledge) return;

    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    modalTitle.textContent = knowledge.title;
    modalBody.innerHTML = formatContent(knowledge.content);

    // 添加相关标准链接
    if (knowledge.relatedStandards && knowledge.relatedStandards.length > 0) {
        let standardsHtml = '<div class="related-standards"><h4>📚 相关标准</h4>';
        knowledge.relatedStandards.forEach(standardCode => {
            const standardInfo = findStandardInfo(standardCode);
            if (standardInfo && standardInfo.path) {
                standardsHtml += `<a href="${standardInfo.path}" target="_blank" class="standard-link">${standardCode}</a>`;
            } else {
                standardsHtml += `<span class="standard-link" style="background: #999;">${standardCode}</span>`;
            }
        });
        standardsHtml += '</div>';
        modalBody.innerHTML += standardsHtml;
    }

    modal.style.display = 'block';
}

// 显示标准详情
function showStandardDetail(standardInfo) {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    modalTitle.textContent = standardInfo.code || '标准详情';
    
    let content = `
        <div style="margin-bottom: 20px;">
            <h3>${standardInfo.title}</h3>
            <p style="color: #666; margin: 10px 0;">${standardInfo.description}</p>
        </div>
    `;

    if (standardInfo.path) {
        content += `
            <div class="related-standards">
                <h4>📄 查看标准原文</h4>
                <a href="${standardInfo.path}" target="_blank" class="standard-link">打开PDF文件</a>
            </div>
        `;
    }

    modalBody.innerHTML = content;
    modal.style.display = 'block';
}

// 格式化内容（支持Markdown）
function formatContent(content) {
    // 转换标题
    content = content.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    content = content.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    content = content.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    
    // 转换表格
    content = content.replace(/\|(.+)\|/g, function(match) {
        const cells = match.split('|').filter(cell => cell.trim());
        return '<tr>' + cells.map(cell => `<td>${cell.trim()}</td>`).join('') + '</tr>';
    });
    
    // 转换列表
    content = content.replace(/^- (.*$)/gim, '<li>$1</li>');
    content = content.replace(/^\d+\. (.*$)/gim, '<li>$1</li>');
    
    // 转换段落
    content = content.replace(/\n\n/g, '</p><p>');
    content = '<p>' + content + '</p>';
    
    // 清理空标签
    content = content.replace(/<p><\/p>/g, '');
    content = content.replace(/<p><h/g, '<h');
    content = content.replace(/<\/h(\d)><\/p>/g, '</h$1>');
    content = content.replace(/<p><tr>/g, '<table><tr>');
    content = content.replace(/<\/tr><\/p>/g, '</tr></table>');
    content = content.replace(/<p><li>/g, '<ul><li>');
    content = content.replace(/<\/li><\/p>/g, '</li></ul>');
    
    return content;
}

// 关闭模态框
function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// 点击模态框外部关闭
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        closeModal();
    }
}

// ESC键关闭模态框
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', () => {
    loadData();
});

// 全局搜索功能
function globalSearch(keyword) {
    const resultsContainer = document.getElementById('searchResults');
    
    if (!keyword || keyword.trim().length < 2) {
        resultsContainer.classList.remove('show');
        return;
    }
    
    keyword = keyword.trim().toLowerCase();
    const results = [];
    
    // 搜索知识详情
    Object.entries(knowledgeDetails).forEach(([key, data]) => {
        if (data.title.toLowerCase().includes(keyword) || 
            data.content.toLowerCase().includes(keyword)) {
            results.push({
                type: '知识',
                title: data.title,
                desc: data.content.substring(0, 80) + '...',
                action: () => showKnowledgeDetail(key)
            });
        }
    });
    
    // 搜索标准
    Object.entries(standardsMapping).forEach(([category, standards]) => {
        Object.entries(standards).forEach(([code, info]) => {
            if (code.toLowerCase().includes(keyword) || 
                info.title.toLowerCase().includes(keyword) ||
                info.description.toLowerCase().includes(keyword)) {
                results.push({
                    type: '标准',
                    title: code,
                    desc: info.title,
                    action: () => showStandardDetail(info)
                });
            }
        });
    });
    
    // 搜索题库
    if (quizBank) {
        quizBank.singleChoice.forEach(q => {
            if (q.question.toLowerCase().includes(keyword) ||
                q.explanation.toLowerCase().includes(keyword)) {
                results.push({
                    type: '题库',
                    title: '单选题: ' + q.question.substring(0, 50) + '...',
                    desc: q.explanation.substring(0, 60) + '...',
                    action: () => {
                        showSection('quiz');
                        startQuiz();
                    }
                });
            }
        });
        
        quizBank.trueFalse.forEach(q => {
            if (q.question.toLowerCase().includes(keyword) ||
                q.explanation.toLowerCase().includes(keyword)) {
                results.push({
                    type: '题库',
                    title: '判断题: ' + q.question.substring(0, 50) + '...',
                    desc: q.explanation.substring(0, 60) + '...',
                    action: () => {
                        showSection('quiz');
                        startQuiz();
                    }
                });
            }
        });
    }
    
    // 显示结果
    if (results.length === 0) {
        resultsContainer.innerHTML = '<div class="search-no-results">未找到匹配结果，请尝试其他关键词</div>';
    } else {
        resultsContainer.innerHTML = results.slice(0, 10).map((result, index) => `
            <div class="search-result-item" onclick="handleSearchResult(${index}, '${result.type}')">
                <div class="result-type">${result.type}</div>
                <div class="result-title">${highlightKeyword(result.title, keyword)}</div>
                <div class="result-desc">${highlightKeyword(result.desc, keyword)}</div>
            </div>
        `).join('');
        
        // 存储结果供点击使用
        window.searchResultsData = results.slice(0, 10);
    }
    
    resultsContainer.classList.add('show');
}

// 高亮关键词
function highlightKeyword(text, keyword) {
    if (!text) return '';
    const regex = new RegExp(`(${keyword})`, 'gi');
    return text.replace(regex, '<span class="search-highlight">$1</span>');
}

// 处理搜索结果点击
function handleSearchResult(index, type) {
    const results = window.searchResultsData;
    if (results && results[index]) {
        results[index].action();
        document.getElementById('searchResults').classList.remove('show');
        document.getElementById('globalSearch').value = '';
    }
}

// 点击外部关闭搜索结果
document.addEventListener('click', function(event) {
    const searchContainer = document.querySelector('.search-container');
    const searchResults = document.getElementById('searchResults');
    
    if (searchContainer && !searchContainer.contains(event.target)) {
        searchResults.classList.remove('show');
    }
});
