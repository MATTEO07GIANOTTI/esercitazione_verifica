import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VotiService, Voto } from '../../services/voti.service';

@Component({
  selector: 'app-studente',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './studente.component.html'
})
export class StudenteComponent implements OnInit {
  voti: Voto[] = [];

  constructor(private votiService: VotiService) {}

  ngOnInit(): void {
    this.votiService.getVoti().subscribe((data) => (this.voti = data));
  }
}
