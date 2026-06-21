import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class BirthdayService {
    private seenToday = false;

    hasSeenToday(): boolean {
        return this.seenToday;
    }

    markSeenToday(): void {
        this.seenToday = true;
    }

    reset(): void {
        this.seenToday = false;
    }
}