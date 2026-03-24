import { AuthService } from '@modules/auth/services';
import { NavigationService } from './navigation.service';
import { SideNavService } from './side-nav.service';

export const services = [NavigationService, SideNavService,AuthService];

export * from './navigation.service';
export * from './side-nav.service';
