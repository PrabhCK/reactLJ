import { HttpClient, HttpEventType } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild, Input, AfterViewInit, OnChanges, SimpleChanges } from '@angular/core';
import { ToasterService } from '@app/core/services/toaster.service';
import { PropertyService } from '@modules/property/services';

@Component({
  selector: 'app-unit-profile-documents',
  templateUrl: './unit-profile-documents.component.html',
  styleUrls: ['./unit-profile-documents.component.scss']
})
export class UnitProfileDocumentsComponent implements AfterViewInit,OnChanges {
  @Input() tenency: any;

  documentsList: any[] = [];
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  documentType = '';

  constructor(public pService: PropertyService, private toast: ToasterService, private http: HttpClient) { }
  ngAfterViewInit(): void {
    // if(!this.tenency.tenancyId) return;
    // this.getallDocuments();

  }

   ngOnChanges(changes: SimpleChanges): void {
    if (changes['tenency'] && changes['tenency'].currentValue) {
      this.getallDocuments();
    }
   }

  triggerFileInput() {
    this.fileInput.nativeElement.click();
  }

  uploadDocument(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      const formData = new FormData();
      formData.append('file', file);
      formData.append('tenancyId', this.tenency.tenancyId); // You can replace this dynamically
      formData.append('documentType', this.documentType); // You can replace this dynamically

      this.pService.uploadDocument(formData).subscribe({
        next: (res: any) => {
          this.toast.showSuccess(res.message, 'Success');
          this.documentType = '';
          this.getallDocuments();
        },
        error: (err: any) => {
          this.toast.showError('Internal Server Error', 'Error');
        }
      })
    }
  }

  getallDocuments() {
    if(!this.tenency.tenancyId) return;
    this.pService.getAllDocuments(this.tenency.tenancyId).subscribe({
      next: (res: any) => {
        this.documentsList = res;
      },
      error: (err) => {
        this.toast.showError('Internal Server Error', 'Error');
      }
    })
  }

  viewDocument(doc: any) {
    this.pService.downloadDocument(doc.id).subscribe({
      next: (res: any) => {
        //save blob as image

      },
      error: (err: any) => {
        this.toast.showError('Internal Server Error', 'Error');
      }
    })
  }

  downloadFile(id: number) {
    this.pService.downloadDocument(id).subscribe({
      next: (response) => {
        const contentDisposition = response.headers.get('Content-Disposition');
        const contentType = response.headers.get('Content-Type');

        let filename = 'downloaded-file';

        if (contentDisposition && contentDisposition.indexOf('filename=') !== -1) {
          filename = contentDisposition.split('filename=')[1].replace(/"/g, '').trim();
        }

        const blob = new Blob(
          [response.body!],
          { type: contentType || 'application/octet-stream' } // ✅ FIX
        );
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = filename;
        link.click();

        window.URL.revokeObjectURL(link.href);
      },
      error: (err) => {
        this.toast.showError('Download Failed', 'Error');
      }
    });
  }


  deleteDocument(doc: any) {
    this.pService.deleteDocument(doc.id).subscribe({
      next: (res: any) => {
        this.toast.showSuccess('Document deleted successfully!!', 'Error');
        this.getallDocuments();
      },
      error: (err: any) => {
        this.toast.showError('Internal Server Error', 'Error');
      }
    })
  }
}
