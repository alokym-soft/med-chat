// Mock data for the medical clinic chat assistant

const DOCTORS = {
    yeroshkin: {
        id: 'yeroshkin',
        name: 'Єрошкін Олексій Андрійович',
        initials: 'ЄО',
        specialization: 'Нейрохірург',
        experience: '22 роки досвіду',
        description: 'Спеціалізується на хірургії хребта та головного мозку'
    },
    mishkur: {
        id: 'mishkur',
        name: 'Мішкур Валентин Іванович',
        initials: 'МВ',
        specialization: 'Вертебролог, реабілітолог, мануальний терапевт',
        experience: '25 років досвіду',
        description: 'Лікування болю в спині, консервативні методи'
    },
    murdugov: {
        id: 'murdugov',
        name: 'Мурдугов Владислав Володимирович',
        initials: 'МВ',
        specialization: 'Фізіотерапевт, реабілітолог',
        experience: '12 років досвіду',
        description: 'Реабілітація після операцій та травм'
    },
    rakhman: {
        id: 'rakhman',
        name: 'Рахман Павєл Мізанович',
        initials: 'РП',
        specialization: 'Дитячий ортопед-травматолог, нейроортопед',
        experience: '14 років досвіду',
        description: 'Лікування дитячих ортопедичних проблем'
    }
};

const SERVICES = {
    algology: {
        id: 'algology',
        name: 'Алгологія (медицина болю)',
        description: 'Напрямок медицини, що займається діагностикою та лікуванням хронічного болю.',
        helps: [
            'Хронічний біль у спині',
            'Головний біль',
            'Больові синдроми після операцій',
            'Невралгії'
        ]
    },
    neurosurgery: {
        id: 'neurosurgery',
        name: 'Нейрохірургія',
        description: 'Хірургічне лікування захворювань нервової системи.'
    },
    rehabilitation: {
        id: 'rehabilitation',
        name: 'Реабілітація',
        description: 'Відновлення функцій організму після травм та операцій.'
    }
};

const PRICES = [
    { name: 'Консультація алголога', price: '1500 грн' },
    { name: 'Консультація нейрохірурга', price: '1800 грн' },
    { name: 'Консультація реабілітолога', price: '1200 грн' },
    { name: 'Повторна консультація', price: '1000 грн' },
    { name: 'Діагностика (УЗД)', price: '800 грн' }
];

// Conversation flow states
const FLOWS = {
    GREETING: 'greeting',
    BACK_PAIN: 'back_pain',
    BACK_PAIN_CLARIFY: 'back_pain_clarify',
    BACK_PAIN_SEVERE: 'back_pain_severe',
    BACK_PAIN_CHRONIC: 'back_pain_chronic',
    CONSULTATION: 'consultation',
    DOCTOR_SELECTION: 'doctor_selection',
    DOCTOR_CATEGORY: 'doctor_category',
    PRICES: 'prices',
    BOOKING: 'booking',
    SUCCESS: 'success'
};

// Message templates
const MESSAGES = {
    greeting: {
        text: 'Доброго дня! Я помічник MedClinic. Допоможу вам зорієнтуватися в наших послугах та записатися на консультацію.',
        actions: [
            { label: 'У мене болить спина', value: 'back_pain' },
            { label: 'Потрібна консультація', value: 'consultation' },
            { label: 'Хочу підібрати лікаря', value: 'doctor_selection' },
            { label: 'Подивитися ціни', value: 'prices' }
        ],
        showDisclaimer: true
    },
    
    disclaimer: {
        text: 'Будь ласка, зверніть увагу: я допомагаю з навігацією та записом, але не даю медичних порад. Остаточне рішення приймає лікар після огляду.'
    },

    back_pain: {
        text: 'Розумію, проблеми зі спиною — це серйозно. Давайте з\'ясуємо деталі, щоб порекомендувати найкращого спеціаліста.',
        actions: [
            { label: 'Гострий біль, важко рухатися', value: 'back_severe' },
            { label: 'Хронічний біль, дискомфорт', value: 'back_chronic' },
            { label: 'Після травми або операції', value: 'back_rehab' },
            { label: 'Назад', value: 'back_to_start' }
        ]
    },

    back_severe: {
        text: 'У випадку гострого болю рекомендую консультацію нейрохірурга. Він проведе діагностику та визначить оптимальну стратегію лікування.',
        doctor: 'yeroshkin',
        nextAction: 'booking'
    },

    back_chronic: {
        text: 'При хронічному болю в спині ефективною буде консультація вертебролога-реабілітолога. Він спеціалізується на консервативних методах лікування.',
        doctor: 'mishkur',
        nextAction: 'booking'
    },

    back_rehab: {
        text: 'Для відновлення після травми або операції найкраще підійде наш реабілітолог. Він розробить індивідуальну програму реабілітації.',
        doctor: 'murdugov',
        nextAction: 'booking'
    },

    consultation: {
        text: 'З радістю допоможу записатися на консультацію. Оберіть, будь ласка, напрямок або лікаря.',
        actions: [
            { label: 'Алгологія (медицина болю)', value: 'service_algology' },
            { label: 'Нейрохірургія', value: 'service_neurosurgery' },
            { label: 'Реабілітація', value: 'service_rehabilitation' },
            { label: 'Підібрати лікаря', value: 'doctor_selection' },
            { label: 'Назад', value: 'back_to_start' }
        ]
    },

    service_algology: {
        text: 'Алгологія — це напрямок медицини, що займається діагностикою та лікуванням хронічного болю. Ми можемо допомогти при:\n\n• Хронічному болі в спині\n• Головному болі та мігренях\n• Больових синдромах після операцій\n• Невралгіях\n\nРекомендую консультацію нашого вертебролога-алголога.',
        doctor: 'mishkur',
        nextAction: 'booking'
    },

    service_neurosurgery: {
        text: 'Наш нейрохірург спеціалізується на хірургічному лікуванні захворювань хребта та нервової системи. Проводимо діагностику та сучасні мікрохірургічні втручання.',
        doctor: 'yeroshkin',
        nextAction: 'booking'
    },

    service_rehabilitation: {
        text: 'Реабілітація — це комплексний підхід до відновлення після травм, операцій або при хронічних захворюваннях. Індивідуальні програми включають фізіотерапію, ЛФК та мануальну терапію.',
        doctor: 'murdugov',
        nextAction: 'booking'
    },

    doctor_selection: {
        text: 'Допоможу підібрати лікаря. Оберіть категорію вашої проблеми:',
        actions: [
            { label: 'Біль у спині', value: 'doctor_cat_back' },
            { label: 'Реабілітація після травми', value: 'doctor_cat_rehab' },
            { label: 'Нейрохірургія', value: 'doctor_cat_neuro' },
            { label: 'Дитячий випадок', value: 'doctor_cat_child' },
            { label: 'Назад', value: 'back_to_start' }
        ]
    },

    doctor_cat_back: {
        text: 'Для проблем зі спиною рекомендую двох спеціалістів:',
        doctors: ['mishkur', 'yeroshkin']
    },

    doctor_cat_rehab: {
        text: 'Для реабілітації рекомендую:',
        doctors: ['murdugov', 'mishkur']
    },

    doctor_cat_neuro: {
        text: 'Наш нейрохірург:',
        doctors: ['yeroshkin']
    },

    doctor_cat_child: {
        text: 'Для дитячих ортопедичних проблем:',
        doctors: ['rakhman']
    },

    prices: {
        text: 'Ось наші основні ціни на консультації:',
        showPrices: true,
        actions: [
            { label: 'Записатися на консультацію', value: 'consultation' },
            { label: 'Назад', value: 'back_to_start' }
        ]
    },

    booking_prompt: {
        text: 'Чудово! Залишіть, будь ласка, ваші контактні дані. Наш адміністратор зв\'яжеться з вами протягом 15 хвилин для підтвердження запису.'
    },

    success: {
        text: 'Дякуємо! Заявку створено.',
        subtext: 'Ми передзвонимо вам найближчим часом для підтвердження запису.\n\nУ продакшн-версії тут буде інтеграція з CRM-системою та онлайн-календарем для миттєвого бронювання.',
        icon: '✓'
    }
};
