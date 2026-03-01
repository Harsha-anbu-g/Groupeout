package com.groupeout.config;

import com.groupeout.model.Activity;
import com.groupeout.model.ActivityStatus;
import com.groupeout.model.Sport;
import com.groupeout.model.User;
import com.groupeout.repository.ActivityRepository;
import com.groupeout.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Set;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ActivityRepository activityRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, ActivityRepository activityRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.activityRepository = activityRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        // Create demo users
        User user1 = new User("Alex Johnson", "alex@demo.com", passwordEncoder.encode("password"));
        user1.setCity("New York");
        user1.setArea("Manhattan");
        user1.setBio("Love chess and outdoor sports! Always looking for new players.");
        user1.setInterests(Set.of(Sport.CHESS, Sport.CRICKET, Sport.BADMINTON));
        user1 = userRepository.save(user1);

        User user2 = new User("Sarah Miller", "sarah@demo.com", passwordEncoder.encode("password"));
        user2.setCity("New York");
        user2.setArea("Brooklyn");
        user2.setBio("Basketball enthusiast and weekend cyclist.");
        user2.setInterests(Set.of(Sport.BASKETBALL, Sport.CYCLING, Sport.CHESS));
        user2 = userRepository.save(user2);

        User user3 = new User("Raj Patel", "raj@demo.com", passwordEncoder.encode("password"));
        user3.setCity("New York");
        user3.setArea("Queens");
        user3.setBio("Cricket fanatic! Also enjoy badminton on weekends.");
        user3.setInterests(Set.of(Sport.CRICKET, Sport.BADMINTON, Sport.FOOTBALL));
        user3 = userRepository.save(user3);

        User user4 = new User("Emily Chen", "emily@demo.com", passwordEncoder.encode("password"));
        user4.setCity("New York");
        user4.setArea("Manhattan");
        user4.setBio("Tennis player looking for doubles partners.");
        user4.setInterests(Set.of(Sport.TENNIS, Sport.BADMINTON, Sport.RUNNING));
        user4 = userRepository.save(user4);

        // Create demo activities
        Activity a1 = new Activity();
        a1.setTitle("Chess Match at Central Park");
        a1.setDescription("Looking for a chess partner for a casual afternoon game. All skill levels welcome!");
        a1.setSport(Sport.CHESS);
        a1.setLocation("Central Park, near the chess tables");
        a1.setCity("New York");
        a1.setDateTime(LocalDateTime.now().plusDays(2).withHour(14).withMinute(0));
        a1.setMaxPlayers(2);
        a1.setCreator(user1);
        a1.getParticipants().add(user1);
        a1.setStatus(ActivityStatus.OPEN);
        activityRepository.save(a1);

        Activity a2 = new Activity();
        a2.setTitle("Weekend Cricket - Need 6 More Players!");
        a2.setDescription(
                "Organizing a friendly cricket match this weekend. We have 5 players and need 6 more for a full game.");
        a2.setSport(Sport.CRICKET);
        a2.setLocation("Prospect Park Cricket Ground");
        a2.setCity("New York");
        a2.setDateTime(LocalDateTime.now().plusDays(5).withHour(10).withMinute(0));
        a2.setMaxPlayers(11);
        a2.setCreator(user3);
        a2.getParticipants().add(user3);
        a2.getParticipants().add(user1);
        a2.setStatus(ActivityStatus.OPEN);
        activityRepository.save(a2);

        Activity a3 = new Activity();
        a3.setTitle("Badminton Doubles - 1 Spot Left");
        a3.setDescription("Need one more player for badminton doubles! We play every Thursday evening.");
        a3.setSport(Sport.BADMINTON);
        a3.setLocation("Brooklyn Sports Center");
        a3.setCity("New York");
        a3.setDateTime(LocalDateTime.now().plusDays(3).withHour(18).withMinute(30));
        a3.setMaxPlayers(4);
        a3.setCreator(user4);
        a3.getParticipants().add(user4);
        a3.getParticipants().add(user3);
        a3.getParticipants().add(user1);
        a3.setStatus(ActivityStatus.OPEN);
        activityRepository.save(a3);

        Activity a4 = new Activity();
        a4.setTitle("Morning Basketball Pickup Game");
        a4.setDescription("Casual 5v5 basketball game. Come have fun!");
        a4.setSport(Sport.BASKETBALL);
        a4.setLocation("Rucker Park");
        a4.setCity("New York");
        a4.setDateTime(LocalDateTime.now().plusDays(1).withHour(8).withMinute(0));
        a4.setMaxPlayers(10);
        a4.setCreator(user2);
        a4.getParticipants().add(user2);
        a4.setStatus(ActivityStatus.OPEN);
        activityRepository.save(a4);

        System.out.println("✅ Demo data seeded: 4 users and 4 activities");
    }
}
