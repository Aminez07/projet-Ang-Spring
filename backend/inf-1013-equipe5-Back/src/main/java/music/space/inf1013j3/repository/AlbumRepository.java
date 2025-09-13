package music.space.inf1013j3.repository;

import music.space.inf1013j3.model.Album;
import org.springframework.data.repository.CrudRepository;

public interface AlbumRepository extends CrudRepository<Album, String> {
}
