package music.space.inf1013j3.service;

import music.space.inf1013j3.exeption.NotFoundException;
import music.space.inf1013j3.model.Album;
import music.space.inf1013j3.repository.AlbumRepository;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;


@Service
public class AlbumService {

    @Autowired
    private AlbumRepository albumRepository;

    public Iterable<Album> getAllAlbums() {
        return albumRepository.findAll();
    }

    public Album getAlbumById(String id) {
        return albumRepository.findById(id).orElseThrow(
                () -> new NotFoundException("aucun album trouvé avec l'id "+id)
        );
    }

    public Album saveAlbum(Album album) {
        return albumRepository.save(album);
    }

    public void deleteAlbum(String id) {
        albumRepository.deleteById(id);
    }
}
