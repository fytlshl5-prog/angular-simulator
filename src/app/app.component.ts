import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { MessageService } from './services/message.service';
import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { CommonModule } from '@angular/common';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent , NgTemplateOutlet, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',   
})
export class AppComponent {
  
public isLoading: boolean = true;

  constructor(public messageService: MessageService) {}
  public onClose(id: number): void {
    this.messageService.deleteMessage(id);
  }
  
ngOnInit(): void {

  setTimeout(()=> {
    this.isLoading = false
  }, 2000)
}

 }