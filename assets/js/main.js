const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navigation = document.querySelector(".main-nav");
const navigationLinks = document.querySelectorAll(".main-nav a");
const languageSwitch = document.querySelector(".language-switch");
const currentYear = document.querySelector("#current-year");


function updateHeader() {
    if (window.scrollY > 16) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
}


if (navToggle && navigation) {
    navToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");

        navToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });
}


navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navigation?.classList.remove("open");

        navToggle?.setAttribute(
            "aria-expanded",
            "false"
        );
    });
});


if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/*
 * Portfolio language layer
 * English is the default public language.
 * Arabic activates full RTL presentation.
 */

const translations = {
    en: {
        nav: [
            "Home",
            "About",
            "Expertise",
            "Projects",
            "Experience",
            "Contact"
        ],

        switchLabel: "العربية",

        brandSubtitle: "Engineering Portfolio",

        heroEyebrow: "Professional Engineering Portfolio",

        heroName: `
            Fahad
            <span>Alsafar</span>
        `,

        heroTitle:
            "Infrastructure • Platform • Smart Systems Engineering",

        heroDescription:
            "Engineering, integrating and validating infrastructure, " +
            "networking, automation, smart systems and laboratory " +
            "platforms through practical implementation and " +
            "real-world testing.",

        exploreProjects: "Explore Projects",
        contactMe: "Contact Me",

        focusLabel: "Focus",
        focusValue: "Infrastructure & Platform Engineering",

        approachLabel: "Approach",
        approachValue: "Build • Integrate • Validate",

        panelTitle: "ENGINEERING PROFILE",
        panelStatus: "ACTIVE",

        panelLabels: [
            "INFRASTRUCTURE",
            "PLATFORMS",
            "SMART SYSTEMS",
            "VALIDATION"
        ],

        panelValues: [
            "NETWORK / SYSTEMS",
            "DESIGN / AUTOMATION",
            "IOT / INTEGRATION",
            "LAB / LIVE TESTING"
        ],

        identityEyebrow: "Engineering Identity",

        identityHeading:
            'From infrastructure to <span>integrated platforms.</span>',

        identityLead:
            "I am a hands-on infrastructure and platform engineering " +
            "professional with more than two decades of experience across " +
            "communications, networking, smart systems and technical operations.",

        identityText:
            "My work has evolved from field deployment and systems integration " +
            "into the design, development and validation of complete engineering " +
            "platforms and laboratories. I combine network infrastructure, " +
            "virtualization, automation, IoT, access technologies and real-world " +
            "testing to build systems that are not only designed to work — " +
            "but proven to work.",

        domainsEyebrow: "Engineering Domains",

        domainsHeading:
            'Core areas of <span>practice.</span>',

        domainTitles: [
            "Infrastructure",
            "Platform Engineering",
            "Smart Systems",
            "Validation Labs"
        ],

        domainTexts: [
            "Network architecture, switching, routing, servers, " +
            "virtualization and resilient infrastructure foundations.",

            "Building engineering platforms that combine orchestration, " +
            "services, automation, interfaces and operational workflows.",

            "IoT, smart environments, Home Assistant, Zigbee, Matter, " +
            "NFC and integrated automation.",

            "Device qualification, live testing, troubleshooting, " +
            "logging and real-world integration validation."
        ],

        projectsEyebrow: "Featured Work",

        projectsHeading:
            'Engineering <span>case studies.</span>',

        projectsIntro:
            "Detailed project documentation will be introduced " +
            "progressively throughout portfolio v0.1 and later releases.",

        projectTypes: [
            "Platform",
            "Platform",
            "Validation"
        ],

        projectNames: [
            "Fahad Safar Smart System",
            "Office Service Smart Solution",
            "Product Validation & Live Testing"
        ],

        projectTexts: [
            "A purpose-built engineering platform and laboratory " +
            "environment integrating infrastructure, orchestration, " +
            "automation, services and live validation into a unified " +
            "system for developing and proving real-world solutions.",

            "Integrated office-services platform spanning access " +
            "technologies, device classes, operational workflows " +
            "and automation.",

            "Structured device testing combining protocol integration, " +
            "logs, automation scenarios and live operational evidence."
        ],

        caseStudy: "View Device Validation Lab Case Study →",

        experienceEyebrow: "Professional Experience",

        experienceHeading:
            'Practical engineering. <span>Real environments.</span>',

        experienceYears: "Years of professional experience",

        experienceText:
            "Built through hands-on technical work across communications, " +
            "infrastructure, networking, surveillance systems, smart " +
            "technologies and engineering integration.",

        contactEyebrow: "Contact",

        contactHeading:
            "Let's build something <span>that works.</span>",

        contactText:
            "Professional inquiries, engineering collaboration " +
            "and technical project discussions.",

        contactButtons: [
            "Email Me",
            "LinkedIn",
            "GitHub",
            "WhatsApp"
        ],

        footerPortfolio: "Professional Engineering Portfolio"
    },


    ar: {
        nav: [
            "الرئيسية",
            "نبذة عني",
            "مجالات الخبرة",
            "المشاريع",
            "الخبرة",
            "التواصل"
        ],

        switchLabel: "English",

        brandSubtitle: "الملف الهندسي المهني",

        heroEyebrow: "الملف الهندسي المهني",

        heroName: `
            فهد
            <span>السفر</span>
        `,

        heroTitle:
            "هندسة البنية التحتية • المنصات • الأنظمة الذكية",

        heroDescription:
            "هندسة ودمج واختبار البنية التحتية والشبكات والأتمتة " +
            "والأنظمة الذكية والمنصات المخبرية، بالاعتماد على التنفيذ " +
            "العملي والاختبارات في البيئات الواقعية.",

        exploreProjects: "استعرض المشاريع",
        contactMe: "تواصل معي",

        focusLabel: "التركيز",
        focusValue: "هندسة البنية التحتية والمنصات",

        approachLabel: "المنهج",
        approachValue: "بناء • تكامل • تحقق",

        panelTitle: "الملف الهندسي",
        panelStatus: "نشط",

        panelLabels: [
            "البنية التحتية",
            "المنصات",
            "الأنظمة الذكية",
            "التحقق والاختبار"
        ],

        panelValues: [
            "الشبكات / الأنظمة",
            "التصميم / الأتمتة",
            "إنترنت الأشياء / التكامل",
            "المختبر / الاختبار الحي"
        ],

        identityEyebrow: "الهوية الهندسية",

        identityHeading:
            'من البنية التحتية إلى <span>المنصات المتكاملة.</span>',

        identityLead:
            "يجمع عملي بين البنية التحتية والشبكات والأتمتة " +
            "والتقنيات الذكية والتحقق الهندسي العملي.",

        identityText:
            "يوثق هذا الموقع أعمالًا هندسية فعلية وتطوير منصات " +
            "واختبارات مخبرية ومشاريع تكامل وأنظمة تم بناؤها وتشغيلها، " +
            "مع التركيز على التنفيذ العملي والاعتمادية والنتائج القابلة للقياس.",

        domainsEyebrow: "المجالات الهندسية",

        domainsHeading:
            'مجالات <span>العمل الأساسية.</span>',

        domainTitles: [
            "البنية التحتية",
            "هندسة المنصات",
            "الأنظمة الذكية",
            "مختبرات التحقق"
        ],

        domainTexts: [
            "هندسة الشبكات والتحويل والتوجيه والخوادم والافتراضية " +
            "وبناء أسس بنية تحتية موثوقة.",

            "بناء منصات هندسية تجمع بين التنسيق والخدمات والأتمتة " +
            "والواجهات ومسارات التشغيل.",

            "إنترنت الأشياء والبيئات الذكية وHome Assistant وZigbee " +
            "وMatter وNFC والأتمتة المتكاملة.",

            "تأهيل الأجهزة والاختبارات الحية واستكشاف الأعطال " +
            "وتجميع السجلات والتحقق من التكامل في البيئات الواقعية."
        ],

        projectsEyebrow: "أعمال مختارة",

        projectsHeading:
            'دراسات حالة <span>هندسية.</span>',

        projectsIntro:
            "ستتم إضافة التوثيق التفصيلي للمشاريع تدريجيًا خلال " +
            "الإصدار v0.1 والإصدارات اللاحقة.",

        projectTypes: [
            "منصة",
            "منصة",
            "تحقق واختبار"
        ],

        projectNames: [
            "Fahad Safar Smart System",
            "Office Service Smart Solution",
            "اختبار المنتجات والتحقق الحي"
        ],

        projectTexts: [
            "بيئة هندسية مخبرية ومنصة للبنية التحتية والتنسيق " +
            "والأتمتة والتكامل والتحقق في البيئات الواقعية.",

            "منصة متكاملة لخدمات المكاتب تشمل تقنيات الوصول " +
            "وفئات الأجهزة ومسارات التشغيل والأتمتة.",

            "اختبارات منظمة للأجهزة تجمع بين تكامل البروتوكولات " +
            "والسجلات وسيناريوهات الأتمتة والأدلة التشغيلية الحية."
        ],

        caseStudy: "عرض دراسة حالة مختبر التحقق من الأجهزة ←",

        experienceEyebrow: "الخبرة المهنية",

        experienceHeading:
            'هندسة عملية. <span>في بيئات واقعية.</span>',

        experienceYears: "عامًا من الخبرة المهنية",

        experienceText:
            "في العمليات التقنية والاتصالات والشبكات وأنظمة المراقبة " +
            "والتقنيات الذكية وتنفيذ البنية التحتية والتكامل الهندسي.",

        contactEyebrow: "التواصل",

        contactHeading:
            'لنَبْنِ شيئًا <span>يعمل بكفاءة.</span>',

        contactText:
            "للاستفسارات المهنية والتعاون الهندسي " +
            "ومناقشة المشاريع التقنية.",

        contactButtons: [
            "البريد الإلكتروني",
            "LinkedIn",
            "GitHub",
            "WhatsApp"
        ],

        footerPortfolio: "الملف الهندسي المهني"
    }
};


function setLanguage(language) {
    const translation = translations[language];

    if (!translation) {
        return;
    }


    const isArabic = language === "ar";

    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";


    document.querySelectorAll(".main-nav > a")
        .forEach((link, index) => {
            link.textContent = translation.nav[index];
        });


    languageSwitch.textContent = translation.switchLabel;

    document.querySelector(".brand-text small").textContent =
        translation.brandSubtitle;

    document.querySelector(".hero .eyebrow").textContent =
        translation.heroEyebrow;

    document.querySelector(".hero h1").innerHTML =
        translation.heroName;

    document.querySelector(".hero-title").textContent =
        translation.heroTitle;

    document.querySelector(".hero-description").textContent =
        translation.heroDescription;


    const heroButtons =
        document.querySelectorAll(".hero-actions .button");

    heroButtons[0].textContent = translation.exploreProjects;
    heroButtons[1].textContent = translation.contactMe;


    const metaBlocks =
        document.querySelectorAll(".hero-meta > div");

    metaBlocks[0].querySelector(".meta-label").textContent =
        translation.focusLabel;

    metaBlocks[0].querySelector("strong").textContent =
        translation.focusValue;

    metaBlocks[1].querySelector(".meta-label").textContent =
        translation.approachLabel;

    metaBlocks[1].querySelector("strong").textContent =
        translation.approachValue;


    document.querySelector(".panel-header > span:first-child")
        .textContent = translation.panelTitle;

    const status = document.querySelector(".status");

    status.lastChild.textContent =
        ` ${translation.panelStatus}`;


    document.querySelectorAll(".panel-lines > div")
        .forEach((row, index) => {
            row.querySelector("span").textContent =
                translation.panelLabels[index];

            row.querySelector("strong").textContent =
                translation.panelValues[index];
        });


    const intro = document.querySelector("#about");

    intro.querySelector(".eyebrow").textContent =
        translation.identityEyebrow;

    intro.querySelector("h2").innerHTML =
        translation.identityHeading;

    intro.querySelector(".lead-text").textContent =
        translation.identityLead;

    intro.querySelector(".intro-grid p:last-child").textContent =
        translation.identityText;


    const domains = document.querySelector("#domains");

    domains.querySelector(".eyebrow").textContent =
        translation.domainsEyebrow;

    domains.querySelector("h2").innerHTML =
        translation.domainsHeading;


    domains.querySelectorAll(".domain-card")
        .forEach((card, index) => {
            card.querySelector("h3").textContent =
                translation.domainTitles[index];

            card.querySelector("p").textContent =
                translation.domainTexts[index];
        });


    const projects = document.querySelector("#projects");

    projects.querySelector(".eyebrow").textContent =
        translation.projectsEyebrow;

    projects.querySelector("h2").innerHTML =
        translation.projectsHeading;

    projects.querySelector(".project-heading > p")
        .textContent = translation.projectsIntro;


    projects.querySelectorAll(".project-card")
        .forEach((card, index) => {
            card.querySelector(".project-status").textContent =
                translation.projectTypes[index];

            card.querySelector(".project-name").textContent =
                translation.projectNames[index];

            const paragraphs = card.querySelectorAll("p");

            paragraphs[1].textContent =
                translation.projectTexts[index];

            const projectLink = card.querySelector(".project-link");

            if (index === 0) {
                projectLink.textContent =
                    language === "ar"
                        ? "عرض دراسة حالة FSSS ←"
                        : "View FSSS Case Study →";
            } else if (index === 1) {
                projectLink.textContent =
                    language === "ar"
                        ? "عرض دراسة حالة OSSS ←"
                        : "View OSSS Case Study →";
            } else {
                projectLink.textContent = translation.caseStudy;
            }
        });


    const experience = document.querySelector("#experience");

    experience.querySelector(".eyebrow").textContent =
        translation.experienceEyebrow;

    experience.querySelector("h2").innerHTML =
        translation.experienceHeading;

    experience.querySelector(".experience-content strong")
        .textContent = translation.experienceYears;

    experience.querySelector(".experience-content div p")
        .textContent = translation.experienceText;


    const contact = document.querySelector("#contact");

    contact.querySelector(".eyebrow").textContent =
        translation.contactEyebrow;

    contact.querySelector("h2").innerHTML =
        translation.contactHeading;

    contact.querySelector(".contact-content > p").textContent =
        translation.contactText;

    const contactButtons =
        contact.querySelectorAll(".contact-actions .button");

    contactButtons.forEach((button, index) => {
        if (translation.contactButtons[index]) {
            button.textContent =
                translation.contactButtons[index];
        }
    });

    document.querySelector(".site-footer div > p")
        .textContent = translation.footerPortfolio;


    localStorage.setItem(
        "portfolio-language",
        language
    );
}


if (languageSwitch) {
    languageSwitch.addEventListener("click", () => {
        const currentLanguage =
            document.documentElement.lang || "en";

        setLanguage(
            currentLanguage === "en"
                ? "ar"
                : "en"
        );
    });
}


const savedLanguage =
    localStorage.getItem("portfolio-language");

setLanguage(
    savedLanguage === "ar"
        ? "ar"
        : "en"
);


window.addEventListener(
    "scroll",
    updateHeader
);

updateHeader();