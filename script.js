// Translations object
const translations = {
  ru: {
    // Navigation
    'nav.about': 'О нас',
    'nav.challenges': 'Вызовы',
    'nav.why-old': 'Почему старое не работает',
    'nav.cases': 'Кейсы',
    'nav.process': 'Процесс',
    'nav.smart-registration': 'Smart‑регистрация',
    'nav.smart-protection': 'Smart‑защита',
    'nav.back': '← На главную',
    contact: 'Связаться',
    // Hero
    'hero.badge': 'От претензии до суда — под контролем',
    'hero.title': 'Единая система защиты бренда в онлайн‑продажах',
    'hero.description':
      'Мониторинг, реагирование, юридическая сила и компенсации — в одном контуре. Вы управляете бизнесом — мы управляем чистотой площадок.',
    'hero.button1': 'Получить консультацию',
    'hero.button2': 'О платформе',
    // About
    'about.title': 'SafeMark — LegalTech‑защита брендов в онлайн‑продажах',
    'about.subtitle':
      'С нами ваш бренд в безопасности: AI‑мониторинг 24/7, e‑commerce‑защита и модуль SafeMark Legal Suite.',
    'about.card1.title': 'AI‑мониторинг 24/7',
    'about.card1.text':
      'Обнаруживаем новые карточки и нарушения раньше конкурентов: поиск по названию, фото, SKU и ключевым словам.',
    'about.card2.title': 'E‑commerce‑защита',
    'about.card2.text':
      'Удаление нарушений, контрафакта и серого импорта на маркетплейсах и сайтах. Карточки блокируются быстрее, чем нарушители создают новые.',
    'about.card3.title': 'SafeMark Legal Suite',
    'about.card3.text':
      'Юридическая сила документов с первой попытки, претензионная работа и судебная защита — при необходимости доводим до компенсаций.',
    // Challenges
    'challenges.title': 'Ключевые вызовы для брендов в цифровой торговле',
    'challenges.subtitle': 'Главные угрозы онлайн‑продаж и почему нужен системный мониторинг.',
    'challenges.card1.title': 'Контрафакт и серый импорт',
    'challenges.card1.text':
      'Размывают цены и крадут 15–40% маржи. Массовые списки а маркетплейсах усложняют пресечение.',
    'challenges.card2.title': 'Китайские продавцы',
    'challenges.card2.text':
      'Маскируются, меняя ИНН и магазины быстрее, чем успевают блокировать. Нужны технические фильтры.',
    'challenges.card3.title': 'Незаконное использование бренда',
    'challenges.card3.text':
      'Товары под вашей маркой без договора/лицензии. Требуется быстрая претензия и удаление.',
    'challenges.card4.title': 'Трафик уходит к конкурентам',
    'challenges.card4.text':
      'Чужая реклама и SEO перехватывают 20–35% клиентов — пока юридические согласования тянутся неделями.',
    'challenges.legal':
      'Правовая база: ст. 1484, 1515 ГК РФ. Возможна компенсация до 10 млн ₽ за нарушение (по усмотрению суда и при наличии доказательств).',
    // Why Old
    'why-old.title': 'Старые методы ≠ современный рынок',
    'why-old.card1':
      'Темпы юридических согласований отстают: нарушители успевают создать сотни карточек.',
    'why-old.card2': 'Согласования тянутся неделями — бизнес теряет деньги ежедневно.',
    'why-old.card3': 'Нарушений слишком много — вручную их не отследить.',
    'why-old.card4': 'Эффект от «пассивных жалоб» минимален — результат слабый.',
    // Solution
    'solution.title': 'Решение',
    'solution.text': 'Автоматизация, единый контур и юридическая сила документов.',
    // Cases
    'cases.title': 'Кейсы и результаты',
    'cases.subtitle': 'Цифры, которые приносят продажи.',
    'cases.card1.title': 'Универсальные пульты',
    'cases.card1.text': 'Подделок за 3 месяца. 20 000+ позиций → массовые блокировки на Ozon/WB.',
    'cases.card2.title': 'Проф. Косметика',
    'cases.card2.text':
      'Ассортимента очищено на WB и OZON Массовые удаления + претензии к крупным продавцам',
    'cases.card3.title': 'Кронштейны',
    'cases.card3.text': 'Подделок за 1 мес. Постоянный мониторинг и удаление',
    'cases.card4.title': 'Фонари / Аксессуары',
    'cases.card4.text': 'Трафика (органика) после удаления 3 500+ нарушений и SEO-защиты',
    // Process
    'process.title': 'От мониторинга до суда',
    'process.subtitle': 'Система защиты: процесс + результат',
    'process.card1.title': 'Быстрая реакция',
    'process.card1.text': 'Претензии формируем в день обнаружения*.',
    'process.card2.title': 'Мониторинг 24/7',
    'process.card2.text': 'Поиск по названию, фото, SKU и ключевым словам.',
    'process.card3.title': 'Юридическая сила',
    'process.card3.text': 'Документы соответствуют требованиям, принимаются с первой попытки**.',
    'process.card4.title': 'Судебная защита (опция)',
    'process.card4.text': 'При необходимости доводим до компенсаций.',
    'process.aside.title': 'Экономия до 60% времени юристов',
    'process.aside.text': 'И возврат контроля над продажами.',
    // Smart Registration
    'smart-registration.title': 'Smart‑регистрация ИС: защита бренда до финального решения суда',
    'smart-registration.card1.title': 'Ускоренные процедуры',
    'smart-registration.card1.text':
      'Подача заявок по ускоренным каналам (Роспатент, WIPO). Экономия месяцев ожидания.',
    'smart-registration.card2.title': 'Международная подача',
    'smart-registration.card2.text':
      'Мадридская система и юрисдикции ТС/ЕС/Китай (по запросу). Бренд защищён глобально.',
    'smart-registration.card3.title': 'Стратегическая экспертиза',
    'smart-registration.card3.text':
      'Анализ коллизий, подбор классов МКТУ, рекомендации по расширению охраны.',
    'smart-registration.quote':
      'Smart‑регистрация — это не просто подача заявки, а стратегия защиты бренда на годы вперёд',
    // Smart Protection
    'smart-protection.title': 'Smart‑защита доменов и цифрового периметра',
    'smart-protection.card1.title': 'Поиск и блокировка клонов',
    'smart-protection.card1.text':
      'Фишинг, поддельные лендинги и зеркала. Пресекаем утечку трафика и защищаем клиентов.',
    'smart-protection.card2.title': 'Защита доменных имён',
    'smart-protection.card2.text':
      'Регистрируем и удерживаем ключевые домены (включая новые зоны). Предотвращаем киберсквоттинг.',
    'smart-protection.card3.title': 'Юридическое реагирование',
    'smart-protection.card3.text': 'Процедуры UDRP/URS и судебные иски для возврата доменов.',
    'smart-protection.card4.title': 'Safe‑защита',
    'smart-protection.card4.text':
      'Ваш бренд под защитой не только на маркетплейсах, но и во всей цифровой среде.',
    // Contact
    'contact.title': 'Готовы вернуть контроль над продажами?',
    'contact.subtitle':
      'Оставьте запрос — сформируем стратегию и покажем демо‑мониторинга под ваш бренд.',
    'contact.name': 'Имя',
    'contact.name-placeholder': 'Ваше имя',
    'contact.email': 'Email',
    'contact.email-placeholder': 'name@company.com',
    'contact.comment': 'Комментарий',
    'contact.comment-placeholder': 'Коротко опишите задачу',
    'contact.checkbox': 'Подтверждаю что соглашаюсь с',
    'contact.and': ' и предоставляю согласие на ',
    'contact.privacy-link': 'политикой конфиденциальности',
    'contact.consent-link': 'обработку персональных данных',
    'contact.submit': 'Отправить запрос',
    'contact.alert':
      'Необходимо согласиться с политикой конфиденциальности и обработкой персональных данных',
    // Footer
    'footer.copyright': '© 2025 SafeMark. Все права защищены.',
    // Privacy Page
    'privacy.title': 'Политика конфиденциальности SafeMark',
    'privacy.version': 'Версия 1.0',
    'privacy.updated': 'Обновлено: 11 ноября 2025',
    'privacy.intro':
      'Используя сайт, сервисы и продукты SafeMark, вы соглашаетесь с условиями данной Политики и с обработкой персональных данных в соответствии с законодательством РФ.',
    'privacy.section1.title': '1. Общие положения',
    'privacy.section1.text':
      'Настоящая Политика определяет порядок обработки и защиты персональных данных пользователей сайта, сервисов и продуктов SafeMark (далее — «Компания», «мы»). Мы соблюдаем требования Федерального закона № 152-ФЗ «О персональных данных» и относимся к защите информации с максимальной ответственностью.',
    'privacy.section2.title': '2. Какие данные мы собираем',
    'privacy.section2.item1':
      'Имя, фамилия, должность и контактные данные (телефон, email, мессенджеры);',
    'privacy.section2.item2':
      'Информация, передаваемая через формы (обратная связь, подписка, чат, регистрация);',
    'privacy.section2.item3':
      'Технические данные: IP, cookie-файлы, тип браузера, время доступа, рефереры;',
    'privacy.section2.item4': 'Данные, необходимые для исполнения договоров и оказания услуг.',
    'privacy.section2.text':
      'Мы не обрабатываем специальные категории персональных данных без вашего письменного согласия.',
    'privacy.section3.title': '3. Цели обработки персональных данных',
    'privacy.section3.item1': 'Обратная связь и коммуникация по обращениям;',
    'privacy.section3.item2': 'Исполнение договорных обязательств;',
    'privacy.section3.item3': 'Предоставление доступа к сервисам и функциям SafeMark;',
    'privacy.section3.item4':
      'Информирование о продуктах, акциях и мероприятиях (при наличии согласия);',
    'privacy.section3.item5':
      'Обеспечение безопасности и предотвращение несанкционированного доступа.',
    'privacy.section4.title': '4. Правовые основания обработки',
    'privacy.section4.item1': 'Ваше согласие на обработку персональных данных;',
    'privacy.section4.item2': 'Необходимость исполнения договора или подготовки к его заключению;',
    'privacy.section4.item3': 'Требования законодательства Российской Федерации;',
    'privacy.section4.item4': 'Законные интересы SafeMark, не нарушающие ваши права и свободы.',
    'privacy.section5.title': '5. Хранение и защита данных',
    'privacy.section5.text':
      'Мы применяем организационные и технические меры для защиты данных от несанкционированного доступа, изменения, раскрытия или уничтожения. Доступ предоставляется только уполномоченным сотрудникам и подрядчикам под NDA. Срок хранения — до достижения целей обработки либо в сроки, установленные законом.',
    'privacy.section6.title': '6. Передача и обработка третьими лицами',
    'privacy.section6.text':
      'Мы можем поручать обработку партнёрам (IT-провайдеры, почтовые сервисы, платёжные системы) по договору с соблюдением конфиденциальности. Не передаём данные третьим лицам для их собственной выгоды без вашего согласия.',
    'privacy.section7.title': '7. Трансграничная передача данных',
    'privacy.section7.text':
      'Допускается только в страны с адекватной защитой прав субъектов или при наличии вашего письменного согласия.',
    'privacy.section8.title': '8. Права пользователя',
    'privacy.section8.item1': 'Получать информацию о факте и целях обработки;',
    'privacy.section8.item2': 'Требовать уточнения, блокирования или удаления данных;',
    'privacy.section8.item3': 'Отозвать согласие на обработку;',
    'privacy.section8.item4': 'Обжаловать действия в уполномоченный орган или суд.',
    'privacy.section8.text': 'Связаться с нами:',
    'privacy.section9.title': '9. Использование cookie',
    'privacy.section9.text':
      'Мы используем cookie для анализа трафика, улучшения интерфейса и персонализации. Вы можете отключить cookie в настройках браузера — это может повлиять на работу сайта.',
    'privacy.section10.title': '10. Обновление Политики',
    'privacy.section10.text':
      'Мы можем обновлять Политику. Актуальная версия публикуется на сайте SafeMark. Продолжая использование сервисов после обновления, вы соглашаетесь с новой редакцией.',
    // Consent Page
    'consent.title': 'Согласие на обработку персональных данных',
    'consent.operator': 'Оператор: SafeMark',
    'consent.law': '152-ФЗ «О персональных данных»',
    'consent.intro':
      'Оставляя заявку/сообщение на сайте https://safemark (далее — «Сайт»), вы подтверждаете, что действуете свободно и в своём интересе и даёте согласие Оператору на обработку персональных данных, с использованием средств автоматизации и без них.',
    'consent.section1.title': 'Состав персональных данных',
    'consent.section1.item1': 'Фамилия, имя (при указании);',
    'consent.section1.item2': 'Контактные данные: телефон, адрес электронной почты, мессенджеры;',
    'consent.section1.item3': 'Комментарии и сведения, указанные в форме заявки.',
    'consent.section2.title': 'Цели обработки',
    'consent.section2.item1': 'Связь с пользователем;',
    'consent.section2.item2': 'Предоставление консультации, информации или услуги;',
    'consent.section2.item3': 'Последующая коммуникация по вашему обращению.',
    'consent.section3.title': 'Действия с данными',
    'consent.section3.text':
      'Сбор, запись, систематизация, хранение, уточнение, использование, передача (при необходимости для исполнения запроса), блокирование и уничтожение персональных данных.',
    'consent.section4.title': 'Срок обработки',
    'consent.section4.text':
      'До достижения целей, ради которых данные были предоставлены, либо до момента отзыва согласия.',
    'consent.section5.title': 'Отзыв согласия',
    'consent.section5.text':
      'Вы вправе в любой момент отозвать согласие, направив уведомление на адрес: ',
    'consent.section5.text2':
      '. При отзыве обработка может быть продолжена при наличии оснований, предусмотренных пунктами 2–11 части 1 статьи 6 Федерального закона № 152-ФЗ.',
    'consent.section6.title': 'Иные положения',
    'consent.section6.text':
      'Настоящее согласие действует с момента предоставления до прекращения обработки персональных данных в порядке, установленном законодательством Российской Федерации.',
    'consent.footer.copyright': '© SafeMark. Все права защищены.',
  },
  en: {
    // Navigation
    'nav.about': 'About',
    'nav.challenges': 'Challenges',
    'nav.why-old': "Why Old Doesn't Work",
    'nav.cases': 'Cases',
    'nav.process': 'Process',
    'nav.smart-registration': 'Smart Registration',
    'nav.smart-protection': 'Smart Protection',
    'nav.back': '← Back to Home',
    contact: 'Contact',
    // Hero
    'hero.badge': 'From claim to court — under control',
    'hero.title': 'Unified brand protection system in online sales',
    'hero.description':
      'Monitoring, response, legal force and compensation — in one circuit. You manage the business — we manage platform cleanliness.',
    'hero.button1': 'Get consultation',
    'hero.button2': 'About platform',
    // About
    'about.title': 'SafeMark — LegalTech brand protection in online sales',
    'about.subtitle':
      'With us, your brand is safe: AI monitoring 24/7, e-commerce protection and SafeMark Legal Suite module.',
    'about.card1.title': 'AI monitoring 24/7',
    'about.card1.text':
      'We detect new listings and violations before competitors: search by name, photo, SKU and keywords.',
    'about.card2.title': 'E-commerce protection',
    'about.card2.text':
      'Removal of violations, counterfeits and gray imports on marketplaces and websites. Listings are blocked faster than violators create new ones.',
    'about.card3.title': 'SafeMark Legal Suite',
    'about.card3.text':
      'Legal force of documents from the first attempt, claim work and judicial protection — if necessary, we bring to compensation.',
    // Challenges
    'challenges.title': 'Key challenges for brands in digital commerce',
    'challenges.subtitle': 'Main threats of online sales and why systematic monitoring is needed.',
    'challenges.card1.title': 'Counterfeits and gray imports',
    'challenges.card1.text':
      'Blur prices and steal 15–40% margin. Mass listings on marketplaces complicate suppression.',
    'challenges.card2.title': 'Chinese sellers',
    'challenges.card2.text':
      'Mask themselves by changing TIN and stores faster than they can be blocked. Technical filters are needed.',
    'challenges.card3.title': 'Illegal brand use',
    'challenges.card3.text':
      'Products under your brand without contract/license. Quick claim and removal required.',
    'challenges.card4.title': 'Traffic goes to competitors',
    'challenges.card4.text':
      'Foreign advertising and SEO intercept 20–35% of customers — while legal approvals drag on for weeks.',
    'challenges.legal':
      'Legal basis: Art. 1484, 1515 of the Civil Code of the Russian Federation. Compensation up to 10 million ₽ per violation (at the discretion of the court and with evidence).',
    // Why Old
    'why-old.title': 'Old methods ≠ modern market',
    'why-old.card1': 'Legal approval rates lag: violators manage to create hundreds of listings.',
    'why-old.card2': 'Approvals drag on for weeks — business loses money daily.',
    'why-old.card3': 'Too many violations — cannot track manually.',
    'why-old.card4': 'Effect of "passive complaints" is minimal — weak result.',
    // Solution
    'solution.title': 'Solution',
    'solution.text': 'Automation, unified circuit and legal force of documents.',
    // Cases
    'cases.title': 'Cases and results',
    'cases.subtitle': 'Numbers that bring sales.',
    'cases.card1.title': 'Universal remotes',
    'cases.card1.text': 'Counterfeits in 3 months. 20,000+ items → mass blocks on Ozon/WB.',
    'cases.card2.title': 'Prof. Cosmetics',
    'cases.card2.text':
      'Assortment cleared on WB and OZON. Mass removals + claims to major sellers',
    'cases.card3.title': 'Brackets',
    'cases.card3.text': 'Counterfeits in 1 month. Constant monitoring and removal',
    'cases.card4.title': 'Flashlights / Accessories',
    'cases.card4.text': 'Traffic (organic) after removing 3,500+ violations and SEO protection',
    // Process
    'process.title': 'From monitoring to court',
    'process.subtitle': 'Protection system: process + result',
    'process.card1.title': 'Quick response',
    'process.card1.text': 'We form claims on the day of detection*.',
    'process.card2.title': 'Monitoring 24/7',
    'process.card2.text': 'Search by name, photo, SKU and keywords.',
    'process.card3.title': 'Legal force',
    'process.card3.text': 'Documents meet requirements, accepted from the first attempt**.',
    'process.card4.title': 'Judicial protection (option)',
    'process.card4.text': 'If necessary, we bring to compensation.',
    'process.aside.title': "Save up to 60% of lawyers' time",
    'process.aside.text': 'And return control over sales.',
    // Smart Registration
    'smart-registration.title':
      'Smart IP registration: brand protection until final court decision',
    'smart-registration.card1.title': 'Accelerated procedures',
    'smart-registration.card1.text':
      'Filing applications through accelerated channels (Rospatent, WIPO). Save months of waiting.',
    'smart-registration.card2.title': 'International filing',
    'smart-registration.card2.text':
      'Madrid system and jurisdictions of CU/EU/China (on request). Brand protected globally.',
    'smart-registration.card3.title': 'Strategic expertise',
    'smart-registration.card3.text':
      'Collision analysis, selection of ICGS classes, recommendations for expanding protection.',
    'smart-registration.quote':
      'Smart registration is not just filing an application, but a brand protection strategy for years ahead',
    // Smart Protection
    'smart-protection.title': 'Smart domain and digital perimeter protection',
    'smart-protection.card1.title': 'Search and block clones',
    'smart-protection.card1.text':
      'Phishing, fake landing pages and mirrors. We prevent traffic leakage and protect customers.',
    'smart-protection.card2.title': 'Domain name protection',
    'smart-protection.card2.text':
      'We register and hold key domains (including new zones). Prevent cybersquatting.',
    'smart-protection.card3.title': 'Legal response',
    'smart-protection.card3.text': 'UDRP/URS procedures and lawsuits for domain recovery.',
    'smart-protection.card4.title': 'Safe protection',
    'smart-protection.card4.text':
      'Your brand is protected not only on marketplaces, but throughout the digital environment.',
    // Contact
    'contact.title': 'Ready to regain control over sales?',
    'contact.subtitle':
      "Leave a request — we'll form a strategy and show demo monitoring for your brand.",
    'contact.name': 'Name',
    'contact.name-placeholder': 'Your name',
    'contact.email': 'Email',
    'contact.email-placeholder': 'name@company.com',
    'contact.comment': 'Comment',
    'contact.comment-placeholder': 'Briefly describe the task',
    'contact.checkbox': 'I confirm that I agree with',
    'contact.and': ' and provide consent for ',
    'contact.privacy-link': 'privacy policy',
    'contact.consent-link': 'personal data processing',
    'contact.submit': 'Send request',
    'contact.alert': 'You must agree to the privacy policy and personal data processing',
    // Footer
    'footer.copyright': '© 2025 SafeMark. All rights reserved.',
    // Privacy Page
    'privacy.title': 'SafeMark Privacy Policy',
    'privacy.version': 'Version 1.0',
    'privacy.updated': 'Updated: November 11, 2025',
    'privacy.intro':
      'By using the SafeMark website, services and products, you agree to the terms of this Policy and to the processing of personal data in accordance with the legislation of the Russian Federation.',
    'privacy.section1.title': '1. General provisions',
    'privacy.section1.text':
      'This Policy defines the procedure for processing and protecting personal data of users of the SafeMark website, services and products (hereinafter — "Company", "we"). We comply with the requirements of Federal Law No. 152-FZ "On Personal Data" and treat information protection with maximum responsibility.',
    'privacy.section2.title': '2. What data we collect',
    'privacy.section2.item1':
      'Name, surname, position and contact details (phone, email, messengers);',
    'privacy.section2.item2':
      'Information transmitted through forms (feedback, subscription, chat, registration);',
    'privacy.section2.item3': 'Technical data: IP, cookies, browser type, access time, referrers;',
    'privacy.section2.item4': 'Data necessary for contract execution and service provision.',
    'privacy.section2.text':
      'We do not process special categories of personal data without your written consent.',
    'privacy.section3.title': '3. Personal data processing purposes',
    'privacy.section3.item1': 'Feedback and communication on requests;',
    'privacy.section3.item2': 'Contractual obligations fulfillment;',
    'privacy.section3.item3': 'Providing access to SafeMark services and functions;',
    'privacy.section3.item4': 'Informing about products, promotions and events (with consent);',
    'privacy.section3.item5': 'Security and prevention of unauthorized access.',
    'privacy.section4.title': '4. Legal grounds for processing',
    'privacy.section4.item1': 'Your consent to personal data processing;',
    'privacy.section4.item2': 'Necessity to fulfill a contract or prepare for its conclusion;',
    'privacy.section4.item3': 'Requirements of the legislation of the Russian Federation;',
    'privacy.section4.item4':
      'Legitimate interests of SafeMark that do not violate your rights and freedoms.',
    'privacy.section5.title': '5. Data storage and protection',
    'privacy.section5.text':
      'We apply organizational and technical measures to protect data from unauthorized access, alteration, disclosure or destruction. Access is provided only to authorized employees and contractors under NDA. Storage period — until processing purposes are achieved or within the terms established by law.',
    'privacy.section6.title': '6. Transfer and processing by third parties',
    'privacy.section6.text':
      'We may entrust processing to partners (IT providers, mail services, payment systems) under contract with confidentiality compliance. We do not transfer data to third parties for their own benefit without your consent.',
    'privacy.section7.title': '7. Cross-border data transfer',
    'privacy.section7.text':
      "Allowed only to countries with adequate protection of subjects' rights or with your written consent.",
    'privacy.section8.title': '8. User rights',
    'privacy.section8.item1': 'Receive information about the fact and purposes of processing;',
    'privacy.section8.item2': 'Require clarification, blocking or deletion of data;',
    'privacy.section8.item3': 'Withdraw consent to processing;',
    'privacy.section8.item4': 'Appeal actions to the authorized body or court.',
    'privacy.section8.text': 'Contact us:',
    'privacy.section9.title': '9. Cookie usage',
    'privacy.section9.text':
      "We use cookies to analyze traffic, improve interface and personalize. You can disable cookies in browser settings — this may affect the site's operation.",
    'privacy.section10.title': '10. Policy updates',
    'privacy.section10.text':
      'We may update the Policy. The current version is published on the SafeMark website. By continuing to use services after the update, you agree to the new edition.',
    // Consent Page
    'consent.title': 'Consent to personal data processing',
    'consent.operator': 'Operator: SafeMark',
    'consent.law': '152-FZ "On Personal Data"',
    'consent.intro':
      'By leaving a request/message on the website https://safemark (hereinafter — "Site"), you confirm that you are acting freely and in your own interest and give consent to the Operator for processing personal data, using automation tools and without them.',
    'consent.section1.title': 'Composition of personal data',
    'consent.section1.item1': 'Surname, name (if specified);',
    'consent.section1.item2': 'Contact details: phone, email address, messengers;',
    'consent.section1.item3': 'Comments and information specified in the request form.',
    'consent.section2.title': 'Processing purposes',
    'consent.section2.item1': 'Communication with the user;',
    'consent.section2.item2': 'Providing consultation, information or service;',
    'consent.section2.item3': 'Subsequent communication on your request.',
    'consent.section3.title': 'Actions with data',
    'consent.section3.text':
      'Collection, recording, systematization, storage, clarification, use, transfer (if necessary for request execution), blocking and destruction of personal data.',
    'consent.section4.title': 'Processing period',
    'consent.section4.text':
      'Until the purposes for which the data were provided are achieved, or until the consent is withdrawn.',
    'consent.section5.title': 'Consent withdrawal',
    'consent.section5.text':
      'You have the right to withdraw consent at any time by sending a notification to: ',
    'consent.section5.text2':
      '. Upon withdrawal, processing may continue if there are grounds provided for in paragraphs 2–11 of part 1 of article 6 of Federal Law No. 152-FZ.',
    'consent.section6.title': 'Other provisions',
    'consent.section6.text':
      'This consent is valid from the moment of provision until the termination of personal data processing in the manner established by the legislation of the Russian Federation.',
    'consent.footer.copyright': '© SafeMark. All rights reserved.',
  },
};

// Language switching functionality
let currentLang = localStorage.getItem('lang') || 'ru';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.setAttribute('lang', lang);

  // Update language buttons
  const langButtons = document.querySelectorAll('.header__lang-button');
  langButtons.forEach(btn => {
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('header__lang-button--active');
    } else {
      btn.classList.remove('header__lang-button--active');
    }
  });

  // Translate all elements with data-i18n attribute
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      if (element.tagName === 'INPUT' && element.type === 'submit') {
        element.value = translations[lang][key];
      } else if (
        element.tagName === 'INPUT' &&
        (element.type === 'text' || element.type === 'email')
      ) {
        element.placeholder = translations[lang][key];
      } else if (element.tagName === 'TEXTAREA') {
        element.placeholder = translations[lang][key];
      } else if (
        element.tagName === 'SPAN' &&
        element.parentElement &&
        element.parentElement.classList.contains('form__checkbox-text')
      ) {
        // For spans inside checkbox text, just update text
        element.textContent = translations[lang][key];
      } else {
        // For other elements, check if they contain HTML children
        const hasChildren = element.children.length > 0;
        if (hasChildren) {
          // If element has children, we need to preserve them
          // Find text nodes and update them, or update the whole content if simple
          const textNodes = Array.from(element.childNodes).filter(
            node => node.nodeType === Node.TEXT_NODE
          );
          if (textNodes.length > 0 && element.children.length === 0) {
            // Only text nodes, safe to replace
            element.textContent = translations[lang][key];
          }
          // If has HTML children, we'll need more complex logic - skip for now
        } else {
          element.textContent = translations[lang][key];
        }
      }
    }
  });

  // Update form validation message
  const form = document.querySelector('.form');
  if (form) {
    const privacyCheckbox = document.getElementById('privacy');
    if (privacyCheckbox) {
      const alertKey = 'contact.alert';
      if (translations[lang] && translations[lang][alertKey]) {
        // Store translation for form validation
        form.dataset.alertMessage = translations[lang][alertKey];
      }
    }
  }
}

// Burger menu toggle
document.addEventListener('DOMContentLoaded', function () {
  // Initialize language
  setLanguage(currentLang);

  // Language switcher buttons
  const langButtons = document.querySelectorAll('.header__lang-button');
  langButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      const lang = this.getAttribute('data-lang');
      setLanguage(lang);
    });
  });

  const burgerButton = document.querySelector('.header__burger');
  const headerNav = document.querySelector('.header__nav');
  const body = document.body;

  if (burgerButton && headerNav) {
    burgerButton.addEventListener('click', function () {
      const isExpanded = burgerButton.getAttribute('aria-expanded') === 'true';

      burgerButton.setAttribute('aria-expanded', !isExpanded);
      burgerButton.classList.toggle('header__burger--active');
      headerNav.classList.toggle('header__nav--open');
      body.classList.toggle('menu-open');
    });

    // Close menu when clicking on a link or button
    const menuLinks = headerNav.querySelectorAll(
      '.header__link, .header__button, .header__button-mobile'
    );
    menuLinks.forEach(link => {
      link.addEventListener('click', function () {
        burgerButton.setAttribute('aria-expanded', 'false');
        burgerButton.classList.remove('header__burger--active');
        headerNav.classList.remove('header__nav--open');
        body.classList.remove('menu-open');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (event) {
      const isClickInsideNav = headerNav.contains(event.target);
      const isClickOnBurger = burgerButton.contains(event.target);

      if (
        !isClickInsideNav &&
        !isClickOnBurger &&
        headerNav.classList.contains('header__nav--open')
      ) {
        burgerButton.setAttribute('aria-expanded', 'false');
        burgerButton.classList.remove('header__burger--active');
        headerNav.classList.remove('header__nav--open');
        body.classList.remove('menu-open');
      }
    });
  }

  // Form validation
  const form = document.querySelector('.form');
  if (form) {
    form.addEventListener('submit', function (event) {
      const privacyCheckbox = document.getElementById('privacy');

      if (!privacyCheckbox || !privacyCheckbox.checked) {
        event.preventDefault();
        const alertMessage =
          form.dataset.alertMessage ||
          'Необходимо согласиться с политикой конфиденциальности и обработкой персональных данных';
        alert(alertMessage);
        privacyCheckbox.focus();
        return false;
      }
    });
  }

  // Smooth scroll for anchor links
  function smoothScrollTo(targetId) {
    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;

    // Close burger menu if open
    if (burgerButton && headerNav && headerNav.classList.contains('header__nav--open')) {
      burgerButton.setAttribute('aria-expanded', 'false');
      burgerButton.classList.remove('header__burger--active');
      headerNav.classList.remove('header__nav--open');
      body.classList.remove('menu-open');
    }

    // Get header height
    const header = document.querySelector('.header');
    const headerHeight = header ? header.offsetHeight : 80;
    const offset = headerHeight + 20;

    // Get target position
    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;

    // Smooth scroll animation
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 800; // milliseconds
    let start = null;

    function animation(currentTime) {
      if (start === null) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);

      // Easing function (ease-in-out)
      const ease =
        progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      window.scrollTo(0, startPosition + distance * ease);

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    }

    requestAnimationFrame(animation);
  }

  // Add click handlers to all anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '') return;

      const targetId = href.substring(1);
      e.preventDefault();
      smoothScrollTo(targetId);
    });
  });
});
