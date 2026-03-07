import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VotiService, Voto } from '../../services/voti.service';

@Component({
  selector: 'app-docente',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './docente.component.html'
})
export class DocenteComponent implements OnInit {
  voti: Voto[] = [];
  student_name = '';
  subject = '';
  grade: number | null = null;
  feedback = '';

  constructor(private votiService: VotiService) {}

  ngOnInit(): void {
    this.loadVoti();
  }

  loadVoti(): void {
    this.votiService.getVoti().subscribe((data) => (this.voti = data));
  }

  salvaVoto(): void {
    if (!this.student_name || !this.subject || this.grade === null) {
      this.feedback = 'Compila tutti i campi prima di salvare.';
      return;
    }

    this.votiService
      .addVoto({ student_name: this.student_name, subject: this.subject, grade: this.grade })
      .subscribe(() => {
        this.feedback = 'Voto salvato con successo!';
        this.student_name = '';
        this.subject = '';
        this.grade = null;
        this.loadVoti();
      });
  }
}
