package music.space.inf1013j3.DTO;

import music.space.inf1013j3.model.Playlist;
import music.space.inf1013j3.model.Titre;
import music.space.inf1013j3.model.User;

import java.util.ArrayList;

public class UserDto {
    private String fullname;
    private String prenom;
    private Long telephone;
    private int age;
    private String sex;
    private String userName;
    private String userEmail;
    private String password;
    private String role;

    public User toUser(){
        return new User(
            fullname,
            prenom,
                telephone,
                age,
                sex,
                userName,
                userEmail,
                password,
                role,
                "",
                new ArrayList<Titre>(),
                new ArrayList<Titre>(),
                new ArrayList<Playlist>()

        );
    }
    public static UserDto fromUser(User user) {
        UserDto dto = new UserDto();
        dto.setFullname(user.getFullname());
        dto.setPrenom(user.getPrenom());
        dto.setTelephone(user.getTelephone());
        dto.setAge(user.getAge());
        dto.setSex(user.getSex());
        dto.setUserName(user.getUserName());
        dto.setUserEmail(user.getUserEmail());
        dto.setPassword(user.getPassword());
        dto.setRole(user.getRole());
        return dto;
    }

    @Override
    public String toString() {
        return "UserDto{" +
                "fullname='" + fullname + '\'' +
                ", prenom='" + prenom + '\'' +
                ", telephone=" + telephone +
                ", age=" + age +
                ", sex='" + sex + '\'' +
                ", userName='" + userName + '\'' +
                ", userEmail='" + userEmail + '\'' +
                ", password='" + password + '\'' +
                ", role='" + role + '\'' +
                '}';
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
}



