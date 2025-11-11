import { Component, Output,EventEmitter, Input, SimpleChanges } from '@angular/core';
import { NotesService, Note } from '../../services/notes';

@Component({
  selector: 'app-notes-list',
  standalone:true,
  imports: [],
  templateUrl: './notes-list.html',
  styleUrl: './notes-list.scss',
})
export class NotesList {
  
  @Input() refreshKey = 0;
  notes: Note[] = [];
  @Output() edit = new EventEmitter<Note>();

  constructor(private notesService: NotesService) {}

  ngOnInit() {
    this.loadNotes();
  }

  ngOnChanges(changes: SimpleChanges){
    if (changes ['refreshKey']){
      this.loadNotes();
    }
  }

  loadNotes() {
    this.notes = this.notesService.getNotes();
  }

  deleteNote(id: number) {
    const confirmed = confirm('Are you sure you want to delete this note?');
    if(confirmed){
    this.notesService.deleteNote(id);
    this.loadNotes();
    alert('Note deleted Successfully!');
    }
  }

  editNote(note: Note) {
    this.edit.emit(note);
  }
}
