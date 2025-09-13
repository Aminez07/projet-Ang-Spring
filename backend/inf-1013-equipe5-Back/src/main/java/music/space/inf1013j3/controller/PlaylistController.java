package music.space.inf1013j3.controller;

import music.space.inf1013j3.DTO.TitrePlaylistDto;
import music.space.inf1013j3.model.Playlist;
import music.space.inf1013j3.model.Titre;
import music.space.inf1013j3.service.PlaylistService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

//@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/Music-Space/playlist")
public class PlaylistController {
    PlaylistService playlistService;
    public PlaylistController(PlaylistService playlistService) {
        this.playlistService = playlistService;
    }
    @GetMapping("{nom}")
    public Playlist getPlaylist(@PathVariable String nom){
       return playlistService.getPlaylistByNom(nom);
    }
    @PutMapping("add-titre")
    public Playlist addTitre(@RequestBody TitrePlaylistDto titrePlaylistDto) {
        return playlistService.addTitreToPlaylist(titrePlaylistDto.getTitreId(), titrePlaylistDto.getPlaylistName());
    }

    @PutMapping("delete-titre")
    public Playlist deleteTitre(@RequestBody TitrePlaylistDto titrePlaylistDto) {
        return playlistService.deleteTitreToPlaylist(titrePlaylistDto.getTitreId(), titrePlaylistDto.getPlaylistName());
    }


}
