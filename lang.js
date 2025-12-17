// 语言数据
const translations = {
    en: {
        // 导航栏
        nav: {
            home: "Home",
            about: "About Us",
            services: "Services",
            contact: "Contact",
            onlineConsultation: "Online Consultation"
        },
        // 首页
        home: {
            heroTitle: "Professional Integrity Future",
            heroSubtitle: "PROFESSIONAL · INTEGRITY · FUTURE",
            brandName: "Henghui Real Estate",
            learnServices: "Learn More",
            contactNow: "Contact Now",
            coreServices: "Core Services",
            realEstateBrokerage: "Real Estate Brokerage",
            realEstateDesc: "Professional real estate buying, selling, and leasing brokerage services, helping clients find ideal properties or suitable buyers/tenants.",
            realEstateItems: [
                "Property Sales & Purchase Agency",
                "Property Rental Services",
                "Property Valuation Consultation",
                "Transaction Processing"
            ],
            marketingPlanning: "Marketing Planning",
            marketingDesc: "Providing comprehensive marketing planning services for enterprises, formulating effective promotion strategies, and enhancing brand influence and market competitiveness.",
            marketingItems: [
                "Market Research & Analysis",
                "Brand Planning & Promotion",
                "Marketing Campaign Planning",
                "Digital Marketing Services"
            ],
            learnMore: "Learn More →",
            ourAdvantages: "Our Advantages",
            professionalTeam: "Professional Team",
            professionalTeamDesc: "We have an experienced professional team that provides comprehensive real estate brokerage services for you.",
            marketPlanning: "Market Planning",
            marketPlanningDesc: "Professional marketing planning capabilities to help you develop effective market promotion strategies.",
            integrityService: "Integrity Service",
            integrityServiceDesc: "Based on integrity, providing transparent and reliable service experience for customers.",
            efficientExecution: "Efficient Execution",
            efficientExecutionDesc: "Quick response to customer needs, efficient completion of various businesses, saving your time costs.",
            aboutHenghui: "About Henghui",
            aboutDesc: "Wenzhou Henghui Real Estate Marketing Planning Co., Ltd. was established in 2020 and is a company specializing in real estate brokerage and marketing planning services.",
            aboutDesc2: "We are committed to providing customers with high-quality real estate brokerage services and professional marketing planning solutions, with a professional, honest, and efficient service philosophy, helping customers succeed in real estate transactions and market promotion.",
            yearsExperience: "Years of Professional Experience",
            successCases: "Success Cases",
            clientSatisfaction: "Client Satisfaction"
        },
        // 关于我们
        about: {
            pageTitle: "About Us",
            pageSubtitle: "Learn about Wenzhou Henghui Real Estate Marketing Planning Co., Ltd.",
            companyProfile: "Company Profile",
            companyDesc: "Wenzhou Henghui Real Estate Marketing Planning Co., Ltd. was established on May 18, 2020, and is a limited liability company specializing in real estate brokerage and marketing planning services. Since its establishment, the company has always adhered to the service philosophy of 'professional, honest, and efficient', providing customers with high-quality real estate brokerage services and professional marketing planning solutions.",
            companyDesc2: "We have an experienced and highly professional team committed to creating value for customers and helping them succeed in real estate transactions and market promotion.",
            companyInfo: "Company Information",
            companyName: "Company Name:",
            companyType: "Company Type:",
            legalRepresentative: "Legal Representative:",
            registeredCapital: "Registered Capital:",
            establishedDate: "Established Date:",
            businessTerm: "Business Term:",
            registeredAddress: "Registered Address:",
            businessScope: "Business Scope",
            generalProjects: "General Projects:",
            marketingPlanning: "Marketing Planning",
            realEstateBrokerage: "Real Estate Brokerage",
            note: "(Except for projects that must be approved according to law, conduct business activities independently with a business license)",
            ourMission: "Our Mission",
            missionDesc: "To provide professional, honest, and efficient real estate brokerage and marketing planning services to customers, and become a trusted partner for customers.",
            ourVision: "Our Vision",
            visionDesc: "To become a leading real estate brokerage and marketing planning service provider in Wenzhou, creating greater value for customers.",
            coreValues: "Core Values",
            professional: "Professional",
            professionalDesc: "Possessing professional knowledge and skills to provide high-quality services to customers",
            integrity: "Integrity",
            integrityDesc: "Treating people with sincerity, keeping promises, and building long-term trust relationships",
            efficient: "Efficient",
            efficientDesc: "Quick response, efficient execution, saving time costs for customers",
            innovation: "Innovation",
            innovationDesc: "Continuous learning, continuous innovation, improving service quality and level"
        },
        // 服务介绍
        services: {
            pageTitle: "Services",
            pageSubtitle: "Professional Real Estate Brokerage and Marketing Planning Services",
            realEstateService: "Real Estate Brokerage Services",
            realEstateIntro: "We provide comprehensive real estate brokerage services to help customers successfully complete property transactions. Whether buying, selling, or leasing, we can provide you with professional guidance and quality services.",
            mainServices: "Main Service Content:",
            salesAgency: "Property Sales & Purchase Agency",
            salesItems: [
                "Property Information Collection & Publishing",
                "Client Needs Matching",
                "Property Viewing Accompaniment",
                "Price Negotiation Assistance",
                "Transaction Process Guidance"
            ],
            rentalServices: "Property Rental Services",
            rentalItems: [
                "Rental Property Information",
                "Tenant Screening & Recommendation",
                "Lease Contract Drafting & Review",
                "Rent Assessment Advice",
                "Post-Rental Services"
            ],
            valuationConsultation: "Property Valuation Consultation",
            valuationItems: [
                "Property Market Value Assessment",
                "Investment Value Analysis",
                "Regional Market Research",
                "Price Trend Forecasting"
            ],
            transactionProcessing: "Transaction Processing",
            transactionItems: [
                "Property Transfer Procedures",
                "Tax Calculation & Payment Guidance",
                "Loan Application Assistance",
                "Related Certificate Processing"
            ],
            marketingService: "Marketing Planning Services",
            marketingIntro: "We provide professional marketing planning services for enterprises, helping clients enhance brand influence, expand market share, and achieve business growth through in-depth market analysis and innovative marketing strategies.",
            marketResearch: "Market Research & Analysis",
            researchItems: [
                "Industry Market Research",
                "Competitor Analysis",
                "Target Customer Profiling",
                "Market Trend Forecasting",
                "SWOT Analysis Report"
            ],
            brandPlanning: "Brand Planning & Promotion",
            brandItems: [
                "Brand Positioning Strategy",
                "Brand Image Design",
                "Brand Communication Plan",
                "Brand Value Enhancement"
            ],
            campaignPlanning: "Marketing Campaign Planning",
            campaignItems: [
                "Campaign Design",
                "Campaign Execution Management",
                "Effect Evaluation & Analysis",
                "Online & Offline Integrated Marketing"
            ],
            digitalMarketing: "Digital Marketing Services",
            digitalItems: [
                "Website Construction & Optimization",
                "Social Media Operations",
                "Search Engine Marketing (SEM)",
                "Content Marketing Planning",
                "Data Analysis & Optimization"
            ],
            needOurService: "Need Our Services?",
            contactUs: "Contact us and we will provide you with professional consultation and customized service solutions",
            contactNow: "Contact Now"
        },
        // 联系我们
        contact: {
            pageTitle: "Contact Us",
            pageSubtitle: "We look forward to cooperating with you",
            companyInfo: "Company Information",
            companyName: "Company Name",
            registeredAddress: "Registered Address",
            legalRepresentative: "Legal Representative",
            establishedDate: "Established Date",
            businessTerm: "Business Term",
            onlineConsultation: "Online Consultation",
            formInstruction: "Please fill out the form below, and we will contact you as soon as possible",
            name: "Name",
            phone: "Contact Phone",
            email: "Email",
            serviceType: "Consultation Business",
            selectService: "Please select",
            realEstate: "Real Estate Brokerage",
            marketing: "Marketing Planning",
            other: "Other",
            message: "Message Content",
            submit: "Submit Consultation",
            businessHours: "Business Hours",
            weekdays: "Monday to Friday: 9:00 - 18:00",
            saturday: "Saturday: 9:00 - 17:00",
            sunday: "Sunday: Closed",
            note: "If you need to consult at other times, please leave a message through the online form, and we will reply as soon as possible."
        },
        // 页脚
        footer: {
            aboutHenghui: "About Henghui",
            companyProfile: "Company Profile",
            brandPhilosophy: "Brand Philosophy",
            services: "Services",
            contact: "Contact",
            privacy: "Privacy & Data Protection",
            serviceProjects: "Service Projects",
            realEstateBrokerage: "Real Estate Brokerage",
            marketingPlanning: "Marketing Planning",
            propertyValuation: "Property Valuation Consultation",
            transactionProcessing: "Transaction Processing",
            news: "News",
            industryNews: "Industry News",
            companyNews: "Company News",
            marketAnalysis: "Market Analysis",
            legalInfo: "Legal Information",
            privacyPolicy: "Privacy Policy",
            termsOfService: "Terms of Service",
            legalStatement: "Legal Statement",
            contactInfo: "Contact Information",
            address: "Address: Taishun County, Wenzhou City, Zhejiang Province",
            addressDetail: "Room 303, No. 480 Chengbei Road, Luoyang Town",
            onlineConsultation: "Online Consultation",
            copyright: "Copyright © Wenzhou Henghui Real Estate Marketing Planning Co., Ltd. All Rights Reserved",
            legalStatement: "Legal Statement",
            privacyProtection: "Privacy Protection"
        }
    },
    zh: {
        // 导航栏
        nav: {
            home: "首页",
            about: "关于我们",
            services: "服务介绍",
            contact: "联系我们",
            onlineConsultation: "在线咨询"
        },
        // 首页
        home: {
            heroTitle: "专业 诚信 未来",
            heroSubtitle: "PROFESSIONAL · INTEGRITY · FUTURE",
            brandName: "恒汇房产",
            learnServices: "了解服务",
            contactNow: "立即咨询",
            coreServices: "核心服务",
            realEstateBrokerage: "房地产经纪",
            realEstateDesc: "专业的房地产买卖、租赁等经纪服务，帮助客户找到理想的房产或合适的买家租客。",
            realEstateItems: [
                "房产买卖中介",
                "房屋租赁服务",
                "房产评估咨询",
                "交易手续办理"
            ],
            marketingPlanning: "市场营销策划",
            marketingDesc: "为企业提供全方位的市场营销策划服务，制定有效的推广策略，提升品牌影响力和市场竞争力。",
            marketingItems: [
                "市场调研分析",
                "品牌策划推广",
                "营销活动策划",
                "数字营销服务"
            ],
            learnMore: "了解更多 →",
            ourAdvantages: "我们的优势",
            professionalTeam: "专业团队",
            professionalTeamDesc: "拥有经验丰富的专业团队，为您提供全方位的房地产经纪服务",
            marketPlanning: "市场策划",
            marketPlanningDesc: "专业的市场营销策划能力，帮助您制定有效的市场推广策略",
            integrityService: "诚信服务",
            integrityServiceDesc: "以诚信为本，为客户提供透明、可靠的服务体验",
            efficientExecution: "高效执行",
            efficientExecutionDesc: "快速响应客户需求，高效完成各项业务，节省您的时间成本",
            aboutHenghui: "关于恒汇",
            aboutDesc: "温州恒汇房产营销策划有限公司成立于2020年，是一家专业从事房地产经纪和市场营销策划服务的公司。",
            aboutDesc2: "我们致力于为客户提供优质的房地产经纪服务和专业的市场营销策划方案，以专业、诚信、高效的服务理念，助力客户在房地产交易和市场推广中取得成功。",
            yearsExperience: "年专业经验",
            successCases: "成功案例",
            clientSatisfaction: "客户满意度"
        },
        // 关于我们
        about: {
            pageTitle: "关于我们",
            pageSubtitle: "了解温州恒汇房产营销策划有限公司",
            companyProfile: "公司简介",
            companyDesc: "温州恒汇房产营销策划有限公司成立于2020年5月18日，是一家专业从事房地产经纪和市场营销策划服务的有限责任公司。公司自成立以来，始终秉承"专业、诚信、高效"的服务理念，为客户提供优质的房地产经纪服务和专业的市场营销策划方案。",
            companyDesc2: "我们拥有一支经验丰富、专业素质高的团队，致力于为客户创造价值，助力客户在房地产交易和市场推广中取得成功。",
            companyInfo: "公司信息",
            companyName: "公司名称：",
            companyType: "公司类型：",
            legalRepresentative: "法定代表人：",
            registeredCapital: "注册资本：",
            establishedDate: "成立日期：",
            businessTerm: "营业期限：",
            registeredAddress: "注册地址：",
            businessScope: "经营范围",
            generalProjects: "一般项目：",
            marketingPlanning: "市场营销策划",
            realEstateBrokerage: "房地产经纪",
            note: "（除依法须经批准的项目外，凭营业执照依法自主开展经营活动）",
            ourMission: "我们的使命",
            missionDesc: "为客户提供专业、诚信、高效的房地产经纪和市场营销策划服务，成为客户值得信赖的合作伙伴。",
            ourVision: "我们的愿景",
            visionDesc: "成为温州地区领先的房地产经纪和市场营销策划服务提供商，为客户创造更大价值。",
            coreValues: "核心价值观",
            professional: "专业",
            professionalDesc: "拥有专业的知识和技能，为客户提供高质量的服务",
            integrity: "诚信",
            integrityDesc: "以诚待人，信守承诺，建立长期信任关系",
            efficient: "高效",
            efficientDesc: "快速响应，高效执行，为客户节省时间成本",
            innovation: "创新",
            innovationDesc: "不断学习，持续创新，提升服务质量和水平"
        },
        // 服务介绍
        services: {
            pageTitle: "服务介绍",
            pageSubtitle: "专业的房地产经纪与市场营销策划服务",
            realEstateService: "房地产经纪服务",
            realEstateIntro: "我们提供全方位的房地产经纪服务，帮助客户顺利完成房产交易，无论是买卖还是租赁，我们都能为您提供专业的指导和优质的服务。",
            mainServices: "主要服务内容：",
            salesAgency: "房产买卖中介",
            salesItems: [
                "房源信息收集与发布",
                "客户需求匹配",
                "看房陪同服务",
                "价格谈判协助",
                "交易流程指导"
            ],
            rentalServices: "房屋租赁服务",
            rentalItems: [
                "租赁房源信息提供",
                "租客筛选与推荐",
                "租赁合同起草与审核",
                "租金评估建议",
                "租赁后续服务"
            ],
            valuationConsultation: "房产评估咨询",
            valuationItems: [
                "房产市场价值评估",
                "投资价值分析",
                "区域市场调研",
                "价格趋势预测"
            ],
            transactionProcessing: "交易手续办理",
            transactionItems: [
                "产权过户手续",
                "税费计算与缴纳指导",
                "贷款申请协助",
                "相关证件办理"
            ],
            marketingService: "市场营销策划服务",
            marketingIntro: "我们为企业提供专业的市场营销策划服务，通过深入的市场分析和创新的营销策略，帮助客户提升品牌影响力，扩大市场份额，实现业务增长。",
            marketResearch: "市场调研分析",
            researchItems: [
                "行业市场调研",
                "竞争对手分析",
                "目标客户画像",
                "市场趋势预测",
                "SWOT分析报告"
            ],
            brandPlanning: "品牌策划推广",
            brandItems: [
                "品牌定位策略",
                "品牌形象设计",
                "品牌传播方案",
                "品牌价值提升"
            ],
            campaignPlanning: "营销活动策划",
            campaignItems: [
                "活动方案设计",
                "活动执行管理",
                "效果评估分析",
                "线上线下整合营销"
            ],
            digitalMarketing: "数字营销服务",
            digitalItems: [
                "网站建设与优化",
                "社交媒体运营",
                "搜索引擎营销（SEM）",
                "内容营销策划",
                "数据分析与优化"
            ],
            needOurService: "需要我们的服务？",
            contactUs: "请联系我们，我们将为您提供专业的咨询和定制化的服务方案",
            contactNow: "立即咨询"
        },
        // 联系我们
        contact: {
            pageTitle: "联系我们",
            pageSubtitle: "我们期待与您合作",
            companyInfo: "公司信息",
            companyName: "公司名称",
            registeredAddress: "注册地址",
            legalRepresentative: "法定代表人",
            establishedDate: "成立日期",
            businessTerm: "营业期限",
            onlineConsultation: "在线咨询",
            formInstruction: "请填写以下表单，我们会尽快与您联系",
            name: "姓名",
            phone: "联系电话",
            email: "电子邮箱",
            serviceType: "咨询业务",
            selectService: "请选择",
            realEstate: "房地产经纪",
            marketing: "市场营销策划",
            other: "其他",
            message: "留言内容",
            submit: "提交咨询",
            businessHours: "营业时间",
            weekdays: "周一至周五：9:00 - 18:00",
            saturday: "周六：9:00 - 17:00",
            sunday: "周日：休息",
            note: "如需其他时间咨询，请通过在线表单留言，我们会尽快回复。"
        },
        // 页脚
        footer: {
            aboutHenghui: "关于恒汇",
            companyProfile: "公司简介",
            brandPhilosophy: "品牌理念",
            services: "服务介绍",
            contact: "联系我们",
            privacy: "隐私及数据保护",
            serviceProjects: "服务项目",
            realEstateBrokerage: "房地产经纪",
            marketingPlanning: "市场营销策划",
            propertyValuation: "房产评估咨询",
            transactionProcessing: "交易手续办理",
            news: "新闻资讯",
            industryNews: "行业动态",
            companyNews: "公司新闻",
            marketAnalysis: "市场分析",
            legalInfo: "法律信息",
            privacyPolicy: "隐私政策",
            termsOfService: "服务条款",
            legalStatement: "法律声明",
            contactInfo: "联系方式",
            address: "地址：浙江省温州市泰顺县",
            addressDetail: "罗阳镇城北路480号303室",
            onlineConsultation: "在线咨询",
            copyright: "Copyright © 温州恒汇房产营销策划有限公司 版权所有",
            legalStatement: "法律声明",
            privacyProtection: "隐私保护"
        }
    }
};

// 语言切换功能
let currentLang = localStorage.getItem('language') || 'en'; // 默认英文

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    
    // 更新所有带有 data-i18n 属性的元素
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const keys = key.split('.');
        let value = translations[lang];
        
        for (let k of keys) {
            value = value[k];
        }
        
        if (value !== undefined) {
            if (element.tagName === 'INPUT' && element.type === 'submit') {
                element.value = value;
            } else if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = value;
            } else {
                element.textContent = value;
            }
        }
    });
    
    // 更新选项列表
    updateSelectOptions(lang);
    
    // 更新列表项
    updateListItems(lang);
}

function updateSelectOptions(lang) {
    // 更新服务类型选择框
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
        const options = serviceSelect.querySelectorAll('option');
        if (options.length >= 4) {
            options[0].textContent = translations[lang].contact.selectService;
            options[1].textContent = translations[lang].contact.realEstate;
            options[2].textContent = translations[lang].contact.marketing;
            options[3].textContent = translations[lang].contact.other;
        }
    }
    
    // 更新所有带有 data-i18n 属性的 option 元素
    document.querySelectorAll('option[data-i18n]').forEach(option => {
        const key = option.getAttribute('data-i18n');
        const keys = key.split('.');
        let value = translations[lang];
        
        for (let k of keys) {
            value = value[k];
        }
        
        if (value !== undefined) {
            option.textContent = value;
        }
    });
}

function updateListItems(lang) {
    // 更新服务列表项
    document.querySelectorAll('[data-i18n-list]').forEach(element => {
        const key = element.getAttribute('data-i18n-list');
        const keys = key.split('.');
        let value = translations[lang];
        
        for (let k of keys) {
            value = value[k];
        }
        
        if (Array.isArray(value)) {
            element.innerHTML = '';
            value.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                element.appendChild(li);
            });
        }
    });
}

// 初始化语言
document.addEventListener('DOMContentLoaded', function() {
    setLanguage(currentLang);
    
    // 更新语言按钮显示
    const langText = document.querySelector('.lang-text');
    if (langText) {
        langText.textContent = currentLang === 'en' ? 'EN' : '中文';
    }
});

