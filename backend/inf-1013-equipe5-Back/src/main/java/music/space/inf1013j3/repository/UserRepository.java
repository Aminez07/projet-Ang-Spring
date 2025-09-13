package music.space.inf1013j3.repository;

import music.space.inf1013j3.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.CrudRepository;

public interface UserRepository extends CrudRepository<User, Integer> {
    User findByUserEmail(String userEmail);
    User findByUserName(String userName);
}
