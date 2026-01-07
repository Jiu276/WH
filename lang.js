// 语言数据
const translations = {
    en: {
        // 导航栏
        nav: {
            logoShort: "HH",
            logoFull: "Henghui Real Estate",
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
            copyright: "© 2025 Wenzhou Henghui Real Estate Marketing Planning Co., Ltd.",
            companyTagline: "Your Real Estate Service Expert",
            privacyPolicyLink: "Privacy Policy",
            termsOfServiceLink: "Terms of Service",
            legalStatement: "Legal Statement",
            privacyProtection: "Privacy Protection"
        },
        // 隐私政策
        privacy: {
            pageTitle: "Privacy Policy",
            lastUpdated: "Last Updated: 2024",
            introduction: "Introduction",
            introductionText: "Wenzhou Henghui Real Estate Marketing Planning Co., Ltd. (hereinafter referred to as 'we' or 'company') values user privacy protection. This privacy policy explains how we collect, use, store, and protect your personal information. By using our website and services, you agree to the terms of this privacy policy.",
            informationCollection: "Information Collection",
            informationTypes: "Types of Information We Collect",
            personalInfo: "Personal Information:",
            personalInfoDesc: "Including but not limited to name, contact phone number, email address, etc.",
            businessInfo: "Business Information:",
            businessInfoDesc: "Business needs and related information you provide through consultation forms",
            technicalInfo: "Technical Information:",
            technicalInfoDesc: "Automatically collected information including IP address, browser type, access time, etc.",
            collectionMethods: "Information Collection Methods",
            activeProvision: "Information you actively provide (such as filling out consultation forms)",
            automaticCollection: "Information automatically collected through website technology (such as Cookies)",
            informationUse: "Information Use",
            informationUseText: "We use the collected information for the following purposes:",
            provideServices: "Provide and improve our services",
            respondInquiries: "Respond to your inquiries and requests",
            communicate: "Communicate with you regarding business matters",
            analyzeUsage: "Analyze website usage and optimize user experience",
            complyLaws: "Comply with legal and regulatory requirements",
            informationSharing: "Information Sharing and Disclosure",
            sharingText: "We promise not to sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:",
            explicitConsent: "With your explicit consent",
            legalRequirement: "As required by laws and regulations or judicial authorities",
            protectRights: "To protect our rights, property, or safety",
            serviceProviders: "Sharing with our service providers (under confidentiality agreements)",
            informationSecurity: "Information Security",
            securityText: "We take reasonable technical and administrative measures to protect the security of your personal information and prevent unauthorized access, use, disclosure, modification, or destruction. However, please note that no method of internet transmission is completely secure, and we cannot guarantee absolute security of information.",
            cookiesUse: "Cookies Use",
            cookiesText: "Our website may use Cookies to improve user experience. You can manage Cookies through browser settings, but this may affect the normal use of website functions.",
            yourRights: "Your Rights",
            rightsText: "According to relevant laws and regulations, you have the right to:",
            accessInfo: "Access your personal information",
            correctInfo: "Correct inaccurate personal information",
            deleteInfo: "Request deletion of your personal information",
            withdrawConsent: "Withdraw consent",
            complain: "File complaints or reports",
            minorProtection: "Minor Protection",
            minorText: "Our services are primarily aimed at adults. If you are a minor, please use our services with the consent and guidance of a guardian.",
            policyUpdate: "Privacy Policy Updates",
            updateText: "We may update this privacy policy from time to time. Updated policies will be published on the website with the 'Last Updated' date updated. Continued use of our services indicates your acceptance of the updated policy.",
            contactUs: "Contact Us",
            contactText: "If you have any questions, comments, or requests regarding this privacy policy, please contact us through:",
            companyName: "Company Name:",
            address: "Address:",
            contactLink: "You can also contact us through the",
            contactPage: "Contact Us",
            contactPageLink: "page on the website"
        },
        // 服务条款
        terms: {
            pageTitle: "Terms of Service",
            lastUpdated: "Last Updated: 2024",
            acceptTerms: "Acceptance of Terms",
            acceptText: "Welcome to the official website of Wenzhou Henghui Real Estate Marketing Planning Co., Ltd. (hereinafter referred to as 'we' or 'company'). By using this website, you agree to comply with these terms of service. If you do not agree to these terms, please do not use this website.",
            companyInfo: "Company Information",
            companyName: "Company Name:",
            companyType: "Company Type:",
            registeredAddress: "Registered Address:",
            establishedDate: "Established Date:",
            serviceScope: "Service Scope",
            serviceText: "We provide the following services:",
            realEstateBrokerage: "Real Estate Brokerage:",
            realEstateServices: "Including property sales and purchase agency, property rental services, property valuation consultation, transaction processing, etc.",
            marketingPlanning: "Marketing Planning:",
            marketingServices: "Including market research and analysis, brand planning and promotion, marketing campaign planning, digital marketing services, etc.",
            serviceAgreement: "Specific service content is subject to the service agreement signed by both parties.",
            websiteUse: "Website Use",
            usePermission: "Use Permission",
            useRules: "You have the right to access and use this website, but must comply with the following regulations:",
            noIllegal: "Do not use the website for any illegal activities",
            noInterference: "Do not interfere with or disrupt the normal operation of the website",
            noUnauthorized: "Do not access any part of the website without authorization",
            noCopy: "Do not copy, modify, or disseminate website content (unless explicitly authorized)",
            userResponsibility: "User Responsibility",
            responsibilityText: "You are responsible for the authenticity and accuracy of the information you provide through this website. We are not responsible for the information you provide.",
            intellectualProperty: "Intellectual Property",
            ipText: "All content on this website, including but not limited to text, images, logos, designs, etc., is protected by intellectual property laws. Without our written permission, it may not be copied, disseminated, or used for commercial purposes.",
            disclaimer: "Disclaimer",
            disclaimerText: "We strive to ensure the accuracy and completeness of website information, but do not guarantee:",
            noAbsoluteAccuracy: "Absolute accuracy, completeness, or currency of website information",
            noInterruption: "That the website will not be interrupted or have errors",
            noSecurity: "The security of the website",
            riskText: "The risk of using this website is borne by you. We are not responsible for any direct or indirect losses arising from the use or inability to use this website.",
            serviceAgreementTitle: "Service Agreement",
            agreementText: "The information on this website is for reference only. Actual service content, prices, terms, etc. are subject to the formal service agreement signed by both parties. We reserve the right to modify service content, prices, and terms at any time.",
            thirdPartyLinks: "Third-Party Links",
            linksText: "This website may contain links to third-party websites. We are not responsible for the content, privacy policies, or services of third-party websites. The risk of accessing third-party websites is borne by you.",
            privacyProtection: "Privacy Protection",
            privacyText: "We value your privacy protection. For information on how we collect, use, and protect your personal information, please refer to our",
            privacyPolicy: "Privacy Policy",
            serviceChanges: "Service Changes and Termination",
            changesText: "We reserve the right to modify, suspend, or terminate website services at any time without prior notice. We are not responsible for any losses caused by service changes or termination.",
            applicableLaw: "Applicable Law",
            lawText: "These terms of service are governed by the laws of the People's Republic of China. Any disputes arising from these terms shall be resolved through friendly consultation; if consultation fails, either party may file a lawsuit with the people's court with jurisdiction in the company's registered location.",
            termsModification: "Terms Modification",
            modificationText: "We may update these terms of service from time to time. Updated terms will be published on the website with the 'Last Updated' date updated. Continued use of this website indicates your acceptance of the updated terms.",
            contactUs: "Contact Us",
            contactText: "If you have any questions about these terms of service, please contact us through:",
            contactLink: "You can also contact us through the",
            contactPage: "Contact Us",
            contactPageLink: "page on the website"
        }
    },
    zh: {
        // 导航栏
        nav: {
            logoShort: "恒汇",
            logoFull: "恒汇房产",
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
            companyDesc: "温州恒汇房产营销策划有限公司成立于2020年5月18日，是一家专业从事房地产经纪和市场营销策划服务的有限责任公司。公司自成立以来，始终秉承\"专业、诚信、高效\"的服务理念，为客户提供优质的房地产经纪服务和专业的市场营销策划方案。",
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
            copyright: "© 2025 温州恒汇房产营销策划有限公司",
            companyTagline: "您的房产服务专家",
            privacyPolicyLink: "隐私政策",
            termsOfServiceLink: "服务条款",
            legalStatement: "法律声明",
            privacyProtection: "隐私保护"
        },
        // 隐私政策
        privacy: {
            pageTitle: "隐私政策",
            lastUpdated: "最后更新日期：2024年",
            introduction: "1. 引言",
            introductionText: "温州恒汇房产营销策划有限公司（以下简称\"我们\"或\"公司\"）重视用户的隐私保护。本隐私政策说明了我们如何收集、使用、存储和保护您的个人信息。使用我们的网站和服务，即表示您同意本隐私政策的条款。",
            informationCollection: "2. 信息收集",
            informationTypes: "2.1 我们收集的信息类型",
            personalInfo: "个人信息：",
            personalInfoDesc: "包括但不限于姓名、联系电话、电子邮箱地址等",
            businessInfo: "业务信息：",
            businessInfoDesc: "您通过咨询表单提供的业务需求和相关信息",
            technicalInfo: "技术信息：",
            technicalInfoDesc: "包括IP地址、浏览器类型、访问时间等自动收集的信息",
            collectionMethods: "2.2 信息收集方式",
            activeProvision: "您主动提供的信息（如填写咨询表单）",
            automaticCollection: "通过网站技术自动收集的信息（如Cookies）",
            informationUse: "3. 信息使用",
            informationUseText: "我们使用收集的信息用于以下目的：",
            provideServices: "提供和改善我们的服务",
            respondInquiries: "响应您的咨询和请求",
            communicate: "与您沟通业务相关事宜",
            analyzeUsage: "分析网站使用情况，优化用户体验",
            complyLaws: "遵守法律法规要求",
            informationSharing: "4. 信息共享与披露",
            sharingText: "我们承诺不会向第三方出售、交易或出租您的个人信息。在以下情况下，我们可能会共享您的信息：",
            explicitConsent: "获得您的明确同意",
            legalRequirement: "法律法规要求或司法机关要求",
            protectRights: "保护我们的权利、财产或安全",
            serviceProviders: "与我们的服务提供商共享（在保密协议约束下）",
            informationSecurity: "5. 信息安全",
            securityText: "我们采取合理的技术和管理措施来保护您的个人信息安全，防止未经授权的访问、使用、披露、修改或销毁。但请注意，任何互联网传输方式都不是完全安全的，我们无法保证信息的绝对安全。",
            cookiesUse: "6. Cookies使用",
            cookiesText: "我们的网站可能使用Cookies来改善用户体验。您可以通过浏览器设置管理Cookies，但这可能影响网站功能的正常使用。",
            yourRights: "7. 您的权利",
            rightsText: "根据相关法律法规，您有权：",
            accessInfo: "访问您的个人信息",
            correctInfo: "更正不准确的个人信息",
            deleteInfo: "要求删除您的个人信息",
            withdrawConsent: "撤回同意",
            complain: "投诉或举报",
            minorProtection: "8. 未成年人保护",
            minorText: "我们的服务主要面向成年人。如果您是未成年人，请在监护人同意和指导下使用我们的服务。",
            policyUpdate: "9. 隐私政策更新",
            updateText: "我们可能会不定期更新本隐私政策。更新后的政策将在网站上公布，并更新\"最后更新日期\"。继续使用我们的服务即表示您接受更新后的政策。",
            contactUs: "10. 联系我们",
            contactText: "如果您对本隐私政策有任何疑问、意见或请求，请通过以下方式联系我们：",
            companyName: "公司名称：",
            address: "地址：",
            contactLink: "您可以通过网站上的",
            contactPage: "联系我们",
            contactPageLink: "页面与我们取得联系"
        },
        // 服务条款
        terms: {
            pageTitle: "服务条款",
            lastUpdated: "最后更新日期：2024年",
            acceptTerms: "1. 接受条款",
            acceptText: "欢迎访问温州恒汇房产营销策划有限公司（以下简称\"我们\"或\"公司\"）的官方网站。使用本网站即表示您同意遵守本服务条款。如果您不同意这些条款，请勿使用本网站。",
            companyInfo: "2. 公司信息",
            companyName: "公司名称：",
            companyType: "公司类型：",
            registeredAddress: "注册地址：",
            establishedDate: "成立日期：",
            serviceScope: "3. 服务范围",
            serviceText: "我们提供以下服务：",
            realEstateBrokerage: "房地产经纪：",
            realEstateServices: "包括房产买卖中介、房屋租赁服务、房产评估咨询、交易手续办理等",
            marketingPlanning: "市场营销策划：",
            marketingServices: "包括市场调研分析、品牌策划推广、营销活动策划、数字营销服务等",
            serviceAgreement: "具体服务内容以双方签署的服务协议为准。",
            websiteUse: "4. 网站使用",
            usePermission: "4.1 使用权限",
            useRules: "您有权访问和使用本网站，但必须遵守以下规定：",
            noIllegal: "不得使用网站进行任何非法活动",
            noInterference: "不得干扰或破坏网站的正常运行",
            noUnauthorized: "不得未经授权访问网站的任何部分",
            noCopy: "不得复制、修改或传播网站内容（除非获得明确授权）",
            userResponsibility: "4.2 用户责任",
            responsibilityText: "您对通过本网站提供的信息的真实性、准确性负责。我们不对您提供的信息承担责任。",
            intellectualProperty: "5. 知识产权",
            ipText: "本网站的所有内容，包括但不限于文字、图片、标识、设计等，均受知识产权法保护。未经我们书面许可，不得复制、传播或用于商业目的。",
            disclaimer: "6. 免责声明",
            disclaimerText: "我们尽力确保网站信息的准确性和完整性，但不保证：",
            noAbsoluteAccuracy: "网站信息的绝对准确、完整或最新",
            noInterruption: "网站不会中断或出现错误",
            noSecurity: "网站的安全性",
            riskText: "使用本网站的风险由您自行承担。我们不对因使用或无法使用本网站而产生的任何直接或间接损失承担责任。",
            serviceAgreementTitle: "7. 服务协议",
            agreementText: "本网站上的信息仅供参考。实际服务内容、价格、条款等以双方签署的正式服务协议为准。我们保留随时修改服务内容、价格和条款的权利。",
            thirdPartyLinks: "8. 第三方链接",
            linksText: "本网站可能包含指向第三方网站的链接。我们不对第三方网站的内容、隐私政策或服务负责。访问第三方网站的风险由您自行承担。",
            privacyProtection: "9. 隐私保护",
            privacyText: "我们重视您的隐私保护。有关我们如何收集、使用和保护您的个人信息，请参阅我们的",
            privacyPolicy: "隐私政策",
            serviceChanges: "10. 服务变更与终止",
            changesText: "我们保留随时修改、暂停或终止网站服务的权利，无需提前通知。我们不对因服务变更或终止而造成的任何损失承担责任。",
            applicableLaw: "11. 适用法律",
            lawText: "本服务条款受中华人民共和国法律管辖。因本条款引起的任何争议，双方应友好协商解决；协商不成的，可向公司注册地有管辖权的人民法院提起诉讼。",
            termsModification: "12. 条款修改",
            modificationText: "我们可能会不定期更新本服务条款。更新后的条款将在网站上公布，并更新\"最后更新日期\"。继续使用本网站即表示您接受更新后的条款。",
            contactUs: "13. 联系我们",
            contactText: "如果您对本服务条款有任何疑问，请通过以下方式联系我们：",
            contactLink: "您也可以通过网站上的",
            contactPage: "联系我们",
            contactPageLink: "页面与我们取得联系"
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
        if (!key) return;
        
        const keys = key.split('.');
        let value = translations[lang];
        
        // 遍历嵌套的键
        for (let k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = value[k];
            } else {
                value = undefined;
                break;
            }
        }
        
        if (value !== undefined) {
            if (element.tagName === 'INPUT') {
                if (element.type === 'submit' || element.type === 'button') {
                    element.value = value;
                } else {
                    element.placeholder = value;
                }
            } else if (element.tagName === 'TEXTAREA') {
                element.placeholder = value;
            } else if (element.tagName === 'OPTION') {
                element.textContent = value;
            } else {
                // 对于其他元素（包括 h1, h2, h3, p, span, a 等），更新文本内容
                element.textContent = value;
            }
        }
    });
    
    // 更新选项列表
    updateSelectOptions(lang);
    
    // 更新列表项
    updateListItems(lang);
    
    // 更新页面标题和meta描述
    updatePageMeta(lang);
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
        if (!key) return;
        
        const keys = key.split('.');
        let value = translations[lang];
        
        for (let k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = value[k];
            } else {
                value = undefined;
                break;
            }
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

function updatePageMeta(lang) {
    // 根据当前页面更新标题和meta描述
    const path = window.location.pathname;
    const filename = path.split('/').pop() || 'index.html';
    
    if (filename === 'index.html' || filename === '' || filename === 'index.html') {
        document.title = lang === 'en' 
            ? 'Wenzhou Henghui Real Estate Marketing Planning Co., Ltd. - Home'
            : '温州恒汇房产营销策划有限公司 - 首页';
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.content = lang === 'en'
                ? 'Wenzhou Henghui Real Estate Marketing Planning Co., Ltd. - Professional real estate brokerage and marketing planning services'
                : '温州恒汇房产营销策划有限公司 - 专业的房地产经纪和市场营销策划服务';
        }
    } else if (filename === 'about.html') {
        document.title = lang === 'en'
            ? 'About Us - Wenzhou Henghui Real Estate Marketing Planning Co., Ltd.'
            : '关于我们 - 温州恒汇房产营销策划有限公司';
    } else if (filename === 'services.html') {
        document.title = lang === 'en'
            ? 'Services - Wenzhou Henghui Real Estate Marketing Planning Co., Ltd.'
            : '服务介绍 - 温州恒汇房产营销策划有限公司';
    } else if (filename === 'contact.html') {
        document.title = lang === 'en'
            ? 'Contact Us - Wenzhou Henghui Real Estate Marketing Planning Co., Ltd.'
            : '联系我们 - 温州恒汇房产营销策划有限公司';
    } else if (filename === 'privacy.html') {
        document.title = lang === 'en'
            ? 'Privacy Policy - Wenzhou Henghui Real Estate Marketing Planning Co., Ltd.'
            : '隐私政策 - 温州恒汇房产营销策划有限公司';
    } else if (filename === 'terms.html') {
        document.title = lang === 'en'
            ? 'Terms of Service - Wenzhou Henghui Real Estate Marketing Planning Co., Ltd.'
            : '服务条款 - 温州恒汇房产营销策划有限公司';
    }
}

// 初始化语言和语言切换功能
document.addEventListener('DOMContentLoaded', function() {
    // 先设置语言
    setLanguage(currentLang);
    
    // 语言切换按钮功能
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    const langText = langBtn?.querySelector('.lang-text');
    
    if (langBtn && langDropdown) {
        // 更新语言按钮显示
        if (langText) {
            langText.textContent = currentLang === 'en' ? 'EN' : '中文';
        }
        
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
                setLanguage(lang);
                
                // 更新按钮显示
                if (langText) {
                    langText.textContent = lang === 'en' ? 'EN' : '中文';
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
    }
});

