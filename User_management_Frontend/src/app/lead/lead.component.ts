import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
@Component({
  selector: 'app-lead',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],

  templateUrl: './lead.component.html',
  styleUrl: './lead.component.scss'
})
export class LeadComponent implements OnInit {

  leads: any[] = [];
  lead = {
    name: '',
    email: '',
    phone: '',
    status_id: 1
  }
  status: any[] = [];
  isEditMode = false;

  constructor(private http: HttpClient) { }
  ngOnInit(): void {
    this.fetchLeads();
    this.fetchStatus();
  }

  fetchLeads() {
    this.http.get('http://localhost:3000/get_leads').subscribe({
      next: (res: any) => {
        this.leads = res;
      },
      error: (err) => {
        console.error('Error fetching leads:', err);
      }
    });
  }

  fetchStatus() {
    this.http.get('http://localhost:3000/get_status').subscribe({
      next: (res: any) => {
        this.status = res;
      },
      error: (err) => {
        console.error('Error fetching status:', err);
      }
    });
  }

  editLead(lead: any) {
    this.lead = { ...lead };
    this.isEditMode = true;
  }

  saveLead() {
    this.http.post('http://localhost:3000/save_lead', this.lead).subscribe({
      next: (res: any) => {
        this.resetForm();
        this.fetchLeads();
      },
      error: (err) => {
        console.error('Error saving lead:', err);
      }
    });
  }

  deleteLead(id: number) {
    if (confirm('Are you sure you want to delete this lead?')) {
      this.http.delete(`http://localhost:3000/delete_lead/${id}`).subscribe({
        next: (res: any) => {
          this.fetchLeads();
        },
        error: (err) => {
          console.error('Error deleting lead:', err);
        }
      });
    }
  }

  resetForm() {
    this.lead = { name: '', email: '', phone: '', status_id: 1 };
    this.isEditMode = false;
  }
}


