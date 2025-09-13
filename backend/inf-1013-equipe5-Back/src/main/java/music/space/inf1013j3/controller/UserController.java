package music.space.inf1013j3.controller;

import music.space.inf1013j3.DTO.UserDto;
import music.space.inf1013j3.DTO.UserPlaylistDto;
import music.space.inf1013j3.DTO.UserTitreDto;
import music.space.inf1013j3.model.Playlist;
import music.space.inf1013j3.model.Titre;
import music.space.inf1013j3.model.User;
import music.space.inf1013j3.service.CustomUserDetailsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

//@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/Music-Space/users")
public class UserController {

    @Autowired
     private CustomUserDetailsService customUserDetailsService;


    @GetMapping
    public List<User> getAllUsers() {
        return customUserDetailsService.getAllUsers();
    }

    @GetMapping("/hello")
    public ResponseEntity<String> sayHello(Authentication authentication) {
        return ResponseEntity.ok("Bienvenue " + authentication.getName() + " dans l’espace sécurisé !");
    }

    @GetMapping("/{id}")
    public  User getUserById(@PathVariable int id) {
        return customUserDetailsService.getUserById(id);
    }


    @PostMapping
    public User addUser(@RequestBody UserDto userDto) {
        //System.out.println(userDto);
        return customUserDetailsService.addUser(userDto);
    }

    @PutMapping("add-playlist")
    public User addPlaylistToUser(@RequestBody UserPlaylistDto userPlaylistDto) {
        return  customUserDetailsService.AddNewPlaylistUser(userPlaylistDto);
    }

    @PutMapping("delete-playlist")
    public User deletePlaylistToUser(@RequestBody UserPlaylistDto userPlaylistDto) {
        return customUserDetailsService.deletePlaylistUser(userPlaylistDto);
    }

    @PutMapping("all-playlist/{userId}")
    public  User deleteAllPlaylistUser(@PathVariable int userId) {
        return customUserDetailsService.deleteAllPlaylistUser(userId);
    }

    @PutMapping("add-sauvegarde/{userId}")
    public User addTitreToSauvegarde(@PathVariable int userId, @RequestBody UserTitreDto userTitreDto) {
        return  customUserDetailsService.addTitreToSauvegarde(userId, userTitreDto.getTitreId());
    }

    @PutMapping("add-historique/{userId}")
    public User addTitreToHistorique(@PathVariable int userId, @RequestBody UserTitreDto userTitreDto) {
        return  customUserDetailsService.addTitreToHistorique(userId, userTitreDto.getTitreId());
    }

    @PutMapping("delete-sauvegarde/{userId}")
    public User deleteTitreToSauvegarde(@PathVariable int userId, @RequestBody UserTitreDto userTitreDto) {
        return  customUserDetailsService.deleteTitreToSauvegarde(userId, userTitreDto.getTitreId());
    }

    @PutMapping("delete-historique/{userId}")
    public User deleteTitreToHistorique(@PathVariable int userId, @RequestBody UserTitreDto userTitreDto) {
        return  customUserDetailsService.deleteTitreToHistorique(userId, userTitreDto.getTitreId());
    }

    @PutMapping("all-sauvegarde/{userId}")
    public User addTitreToSauvegarde(@PathVariable int userId) {
        return  customUserDetailsService.deleteAllTitreToSauvegarde(userId);
    }

    @PutMapping("all-historique/{userId}")
    public User deleteTitreToHistorique(@PathVariable int userId) {
        return  customUserDetailsService.deleteAllTitreToHistorique(userId);
    }
    @PutMapping("/{id}")
    public ResponseEntity<UserDto> updateUser(@PathVariable int id, @RequestBody UserDto userDto) {
        User updated = customUserDetailsService.updateUser(id, userDto);
        return ResponseEntity.ok(UserDto.fromUser(updated));
    }




}
