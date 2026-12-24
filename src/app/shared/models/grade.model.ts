export class Grade {
    constructor(
        public studentId: number,
        public subjectId: number,
        public value: number,
        public date: string,
        public id?: number
    ) {}
}