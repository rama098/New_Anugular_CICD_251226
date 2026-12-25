import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [],
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.css'
})
export class FileUploadComponent {

  selectedFile!: File;

  listFiles: any;

  constructor(private http: HttpClient) { }

  onFileChange(event: any) {
    const file = event.target.files[0];

    if (file) {
      this.selectedFile = file;
      console.log("Selected File:", file);
    }
  }

  ViewTable() {
    debugger
    this.http.get('https://localhost:7103/View').subscribe((res: any) => {
      this.listFiles = res;
    })
  }

  ViewFile(fileN:any) {

    const fileName = fileN;

    this.http.get(
      `https://localhost:7103/download/${encodeURIComponent(fileName)}`,
      { responseType: 'blob' }
    ).subscribe({
      next: (blob: Blob) => {

        const downloadURL = window.URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = downloadURL;
        link.download = fileName;
        link.click();

        window.URL.revokeObjectURL(downloadURL);
      },
      error: (err) => {
        console.error('Download failed', err);
      }
    });

  }

  uploadFile() {
    if (!this.selectedFile) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    this.http.post('https://localhost:7103/upload', formData)
      .subscribe({
        next: (res) => {
          console.log("Upload Success", res);
          alert("File uploaded successfully!");
        },
        error: (err) => {
          console.error("Upload Error", err);
          alert("Upload failed!");
        }
      });
  }
}
