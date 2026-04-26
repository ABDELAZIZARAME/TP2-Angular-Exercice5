import { Component, Input, Output, EventEmitter, OnInit, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-liste-contacts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './liste-contacts.html',
})
export class ListeContactsComponent implements OnInit, OnChanges, OnDestroy {
  @Input() contacts: Contact[] = [];
  @Output() contactSupprime = new EventEmitter<number>();

  dateChargement: string = '';
  nombreAjouts: number = 0;
  recherche: string = '';

  get contactsFiltres(): Contact[] {
    if (!this.recherche.trim()) return this.contacts;
    const terme = this.recherche.toLowerCase();
    return this.contacts.filter(c =>
      c.nom.toLowerCase().includes(terme) ||
      c.email.toLowerCase().includes(terme)
    );
  }

  constructor() {
    console.log('[1] constructor() appelé');
  }

  ngOnInit(): void {
    console.log('[2] ngOnInit() appelé');
    this.dateChargement = new Date().toLocaleTimeString('fr-FR');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['contacts']) {
      const premier = changes['contacts'].firstChange;
      if (!premier) this.nombreAjouts++;
    }
  }

  ngOnDestroy(): void {
    console.log('[3] ngOnDestroy() appelé — nettoyage');
  }

  supprimer(index: number): void {
    if (confirm('Confirmer la suppression ?')) {
      this.contactSupprime.emit(index);
    }
  }
}