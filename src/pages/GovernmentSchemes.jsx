import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Mic, MicOff, Send, Download, Upload, CheckCircle, AlertCircle, X, Volume2, VolumeX, Globe } from 'lucide-react';
import UserNavbar from './Usernavbar';
import UserSidebar from './usersidebar';
import axios from 'axios';
import jsPDF from 'jspdf';
import '../cssonly/govtschemes.css';

// Indian Scheduled Languages + English
const LANGUAGES = [
  { code: 'en-IN', name: 'English', nativeName: 'English' },
  { code: 'hi-IN', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'bn-IN', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'te-IN', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'mr-IN', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'ta-IN', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'gu-IN', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'kn-IN', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml-IN', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pa-IN', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'or-IN', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
  { code: 'as-IN', name: 'Assamese', nativeName: 'অসমীয়া' },
  { code: 'ur-IN', name: 'Urdu', nativeName: 'اردو' },
  { code: 'ne-IN', name: 'Nepali', nativeName: 'नेपाली' },
  { code: 'sa-IN', name: 'Sanskrit', nativeName: 'संस्कृतम्' },
];

// Multilingual questions translations
const TRANSLATIONS = {
  'en-IN': {
    welcome: "Hello! I'll help you apply for {scheme}. This scheme provides: {benefits}. Let me guide you through the application process step by step.",
    fullName: "What is your full name (as per Aadhar card)?",
    age: "What is your age?",
    dateOfBirth: "What is your date of birth? (DD/MM/YYYY)",
    aadharNumber: "Please enter your 12-digit Aadhar number:",
    address: "What is your complete address?",
    mobileNumber: "What is your mobile number?",
    email: "What is your email address?",
    bankAccountNumber: "Enter your bank account number:",
    ifscCode: "Enter your bank IFSC code:",
    documents: "Please upload your documents now:\n📄 Aadhar Card\n📄 Marriage Certificate (if applicable)\n📄 Pregnancy Certificate\n📄 Bank Passbook\n\nUpload using the 📎 button below, then type 'done' when finished.",
    confirm: "Thank you! I have collected all your information. Please review:\n\n✅ Personal details collected\n✅ Bank details collected\n✅ Documents uploaded\n\nType 'confirm' to submit your application or 'edit' to start over.",
    success: "Excellent! Your application has been submitted successfully! Click the 'Generate & Download Acknowledgement' button below to download your PDF receipt.",
    gotIt: "Got it!",
    uploadMore: "Document received. You can upload more documents or type 'done' when finished.",
    noDocuments: "You haven't uploaded any documents yet. Please upload at least your Aadhar card using the 📎 button, then type 'done'.",
    typeConfirm: "Please type 'confirm' to submit your application or 'edit' to start over.",
    startOver: "No problem! Let's start over.",
    pdfDownloaded: "Your acknowledgement PDF has been downloaded! Reference Number: {refNumber}. Please save this reference number for future tracking.",
    selectLanguage: "Please select your preferred language:",
  },
  'hi-IN': {
    welcome: "नमस्ते! मैं आपको {scheme} के लिए आवेदन करने में मदद करूंगा। यह योजना प्रदान करती है: {benefits}। मैं आपको चरण दर चरण आवेदन प्रक्रिया के माध्यम से मार्गदर्शन करूंगा।",
    fullName: "आपका पूरा नाम क्या है (आधार कार्ड के अनुसार)?",
    age: "आपकी उम्र क्या है?",
    dateOfBirth: "आपकी जन्म तिथि क्या है? (दिन/माह/वर्ष)",
    aadharNumber: "कृपया अपना 12 अंकों का आधार नंबर दर्ज करें:",
    address: "आपका पूरा पता क्या है?",
    mobileNumber: "आपका मोबाइल नंबर क्या है?",
    email: "आपका ईमेल पता क्या है?",
    bankAccountNumber: "अपना बैंक खाता नंबर दर्ज करें:",
    ifscCode: "अपना बैंक IFSC कोड दर्ज करें:",
    documents: "कृपया अब अपने दस्तावेज़ अपलोड करें:\n📄 आधार कार्ड\n📄 विवाह प्रमाण पत्र (यदि लागू हो)\n📄 गर्भावस्था प्रमाण पत्र\n📄 बैंक पासबुक\n\n📎 बटन का उपयोग करके अपलोड करें, फिर समाप्त होने पर 'done' टाइप करें।",
    confirm: "धन्यवाद! मैंने आपकी सभी जानकारी एकत्र कर ली है। कृपया समीक्षा करें:\n\n✅ व्यक्तिगत विवरण एकत्रित\n✅ बैंक विवरण एकत्रित\n✅ दस्तावेज़ अपलोड किए गए\n\nअपना आवेदन जमा करने के लिए 'confirm' टाइप करें या फिर से शुरू करने के लिए 'edit' टाइप करें।",
    success: "बधाई हो! आपका आवेदन सफलतापूर्वक जमा हो गया है! अपनी PDF रसीद डाउनलोड करने के लिए नीचे 'Generate & Download Acknowledgement' बटन पर क्लिक करें।",
    gotIt: "समझ गया!",
    uploadMore: "दस्तावेज़ प्राप्त हुआ। आप और दस्तावेज़ अपलोड कर सकते हैं या समाप्त होने पर 'done' टाइप करें।",
    noDocuments: "आपने अभी तक कोई दस्तावेज़ अपलोड नहीं किया है। कृपया 📎 बटन का उपयोग करके कम से कम अपना आधार कार्ड अपलोड करें, फिर 'done' टाइप करें।",
    typeConfirm: "कृपया अपना आवेदन जमा करने के लिए 'confirm' टाइप करें या फिर से शुरू करने के लिए 'edit' टाइप करें।",
    startOver: "कोई बात नहीं! चलिए फिर से शुरू करते हैं।",
    pdfDownloaded: "आपकी पावती PDF डाउनलोड हो गई है! संदर्भ संख्या: {refNumber}। कृपया भविष्य में ट्रैकिंग के लिए इस संदर्भ संख्या को सहेजें।",
    selectLanguage: "कृपया अपनी पसंदीदा भाषा चुनें:",
  },
  'ta-IN': {
    welcome: "வணக்கம்! {scheme} க்கு விண்ணப்பிக்க உங்களுக்கு உதவுவேன். இந்த திட்டம் வழங்குகிறது: {benefits}. படிப்படியாக விண்ணப்ப செயல்முறையில் உங்களை வழிநடத்துவேன்.",
    fullName: "உங்கள் முழு பெயர் என்ன (ஆதார் அட்டையின்படி)?",
    age: "உங்கள் வயது என்ன?",
    dateOfBirth: "உங்கள் பிறந்த தேதி என்ன? (நாள்/மாதம்/ஆண்டு)",
    aadharNumber: "உங்கள் 12 இலக்க ஆதார் எண்ணை உள்ளிடவும்:",
    address: "உங்கள் முழு முகவரி என்ன?",
    mobileNumber: "உங்கள் மொபைல் எண் என்ன?",
    email: "உங்கள் மின்னஞ்சல் முகவரி என்ன?",
    bankAccountNumber: "உங்கள் வங்கி கணக்கு எண்ணை உள்ளிடவும்:",
    ifscCode: "உங்கள் வங்கி IFSC குறியீட்டை உள்ளிடவும்:",
    documents: "இப்போது உங்கள் ஆவணங்களை பதிவேற்றவும்:\n📄 ஆதார் அட்டை\n📄 திருமண சான்றிதழ் (தேவைப்பட்டால்)\n📄 கர்ப்ப சான்றிதழ்\n📄 வங்கி பாஸ்புக்\n\n📎 பொத்தானைப் பயன்படுத்தி பதிவேற்றவும், முடிந்ததும் 'done' என தட்டச்சு செய்யவும்.",
    confirm: "நன்றி! உங்கள் அனைத்து தகவல்களையும் சேகரித்துவிட்டேன். தயவுசெய்து மதிப்பாய்வு செய்யவும்:\n\n✅ தனிப்பட்ட விவரங்கள் சேகரிக்கப்பட்டன\n✅ வங்கி விவரங்கள் சேகரிக்கப்பட்டன\n✅ ஆவணங்கள் பதிவேற்றப்பட்டன\n\nவிண்ணப்பத்தை சமர்ப்பிக்க 'confirm' அல்லது மீண்டும் தொடங்க 'edit' என தட்டச்சு செய்யவும்.",
    success: "வாழ்த்துக்கள்! உங்கள் விண்ணப்பம் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது! PDF ரசீதை பதிவிறக்க கீழே உள்ள பொத்தானை கிளிக் செய்யவும்.",
    gotIt: "புரிந்தது!",
    uploadMore: "ஆவணம் பெறப்பட்டது. மேலும் ஆவணங்களை பதிவேற்றலாம் அல்லது முடிந்ததும் 'done' என தட்டச்சு செய்யவும்.",
    noDocuments: "நீங்கள் இன்னும் எந்த ஆவணத்தையும் பதிவேற்றவில்லை. 📎 பொத்தானைப் பயன்படுத்தி குறைந்தபட்சம் உங்கள் ஆதார் அட்டையை பதிவேற்றவும்.",
    typeConfirm: "விண்ணப்பத்தை சமர்ப்பிக்க 'confirm' அல்லது மீண்டும் தொடங்க 'edit' என தட்டச்சு செய்யவும்.",
    startOver: "பரவாயில்லை! மீண்டும் தொடங்குவோம்.",
    pdfDownloaded: "உங்கள் ஒப்புகை PDF பதிவிறக்கப்பட்டது! குறிப்பு எண்: {refNumber}.",
    selectLanguage: "உங்கள் விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்:",
  },
  'te-IN': {
    welcome: "నమస్కారం! {scheme} కోసం దరఖాస్తు చేయడంలో నేను మీకు సహాయం చేస్తాను. ఈ పథకం అందిస్తుంది: {benefits}. దరఖాస్తు ప్రక్రియలో మిమ్మల్ని అడుగడుగునా మార్గనిర్దేశం చేస్తాను.",
    fullName: "మీ పూర్తి పేరు ఏమిటి (ఆధార్ కార్డ్ ప్రకారం)?",
    age: "మీ వయస్సు ఎంత?",
    dateOfBirth: "మీ పుట్టిన తేదీ ఏమిటి? (రోజు/నెల/సంవత్సరం)",
    aadharNumber: "దయచేసి మీ 12 అంకెల ఆధార్ నంబర్ నమోదు చేయండి:",
    address: "మీ పూర్తి చిరునామా ఏమిటి?",
    mobileNumber: "మీ మొబైల్ నంబర్ ఏమిటి?",
    email: "మీ ఇమెయిల్ చిరునామా ఏమిటి?",
    bankAccountNumber: "మీ బ్యాంకు ఖాతా నంబర్ నమోదు చేయండి:",
    ifscCode: "మీ బ్యాంకు IFSC కోడ్ నమోదు చేయండి:",
    documents: "దయచేసి ఇప్పుడు మీ పత్రాలను అప్‌లోడ్ చేయండి:\n📄 ఆధార్ కార్డ్\n📄 వివాహ ధృవీకరణ పత్రం\n📄 గర్భధారణ ధృవీకరణ పత్రం\n📄 బ్యాంకు పాస్‌బుక్\n\n📎 బటన్ ఉపయోగించి అప్‌లోడ్ చేయండి, పూర్తయిన తర్వాత 'done' టైప్ చేయండి.",
    confirm: "ధన్యవాదాలు! మీ సమాచారం అంతా సేకరించాను. దయచేసి సమీక్షించండి:\n\n✅ వ్యక్తిగత వివరాలు సేకరించబడ్డాయి\n✅ బ్యాంకు వివరాలు సేకరించబడ్డాయి\n✅ పత్రాలు అప్‌లోడ్ చేయబడ్డాయి\n\nదరఖాస్తు సమర్పించడానికి 'confirm' లేదా మళ్ళీ ప్రారంభించడానికి 'edit' టైప్ చేయండి.",
    success: "అభినందనలు! మీ దరఖాస్తు విజయవంతంగా సమర్పించబడింది!",
    gotIt: "అర్థమైంది!",
    uploadMore: "పత్రం అందుకున్నాను. మీరు మరిన్ని పత్రాలను అప్‌లోడ్ చేయవచ్చు లేదా పూర్తయిన తర్వాత 'done' టైప్ చేయండి.",
    noDocuments: "మీరు ఇంకా ఏ పత్రాలను అప్‌లోడ్ చేయలేదు.",
    typeConfirm: "దయచేసి 'confirm' లేదా 'edit' టైప్ చేయండి.",
    startOver: "సరే! మళ్ళీ ప్రారంభిద్దాం.",
    pdfDownloaded: "మీ రసీదు PDF డౌన్‌లోడ్ చేయబడింది! రిఫరెన్స్ నంబర్: {refNumber}.",
    selectLanguage: "దయచేసి మీ ఇష్టమైన భాషను ఎంచుకోండి:",
  },
  'bn-IN': {
    welcome: "নমস্কার! আমি আপনাকে {scheme} এর জন্য আবেদন করতে সাহায্য করব। এই প্রকল্প প্রদান করে: {benefits}। আমি ধাপে ধাপে আবেদন প্রক্রিয়ায় আপনাকে গাইড করব।",
    fullName: "আপনার পুরো নাম কী (আধার কার্ড অনুযায়ী)?",
    age: "আপনার বয়স কত?",
    dateOfBirth: "আপনার জন্ম তারিখ কী? (দিন/মাস/বছর)",
    aadharNumber: "দয়া করে আপনার 12 সংখ্যার আধার নম্বর দিন:",
    address: "আপনার সম্পূর্ণ ঠিকানা কী?",
    mobileNumber: "আপনার মোবাইল নম্বর কী?",
    email: "আপনার ইমেইল ঠিকানা কী?",
    bankAccountNumber: "আপনার ব্যাংক অ্যাকাউন্ট নম্বর দিন:",
    ifscCode: "আপনার ব্যাংক IFSC কোড দিন:",
    documents: "এখন আপনার নথি আপলোড করুন:\n📄 আধার কার্ড\n📄 বিবাহের সার্টিফিকেট\n📄 গর্ভাবস্থার সার্টিফিকেট\n📄 ব্যাংক পাসবুক\n\n📎 বোতাম ব্যবহার করে আপলোড করুন, শেষ হলে 'done' টাইপ করুন।",
    confirm: "ধন্যবাদ! আমি আপনার সব তথ্য সংগ্রহ করেছি।\n\n✅ ব্যক্তিগত বিবরণ সংগৃহীত\n✅ ব্যাংক বিবরণ সংগৃহীত\n✅ নথি আপলোড হয়েছে\n\nজমা দিতে 'confirm' বা আবার শুরু করতে 'edit' টাইপ করুন।",
    success: "অভিনন্দন! আপনার আবেদন সফলভাবে জমা হয়েছে!",
    gotIt: "বুঝেছি!",
    uploadMore: "নথি পেয়েছি। আরও নথি আপলোড করতে পারেন বা 'done' টাইপ করুন।",
    noDocuments: "আপনি এখনও কোনো নথি আপলোড করেননি।",
    typeConfirm: "দয়া করে 'confirm' বা 'edit' টাইপ করুন।",
    startOver: "ঠিক আছে! আবার শুরু করি।",
    pdfDownloaded: "আপনার রসিদ PDF ডাউনলোড হয়েছে! রেফারেন্স নম্বর: {refNumber}।",
    selectLanguage: "অনুগ্রহ করে আপনার পছন্দের ভাষা নির্বাচন করুন:",
  },
  'mr-IN': {
    welcome: "नमस्कार! मी तुम्हाला {scheme} साठी अर्ज करण्यात मदत करेन। या योजनेत मिळतात: {benefits}. मी तुम्हाला अर्ज प्रक्रियेत टप्प्याटप्प्याने मार्गदर्शन करेन.",
    fullName: "तुमचे पूर्ण नाव काय आहे (आधार कार्डनुसार)?",
    age: "तुमचे वय किती आहे?",
    dateOfBirth: "तुमची जन्मतारीख काय आहे? (दिवस/महिना/वर्ष)",
    aadharNumber: "कृपया तुमचा 12 अंकी आधार क्रमांक प्रविष्ट करा:",
    address: "तुमचा पूर्ण पत्ता काय आहे?",
    mobileNumber: "तुमचा मोबाइल नंबर काय आहे?",
    email: "तुमचा ईमेल पत्ता काय आहे?",
    bankAccountNumber: "तुमचा बँक खाते क्रमांक प्रविष्ट करा:",
    ifscCode: "तुमचा बँक IFSC कोड प्रविष्ट करा:",
    documents: "कृपया आता तुमचे दस्तऐवज अपलोड करा:\n📄 आधार कार्ड\n📄 विवाह प्रमाणपत्र\n📄 गर्भधारणा प्रमाणपत्र\n📄 बँक पासबुक\n\n📎 बटण वापरून अपलोड करा, पूर्ण झाल्यावर 'done' टाइप करा.",
    confirm: "धन्यवाद! मी तुमची सर्व माहिती गोळा केली आहे.\n\n✅ वैयक्तिक तपशील गोळा केले\n✅ बँक तपशील गोळा केले\n✅ दस्तऐवज अपलोड केले\n\nसबमिट करण्यासाठी 'confirm' किंवा पुन्हा सुरू करण्यासाठी 'edit' टाइप करा.",
    success: "अभिनंदन! तुमचा अर्ज यशस्वीरित्या सबमिट झाला!",
    gotIt: "समजले!",
    uploadMore: "दस्तऐवज मिळाला. आणखी अपलोड करू शकता किंवा 'done' टाइप करा.",
    noDocuments: "तुम्ही अजून कोणताही दस्तऐवज अपलोड केलेला नाही.",
    typeConfirm: "कृपया 'confirm' किंवा 'edit' टाइप करा.",
    startOver: "ठीक आहे! पुन्हा सुरू करूया.",
    pdfDownloaded: "तुमची पावती PDF डाउनलोड झाली! संदर्भ क्रमांक: {refNumber}.",
    selectLanguage: "कृपया तुमची पसंतीची भाषा निवडा:",
  },
  'gu-IN': {
    welcome: "નમસ્તે! હું તમને {scheme} માટે અરજી કરવામાં મદદ કરીશ। આ યોજના આપે છે: {benefits}. હું તમને અરજી પ્રક્રિયામાં પગલે પગલે માર્ગદર્શન આપીશ.",
    fullName: "તમારું પૂરું નામ શું છે (આધાર કાર્ડ મુજબ)?",
    age: "તમારી ઉંમર કેટલી છે?",
    dateOfBirth: "તમારી જન્મ તારીખ શું છે? (દિવસ/મહિનો/વર્ષ)",
    aadharNumber: "કૃપા કરીને તમારો 12 અંકનો આધાર નંબર દાખલ કરો:",
    address: "તમારું સંપૂર્ણ સરનામું શું છે?",
    mobileNumber: "તમારો મોબાઈલ નંબર શું છે?",
    email: "તમારું ઈમેલ સરનામું શું છે?",
    bankAccountNumber: "તમારો બેંક ખાતા નંબર દાખલ કરો:",
    ifscCode: "તમારો બેંક IFSC કોડ દાખલ કરો:",
    documents: "કૃપા કરીને હવે તમારા દસ્તાવેજો અપલોડ કરો:\n📄 આધાર કાર્ડ\n📄 લગ્ન પ્રમાણપત્ર\n📄 ગર્ભાવસ્થા પ્રમાણપત્ર\n📄 બેંક પાસબુક\n\n📎 બટન વાપરીને અપલોડ કરો, પૂર્ણ થયા પછી 'done' ટાઈપ કરો.",
    confirm: "આભાર! મેં તમારી બધી માહિતી એકત્રિત કરી છે.\n\n✅ વ્યક્તિગત વિગતો એકત્રિત\n✅ બેંક વિગતો એકત્રિત\n✅ દસ્તાવેજો અપલોડ\n\nસબમિટ કરવા 'confirm' અથવા ફરીથી શરૂ કરવા 'edit' ટાઈપ કરો.",
    success: "અભિનંદન! તમારી અરજી સફળતાપૂર્વક સબમિટ થઈ!",
    gotIt: "સમજાયું!",
    uploadMore: "દસ્તાવેજ મળ્યો. વધુ અપલોડ કરી શકો છો અથવા 'done' ટાઈપ કરો.",
    noDocuments: "તમે હજી કોઈ દસ્તાવેજ અપલોડ કર્યો નથી.",
    typeConfirm: "કૃપા કરીને 'confirm' અથવા 'edit' ટાઈપ કરો.",
    startOver: "ઠીક છે! ફરીથી શરૂ કરીએ.",
    pdfDownloaded: "તમારી રસીદ PDF ડાઉનલોડ થઈ! સંદર્ભ નંબર: {refNumber}.",
    selectLanguage: "કૃપા કરીને તમારી પસંદગીની ભાષા પસંદ કરો:",
  },
  'kn-IN': {
    welcome: "ನಮಸ್ಕಾರ! {scheme} ಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ. ಈ ಯೋಜನೆ ಒದಗಿಸುತ್ತದೆ: {benefits}. ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿ ಹಂತ ಹಂತವಾಗಿ ಮಾರ್ಗದರ್ಶನ ಮಾಡುತ್ತೇನೆ.",
    fullName: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು ಏನು (ಆಧಾರ್ ಕಾರ್ಡ್ ಪ್ರಕಾರ)?",
    age: "ನಿಮ್ಮ ವಯಸ್ಸು ಎಷ್ಟು?",
    dateOfBirth: "ನಿಮ್ಮ ಹುಟ್ಟಿದ ದಿನಾಂಕ ಏನು?",
    aadharNumber: "ದಯವಿಟ್ಟು ನಿಮ್ಮ 12 ಅಂಕಿ ಆಧಾರ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ:",
    address: "ನಿಮ್ಮ ಪೂರ್ಣ ವಿಳಾಸ ಏನು?",
    mobileNumber: "ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಏನು?",
    email: "ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸ ಏನು?",
    bankAccountNumber: "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ:",
    ifscCode: "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ IFSC ಕೋಡ್ ನಮೂದಿಸಿ:",
    documents: "ದಯವಿಟ್ಟು ಈಗ ನಿಮ್ಮ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ಮುಗಿದ ನಂತರ 'done' ಟೈಪ್ ಮಾಡಿ.",
    confirm: "ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಎಲ್ಲಾ ಮಾಹಿತಿ ಸಂಗ್ರಹಿಸಿದ್ದೇನೆ. ಸಲ್ಲಿಸಲು 'confirm' ಅಥವಾ ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಲು 'edit' ಟೈಪ್ ಮಾಡಿ.",
    success: "ಅಭಿನಂದನೆಗಳು! ನಿಮ್ಮ ಅರ್ಜಿ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ!",
    gotIt: "ಅರ್ಥವಾಯಿತು!",
    uploadMore: "ದಾಖಲೆ ಸ್ವೀಕರಿಸಲಾಗಿದೆ.",
    noDocuments: "ನೀವು ಇನ್ನೂ ಯಾವುದೇ ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿಲ್ಲ.",
    typeConfirm: "ದಯವಿಟ್ಟು 'confirm' ಅಥವಾ 'edit' ಟೈಪ್ ಮಾಡಿ.",
    startOver: "ಸರಿ! ಮತ್ತೆ ಪ್ರಾರಂಭಿಸೋಣ.",
    pdfDownloaded: "ನಿಮ್ಮ ರಸೀದಿ PDF ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ! ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ: {refNumber}.",
    selectLanguage: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:",
  },
  'ml-IN': {
    welcome: "നമസ്കാരം! {scheme} ന് അപേക്ഷിക്കാൻ ഞാൻ നിങ്ങളെ സഹായിക്കാം. ഈ പദ്ധതി നൽകുന്നു: {benefits}. ഘട്ടം ഘട്ടമായി അപേക്ഷാ പ്രക്രിയയിലൂടെ നിങ്ങളെ നയിക്കാം.",
    fullName: "നിങ്ങളുടെ മുഴുവൻ പേര് എന്താണ് (ആധാർ കാർഡ് പ്രകാരം)?",
    age: "നിങ്ങളുടെ പ്രായം എത്ര?",
    dateOfBirth: "നിങ്ങളുടെ ജനന തീയതി എന്താണ്?",
    aadharNumber: "നിങ്ങളുടെ 12 അക്ക ആധാർ നമ്പർ നൽകുക:",
    address: "നിങ്ങളുടെ പൂർണ്ണ വിലാസം എന്താണ്?",
    mobileNumber: "നിങ്ങളുടെ മൊബൈൽ നമ്പർ എന്താണ്?",
    email: "നിങ്ങളുടെ ഇമെയിൽ വിലാസം എന്താണ്?",
    bankAccountNumber: "നിങ്ങളുടെ ബാങ്ക് അക്കൗണ്ട് നമ്പർ നൽകുക:",
    ifscCode: "നിങ്ങളുടെ ബാങ്ക് IFSC കോഡ് നൽകുക:",
    documents: "ഇപ്പോൾ നിങ്ങളുടെ രേഖകൾ അപ്‌ലോഡ് ചെയ്യുക. പൂർത്തിയായാൽ 'done' ടൈപ്പ് ചെയ്യുക.",
    confirm: "നന്ദി! നിങ്ങളുടെ എല്ലാ വിവരങ്ങളും ശേഖരിച്ചു. സമർപ്പിക്കാൻ 'confirm' അല്ലെങ്കിൽ വീണ്ടും ആരംഭിക്കാൻ 'edit' ടൈപ്പ് ചെയ്യുക.",
    success: "അഭിനന്ദനങ്ങൾ! നിങ്ങളുടെ അപേക്ഷ വിജയകരമായി സമർപ്പിച്ചു!",
    gotIt: "മനസ്സിലായി!",
    uploadMore: "രേഖ ലഭിച്ചു.",
    noDocuments: "നിങ്ങൾ ഇതുവരെ രേഖകളൊന്നും അപ്‌ലോഡ് ചെയ്തിട്ടില്ല.",
    typeConfirm: "ദയവായി 'confirm' അല്ലെങ്കിൽ 'edit' ടൈപ്പ് ചെയ്യുക.",
    startOver: "ശരി! വീണ്ടും ആരംഭിക്കാം.",
    pdfDownloaded: "നിങ്ങളുടെ രസീത് PDF ഡൗൺലോഡ് ചെയ്തു! റഫറൻസ് നമ്പർ: {refNumber}.",
    selectLanguage: "നിങ്ങളുടെ ഇഷ്ടപ്പെട്ട ഭാഷ തിരഞ്ഞെടുക്കുക:",
  },
  'pa-IN': {
    welcome: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ {scheme} ਲਈ ਅਰਜ਼ੀ ਦੇਣ ਵਿੱਚ ਤੁਹਾਡੀ ਮਦਦ ਕਰਾਂਗਾ। ਇਹ ਯੋਜਨਾ ਦਿੰਦੀ ਹੈ: {benefits}.",
    fullName: "ਤੁਹਾਡਾ ਪੂਰਾ ਨਾਮ ਕੀ ਹੈ (ਆਧਾਰ ਕਾਰਡ ਅਨੁਸਾਰ)?",
    age: "ਤੁਹਾਡੀ ਉਮਰ ਕਿੰਨੀ ਹੈ?",
    dateOfBirth: "ਤੁਹਾਡੀ ਜਨਮ ਮਿਤੀ ਕੀ ਹੈ?",
    aadharNumber: "ਆਪਣਾ 12 ਅੰਕਾਂ ਦਾ ਆਧਾਰ ਨੰਬਰ ਦਿਓ:",
    address: "ਤੁਹਾਡਾ ਪੂਰਾ ਪਤਾ ਕੀ ਹੈ?",
    mobileNumber: "ਤੁਹਾਡਾ ਮੋਬਾਈਲ ਨੰਬਰ ਕੀ ਹੈ?",
    email: "ਤੁਹਾਡਾ ਈਮੇਲ ਪਤਾ ਕੀ ਹੈ?",
    bankAccountNumber: "ਆਪਣਾ ਬੈਂਕ ਖਾਤਾ ਨੰਬਰ ਦਿਓ:",
    ifscCode: "ਆਪਣਾ ਬੈਂਕ IFSC ਕੋਡ ਦਿਓ:",
    documents: "ਹੁਣ ਆਪਣੇ ਦਸਤਾਵੇਜ਼ ਅੱਪਲੋਡ ਕਰੋ। ਮੁਕੰਮਲ ਹੋਣ ਤੇ 'done' ਟਾਈਪ ਕਰੋ।",
    confirm: "ਧੰਨਵਾਦ! ਮੈਂ ਤੁਹਾਡੀ ਸਾਰੀ ਜਾਣਕਾਰੀ ਇਕੱਠੀ ਕਰ ਲਈ ਹੈ। ਜਮ੍ਹਾਂ ਕਰਨ ਲਈ 'confirm' ਜਾਂ ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ 'edit' ਟਾਈਪ ਕਰੋ।",
    success: "ਮੁਬਾਰਕਾਂ! ਤੁਹਾਡੀ ਅਰਜ਼ੀ ਸਫਲਤਾਪੂਰਵਕ ਜਮ੍ਹਾਂ ਹੋ ਗਈ!",
    gotIt: "ਸਮਝ ਗਿਆ!",
    uploadMore: "ਦਸਤਾਵੇਜ਼ ਮਿਲ ਗਿਆ।",
    noDocuments: "ਤੁਸੀਂ ਅਜੇ ਕੋਈ ਦਸਤਾਵੇਜ਼ ਅੱਪਲੋਡ ਨਹੀਂ ਕੀਤਾ।",
    typeConfirm: "ਕਿਰਪਾ ਕਰਕੇ 'confirm' ਜਾਂ 'edit' ਟਾਈਪ ਕਰੋ।",
    startOver: "ਠੀਕ ਹੈ! ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰੀਏ।",
    pdfDownloaded: "ਤੁਹਾਡੀ ਰਸੀਦ PDF ਡਾਊਨਲੋਡ ਹੋ ਗਈ! ਹਵਾਲਾ ਨੰਬਰ: {refNumber}.",
    selectLanguage: "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀ ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ ਚੁਣੋ:",
  },
};

// Function to get translation with fallback to English
const getTranslation = (langCode, key, replacements = {}) => {
  const lang = TRANSLATIONS[langCode] || TRANSLATIONS['en-IN'];
  let text = lang[key] || TRANSLATIONS['en-IN'][key] || key;
  Object.keys(replacements).forEach(k => {
    text = text.replace(`{${k}}`, replacements[k]);
  });
  return text;
};

// Application form step IDs
const STEP_IDS = ['fullName', 'age', 'dateOfBirth', 'aadharNumber', 'mobileNumber', 'documents', 'confirm'];

const GovernmentSchemes = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('schemes');
  const [eligibleSchemes, setEligibleSchemes] = useState([]);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [isApplying, setIsApplying] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [collectedData, setCollectedData] = useState({});
  const [uploadedDocs, setUploadedDocs] = useState([]);
  const [isComplete, setIsComplete] = useState(false);
  const [userData, setUserData] = useState(null);
  const [currentStep, setCurrentStep] = useState(-1); // -1 = language selection
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  useEffect(() => {
    // Load user data from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUserData(user);
      fetchEligibleSchemes(user);
    } else {
      // If no user data, fetch with default values
      console.log('No user data found, using defaults');
      fetchEligibleSchemes({});
    }

    // Initialize Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchEligibleSchemes = async (user) => {
    try {
      // Calculate user data for eligibility
      const userAge = user?.age || calculateAge(user?.dob) || 25;
      const requestData = {
        userData: {
          age: userAge,
          annual_income: user?.annual_income || 250000,
          is_pregnant: user?.is_pregnant !== undefined ? user.is_pregnant : true,
          number_of_children: user?.number_of_children || 0
        }
      };
      
      console.log('Fetching schemes with data:', requestData);
      
      const response = await axios.post('http://localhost:5000/api/govt-schemes/eligible', requestData);
      
      console.log('Schemes response:', response.data);
      
      if (response.data && response.data.schemes) {
        setEligibleSchemes(response.data.schemes);
        console.log('Set schemes:', response.data.schemes.length);
      } else {
        console.error('No schemes in response');
        setEligibleSchemes([]);
      }
    } catch (error) {
      console.error('Error fetching schemes:', error);
      console.error('Error details:', error.response?.data || error.message);
      // Show an error message to the user
      alert('Failed to load schemes. Please check console for details.');
    }
  };

  const calculateAge = (dob) => {
    if (!dob) return 25;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleSchemeClick = (scheme) => {
    setSelectedScheme(scheme);
    setShowLanguageModal(true);
  };

  // Handle language selection and start the chat
  const handleLanguageSelect = (langCode) => {
    setSelectedLanguage(langCode);
    setShowLanguageModal(false);
    setIsApplying(true);
    setCurrentStep(0);
    setCollectedData({});
    setUploadedDocs([]);
    setIsComplete(false);
    
    // Update speech recognition language
    if (recognitionRef.current) {
      recognitionRef.current.lang = langCode;
    }
    
    // Start with greeting + first question in selected language
    const welcomeText = getTranslation(langCode, 'welcome', {
      scheme: selectedScheme.name,
      benefits: selectedScheme.benefits
    });
    const firstQuestion = getTranslation(langCode, STEP_IDS[0]);
    
    const welcomeMsg = {
      id: 1,
      text: `🎉 ${welcomeText}`,
      sender: 'ai',
      timestamp: new Date()
    };
    
    const questionMsg = {
      id: 2,
      text: firstQuestion,
      sender: 'ai',
      timestamp: new Date()
    };
    
    setMessages([welcomeMsg, questionMsg]);
    
    // Speak the messages
    if (audioEnabled) {
      speakText(welcomeText + ". " + firstQuestion, langCode);
    }
  };

  // Text-to-Speech function
  const speakText = (text, langCode = selectedLanguage) => {
    if (!synthRef.current || !audioEnabled) return;
    
    // Cancel any ongoing speech
    synthRef.current.cancel();
    
    // Clean up text for speech (remove emojis and special characters)
    const cleanText = text.replace(/[^\w\s\u0900-\u097F\u0980-\u09FF\u0A00-\u0A7F\u0A80-\u0AFF\u0B00-\u0B7F\u0B80-\u0BFF\u0C00-\u0C7F\u0C80-\u0CFF\u0D00-\u0D7F\u0D80-\u0DFF,.?!'"-]/g, '');
    
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = langCode || 'en-IN';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    synthRef.current.speak(utterance);
  };

  // Stop speaking
  const stopSpeaking = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  // Toggle audio
  const toggleAudio = () => {
    if (isSpeaking) {
      stopSpeaking();
    }
    setAudioEnabled(!audioEnabled);
  };

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in your browser');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      // Update language for speech recognition
      if (selectedLanguage) {
        recognitionRef.current.lang = selectedLanguage;
      }
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  // Simulated chatbot - process user response and move to next step
  const processUserResponse = (userInput) => {
    const stepId = STEP_IDS[currentStep];
    const lang = selectedLanguage || 'en-IN';
    
    // Handle confirmation step
    if (stepId === 'confirm') {
      if (userInput.toLowerCase() === 'confirm') {
        setIsComplete(true);
        const successText = getTranslation(lang, 'success');
        return {
          text: `🎉 ${successText}`,
          isComplete: true
        };
      } else if (userInput.toLowerCase() === 'edit') {
        setCurrentStep(0);
        setCollectedData({});
        const startOverText = getTranslation(lang, 'startOver');
        const firstQuestion = getTranslation(lang, STEP_IDS[0]);
        return {
          text: `${startOverText}\n\n${firstQuestion}`,
          isComplete: false
        };
      } else {
        return {
          text: getTranslation(lang, 'typeConfirm'),
          isComplete: false
        };
      }
    }
    
    // Handle document upload step
    if (stepId === 'documents') {
      if (userInput.toLowerCase() === 'done') {
        if (uploadedDocs.length === 0) {
          return {
            text: `⚠️ ${getTranslation(lang, 'noDocuments')}`,
            isComplete: false
          };
        }
        // Move to confirmation step
        const nextStep = currentStep + 1;
        setCurrentStep(nextStep);
        
        // Create summary
        const summary = `📋 **Application Summary**\n\n` +
          `👤 Name: ${collectedData.fullName || 'N/A'}\n` +
          `🎂 Age: ${collectedData.age || 'N/A'}\n` +
          `📅 DOB: ${collectedData.dateOfBirth || 'N/A'}\n` +
          `🆔 Aadhar: ${collectedData.aadharNumber ? '****' + collectedData.aadharNumber.slice(-4) : 'N/A'}\n` +
          `📍 Address: ${collectedData.address || 'N/A'}\n` +
          `📱 Mobile: ${collectedData.mobileNumber || 'N/A'}\n` +
          `📧 Email: ${collectedData.email || 'N/A'}\n` +
          `🏦 Bank Account: ****${(collectedData.bankAccountNumber || '').slice(-4)}\n` +
          `📄 Documents Uploaded: ${uploadedDocs.length}\n` +
          uploadedDocs.map(d => `   • ${d.name}`).join('\n');
        
        const confirmQuestion = getTranslation(lang, 'confirm');
        return {
          text: summary + "\n\n" + confirmQuestion,
          isComplete: false
        };
      }
      return {
        text: getTranslation(lang, 'uploadMore'),
        isComplete: false
      };
    }
    
    // Save the collected data
    setCollectedData(prev => ({ ...prev, [stepId]: userInput }));
    
    // Move to next step
    const nextStep = currentStep + 1;
    setCurrentStep(nextStep);
    
    // Provide feedback
    const gotItText = getTranslation(lang, 'gotIt');
    const nextQuestion = getTranslation(lang, STEP_IDS[nextStep]);
    
    return {
      text: `✅ ${gotItText}\n\n${nextQuestion}`,
      isComplete: false
    };
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    
    const userInput = inputValue;
    setInputValue('');
    
    // Simulate typing delay
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Process user response with simulated chatbot
    const response = processUserResponse(userInput);
    
    const aiMessage = {
      id: messages.length + 2,
      text: response.text,
      sender: 'ai',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMessage]);
    setIsLoading(false);
    
    // Speak the AI response
    if (audioEnabled) {
      speakText(response.text, selectedLanguage);
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const newDocs = files.map(file => ({
      name: file.name,
      size: file.size,
      type: file.type,
      file: file
    }));
    setUploadedDocs(prev => [...prev, ...newDocs]);
    
    const docMessage = {
      id: messages.length + 1,
      text: `✅ Uploaded: ${files.map(f => f.name).join(', ')}`,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, docMessage]);
    
    // AI acknowledgement of upload
    const lang = selectedLanguage || 'en-IN';
    const ackText = getTranslation(lang, 'uploadMore');
    
    setTimeout(() => {
      const ackMessage = {
        id: messages.length + 2,
        text: `📎 ${files.map(f => f.name).join(', ')}\n\n${ackText}`,
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, ackMessage]);
      
      // Speak the acknowledgement
      if (audioEnabled) {
        speakText(ackText, lang);
      }
    }, 500);
  };

  const generateAcknowledgementPDF = () => {
    try {
      setIsLoading(true);
      
      // Generate reference number locally
      const refNumber = `GOV-${selectedScheme.id.slice(0, 3).toUpperCase()}-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(10000 + Math.random() * 90000)}`;
      const applicationDate = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
      const applicationTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
      
      // Generate PDF using jsPDF
      const doc = new jsPDF();
      
      // Header
      doc.setFillColor(102, 126, 234);
      doc.rect(0, 0, 210, 40, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.text('Government Scheme Application', 105, 18, { align: 'center' });
      doc.setFontSize(14);
      doc.text('Acknowledgement Receipt', 105, 28, { align: 'center' });
      
      // Reset text color
      doc.setTextColor(0, 0, 0);
      
      // Reference Number (highlighted)
      doc.setFontSize(12);
      doc.setFillColor(240, 240, 240);
      doc.rect(15, 50, 180, 12, 'F');
      doc.setFont('helvetica', 'bold');
      doc.text(`Reference Number: ${refNumber}`, 20, 58);
      doc.setFont('helvetica', 'normal');
      
      // Scheme Details
      let yPos = 75;
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Scheme Details', 20, yPos);
      yPos += 10;
      
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text(`Scheme Name: ${selectedScheme.name}`, 20, yPos);
      yPos += 7;
      const descLines = doc.splitTextToSize(`Description: ${selectedScheme.description}`, 170);
      descLines.forEach(line => {
        doc.text(line, 20, yPos);
        yPos += 5;
      });
      yPos += 10;
      
      // Applicant Details
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Applicant Details', 20, yPos);
      yPos += 10;
      
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text(`Full Name: ${collectedData.fullName || 'N/A'}`, 20, yPos);
      yPos += 7;
      doc.text(`Age: ${collectedData.age || 'N/A'}`, 20, yPos);
      yPos += 7;
      doc.text(`Date of Birth: ${collectedData.dateOfBirth || 'N/A'}`, 20, yPos);
      yPos += 7;
      doc.text(`Aadhar Number: ${collectedData.aadharNumber ? 'XXXX-XXXX-' + collectedData.aadharNumber.slice(-4) : 'N/A'}`, 20, yPos);
      yPos += 7;
      doc.text(`Mobile Number: ${collectedData.mobileNumber || 'N/A'}`, 20, yPos);
      yPos += 7;
      doc.text(`Email: ${collectedData.email || 'N/A'}`, 20, yPos);
      yPos += 7;
      const addrLines = doc.splitTextToSize(`Address: ${collectedData.address || 'N/A'}`, 170);
      addrLines.forEach(line => {
        doc.text(line, 20, yPos);
        yPos += 5;
      });
      yPos += 10;
      
      // Bank Details
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Bank Details', 20, yPos);
      yPos += 10;
      
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text(`Bank Account: ${collectedData.bankAccountNumber ? 'XXXX' + collectedData.bankAccountNumber.slice(-4) : 'N/A'}`, 20, yPos);
      yPos += 7;
      doc.text(`IFSC Code: ${collectedData.ifscCode || 'N/A'}`, 20, yPos);
      yPos += 15;
      
      // Documents Submitted
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Documents Uploaded', 20, yPos);
      yPos += 10;
      
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      if (uploadedDocs.length > 0) {
        uploadedDocs.forEach((uploadedDoc, index) => {
          doc.text(`${index + 1}. ${uploadedDoc.name}`, 25, yPos);
          yPos += 6;
        });
      } else {
        doc.text('No documents uploaded', 25, yPos);
        yPos += 6;
      }
      yPos += 10;
      
      // Application Details
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Application Details', 20, yPos);
      yPos += 10;
      
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text(`Application Date: ${applicationDate}`, 20, yPos);
      yPos += 7;
      doc.text(`Application Time: ${applicationTime}`, 20, yPos);
      yPos += 15;
      
      // Status
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Status', 20, yPos);
      yPos += 10;
      
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.setFillColor(220, 255, 220);
      doc.rect(20, yPos - 5, 170, 10, 'F');
      doc.text('Submitted - Pending Verification', 25, yPos + 2);
      yPos += 20;
      
      // Next Steps
      const nextSteps = [
        'Your application has been successfully submitted',
        'You will receive a verification call within 7 working days',
        'Keep your original documents ready for verification',
        'You can track your application status using the reference number'
      ];
      
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Next Steps', 20, yPos);
      yPos += 10;
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      nextSteps.forEach((step, index) => {
        const lines = doc.splitTextToSize(`${index + 1}. ${step}`, 170);
        lines.forEach(line => {
          doc.text(line, 25, yPos);
          yPos += 5;
        });
      });
      
      // Footer
      doc.setFontSize(9);
      doc.setTextColor(128, 128, 128);
      doc.text('This is a computer-generated document and does not require a signature.', 105, 280, { align: 'center' });
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, 285, { align: 'center' });
      
      // Save PDF
      doc.save(`${refNumber}_Acknowledgement.pdf`);
      
      // Add success message to chat
      const successMessage = {
        id: messages.length + 1,
        text: `✅ ${getTranslation(selectedLanguage || 'en-IN', 'pdfDownloaded', { refNumber })}`,
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, successMessage]);
      
      // Speak the success message
      if (audioEnabled) {
        speakText(getTranslation(selectedLanguage || 'en-IN', 'pdfDownloaded', { refNumber }), selectedLanguage);
      }
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate acknowledgement. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToSchemes = () => {
    stopSpeaking();
    setIsApplying(false);
    setSelectedScheme(null);
    setMessages([]);
    setCollectedData({});
    setUploadedDocs([]);
    setIsComplete(false);
    setCurrentStep(-1);
    setSelectedLanguage(null);
    setShowLanguageModal(false);
  };

  // Language Selection Modal
  if (showLanguageModal && selectedScheme) {
    return (
      <div className="govt-schemes-page">
        <UserNavbar />
        <div className="govt-schemes-container">
          <UserSidebar activeTab="govt-schemes" setActiveTab={setActiveTab} />
          <main className="govt-schemes-main">
            <div className="language-modal-overlay">
              <div className="language-modal">
                <div className="language-modal-header">
                  <Globe size={32} />
                  <h2>Select Your Preferred Language</h2>
                  <p>भाषा चुनें | ভাষা নির্বাচন করুন | மொழி தேர்ந்தெடு</p>
                </div>
                <p className="scheme-info-text">Applying for: <strong>{selectedScheme.name}</strong></p>
                <div className="language-grid">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      className="language-option"
                      onClick={() => handleLanguageSelect(lang.code)}
                    >
                      <span className="lang-native">{lang.nativeName}</span>
                      <span className="lang-english">{lang.name}</span>
                    </button>
                  ))}
                </div>
                <button 
                  className="cancel-btn"
                  onClick={() => {
                    setShowLanguageModal(false);
                    setSelectedScheme(null);
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (isApplying && selectedScheme) {
    return (
      <div className="govt-schemes-page">
        <UserNavbar />
        <div className="govt-schemes-container">
          <UserSidebar activeTab="govt-schemes" setActiveTab={setActiveTab} />
          
          <main className="govt-schemes-main">
            <div className="application-header">
              <button onClick={handleBackToSchemes} className="back-btn">
                ← Back to Schemes
              </button>
              <div className="header-content">
                <h1>{selectedScheme.name}</h1>
                <p>{selectedScheme.description}</p>
              </div>
              <div className="header-controls">
                <button
                  onClick={toggleAudio}
                  className={`audio-toggle-btn ${audioEnabled ? 'enabled' : 'disabled'}`}
                  title={audioEnabled ? 'Mute Audio' : 'Enable Audio'}
                >
                  {audioEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                  <span>{audioEnabled ? 'Audio On' : 'Audio Off'}</span>
                </button>
                {selectedLanguage && (
                  <span className="selected-lang-badge">
                    {LANGUAGES.find(l => l.code === selectedLanguage)?.nativeName}
                  </span>
                )}
              </div>
            </div>

            <div className="application-content">
              <div className="chat-section">
                <div className="messages-container">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`message ${message.sender === 'user' ? 'user-msg' : 'ai-msg'}`}
                    >
                      <div className="message-bubble">
                        <p style={{ whiteSpace: 'pre-wrap' }}>{message.text}</p>
                        <span className="message-time">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="message ai-msg">
                      <div className="message-bubble loading">
                        <div className="typing-indicator">
                          <span></span><span></span><span></span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="input-section">
                  <form onSubmit={handleSendMessage} className="message-form">
                    <button
                      type="button"
                      onClick={handleVoiceInput}
                      className={`voice-btn ${isListening ? 'listening' : ''}`}
                      title="Voice Input"
                    >
                      {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                    </button>
                    <input
                      type="text"
                      placeholder={isListening ? "Listening..." : "Type your response..."}
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      disabled={isLoading || isListening}
                      className="message-input"
                    />
                    <label className="upload-btn" title="Upload Document">
                      <Upload size={20} />
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={handleFileUpload}
                        style={{ display: 'none' }}
                      />
                    </label>
                    <button
                      type="submit"
                      disabled={isLoading || !inputValue.trim()}
                      className="send-btn"
                    >
                      <Send size={20} />
                    </button>
                  </form>
                  
                  {uploadedDocs.length > 0 && (
                    <div className="uploaded-docs">
                      <p className="docs-title">📎 Uploaded Documents ({uploadedDocs.length}):</p>
                      <div className="docs-list">
                        {uploadedDocs.map((doc, index) => (
                          <span key={index} className="doc-badge">
                            {doc.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {isComplete && uploadedDocs.length > 0 && (
                    <button onClick={generateAcknowledgementPDF} className="submit-btn">
                      <Download size={20} />
                      Generate & Download Acknowledgement
                    </button>
                  )}
                </div>
              </div>

              <div className="info-panel">
                <h3>Required Documents</h3>
                <ul className="doc-checklist">
                  {selectedScheme.documents_required.map((doc, index) => {
                    const isUploaded = uploadedDocs.some(d => 
                      d.name.toLowerCase().includes(doc.toLowerCase().split(' ')[0])
                    );
                    return (
                      <li key={index} className={isUploaded ? 'checked' : ''}>
                        {isUploaded ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                        {doc}
                      </li>
                    );
                  })}
                </ul>

                <div className="scheme-info">
                  <h3>Benefits</h3>
                  <p>{selectedScheme.benefits}</p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="govt-schemes-page">
      <UserNavbar />
      <div className="govt-schemes-container">
        <UserSidebar activeTab="govt-schemes" setActiveTab={setActiveTab} />
        
        <main className="govt-schemes-main">
          <div className="schemes-header">
            <div>
                <button 
                  onClick={() => fetchEligibleSchemes(userData || {})} 
                  style={{
                    marginTop: '16px',
                    padding: '12px 24px',
                    background: '#667eea',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}
                >
                  Retry Loading Schemes
                </button>
              <h1>Government Schemes</h1>
              <p>Schemes you are eligible for based on your profile</p>
            </div>
            <div className="stats">
              <div className="stat-box">
                <span className="stat-number">{eligibleSchemes.length}</span>
                <span className="stat-label">Eligible Schemes</span>
              </div>
            </div>
          </div>

          <div className="schemes-grid">
            {eligibleSchemes.length === 0 ? (
              <div className="no-schemes">
                <FileText size={48} />
                <p>Loading eligible schemes...</p>
              </div>
            ) : (
              eligibleSchemes.map((scheme) => (
                <div key={scheme.id} className="scheme-card">
                  <div className="scheme-header">
                    <FileText size={24} />
                    <span className="eligible-badge">✓ Eligible</span>
                  </div>
                  <h3>{scheme.name}</h3>
                  <p className="scheme-desc">{scheme.description}</p>
                  <div className="scheme-details">
                    <div className="detail-item">
                      <strong>Benefits:</strong>
                      <p>{scheme.benefits}</p>
                    </div>
                    <div className="detail-item">
                      <strong>Required Documents:</strong>
                      <p>{scheme.documents_required.join(', ')}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSchemeClick(scheme)}
                    className="apply-btn"
                  >
                    Apply Now →
                  </button>
                </div>
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default GovernmentSchemes;
