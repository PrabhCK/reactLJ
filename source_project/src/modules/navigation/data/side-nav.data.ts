import { SideNavItems, SideNavSection } from '@modules/navigation/models';
import { environment } from "environments/environment";

export const sideNavSections: SideNavSection[] = [
    {
        items: ['properties','serviceRequest','documents']
    },
];

export const sideNavItems: SideNavItems = {
    
    properties: {
        icon: 'tachometer-alt',
        text: 'Properties',    
        link: '/property',
    },
    serviceRequest:{
        icon: 'tachometer-alt',
        text: 'Service Request',    
        link: '/service-request',
    },

    documents:{
        icon: 'tachometer-alt',
        text: 'Documents',    
        link: '/documents',
    },
    
    // grow_and_showSkills: {
    //     icon: 'columns',
    //     text: 'Grow and Show Skills',
    //     submenu: [
    //         {
    //             text: 'Garja Maharashtra',
    //             link: '/dashboard/static',
    //         },
    //         {
    //             text: 'GMRT Science Exhibition',
    //             link: '/dashboard/light',
    //         },
    //     ],
    // },

    // grow_knowledge: {
    //     icon: 'columns',
    //     text: 'Grow Knowledge beyong Textbook',
    //     submenu: [
    //         {
    //             text: 'Daily Brain Tonic',
    //             link: '/dashboard/static',
    //         },
    //         {
    //             text: 'Knowlwdge Resources',
    //             link: '/dashboard/light',
    //         },
    //         {
    //             text: 'Talk with Scientist',
    //             link: '/dashboard/light',
    //         },
    //     ],
    // },

    
    // knowledge_Bank: {
    //     icon: 'columns',
    //     text: 'Knowlwdge Bank',
    //     link: '/kb/kb-home/4888',

    // },

    // pages: {
    //     icon: 'book-open',
    //     text: 'Pages',
    //     submenu: [
    //         {
    //             text: 'Authentication',
    //             submenu: [
    //                 {
    //                     text: 'Login',
    //                     link: '/auth/login',
    //                 },
    //                 {
    //                     text: 'Register',
    //                     link: '/auth/register',
    //                 },
    //                 {
    //                     text: 'Forgot Password',
    //                     link: '/auth/forgot-password',
    //                 },
    //             ],
    //         },
    //         {
    //             text: 'Error',
    //             submenu: [
    //                 {
    //                     text: '401 Page',
    //                     link: '/error/401',
    //                 },
    //                 {
    //                     text: '404 Page',
    //                     link: '/error/404',
    //                 },
    //                 {
    //                     text: '500 Page',
    //                     link: '/error/500',
    //                 },
    //             ],
    //         },
    //     ],
    // },
};
