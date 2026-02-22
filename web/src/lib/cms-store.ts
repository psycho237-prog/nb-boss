export interface CMSContent {
    navLogo: string;
    heroTitle: string;
    heroSubtitle: string;
    heroImg: string;
    aboutImg: string;
    aboutP1: string;
    aboutP2: string;
    service1Title: string;
    service1Desc: string;
    service2Title: string;
    service2Desc: string;
    service3Title: string;
    service3Desc: string;
    contactIntro: string;
    contactEmail: string;
    contactPhone: string;
    contactAddress: string;
    footerText: string;
    gallery: string[];
}

export const defaultContent: CMSContent = {
    navLogo: "NB BOSS",
    heroTitle: "ELEVATE YOUR ENTERPRISE WITH NB BOSS.",
    heroSubtitle: "Strategic solutions for the modern business landscape. Professional consultancy driven by innovation and excellence.",
    heroImg: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    aboutImg: "https://images.unsplash.com/photo-1522071823991-b19c77663c40?q=80&w=2070&auto=format&fit=crop",
    aboutP1: "NB BOSS is a premier strategic solutions provider dedicated to helping enterprises navigate the complexities of the modern business world.",
    aboutP2: "Our mission is to empower organizations with the tools and insights they need to stay ahead of the curve. From digital transformation to global expansion, we are your partner in success.",
    service1Title: "Strategic Consulting",
    service1Desc: "Tailored strategic planning and executive assistance to align your business goals with market opportunities.",
    service2Title: "Technology Integration",
    service2Desc: "Seamlessly adopting cutting-edge technologies to enhance operational efficiency and competitive advantage.",
    service3Title: "Growth Acceleration",
    service3Desc: "Data-driven strategies designed to scale your business rapidly and sustainably in new and existing markets.",
    contactIntro: "Connect with us to transform your business. Our team is ready to assist you.",
    contactEmail: "contact@nbboss.com",
    contactPhone: "+1 123 456 789",
    contactAddress: "123 Business Ave, Suite 100",
    footerText: "© 2026 NB BOSS. All rights reserved.",
    gallery: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop"
    ]
};
