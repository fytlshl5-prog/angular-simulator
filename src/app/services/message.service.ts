import { Injectable } from '@angular/core';
import { IMessage } from '../../interfaces/message.interface';
import { MessageType } from '../../enums/message.enum';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  getMessages(): any {
    throw new Error('Method not implemented.');
  }
  private messages: IMessage[] = [];
  private id: number = 1;

  public get messageArray(): readonly IMessage[] {
    return this.messages
  }
  

  public addMessage(text: string, type: MessageType): void {
      const messsage: IMessage = {
        text: text,
        type: type,
        id: this. id++
      };

      this.messages.unshift(messsage);

      setTimeout(() => {
        this.closeMesage(messsage.id)
      },5000)
    }
 

    public closeMesage(id: number): void {
    this.messages = this.messages.filter(message => id !== message.id)
    }
 }