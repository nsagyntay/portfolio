/* All texts of the website in three languages.
   Keys match the data-i18n / data-i18n-aria attributes in index.html. */
const TRANSLATIONS = {
  en: {
    "pageTitle": "Sagyntay Nazerke — Personal Portfolio",
    "metaDescription": "Personal study portfolio of Sagyntay Nazerke, Information Systems student at KBTU.",
    "skip": "Skip to main content",
    "brand": "Nazerke",
    "name": "Sagyntay Nazerke",
    "navLabel": "Main navigation",
    "langGroup": "Choose language",
    "menuOpen": "Open menu",
    "menuClose": "Close menu",

    "nav.home": "Home",
    "nav.about": "About Me",
    "nav.education": "Education",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.achievements": "Achievements",
    "nav.interests": "Interests",
    "nav.activities": "Activities",
    "nav.plans": "Future Plans",
    "nav.contact": "Contact",

    "hero.badge": "Information Systems student · KBTU",
    "hero.titleBefore": "Hi, I'm Nazerke. Welcome to my ",
    "hero.titleAccent": "portfolio",
    "hero.titleAfter": ".",
    "hero.intro": "I study at Kazakh-British Technical University. Here you can see my studies, projects and achievements.",
    "hero.btnWork": "View my work",
    "hero.linkContact": "Get in touch",
    "hero.scroll": "Scroll",

    "about.title": "About Me",
    "about.lead": "My name is Sagyntay Nazerke. I study Information Systems at the School of Information Technology and Engineering (SITE) of Kazakh-British Technical University.",
    "about.text": "I graduated from School No. 44 in Karkaraly. I enjoy chess and swimming, and my goal is to become a UI/UX designer.",

    "work.eyebrow": "Portfolio",
    "work.title": "A closer look",

    "education.title": "Education",
    "edu.kbtu.status": "Now",
    "edu.kbtu.name": "Kazakh-British Technical University (KBTU)",
    "edu.kbtu.school": "School of Information Technology and Engineering (SITE)",
    "edu.kbtu.major": "Major: Information Systems",
    "edu.school.status": "Before",
    "edu.school.name": "School No. 44, Karkaraly",

    "skills.title": "Skills",
    "skills.subjectsTitle": "Completed subjects",
    "skills.webdev": "Web Development",
    "skills.oop": "Object-Oriented Programming (OOP)",
    "skills.techTitle": "Technologies",

    "projects.title": "Projects",
    "proj1.title": "Personal Portfolio Website",
    "proj1.text": "This website: a responsive one-page portfolio that switches between Kazakh, Russian and English.",
    "proj1.tag": "3 languages",
    "proj2.title": "Research-Oriented University System",
    "proj2.text": "A group project written in Java and based on the principles of object-oriented programming.",
    "proj2.tag": "Group project",

    "achievements.title": "Achievements",
    "ach.category": "1st category in chess",
    "ach.tournaments": "Prize-winner of international and regional chess tournaments",
    "ach.olympiads": "Participant of mathematics olympiads",

    "interests.title": "Interests",
    "interests.chess": "Chess",
    "interests.swimming": "Swimming",

    "activities.title": "Activities",
    "act.basketball": "Former member of a basketball club",
    "act.chessClub": "Member of a chess club",

    "plans.title": "Future Plans",
    "plans.text": "My goal is to become a UI/UX designer.",

    "contact.eyebrow": "Contact",
    "contact.title": "Let's get in touch",
    "contact.text": "Write to me by email or take a look at my work on GitHub.",
    "contact.email": "Email",

    "footer.privacy": "This site does not collect personal data. Fonts and icons load from Google Fonts and cdnjs.",
    "footer.made": "Made with HTML, CSS and JavaScript"
  },

  ru: {
    "pageTitle": "Сагынтай Назерке — личное портфолио",
    "metaDescription": "Учебное портфолио Сагынтай Назерке, студентки специальности «Информационные системы» в КБТУ.",
    "skip": "Перейти к основному содержанию",
    "brand": "Назерке",
    "name": "Сагынтай Назерке",
    "navLabel": "Основная навигация",
    "langGroup": "Выбор языка",
    "menuOpen": "Открыть меню",
    "menuClose": "Закрыть меню",

    "nav.home": "Главная",
    "nav.about": "Обо мне",
    "nav.education": "Образование",
    "nav.skills": "Навыки",
    "nav.projects": "Проекты",
    "nav.achievements": "Достижения",
    "nav.interests": "Интересы",
    "nav.activities": "Деятельность",
    "nav.plans": "Планы на будущее",
    "nav.contact": "Контакты",

    "hero.badge": "Студентка «Информационных систем» · КБТУ",
    "hero.titleBefore": "Привет! Я Назерке. Добро пожаловать в моё ",
    "hero.titleAccent": "портфолио",
    "hero.titleAfter": ".",
    "hero.intro": "Я учусь в Казахстанско-Британском техническом университете. Здесь вы найдёте информацию о моей учёбе, проектах и достижениях.",
    "hero.btnWork": "Мои работы",
    "hero.linkContact": "Связаться со мной",
    "hero.scroll": "Вниз",

    "about.title": "Обо мне",
    "about.lead": "Меня зовут Сагынтай Назерке. Я учусь по специальности «Информационные системы» в Школе информационных технологий и инженерии (SITE) Казахстанско-Британского технического университета.",
    "about.text": "Я окончила школу № 44 в Каркаралинске. Увлекаюсь шахматами и плаванием, а моя цель — стать UI/UX-дизайнером.",

    "work.eyebrow": "Портфолио",
    "work.title": "Подробнее обо мне",

    "education.title": "Образование",
    "edu.kbtu.status": "Сейчас",
    "edu.kbtu.name": "Казахстанско-Британский технический университет (КБТУ)",
    "edu.kbtu.school": "Школа информационных технологий и инженерии (SITE)",
    "edu.kbtu.major": "Специальность: Информационные системы",
    "edu.school.status": "Ранее",
    "edu.school.name": "Школа № 44, г. Каркаралинск",

    "skills.title": "Навыки",
    "skills.subjectsTitle": "Пройденные дисциплины",
    "skills.webdev": "Веб-разработка",
    "skills.oop": "Объектно-ориентированное программирование (ООП)",
    "skills.techTitle": "Технологии",

    "projects.title": "Проекты",
    "proj1.title": "Личный сайт-портфолио",
    "proj1.text": "Этот сайт: адаптивное одностраничное портфолио с переключением между казахским, русским и английским языками.",
    "proj1.tag": "3 языка",
    "proj2.title": "Система для исследовательского университета",
    "proj2.text": "Групповой проект на Java, построенный на принципах объектно-ориентированного программирования.",
    "proj2.tag": "Групповой проект",

    "achievements.title": "Достижения",
    "ach.category": "1-й разряд по шахматам",
    "ach.tournaments": "Призёр международных и региональных шахматных турниров",
    "ach.olympiads": "Участница математических олимпиад",

    "interests.title": "Интересы",
    "interests.chess": "Шахматы",
    "interests.swimming": "Плавание",

    "activities.title": "Деятельность",
    "act.basketball": "Состояла в баскетбольном клубе",
    "act.chessClub": "Состою в шахматном клубе",

    "plans.title": "Планы на будущее",
    "plans.text": "Моя цель — стать UI/UX-дизайнером.",

    "contact.eyebrow": "Контакты",
    "contact.title": "Давайте свяжемся",
    "contact.text": "Напишите мне на электронную почту или посмотрите мои работы на GitHub.",
    "contact.email": "Электронная почта",

    "footer.privacy": "Этот сайт не собирает персональные данные. Шрифты и иконки загружаются с Google Fonts и cdnjs.",
    "footer.made": "Сделано на HTML, CSS и JavaScript"
  },

  kk: {
    "pageTitle": "Сағынтай Назерке — жеке портфолио",
    "metaDescription": "ҚБТУ-дың «Ақпараттық жүйелер» мамандығы студенті Сағынтай Назеркенің оқу портфолиосы.",
    "skip": "Негізгі мазмұнға өту",
    "brand": "Назерке",
    "name": "Сағынтай Назерке",
    "navLabel": "Негізгі навигация",
    "langGroup": "Тілді таңдау",
    "menuOpen": "Мәзірді ашу",
    "menuClose": "Мәзірді жабу",

    "nav.home": "Басты бет",
    "nav.about": "Мен туралы",
    "nav.education": "Білім",
    "nav.skills": "Дағдылар",
    "nav.projects": "Жобалар",
    "nav.achievements": "Жетістіктер",
    "nav.interests": "Қызығушылықтар",
    "nav.activities": "Белсенділік",
    "nav.plans": "Болашақ жоспарлар",
    "nav.contact": "Байланыс",

    "hero.badge": "«Ақпараттық жүйелер» студенті · ҚБТУ",
    "hero.titleBefore": "Сәлем! Мен — Назерке. ",
    "hero.titleAccent": "Портфолиома",
    "hero.titleAfter": " қош келдіңіз!",
    "hero.intro": "Қазақстан-Британ техникалық университетінде оқимын. Мұнда менің оқуым, жобаларым және жетістіктерім туралы біле аласыз.",
    "hero.btnWork": "Жұмыстарымды көру",
    "hero.linkContact": "Хабарласу",
    "hero.scroll": "Төмен",

    "about.title": "Мен туралы",
    "about.lead": "Менің атым — Сағынтай Назерке. Қазақстан-Британ техникалық университетінің Ақпараттық технологиялар және инженерия мектебінде (SITE) «Ақпараттық жүйелер» мамандығы бойынша оқимын.",
    "about.text": "Қарқаралыдағы №44 мектепті бітірдім. Шахмат пен жүзуді ұнатамын, ал менің мақсатым — UI/UX дизайнер болу.",

    "work.eyebrow": "Портфолио",
    "work.title": "Толығырақ",

    "education.title": "Білім",
    "edu.kbtu.status": "Қазір",
    "edu.kbtu.name": "Қазақстан-Британ техникалық университеті (ҚБТУ)",
    "edu.kbtu.school": "Ақпараттық технологиялар және инженерия мектебі (SITE)",
    "edu.kbtu.major": "Мамандығы: Ақпараттық жүйелер",
    "edu.school.status": "Бұрын",
    "edu.school.name": "№44 мектеп, Қарқаралы",

    "skills.title": "Дағдылар",
    "skills.subjectsTitle": "Оқып бітірген пәндер",
    "skills.webdev": "Веб-әзірлеу",
    "skills.oop": "Объектіге бағдарланған бағдарламалау (OOP)",
    "skills.techTitle": "Технологиялар",

    "projects.title": "Жобалар",
    "proj1.title": "Жеке портфолио сайты",
    "proj1.text": "Осы сайт: қазақ, орыс және ағылшын тілдері арасында ауысатын, кез келген экранға бейімделген бір беттік портфолио.",
    "proj1.tag": "3 тіл",
    "proj2.title": "Зерттеу университетіне арналған жүйе",
    "proj2.text": "Объектіге бағдарланған бағдарламалау қағидаттарына негізделген, Java тілінде жазылған топтық жоба.",
    "proj2.tag": "Топтық жоба",

    "achievements.title": "Жетістіктер",
    "ach.category": "Шахматтан 1-разряд",
    "ach.tournaments": "Халықаралық және өңірлік шахмат турнирлерінің жүлдегері",
    "ach.olympiads": "Математика олимпиадаларының қатысушысы",

    "interests.title": "Қызығушылықтар",
    "interests.chess": "Шахмат",
    "interests.swimming": "Жүзу",

    "activities.title": "Белсенділік",
    "act.basketball": "Баскетбол клубының бұрынғы мүшесі",
    "act.chessClub": "Шахмат клубының мүшесі",

    "plans.title": "Болашақ жоспарлар",
    "plans.text": "Менің мақсатым — UI/UX дизайнер болу.",

    "contact.eyebrow": "Байланыс",
    "contact.title": "Хабарласайық",
    "contact.text": "Маған электрондық пошта арқылы жазыңыз немесе GitHub-тағы жұмыстарымды қараңыз.",
    "contact.email": "Электрондық пошта",

    "footer.privacy": "Бұл сайт жеке деректерді жинамайды. Қаріптер мен белгішелер Google Fonts және cdnjs арқылы жүктеледі.",
    "footer.made": "HTML, CSS және JavaScript арқылы жасалған"
  }
};
