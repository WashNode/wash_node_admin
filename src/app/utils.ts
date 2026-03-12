import * as Noty from "noty";

type NOTIFYTYPE =
    | "alert"
    | "success"
    | "warning"
    | "error"
    | "info"
    | "information";
export class Utils {
    static blockPage() {
        const ele = document.getElementById("pageLoader");
        ele?.classList.add("loader");
    }
    static unBlockPage() {
        const ele = document.getElementById("pageLoader");
        ele?.classList.add("loader-hidden");
    }

    static showNotification(text: string, type: NOTIFYTYPE): void {
        new Noty({
            text,
            theme: "relax",
            type,
            timeout: 10000,
            layout: "topRight",
        }).show();
    }
}
