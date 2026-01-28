const multer = require('multer');
import { Request } from "express";
import path from "path";
// import '../../../react-vite-shadcn-ui-909a85b5e69c54f0458f5f9cf9db065b9096aa0e/public/images'

const storage = multer.diskStorage({
    destination: function (req: Request, file: any, cb: any) {
        // console.log(path.join(__dirname, '../public'))
        cb(null, path.join(__dirname, '../../../react-vite-shadcn-ui-909a85b5e69c54f0458f5f9cf9db065b9096aa0e/public/images'));
    },
    filename: function (req: Request, file: any, cb: any) {
        // console.log(file.originalname)
        const nameFile = file.originalname
        const now = Date.now();
        const saveFile = now + nameFile;
        (req as any).saveFile = saveFile;

        cb(null, saveFile)
    }
});

const upload = multer({ storage: storage });

export default upload