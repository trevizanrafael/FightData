/**
 * src/config/passport.js
 * Configura a estratégia Google OAuth 2.0 com Passport.
 * Faz upsert do usuário no PostgreSQL via Sequelize.
 */
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const [user] = await User.findOrCreate({
          where: { googleId: profile.id },
          defaults: {
            displayName: profile.displayName,
            email: profile.emails?.[0]?.value ?? '',
            avatar: profile.photos?.[0]?.value ?? null,
          },
        });

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

// Serializa apenas o ID na sessão
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Desserializa buscando o usuário no banco a cada request
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findByPk(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

module.exports = passport;
