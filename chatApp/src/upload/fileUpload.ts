import multer from "multer"
import type { Request, Response } from "express" ;
import crypto from "node:crypto"
import path from "node:path"




const storage = multer.diskStorage({
    destination:function(req, file, cb){
        return cb(null, "./uploads")
    },
    filename:function(req, file, cb){
        crypto.randomBytes(12, function(err, bytes){
            if(err){
                return cb(err, "");
            }

            const fn = 
            bytes.toString("hex") + path.extname(file.originalname);
            cb(null, fn)
        })
    }
});

//file filtering. 
const fileFilter = (req:any, file:any, cb:any)=>{
    const allowedFileTypes = [".pdf", ".docx", ".doc"];
    const extension = path.extname(file.originalname).toLowerCase();

    if(allowedFileTypes.includes(extension)){
        cb(null, true);
    } else{
        cb(new Error("Only PDF, DOC, DOCX allowed"));
    }
}

const upload = multer({
    storage,
    fileFilter,
    limits:{
        fileSize:50 * 1024 * 1024
    },
})

export default upload
