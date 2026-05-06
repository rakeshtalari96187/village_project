import express from "express";
import routes from "./routes/router.mjs";
import cookieParser  from "cookie-parser";
import session from "express-session";
import { Strategy as localstrategy } from "passport-local";
import passport from "passport";
import { users } from "../src/utils/constants.mjs";
import mongoose  from "mongoose";

// const localStrategy = new localstrategy((username, password, done) => {
//     const user = users.find((user) => user.user_name === username);
//     if (!user) {
//         return done(null, false, { msg: "user not found" });
//     }
//     if (user.password !== password) {
//         return done(null, false, { msg: "incorrect password" });
//     }
//     return done(null, user);
// });

const app = express();
app.use(cookieParser("rakesh ion"));
app.use(express.json());
mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/village_project")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.warn("MongoDB connection failed:", err.message));

app.use(session({
    secret: "rakesh ion",
    resave: false,
    saveUninitialized: false,
    cookie: {maxAge: 60000 * 60,}
}));

app.use(passport.initialize());
app.use(passport.session());

passport.use( new localstrategy({
    usernameField: "user_name",
    passwordField: "password"
}, (username, password, done) => {
        console.log("here");
    const user = users.find((user) => user.user_name === username);
    if(!user){
        return done(null, false,{ msg: "user not found" });

    }
    if(user.password !== password){
        return done(null, false, { msg: "incorrect password" });
    }
    return done(null, user);

}));

passport.serializeUser((user, done) => {
    done (null, user.id);
});

passport.deserializeUser((id, done) => {
    const user = users.find((user) => user.id === id);
    if(user){
        done(null, user);

    } else {
        done(null, false);
    }
});




const port = 5000;
app.use(routes);



app.get("/", (req, res) => {
    res.cookie("user", "admin", {maxAge:60000 * 60, signed: true});
    
    console.log(req.session.id);
    req.sessionStore.get(req.session.id, (err,sessiondata) =>{
        if(err){
            console.log(err);
        }  else{
            console.log(sessiondata); }
    })
    res.send({ msg: "root" });
});

app.post("/login",(req,res , next)=>{
    passport.authenticate("local", (err, user, info) => {
        if (err) {
            return next(err);
        }
        if (!user) {
            return res.status(401).send({ msg: info.msg || "login failed" });
        }
        req.logIn(user, (err) => {
            if (err) {
                return next(err);
            }
            return res.send({ msg: "login successful", user });
        });
    })(req, res, next);
});

app.get("/api/products", (req, res) => {
    const { query: { filter, value } } = req;
    if (filter && value) {
        return res.send(products.filter((product) => product[filter].toLowerCase().includes(value.toLowerCase())));
    }
    res.send(products);
});

app.get("/api/products/:id", (req, res) => {
    console.log(req.params);
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).send({ msg: "bad request invalid id" });
    }
    const product = products.find((product) => product.id === id);
    if (product) {
        return res.send(product);
    }
    res.status(404).send({ msg: "product not found" });
});

app.listen(port, () => {
    console.log(`app is running on port ${port}`);
});
