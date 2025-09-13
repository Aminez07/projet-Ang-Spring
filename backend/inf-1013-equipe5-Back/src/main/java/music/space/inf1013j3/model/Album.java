package music.space.inf1013j3.model;


import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "albums", schema = "inf1013_J3")
public class Album {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String name;
    private int annee;

    @OneToMany(
            mappedBy = "album",
            cascade = CascadeType.ALL,
            targetEntity = Titre.class,
            fetch = FetchType.LAZY
    )
    @JsonManagedReference("album-titres")
    private List<Titre> titres;

    public Album(String id, String name, int annee, List<Titre> titres) {
        this.id = id;
        this.name = name;
        this.annee = annee;
        this.titres = titres;
    }
    public Album(String name, int annee, List<Titre> titres) {
        this.name = name;
        this.annee = annee;
        this.titres = titres;
    }

    public Album() {}

    public void addTitre(Titre titre) {
        this.titres.add(titre);
        titre.setAlbum(this);
    }

    public void addTitres(List<Titre> titres) {
        this.titres = titres;
        for (Titre titre : titres) {
            titre.setAlbum(this);
        }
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

    public int getAnnee() {
        return annee;
    }

    public void setAnnee(int annee) {
        this.annee = annee;
    }

    public List<Titre> getTitres() {
        return titres;
    }

    public void setTitres(List<Titre> titres) {
        this.titres = titres;
    }
}
