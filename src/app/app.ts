import { Component, OnInit } from '@angular/core';
import { FormulaireContactComponent } from './formulaire-contact/formulaire-contact';
import { ListeContactsComponent } from './liste-contacts/liste-contacts';
import { Contact } from './contact.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormulaireContactComponent, ListeContactsComponent],
  template: `
    <header>
      <h1>📋 Gestionnaire de Contacts</h1>
      <span>{{ messageStatut }}</span>
    </header>
    <app-formulaire-contact
      (contactSauvegarde)="ajouterContact($event)">
    </app-formulaire-contact>
    <app-liste-contacts
      [contacts]="mesContacts"
      (contactSupprime)="supprimerContact($event)">
    </app-liste-contacts>
  `
})
export class App implements OnInit {
  mesContacts: Contact[] = [];

  get nombreContacts(): number {
    return this.mesContacts.length;
  }

  get messageStatut(): string {
    if (this.mesContacts.length === 0) return 'Carnet vide';
    if (this.mesContacts.length === 1) return '1 contact';
    return `${this.mesContacts.length} contacts`;
  }

  ngOnInit(): void {
    this.mesContacts = [
      { nom: 'Ali Benali', email: 'ali@example.com', telephone: '0600000001' },
      { nom: 'Sara Alami', email: 'sara@example.com', telephone: '0600000002' },
    ];
  }

  ajouterContact(contact: Contact): void {
    this.mesContacts = [...this.mesContacts, contact];
  }

  supprimerContact(index: number): void {
    this.mesContacts = this.mesContacts.filter((_, i) => i !== index);
    console.log(`Contact ${index} supprimé. Reste : ${this.mesContacts.length}`);
  }
}