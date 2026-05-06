import { users } from "./constants.mjs";



export const getuserIndexById = (req,res,next)=>{
     const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).send({ msg: "bad request invalid id" });
    }
    const userindex = users.findIndex((user) => user.id === id);
    if(userindex === -1){
       return res.status(404).send({msg:"user not found"});
    }
    req.userindex = userindex;
    next();
}
    
  export const getparamsId = (req,res, next) =>{
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(400). send ({msg: "bad request , invalid Id"})
    }
    req.id = id;
    next();
  };