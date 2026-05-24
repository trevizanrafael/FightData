/**
 * app.js — Configuração principal do Express
 * Middlewares, view engine, sessão, passport e rotas.
 */
require('dotenv').config();
const express = require('express');
const session = require('express-session');
const morgan = require('morgan');
const path = require('path');

const passport = require('./src/config/passport');
const routes = require('./src/routes');
const { notFound, errorHandler } = require('./src/middlewares/errorHandler');

const app = express();

// ── View Engine ──────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ── Arquivos estáticos ───────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public')));

// ── Parsing de body ──────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Logger HTTP ──────────────────────────────────────────────
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// ── Sessão ───────────────────────────────────────────────────
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production', // HTTPS em prod
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 dias
      httpOnly: true,
    },
  })
);

// ── Passport ─────────────────────────────────────────────────
app.use(passport.initialize());
app.use(passport.session());

// ── Variáveis globais para as views ─────────────────────────
// Disponibiliza req.user em todos os templates EJS
app.use((req, res, next) => {
  res.locals.user = req.user || null;
  next();
});

// ── Rotas ────────────────────────────────────────────────────
app.use('/', routes);

// ── Error handlers ───────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;
