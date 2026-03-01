package com.groupeout.repository;

import com.groupeout.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    @Query("SELECT u FROM User u JOIN u.interests i WHERE i IN :interests AND u.id != :userId AND u.city = :city")
    List<User> findBySharedInterestsAndCity(@Param("interests") java.util.Set<com.groupeout.model.Sport> interests,
            @Param("city") String city,
            @Param("userId") Long userId);

    @Query("SELECT u FROM User u JOIN u.interests i WHERE i IN :interests AND u.id != :userId")
    List<User> findBySharedInterests(@Param("interests") java.util.Set<com.groupeout.model.Sport> interests,
            @Param("userId") Long userId);
}
