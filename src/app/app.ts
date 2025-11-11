import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { NoteForm } from './components/note-form/note-form';
import { NotesList } from './components/notes-list/notes-list';
import {Note} from './services/notes';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, NoteForm, NotesList],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  noteToEdit: Note | null = null;
  refreshKey = 0;

  setEditNote(note: Note) {
    this.noteToEdit = note;
  }

  refreshNotes() {
    this.noteToEdit = null;
    this.refreshKey++;
  }
}
