import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { NotFound } from './pages/not-found/not-found';
import { PlantList } from './plants/plant-list/plant-list';
import { PlantForm } from './plants/plant-form/plant-form';


export const routes: Routes = [

    {path:'', component: Home},
    {path:'about', component:About},
    {path:'contact', component:Contact},
    {path:'plantlist', component: PlantList},
    {path:'plantform', component:PlantForm},
    {path:'**', component: NotFound}

];
