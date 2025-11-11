import { Injectable } from '@angular/core';

export interface Note{
  id: number;
  title: string;
  content: string; 
}

@Injectable({
  providedIn: 'root',
})
export class NotesService {
  private storageKey = 'notes';

  getNotes(): Note[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  saveNotes(notes: Note[]):void{
    localStorage.setItem(this.storageKey, JSON.stringify(notes));
  }

  addNote(note: Note): void{
    const notes = this.getNotes();
    notes.push(note);
    this.saveNotes(notes);
  }

  deleteNote(id: number): void{
    const notes = this.getNotes().filter(n => n.id !== id);
    this.saveNotes(notes);
  }
  
  updateNote(updateNote: Note): void {
    const notes = this.getNotes().map(n => n.id === updateNote.id ? updateNote : n);
    this.saveNotes(notes);
  }
}
