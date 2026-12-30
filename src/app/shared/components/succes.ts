import { Component, input } from '@angular/core';

/** Message de succès avec une coche qui se dessine à l'affichage. */
@Component({
  selector: 'app-succes',
  host: { class: 'flex flex-col items-center gap-4 py-8 text-center', role: 'status' },
  template: `
    <svg
      class="size-24 text-green-600 dark:text-green-400"
      viewBox="0 0 52 52"
      fill="none"
      stroke="currentColor"
      stroke-width="3"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle class="trace" cx="26" cy="26" r="24" pathLength="1" />
      <path class="trace coche" d="M15 27l8 8 15-17" pathLength="1" />
    </svg>
    <p class="text-xl font-semibold">{{ message() }}</p>
  `,
  styles: `
    .trace {
      stroke-dasharray: 1;
      animation: tracer 0.6s ease-out backwards;
    }
    .coche {
      animation-duration: 0.35s;
      animation-delay: 0.5s;
    }
    @keyframes tracer {
      from {
        stroke-dashoffset: 1;
        opacity: 0;
      }
      1% {
        opacity: 1;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .trace {
        animation: none;
      }
    }
  `,
})
export class Succes {
  readonly message = input.required<string>();
}
