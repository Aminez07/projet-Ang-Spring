package music.space.inf1013j3.service;
import lombok.extern.slf4j.Slf4j;
import music.space.inf1013j3.model.User;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import music.space.inf1013j3.DTO.TitreDto;
import music.space.inf1013j3.exeption.NotFoundException;
import music.space.inf1013j3.model.Titre;
import music.space.inf1013j3.repository.TitreRepository;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@Slf4j
@Service
public class TitreService {
    private TitreRepository titreRepository;
    public TitreService(TitreRepository titreRepository) {
        this.titreRepository = titreRepository;
    }

    public Iterable<Titre> getAllTitres() {
        return titreRepository.findAll();
    }

    public Titre getTitreById(String id) {
        return titreRepository.findById(id).orElseThrow(
                ()-> new NotFoundException("Aucun titre trouvé avec l'Id "+id)
        );
    }

    public Iterable<Titre> getAllTitreByArtist(String name) {
        return titreRepository.findAllByArtisteName(name);
    }

    public Titre addTitre(TitreDto titre) {
        Titre titreToSave = new Titre();
        titreToSave.setName(titre.getName());
        titreToSave.setDescription(titre.getDescription());
        titreToSave.setGenre(titre.getGenre());
        titreToSave.setAnnee(titre.getAnnee());
        titreToSave.setNomFichier(titre.getNomFichier());
        titreToSave.setNomImage(titre.getNomImage());
        titreToSave.setVue(titre.getVue());
        titreToSave.setAudioPath(titre.getAudioPath());
        titreToSave.setArtisteName(titre.getArtisteName());

        Titre t = titreRepository.save(titreToSave);
        System.out.println("dans service " + t);
        return t;
    }
    
    public Titre updateTitre(String id, TitreDto titre) {
        Titre titreToUpdate = titreRepository.findById(id).orElseThrow(
                () -> new NotFoundException("Aucun titre trouvé avec l'Id " + id)
        );
    
        titreToUpdate.setName(titre.getName());
        titreToUpdate.setDescription(titre.getDescription());
        titreToUpdate.setGenre(titre.getGenre());
        titreToUpdate.setAnnee(titre.getAnnee());
        titreToUpdate.setNomFichier(titre.getNomFichier());
        titreToUpdate.setNomImage(titre.getNomImage());
        titreToUpdate.setVue(titre.getVue());
        titreToUpdate.setAudioPath(titre.getAudioPath());
        titreToUpdate.setArtisteName(titre.getArtisteName());
    
        return titreRepository.save(titreToUpdate);
    }

    public void deleteTitre(String id) {
        Titre titre = titreRepository.findById(id).orElseThrow(
                () -> new NotFoundException("Aucun titre trouvé avec l'Id " + id)
        );
        titreRepository.delete(titre);
    }

    public String uploadFile(MultipartFile file) {
        if (file.isEmpty()) {
            throw new IllegalArgumentException("No file uploaded.");
        }

        String uploadDir = System.getProperty("user.dir") + "/assets/audio/";
        File directory = new File(uploadDir);
        if (!directory.exists()) {
            directory.mkdirs();
        }

        String filePath = uploadDir + file.getOriginalFilename();
        log.info(filePath);
        try {
            file.transferTo(new File(filePath));
        } catch (IOException e) {
            throw new RuntimeException("Failed to upload file.", e);
        }

        return filePath;
    }


    public Resource playTitre(String url) {
        String uploadDir = System.getProperty("user.dir") + "/assets/audio/";
        log.info(uploadDir);
        try {
            return new ByteArrayResource(Files.readAllBytes(Paths.get(uploadDir+url)));
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }
}
