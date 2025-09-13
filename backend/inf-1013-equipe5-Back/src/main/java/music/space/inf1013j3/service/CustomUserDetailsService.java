package music.space.inf1013j3.service;


import music.space.inf1013j3.DTO.UserDto;
import music.space.inf1013j3.DTO.UserPlaylistDto;
import music.space.inf1013j3.exeption.NotFoundException;
import music.space.inf1013j3.model.Playlist;

import music.space.inf1013j3.model.Titre;
import music.space.inf1013j3.model.User;
import music.space.inf1013j3.repository.UserRepository;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;
    private final PlaylistService playlistService;
    private final TitreService titreService;
    private final BCryptPasswordEncoder passwordEncoder;

    public CustomUserDetailsService(UserRepository userRepository, PlaylistService playlistService, TitreService titreService) {
        this.userRepository = userRepository;
        this.playlistService = playlistService;
        this.titreService = titreService;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    public List<User> getAllUsers() {
        List<User> users = new ArrayList<>();
        userRepository.findAll().forEach(users::add);
        return users;
    }
    public User getUserById(Integer id) {
        return userRepository.findById(id).orElseThrow(
                () -> new NotFoundException("Aucun utilisateur trouvé avec l'Id "+id)
        );
    }


    public User addUser(UserDto userDto) {
        return userRepository.save(userDto.toUser());
    }

    public User updateUser(int id, UserDto updatedUserDto) {
        User user = getUserById(id);

        user.setFullname(updatedUserDto.getFullname());
        user.setPrenom(updatedUserDto.getPrenom());
        user.setTelephone(updatedUserDto.getTelephone());
        user.setAge(updatedUserDto.getAge());
        user.setSex(updatedUserDto.getSex());
        user.setUserName(updatedUserDto.getUserName());
        user.setUserEmail(updatedUserDto.getUserEmail());
        if (updatedUserDto.getPassword() != null && !updatedUserDto.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(updatedUserDto.getPassword()));
        }
        user.setRole(updatedUserDto.getRole());

        return userRepository.save(user);
    }


    public User AddNewPlaylistUser(UserPlaylistDto userPlaylistDto){
        User user = getUserById(userPlaylistDto.getUserId());
        Playlist p = new Playlist(null, userPlaylistDto.getNomPlaylist(), new HashSet<>(), user);
        user.getPlaylists().add(p);
        return userRepository.save(user);
    }

    public User deletePlaylistUser(UserPlaylistDto userPlaylistDto) {
        User user = getUserById(userPlaylistDto.getUserId());
        user.getPlaylists().removeIf(p -> {
            if (p.getNom().equals(userPlaylistDto.getNomPlaylist())) {
                p.setUser(null); // bien détacher la relation côté Playlist
                p.getPlaylist_titres().forEach(titre -> playlistService.deleteTitreToPlaylist(titre.getId(), p.getNom()));
                return true;
            }
            return false;
        });
        return userRepository.save(user);
    }

    public User deleteAllPlaylistUser(int userId) {
        User user = getUserById(userId);
        user.getPlaylists().forEach(p -> {
            p.setUser(null);
            p.getPlaylist_titres().forEach(titre -> playlistService.deleteTitreToPlaylist(titre.getId(), p.getNom()));
        });
        user.getPlaylists().clear();
        return userRepository.save(user);
    }

    public User addTitreToSauvegarde(int userId, String titreId) {
        User user = getUserById(userId);
        user.getSauvegardes().add(titreService.getTitreById(titreId));
        return userRepository.save(user);
    }

    public User addTitreToHistorique(int userId, String titreId) {
        User user = getUserById(userId);
        user.getHistoriques().add(titreService.getTitreById(titreId));
        return userRepository.save(user);
    }

    public User deleteTitreToSauvegarde(int userId, String titreId) {
        User user = getUserById(userId);
        user.getSauvegardes().removeIf(t -> t.getId().equals(titreId));
        return userRepository.save(user);
    }
    public User deleteTitreToHistorique(int userId, String titreId) {
        User user = getUserById(userId);
        user.getHistoriques().removeIf(t -> t.getId().equals(titreId));
        return userRepository.save(user);
    }

    public User deleteAllTitreToSauvegarde(int userId) {
        User user = getUserById(userId);
        user.getSauvegardes().clear();
        return userRepository.save(user);
    }

    public User deleteAllTitreToHistorique(int userId) {
        User user = getUserById(userId);
        user.getHistoriques().clear();
        return userRepository.save(user);
    }


    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = userRepository.findByUserName(username);
        if (user == null) {
            throw new UsernameNotFoundException("User not found with username: " + username);
        }
        return new org.springframework.security.core.userdetails.User(
                user.getUserName(),
                user.getPassword(),
                Collections.singletonList(new SimpleGrantedAuthority(user.getRole()))
        );
    }
    public User saveUser(User user) {
        return userRepository.save(user);
    }

}
