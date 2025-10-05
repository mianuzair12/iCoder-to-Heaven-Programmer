import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { HomeComponent } from './home/home.component';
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

const routes: Routes = [
  {path:'about',component:AboutComponent},
  {path:'contact',component:ContactComponent},
  {path:'frontenddevelop',component:FrontenddevelopComponent},
  {path:'backenddevelop',component:BackenddevelopComponent},
  {path:'python',component:PythonComponent},
  {path:'c++',component:ClanguageComponent},
  {path:'robotics',component:RoboticsComponent},
  {path:'ai',component:ArtificialintelligenceComponent},
  {path:'speechrecogination',component:SpeechrecoginationComponent},
  {path:'webdevelop',component:WebdevelopComponent},
  {path:'cyberSecurity',component:CybersecurityComponent},
  {path:'signup',component:SignupComponent},
  {path:'login',component:LoginComponent},
  {path:'home',component:HomeComponent},
  {path:'',component:HomeComponent},



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
