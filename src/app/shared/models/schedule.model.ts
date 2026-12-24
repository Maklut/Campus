export class Schedule {
    constructor(
        public groupId: number,
        public subjectId: number,
        public dayOfWeek: string,
        public time: string,     // "09:00 - 13:00"
        public room: string,
        public id?: number
    ) {}
}