module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/dynamodb',
      handler: 'dynamodb.create',
      config: {
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/dynamodb',
      handler: 'dynamodb.find',
      config: {
        auth: false,
      },
    },
    {
      method: 'PUT',
      path: '/dynamodb/:id',
      handler: 'dynamodb.update',
      config: {
        auth: false,
      },
    },
    {
      method: 'DELETE',
      path: '/dynamodb/:id',
      handler: 'dynamodb.delete',
      config: {
        auth: false,
      },
    },
  ],
};
