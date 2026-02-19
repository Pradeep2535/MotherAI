import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    translation: {
      app: {
        language: "Language"
      },
      front: {
        brand: "MotherAI",
        nav: {
          features: "Features",
          about: "About",
          contact: "Contact",
          admin: "Admin",
          adminLogin: "Admin Login"
        },
        hero: {
          welcome: "Welcome to",
          subtitle:
            "Your trusted companion for a healthy pregnancy journey. Connect with healthcare professionals and track your progress with confidence.",
          loginUser: "Login as User",
          loginDoctor: "Login as Doctor"
        },
        sections: {
          why: "Why Choose MotherAI?",
          testimonials: "What Our Users Say"
        },
        features: [
          {
            title: "24/7 Care Support",
            description:
              "Round-the-clock monitoring and support for expecting mothers"
          },
          {
            title: "Secure Health Records",
            description:
              "HIPAA-compliant secure storage of all medical information"
          },
          {
            title: "Real-time Tracking",
            description:
              "Monitor vital signs, appointments, and health metrics"
          }
        ],
        stats: {
          happyMothers: "Happy Mothers",
          providers: "Healthcare Providers",
          uptime: "Uptime",
          support: "Support"
        }
      },
      sidebar: {
        welcomeUser: "Welcome User",
        overview: "Overview",
        customers: "Customers",
        parentalGuide: "Parental Guide",
        babySection: "Baby Section",
        settings: "Settings",
        doctor: "Doctor",
        resources: "Resources",
        governmentScheme: "Government Scheme",
        nutrition: "Nutrition",
        logout: "Log out",
        needMore: "Need more features?",
        proSubtitle: "Check out our Pro solution.",
        proButton: "Pro version"
      },
      usersidebar: {
        title: "Pregnancy Care",
        weeks: "weeks",
        settings: "Settings",
        menu: {
          dashboard: "Dashboard",
          appointments: "Appointments",
          doctors: "Doctors",
          chat: "Chat",
          chatAi: "AI Companion",
          governmentScheme: "Govt Schemes",
          babyGrowth: "Baby Growth",
          babyNames: "Baby Names",
          articles: "Articles",
          reports: "Reports"
        }
      },
      userNavbar: {
        emergencyHotlines: "Emergency Hotlines",
        hello: "Hello,",
        logout: "Log Out",
        hotlineTitle: "Emergency Hotlines & Health Information",
        emergencyNumbers: "Emergency Numbers",
        healthInfo: "Important Health Information",
        quickActions: "Quick Actions",
        callEmergency: "Call Emergency",
        contactDoctor: "Contact Doctor",
        pregnancySupport: "Pregnancy Support",
        remember: "Remember:"
      }
    }
  },
  hi: {
    translation: {
      app: {
        language: "भाषा"
      },
      front: {
        brand: "MotherAI",
        nav: {
          features: "विशेषताएं",
          about: "परिचय",
          contact: "संपर्क",
          admin: "एडमिन",
          adminLogin: "एडमिन लॉगिन"
        },
        hero: {
          welcome: "स्वागत है",
          subtitle:
            "स्वस्थ गर्भावस्था के लिए आपका भरोसेमंद साथी। स्वास्थ्य विशेषज्ञों से जुड़ें और अपने प्रगति को आत्मविश्वास के साथ ट्रैक करें।",
          loginUser: "यूज़र लॉगिन",
          loginDoctor: "डॉक्टर लॉगिन"
        },
        sections: {
          why: "MotherAI क्यों चुनें?",
          testimonials: "हमारे उपयोगकर्ताओं की राय"
        },
        features: [
          {
            title: "24/7 देखभाल सहायता",
            description: "गर्भवती माताओं के लिए चौबीसों घंटे निगरानी और सहायता"
          },
          {
            title: "सुरक्षित स्वास्थ्य रिकॉर्ड",
            description: "सभी चिकित्सा जानकारी का HIPAA-अनुरूप सुरक्षित संग्रह"
          },
          {
            title: "रीयल-टाइम ट्रैकिंग",
            description: "महत्वपूर्ण संकेत, अपॉइंटमेंट और स्वास्थ्य मेट्रिक्स की निगरानी"
          }
        ],
        stats: {
          happyMothers: "खुश माताएं",
          providers: "स्वास्थ्य सेवा प्रदाता",
          uptime: "अपटाइम",
          support: "सपोर्ट"
        }
      },
      sidebar: {
        welcomeUser: "स्वागत उपयोगकर्ता",
        overview: "अवलोकन",
        customers: "ग्राहक",
        parentalGuide: "पैरेंटल गाइड",
        babySection: "बेबी सेक्शन",
        settings: "सेटिंग्स",
        doctor: "डॉक्टर",
        resources: "संसाधन",
        governmentScheme: "सरकारी योजना",
        nutrition: "पोषण",
        logout: "लॉग आउट",
        needMore: "और सुविधाएं चाहिए?",
        proSubtitle: "हमारा प्रो समाधान देखें।",
        proButton: "प्रो संस्करण"
      },
      usersidebar: {
        title: "गर्भावस्था देखभाल",
        weeks: "सप्ताह",
        settings: "सेटिंग्स",
        menu: {
          dashboard: "डैशबोर्ड",
          appointments: "अपॉइंटमेंट्स",
          doctors: "डॉक्टर",
          chat: "चैट",
          chatAi: "एआई के साथ चैट",
          governmentScheme: "सरकारी योजनाएं",
          babyGrowth: "बच्चे की वृद्धि",
          babyNames: "बच्चों के नाम",
          articles: "लेख",
          reports: "रिपोर्ट्स"
        }
      },
      userNavbar: {
        emergencyHotlines: "आपातकालीन हेल्पलाइन",
        hello: "नमस्ते,",
        logout: "लॉग आउट",
        hotlineTitle: "आपातकालीन हेल्पलाइन और स्वास्थ्य जानकारी",
        emergencyNumbers: "आपातकालीन नंबर",
        healthInfo: "महत्वपूर्ण स्वास्थ्य जानकारी",
        quickActions: "त्वरित कार्रवाई",
        callEmergency: "आपातकाल को कॉल करें",
        contactDoctor: "डॉक्टर से संपर्क करें",
        pregnancySupport: "गर्भावस्था सहायता",
        remember: "ध्यान रखें:"
      }
    }
  },
  ta: {
    translation: {
      app: {
        language: "மொழி"
      },
      front: {
        brand: "MotherAI",
        nav: {
          features: "அம்சங்கள்",
          about: "எங்களை பற்றி",
          contact: "தொடர்பு",
          admin: "நிர்வாகம்",
          adminLogin: "நிர்வாக உள்நுழைவு"
        },
        hero: {
          welcome: "வரவேற்கிறோம்",
          subtitle:
            "ஆரோக்கியமான கர்ப்பப் பயணத்திற்கு உங்கள் நம்பகமான துணை. மருத்துவ நிபுணர்களுடன் இணைந்து உங்கள் முன்னேற்றத்தை நம்பிக்கையுடன் கண்காணிக்கவும்.",
          loginUser: "பயனர் உள்நுழைவு",
          loginDoctor: "மருத்துவர் உள்நுழைவு"
        },
        sections: {
          why: "MotherAI-ஐ ஏன் தேர்வு செய்ய வேண்டும்?",
          testimonials: "எங்கள் பயனர்கள் கூறுவது"
        },
        features: [
          {
            title: "24/7 பராமரிப்பு ஆதரவு",
            description: "கர்ப்பிணிப் பெண்களுக்கு முழுநேர கண்காணிப்பும் ஆதரவும்"
          },
          {
            title: "பாதுகாப்பான சுகாதார பதிவுகள்",
            description: "அனைத்து மருத்துவ தகவல்களுக்கும் HIPAA-ஒப்பந்தப் பாதுகாப்பான சேமிப்பு"
          },
          {
            title: "நேரடி கண்காணிப்பு",
            description: "உயிர்ச்சுடர், நேர்முகங்கள், ஆரோக்கிய அளவுகோள்களை கண்காணிக்கவும்"
          }
        ],
        stats: {
          happyMothers: "மகிழ்ச்சியான தாய்கள்",
          providers: "சுகாதார வழங்குநர்கள்",
          uptime: "சேவைக்காலம்",
          support: "ஆதரவு"
        }
      },
      sidebar: {
        welcomeUser: "வரவேற்கிறோம் பயனர்",
        overview: "மேலோட்டம்",
        customers: "வாடிக்கையாளர்கள்",
        parentalGuide: "பெற்றோர் வழிகாட்டு",
        babySection: "குழந்தை பகுதி",
        settings: "அமைப்புகள்",
        doctor: "மருத்துவர்",
        resources: "வளங்கள்",
        governmentScheme: "அரசுத் திட்டம்",
        nutrition: "ஊட்டச்சத்து",
        logout: "வெளியேறு",
        needMore: "மேலும் அம்சங்கள் வேண்டுமா?",
        proSubtitle: "எங்கள் ப்ரோ தீர்வைப் பாருங்கள்.",
        proButton: "ப்ரோ பதிப்பு"
      },
      usersidebar: {
        title: "கர்ப்ப பராமரிப்பு",
        weeks: "வாரங்கள்",
        settings: "அமைப்புகள்",
        menu: {
          dashboard: "டாஷ்போர்டு",
          appointments: "நியமனங்கள்",
          doctors: "மருத்துவர்கள்",
          chat: "அரட்டை",
          chatAi: "ஏஐ உடன் அரட்டை",
          governmentScheme: "அரசுத் திட்டங்கள்",
          babyGrowth: "குழந்தை வளர்ச்சி",
          babyNames: "குழந்தை பெயர்கள்",
          articles: "கட்டுரைகள்",
          reports: "அறிக்கைகள்"
        }
      },
      userNavbar: {
        emergencyHotlines: "அவசர உதவி எண்கள்",
        hello: "வணக்கம்,",
        logout: "வெளியேறு",
        hotlineTitle: "அவசர உதவி எண்கள் & சுகாதார தகவல்",
        emergencyNumbers: "அவசர எண்கள்",
        healthInfo: "முக்கிய சுகாதார தகவல்",
        quickActions: "உடனடி நடவடிக்கைகள்",
        callEmergency: "அவசரத்தை அழைக்கவும்",
        contactDoctor: "மருத்துவரை தொடர்பு கொள்ளவும்",
        pregnancySupport: "கர்ப்ப ஆதரவு",
        remember: "நினைவில் கொள்ளுங்கள்:"
      }
    }
  },
  te: {
    translation: {
      app: {
        language: "భాష"
      },
      front: {
        brand: "MotherAI",
        nav: {
          features: "ఫీచర్లు",
          about: "గురించి",
          contact: "సంప్రదించండి",
          admin: "అడ్మిన్",
          adminLogin: "అడ్మిన్ లాగిన్"
        },
        hero: {
          welcome: "స్వాగతం",
          subtitle:
            "ఆరోగ్యకరమైన గర్భధారణ ప్రయాణానికి మీ నమ్మకమైన తోడు. వైద్య నిపుణులతో కలసి మీ పురోగతిని విశ్వాసంతో ట్రాక్ చేయండి.",
          loginUser: "యూజర్ లాగిన్",
          loginDoctor: "డాక్టర్ లాగిన్"
        },
        sections: {
          why: "MotherAI ఎందుకు ఎంపిక చేయాలి?",
          testimonials: "మా వినియోగదారుల అభిప్రాయాలు"
        },
        features: [
          {
            title: "24/7 సంరక్షణ సహాయం",
            description: "గర్భిణీ తల్లులకు ఎప్పుడూ మానిటరింగ్ మరియు సహాయం"
          },
          {
            title: "సురక్షిత ఆరోగ్య రికార్డులు",
            description: "అన్ని వైద్య సమాచారానికి HIPAA-అనుగుణ భద్రపరచడం"
          },
          {
            title: "రీయల్-టైమ్ ట్రాకింగ్",
            description: "ప్రాణసంకేతాలు, అపాయింట్మెంట్లు, ఆరోగ్య మెట్రిక్స్‌ను పర్యవేక్షించండి"
          }
        ],
        stats: {
          happyMothers: "సంతోషమైన తల్లులు",
          providers: "ఆరోగ్య సేవా దాతలు",
          uptime: "అప్టైమ్",
          support: "సపోర్ట్"
        }
      },
      sidebar: {
        welcomeUser: "స్వాగతం యూజర్",
        overview: "అవలోకనం",
        customers: "వినియోగదారులు",
        parentalGuide: "పేరెంటల్ గైడ్",
        babySection: "బేబీ సెక్షన్",
        settings: "సెట్టింగ్స్",
        doctor: "డాక్టర్",
        resources: "వనరులు",
        governmentScheme: "ప్రభుత్వ పథకం",
        nutrition: "పోషణ",
        logout: "లాగ్ అవుట్",
        needMore: "ఇంకా ఫీచర్లు కావాలా?",
        proSubtitle: "మా ప్రో పరిష్కారం చూడండి.",
        proButton: "ప్రో వెర్షన్"
      },
      usersidebar: {
        title: "గర్భధారణ సంరక్షణ",
        weeks: "వారాలు",
        settings: "సెట్టింగ్స్",
        menu: {
          dashboard: "డ్యాష్‌బోర్డ్",
          appointments: "అపాయింట్‌మెంట్లు",
          doctors: "వైద్యులు",
          chat: "చాట్",
          chatAi: "ఏఐతో చాట్",
          governmentScheme: "ప్రభుత్వ పథకాలు",
          babyGrowth: "శిశువు ఎదుగుదల",
          babyNames: "శిశు పేర్లు",
          articles: "వ్యాసాలు",
          reports: "నివేదికలు"
        }
      },
      userNavbar: {
        emergencyHotlines: "అత్యవసర హెల్ప్‌లైన్లు",
        hello: "హలో,",
        logout: "లాగ్ అవుట్",
        hotlineTitle: "అత్యవసర హెల్ప్‌లైన్లు & ఆరోగ్య సమాచారం",
        emergencyNumbers: "అత్యవసర నంబర్లు",
        healthInfo: "ముఖ్యమైన ఆరోగ్య సమాచారం",
        quickActions: "త్వరిత చర్యలు",
        callEmergency: "అత్యవసరానికి కాల్ చేయండి",
        contactDoctor: "డాక్టర్‌ను సంప్రదించండి",
        pregnancySupport: "గర్భధారణ సహాయం",
        remember: "గుర్తుంచుకోండి:"
      }
    }
  },
  kn: {
    translation: {
      app: {
        language: "ಭಾಷೆ"
      },
      front: {
        brand: "MotherAI",
        nav: {
          features: "ಲಕ್ಷಣಗಳು",
          about: "ಬಗ್ಗೆ",
          contact: "ಸಂಪರ್ಕ",
          admin: "ಅಡ್ಮಿನ್",
          adminLogin: "ಅಡ್ಮಿನ್ ಲಾಗಿನ್"
        },
        hero: {
          welcome: "ಸ್ವಾಗತ",
          subtitle:
            "ಆರೋಗ್ಯಕರ ಗರ್ಭಾವಸ್ಥೆ ಪ್ರಯಾಣಕ್ಕೆ ನಿಮ್ಮ ವಿಶ್ವಾಸಾರ್ಹ ಸಂಗಾತಿ. ಆರೋಗ್ಯ ವೃತ್ತಿಪರರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಪ್ರಗತಿಯನ್ನು ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.",
          loginUser: "ಬಳಕೆದಾರ ಲಾಗಿನ್",
          loginDoctor: "ಡಾಕ್ಟರ್ ಲಾಗಿನ್"
        },
        sections: {
          why: "MotherAI ಅನ್ನು ಏಕೆ ಆರಿಸಬೇಕು?",
          testimonials: "ನಮ್ಮ ಬಳಕೆದಾರರ ಮಾತು"
        },
        features: [
          {
            title: "24/7 ಆರೈಕೆ ಬೆಂಬಲ",
            description: "ಗರ್ಭಿಣಿ ತಾಯಂದಿರಿಗಾಗಿ ದಿನದಿನದ ಮಾಗೀದ ನಿಗಾವಹಣೆ ಮತ್ತು ಬೆಂಬಲ"
          },
          {
            title: "ಸುರಕ್ಷಿತ ಆರೋಗ್ಯ ದಾಖಲೆಗಳು",
            description: "ಎಲ್ಲಾ ವೈದ್ಯಕೀಯ ಮಾಹಿತಿಗಾಗಿ HIPAA-ಅನುಗುಣ ಸುರಕ್ಷಿತ ಸಂಗ್ರಹ"
          },
          {
            title: "ತಕ್ಷಣದ ಟ್ರಾಕಿಂಗ್",
            description: "ಪ್ರಾಣಚಿಹ್ನೆ, ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು ಮತ್ತು ಆರೋಗ್ಯ ಮೆಟ್ರಿಕ್‌ಗಳನ್ನು ಗಮನಿಸಿ"
          }
        ],
        stats: {
          happyMothers: "ಸಂತೋಷದ ತಾಯಿಗಳು",
          providers: "ಆರೋಗ್ಯ ಸೇವಾ ಒದಗಿಸುವವರು",
          uptime: "ಅಪ್‌ಟೈಮ್",
          support: "ಬೆಂಬಲ"
        }
      },
      sidebar: {
        welcomeUser: "ಸ್ವಾಗತ ಬಳಕೆದಾರ",
        overview: "ಸಂಗ್ರಹ",
        customers: "ಗ್ರಾಹಕರು",
        parentalGuide: "ಪೇರೆಂಟಲ್ ಗೈಡ್",
        babySection: "ಬೇಬಿ ವಿಭಾಗ",
        settings: "ಸೆಟ್ಟಿಂಗ್ಗಳು",
        doctor: "ಡಾಕ್ಟರ್",
        resources: "ಸಂಪನ್ಮೂಲಗಳು",
        governmentScheme: "ಸರ್ಕಾರಿ ಯೋಜನೆ",
        nutrition: "ಪೋಷಣೆಯ",
        logout: "ಲಾಗ್ ಔಟ್",
        needMore: "ಹೆಚ್ಚಿನ ವೈಶಿಷ್ಟ್ಯಗಳೆ ಬೇಕಾ?",
        proSubtitle: "ನಮ್ಮ ಪ್ರೊ ಪರಿಹಾರವನ್ನು ನೋಡಿ.",
        proButton: "ಪ್ರೊ ಆವೃತ್ತಿ"
      },
      usersidebar: {
        title: "ಗರ್ಭಾವಸ್ಥೆ ಆರೈಕೆ",
        weeks: "ವಾರಗಳು",
        settings: "ಸೆಟ್ಟಿಂಗ್ಗಳು",
        menu: {
          dashboard: "ಡ್ಯಾಶ್ಬೋರ್ಡ್",
          appointments: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು",
          doctors: "ವೈದ್ಯರು",
          chat: "ಚಾಟ್",
          chatAi: "ಎಐ ಜೊತೆ ಚಾಟ್",
          governmentScheme: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
          babyGrowth: "ಮಗುವಿನ ಬೆಳವಣಿಗೆ",
          babyNames: "ಮಗುವಿನ ಹೆಸರುಗಳು",
          articles: "ಲೇಖನಗಳು",
          reports: "ವರದಿಗಳು"
        }
      },
      userNavbar: {
        emergencyHotlines: "ಅತ್ಯವಸ ಹಾಟ್‌ಲೈನ್‌ಗಳು",
        hello: "ಹಲೋ,",
        logout: "ಲಾಗ್ ಔಟ್",
        hotlineTitle: "ಅತ್ಯವಸ ಹಾಟ್‌ಲೈನ್‌ಗಳು ಮತ್ತು ಆರೋಗ್ಯ ಮಾಹಿತಿ",
        emergencyNumbers: "ಅತ್ಯವಸ ಸಂಖ್ಯೆಗಳು",
        healthInfo: "ಪ್ರಮುಖ ಆರೋಗ್ಯ ಮಾಹಿತಿ",
        quickActions: "ತ್ವರಿತ ಕ್ರಮಗಳು",
        callEmergency: "ಅತ್ಯವಸಕ್ಕೆ ಕರೆ ಮಾಡಿ",
        contactDoctor: "ಡಾಕ್ಟರ್ ಸಂಪರ್ಕಿಸಿ",
        pregnancySupport: "ಗರ್ಭಾವಸ್ಥೆ ಬೆಂಬಲ",
        remember: "ನೆನಪಿಟ್ಟುಕೊಳ್ಳಿ:"
      }
    }
  },
  ml: {
    translation: {
      app: {
        language: "ഭാഷ"
      },
      front: {
        brand: "MotherAI",
        nav: {
          features: "സവിശേഷതകൾ",
          about: "ഞങ്ങളെ കുറിച്ച്",
          contact: "ബന്ധപ്പെടുക",
          admin: "അഡ്മിൻ",
          adminLogin: "അഡ്മിൻ ലോഗിൻ"
        },
        hero: {
          welcome: "സ്വാഗതം",
          subtitle:
            "ആരോഗ്യകരമായ ഗർഭധാരണ യാത്രയ്ക്കുള്ള നിങ്ങളുടെ വിശ്വസനീയ കൂട്ടാളി. ആരോഗ്യ വിദഗ്ധരുമായി ബന്ധപ്പെട്ടു നിങ്ങളുടെ പുരോഗതി ആത്മവിശ്വാസത്തോടെ ട്രാക്ക് ചെയ്യൂ.",
          loginUser: "യൂസർ ലോഗിൻ",
          loginDoctor: "ഡോക്ടർ ലോഗിൻ"
        },
        sections: {
          why: "MotherAI എന്തുകൊണ്ട് തിരഞ്ഞെടുക്കണം?",
          testimonials: "ഞങ്ങളുടെ ഉപയോക്താക്കളുടെ അഭിപ്രായങ്ങൾ"
        },
        features: [
          {
            title: "24/7 പരിചരണ പിന്തുണ",
            description: "ഗർഭിണി അമ്മമാർക്ക് മുഴുവൻ സമയ മോണിറ്ററിംഗും പിന്തുണയും"
          },
          {
            title: "സുരക്ഷിത ആരോഗ്യ രേഖകൾ",
            description: "എല്ലാ മെഡിക്കൽ വിവരങ്ങൾക്കും HIPAA അനുസൃതമായ സുരക്ഷിത സംഭരണം"
          },
          {
            title: "റിയൽ-ടൈം ട്രാക്കിംഗ്",
            description: "ജീവലക്ഷണങ്ങൾ, അപ്പോയിന്റ്മെന്റുകൾ, ആരോഗ്യ മെട്രിക്‌സ് നിരീക്ഷിക്കുക"
          }
        ],
        stats: {
          happyMothers: "സന്തോഷമുള്ള അമ്മമാർ",
          providers: "ആരോഗ്യ സേവനദാതാക്കൾ",
          uptime: "അപ്ടൈം",
          support: "പിന്തുണ"
        }
      },
      sidebar: {
        welcomeUser: "സ്വാഗതം ഉപയോക്താവേ",
        overview: "അവലോകനം",
        customers: "ഉപഭോക്താക്കൾ",
        parentalGuide: "പാരന്റൽ ഗൈഡ്",
        babySection: "ബേബി സെക്ഷൻ",
        settings: "സെറ്റിംഗ്സ്",
        doctor: "ഡോക്ടർ",
        resources: "വിഭവങ്ങൾ",
        governmentScheme: "സർക്കാർ പദ്ധതി",
        nutrition: "പോഷണം",
        logout: "ലോഗ് ഔട്ട്",
        needMore: "കൂടുതൽ സവിശേഷതകൾ വേണോ?",
        proSubtitle: "ഞങ്ങളുടെ പ്രോ പരിഹാരം കാണൂ.",
        proButton: "പ്രോ പതിപ്പ്"
      },
      usersidebar: {
        title: "ഗർഭധാരണ പരിചരണം",
        weeks: "ആഴ്ചകൾ",
        settings: "സെറ്റിംഗ്സ്",
        menu: {
          dashboard: "ഡാഷ്ബോർഡ്",
          appointments: "അപ്പോയിന്റ്മെന്റുകൾ",
          doctors: "ഡോക്ടർമാർ",
          chat: "ചാറ്റ്",
          chatAi: "എഐയുമായി ചാറ്റ്",
          governmentScheme: "സർക്കാർ പദ്ധതികൾ",
          babyGrowth: "കുഞ്ഞിന്റെ വളർച്ച",
          babyNames: "കുഞ്ഞ് പേരുകൾ",
          articles: "ലേഖനങ്ങൾ",
          reports: "റിപ്പോർട്ടുകൾ"
        }
      },
      userNavbar: {
        emergencyHotlines: "അത്യാവശ്യ ഹോട്ട്‌ലൈനുകൾ",
        hello: "ഹലോ,",
        logout: "ലോഗ് ഔട്ട്",
        hotlineTitle: "അത്യാവശ്യ ഹോട്ട്‌ലൈനുകൾ & ആരോഗ്യ വിവരം",
        emergencyNumbers: "അത്യാവശ്യ നമ്പറുകൾ",
        healthInfo: "പ്രധാന ആരോഗ്യ വിവരം",
        quickActions: "വേഗ പ്രവർത്തനങ്ങൾ",
        callEmergency: "അത്യാവശ്യത്തിന് വിളിക്കുക",
        contactDoctor: "ഡോക്ടറെ ബന്ധപ്പെടുക",
        pregnancySupport: "ഗർഭധാരണ പിന്തുണ",
        remember: "ഓർക്കുക:"
      }
    }
  },
  bn: {
    translation: {
      app: {
        language: "ভাষা"
      },
      front: {
        brand: "MotherAI",
        nav: {
          features: "বৈশিষ্ট্য",
          about: "সম্পর্কে",
          contact: "যোগাযোগ",
          admin: "অ্যাডমিন",
          adminLogin: "অ্যাডমিন লগইন"
        },
        hero: {
          welcome: "স্বাগতম",
          subtitle:
            "স্বাস্থ্যকর গর্ভধারণ যাত্রার জন্য আপনার বিশ্বস্ত সঙ্গী। চিকিৎসা বিশেষজ্ঞদের সঙ্গে যুক্ত হন এবং আত্মবিশ্বাসের সঙ্গে আপনার অগ্রগতি ট্র্যাক করুন।",
          loginUser: "ইউজার লগইন",
          loginDoctor: "ডাক্তার লগইন"
        },
        sections: {
          why: "MotherAI কেন বেছে নেবেন?",
          testimonials: "আমাদের ব্যবহারকারীরা যা বলছেন"
        },
        features: [
          {
            title: "২৪/৭ যত্ন সহায়তা",
            description: "গর্ভবতী মায়েদের জন্য সারাক্ষণ নজরদারি ও সহায়তা"
          },
          {
            title: "নিরাপদ স্বাস্থ্য রেকর্ড",
            description: "সব চিকিৎসা তথ্যের জন্য HIPAA-সম্মত নিরাপদ সংরক্ষণ"
          },
          {
            title: "রিয়েল-টাইম ট্র্যাকিং",
            description: "ভাইটাল সাইনস, অ্যাপয়েন্টমেন্ট এবং স্বাস্থ্য মেট্রিক্স পর্যবেক্ষণ করুন"
          }
        ],
        stats: {
          happyMothers: "খুশি মা",
          providers: "স্বাস্থ্যসেবা প্রদানকারী",
          uptime: "আপটাইম",
          support: "সাপোর্ট"
        }
      },
      sidebar: {
        welcomeUser: "স্বাগতম ব্যবহারকারী",
        overview: "ওভারভিউ",
        customers: "গ্রাহক",
        parentalGuide: "প্যারেন্টাল গাইড",
        babySection: "বেবি সেকশন",
        settings: "সেটিংস",
        doctor: "ডাক্তার",
        resources: "রিসোর্স",
        governmentScheme: "সরকারি প্রকল্প",
        nutrition: "পুষ্টি",
        logout: "লগ আউট",
        needMore: "আরও ফিচার চাই?",
        proSubtitle: "আমাদের প্রো সমাধান দেখুন।",
        proButton: "প্রো সংস্করণ"
      },
      usersidebar: {
        title: "গর্ভধারণ পরিচর্যা",
        weeks: "সপ্তাহ",
        settings: "সেটিংস",
        menu: {
          dashboard: "ড্যাশবোর্ড",
          appointments: "অ্যাপয়েন্টমেন্টস",
          doctors: "ডাক্তাররা",
          chat: "চ্যাট",
          chatAi: "এআই-এর সাথে চ্যাট",
          governmentScheme: "সরকারি প্রকল্প",
          babyGrowth: "শিশুর বৃদ্ধি",
          babyNames: "শিশুর নাম",
          articles: "প্রবন্ধ",
          reports: "রিপোর্ট"
        }
      },
      userNavbar: {
        emergencyHotlines: "জরুরি হটলাইন",
        hello: "হ্যালো,",
        logout: "লগ আউট",
        hotlineTitle: "জরুরি হটলাইন ও স্বাস্থ্য তথ্য",
        emergencyNumbers: "জরুরি নম্বর",
        healthInfo: "গুরুত্বপূর্ণ স্বাস্থ্য তথ্য",
        quickActions: "দ্রুত পদক্ষেপ",
        callEmergency: "জরুরি কল করুন",
        contactDoctor: "ডাক্তারের সাথে যোগাযোগ",
        pregnancySupport: "গর্ভধারণ সহায়তা",
        remember: "মনে রাখুন:"
      }
    }
  }
};

const supportedLngs = [
  "en",
  "as",
  "bn",
  "brx",
  "doi",
  "gu",
  "hi",
  "kn",
  "ks",
  "kok",
  "mai",
  "mni-Mtei",
  "ml",
  "mr",
  "ne",
  "or",
  "pa",
  "sa",
  "sat",
  "sd",
  "ta",
  "te",
  "ur"
];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs,
    fallbackLng: "en",
    nonExplicitSupportedLngs: true,
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"]
    },
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
