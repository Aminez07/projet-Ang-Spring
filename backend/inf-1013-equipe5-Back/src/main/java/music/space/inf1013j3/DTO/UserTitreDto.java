package music.space.inf1013j3.DTO;

public class UserTitreDto {
    private int userId;
    private String titreId;

    public UserTitreDto() {
    }

    public UserTitreDto(int userId, String titreId) {
        this.userId = userId;
        this.titreId = titreId;
    }

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public String getTitreId() {
        return titreId;
    }

    public void setTitreId(String titreId) {
        this.titreId = titreId;
    }
}
