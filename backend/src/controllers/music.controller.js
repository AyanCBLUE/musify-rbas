const jwt = require("jsonwebtoken")
const musicModel = require("../models/music.model")
const albumModel = require("../models/album.model")
const { uploadFile } = require("../services/storage.service")


async function createMusic(req, res) {
        const {title} = req.body;
        const file = req.file;
        const result = await uploadFile(file.buffer.toString("base64"))
        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: req.user.id
        })
        res.status(201).json({
            message: "Music uploaded successfully",
            music: {
                id: music._id,
                title: music.title,
                uri: music.uri,
                artist: music.artist
            }
        })
}

async function createAlbum(req, res){
    const {title, musics} = req.body
    const album = await albumModel.create({
        title,
        musics: musics,
        artist: req.user.id,
    })
    res.status(201).json({
        message: "Album Created Successfully",
        id: album._id,
        title: album.title,
        musics: album.musics,
        artist: album.artist
    })
}

async function getMusics(req, res){
    const musics = await musicModel
                    .find()
                    .limit(5)
                    .populate("artist", "username")
    res.status(200).json({
        musics: musics.map(music => ({
            id: music._id,
            title: music.title,
            uri: music.uri,
            artist: music.artist.username
        }))
    })
}

async function getAlbums(req, res){
    const albums = await albumModel
                    .find()
                    .limit(5)
                    .select("title artist")
                    .populate("artist", "username")
                    .populate("musics", "title uri")
    res.status(200).json({
        albums: albums.map(album => ({
            id: album._id,
            title: album.title,
            musics: album.musics.map(music => ({
                id: music._id,
                title: music.title,
                uri: music.uri
            })),
            artist: album.artist.username
        }))
    })
}

async function getAlbumsById(req, res){
    const {id} = req.params
    const album = await albumModel
                    .findById(id)
                    .populate("artist", "username")
                    .populate("musics", "title uri")
    if(!album){
        return res.status(404).json({message: "Album not found"})
    }
    res.status(200).json({
        id: album._id,
        title: album.title,
        musics: album.musics.map(music => ({
            id: music._id,
            title: music.title,
            uri: music.uri
        })),
        artist: album.artist.username
    })
}

async function logout(req, res){
    res.clearCookie("token").json({message: "Logged out successfully"})
}


module.exports = { createMusic, createAlbum , getMusics, getAlbums, getAlbumsById, logout }