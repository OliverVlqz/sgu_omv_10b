package mx.edu.utez.sgu_omv_back.model;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface UserRepository  extends JpaRepository<User,Long> {
    List<User> findByFullName(String fullName);
    User save(User user);
    Optional<User> findById(Long id);

    @Modifying
    @Query(value = "DELETE FROM users WHERE id = ?1", nativeQuery = true)
    void deleteById(Long id);
}
