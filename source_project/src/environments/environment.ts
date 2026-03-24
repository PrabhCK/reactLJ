// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
    production: false,
    employeeBaseUrl: 'http://ec2-65-1-108-24.ap-south-1.compute.amazonaws.com:8084/awesomeminds/ocp/v1',
    residentialBaseUrl: 'http://ec2-65-1-108-24.ap-south-1.compute.amazonaws.com:8083/awesomeminds/ocp/v1',
    propertiesBaseUrl: 'http://ec2-13-235-254-230.ap-south-1.compute.amazonaws.com:8080/awesomeminds/ocp/v1',
    tenancyBaseUrl: 'http://ec2-3-110-222-11.ap-south-1.compute.amazonaws.com:8082/awesomeminds/ocp/v1',
    accountsBaseUrl: 'http://ec2-3-110-222-11.ap-south-1.compute.amazonaws.com:8085/awesomeminds/ocp/v1',
    apiUrl: '',
    securitykey: ''
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
