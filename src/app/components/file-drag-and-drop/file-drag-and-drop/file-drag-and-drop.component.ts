import {
    Component,
    OnInit,
    Input,
    Output,
    EventEmitter,
    ViewChild,
    ElementRef,
} from "@angular/core";
import { faUpload } from "@fortawesome/free-solid-svg-icons";
import { NgxFileDropEntry } from "ngx-file-drop";

@Component({
    selector: "app-file-drag-and-drop",
    templateUrl: "./file-drag-and-drop.component.html",
    styleUrls: ["./file-drag-and-drop.component.scss"],
})
export class FileDragAndDropComponent implements OnInit {
    @ViewChild("chooseUploadFile") fileInput!: ElementRef;

    @Input() labelName!: string;
    @Input() isImageChanged = false;
    @Input() submitted = false;
    @Input() allowedMimeTypes = "";
    @Input() selectType = "multiple";
    public selectedFiles = [];
    public isFileUploading = false;
    public fontIcons = { faUpload };
    public allowedApplicationTypes = "";

    @Output() updateSelectedFiles = new EventEmitter();

    ngOnInit(): void {
        this.allowedMimeTypes = this.allowedMimeTypes || ".png, .jpg, .jpeg";
    }

    public onSelectImage(event: Event): void {
        const element = event.currentTarget as HTMLInputElement;
        const fileList: FileList | null = element.files;
        this.updateSelectedFiles.emit(fileList);
    }

    public onFileDropped(files: NgxFileDropEntry[]): void {
        this.updateSelectedFiles.emit(files);
    }

    public replaceDot(allowedType: string) {
        return allowedType.toLocaleUpperCase().replace(/\./g, "");
    }

    public chooseFile() {
        this.fileInput.nativeElement.click();
    }
}
