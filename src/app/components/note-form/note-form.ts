import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {Note, NotesService } from '../../services/notes';

@Component({
  selector: 'app-note-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './note-form.html',
  styleUrl: './note-form.scss',
})

export class NoteForm {
  @Input() editNote: Note | null = null;
  @Output() noteAdded = new EventEmitter<void>();

  title = '';
  content = '';
  
  constructor(private notesService: NotesService ) {}

  ngOnChanges(){
    if(this.editNote){
      this.title = this.editNote.title;
      this.content = this.editNote.content;
    }
    else{
      this.title ='';
      this.content ='';
    }
  }

  saveNote() {
    if (this.title.trim() && this.content.trim()) {
      if (this.editNote) {
        const updated: Note = { id: this.editNote.id, title: this.title, content: this.content };
        this.notesService.updateNote(updated);
      } else {
        const newNote: Note = {
          id: Date.now(),
          title: this.title,
          content: this.content       
      };
      this.notesService.addNote(newNote);
    }
    this.title = '';
    this.content = '';
    this.editNote = null;
    this.noteAdded.emit();
    }
  }
}
