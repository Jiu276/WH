// 移动端菜单切换
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // 点击菜单项后关闭移动端菜单
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });

        // 点击外部区域关闭菜单
        document.addEventListener('click', function(event) {
            if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }

    // 联系表单处理
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formMessage = document.getElementById('formMessage');
            const formData = new FormData(contactForm);
            
            // 这里可以添加实际的表单提交逻辑
            // 例如发送到服务器或使用邮件服务
            
            // 模拟表单提交成功
            formMessage.textContent = '感谢您的咨询！我们会尽快与您联系。';
            formMessage.className = 'form-message success';
            
            // 重置表单
            contactForm.reset();
            
            // 3秒后隐藏消息
            setTimeout(function() {
                formMessage.style.display = 'none';
            }, 5000);
        });
    }

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 页面加载动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 为需要动画的元素添加观察
    document.querySelectorAll('.feature-card, .service-card, .info-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // 确保所有图片都可见（修复懒加载导致的隐藏问题）
    const allImages = document.querySelectorAll('img');
    allImages.forEach(img => {
        // 立即显示图片
        img.style.opacity = '1';
        img.style.visibility = 'visible';
        img.style.display = 'block';
        
        // 如果图片加载完成，添加loaded类
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', function() {
                this.classList.add('loaded');
                this.style.opacity = '1';
            });
            img.addEventListener('error', function() {
                // 即使加载失败也显示（SVG图片应该不会失败）
                this.style.opacity = '1';
                this.style.visibility = 'visible';
            });
        }
    });

    // 语言切换功能
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    const langText = langBtn?.querySelector('.lang-text');
    
    if (langBtn && langDropdown) {
        // 点击语言按钮切换下拉菜单
        langBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            langDropdown.classList.toggle('active');
        });

        // 点击语言选项
        const langOptions = langDropdown.querySelectorAll('.lang-option');
        langOptions.forEach(option => {
            option.addEventListener('click', function(e) {
                e.preventDefault();
                const lang = this.getAttribute('data-lang');
                if (typeof setLanguage === 'function') {
                    setLanguage(lang);
                    // 更新按钮显示
                    if (langText) {
                        langText.textContent = lang === 'en' ? 'EN' : '中文';
                    }
                }
                langDropdown.classList.remove('active');
            });
        });

        // 点击外部关闭下拉菜单
        document.addEventListener('click', function(e) {
            if (!langBtn.contains(e.target) && !langDropdown.contains(e.target)) {
                langDropdown.classList.remove('active');
            }
        });

        // 初始化语言按钮显示
        if (langText && typeof currentLang !== 'undefined') {
            langText.textContent = currentLang === 'en' ? 'EN' : '中文';
        }
    }
});

