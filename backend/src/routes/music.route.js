const express = require("express");
const musicController = require("../controllers/music.controller")
const multer = require("multer")
const middleware = require("../middleware/auth.middleware")

const upload = multer({storage: multer.memoryStorage()})

const router = express.Router();

router.post("/upload", middleware.authArtist, upload.single("music"), musicController.createMusic)
router.post("/album", middleware.authArtist, musicController.createAlbum)
router.post("/logout", musicController.logout)   

router.get("/all-musics", musicController.getMusics)
router.get("/albums", musicController.getAlbums)
router.get("/album/:id", musicController.getAlbumsById)

module.exports = router;