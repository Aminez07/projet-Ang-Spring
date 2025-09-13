package music.space.inf1013j3.DTO;


public class UserPlaylistDto {
    private int userId;
    private String nomPlaylist;

    public UserPlaylistDto(int userId, String nomPlaylist) {
        this.userId = userId;
        this.nomPlaylist = nomPlaylist;
    }

    public UserPlaylistDto() {
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public void setNomPlaylist(String nomPlaylist) {
        this.nomPlaylist = nomPlaylist;
    }

    public int getUserId() {
        return userId;
    }

    public String getNomPlaylist() {
        return nomPlaylist;
    }
}
