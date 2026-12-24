import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ThemeMode = 'light' | 'dark' | 'auto';
export type Lang = 'ru' | 'en';

const DICT: Record<Lang, Record<string, string>> = {
    ru: {
        'nav.dashboard': 'Дашборд',
        'nav.schedule': 'Расписание',
        'nav.grades': 'Оценки',
        'nav.profile': 'Профиль',
        'nav.admin': 'Админ-панель',
        'nav.admin_section': 'Администрирование',

        'login.title': 'Вход в систему',
        'login.subtitle': 'Вход в систему',
        'login.email': 'Email',
        'login.password': 'Пароль',
        'login.btn': 'Войти',
        'login.no_account': 'Нет аккаунта?',
        'login.signup': 'Зарегистрироваться',
        'login.error': 'Неверный email или пароль',
        'login.server': 'Сервер недоступен',
        'login.email_required': 'Email не может быть пустым',
        'login.email_invalid': 'Некорректный email',
        'login.email_spaces': 'Email не может содержать пробелы',
        'login.pass_required': 'Пароль не может быть пустым',
        'login.pass_min': 'Пароль должен быть не меньше 6 символов',
        'login.pass_spaces': 'Пароль не может содержать пробелы',

        'signup.subtitle': 'Регистрация студента',
        'signup.fio': 'ФИО',
        'signup.group': 'Группа',
        'signup.email': 'Email',
        'signup.password': 'Пароль',
        'signup.agree': 'Согласен с правилами',
        'signup.btn': 'Зарегистрироваться',
        'signup.have_account': 'Уже есть аккаунт?',
        'signup.login': 'Войти',

        'dashboard.hi': 'Привет',
        'dashboard.subtitle': 'Твой учебный день и успеваемость',
        'dashboard.avg': 'Средний балл',
        'dashboard.count': 'Оценок',
        'dashboard.today': 'Пар сегодня',
        'dashboard.today_title': 'Сегодня',
        'dashboard.today_empty': 'Сегодня пар нет',
        'dashboard.last_grades': 'Последние оценки',
        'dashboard.time': 'Время',
        'dashboard.subject': 'Предмет',
        'dashboard.room': 'Аудитория',
        'dashboard.grade': 'Оценка',
        'dashboard.date': 'Дата',

        'schedule.title': 'Расписание',
        'schedule.subtitle': 'Занятия по дням недели',
        'schedule.day': 'День',
        'schedule.time': 'Время',
        'schedule.subject': 'Предмет',
        'schedule.room': 'Аудитория',

        'grades.title': 'Мои оценки',
        'grades.subtitle': 'Успеваемость по предметам',
        'grades.subject': 'Предмет',
        'grades.grade': 'Оценка',
        'grades.date': 'Дата',

        'profile.title': 'Профиль',
        'profile.subtitle': 'Данные учётной записи',
        'profile.fio': 'ФИО',
        'profile.group': 'Группа',
        'profile.email': 'Email',
        'profile.role': 'Роль',
        'profile.reg': 'Дата регистрации',

        'header.profile': 'Профиль',
        'header.logout': 'Выйти',

        'admin.title': 'Админ-панель',
        'admin.subtitle': 'Пользователи, сессии, расписание, оценки, предметы',
        'admin.users': 'Пользователи',
        'admin.sessions': 'Сессии',
        'admin.schedule': 'Расписание',
        'admin.grades': 'Оценки',
        'admin.subjects': 'Предметы',
        'admin.search_users': 'Поиск по ФИО, email, группе',

        'admin.new_schedule': 'Новое занятие',
        'admin.edit_schedule': 'Редактировать занятие',
        'admin.add_schedule': 'Добавить занятие',
        'admin.save': 'Сохранить',
        'admin.cancel': 'Отмена',
        'admin.all_schedule': 'Все занятия',
        'admin.new_subject': 'Новый предмет',
        'admin.edit_subject': 'Редактировать предмет',
        'admin.add_subject': 'Добавить предмет',
        'admin.all_subjects': 'Все предметы',
        'admin.new_grade': 'Выставить оценку',
        'admin.all_grades': 'Все оценки',
        'admin.add_grade': 'Выставить оценку',
        'admin.student': 'Студент',
        'admin.subject': 'Предмет',
        'admin.grade': 'Оценка',
        'admin.date': 'Дата',
        'admin.group': 'Группа',
        'admin.day': 'День недели',
        'admin.time': 'Время',
        'admin.room': 'Аудитория',
        'admin.name': 'Название',
        'admin.teacher': 'Преподаватель',
        'admin.edit': 'Редактировать',
        'admin.delete': 'Удалить',
        'admin.id': 'ID',
        'admin.fio': 'ФИО',
        'admin.email': 'Email',
        'admin.role': 'Роль',
        'admin.reg': 'Регистрация',
        'admin.login_at': 'Время входа',
        'admin.browser': 'Браузер',

        'about.title': 'Campus — студенческий портал',
        'about.lead': 'Campus — это единая площадка для студентов, преподавателей и администрации. Здесь собраны расписание, оценки, профиль и администрирование в одном месте.',
        'about.schedule': 'Расписание',
        'about.schedule_text': 'Все занятия по дням недели: время, предмет, аудитория. Администратор может добавлять, редактировать и удалять занятия.',
        'about.grades': 'Оценки',
        'about.grades_text': 'Студент видит свои оценки и средний балл. Преподаватель и администратор могут выставлять оценки.',
        'about.admin': 'Администрирование',
        'about.admin_text': 'Управление пользователями, историей сессий, расписанием, оценками и предметами. Доступно только администратору.',
        'about.why': 'Для чего нужна площадка',
        'about.why_text': 'Campus упрощает учебный процесс: студенты всегда знают своё расписание и успеваемость, преподаватели быстро выставляют оценки, а администрация контролирует пользователей и безопасность (история входов и сессий). Всё в одном месте — без бумажных журналов и лишних звонков.',
        'about.footer': 'Проект защищен: Курсовая работа Тихомирова Егора Максимовича группы 25-ИСТ-2',

        'settings.title': 'Настройки',
        'settings.theme': 'Тема',
        'settings.theme_light': 'Светлая',
        'settings.theme_dark': 'Тёмная',
        'settings.theme_auto': 'Авто',
        'settings.lang': 'Язык',
        'settings.confirm_lang': 'Подтвердить смену языка?',
        'settings.confirm': 'Подтвердить',
        'settings.cancel': 'Отмена',

        'roles.student': 'Студент',
        'roles.teacher': 'Преподаватель',
        'roles.admin': 'Администратор',

        'days.mon': 'Пн', 'days.tue': 'Вт', 'days.wed': 'Ср',
        'days.thu': 'Чт', 'days.fri': 'Пт', 'days.sat': 'Сб',
        'days.full_mon': 'Понедельник', 'days.full_tue': 'Вторник', 'days.full_wed': 'Среда',
        'days.full_thu': 'Четверг', 'days.full_fri': 'Пятница', 'days.full_sat': 'Суббота',

        'common.loading': 'Загрузка…',
        'common.no_data': 'Нет данных'
    },
    en: {
        'nav.dashboard': 'Dashboard',
        'nav.schedule': 'Schedule',
        'nav.grades': 'Grades',
        'nav.profile': 'Profile',
        'nav.admin': 'Admin panel',
        'nav.admin_section': 'Administration',

        'login.title': 'Sign in',
        'login.subtitle': 'Sign in to the system',
        'login.email': 'Email',
        'login.password': 'Password',
        'login.btn': 'Sign in',
        'login.no_account': 'No account?',
        'login.signup': 'Sign up',
        'login.error': 'Wrong email or password',
        'login.server': 'Server is unavailable',
        'login.email_required': 'Email is required',
        'login.email_invalid': 'Invalid email',
        'login.email_spaces': 'Email must not contain spaces',
        'login.pass_required': 'Password is required',
        'login.pass_min': 'Password must be at least 6 characters',
        'login.pass_spaces': 'Password must not contain spaces',

        'signup.subtitle': 'Student registration',
        'signup.fio': 'Full name',
        'signup.group': 'Group',
        'signup.email': 'Email',
        'signup.password': 'Password',
        'signup.agree': 'I agree with the rules',
        'signup.btn': 'Sign up',
        'signup.have_account': 'Already have an account?',
        'signup.login': 'Sign in',

        'dashboard.hi': 'Hello',
        'dashboard.subtitle': 'Your study day and progress',
        'dashboard.avg': 'Average grade',
        'dashboard.count': 'Grades',
        'dashboard.today': 'Today classes',
        'dashboard.today_title': 'Today',
        'dashboard.today_empty': 'No classes today',
        'dashboard.last_grades': 'Latest grades',
        'dashboard.time': 'Time',
        'dashboard.subject': 'Subject',
        'dashboard.room': 'Room',
        'dashboard.grade': 'Grade',
        'dashboard.date': 'Date',

        'schedule.title': 'Schedule',
        'schedule.subtitle': 'Classes by weekday',
        'schedule.day': 'Day',
        'schedule.time': 'Time',
        'schedule.subject': 'Subject',
        'schedule.room': 'Room',

        'grades.title': 'My grades',
        'grades.subtitle': 'Progress by subject',
        'grades.subject': 'Subject',
        'grades.grade': 'Grade',
        'grades.date': 'Date',

        'profile.title': 'Profile',
        'profile.subtitle': 'Account information',
        'profile.fio': 'Full name',
        'profile.group': 'Group',
        'profile.email': 'Email',
        'profile.role': 'Role',
        'profile.reg': 'Registration date',

        'header.profile': 'Profile',
        'header.logout': 'Log out',

        'admin.title': 'Admin panel',
        'admin.subtitle': 'Users, sessions, schedule, grades, subjects',
        'admin.users': 'Users',
        'admin.sessions': 'Sessions',
        'admin.schedule': 'Schedule',
        'admin.grades': 'Grades',
        'admin.subjects': 'Subjects',
        'admin.search_users': 'Search by name, email, group',

        'admin.new_schedule': 'New class',
        'admin.edit_schedule': 'Edit class',
        'admin.add_schedule': 'Add class',
        'admin.save': 'Save',
        'admin.cancel': 'Cancel',
        'admin.all_schedule': 'All classes',
        'admin.new_subject': 'New subject',
        'admin.edit_subject': 'Edit subject',
        'admin.add_subject': 'Add subject',
        'admin.all_subjects': 'All subjects',
        'admin.new_grade': 'Set grade',
        'admin.all_grades': 'All grades',
        'admin.add_grade': 'Set grade',
        'admin.student': 'Student',
        'admin.subject': 'Subject',
        'admin.grade': 'Grade',
        'admin.date': 'Date',
        'admin.group': 'Group',
        'admin.day': 'Day of week',
        'admin.time': 'Time',
        'admin.room': 'Room',
        'admin.name': 'Name',
        'admin.teacher': 'Teacher',
        'admin.edit': 'Edit',
        'admin.delete': 'Delete',
        'admin.id': 'ID',
        'admin.fio': 'Full name',
        'admin.email': 'Email',
        'admin.role': 'Role',
        'admin.reg': 'Registration',
        'admin.login_at': 'Login time',
        'admin.browser': 'Browser',

        'about.title': 'Campus — student portal',
        'about.lead': 'Campus is a single platform for students, teachers and administration. Schedule, grades, profile and administration are all in one place.',
        'about.schedule': 'Schedule',
        'about.schedule_text': 'All classes by weekday: time, subject, room. Admin can add, edit and delete classes.',
        'about.grades': 'Grades',
        'about.grades_text': 'A student sees own grades and average. Teacher and admin can set grades.',
        'about.admin': 'Administration',
        'about.admin_text': 'Manage users, session history, schedule, grades and subjects. Admin only.',
        'about.why': 'Why this platform',
        'about.why_text': 'Campus simplifies the study process: students always know their schedule and progress, teachers quickly set grades, and administration controls users and security (login history and sessions). Everything in one place — no paper journals, no extra calls.',
        'about.footer': 'Project defended: coursework of Egor Maksimovich Tikhomirov, group 25-IST-2',

        'settings.title': 'Settings',
        'settings.theme': 'Theme',
        'settings.theme_light': 'Light',
        'settings.theme_dark': 'Dark',
        'settings.theme_auto': 'Auto',
        'settings.lang': 'Language',
        'settings.confirm_lang': 'Confirm language change?',
        'settings.confirm': 'Confirm',
        'settings.cancel': 'Cancel',

        'roles.student': 'Student',
        'roles.teacher': 'Teacher',
        'roles.admin': 'Administrator',

        'days.mon': 'Mon', 'days.tue': 'Tue', 'days.wed': 'Wed',
        'days.thu': 'Thu', 'days.fri': 'Fri', 'days.sat': 'Sat',
        'days.full_mon': 'Monday', 'days.full_tue': 'Tuesday', 'days.full_wed': 'Wednesday',
        'days.full_thu': 'Thursday', 'days.full_fri': 'Friday', 'days.full_sat': 'Saturday',

        'common.loading': 'Loading…',
        'common.no_data': 'No data'
    }
};

@Injectable({ providedIn: 'root' })
export class SettingsService {
    private themeSubject = new BehaviorSubject<ThemeMode>(
        (localStorage.getItem('theme') as ThemeMode) || 'auto'
    );
    private langSubject = new BehaviorSubject<Lang>(
        (localStorage.getItem('lang') as Lang) || 'ru'
    );

    theme$ = this.themeSubject.asObservable();
    lang$ = this.langSubject.asObservable();

    constructor() {
        this.applyTheme(this.themeSubject.value);
    }

    setTheme(mode: ThemeMode): void {
        localStorage.setItem('theme', mode);
        this.themeSubject.next(mode);
        this.applyTheme(mode);
    }

    setLang(lang: Lang): void {
        localStorage.setItem('lang', lang);
        this.langSubject.next(lang);
    }

    getTheme(): ThemeMode {
        return this.themeSubject.value;
    }

    getLang(): Lang {
        return this.langSubject.value;
    }

    translate(key: string): string {
        const lang = this.langSubject.value;
        return DICT[lang]?.[key] ?? key;
    }

    private applyTheme(mode: ThemeMode): void {
        const body = document.body;
        body.classList.remove('theme-light', 'theme-dark');

        if (mode === 'auto') {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            body.classList.add(prefersDark ? 'theme-dark' : 'theme-light');
        } else {
            body.classList.add(mode === 'dark' ? 'theme-dark' : 'theme-light');
        }
    }
}