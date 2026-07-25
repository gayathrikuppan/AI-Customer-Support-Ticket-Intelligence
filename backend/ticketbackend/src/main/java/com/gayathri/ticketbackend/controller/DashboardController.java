package com.gayathri.ticketbackend.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gayathri.ticketbackend.repository.TicketRepository;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    @Autowired
    private TicketRepository ticketRepository;

    @GetMapping("/api/dashboard")
    public Map<String, Long> getDashboardData() {

        Map<String, Long> data = new HashMap<>();

        data.put("totalTickets", ticketRepository.count());
        data.put("openTickets", ticketRepository.countByStatus("Open"));
        data.put("inProgressTickets", ticketRepository.countByStatus("In Progress"));
        data.put("closedTickets", ticketRepository.countByStatus("Closed"));

        return data;
    }
}