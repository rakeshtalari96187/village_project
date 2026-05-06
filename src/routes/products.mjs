import { Router} from "express";
import { getparamsId } from "../utils/middlewares.mjs";
import { products } from "../utils/constants.mjs";

const router = Router();


// app.get("/api/products", (req, res) => {
//     const { query: { filter, value } } = req;
//     if (filter && value) {
//         // ✅ Fixed: .toLowerCase.includes → .toLowerCase().includes
//         // ✅ Fixed: value,toLowerCase() → value.toLowerCase()  (comma → dot)
//         return res.send(products.filter((product) => product[filter].toLowerCase().includes(value.toLowerCase())));
//     }
//     res.send(products);
// });

router.get("/api/products", (req, res) => {
    req.session.visited = true;
    console.log(req.session.id);
    const { query: { filter, value } } = req;
    if (filter && value) {
       
        return res.send(products.filter((product) => product[filter].toLowerCase().includes(value.toLowerCase())));
    }
    res.send(products);
});

   router.get("/api/products/:id",getparamsId, (req, res) => {
   const id = req.id;
   const product = products.find((product) =>product.id === id);
    if (product) {
        return res.send(product);
    }
return res.status(404).send({ msg: "product not found" });
});

export default router;
