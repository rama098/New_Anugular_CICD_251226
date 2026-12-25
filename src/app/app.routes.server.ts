import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    // Login page: pre-render at build time
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    // Authenticated pages: render in the browser
    path: '**',
    renderMode: RenderMode.Client,
  },
];
