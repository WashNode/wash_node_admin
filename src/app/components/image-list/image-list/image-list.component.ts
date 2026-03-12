import {
    Component,
    ElementRef,
    EventEmitter,
    Input,
    OnInit,
    Output,
    ViewChild,
} from "@angular/core";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";

@Component({
    selector: "app-image-list",
    templateUrl: "./image-list.component.html",
    styleUrls: ["./image-list.component.scss"],
})
export class ImageListComponent implements OnInit {
    @ViewChild("chooseUploadFile") fileInput!: ElementRef;

    @Input() set images(images: Array<string | ArrayBuffer | null>) {
        this.listOfImages = images;
    }
    @Input() allowedMimeTypes = "";
    @Output() updateSelectedFiles = new EventEmitter();
    @Output() deleteSelectedImage = new EventEmitter();

    public listOfImages!: Array<string | ArrayBuffer | null>;
    public fontIcons = { faTrash, faPlus };

    ngOnInit(): void {
        this.allowedMimeTypes = this.allowedMimeTypes || ".png, .jpg, .jpeg";
    }

    public deleteImage(event: Event, image: string | ArrayBuffer | null): void {
        event.stopPropagation();
        console.log("Image ", image);
        this.deleteSelectedImage.emit(image);
    }

    public addMoreImage(event: Event): void {
        event.stopPropagation();
        this.fileInput.nativeElement.click();
    }

    public onSelectImage(event: Event): void {
        event.stopPropagation();
        const element = event.currentTarget as HTMLInputElement;
        const fileList: FileList | null = element.files;
        this.updateSelectedFiles.emit(fileList);
    }
}
