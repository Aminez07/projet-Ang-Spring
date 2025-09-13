package music.space.inf1013j3.repository;

import music.space.inf1013j3.model.Titre;
import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.Optional;

public interface TitreRepository extends CrudRepository<Titre, String> {
    Iterable<Titre> findAllByArtisteName(String name);


}
