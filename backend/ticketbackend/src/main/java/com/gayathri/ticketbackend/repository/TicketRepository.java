package com.gayathri.ticketbackend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.gayathri.ticketbackend.entity.Ticket;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, Integer> {

    // Dashboard Count
    long countByStatus(String status);

    // Search Ticket
    List<Ticket> findBySubjectContainingIgnoreCase(String subject);

    // Filter Ticket
    List<Ticket> findByStatus(String status);

    // Recent 5 Tickets
    List<Ticket> findTop5ByOrderByIdDesc();

    // Category Count (Bar Chart)
    @Query("SELECT t.category, COUNT(t) FROM Ticket t GROUP BY t.category")
    List<Object[]> getCategoryCount();

}