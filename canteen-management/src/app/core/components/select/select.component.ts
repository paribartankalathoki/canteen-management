import {
    Component,
    EventEmitter,
    HostBinding,
    Input,
    OnChanges,
    OnInit,
    Output,
    SimpleChanges
} from '@angular/core';
import {v4 as uuidv4} from 'uuid';

@Component({
    selector: 'app-select',
    templateUrl: './select.component.html',
    styleUrls: ['./select.component.scss']
})
export class SelectComponent implements OnInit {
    @HostBinding('class') classes: string = 'form-group';
    public ID: string | undefined;
    @Input() type: string | undefined;
    @Input() disabled: boolean = false;
    @Input() options: Array<Option> = new Array<Option>();
    @Input() value: string | undefined;
    @Output() valueChange = new EventEmitter<string>();

    constructor() {}

    ngOnInit(): void {
        this.ID = uuidv4();
    }

    onValueChange(event:any) {
        this.valueChange.emit(event.value);
    }

    public isNoneSelected(): boolean {
        if (!this.value) {
            return true;
        }
        return this.options.some(
            (option: Option) => option.value === this.value
        );
    }
}

export interface Option {
    label: string;
    value: string | number;
}
