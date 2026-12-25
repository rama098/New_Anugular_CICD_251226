import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
<<<<<<< HEAD
    // login page: safe to pre-render
    path: '',
    renderMode: RenderMode.Prerender
  },
  {
    // everything behind the login reads the token from localStorage and calls the API,
    // so it is rendered in the browser instead of at build time
    path: '**',
    renderMode: RenderMode.Client
=======
    path: '**',
    renderMode: RenderMode.Prerender
>>>>>>> a8b8030b8875ac72b7def8dca342e855e932c276
  }
];
