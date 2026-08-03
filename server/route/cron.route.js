import express from "express";
import automation from "../automation/cron.js";

const cronRoute = express.Router();


cronRoute.get("/cron", async(req,res)=>{

    await automation();

    res.json({
        success:true,
        message:"Cron executed"
    });

});


export default cronRoute;