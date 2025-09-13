package music.space.inf1013j3.model;


import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.util.Set;

@Entity
@Table(name = "playlists", schema = "inf1013_J3")
public class Playlist {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String nom;

    @ManyToMany(cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    @JoinTable(
            name = "playlist_titres",
            schema = "inf1013_J3",
            joinColumns = @JoinColumn(name = "playlist_id"),
            inverseJoinColumns = @JoinColumn(name = "titre_id")
    )
    @JsonManagedReference
    private Set<Titre> playlist_titres;

    @ManyToOne(
            targetEntity = User.class,
            fetch = FetchType.LAZY
    )
    @JsonBackReference
    private User user;

    public Playlist(String id, String nom, Set<Titre> playlist_titres, User user) {
        this.id = id;
        this.nom = nom;
        this.playlist_titres = playlist_titres;
        this.user = user;
    }

    public Playlist() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public Set<Titre> getPlaylist_titres() {
        return playlist_titres;
    }

    public void setPlaylist_titres(Set<Titre> playlist_titres) {
        this.playlist_titres = playlist_titres;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public void addTitre(Titre titre) {
        this.playlist_titres.add(titre);
        titre.getPlaylist().add(this);
    }

}
