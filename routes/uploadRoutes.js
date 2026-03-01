import express from 'express'
import multer from 'multer'
import fs from "fs";
import path from "path";

import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  }
  ,
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  }
});

const upload = multer({ storage });


router.post('/', upload.array('images', 10), async (req, res) => {
  try {
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ message: 'Faýllar ýok!' });
    }

    const uploadedFiles = files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      size: file.size,
      type: file.mimetype,
      path: file.path
    }));

    return res.status(200).json({
      message: 'Faýllar üstünlikli ýüklendi!',
      count: files.length,
      files: uploadedFiles
    });

  } catch (error) {
    console.error('Upload error:', error);
    return res.status(500).json({ message: 'Serverde ýalňyşlyk!' });
  }
});

router.patch("/", upload.array('images', 10), async (req, res) => {
  try {
    const files = req.body.files;

    if (!files || !Array.isArray(files) || files.length === 0) {
      return res.status(400).json({ message: "Faýl ady ýok!" });
    }

    files.forEach(filename => {
      const filePath = path.join(__dirname, "../uploads", filename);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });

    res.json({ message: "Surat üstünlikli pozuldy!" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server ýalňyşlygy!" });
  }
});

router.put("/", upload.array('images', 10), async (req, res) => {
  console.log(req.body);
  
  try {
    if (req.body.oldImages) {
      let oldImages;
      
      try {
        oldImages = typeof req.body.oldImages === 'string' 
          ? JSON.parse(req.body.oldImages) 
          : req.body.oldImages;
      } catch (e) {
        console.error("Ошибка парсинга JSON:", e);
        oldImages = [];
      }

      if (Array.isArray(oldImages) && oldImages.length > 0) {
        oldImages.forEach(filename => {

          const filePath = path.join(__dirname, "../uploads", filename);
          
          try {
            if (fs.existsSync(filePath)) {
              fs.unlinkSync(filePath);
              console.log(`Удален файл: ${filename}`);
            }
          } catch (err) {
            console.error(`Не удалось удалить файл ${filename}:`, err);
          }
        });
      }
    }

    const files = req.files || [];
    let uploadedFiles = [];

    if (files.length > 0) {
      uploadedFiles = files.map(file => ({
        filename: file.filename,
        originalName: file.originalname,
        size: file.size,
        type: file.mimetype,
        path: file.path
      }));
      
    }

    res.json({ 
      message: "Surat üstünlikli uytgeldi!", 
      newFiles: uploadedFiles 
    });

  } catch (error) {
    console.error("Ошибка сервера:", error);
    res.status(500).json({ message: "Server ýalňyşlygy!" });
  }
});


export default router;
