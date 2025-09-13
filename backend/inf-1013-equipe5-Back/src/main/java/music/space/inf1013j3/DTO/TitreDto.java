package music.space.inf1013j3.DTO;


import music.space.inf1013j3.model.Album;
import music.space.inf1013j3.model.Playlist;
import music.space.inf1013j3.model.User;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;


public class TitreDto {

    private String id;

    private String name;
    private String description;
    private String genre;
    private int annee;
    private String nomFichier;
    private String nomImage;
    private int vue;
    private String audioPath;
    private String artisteName;

    public TitreDto() {
    }

    public TitreDto(String id, String name, String description, String genre, int annee, String nomFichier, String nomImage, int vue, String audioPath, String artisteName) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.genre = genre;
        this.annee = annee;
        this.nomFichier = nomFichier;
        this.nomImage = nomImage;
        this.vue = vue;
        this.audioPath = audioPath;
        this.artisteName = artisteName;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getGenre() {
        return genre;
    }

    public void setGenre(String genre) {
        this.genre = genre;
    }

    public int getAnnee() {
        return annee;
    }

    public void setAnnee(int annee) {
        this.annee = annee;
    }

    public String getNomFichier() {
        return nomFichier;
    }

    public void setNomFichier(String nomFichier) {
        this.nomFichier = nomFichier;
    }

    public String getNomImage() {
        return nomImage;
    }

    public void setNomImage(String nomImage) {
        this.nomImage = nomImage;
    }

    public int getVue() {
        return vue;
    }

    public void setVue(int vue) {
        this.vue = vue;
    }

    public String getAudioPath() {
        return audioPath;
    }

    public void setAudioPath(String audioPath) {
        this.audioPath = audioPath;
    }

    public String getArtisteName() {
        return artisteName;
    }

    public void setArtisteName(String artisteName) {
        this.artisteName = artisteName;
    }
}
