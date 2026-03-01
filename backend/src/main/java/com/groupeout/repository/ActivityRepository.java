package com.groupeout.repository;

import com.groupeout.model.Activity;
import com.groupeout.model.ActivityStatus;
import com.groupeout.model.Sport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ActivityRepository extends JpaRepository<Activity, Long> {
    List<Activity> findByStatusOrderByDateTimeAsc(ActivityStatus status);

    List<Activity> findBySportAndStatusOrderByDateTimeAsc(Sport sport, ActivityStatus status);

    @Query("SELECT a FROM Activity a WHERE a.status = :status AND a.city = :city ORDER BY a.dateTime ASC")
    List<Activity> findByCityAndStatus(@Param("city") String city, @Param("status") ActivityStatus status);

    @Query("SELECT a FROM Activity a WHERE a.sport = :sport AND a.status = :status AND a.city = :city ORDER BY a.dateTime ASC")
    List<Activity> findBySportAndCityAndStatus(@Param("sport") Sport sport, @Param("city") String city,
            @Param("status") ActivityStatus status);

    List<Activity> findByCreatorIdOrderByCreatedAtDesc(Long creatorId);

    @Query("SELECT a FROM Activity a JOIN a.participants p WHERE p.id = :userId ORDER BY a.dateTime ASC")
    List<Activity> findByParticipantId(@Param("userId") Long userId);
}
