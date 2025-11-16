 class KeyboardArtist {
            constructor() {
                this.canvas = document.getElementById('art-container');
                this.hint = document.querySelector('.hint');
                this.elementCount = document.getElementById('element-count');
                this.elements = [];
                this.isFirstKey = true;
                this.styleCounter = 0;
                
                this.shapes = [
                    'shape-circle',
                    'shape-square',
                    'shape-rounded',
                    'shape-triangle',
                    'shape-star',
                    'shape-heart'
                ];
                
                this.animations = [
                    'animation-breathe',
                    'animation-rotate',
                    'animation-float',
                    'animation-pulse',
                    ''
                ];
                
                this.init();
            }
            
            init() {
                document.addEventListener('keydown', (e) => this.handleKeyPress(e));
                this.updateElementCount();
            }
            
            handleKeyPress(event) {
                // 防止重复触发
                if (event.repeat) return;
                
                const key = event.key;
				//按c弹出姓名
                if(key.toLowerCase()==='c'){
					alert("2310409511周文秀");
				}
                // 清空画布
                if (key === 'Escape') {
                    this.clearCanvas();
                    return;
                }
                
                // 忽略功能键
                if (key.length > 1 && !['Enter', ' '].includes(key)) {
                    return;
                }
                
                // 隐藏提示文字
                if (this.isFirstKey) {
                    this.hint.classList.add('hidden');
                    this.isFirstKey = false;
                }
                
                // 创建艺术元素
                this.createArtElement(key);
            }
            
            createArtElement(key) {
                const element = document.createElement('div');
                element.className = 'art-element';
                
                // 随机位置
                const x = Math.random() * (window.innerWidth - 100);
                const y = Math.random() * (window.innerHeight - 100);
                element.style.left = `${x}px`;
                element.style.top = `${y}px`;
                
                // 随机大小
                const size = Math.random() * 80 + 40; // 40px - 120px
                element.style.width = `${size}px`;
                element.style.height = `${size}px`;
                
                // 随机形状
                const shape = this.shapes[Math.floor(Math.random() * this.shapes.length)];
                element.classList.add(shape);
                
                // 随机颜色
                const color = this.getRandomColor();
                if (shape === 'shape-triangle') {
                    element.style.borderBottomColor = color;
                } else if (shape === 'shape-star') {
                    element.style.borderBottomColor = color;
                    this.addDynamicStyle(shape, color);
                } else if (shape === 'shape-heart') {
                    this.addDynamicStyle(shape, color);
                } else {
                    element.style.backgroundColor = color;
                }
                
                // 显示按键字符
                const keyText = key === ' ' ? 'Space' : key;
                element.textContent = keyText;
                
                // 添加随机动画
                const animation = this.animations[Math.floor(Math.random() * this.animations.length)];
                if (animation) {
                    element.classList.add(animation);
                }
                
                // 添加点击事件
                element.addEventListener('click', () => this.removeElement(element));
                
                // 添加到画布
                this.canvas.appendChild(element);
                this.elements.push(element);
                this.updateElementCount();
                
                // 自动清理过多元素（性能优化）
                if (this.elements.length > 100) {
                    const oldestElement = this.elements.shift();
                    this.removeElement(oldestElement);
                }
            }
            
            addDynamicStyle(shape, color) {
                const styleId = `dynamic-style-${this.styleCounter++}`;
                let styleContent = '';
                
                if (shape === 'shape-star') {
                    styleContent = `
                        .shape-star[data-id="${this.styleCounter}"]:before { 
                            border-bottom-color: ${color}; 
                        }
                        .shape-star[data-id="${this.styleCounter}"]:after { 
                            border-bottom-color: ${color}; 
                        }
                    `;
                } else if (shape === 'shape-heart') {
                    styleContent = `
                        .shape-heart[data-id="${this.styleCounter}"]:before, 
                        .shape-heart[data-id="${this.styleCounter}"]:after { 
                            background: ${color}; 
                        }
                    `;
                }
                
                if (styleContent) {
                    const style = document.createElement('style');
                    style.id = styleId;
                    style.textContent = styleContent;
                    document.head.appendChild(style);
                    
                    // 为元素添加data-id属性
                    const elements = document.querySelectorAll(`.${shape}:not([data-id])`);
                    if (elements.length > 0) {
                        elements[elements.length - 1].setAttribute('data-id', this.styleCounter);
                    }
                }
            }
            
            getRandomColor() {
                const colors = [
                    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
                    '#DDA0DD', '#98D8C8', '#FFD93D', '#6BCB77', '#FF6B9D',
                    '#C44569', '#F8B500', '#00D2D3', '#8E44AD', '#3498DB',
                    '#E74C3C', '#1ABC9C', '#F39C12', '#9B59B6', '#2ECC71'
                ];
                return colors[Math.floor(Math.random() * colors.length)];
            }
            
            removeElement(element) {
                if (!element || element.classList.contains('removing')) return;
                
                element.classList.add('removing');
                setTimeout(() => {
                    if (element.parentNode) {
                        element.parentNode.removeChild(element);
                        const index = this.elements.indexOf(element);
                        if (index > -1) {
                            this.elements.splice(index, 1);
                        }
                        this.updateElementCount();
                    }
                }, 300);
            }
            
            clearCanvas() {
                this.elements.forEach(element => {
                    this.removeElement(element);
                });
                
                // 显示提示文字
                if (this.elements.length === 0) {
                    this.hint.classList.remove('hidden');
                    this.isFirstKey = true;
                }
            }
			
            
            updateElementCount() {
                this.elementCount.textContent = this.elements.length;
            }
        }
        
		// 彩带特效类
		class RibbonEffect {
		    constructor() {
		        this.container = document.createElement('div');
		        this.container.className = 'ribbon-container';
		        document.body.appendChild(this.container);
		        
		        // 彩带颜色
		        this.colors = [
		            '#b3e0ff', '#b3f0e1', '#ffcce5', '#e6ccff', '#FFFFE0', '#ffffff'
		        ];
		        
		        // 初始化彩带生成
		        this.init();
		    }
		    
		    init() {
		        // 每隔1.5秒生成一条彩带
		        setInterval(() => this.createRibbon(), 1500);
		        // 初始生成3条彩带
		        for (let i = 0; i < 3; i++) {
		            setTimeout(() => this.createRibbon(), i * 500);
		        }
		    }
		    
		    createRibbon() {
		        const ribbon = document.createElement('div');
		        ribbon.className = 'ribbon';
		        
		        // 随机属性
		        const color = this.colors[Math.floor(Math.random() * this.colors.length)];
		        const width = Math.random() * 100 + 20; 
		        const top = Math.random() * 100; // 0-100vh
		        const duration = Math.random() * 10 + 10; // 10-20秒
		        const rotation = Math.random() * 30 - 15; // -15到15度
		        
		        // 设置样式
		        ribbon.style.backgroundColor = color;
		        ribbon.style.width = `${width}px`;
		        ribbon.style.top = `${top}vh`;
		        ribbon.style.animationDuration = `${duration}s`;
		        
		        // 添加到容器
		        this.container.appendChild(ribbon);
		        
		        // 动画结束后移除（优化性能）
		        setTimeout(() => {
		            ribbon.remove();
		        }, duration * 1000);
		    }
		}
		
		// 页面加载完成后启动彩带特效
		document.addEventListener('DOMContentLoaded', () => {
		    new RibbonEffect(); // 启动彩带
		    new KeyboardArtist(); // 原有功能
		});
        // 初始化应用
        document.addEventListener('DOMContentLoaded', () => {
            new KeyboardArtist();
        });