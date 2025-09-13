package music.space.inf1013j3.DTO;

public class TitrePlaylistDto {
    private String titreId;
    private String playlistName;

    public TitrePlaylistDto() {
    }

    public TitrePlaylistDto(String titreId, String playlistName) {
        this.titreId = titreId;
        this.playlistName = playlistName;
    }

    public String getTitreId() {
        return titreId;
    }

    public void setTitreId(String titreId) {
        this.titreId = titreId;
    }

    public String getPlaylistName() {
        return playlistName;
    }

    public void setPlaylistName(String playlistName) {
        this.playlistName = playlistName;
    }
}
