const awsmobile = {
  aws_project_region: 'us-east-1',
  // aws_cognito_identity_pool_id: 'us-east-1:xxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxx',
  aws_cognito_region: 'us-east-1',
  aws_user_pools_id: 'ap-south-1_WIZZdUqcx',
  aws_user_pools_web_client_id: '3sus0k2b94d1jf65apnr8oftcn',
  oauth: {
    domain: 'https://propmgmt-test1.auth.ap-south-1.amazoncognito.com',
    scope: ['propmgmt-test-resource-get-1/read'],
    redirectSignIn: 'https://propmgmt-test1.auth.ap-south-1.amazoncognito.com/login',
    redirectSignOut: 'https://propmgmt-test1.auth.ap-south-1.amazoncognito.com/logout',
    responseType: 'code',
  },
};

export default awsmobile;
