const express = require('express');
const path = require('path');
const router = express.Router();
const bodyParser = require('body-parser');
const todotask = require('./models/todotask');
const Sequelize = require('sequelize');
const Op = Sequelize.Op;

//Database
const db = require('./config/database');

//Test DB
db.authenticate()
  .then(() => console.log('Database connected....'))
  .catch(err => console.log('error: ' + err));

const app = express();

app.use('/static', express.static('public'));
app.use(bodyParser.urlencoded({ extended: false }));

app.set('view engine', 'ejs');

app.get('/', (req, res) => todotask.findAll()
  .then(tasks => {
    res.render('todo.ejs', {
      tasks
    });
  })
  .catch(err => console.log(err)));

app.post('/', (req, res) => {
  todotask.create({
    content: req.body.content
  })
    .then(todotask => res.redirect('/'))
    .catch(err => console.log(err))
});

//UPDATE
app
  .route("/edit/:id")
  .get((req, res) => {
    const id = req.params.id;
    todotask.findAll().then(tasks => {
      res.render("todoEdit.ejs", { tasks: tasks, idTask: id });
    }).catch(err => console.log(err))
  })
  .post((req, res) => {
    const id = req.params.id;
    todotask.update({ content: req.body.content }, {
      where: { id: id }
    }).then(todotask => res.redirect('/'))
      .catch(err => console.log(err))
  });

//DELETE
app.route("/remove/:id").get((req, res) => {
  const id = req.params.id;
  todotask.destroy({ where: { id: id}})
    .then(todotask => res.redirect('/'))
    .catch(err => console.log(err))
});

app.listen(3000, () => console.log('server up and running'));