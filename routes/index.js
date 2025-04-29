const configureRoutes = (app) => {
  app.use('/', (req, res) => {
    res.status(200).send('MultiBank API Documents');
  });
};

module.exports = configureRoutes;  