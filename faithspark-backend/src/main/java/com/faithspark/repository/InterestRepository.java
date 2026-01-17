package com.faithspark.repository;

import com.faithspark.model.Interest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface InterestRepository extends JpaRepository<Interest, UUID> {

    List<Interest> findByCategory(String category);

    boolean existsByName(String name);
}
