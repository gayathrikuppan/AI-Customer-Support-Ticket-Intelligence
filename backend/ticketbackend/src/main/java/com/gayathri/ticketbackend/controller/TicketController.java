package com.gayathri.ticketbackend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gayathri.ticketbackend.entity.Ticket;
import com.gayathri.ticketbackend.service.TicketService;

@RestController
@RequestMapping("/api/tickets")
@CrossOrigin(origins = "http://localhost:5173")
public class TicketController {

    @Autowired
    private TicketService ticketService;

    // Create Ticket
    @PostMapping
    public Ticket createTicket(@RequestBody Ticket ticket) {
        return ticketService.createTicket(ticket);
    }

    // Get All Tickets
    @GetMapping
    public List<Ticket> getAllTickets() {
        return ticketService.getAllTickets();
    }

    // Search Tickets
    @GetMapping("/search/{keyword}")
    public List<Ticket> searchTickets(@PathVariable String keyword) {
        return ticketService.searchTickets(keyword);
    }

    // Filter Tickets
    @GetMapping("/filter/{status}")
    public List<Ticket> filterTickets(@PathVariable String status) {
        return ticketService.filterTickets(status);
    }

    // ✅ Recent Tickets
    @GetMapping("/recent")
    public List<Ticket> getRecentTickets() {
        return ticketService.getRecentTickets();
    }

    // Category Count (Bar Chart)
    @GetMapping("/category-count")
    public List<Object[]> getCategoryCount() {
    return ticketService.getCategoryCount();
   }

    // Update Ticket
    @PutMapping("/{id}")
    public Ticket updateTicket(@PathVariable int id, @RequestBody Ticket ticket) {
        return ticketService.updateTicket(id, ticket);
    }

    // Delete Ticket
    @DeleteMapping("/{id}")
    public String deleteTicket(@PathVariable int id) {
        ticketService.deleteTicket(id);
        return "Ticket Deleted Successfully";
    }
}