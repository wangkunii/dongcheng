/**
 * 电动工具知识库 - 性能优化脚本
 * Performance Optimization Script v2.0
 * 
 * 功能特性:
 * 1. 图片懒加载
 * 2. 资源预加载
 * 3. 本地存储缓存
 * 4. 节流与防抖
 * 5. 页面加载进度
 * 6. 错误处理
 */

(function(window) {
    'use strict';

    // ===== 性能监控 =====
    const PerformanceMonitor = {
        startTime: performance.now(),
        
        mark(name) {
            if (performance.mark) {
                performance.mark(name);
            }
        },
        
        measure(name, startMark, endMark) {
            if (performance.measure) {
                performance.measure(name, startMark, endMark);
            }
        },
        
        logTiming(message) {
            const elapsed = (performance.now() - this.startTime).toFixed(2);
            console.log(`⏱️ [${elapsed}ms] ${message}`);
        }
    };

    // ===== 本地存储缓存 =====
    const LocalCache = {
        get(key) {
            try {
                const item = localStorage.getItem(key);
                if (item) {
                    const data = JSON.parse(item);
                    // 检查缓存是否过期（7天有效期）
                    if (data.expires > Date.now()) {
                        PerformanceMonitor.logTiming(`Cache hit: ${key}`);
                        return data.value;
                    } else {
                        localStorage.removeItem(key);
                    }
                }
            } catch (e) {
                console.warn('LocalStorage error:', e);
            }
            return null;
        },
        
        set(key, value, days = 7) {
            try {
                const data = {
                    value: value,
                    expires: Date.now() + (days * 24 * 60 * 60 * 1000)
                };
                localStorage.setItem(key, JSON.stringify(data));
            } catch (e) {
                console.warn('LocalStorage error:', e);
            }
        },
        
        clear() {
            try {
                localStorage.clear();
            } catch (e) {
                console.warn('LocalStorage clear error:', e);
            }
        }
    };

    // ===== 节流函数 =====
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // ===== 防抖函数 =====
    function debounce(func, wait) {
        let timeout;
        return function() {
            const args = arguments;
            const context = this;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), wait);
        };
    }

    // ===== 图片懒加载 =====
    class LazyLoader {
        constructor() {
            this.images = [];
            this.observer = null;
            this.init();
        }

        init() {
            // 使用Intersection Observer API
            if ('IntersectionObserver' in window) {
                this.observer = new IntersectionObserver(
                    (entries) => {
                        entries.forEach(entry => {
                            if (entry.isIntersecting) {
                                this.loadImage(entry.target);
                                this.observer.unobserve(entry.target);
                            }
                        });
                    },
                    {
                        rootMargin: '50px',
                        threshold: 0.1
                    }
                );

                document.querySelectorAll('img[data-src]').forEach(img => {
                    this.observer.observe(img);
                });
            } else {
                // 降级方案
                this.fallbackLoad();
            }
        }

        loadImage(img) {
            const src = img.getAttribute('data-src');
            if (src) {
                PerformanceMonitor.logTiming(`Loading image: ${src}`);
                img.src = src;
                img.removeAttribute('data-src');
                img.classList.add('loaded');
            }
        }

        fallbackLoad() {
            const lazyImages = document.querySelectorAll('img[data-src]');
            
            const loadVisible = () => {
                lazyImages.forEach(img => {
                    if (this.isInViewport(img)) {
                        this.loadImage(img);
                    }
                });
            };

            window.addEventListener('scroll', throttle(loadVisible, 200));
            window.addEventListener('resize', throttle(loadVisible, 200));
            loadVisible();
        }

        isInViewport(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        }
    }

    // ===== 资源预加载 =====
    class ResourcePreloader {
        constructor() {
            this.resources = [];
        }

        preload(urls, type = 'image') {
            return new Promise((resolve) => {
                let loaded = 0;
                const total = urls.length;
                
                if (total === 0) {
                    resolve();
                    return;
                }

                urls.forEach(url => {
                    const resource = type === 'image' 
                        ? new Image() 
                        : document.createElement('link');
                    
                    if (type === 'image') {
                        resource.onload = () => this.onLoad(url, ++loaded, total, resolve);
                        resource.onerror = () => this.onLoad(url, ++loaded, total, resolve);
                        resource.src = url;
                    } else {
                        resource.rel = 'preload';
                        resource.href = url;
                        resource.as = type;
                        resource.onload = () => this.onLoad(url, ++loaded, total, resolve);
                        document.head.appendChild(resource);
                    }
                });
            });
        }

        onLoad(url, loaded, total, resolve) {
            PerformanceMonitor.logTiming(`Preloaded: ${url}`);
            if (loaded === total) {
                resolve();
            }
        }
    }

    // ===== 页面加载进度 =====
    class LoadingProgress {
        constructor() {
            this.progressBar = null;
            this.statusText = null;
            this.init();
        }

        init() {
            this.progressBar = document.getElementById('loadingProgress');
            this.statusText = document.getElementById('loadingStatus');
            
            // 显示加载进度
            this.show();
            
            // 监听页面加载状态
            window.addEventListener('load', () => this.complete());
            
            // 监听DOM内容加载完成
            document.addEventListener('DOMContentLoaded', () => {
                this.setProgress(70, 'DOM加载完成');
            });

            // 模拟进度
            this.animateProgress();
        }

        show() {
            if (this.progressBar) {
                this.progressBar.style.display = 'block';
            }
        }

        hide() {
            if (this.progressBar) {
                this.progressBar.style.opacity = '0';
                setTimeout(() => {
                    this.progressBar.style.display = 'none';
                }, 500);
            }
        }

        setProgress(percent, text = '') {
            if (this.progressBar) {
                const fill = this.progressBar.querySelector('.progress-fill');
                if (fill) {
                    fill.style.width = `${percent}%`;
                }
            }
            if (this.statusText && text) {
                this.statusText.textContent = text;
            }
        }

        animateProgress() {
            let progress = 0;
            const interval = setInterval(() => {
                if (progress < 50) {
                    progress += Math.random() * 10;
                    this.setProgress(Math.min(progress, 50), '加载资源中...');
                } else if (progress < 65) {
                    progress += Math.random() * 5;
                    this.setProgress(Math.min(progress, 65), '初始化组件...');
                }
            }, 200);

            window.addEventListener('load', () => {
                clearInterval(interval);
            });
        }

        complete() {
            this.setProgress(100, '加载完成');
            setTimeout(() => {
                this.hide();
            }, 300);
        }
    }

    // ===== 搜索优化 =====
    const SearchOptimizer = {
        searchIndex: null,
        
        init() {
            // 尝试从缓存加载搜索索引
            const cachedIndex = LocalCache.get('searchIndex');
            if (cachedIndex) {
                this.searchIndex = cachedIndex;
                PerformanceMonitor.logTiming('Search index loaded from cache');
            } else {
                this.buildIndex();
            }
        },
        
        buildIndex() {
            PerformanceMonitor.logTiming('Building search index...');
            
            // 构建搜索索引
            const pages = [
                { title: '测试中心知识库', url: 'pages/test-center/test-center.html', category: '核心模块' },
                { title: '标准文库', url: 'pages/standards/standards.html', category: '基础知识' },
                { title: '安规测试', url: 'pages/knowledge/knowledge.html', category: '核心测试' },
                { title: 'EMC测试', url: 'pages/emc/emc.html', category: '核心测试' },
                { title: '可靠性测试', url: 'pages/reliability/reliability.html', category: '核心测试' },
                { title: '电池安全', url: 'pages/battery/battery.html', category: '核心测试' },
                { title: '功能测试', url: 'pages/functional/mechanical.html', category: '核心测试' },
                { title: '环保测试', url: 'pages/environmental/environmental.html', category: '核心测试' },
                { title: '大厂规范', url: 'pages/companies/companies.html', category: '基础知识' },
                { title: '体系审核', url: 'pages/system/system.html', category: '体系管理' },
                { title: '每日考试', url: 'pages/exam/exam.html', category: '考核评估' },
                { title: '基础知识', url: 'pages/basics/basics.html', category: '基础知识' },
                { title: '电子测试', url: 'pages/electronic/electronic.html', category: '核心测试' },
                { title: '机电产品测试', url: 'pages/electromechanical/electromechanical.html', category: '核心测试' },
                { title: '家电产品测试', url: 'pages/appliance/appliance.html', category: '核心测试' },
                { title: '其他测试', url: 'pages/other/other.html', category: '扩展测试' },
            ];
            
            // 创建索引
            this.searchIndex = pages.map(page => ({
                ...page,
                keywords: this.extractKeywords(page.title)
            }));
            
            // 缓存索引
            LocalCache.set('searchIndex', this.searchIndex);
            PerformanceMonitor.logTiming('Search index built and cached');
        },
        
        extractKeywords(text) {
            // 简单的关键词提取
            const keywords = [];
            const words = text.toLowerCase().split(/[\s\-+、/]+/);
            words.forEach(word => {
                if (word.length >= 2 && !keywords.includes(word)) {
                    keywords.push(word);
                }
            });
            return keywords;
        },
        
        search(query) {
            if (!this.searchIndex) return [];
            
            const lowerQuery = query.toLowerCase();
            return this.searchIndex.filter(item => {
                return item.title.toLowerCase().includes(lowerQuery) ||
                       item.category.toLowerCase().includes(lowerQuery) ||
                       item.keywords.some(keyword => keyword.includes(lowerQuery));
            });
        }
    };

    // ===== 错误处理 =====
    const ErrorHandler = {
        init() {
            // 监听页面错误
            window.addEventListener('error', (event) => {
                this.logError('Script Error', event.message, event.filename, event.lineno);
            });

            // 监听Promise拒绝
            window.addEventListener('unhandledrejection', (event) => {
                this.logError('Promise Rejection', event.reason);
            });

            // 图片加载错误处理
            document.addEventListener('error', (event) => {
                if (event.target.tagName === 'IMG') {
                    this.handleImageError(event.target);
                }
            }, true);
        },

        logError(type, message, filename = '', line = 0) {
            const error = {
                type,
                message,
                filename,
                line,
                timestamp: new Date().toISOString(),
                url: window.location.href
            };
            
            console.error('❌ Error:', error);
            
            // 可以发送到服务器日志
            // sendLogToServer(error);
        },

        handleImageError(img) {
            // 设置占位图
            img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="150" viewBox="0 0 200 150"%3E%3Crect fill="%23f3f4f6" width="200" height="150"/%3E%3Ctext fill="%239ca3af" font-family="sans-serif" font-size="14" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3E图片加载失败%3C/text%3E%3C/svg%3E';
            img.style.opacity = '0.7';
        }
    };

    // ===== 页面导航优化 =====
    const NavigationOptimizer = {
        init() {
            // 拦截链接点击
            document.addEventListener('click', (event) => {
                const link = event.target.closest('a');
                if (link && this.isInternalLink(link)) {
                    event.preventDefault();
                    this.navigate(link.href);
                }
            });
        },

        isInternalLink(link) {
            return link.host === window.location.host || 
                   !link.host ||
                   link.href.startsWith('/') ||
                   link.href.startsWith('.');
        },

        navigate(url) {
            // 添加页面过渡效果
            document.body.style.opacity = '0';
            
            setTimeout(() => {
                window.location.href = url;
            }, 200);
        }
    };

    // ===== 初始化 =====
    function initPerformanceOptimizations() {
        PerformanceMonitor.mark('init-start');
        
        // 初始化错误处理
        ErrorHandler.init();
        
        // 初始化搜索优化
        SearchOptimizer.init();
        
        // 初始化导航优化
        NavigationOptimizer.init();
        
        // 初始化页面加载进度
        new LoadingProgress();
        
        // 初始化图片懒加载（DOM加载完成后）
        document.addEventListener('DOMContentLoaded', () => {
            new LazyLoader();
        });
        
        // 预加载关键资源
        const preloader = new ResourcePreloader();
        const criticalImages = [
            'assets/images/test-safety.jpg',
            'assets/images/test-emc.png',
            'assets/images/test-reliability.jpg'
        ];
        
        preloader.preload(criticalImages).then(() => {
            PerformanceMonitor.logTiming('Critical images preloaded');
        });
        
        PerformanceMonitor.mark('init-end');
        PerformanceMonitor.measure('init-time', 'init-start', 'init-end');
        PerformanceMonitor.logTiming('Performance optimizations initialized');
    }

    // ===== 暴露API =====
    window.PerformanceOptimizer = {
        init: initPerformanceOptimizations,
        cache: LocalCache,
        search: SearchOptimizer.search.bind(SearchOptimizer),
        throttle,
        debounce
    };

    // ===== DOMContentLoaded时初始化 =====
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPerformanceOptimizations);
    } else {
        initPerformanceOptimizations();
    }

})(window);