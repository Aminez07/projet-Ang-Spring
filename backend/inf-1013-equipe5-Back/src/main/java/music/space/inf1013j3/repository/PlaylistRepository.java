package music.space.inf1013j3.repository;

import music.space.inf1013j3.model.Playlist;
import org.springframework.data.repository.CrudRepository;

import java.util.Optional;

public interface PlaylistRepository extends CrudRepository<Playlist, String> {
    Optional<Playlist> findByNom(String nom);
    void deletePlaylistByNom(String nom);
}
