import { Component } from '@angular/core';
import { Color } from '../enums/Color';
import { Collection } from './Collection';
import { IServe } from '../interfaces/IService';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import { IDirection } from '../interfaces/IDirection';
import { ITravelBlog } from '../interfaces/ITravelBlog';
import { MessageService } from './services/message.service';
import { LocalStorageService } from './services/local-storage.service';
import { IMessage } from '../interfaces/message.interface';
import { MessageType } from '../enums/message.enum';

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

public message: IMessage[] = []


increment():void {
  console.log("1");
} 


constructor(public messagesService: MessageService, 
  public localStorageService: LocalStorageService) {
  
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

  this.message = [...this.messagesService.messageArray];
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
  //localStorage.setItem('lastVisitDate', now )
  this.localStorageService.setItem('lastVisitDate', now )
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
directions: IDirection[] = [
  {
    id: 1,
    name: 'Озеро возле гор',
    description: 'романтическое приключение',
    rating: 4.9,
    price: 480,
    image: '/images/lake-near-the-mountains.jpg'
  },
  {
    id: 2,
    name: 'Ночь в горах',
    description: 'в компании друзей',
    rating: 4.5,
    price: 500,
    image: '/images/night-in-the-mountains.jpg'
  },
  {
    id: 3,
    name: 'Растяжка в горах',
    description: 'для тех, кто забоится о себе',
    rating: 5.0,
    price: 230,
    image: '/images/stretching-in-the-mountains.jpg'
  }
]

blogs: ITravelBlog[] = [
  {
    id: 1,
    title: 'Красивая Италия, какая она в реальности?',
    description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    date: '01/04/2023',
    buttonText: 'читать статью',
    image: '/images/photos/city-scenery.jpg'
  },
  {
    id: 2,
    title: 'Долой сомнения! Весь мир открыт для вас!',
    description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих...',
    date: '01/04/2023',
    buttonText: 'читать статью',
    image: '/images/photos/airplane-photo.jpg'
  },
  {
    id: 3,
    title: 'Как подготовиться к путешествию в одиночку? ',
    description: 'Для современного мира базовый вектор развития предполагает.',
    date: '01/04/2023',
    buttonText: 'читать статью',
    image: '/images/photos/street-photo.jpg'
  },
  {
    id: 4,
    title: 'Индия ... летим?',
    description: 'Для современного мира базовый.', 
    date: '01/04/2023',
    buttonText: 'читать статью',
    image: '/images/photos/India-photo.jpg'
  }
]

  showInfo(): void {
    this.messagesService.addMessage('Программа тура обвновлена', MessageType.INFO);
    this.message = [...this.messagesService.messageArray];
  }

  showSuccess(): void {
    this.messagesService.addMessage('Стоимость отправлена на почту', MessageType.SUCCESS);
    this.message = [...this.messagesService.messageArray];
  }

  showWarning(): void {
    this.messagesService.addMessage('Внимание! Проверьте направления', MessageType.WARN);
    this.message = [...this.messagesService.messageArray];
  }

  showError(): void {
    this.messagesService.addMessage('Ошибка при отправке материалов', MessageType.ERROR);
    this.message = [...this.messagesService.messageArray];
  }

  onClose(id: number): void {
    this.messagesService.closeMesage(id);
    this.message = [...this.messagesService.messageArray];
  }
 }