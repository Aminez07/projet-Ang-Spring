package music.space.inf1013j3.controller;

import music.space.inf1013j3.DTO.TitreUploadDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.InputStreamResource;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import music.space.inf1013j3.DTO.TitreDto;
import music.space.inf1013j3.model.Titre;
import music.space.inf1013j3.service.TitreService;
import org.springframework.web.multipart.MultipartFile;

//@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/Music-Space/titres")
public class TitreController {

    @Autowired
    private TitreService titreService;

    @GetMapping
    public Iterable<Titre> getAllTitres() {
        return titreService.getAllTitres();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Titre> getTitreById(@PathVariable String id) {
        Titre titreSave = titreService.getTitreById(id);
        return ResponseEntity.ok(titreSave);
    }

    @GetMapping("/artist/{name}")
    public Iterable<Titre> getTitreByArtist(@PathVariable String name) {
        return titreService.getAllTitreByArtist(name);
    }

    @PostMapping
    public ResponseEntity<Titre> createTitre(@RequestBody TitreDto titre) {
        System.out.println("dans controller " + titre);
        Titre titreSave = titreService.addTitre(titre);
        return ResponseEntity.ok(titreSave);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Titre> updateTitre(@PathVariable String id,
            @RequestBody TitreDto titre) {
        Titre titreUpdate = titreService.updateTitre(id, titre);
        return ResponseEntity.ok(titreUpdate);
    }


    @DeleteMapping("/{id}")
    public void deleteTitre(@PathVariable String id) {
        System.out.println("dans controller delete " + id);
        titreService.deleteTitre(id);
    }

    @PostMapping("/upload")
    public ResponseEntity<String> uploadFile(@ModelAttribute TitreUploadDto titreUploadDto) {
        String filePath = titreService.uploadFile(titreUploadDto.getFile());
        return ResponseEntity.ok(filePath);
    }

    @GetMapping("play-titre")
    public ResponseEntity<InputStreamResource> playTitre(@RequestParam String url){
        Resource resource = titreService.playTitre(url);
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .body(new InputStreamResource(resource));
    }
}

