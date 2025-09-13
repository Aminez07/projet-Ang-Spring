package music.space.inf1013j3.DTO;

import org.springframework.web.multipart.MultipartFile;

public class TitreUploadDto {
    private MultipartFile file;

    public TitreUploadDto() {
    }

    public TitreUploadDto(MultipartFile file) {
        this.file = file;
    }

    public MultipartFile getFile() {
        return file;
    }

    public void setFile(MultipartFile file) {
        this.file = file;
    }
}
