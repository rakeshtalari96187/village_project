import { Router } from "express";
import { getparamsId, getuserIndexById } from "../utils/middlewares.mjs";
import { users } from "../utils/constants.mjs";
import { createuservalidationschema } from "../utils/validationschemas.mjs";
import { validationResult, matchedData, checkSchema } from "express-validator";

const router = Router();

// router.get("/", (req, res)=>{
//     res. send ({msg: "root"});
// });

router.get("/api/users", (req, res) => {

  console.log(req.signedCookies);
  if(req.signedCookies.user && req.signedCookies.user === "admin") {


    const { query: { filter, value } } = req;
    if (filter && value) {
        // ✅ Fixed: .toLowerCase.includes → .toLowerCase().includes
        // ✅ Fixed: value,toLowerCase() → value.toLowerCase()  (comma → dot)
        return res.send(users.filter((user) => user[filter].toLowerCase().includes(value.toLowerCase())));
    }
    res.send(users);
} else {
   return res.status(401).send({msg:"unauthorized"});
}
});


router.get("/api/user/:id", getparamsId,(req, res) => {
    const id = req.id;
   
    
    const user = users.find((user) => user.id === id);
    if (user) {
        return res.send(user);
    }
    res.status(404).send({ msg: "user not found" });
});

router.post("/api/users",
    
    checkSchema(createuservalidationschema),

    (req,res)=>{
        const result = validationResult(req);
  if(!result.isEmpty()){
    return res.status(400). send({error:result.array()});
  }

        // console.log(result);
    // console.log(req['express-validator#contexts']);
    const body =matchedData (req);
    const newUser = {id:users[users.length-1].id+1, ...body};
    users.push(newUser);
    return res.status(201).send(req.body);
});

router.delete("/api/users/:id", getuserIndexById,(req,res)=>{

   const userindex = req.userindex;
   console.log(userindex);
    users.splice(userindex,1);
    res.sendStatus(200);
});

router.patch("/api/users/:id",getuserIndexById ,(req,res)=>{
    //  console.log(req.params);
   const userindex = req. userindex;
    const id = req.params.id;
    const {body} = req;
    users[userindex] = {...users[userindex], ...body};
  return res.sendStatus(200);

});

router.put("/api/users/:id",getuserIndexById,(req,res)=>{
   const userindex = req.userindex
    const {body} = req;
    
    users[userindex] = {id:id, ...body};
    return res.status(200). send ({msg:"use updated"});

});


export default router;
