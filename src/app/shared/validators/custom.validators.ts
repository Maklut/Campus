import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function noSpacesValidator(): ValidatorFn {
    return (c: AbstractControl): ValidationErrors | null => {
        const v = c.value;
        if (typeof v !== 'string' || !v) return null;
        return /\s/.test(v) ? { noSpaces: true } : null;
    };
}

export function fioValidator(): ValidatorFn {
    return (c: AbstractControl): ValidationErrors | null => {
        const v = c.value;
        if (!v) return null;

        // 2–3 слова через одиночный пробел, каждое — только буквы 2–30 символов
        if (!/^[А-Яа-яЁёA-Za-z]{2,30}( [А-Яа-яЁёA-Za-z]{2,30}){0,2}$/.test(v)) {
            return { fioFormat: true };
        }

        if (/(.)\1/.test(v)) {
            return { noDoubleChars: true };
        }

        return null;
    };
}

export function passwordValidator(): ValidatorFn {
    const pattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()_+\-=]{8,}$/;
    return (c: AbstractControl): ValidationErrors | null => {
        const v = c.value;
        if (!v) return null;
        return pattern.test(v) ? null : { passwordPattern: true };
    };
}

/**
 * Запрещает дату в будущем.
 * Парсит строку "YYYY-MM-DD" вручную (без UTC-сдвига),
 * сравнивает с сегодняшней датой (только день, без времени).
 */
export function notFutureDateValidator(): ValidatorFn {
    return (c: AbstractControl): ValidationErrors | null => {
        const v = c.value;
        if (!v) return null;

        const parts = String(v).split('-').map(Number);
        if (parts.length !== 3 || parts.some(isNaN)) return { dateInvalid: true };

        const selected = new Date(parts[0], parts[1] - 1, parts[2]);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        selected.setHours(0, 0, 0, 0);

        return selected > today ? { futureDate: true } : null;
    };
}