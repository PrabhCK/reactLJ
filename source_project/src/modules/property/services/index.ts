import { PropertyService } from './property.service';
import {CustomerService} from './customer.service'
import { SecureStorageService } from '@app/core/services/secure-storage.service';
export const services = [PropertyService,CustomerService,SecureStorageService];

export * from './property.service';
export * from './customer.service';
export * from '@app/core/services/secure-storage.service';