import { Component } from '@angular/core';
import { Color } from '../enums/Color';
import { Collection } from './Collection';
import { IServe } from '../interfaces/IService';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',   
})
export class AppComponent {
  companyName: string = "Р У М Т И Б Е Т"

public location: string = '';
public date: string ='';
public participants: string = '';


public currentDate: Date = new Date();


public count: number = 0;

public isElementVisible: boolean = false;


public inputValue: string = '';

public isLoading: boolean = true;

private isDisabled: boolean = false 


increment():void {
  console.log("1");
} 


constructor() {
  this.saveLastVisitDate();
  this.incremenVisitCount();

  const  locations = new Collection<string>(["Горный Алтай","Хибины","Ергаки"]);
  console.log('все локации -->', locations.getAll());
  console.log('вторая локация', locations.getItem(1));
  locations.replaceItem(0, 'Северный Кавказ');
  locations.removeItem(2);
  console.log('После замены -->', locations.getAll());
  locations.clear();

  const tours = new Collection<{ id: number; price: number}> ([
    {id: 1, price: 2280},
    {id: 2, price: 3350}
  ])

  console.log('все наши туры -->', tours.getAll());
  tours.replaceItem(0, {id: 1, price: 99900});
  console.log('Обновленный тур! -->', tours.getAll())

}


ngOnInit(): void {
  setInterval(() => {
    this.currentDate = new Date();
  }, 1000);

  setTimeout(()=> {
    this.isLoading = false
  }, 2000)
}


public incrementCount(): void {
  this.count++;
}

public decrementCount(): void {
  if (this.count > 0) this.count--;
}

public toggleElementVisibility(): void {
  this.isElementVisible = !this.isElementVisible;
}

public isPrimaryColor(color: Color):boolean {
  if (color === Color.Red || color === Color.Blue || color === Color.Green) {
    return true
  }
  return false
}

saveLastVisitDate(): void {
  const now = new Date().toLocaleString();
  localStorage.setItem('lastVisitDate', now )
}
incremenVisitCount():void {
  const savedCount = localStorage.getItem('visitCount');
  const currentCount = savedCount ? Number(savedCount) + 1 : 1 ;
  localStorage.setItem('visitCount', currentCount.toString())
}

services: IServe[] = [
    {
    id: 1,
    icon:'/images/people_img.png',
    title: 'Опытный гид',
    description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
},
  {
    id: 2,
    icon:'/images/shield.png',
    title: 'Безопасный поход',
    description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
},
  {
    id: 3,
    icon: '/images/price.png',
    title: 'Лояльные цены',
    description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
}
]
}