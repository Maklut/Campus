export class User {
    constructor(
        public fio: string,
        public group: string,
        public email: string,
        public password: string,
        public role: 'student' | 'teacher' | 'admin',
        public createdAt: string = new Date().toISOString(),
        public id?: number
    ) {}
}