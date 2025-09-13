package music.space.inf1013j3.model;


import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users", schema = "inf1013_J3")
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String fullname;
    private String prenom;
    private Long telephone;
    private int age;
    private String sex;
    private String userName;
    private String userEmail;
    private String password;
    private String role;
    private String avatar = "";

    //@ElementCollection
    //private List<String> preferences = new ArrayList<>();

    @ManyToMany(
            cascade = CascadeType.ALL
    )
    @JoinTable(
            name = "sauvegardes",
            schema = "inf1013_J3",
            joinColumns = @JoinColumn(name="user_id"),
            inverseJoinColumns = @JoinColumn(name = "titre_id")
    )
    @JsonManagedReference
    private List<Titre> sauvegardes = new ArrayList<>();

    @ManyToMany(
            cascade = CascadeType.ALL
    )
    @JoinTable(
            name = "historiques",
            schema = "inf1013_J3",
            joinColumns = @JoinColumn(name="user_id"),
            inverseJoinColumns = @JoinColumn(name = "titre_id")
    )
    @JsonManagedReference
    private List<Titre> historiques = new ArrayList<>();

    @OneToMany(
            mappedBy = "user",
            cascade = CascadeType.ALL,
            orphanRemoval = true,
            targetEntity = Playlist.class,
            fetch = FetchType.LAZY
    )
    @JsonManagedReference
    private List<Playlist> playlists = new ArrayList<>();

    public User(String fullname, String prenom, Long telephone, int age, String sex, String userName, String userEmail, String password, String role, String avatar, List<Titre> sauvegardes, List<Titre> historiques, List<Playlist> playlists) {
        this.id = id;
        this.fullname = fullname;
        this.prenom = prenom;
        this.telephone = telephone;
        this.age = age;
        this.sex = sex;
        this.userName = userName;
        this.userEmail = userEmail;
        this.password = password;
        this.role = role;
        this.avatar = avatar;
        this.sauvegardes = sauvegardes;
        this.historiques = historiques;
        this.playlists = playlists;
    }

    public User() {
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getFullname() {
        return fullname;
    }

    public void setFullname(String fullname) {
        this.fullname = fullname;
    }

    public String getPrenom() {
        return prenom;
    }

    public void setPrenom(String prenom) {
        this.prenom = prenom;
    }

    public long getTelephone() {
        return telephone;
    }

    public void setTelephone(Long telephone) {
        this.telephone = telephone;
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }

    public String getSex() {
        return sex;
    }

    public void setSex(String sex) {
        this.sex = sex;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getAvatar() {
        return avatar;
    }

    public void setAvatar(String avatar) {
        this.avatar = avatar;
    }

    public List<Titre> getSauvegardes() {
        return sauvegardes;
    }

    public void setSauvegardes(List<Titre> sauvegardes) {
        this.sauvegardes = sauvegardes;
    }

    public List<Titre> getHistoriques() {
        return historiques;
    }

    public void setHistoriques(List<Titre> historiques) {
        this.historiques = historiques;
    }

    public List<Playlist> getPlaylists() {
        return playlists;
    }

    public void setPlaylists(List<Playlist> playlists) {
        this.playlists = playlists;
    }
}
