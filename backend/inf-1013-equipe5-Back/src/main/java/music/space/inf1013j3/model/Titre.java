package music.space.inf1013j3.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Entity
@Table(name = "titres", schema = "inf1013_J3")
public class Titre {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String name;
    private String description;
    private String genre;
    private int annee;
    private String nomFichier;
    private String nomImage;
    private int vue;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(
            name = "titre_rate",
            schema = "inf1013_J3",
            joinColumns = @JoinColumn(name = "titre_id")
    )
    private List<Integer> rate;

    private String audioPath;
    private String artisteName;

    @ManyToOne(
            targetEntity = Album.class,
            fetch = FetchType.LAZY
    )
    @JoinColumn(name = "album_id")
    @JsonBackReference("album-titres")
    private Album album;

    @ManyToMany(mappedBy = "sauvegardes",cascade = {CascadeType.PERSIST, CascadeType.MERGE, CascadeType.REFRESH})
    @JsonIgnore
    @JsonBackReference("user-sauvegardes")
    private Set<User> userSauvegarde;

    @JsonIgnore
    @ManyToMany(mappedBy = "historiques",cascade = {CascadeType.PERSIST, CascadeType.MERGE, CascadeType.REFRESH})
    @JsonBackReference("user-historiques")
    private Set<User> userHistorique;

    @ManyToMany(mappedBy = "playlist_titres",cascade = {CascadeType.PERSIST, CascadeType.MERGE, CascadeType.REFRESH})
    @JsonBackReference
    private Set<Playlist> playlist;

    public Titre() {}

    public Titre(String id, String name, String description, String genre, int annee, String nomFichier, String nomImage, int vue, String audioPath, String artisteName) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.genre = genre;
        this.annee = annee;
        this.nomFichier = nomFichier;
        this.nomImage = nomImage;
        this.vue = vue;
        this.rate = new ArrayList<>();
        this.audioPath = audioPath;
        this.artisteName = artisteName;
    }
    public Titre(String name, String description, String genre, int annee, String nomFichier, String nomImage, int vue, String audioPath, String artisteName) {
        this.name = name;
        this.description = description;
        this.genre = genre;
        this.annee = annee;
        this.nomFichier = nomFichier;
        this.nomImage = nomImage;
        this.vue = vue;
        this.rate = new ArrayList<>();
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

    public List<Integer> getRate() {
        return rate;
    }

    public void setRate(List<Integer> rate) {
        this.rate = rate;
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

    public Album getAlbum() {
        return album;
    }

    public void setAlbum(Album album) {
        this.album = album;
    }

    public Set<User> getUserSauvegarde() {
        return userSauvegarde;
    }

    public void setUserSauvegarde(Set<User> userSauvegarde) {
        this.userSauvegarde = userSauvegarde;
    }

    public Set<User> getUserHistorique() {
        return userHistorique;
    }

    public void setUserHistorique(Set<User> userHistorique) {
        this.userHistorique = userHistorique;
    }

    public Set<Playlist> getPlaylist() {
        return playlist;
    }

    public void setPlaylist(Set<Playlist> playlist) {
        this.playlist = playlist;
    }

    @Override
    public String toString() {
        return "Titre{" +
                "id='" + id + '\'' +
                "name='" + name + '\'' +
                ", description='" + description + '\'' +
                ", genre='" + genre + '\'' +
                ", annee=" + annee +
                ", nomFichier='" + nomFichier + '\'' +
                ", nomImage='" + nomImage + '\'' +
                ", vue=" + vue +
                ", rate=" + rate +
                ", audioPath='" + audioPath + '\'' +
                ", artisteName='" + artisteName + '\'' +
                '}';
    }
}
