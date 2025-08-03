import {
    Option,
    NAVBAR_LIGHT_VARIANTS,
    NAVBAR_DARK_VARIANTS,
    SIDEBAR_DARK_SKINS,
    SIDEBAR_LIGHT_SKINS
} from '@/base-layout/utils/themes';
import {Component, HostBinding, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Observable} from 'rxjs';

@Component({
    selector: 'app-control-sidebar',
    templateUrl: './control-sidebar.component.html',
    styleUrls: ['./control-sidebar.component.scss']
})
export class ControlSidebarComponent implements OnInit {
    @HostBinding('class') classes: string =
        'control-sidebar control-sidebar-dark';
    public navbarLightVariants: Array<Option> = NAVBAR_LIGHT_VARIANTS;
    public navbarDarkVariants: Array<Option> = NAVBAR_DARK_VARIANTS;
    public darkSidebarSkins: Array<Option> = SIDEBAR_DARK_SKINS;
    public lightSidebarSkins: Array<Option> = SIDEBAR_LIGHT_SKINS;
    public navbarVariant: string | undefined;
    public darkMode: boolean = false;
    public sidebarSkin: string | undefined;

    constructor() {}

    ngOnInit(): void {}

    public handleDarkModeChange(value: boolean) {
        // this.store.dispatch(new ToggleDarkMode());
    }

    public onNavbarVariantChange(value: string) {
        // this.store.dispatch(new SetNavbarVariant(value));
    }

    public onSidebarSkinChange(value: string) {
        // this.store.dispatch(new SetSidebarSkin(value));
    }
}
