export class Session {
    constructor(
        public userId: number,
        public email: string,
        public fio: string,
        public loginAt: string,
        public userAgent: string,
        public id?: number
    ) {}
}