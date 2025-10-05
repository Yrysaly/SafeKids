import React, { useState, useEffect } from 'react';

// --- ЛОКАЛИЗАЦИЯ (ТІЛ АУЫСТЫРУ ҮШІН) ---
const TEXTS = {
    kk: {
        appName: 'SafeKids Net',
        home: 'Басты бет',
        feed: 'Контент',
        rules: 'Ережелер',
        parent: 'Ата-ана',
        profile: 'Профиль',
        settingsTitle: 'Қосымша Параметрлері',
        settingsButton: 'Параметрлер',
        themeLabel: 'Көрініс Режимі',
        themeLight: 'Ашық (Light)',
        themeDark: 'Қараңғы (Dark)',
        langLabel: 'Тілді таңдау',
        logout: 'Аккаунттан шығу',
        logoutMessage: 'Кіру бетіне оралу',
        lockedTitle: 'Қолжетімділік Бұғатталған',
        lockedText: 'Ата-ана бақылауы арқылы орнатылған уақыт шектеуі аяқталды.',
        lockedNote: 'Жалғастыру үшін ата-анаңыздың рұқсатын күтіңіз.',
        loginTitle: 'Ата-ана Кіру',
        loginSubtitle: 'Балалардың параметрлерін басқару үшін кіріңіз.',
        passwordPlaceholder: 'Құпия сөз (мысалы: 1234)',
        loginButton: 'Басқару панеліне кіру',
        // Home Page
        bannerSubtitle: 'Балаларға арналған қауіпсіз әлеуметтік желі',
        sectionTitle: 'Біздің мақсатымыз: Қауіпсіздік',
        sectionDesc: 'SafeKids Net жағымсыз контенттен қорғайтын ортаны құруға арналған.',
        feature1Title: 'Қатаң фильтр',
        feature1Desc: 'Барлық контент жасанды интеллект және модераторлар арқылы тексеріледі.',
        feature2Title: 'Мейірімді қауымдастық',
        feature2Desc: 'Қорқытуға, дөрекі сөздерге және негативке тыйым салынған.',
        feature3Title: 'Ата-ана бақылауы',
        feature3Desc: 'Ата-аналар балаларының белсенділігін оңай бақылай алады.',
        ctaButtonActive: 'Қазір қосыл және Ережелерді оқы',
        // Rules Page
        rulesPageTitle: 'SafeKids Net Ережелері',
        // Parent Page
        parentAlert: 'Балаңыздың аккаунты толығымен қауіпсіз ортада.',
        manualLockTitle: 'Аккаунтты Қолмен бұғаттау',
        manualLockStatusLocked: 'ҚҰЛЫПТАУЛЫ (Ешбір бетке кіре алмайды)',
        manualLockStatusActive: 'ҚОСУЛЫ (Белсенді)',
        // Feed Page
        feedPageTitle: 'Менің Лентам (Тек Қауіпсіз Контент)',
        feedPageDesc: 'Мұнда тек модерациядан өткен, оң және танымдық контент бар.',
        newPostTitle: 'Жаңа хабарлама жариялау',
        postPlaceholder: 'Ойыңмен бөліс (тек жақсы контент!)',
        postButton: 'Жариялау',
        postReport: 'Хабарлау (Қауіпсіз)',
        // Other labels (used in components but not explicitly translated before)
        typeLabel: 'Типі',
        myUser: 'Мен (Сіз)',
        ageUnit: 'жас',
        postsLabel: 'Жарияланым',
        followersLabel: 'Оқырман',
        followingLabel: 'Қосылған',
        accountDetails: 'Аккаунт мәліметтері',
        profileName: 'Айгүл Жасұланқызы',
        profileBio: 'Сурет салуды және кітап оқуды ұнатамын!',
        statHeader: 'Белсенділік статистикасы (Соңғы 7 күн)',
        statTime: 'Кіру уақыты (соңғы 7 күн)',
        statPosts: 'Жарияланымдар',
        statComments: 'Пікірлер',
        statBlocked: 'Бөгеген аккаунттар',
        manualLockToggle: 'Бала аккаунтын Қолмен бұғаттау',
        manualLockStatus: 'Қазіргі күйі',
        rulesPageDesc: 'Бұл біздің мейірімді және қауіпсіз қауымдастығымыздың негізі.',
        rulesFooter: 'Ережелерді бұзу аккаунтты бұғаттауға әкелуі мүмкін.',
    },
    ru: {
        appName: 'SafeKids Net',
        home: 'Главная',
        feed: 'Контент',
        rules: 'Правила',
        parent: 'Родитель',
        profile: 'Профиль',
        settingsTitle: 'Настройки Приложения',
        settingsButton: 'Настройки',
        themeLabel: 'Режим Отображения',
        themeLight: 'Светлый (Light)',
        themeDark: 'Темный (Dark)',
        langLabel: 'Выбрать Язык',
        logout: 'Выйти из аккаунта',
        logoutMessage: 'Вернуться на страницу входа',
        lockedTitle: 'Доступ Заблокирован',
        lockedText: 'Ограничение по времени, установленное родительским контролем, истекло.',
        lockedNote: 'Подождите разрешения от родителей или введите пароль.',
        loginTitle: 'Вход для Родителей',
        loginSubtitle: 'Войдите, чтобы управлять настройками ребенка.',
        passwordPlaceholder: 'Пароль (например: 1234)',
        loginButton: 'Войти в панель управления',
        // Home Page
        bannerSubtitle: 'Безопасная социальная сеть для детей',
        sectionTitle: 'Наша цель: Безопасность',
        sectionDesc: 'SafeKids Net создан для создания среды, защищенной от нежелательного контента.',
        feature1Title: 'Строгий фильтр',
        feature1Desc: 'Весь контент проверяется ИИ и модераторами.',
        feature2Title: 'Доброе сообщество',
        feature2Desc: 'Запрещены буллинг, грубые слова и негатив.',
        feature3Title: 'Родительский контроль',
        feature3Desc: 'Родители могут легко контролировать активность своих детей.',
        ctaButtonActive: 'Присоединиться и прочитать Правила',
        // Rules Page
        rulesPageTitle: 'Правила SafeKids Net',
        // Parent Page
        parentAlert: 'Аккаунт вашего ребенка находится в полностью безопасной среде.',
        manualLockTitle: 'Ручная Блокировка Аккаунта',
        manualLockStatusLocked: 'ЗАБЛОКИРОВАНО (Не может перейти ни на одну страницу)',
        manualLockStatusActive: 'АКТИВНО (В сети)',
        // Feed Page
        feedPageTitle: 'Моя Лента (Только Безопасный Контент)',
        feedPageDesc: 'Здесь только проверенный, позитивный и познавательный контент.',
        newPostTitle: 'Опубликовать новый пост',
        postPlaceholder: 'Поделитесь мыслями (только хороший контент!)',
        postButton: 'Опубликовать',
        postReport: 'Сообщить (Безопасно)',
        // Other labels (used in components but not explicitly translated before)
        typeLabel: 'Тип',
        myUser: 'Я (Вы)',
        ageUnit: 'лет',
        postsLabel: 'Постов',
        followersLabel: 'Подписчиков',
        followingLabel: 'Подписок',
        accountDetails: 'Детали Аккаунта',
        profileName: 'Айгуль Жасулановна',
        profileBio: 'Люблю рисовать и читать книги!',
        statHeader: 'Статистика Активности (Последние 7 дней)',
        statTime: 'Время входа (последние 7 дней)',
        statPosts: 'Публикации',
        statComments: 'Комментарии',
        statBlocked: 'Заблокировано аккаунтов',
        manualLockToggle: 'Ручная блокировка аккаунта ребенка',
        manualLockStatus: 'Текущее состояние',
        rulesPageDesc: 'Это основа нашего доброго и безопасного сообщества.',
        rulesFooter: 'Нарушение правил может привести к блокировке аккаунта.',
    },
    en: {
        appName: 'SafeKids Net',
        home: 'Home',
        feed: 'Content',
        rules: 'Rules',
        parent: 'Parent',
        profile: 'Profile',
        settingsTitle: 'Application Settings',
        settingsButton: 'Settings',
        themeLabel: 'Display Mode',
        themeLight: 'Light Mode',
        themeDark: 'Dark Mode',
        langLabel: 'Select Language',
        logout: 'Log Out',
        logoutMessage: 'Return to Login Page',
        lockedTitle: 'Access Locked',
        lockedText: 'The time limit set by parental controls has expired.',
        lockedNote: 'Wait for parental permission or enter the password.',
        loginTitle: 'Parent Login',
        loginSubtitle: 'Log in to manage child settings.',
        passwordPlaceholder: 'Password (e.g.: 1234)',
        loginButton: 'Access Dashboard',
        // Home Page
        bannerSubtitle: 'A Safe Social Network for Kids',
        sectionTitle: 'Our Goal: Safety',
        sectionDesc: 'SafeKids Net is designed to create an environment protected from undesirable content.',
        feature1Title: 'Strict Filter',
        feature1Desc: 'All content is checked by AI and moderators.',
        feature2Title: 'Kind Community',
        feature2Desc: 'Bullying, rude words, and negativity are prohibited.',
        feature3Title: 'Parental Control',
        feature3Desc: 'Parents can easily monitor their children\'s activity.',
        ctaButtonActive: 'Join Now and Read the Rules',
        // Rules Page
        rulesPageTitle: 'SafeKids Net Rules',
        // Parent Page
        parentAlert: 'Your child\'s account is in a completely secure environment.',
        manualLockTitle: 'Manual Account Lock',
        manualLockStatusLocked: 'LOCKED (Cannot access any page)',
        manualLockStatusActive: 'ACTIVE (Online)',
        // Feed Page
        feedPageTitle: 'My Feed (Safe Content Only)',
        feedPageDesc: 'Only verified, positive, and educational content here.',
        newPostTitle: 'Post New Message',
        postPlaceholder: 'Share your thoughts (good content only!)',
        postButton: 'Publish',
        postReport: 'Report (Safe)',
        // Other labels (used in components but not explicitly translated before)
        typeLabel: 'Type',
        myUser: 'Me (You)',
        ageUnit: 'years old',
        postsLabel: 'Posts',
        followersLabel: 'Followers',
        followingLabel: 'Following',
        accountDetails: 'Account Details',
        profileName: 'Aigul Zhasulankyzy',
        profileBio: 'I love drawing and reading books!',
        statHeader: 'Activity Statistics (Last 7 Days)',
        statTime: 'Login Time (last 7 days)',
        statPosts: 'Publications',
        statComments: 'Comments',
        statBlocked: 'Blocked Accounts',
        manualLockToggle: 'Manual child account lock',
        manualLockStatus: 'Current Status',
        rulesPageDesc: 'This is the foundation of our kind and safe community.',
        rulesFooter: 'Violation of the rules may lead to account suspension.',
    },
};

// --- STYLES (HTML <style> block for standard CSS) ---
const STYLES = `
/* Global Styles */
.font-inter { font-family: 'Inter', sans-serif; }
.min-h-screen { min-height: 100vh; }
.bg-gray-50 { background-color: #f9fafb; }
.pb-20 { padding-bottom: 5rem; }
.p-6 { padding: 1.5rem; }
.space-y-6 > * + * { margin-top: 1.5rem; }
.space-y-8 > * + * { margin-top: 2rem; }

/* Header */
.app-header {
    position: sticky;
    top: 0;
    z-index: 40;
    background-color: white;
    border-bottom: 1px solid #e5e7eb;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}
.header-container {
    max-width: 1024px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
}
.header-title {
    font-size: 1.5rem;
    font-weight: 800;
    color: #2563eb; 
}
.header-title-teal {
    color: #10b981; 
}
.header-button {
    padding: 0.5rem;
    border-radius: 9999px;
    color: #4b5563; 
    transition: background-color 0.3s;
}
.header-button:hover {
    background-color: #f3f4f6; 
}

/* Main Content Area */
.main-content {
    max-width: 1024px;
    margin: 0 auto;
}
.page-container {
    padding: 1rem;
    position: relative;
}

/* Navigation */
.nav-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background-color: white;
    border-top: 1px solid #e5e7eb;
    box-shadow: 0 -4px 6px -1px rgba(0, 0, 0, 0.1);
    z-index: 50;
    padding: 0.5rem;
}
.nav-container {
    max-width: 1024px;
    margin: 0 auto;
    display: flex;
    justify-content: space-around;
}
.nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 0.5rem;
    border-radius: 0.75rem;
    color: #6b7280;
    transition: all 0.3s;
    font-size: 0.875rem;
    line-height: 1;
}
.nav-item-label {
    margin-top: 0.25rem;
    font-weight: 500;
    display: none;
}
@media (min-width: 640px) {
    .nav-item-label {
        display: inline;
        font-size: 0.75rem;
    }
}
.nav-item.active {
    color: white;
    background-color: #3b82f6;
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
    transform: scale(1.05);
}
.nav-item:hover:not(.active) {
    color: #2563eb;
    background-color: #eff6ff;
}

/* Locked Overlay */
.locked-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(17, 24, 39, 0.95);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 1.5rem;
    color: white;
    border-radius: 1rem;
    z-index: 50;
}
.locked-icon {
    width: 4rem;
    height: 4rem;
    margin-bottom: 1rem;
    color: #f87171;
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: .5; }
}
.locked-title { font-size: 1.875rem; font-weight: 700; margin-bottom: 0.5rem; }
.locked-text { font-size: 1.125rem; color: #d1d5db; }
.locked-note { font-size: 0.875rem; margin-top: 1rem; color: #fca5a5; }

/* Login Page */
.login-bg {
    background-image: linear-gradient(to bottom right, #3b82f6, #0d9488);
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 1rem;
}
.login-card {
    background-color: white;
    width: 100%;
    max-width: 24rem;
    padding: 2rem;
    border-radius: 1.5rem;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
    transition: box-shadow 0.5s;
}
.login-icon {
    width: 3rem;
    height: 3rem;
    color: #3b82f6;
    margin-bottom: 0.5rem;
}
.login-title {
    font-size: 1.875rem;
    font-weight: 800;
    color: #1f2937;
    margin-bottom: 0.25rem;
}
.login-subtitle {
    font-size: 0.875rem;
    color: #6b7280;
}
.input-group {
    display: flex;
    align-items: center;
    margin-bottom: 1rem;
    border: 1px solid #d1d5db;
    border-radius: 0.75rem;
    padding: 0.5rem;
    transition: border-color 0.3s;
}
.input-group:focus-within {
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
}
.input-icon {
    width: 1.25rem;
    height: 1.25rem;
    color: #9ca3af;
    margin-right: 0.5rem;
}
.input-field {
    flex-grow: 1;
    border: none;
    outline: none;
    background: transparent;
    padding: 0.5rem 0;
    font-size: 1rem;
}
.login-button {
    width: 100%;
    padding: 0.75rem;
    background-color: #10b981;
    color: white;
    font-weight: 700;
    border-radius: 0.75rem;
    transition: background-color 0.3s, transform 0.1s;
}
.login-button:hover { background-color: #059669; }
.login-button:active { transform: scale(0.99); }
.message-box {
    display: flex;
    align-items: center;
    padding: 0.5rem;
    margin-bottom: 1rem;
    font-size: 0.875rem;
    color: #ef4444;
    background-color: #fee2e2;
    border-radius: 0.5rem;
}
.login-footer {
    text-align: center;
    margin-top: 1.5rem;
    font-size: 0.75rem;
    color: #9ca3af;
}

/* Home Page Styles */
.home-banner {
    background-image: linear-gradient(to right, #3b82f6, #60a5fa);
    padding: 2rem 1.5rem;
    border-radius: 1rem;
    text-align: center;
    color: white;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}
.banner-icon {
    width: 3rem;
    height: 3rem;
    margin: 0 auto 0.5rem;
}
.banner-title {
    font-size: 2.25rem;
    font-weight: 800;
}
.banner-subtitle {
    font-size: 1rem;
    opacity: 0.9;
}
.feature-section {
    margin-top: 2rem;
    padding: 1.5rem;
    background-color: white;
    border-radius: 1rem;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}
.section-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 1rem;
}
.feature-grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: 1fr;
}
@media (min-width: 640px) {
    .feature-grid {
        grid-template-columns: repeat(3, 1fr);
    }
}
.feature-card {
    background-color: #eff6ff;
    border-radius: 0.75rem;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.05);
    transition: transform 0.3s;
}
.feature-card:hover {
    transform: translateY(-4px);
}
.feature-icon {
    width: 2rem;
    height: 2rem;
    color: #3b82f6;
    margin-bottom: 0.5rem;
}
.feature-card-title {
    font-size: 1.125rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 0.25rem;
}
.feature-card-description {
    font-size: 0.875rem;
    color: #4b5563;
}
.cta-button-active {
    padding: 0.75rem 1.5rem;
    background-color: #10b981;
    color: white;
    font-weight: 700;
    border-radius: 9999px;
    transition: background-color 0.3s;
    box-shadow: 0 5px 15px rgba(16, 185, 129, 0.4);
}
.cta-button-active:hover { background-color: #059669; }
.cta-button-disabled {
    background-color: #9ca3af;
    color: #f3f4f6;
    padding: 0.75rem 1.5rem;
    font-weight: 700;
    border-radius: 9999px;
    cursor: not-allowed;
}

/* Rules Page Styles */
.rules-title {
    font-size: 2rem;
    font-weight: 800;
    color: #f59e0b;
    border-bottom: 3px solid #f59e0b;
    padding-bottom: 0.5rem;
    margin-bottom: 1rem;
}
.rule-item {
    padding: 1rem;
    background-color: white;
    border-radius: 0.75rem;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.05);
    border-left: 5px solid #f87171; /* Highlight */
}
.rule-heading {
    font-size: 1.125rem;
    font-weight: 700;
    color: #1f2937;
    display: flex;
    align-items: center;
    margin-bottom: 0.5rem;
}
.rule-icon {
    width: 1.25rem;
    height: 1.25rem;
    color: #f87171;
    margin-right: 0.5rem;
}
.rule-description {
    font-size: 0.9375rem;
    color: #4b5563;
    line-height: 1.5;
}
.rules-footer {
    margin-top: 1.5rem;
    text-align: center;
    font-size: 0.875rem;
    color: #6b7280;
}

/* Parent Dashboard Styles */
.alert-box-red {
    padding: 1rem;
    border-radius: 0.75rem;
    background-color: #fef2f2;
    border-left: 4px solid #f87171;
    display: flex;
    align-items: center;
}
.alert-icon-red {
    width: 1.5rem;
    height: 1.5rem;
    color: #f87171;
    margin-right: 0.75rem;
}
.alert-text-red {
    font-size: 1rem;
    font-weight: 500;
    color: #991b1b;
}
.status-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
}
@media (min-width: 640px) {
    .status-grid {
        grid-template-columns: repeat(4, 1fr);
    }
}
.stat-card {
    padding: 1rem;
    border-radius: 0.75rem;
    color: white;
    text-align: center;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}
.stat-value {
    font-size: 1.875rem;
    font-weight: 800;
}
.stat-label {
    font-size: 0.875rem;
    font-weight: 500;
    opacity: 0.9;
}
.bg-blue-500 { background-color: #3b82f6; }
.bg-yellow-500 { background-color: #f59e0b; }
.bg-teal-500 { background-color: #14b8a6; }
.bg-red-500 { background-color: #ef4444; }

/* Toggle Switch Styles (Shared for settings) */
.setting-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 0;
    border-bottom: 1px solid #f3f4f6;
}
.setting-label {
    font-size: 1rem;
    font-weight: 600;
    color: #1f2937;
}
.setting-icon {
    width: 1.25rem;
    height: 1.25rem;
    color: #3b82f6;
    margin-right: 0.75rem;
}
.toggle-button {
    position: relative;
    width: 3rem;
    height: 1.5rem;
    background-color: #d1d5db;
    border-radius: 9999px;
    transition: background-color 0.3s;
}
.toggle-button.active {
    background-color: #10b981;
}
.toggle-button.toggle-button-red.active {
    background-color: #ef4444;
}
.toggle-circle {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 1.25rem;
    height: 1.25rem;
    background-color: white;
    border-radius: 9999px;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.2);
    transition: transform 0.3s;
}
.toggle-button.active .toggle-circle {
    transform: translateX(1.5rem);
}


/* Feed Page Styles */
.post-form-card {
    background-color: white;
    padding: 1.5rem;
    border-radius: 1rem;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
    border: 2px solid #3b82f6;
}
.post-form-heading {
    font-size: 1.25rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
}
.post-textarea {
    width: 100%;
    padding: 0.75rem;
    border-radius: 0.5rem;
    border: 1px solid #d1d5db;
    resize: none;
    font-size: 1rem;
    margin-bottom: 1rem;
    outline: none;
    transition: border-color 0.3s;
}
.post-textarea:focus {
    border-color: #3b82f6;
}
.post-button {
    padding: 0.6rem 1.25rem;
    font-weight: 600;
    border-radius: 0.5rem;
    transition: background-color 0.3s;
}
.post-button-active {
    background-color: #3b82f6;
    color: white;
}
.post-button-active:hover { background-color: #2563eb; }
.post-button-disabled {
    background-color: #9ca3af;
    color: #f3f4f6;
    cursor: not-allowed;
}

.post-card {
    padding: 1.25rem;
    border-radius: 1rem;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
    border: 1px solid #e5e7eb;
}
.bg-yellow-100 { background-color: #fef3c7; }
.bg-blue-100 { background-color: #dbeafe; }
.bg-green-100 { background-color: #d1fae5; }
.bg-pink-100 { background-color: #fce7f3; }
.bg-indigo-100 { background-color: #e0e7ff; }

.post-user-info {
    display: flex;
    align-items: center;
    margin-bottom: 0.75rem;
}
.post-user-icon {
    width: 2rem;
    height: 2rem;
    color: #1f2937;
    background-color: white;
    border-radius: 9999px;
    padding: 0.2rem;
    margin-right: 0.5rem;
    border: 2px solid #3b82f6;
}
.post-username {
    font-weight: 700;
    font-size: 1rem;
    color: #1f2937;
}
.post-content-text {
    font-size: 1rem;
    color: #1f2937;
    margin-bottom: 1rem;
    line-height: 1.6;
}
.post-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.875rem;
    color: #6b7280;
}
.post-type span {
    font-weight: 600;
    color: #3b82f6;
}
.post-report-button {
    display: flex;
    align-items: center;
    font-size: 0.75rem;
    color: #ef4444;
    padding: 0.25rem 0.5rem;
    border-radius: 9999px;
    background-color: #fee2e2;
    transition: background-color 0.3s;
}
.post-report-button:hover { background-color: #fca5a5; }
.post-report-icon {
    width: 0.9rem;
    height: 0.9rem;
    margin-right: 0.25rem;
}

/* Profile Page Styles */
.profile-title {
    font-size: 2rem;
    font-weight: 800;
    color: #3b82f6;
    border-bottom: 3px solid #3b82f6;
    padding-bottom: 0.5rem;
    margin-bottom: 1.5rem;
}
.profile-card {
    background-color: white;
    padding: 2rem;
    border-radius: 1rem;
    text-align: center;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}
.profile-avatar {
    width: 5rem;
    height: 5rem;
    border-radius: 9999px;
    background-color: #10b981;
    color: white;
    font-size: 2rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    border: 4px solid #34d399;
}
.profile-name {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 0.25rem;
}
.profile-bio {
    font-size: 0.9375rem;
    color: #6b7280;
    margin-bottom: 1.5rem;
}
.profile-stats {
    display: flex;
    justify-content: space-around;
    padding-top: 1rem;
    border-top: 1px dashed #e5e7eb;
}
.stat-item {
    text-align: center;
}
.stat-count {
    font-size: 1.5rem;
    font-weight: 700;
    color: #3b82f6;
}
.stat-label-small {
    font-size: 0.75rem;
    color: #6b7280;
}
.profile-detail-box {
    padding: 1rem;
    border-radius: 0.75rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
    border: 1px solid #d1d5db;
}
.profile-detail-left {
    display: flex;
    align-items: center;
    font-weight: 500;
}
.profile-detail-icon {
    width: 1.25rem;
    height: 1.25rem;
    margin-right: 0.5rem;
}
.profile-detail-right {
    display: flex;
    align-items: center;
    font-weight: 600;
    color: #1f2937;
}
.status-icon-green {
    width: 1.25rem;
    height: 1.25rem;
    color: #10b981;
    margin-left: 0.5rem;
}
.status-icon-red {
    width: 1.25rem;
    height: 1.25rem;
    color: #ef4444;
    margin-left: 0.5rem;
}

/* Settings Modal Styles */
.settings-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.6);
    z-index: 60;
    display: flex;
    justify-content: flex-end; /* Show on the right edge */
    transition: opacity 0.3s;
}
.settings-modal {
    width: 100%;
    max-width: 300px;
    background-color: white;
    padding: 1.5rem;
    height: 100%;
    overflow-y: auto;
    box-shadow: -10px 0 20px rgba(0, 0, 0, 0.2);
    transform: translateX(0);
    transition: transform 0.3s ease-out;
}
.settings-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #e5e7eb;
    padding-bottom: 1rem;
    margin-bottom: 1.5rem;
}
.settings-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: #1f2937;
}
.settings-close-button {
    padding: 0.25rem;
    border-radius: 9999px;
    transition: background-color 0.3s;
}
.settings-close-button:hover { background-color: #f3f4f6; }

.settings-group {
    margin-bottom: 2rem;
    padding: 1rem;
    border: 1px solid #e5e7eb;
    border-radius: 0.75rem;
    background-color: #f9fafb;
}
.settings-group-title {
    font-size: 1rem;
    font-weight: 600;
    color: #4b5563;
    margin-bottom: 1rem;
}
.settings-option {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 0;
}
.lang-select {
    padding: 0.5rem;
    border: 1px solid #d1d5db;
    border-radius: 0.5rem;
    background-color: white;
    color: #1f2937;
    font-weight: 500;
}
.theme-switch {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    font-size: 0.875rem;
    font-weight: 500;
}
.theme-button {
    padding: 0.5rem 0.75rem;
    border-radius: 9999px;
    border: 1px solid #d1d5db;
    transition: background-color 0.3s, border-color 0.3s;
    font-weight: 600;
}
.theme-button.active-light {
    background-color: #3b82f6;
    color: white;
    border-color: #3b82f6;
}
.theme-button.active-dark {
    background-color: #1f2937;
    color: white;
    border-color: #1f2937;
}
.logout-button {
    width: 100%;
    padding: 0.75rem;
    margin-top: 1rem;
    background-color: #ef4444;
    color: white;
    font-weight: 700;
    border-radius: 0.75rem;
    transition: background-color 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
}
.logout-button:hover { background-color: #dc2626; }

/* Dark Mode Overrides */
.dark-mode {
    background-color: #111827; /* bg-gray-900 */
    color: #f9fafb; /* text-gray-50 */
}
.dark-mode .bg-gray-50 { background-color: #111827; }

/* Elements that need light background in dark mode */
.dark-mode .app-header, 
.dark-mode .nav-bar, 
.dark-mode .login-card,
.dark-mode .feature-section,
.dark-mode .post-form-card,
.dark-mode .profile-card,
.dark-mode .settings-modal,
.dark-mode .settings-group,
.dark-mode .lang-select,
.dark-mode .profile-detail-box,
.dark-mode .post-user-icon,
.dark-mode .feature-card {
    background-color: #1f2937; /* bg-gray-800 */
    border-color: #374151; /* border-gray-700 */
    color: #f9fafb;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
}

.dark-mode .header-title,
.dark-mode .login-title,
.dark-mode .stat-count,
.dark-mode .profile-name,
.dark-mode .setting-label,
.dark-mode .post-username,
.dark-mode .settings-title,
.dark-mode .settings-group-title,
.dark-mode .section-title,
.dark-mode .rule-heading,
.dark-mode .feature-card-title,
.dark-mode .post-content-text {
    color: #f9fafb;
}
.dark-mode .login-subtitle,
.dark-mode .profile-bio,
.dark-mode .stat-label,
.dark-mode .setting-icon,
.dark-mode .feature-card-description,
.dark-mode .rule-description,
.dark-mode .post-type,
.dark-mode .post-footer,
.dark-mode .profile-detail-left {
    color: #d1d5db;
}

.dark-mode .input-group {
    border-color: #374151;
}
.dark-mode .input-group:focus-within {
    border-color: #10b981;
    box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
}
.dark-mode .input-field {
    background-color: transparent;
    color: #f9fafb;
}

/* Dark Mode Specific Color Palette adjustments for posts/cards */
.dark-mode .bg-yellow-100 { background-color: #4d4429; color: #f9fafb; border-color: #a1883e; } 
.dark-mode .bg-blue-100 { background-color: #2c3e50; color: #f9fafb; border-color: #4a6c95; } 
.dark-mode .bg-green-100 { background-color: #214d3c; color: #f9fafb; border-color: #3d7d60; } 
.dark-mode .bg-pink-100 { background-color: #4a2c3a; color: #f9fafb; border-color: #8c5a6d; } 
.dark-mode .bg-indigo-100 { background-color: #383d61; color: #f9fafb; border-color: #6a6fa3; }
.dark-mode .post-card { border-color: #374151; }

.dark-mode .rules-title { border-color: #f87171; color: #fca5a5; }
.dark-mode .rule-item { background-color: #1f2937; border-left-color: #f87171; }
.dark-mode .alert-box-red { background-color: #2a1b1b; border-left-color: #f87171; }
.dark-mode .alert-text-red { color: #fca5a5; }

.dark-mode .toggle-button.active { background-color: #059669; }
.dark-mode .setting-item { border-bottom-color: #374151; }
.dark-mode .profile-stats { border-top-color: #374151; }
.dark-mode .profile-detail-box { background-color: #374151; border-color: #4b5563; }
.dark-mode .post-user-icon { background-color: #374151; border-color: #10b981; }
`;

// --- SVG ИКОНКАЛАРЫНЫҢ ІШКІ АНЫҚТАМАЛАРЫ ---
const SvgIcon = ({ children, className = '', ...props }) => (
    <svg 
        {...props} 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" height="24" viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        className={className}
    >
        {children}
    </svg>
);

const Home = (props) => <SvgIcon {...props}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></SvgIcon>;
const Shield = (props) => <SvgIcon {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></SvgIcon>;
const Users = (props) => <SvgIcon {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></SvgIcon>;
const User = (props) => <SvgIcon {...props}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></SvgIcon>; {/* FIXED: Closed with </SvgIcon> */}
const Settings = (props) => <SvgIcon {...props}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 0-2 0l-.15-.08a2 2 0 0 0-2.73 2.73l.08.15a2 2 0 0 0 0 2l-.25.43a2 2 0 0 1-1.73 1H2a2 2 0 0 0-2 2v.44a2 2 0 0 0 2 2h.18a2 2 0 0 1 1.73 1l.25.43a2 2 0 0 0 0 2l-.08.15a2 2 0 0 0 2.73 2.73l.15-.08a2 2 0 0 0 2 0l.43-.25a2 2 0 0 1 1-1.73v-.18a2 2 0 0 0 2-2v-.44a2 2 0 0 0-2-2h-.18a2 2 0 0 1-1.73-1l-.25-.43a2 2 0 0 0 0-2l.08-.15a2 2 0 0 0-2.73-2.73l-.15.08a2 2 0 0 0-2 0l-.43.25a2 2 0 0 1-1.73 1z"/><circle cx="12" cy="12" r="3"/></SvgIcon>;
const Lock = (props) => <SvgIcon {...props}><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></SvgIcon>;
const Clock = (props) => <SvgIcon {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></SvgIcon>;
const Mail = (props) => <SvgIcon {...props}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></SvgIcon>;
const Key = (props) => <SvgIcon {...props}><path d="m20 20-4-4"/><path d="m4 13 4-4"/><path d="m14.5 5.5-1-1A4 4 0 0 0 11 3H4a2 2 0 0 0-2 2v7c0 1.1.9 2 2 2h7a4 4 0 0 0 3.5-1.5l1-1a2 2 0 0 0 0-3z"/><circle cx="9" cy="9" r="2"/></SvgIcon>;
const Eye = (props) => <SvgIcon {...props}><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></SvgIcon>;
const UserCheck = (props) => <SvgIcon {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></SvgIcon>;
const Send = (props) => <SvgIcon {...props}><path d="m22 2-7 20-4-9-9-4 20-7z"/></SvgIcon>; {/* FIXED: Closed with </SvgIcon> */}
const CheckCircle = (props) => <SvgIcon {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></SvgIcon>;
const AlertCircle = (props) => <SvgIcon {...props}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></SvgIcon>;
const Globe = (props) => <SvgIcon {...props}><circle cx="12" cy="12" r="10"/><path d="M12 2a20 20 0 0 0 0 20 20 20 0 0 0 0-20z"/><path d="M2 12h20"/></SvgIcon>;
const Moon = (props) => <SvgIcon {...props}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></SvgIcon>;
const LogOut = (props) => <SvgIcon {...props}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></SvgIcon>;
const XIcon = (props) => <SvgIcon {...props}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></SvgIcon>;


// --- 0. Қосымшаны бұғаттау экраны (App Lock Overlay) ---
const LockedOverlay = ({ T }) => (
    <div className="locked-overlay">
        <Lock className="locked-icon" />
        <h2 className="locked-title">{T.lockedTitle}</h2>
        <p className="locked-text">
            {T.lockedText}
        </p>
        <p className="locked-note">
            {T.lockedNote}
        </p>
    </div>
);

// --- 0.1 Кіру беті (Login Page) ---
const LoginPage = ({ setIsLoggedIn, T }) => {
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === '0000') { 
            setIsLoggedIn(true);
        } else {
            setMessage(T.errorMessage || 'Құпия сөз қате! Қайтадан байқаңыз.'); // Using a placeholder for error msg
            setPassword('');
        }
    };

    return (
        <div className="login-bg">
            {/* Login Card */}
            <div className="login-card">
                
                <div style={{textAlign: 'center'}}>
                    <Lock className="login-icon" />
                    <h1 className="login-title">{T.loginTitle}</h1>
                    <p className="login-subtitle">{T.loginSubtitle}</p>
                </div>

                <form onSubmit={handleLogin} style={{marginTop: '1.5rem'}}>
                    <div className="input-group">
                        <Key className="input-icon" />
                        <input
                            type="password"
                            placeholder={T.passwordPlaceholder}
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setMessage('');
                            }}
                            className="input-field"
                            required
                        />
                    </div>
                    
                    {message && (
                        <p id="login-message" className="message-box">
                            <AlertCircle className="w-4 h-4" style={{marginRight: '0.5rem'}} /> {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="login-button"
                    >
                        {T.loginButton}
                    </button>
                </form>

                <p className="login-footer">
                    {T.loginSubtitle}
                </p>
            </div>
        </div>
    );
};

// --- Navbar Components ---
const NavItem = ({ icon: Icon, label, page, currentPage, setCurrentPage }) => (
  <button
    onClick={() => setCurrentPage(page)}
    className={`nav-item ${currentPage === page ? 'active' : ''}`}
  >
    <Icon className="w-5 h-5" />
    <span className="nav-item-label">{label}</span>
  </button>
);

const NavBar = ({ currentPage, setCurrentPage, T }) => {
  const pages = [
    { name: T.home, icon: Home, page: 'home' },
    { name: T.feed, icon: Users, page: 'feed' },
    { name: T.rules, icon: Shield, page: 'rules' },
    { name: T.parent, icon: Lock, page: 'parent' },
    { name: T.profile, icon: User, page: 'profile' },
  ];

  return (
    <div className="nav-bar">
      <div className="nav-container">
        {pages.map((item) => (
          <NavItem
            key={item.page}
            icon={item.icon}
            label={item.name}
            page={item.page}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        ))}
      </div>
    </div>
  );
};

// --- Settings Modal Component (ЖАҢА) ---
const SettingsModal = ({ isSettingsOpen, setIsSettingsOpen, language, setLanguage, isDarkMode, setIsDarkMode, setIsLoggedIn, T }) => {
    if (!isSettingsOpen) return null;

    return (
        <div className="settings-overlay">
            {/* Modal Content */}
            <div className="settings-modal">
                <header className="settings-header">
                    <h2 className="settings-title">{T.settingsTitle}</h2>
                    <button onClick={() => setIsSettingsOpen(false)} className="settings-close-button">
                        <XIcon className="w-6 h-6" style={{color: T.isDarkMode ? '#f9fafb' : '#4b5563'}} />
                    </button>
                </header>

                <div className="settings-group">
                    <h3 className="settings-group-title">{T.themeLabel}</h3>
                    <div className="settings-option">
                        <div className="theme-switch">
                            <Moon className="w-5 h-5" style={{color: T.isDarkMode ? '#f59e0b' : '#6b7280'}} />
                        </div>
                        <div className="theme-switch">
                            <button 
                                onClick={() => setIsDarkMode(false)} 
                                className={`theme-button ${!isDarkMode ? 'active-light' : ''}`}
                            >
                                {T.themeLight}
                            </button>
                            <button 
                                onClick={() => setIsDarkMode(true)} 
                                className={`theme-button ${isDarkMode ? 'active-dark' : ''}`}
                            >
                                {T.themeDark}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="settings-group">
                    <h3 className="settings-group-title">{T.langLabel}</h3>
                    <div className="settings-option">
                        <Globe className="w-5 h-5" style={{color: '#3b82f6'}}/>
                        <select 
                            value={language} 
                            onChange={(e) => setLanguage(e.target.value)} 
                            className="lang-select"
                        >
                            <option value="kk">Қазақша (KK)</option>
                            <option value="ru">Русский (RU)</option>
                            <option value="en">English (EN)</option>
                        </select>
                    </div>
                </div>

                <button 
                    onClick={() => { setIsLoggedIn(false); setIsSettingsOpen(false); }} 
                    className="logout-button"
                >
                    <LogOut className="w-5 h-5" />
                    {T.logout}
                </button>
                <p style={{textAlign: 'center', marginTop: '0.5rem', fontSize: '0.75rem', color: '#9ca3af'}}>{T.logoutMessage}</p>
            </div>
        </div>
    );
};


// --- 1. Басты бет (Home Page) ---
const FeatureCard = ({ icon: Icon, title, description, isImageCard }) => {
    // Handling content based on if it's an image card or a standard feature card
    const content = isImageCard ? (
        <>
            {/* Placeholder Image for Parent Control Demo */}
            <img 
                src="https://placehold.co/300x150/0ea5e9/ffffff?text=Parent+Control+ON" 
                alt="Parent Control Mockup" 
                style={{width: '100%', height: '100px', objectFit: 'cover', borderTopLeftRadius: '0.75rem', borderTopRightRadius: '0.75rem'}} 
                onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/300x150/ef4444/ffffff?text=Image+Error" }}
            />
            <div style={{padding: '1rem', textAlign: 'center'}}>
                 <Icon className="feature-icon" style={{color: '#0ea5e9'}} />
                 <h3 className="feature-card-title">{title}</h3>
                 <p className="feature-card-description">{description}</p>
            </div>
        </>
    ) : (
        <div style={{padding: '1rem', textAlign: 'center'}}>
            <Icon className="feature-icon" />
            <h3 className="feature-card-title">{title}</h3>
            <p className="feature-card-description">{description}</p>
        </div>
    );

    return (
        <div className="feature-card" style={{padding: isImageCard ? 0 : '1rem', overflow: 'hidden', border: isImageCard ? 'none' : '1px solid #bfdbfe'}}>
            {content}
        </div>
    );
};

const HomePage = ({ setCurrentPage, isChildLocked, T }) => (
  <div className="page-container" style={{paddingBottom: '2rem'}}>
    {isChildLocked && (
        <div style={{position: 'absolute', inset: 0, zIndex: 10, padding: '1.5rem'}}>
            <LockedOverlay T={T} />
        </div>
    )}
    <header className="home-banner">
      <Shield className="banner-icon" />
      <h1 className="banner-title">{T.appName.split(' ')[0]} <span className="header-title-teal">{T.appName.split(' ')[1]}</span></h1>
      <p className="banner-subtitle">{T.bannerSubtitle}</p>
    </header>

    <section className="feature-section">
      <h2 className="section-title">{T.sectionTitle}</h2>
      <p style={{color: T.isDarkMode ? '#d1d5db' : '#4b5563', lineHeight: '1.6', marginBottom: '1rem'}}>
        {T.sectionDesc}
      </p>
      <div className="feature-grid">
        <FeatureCard icon={Lock} title={T.feature1Title} description={T.feature1Desc} isImageCard={false} />
        <FeatureCard icon={Users} title={T.feature2Title} description={T.feature2Desc} isImageCard={false} />
        {/* Feature 3 includes an image (placeholder) as requested by user */}
        <FeatureCard icon={Settings} title={T.feature3Title} description={T.feature3Desc} isImageCard={true} /> 
      </div>
    </section>

    <div style={{textAlign: 'center', paddingTop: '1rem'}}>
      <button
        onClick={() => setCurrentPage('rules')}
        className={`cta-button ${isChildLocked ? 'cta-button-disabled' : 'cta-button-active'}`}
        disabled={isChildLocked}
      >
        {T.ctaButtonActive}
      </button>
    </div>
  </div>
);

// --- 2. Қауіпсіздік Ережелері (Safety Rules Page) ---
const SafetyRulesPage = ({ T }) => {
  const rules = [
    { title: T.rule1Title || '1. Әдепті сөйле', detail: T.rule1Desc || 'Басқаларды сыйла және оларға мейірімді бол. Жаман сөздер мен қорқытуға жол жоқ.' },
    { title: T.rule2Title || '2. Жеке ақпаратты сақта', detail: T.rule2Desc || 'Өз мекенжайыңды, телефоныңды немесе мектебіңнің атауын бөліспе.' },
    { title: T.rule3Title || '3. Тек жақсы контент', detail: T.rule3Desc || 'Өзіңнің жақсы көретін істеріңді ғана бөліс. Негативті немесе жағымсыз нәрселерді жариялама.' },
    { title: T.rule4Title || '4. Күмәнді мазмұнды хабарла', detail: T.rule4Desc || 'Егер бірдеңе дұрыс емес көрінсе, дереу модераторларға хабарла (Report).' },
    { title: T.rule5Title || '5. Ата-анаңнан сұра', detail: T.rule5Desc || 'Егер бір нәрседен күмәндансаң, әрқашан ата-анаңнан немесе қамқоршыңнан сұра.' },
  ];
  return (
    <div className="page-container">
      <h2 className="rules-title">{T.rulesPageTitle}</h2>
      <p style={{fontSize: '1.125rem', color: T.isDarkMode ? '#d1d5db' : '#4b5563', marginBottom: '1.5rem'}}>
        {T.rulesPageDesc}
      </p>

      <div style={{display: 'flex', flexDirection: 'column', rowGap: '1rem'}}>
        {rules.map((rule, index) => (
          <div key={index} className="rule-item">
            <h3 className="rule-heading">
              <Shield className="rule-icon" />
              {rule.title}
            </h3>
            <p className="rule-description">{rule.detail}</p>
          </div>
        ))}
      </div>
      <p className="rules-footer">
        {T.rulesFooter}
      </p>
    </div>
  );
};

// --- Қауіпсіздік параметрлерінің ауыстырып-қосқыш компоненті (Functional Toggle Switch) ---
// Note: This component is not currently used on the ParentDashboard but is available for future use.
const SettingItem = ({ icon: Icon, label, settingKey, checked, toggleSetting }) => (
  <div className="setting-item">
    <div style={{display: 'flex', alignItems: 'center'}}>
        <Icon className="setting-icon" />
        <span className="setting-label">{label}</span>
    </div>
    <button
      onClick={() => toggleSetting(settingKey)}
      className={`toggle-button ${checked ? 'active' : 'inactive'}`}
    >
      <span style={{position: 'absolute', clip: 'rect(0 0 0 0)', height: '1px', width: '1px', overflow: 'hidden'}}>{label} ауыстыру</span>
      <span
        aria-hidden="true"
        className="toggle-circle"
      />
    </button>
  </div>
);

// --- 3. Контент Лентасы (Content Feed Simulation Page) ---
const FeedPage = ({ isChildLocked, T }) => {
  const initialPosts = [
    { id: 1, user: 'Өнерлі Қыз', content: 'Бүгінгі сабақта салған суретім! Қалай?', type: 'Image', color: 'bg-yellow-100', time: '14:30' },
    { id: 2, user: 'Кітап Құмар', content: 'Ғарыш туралы жаңа кітап оқып жатырмын. Керемет! 🚀', type: 'Text', color: 'bg-blue-100', time: '13:00' },
    { id: 3, user: 'Спортшы бала', content: 'Футбол ойнап жүрмін! Қозғалыс — өмір! #спорт', type: 'Video', color: 'bg-green-100', time: '10:45' },
    { id: 4, user: 'Жануарлар Әлемі', content: 'Мысығым қалай ұйықтап жатыр! Сіздің үй жануарыңыз бар ма?', type: 'Image', color: 'bg-pink-100', time: '09:10' },
  ];
  
  const [posts, setPosts] = useState(initialPosts);
  const [newPostContent, setNewPostContent] = useState('');

  const handlePost = () => {
    if (!newPostContent.trim() || isChildLocked) return;

    const newPost = { 
        id: Date.now(), 
        user: T.myUser, 
        content: newPostContent.trim(), 
        type: 'Text', 
        color: 'bg-indigo-100',
        time: new Date().toLocaleTimeString(T.currentLocale || 'kk-KZ', { hour: '2-digit', minute: '2-digit' })
    };
    
    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };

  return (
    <div className="page-container">
      {isChildLocked && (
        <div style={{position: 'absolute', inset: 0, zIndex: 10, padding: '1.5rem'}}>
            <LockedOverlay T={T} />
        </div>
      )}

      <h2 style={{fontSize: '1.875rem', fontWeight: 700, color: '#10b981', borderBottom: '2px solid #10b981', paddingBottom: '0.5rem', marginBottom: '1rem'}}>
        {T.feedPageTitle}
      </h2>
      <p style={{fontSize: '1.125rem', color: T.isDarkMode ? '#d1d5db' : '#4b5563', marginBottom: '1.5rem'}}>
        {T.feedPageDesc}
      </p>
      
      {/* Жаңа хабарлама қосу секциясы */}
      <div className={`post-form-card ${isChildLocked ? 'border-gray-300' : 'border-teal-500'}`} style={{opacity: isChildLocked ? 0.6 : 1}}>
          <h3 className="post-form-heading">
            <Send className="w-5 h-5" style={{marginRight: '0.5rem', color: '#10b981'}} /> {T.newPostTitle}
          </h3>
          <textarea
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            className="post-textarea"
            rows="3"
            placeholder={T.postPlaceholder}
            disabled={isChildLocked}
          />
          <button
            onClick={handlePost}
            className={`post-button ${isChildLocked || !newPostContent.trim() ? 'post-button-disabled' : 'post-button-active'}`}
            disabled={isChildLocked || !newPostContent.trim()}
          >
            {T.postButton}
          </button>
      </div>

      <div style={{display: 'flex', flexDirection: 'column', rowGap: '1rem', marginTop: '1.5rem'}}>
        {posts.map((post) => (
          <div key={post.id} className={`post-card ${post.color}`} style={{opacity: isChildLocked ? 0.5 : 1}}>
            <div className="post-user-info">
              <User className="post-user-icon" />
              <span className="post-username">{post.user}</span>
            </div>
            <p className="post-content-text">{post.content}</p>
            <div className="post-footer">
              <span className="post-type">{T.typeLabel}: <span>{post.type}</span></span>
              <span style={{fontSize: '0.75rem'}}>{post.time}</span>
              <button className="post-report-button">
                <Shield className="post-report-icon" />
                {T.postReport}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- 4. Ата-ана Бақылауы (Parent Dashboard Page) ---
const ParentDashboardPage = ({ isChildLocked, setIsChildLocked, T }) => {
  // Using useState only for the Lock status as per user request (Manual Lock)
  // Other settings are placeholders
  
  const stats = [
    { label: T.statTime, value: '12 сағат 45 мин', color: 'bg-blue-500' },
    { label: T.statPosts, value: '4', color: 'bg-yellow-500' },
    { label: T.statComments, value: '18', color: 'bg-teal-500' },
    { label: T.statBlocked, value: '0', color: 'bg-red-500' },
  ];

  return (
    <div className="page-container">
      <h2 style={{fontSize: '1.875rem', fontWeight: 700, color: T.isDarkMode ? '#f9fafb' : '#4b5563', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem'}}>{T.parent}</h2>
      
      {/* Security Alert Box */}
      <div className="alert-box-red" style={{marginTop: '1.5rem'}}>
        <Lock className="alert-icon-red" />
        <p className="alert-text-red">
          {T.parentAlert}
        </p>
      </div>

      {/* Қолмен бұғаттау (Manual Lock) */}
      <div className="profile-card" style={{marginTop: '1.5rem', border: '1px solid #fee2e2'}}>
        <h3 style={{fontSize: '1.25rem', fontWeight: 600, color: '#dc2626', marginBottom: '1rem', display: 'flex', alignItems: 'center'}}>
            <Lock className="w-6 h-6" style={{marginRight: '0.5rem', color: '#ef4444'}} /> {T.manualLockTitle}
        </h3>
        <div className="setting-item" style={{width: '100%', padding: '0.5rem 0', borderBottom: '1px solid #e5e7eb'}}>
            <div style={{display: 'flex', alignItems: 'center'}}>
                <Lock className="setting-icon" style={{color: '#ef4444'}} />
                <span style={{color: T.isDarkMode ? '#f9fafb' : '#1f2937', fontWeight: 700}}>
                    {T.manualLockToggle}
                </span>
            </div>
            <button
                onClick={() => setIsChildLocked(prev => !prev)}
                className={`toggle-button toggle-button-red ${isChildLocked ? 'active' : 'inactive'}`}
            >
                <span style={{position: 'absolute', clip: 'rect(0 0 0 0)', height: '1px', width: '1px', overflow: 'hidden'}}>Бұғаттау</span>
                <span aria-hidden="true" className="toggle-circle" />
            </button>
        </div>
        <p style={{marginTop: '0.75rem', fontSize: '0.875rem', fontWeight: 600, padding: '0.5rem', borderRadius: '0.5rem', backgroundColor: isChildLocked ? '#fee2e2' : '#d1fae5', color: isChildLocked ? '#b91c1c' : '#047857', width: '100%'}}>
            {T.manualLockStatus}: {isChildLocked ? T.manualLockStatusLocked : T.manualLockStatusActive}
        </p>
      </div>


      {/* Stats Grid */}
      <h3 style={{fontSize: '1.25rem', fontWeight: 600, color: T.isDarkMode ? '#d1d5db' : '#4b5563', marginTop: '1.5rem'}}>{T.statHeader}</h3>
      <div className="status-grid" style={{marginTop: '0.5rem'}}>
        {stats.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.color}`}>
            <p className="stat-value">{stat.value}</p>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};


// --- 5. Профиль (Profile Page) ---
const ProfilePage = ({ T }) => {
  const [profileData] = useState({
    name: T.profileName,
    age: 12,
    email: 'zhumabaiyrysaly@gmail.com',
    password: '******',
    bio: T.profileBio,
    isFaceIDEnabled: true,
    isEmailVerified: true,
  });
  
  return (
    <div className="page-container">
        <h2 className="profile-title">{T.profile}</h2>
        {/* Profile Card */}
        <div className="profile-card">
             <div className="profile-avatar">
                {profileData.name.charAt(0) + (profileData.name.split(' ')[1] ? profileData.name.split(' ')[1].charAt(0) : 'A')}
             </div>
             <h3 className="profile-name">{profileData.name} ({profileData.age} {T.ageUnit})</h3>
             <p className="profile-bio">{profileData.bio}</p>

             <div className="profile-stats">
                <div className="stat-item"><p className="stat-count">4</p><p className="stat-label-small">{T.postsLabel}</p></div>
                <div className="stat-item"><p className="stat-count">12</p><p className="stat-label-small">{T.followersLabel}</p></div>
                <div className="stat-item"><p className="stat-count">8</p><p className="stat-label-small">{T.followingLabel}</p></div>
             </div>
        </div>
        
        {/* Account Details */}
        <div style={{marginTop: '1.5rem', padding: '1.5rem', borderRadius: '1rem', backgroundColor: T.isDarkMode ? '#1f2937' : 'white', border: '1px solid #e5e7eb'}}>
            <h3 style={{fontSize: '1.25rem', fontWeight: 600, color: T.isDarkMode ? '#d1d5db' : '#1f2937', marginBottom: '1rem'}}>{T.accountDetails}</h3>
             
             {/* Email Detail */}
             <div className="profile-detail-box" style={{backgroundColor: T.isDarkMode ? '#374151' : '#f9fafb'}}>
                <div className="profile-detail-left" style={{color: T.isDarkMode ? '#d1d5db' : '#4b5563'}}>
                    <Mail className="profile-detail-icon" />
                    <span className="profile-detail-label">Email:</span>
                </div>
                <div className="profile-detail-right">
                    {profileData.email}
                    <CheckCircle className={`status-icon-${profileData.isEmailVerified ? 'green' : 'red'}`} />
                </div>
            </div>
             
             {/* Password Detail */}
             <div className="profile-detail-box" style={{backgroundColor: T.isDarkMode ? '#374151' : '#f9fafb'}}>
                <div className="profile-detail-left" style={{color: T.isDarkMode ? '#d1d5db' : '#4b5563'}}>
                    <Key className="profile-detail-icon" />
                    <span className="profile-detail-label">{T.passwordLabel || 'Құпия сөз'}:</span>
                </div>
                <div className="profile-detail-right">
                    {profileData.password}
                </div>
            </div>

            {/* Face ID/Biometric Detail (using the dummy toggle component structure) */}
            <div className="setting-item" style={{borderBottom: 'none'}}>
                <div style={{display: 'flex', alignItems: 'center'}}>
                    <Eye className="setting-icon" />
                    <span className="setting-label">{T.faceIdLabel || 'Face ID/Биометрия'}</span>
                </div>
                <button
                    onClick={() => { /* Placeholder for action */ }}
                    className={`toggle-button ${profileData.isFaceIDEnabled ? 'active' : 'inactive'}`}
                >
                    <span style={{position: 'absolute', clip: 'rect(0 0 0 0)', height: '1px', width: '1px', overflow: 'hidden'}}>Face ID ауыстыру</span>
                    <span aria-hidden="true" className="toggle-circle" />
                </button>
            </div>
        </div>
    </div>
  );
};


// --- Main App Component ---
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isChildLocked, setIsChildLocked] = useState(false);
  
  // New States for Settings
  const [language, setLanguage] = useState('kk'); // 'kk', 'ru', 'en'
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Use selected language texts
  const T = TEXTS[language];
  T.isDarkMode = isDarkMode; // Pass dark mode status for conditional colors

  // Combine CSS styles and apply dark mode class
  const appClassName = isDarkMode ? 'min-h-screen pb-20 font-inter dark-mode' : 'min-h-screen pb-20 font-inter bg-gray-50';
  const styleSheet = <style dangerouslySetInnerHTML={{ __html: STYLES }} />;

  // Effect to manage the body class for global dark mode
  useEffect(() => {
    document.body.className = isDarkMode ? 'dark-mode' : '';
  }, [isDarkMode]);

  if (!isLoggedIn) {
      return (
        <div className={isDarkMode ? 'dark-mode' : ''} style={{backgroundColor: isDarkMode ? '#111827' : ''}}>
          {styleSheet}
          <LoginPage setIsLoggedIn={setIsLoggedIn} T={T} />
        </div>
      );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} isChildLocked={isChildLocked} T={T} />;
      case 'rules':
        return <SafetyRulesPage T={T} />; 
      case 'feed':
        return <FeedPage isChildLocked={isChildLocked} T={T} />;
      case 'parent':
        return <ParentDashboardPage 
            isChildLocked={isChildLocked} 
            setIsChildLocked={setIsChildLocked} 
            T={T}
        />;
      case 'profile':
        return <ProfilePage T={T} />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} isChildLocked={isChildLocked} T={T} />;
    }
  };

  return (
    <div className={appClassName}>
      {styleSheet}
      
      {/* Header (with Settings Button) */}
      <header className="app-header">
        <div className="header-container">
          <h1 className="header-title">{T.appName.split(' ')[0]} <span className="header-title-teal">{T.appName.split(' ')[1]}</span></h1>
          <button onClick={() => setIsSettingsOpen(true)} className="header-button" title={T.settingsButton}>
            <Settings className="w-5 h-5" style={{color: isDarkMode ? '#f9fafb' : '#4b5563'}} />
          </button>
        </div>
      </header>
      
      {/* Main Content Area */}
      <main className="main-content">
        {renderPage()}
      </main>

      {/* Settings Modal (Right Sidebar) */}
      <SettingsModal 
          isSettingsOpen={isSettingsOpen}
          setIsSettingsOpen={setIsSettingsOpen}
          language={language}
          setLanguage={setLanguage}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          setIsLoggedIn={setIsLoggedIn}
          T={T}
      />

      {/* Footer/Navigation */}
      <NavBar currentPage={currentPage} setCurrentPage={setCurrentPage} T={T} />
    </div>
  );
};

export default App; 