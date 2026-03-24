import { TestBed } from '@angular/core/testing';

import { PropertyService } from './property.service';

describe('PropertyService', () => {
    let service: PropertyService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [PropertyService],
        });
        service = TestBed.inject(PropertyService);
    });

    describe('getParakh$', () => {
        it('should return Observable<Property>', () => {
            service.getParakh$().subscribe(response => {
                expect(response).toEqual({});
            });
        });
    });
});
