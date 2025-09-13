/// <reference types="@angular/localize" />

import { bootstrapApplication } from '@angular/platform-browser';
import {provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { TokenInterceptor } from './app/_interceptor/token.interceptor';
bootstrapApplication(AppComponent, {
    ...appConfig,
    providers: [
        provideHttpClient(withInterceptorsFromDi()), // ✅ active les interceptors depuis les providers DI
        {
            provide: HTTP_INTERCEPTORS,
            useClass: TokenInterceptor,
            multi: true
        },
        ...(appConfig.providers || [])
    ]
}).catch(err => console.error(err));
