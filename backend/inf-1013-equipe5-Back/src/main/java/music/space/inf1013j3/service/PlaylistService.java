package music.space.inf1013j3.service;

import music.space.inf1013j3.exeption.InvalidDataException;
import music.space.inf1013j3.exeption.NotFoundException;
import music.space.inf1013j3.model.Playlist;
import music.space.inf1013j3.model.Titre;
import music.space.inf1013j3.model.User;
import music.space.inf1013j3.repository.PlaylistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PlaylistService {
    @Autowired
    PlaylistRepository playlistRepository;
    @Autowired
    TitreService titreService;

    public Playlist addPlaylist(Playlist playlist){
        if (playlist.getId() != null) {
            throw new InvalidDataException("L'Id doit etre vide. Il est généré par la base de données");
        }
        return this.playlistRepository.save(playlist);
    }

    public Playlist getPlaylistById(String playlistId) {
        return playlistRepository.findById(playlistId).orElseThrow(
                () -> new NotFoundException("Aucune playlist trouvé avec l'Id "+playlistId)
        );
    }
    public Playlist getPlaylistByNom(String nom) {
        return playlistRepository.findByNom(nom).orElseThrow(
                () -> new NotFoundException("Aucune playlist trouvé avec le nom "+nom)
        );
    }

    public void deletePlalistByNom(String nom) {
        playlistRepository.deletePlaylistByNom(nom);
    }

    public Playlist addTitreToPlaylist(String titreId, String nom) {
        Playlist p = getPlaylistByNom(nom);
        p.getPlaylist_titres().add(titreService.getTitreById(titreId));
        return playlistRepository.save(p);
    }

    public Playlist deleteTitreToPlaylist(String titreId, String nom) {
        Playlist p = getPlaylistByNom(nom);
        p.getPlaylist_titres().remove(titreService.getTitreById(titreId));
        return playlistRepository.save(p);
    }

}
