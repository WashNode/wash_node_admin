import { Component, ViewChild, OnInit } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute, Router } from "@angular/router";
import {
    faArrowUp,
    faArrowDown,
    faEdit,
    faTrash,
} from "@fortawesome/free-solid-svg-icons";
import {
    API,
    APIDefinition,
    Columns,
    Config,
    DefaultConfig,
} from "ngx-easy-table";
import { Service } from "src/app/models/service-category";

@Component({
    selector: "app-services",
    templateUrl: "./services.component.html",
    styleUrls: ["./services.component.scss"],
})
export class ServicesComponent implements OnInit {
    @ViewChild("table")
    table!: APIDefinition;
    public columns!: Columns[];
    public configuration!: Config;
    public toggledRows = new Set<number>();
    public data: Array<Service> = [];
    public fontIcons = {
        faArrowDown,
        faArrowUp,
        faEdit,
        faTrash,
    };

    constructor(
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private titleService: Title
    ) {
        this.activatedRoute.data.subscribe((res) => {
            this.data = res["data"].data;
        });
    }

    ngOnInit(): void {
        this.titleService.setTitle("Services");
        this.configuration = { ...DefaultConfig };
        this.configuration.searchEnabled = true;
        this.configuration.resizeColumn = true;
        this.configuration.fixedColumnWidth = false;
        this.configuration.detailsTemplate = true;
        this.configuration.showDetailsArrow = false;
        this.columns = [
            { key: "serviceName", title: "Service Name" },
            { key: "createdAt", title: "Created At" },
            { key: "actions", title: "", searchEnabled: false },
        ];
        this.setClass("table table-striped table-sm");
    }

    private setClass(name: string): void {
        this.table?.apiEvent({
            type: API.setTableClass,
            value: name,
        });
    }

    public expandRow(event: Event, index: number) {
        event.stopPropagation();
        this.table?.apiEvent({
            type: API.toggleRowIndex,
            value: index,
        });
        if (this.toggledRows.has(index)) {
            this.toggledRows.delete(index);
        } else {
            this.toggledRows.add(index);
        }
    }

    public editService(event: Event, serviceId: string): void {
        event.stopPropagation();
        this.router.navigateByUrl(`/services/edit/${serviceId}`);
    }
}
