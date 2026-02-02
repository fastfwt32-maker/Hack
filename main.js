/**
 * الملف الرئيسي للجافاسكريبت
 * كود احترافي بدون أخطاء
 */

// الانتظار حتى تحميل DOM بالكامل
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة جميع الوظائف
    initMenuToggle();
    initFormValidation();
    initSmoothScroll();
    initImageLazyLoading();
    initContactForm();
});

/**
 * تهيئة تبديل القائمة للجوال
 */
function initMenuToggle() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        
        // إغلاق القائمة عند النقر على رابط
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }
}

/**
 * تهيئة التحقق من صحة النماذج
 */
function initFormValidation() {
    const forms = document.querySelectorAll('form[novalidate]');
    
    forms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit);
        
        // التحقق أثناء الكتابة
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
        });
    });
}

/**
 * معالج إرسال النموذج
 */
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const isValid = validateForm(form);
    
    if (isValid) {
        submitForm(form);
    }
}

/**
 * التحقق من صحة النموذج بالكامل
 */
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    return isValid;
}

/**
 * التحقق من صحة حقل واحد
 */
function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    const errorElement = field.parentElement.querySelector('.error-message');
    
    let isValid = true;
    let errorMessage = '';
    
    // التحقق من الحقول المطلوبة
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'هذا الحقل مطلوب';
    }
    
    // التحقق من صحة البريد الإلكتروني
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'يرجى إدخال بريد إلكتروني صحيح';
        }
    }
    
    // عرض رسالة الخطأ أو إخفاؤها
    if (errorElement) {
        if (!isValid) {
            errorElement.textContent = errorMessage;
            errorElement.style.display = 'block';
            field.style.borderColor = '#e74c3c';
        } else {
            errorElement.style.display = 'none';
            field.style.borderColor = '#ddd';
        }
    }
    
    return isValid;
}

/**
 * مسح رسالة الخطأ عند الكتابة
 */
function clearFieldError(event) {
    const field = event.target;
    const errorElement = field.parentElement.querySelector('.error-message');
    
    if (errorElement) {
        errorElement.style.display = 'none';
        field.style.borderColor = '#ddd';
    }
}

/**
 * إرسال نموذج الاتصال
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            if (validateForm(contactForm)) {
                const formData = new FormData(contactForm);
                const formMessage = document.getElementById('formMessage');
                
                // محاكاة إرسال النموذج (في الواقع سيكون هناك طلب AJAX)
                setTimeout(() => {
                    contactForm.reset();
                    
                    if (formMessage) {
                        formMessage.textContent = 'تم إرسال رسالتك بنجاح! سنرد عليك في أقرب وقت.';
                        formMessage.className = 'form-message success';
                        formMessage.style.display = 'block';
                        
                        // إخفاء الرسالة بعد 5 ثواني
                        setTimeout(() => {
                            formMessage.style.display = 'none';
                        }, 5000);
                    }
                    
                    // إظهار تنبيه للنجاح
                    showAlert('تم إرسال رسالتك بنجاح!', 'success');
                }, 1000);
            }
        });
    }
}

/**
 * إرسال النموذج
 */
function submitForm(form) {
    // هنا يمكنك إضافة كود إرسال النموذج الحقيقي
    console.log('Form submitted:', {
        name: form.querySelector('#name')?.value,
        email: form.querySelector('#email')?.value,
        message: form.querySelector('#message')?.value
    });
    
    // إظهار رسالة النجاح
    showAlert('تم إرسال النموذج بنجاح!', 'success');
    form.reset();
}

/**
 * إظهار تنبيه
 */
function showAlert(message, type = 'info') {
    // إنشاء عنصر التنبيه
    const alertElement = document.createElement('div');
    alertElement.className = `alert alert-${type}`;
    alertElement.textContent = message;
    alertElement.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        animation: slideIn 0.3s ease;
    `;
    
    // إضافة إلى الصفحة
    document.body.appendChild(alertElement);
    
    // إزالة التنبيه بعد 5 ثواني
    setTimeout(() => {
        alertElement.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (alertElement.parentNode) {
                alertElement.parentNode.removeChild(alertElement);
            }
        }, 300);
    }, 5000);
    
    // إضافة أنماط الرسوم المتحركة
    if (!document.querySelector('#alert-styles')) {
        const style = document.createElement('style');
        style.id = 'alert-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

/**
 * تهيئة التمرير السلس
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(event) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                event.preventDefault();
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * تهيئة التحميل البطيء للصور
 */
function initImageLazyLoading() {
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

/**
 * دالة مساعدة لإضافة فئة active للروابط
 */
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * إدارة حالة التحميل
 */
function showLoading() {
    const loadingElement = document.createElement('div');
    loadingElement.id = 'loading';
    loadingElement.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
    `;
    loadingElement.innerHTML = `
        <div class="spinner"></div>
        <style>
            .spinner {
                width: 50px;
                height: 50px;
                border: 5px solid #f3f3f3;
                border-top: 5px solid #3498db;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        </style>
    `;
    
    document.body.appendChild(loadingElement);
}

function hideLoading() {
    const loadingElement = document.getElementById('loading');
    if (loadingElement) {
        loadingElement.remove();
    }
}

/**
 * التعامل مع الأخطاء بشكل آمن
 */
function safeExecute(callback, fallback = null) {
    try {
        return callback();
    } catch (error) {
        console.error('Error:', error);
        if (fallback) return fallback();
        return null;
    }
}

// تشغيل دالة setActiveNavLink عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', setActiveNavLink);

// إضافة حدث للتحميل
window.addEventListener('load', function() {
    // إخفاء أي عناصر تحميل
    const loadingElements = document.querySelectorAll('.loading');
    loadingElements.forEach(el => el.style.display = 'none');
});