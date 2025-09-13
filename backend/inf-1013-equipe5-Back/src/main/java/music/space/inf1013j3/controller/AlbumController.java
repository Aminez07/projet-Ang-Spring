package music.space.inf1013j3.controller;

import music.space.inf1013j3.model.Album;
import music.space.inf1013j3.service.AlbumService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;


@RestController
//@CrossOrigin(origins = "*")
@RequestMapping("Music-Space/albums")
public class AlbumController {

    @Autowired
    private AlbumService albumService;

    @GetMapping
    public Iterable<Album> getAllAlbums() {
        return albumService.getAllAlbums();
    }

    @GetMapping("/{id}")
    public Album getAlbumById(@PathVariable String id) {
        return albumService.getAlbumById(id);
    }

    @PostMapping
    public Album createAlbum(@RequestBody Album album) {
        return albumService.saveAlbum(album);
    }

    @PostMapping("/avecTitres")
    public Album createAlbumWithTitres(@RequestBody Album album) {
        if (album.getTitres() != null) {
            album.addTitres(album.getTitres());
        }
        return albumService.saveAlbum(album);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity.BodyBuilder deleteAlbum(@PathVariable String id) {
        albumService.deleteAlbum(id);
        return  ResponseEntity.ok();
    }
}