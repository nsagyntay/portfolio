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

    "hero.greeting": "Hello, I'm",
    "hero.role": "Information Systems student at KBTU",
    "hero.text": "Welcome to my personal portfolio. Here you can learn about my studies, projects and achievements.",
    "hero.btnProjects": "View my projects",
    "hero.btnContact": "Contact me",

    "about.title": "About Me",
    "about.text1": "My name is Sagyntay Nazerke. I study Information Systems at the School of Information Technology and Engineering (SITE) of Kazakh-British Technical University.",
    "about.text2": "I graduated from School No. 44 in Karkaraly. In my free time I play chess, swim and volunteer at sports events. My goal is to become a UI/UX designer.",

    "education.title": "Education",
    "edu.kbtu.status": "Current studies",
    "edu.kbtu.name": "Kazakh-British Technical University (KBTU)",
    "edu.kbtu.school": "School of Information Technology and Engineering (SITE)",
    "edu.kbtu.major": "Major: Information Systems",
    "edu.school.status": "Previous school",
    "edu.school.name": "School No. 44, Karkaraly",
    "edu.school.detail": "Secondary education",

    "skills.title": "Skills",
    "skills.subjectsTitle": "Completed subjects",
    "skills.webdev": "Web Development",
    "skills.oop": "Object-Oriented Programming (OOP)",
    "skills.techTitle": "Technologies I have used",

    "projects.title": "Projects",
    "proj1.title": "Personal Portfolio Website",
    "proj1.text": "This website: a responsive one-page portfolio that switches between Kazakh, Russian and English.",
    "proj1.tag": "3 languages",
    "proj2.title": "Research-Oriented University System",
    "proj2.text": "A group project written in Java and based on the principles of object-oriented programming.",
    "proj2.tagOop": "OOP",
    "proj2.tag": "Group project",

    "achievements.title": "Achievements",
    "ach.category": "1st category in chess",
    "ach.tournaments": "Prize-winner of international and regional chess tournaments",
    "ach.olympiads": "Participant of mathematics olympiads",

    "interests.title": "Interests",
    "interests.intro": "What I enjoy doing in my free time.",
    "interests.chess": "Chess",
    "interests.swimming": "Swimming",

    "activities.title": "Activities",
    "activities.volTitle": "Volunteering at sports events",
    "activities.volText": "I help as a volunteer at sports events.",

    "plans.title": "Future Plans",
    "plans.text": "My goal is to become a UI/UX designer and create interfaces that are clear and easy to use.",

    "contact.title": "Contact",
    "contact.text": "Write to me by email or take a look at my work on GitHub.",
    "contact.email": "Email",
    "contact.privacy": "This is a personal study portfolio. It does not collect any personal data.",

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

    "hero.greeting": "Здравствуйте, меня зовут",
    "hero.role": "Студентка специальности «Информационные системы» в КБТУ",
    "hero.text": "Добро пожаловать в моё личное портфолио. Здесь вы можете узнать о моей учёбе, проектах и достижениях.",
    "hero.btnProjects": "Мои проекты",
    "hero.btnContact": "Связаться со мной",

    "about.title": "Обо мне",
    "about.text1": "Меня зовут Сагынтай Назерке. Я учусь по специальности «Информационные системы» в Школе информационных технологий и инженерии (SITE) Казахстанско-Британского технического университета.",
    "about.text2": "Я окончила школу № 44 в Каркаралинске. В свободное время играю в шахматы, занимаюсь плаванием и работаю волонтёром на спортивных мероприятиях. Моя цель — стать UI/UX-дизайнером.",

    "education.title": "Образование",
    "edu.kbtu.status": "Учусь сейчас",
    "edu.kbtu.name": "Казахстанско-Британский технический университет (КБТУ)",
    "edu.kbtu.school": "Школа информационных технологий и инженерии (SITE)",
    "edu.kbtu.major": "Специальность: Информационные системы",
    "edu.school.status": "Предыдущее место учёбы",
    "edu.school.name": "Школа № 44, г. Каркаралинск",
    "edu.school.detail": "Среднее образование",

    "skills.title": "Навыки",
    "skills.subjectsTitle": "Пройденные дисциплины",
    "skills.webdev": "Веб-разработка",
    "skills.oop": "Объектно-ориентированное программирование (ООП)",
    "skills.techTitle": "Технологии, с которыми я работала",

    "projects.title": "Проекты",
    "proj1.title": "Личный сайт-портфолио",
    "proj1.text": "Этот сайт: адаптивное одностраничное портфолио с переключением между казахским, русским и английским языками.",
    "proj1.tag": "3 языка",
    "proj2.title": "Research-Oriented University System",
    "proj2.text": "Групповой проект на Java, построенный на принципах объектно-ориентированного программирования.",
    "proj2.tagOop": "ООП",
    "proj2.tag": "Групповой проект",

    "achievements.title": "Достижения",
    "ach.category": "1-й разряд по шахматам",
    "ach.tournaments": "Призёр международных и региональных шахматных турниров",
    "ach.olympiads": "Участница математических олимпиад",

    "interests.title": "Интересы",
    "interests.intro": "Чем я люблю заниматься в свободное время.",
    "interests.chess": "Шахматы",
    "interests.swimming": "Плавание",

    "activities.title": "Деятельность",
    "activities.volTitle": "Волонтёрство на спортивных мероприятиях",
    "activities.volText": "Я помогаю в качестве волонтёра на спортивных мероприятиях.",

    "plans.title": "Планы на будущее",
    "plans.text": "Моя цель — стать UI/UX-дизайнером и создавать понятные и удобные интерфейсы.",

    "contact.title": "Контакты",
    "contact.text": "Напишите мне на электронную почту или посмотрите мои работы на GitHub.",
    "contact.email": "Электронная почта",
    "contact.privacy": "Это личное учебное портфолио. Сайт не собирает никаких персональных данных.",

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

    "hero.greeting": "Сәлеметсіз бе, менің атым",
    "hero.role": "ҚБТУ, «Ақпараттық жүйелер» мамандығының студенті",
    "hero.text": "Жеке портфолиома қош келдіңіз! Мұнда менің оқуым, жобаларым және жетістіктерім туралы біле аласыз.",
    "hero.btnProjects": "Жобаларымды көру",
    "hero.btnContact": "Маған хабарласу",

    "about.title": "Мен туралы",
    "about.text1": "Менің атым — Сағынтай Назерке. Қазақстан-Британ техникалық университетінің Ақпараттық технологиялар және инженерия мектебінде (SITE) «Ақпараттық жүйелер» мамандығы бойынша оқимын.",
    "about.text2": "Қарқаралыдағы №44 мектепті бітірдім. Бос уақытымда шахмат ойнаймын, жүзумен айналысамын және спорттық іс-шараларда волонтер боламын. Менің мақсатым — UI/UX дизайнер болу.",

    "education.title": "Білім",
    "edu.kbtu.status": "Қазір оқып жүрмін",
    "edu.kbtu.name": "Қазақстан-Британ техникалық университеті (ҚБТУ)",
    "edu.kbtu.school": "Ақпараттық технологиялар және инженерия мектебі (SITE)",
    "edu.kbtu.major": "Мамандығы: Ақпараттық жүйелер",
    "edu.school.status": "Бұрынғы оқу орны",
    "edu.school.name": "№44 мектеп, Қарқаралы",
    "edu.school.detail": "Орта білім",

    "skills.title": "Дағдылар",
    "skills.subjectsTitle": "Оқып бітірген пәндер",
    "skills.webdev": "Веб-әзірлеу",
    "skills.oop": "Объектіге бағдарланған бағдарламалау (ОББ)",
    "skills.techTitle": "Мен қолданған технологиялар",

    "projects.title": "Жобалар",
    "proj1.title": "Жеке портфолио сайты",
    "proj1.text": "Осы сайт: қазақ, орыс және ағылшын тілдері арасында ауысатын, кез келген экранға бейімделген бір беттік портфолио.",
    "proj1.tag": "3 тіл",
    "proj2.title": "Research-Oriented University System",
    "proj2.text": "Объектіге бағдарланған бағдарламалау қағидаттарына негізделген, Java тілінде жазылған топтық жоба.",
    "proj2.tagOop": "ОББ",
    "proj2.tag": "Топтық жоба",

    "achievements.title": "Жетістіктер",
    "ach.category": "Шахматтан 1-разряд",
    "ach.tournaments": "Халықаралық және өңірлік шахмат турнирлерінің жүлдегері",
    "ach.olympiads": "Математика олимпиадаларының қатысушысы",

    "interests.title": "Қызығушылықтар",
    "interests.intro": "Бос уақытымда айналысқанды ұнататын істерім.",
    "interests.chess": "Шахмат",
    "interests.swimming": "Жүзу",

    "activities.title": "Белсенділік",
    "activities.volTitle": "Спорттық іс-шараларда волонтерлік",
    "activities.volText": "Спорттық іс-шараларда волонтер ретінде көмектесемін.",

    "plans.title": "Болашақ жоспарлар",
    "plans.text": "Менің мақсатым — UI/UX дизайнер болып, түсінікті әрі қолдануға ыңғайлы интерфейстер жасау.",

    "contact.title": "Байланыс",
    "contact.text": "Маған электрондық пошта арқылы жазыңыз немесе GitHub-тағы жұмыстарымды қараңыз.",
    "contact.email": "Электрондық пошта",
    "contact.privacy": "Бұл — жеке оқу портфолиосы. Сайт ешқандай жеке деректер жинамайды.",

    "footer.made": "HTML, CSS және JavaScript арқылы жасалған"
  }
};
