import { Component, Input, OnDestroy, OnInit } from '@angular/core';

interface Particle {
    id: number;
    x: number;
    emoji: string;
    delay: number;
    duration: number;
    size: number;
}

@Component({
    selector: 'app-birthday-celebration',
    templateUrl: './birthday-celebration.component.html',
    styleUrls: ['./birthday-celebration.component.scss'],
    standalone: false
})
export class BirthdayCelebrationComponent implements OnInit, OnDestroy {
    visible = true;
    particles: Particle[] = [];

    private readonly EMOJIS = ['🎉', '🎁', '🎈', '🎊', '✨', '🥳'];
    private readonly COUNT = 35;
    private hideTimer?: ReturnType<typeof setTimeout>;

    @Input() firstName: string = '';

    ngOnInit(): void {
        this.particles = Array.from({ length: this.COUNT }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            emoji: this.EMOJIS[Math.floor(Math.random() * this.EMOJIS.length)],
            delay: Math.random() * 1200,
            duration: 2000 + Math.random() * 1500,
            size: 20 + Math.random() * 28,
        }));

        this.hideTimer = setTimeout(() => (this.visible = false), 3500);
    }

    ngOnDestroy(): void {
        clearTimeout(this.hideTimer);
    }
}