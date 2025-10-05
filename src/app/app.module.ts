import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { CrousalComponent } from './crousal/crousal.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CardComponent } from './card/card.component';
import { FooterComponent } from './footer/footer.component';
import { FormsModule } from "@angular/forms";
import { FrontenddevelopComponent } from './frontenddevelop/frontenddevelop.component';
import { BackenddevelopComponent } from './backenddevelop/backenddevelop.component';
import { PythonComponent } from './python/python.component';
import { ClanguageComponent } from './clanguage/clanguage.component';
import { RoboticsComponent } from './robotics/robotics.component';
import { ArtificialintelligenceComponent } from './artificialintelligence/artificialintelligence.component';
import { SpeechrecoginationComponent } from './speechrecogination/speechrecogination.component';
import { WebdevelopComponent } from './webdevelop/webdevelop.component';
import { CybersecurityComponent } from './cybersecurity/cybersecurity.component';
import { SignupComponent } from './signup/signup.component';
import { LoginComponent } from './login/login.component';
import { ReactiveFormsModule } from "@angular/forms";
import { HttpClientModule } from '@angular/common/http';
@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    CrousalComponent,
    HomeComponent,
    AboutComponent,
    ContactComponent,
    CardComponent,
    FooterComponent,
    FrontenddevelopComponent,
    BackenddevelopComponent,
    PythonComponent,
    ClanguageComponent,
    RoboticsComponent,
    ArtificialintelligenceComponent,
    SpeechrecoginationComponent,
    WebdevelopComponent,
    CybersecurityComponent,
    SignupComponent,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,  // ✅ Add this line
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
