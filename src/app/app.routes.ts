import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'auth',
        loadChildren:async ()=>{
            const m = await import("./auth/auth.routes");
            return m.AUTH_ROUTES;
        }
    }
];
