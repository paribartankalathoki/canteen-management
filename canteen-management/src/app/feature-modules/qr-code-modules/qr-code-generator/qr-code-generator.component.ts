import { Component, OnInit, ViewChild } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-qr-code-generator',
  templateUrl: './qr-code-generator.component.html',
  styleUrls: ['./qr-code-generator.component.scss'],
})
export class QrCodeGeneratorComponent implements OnInit {
  qrInfo: string = 'http://192.168.137.1:4200/#/menu'; // ng serve --host 192.168.0.108
  elementType: 'url' | 'canvas' | 'img' = 'img';

  @ViewChild('qrcode', { static: false }) qrcode!: QrCodeGeneratorComponent;

  constructor(private toastr: ToastrService) {}

  ngOnInit(): void {}

  downloadQRCode(qrcode: any) {
    let parentElement;
    if (this.elementType === 'canvas') {
      // fetches base 64 data from canvas
      parentElement = qrcode.qrcElement.nativeElement
        .querySelector('canvas')
        .toDataURL('image/png');
    } else if (this.elementType === 'img') {
      // fetches base 64 data from image
      parentElement = qrcode.qrcElement.nativeElement.querySelector('img').src;
      // use 'parentElement' for your firebase storage
    } else {
      this.toastr.error(
        "Set elementType to 'canvas', 'img' or 'url'.",
        'Error Occurs'
      );
    }

    if (parentElement) {
      // If you want to download the image, continue here
      // converts base 64 encoded image to blobData
      let blobData = this.convertBase64ToBlob(parentElement);
      // saves as image
      const blob = new Blob([blobData], { type: 'image/png' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Qrcode';
      link.click();
    }
  }

  // Only used if you plan to download the img
  private convertBase64ToBlob(Base64Image: string) {
    const parts = Base64Image.split(';base64,');
    const imageType = parts[0].split(':')[1];
    const decodedData = window.atob(parts[1]);
    const uInt8Array = new Uint8Array(decodedData.length);
    for (let i = 0; i < decodedData.length; ++i) {
      uInt8Array[i] = decodedData.charCodeAt(i);
    }
    return new Blob([uInt8Array], { type: imageType });
  }
}
