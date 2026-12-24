import { Component } from '@angular/core';
import { SettingsService, ThemeMode, Lang } from '../../services/settings.service';

@Component({
    selector: 'vkr-settings',
    standalone: false,
    templateUrl: './settings.component.html'
})
export class SettingsComponent {
    isOpen = false;
    pendingLang: Lang | null = null;

    constructor(private settings: SettingsService) {}

    toggle(): void {
        this.isOpen = !this.isOpen;
    }

    get theme(): ThemeMode {
        return this.settings.getTheme();
    }

    get lang(): Lang {
        return this.settings.getLang();
    }

    setTheme(mode: ThemeMode): void {
        this.settings.setTheme(mode);
    }

    chooseLang(lang: Lang): void {
        if (lang === this.settings.getLang()) return;
        this.pendingLang = lang;
    }

    confirmLang(): void {
        if (!this.pendingLang) return;
        const next = this.pendingLang;
        this.pendingLang = null;
        this.settings.setLang(next);
        // Применяем язык сразу: пайп `t` пересчитается (pure: false).
        // Если нужно гарантированно перерисовать всё — перезагрузим страницу:
        window.location.reload();
    }

    cancelLang(): void {
        this.pendingLang = null;
    }
}