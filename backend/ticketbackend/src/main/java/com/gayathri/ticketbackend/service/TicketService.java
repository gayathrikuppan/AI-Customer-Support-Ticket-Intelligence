package com.gayathri.ticketbackend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.gayathri.ticketbackend.entity.Ticket;
import com.gayathri.ticketbackend.repository.TicketRepository;

@Service
public class TicketService {

    @Autowired
    private TicketRepository ticketRepository;

    // Create Ticket
    public Ticket createTicket(Ticket ticket) {

        // AI Category Prediction
        String subject = ticket.getSubject().toLowerCase();

        if (subject.contains("login")) {
            ticket.setCategory("Login");
        } else if (subject.contains("payment")) {
            ticket.setCategory("Payment");
        } else if (subject.contains("password")) {
            ticket.setCategory("Account");
        } else if (subject.contains("network")) {
            ticket.setCategory("Network");
        } else {
            ticket.setCategory("General");
        }

        // AI Sentiment Prediction
        String description = ticket.getDescription().toLowerCase();

        if (description.contains("unable")
                || description.contains("error")
                || description.contains("failed")) {

            ticket.setSentiment("Negative");

        } else if (description.contains("good")
                || description.contains("thanks")) {

            ticket.setSentiment("Positive");

        } else {

            ticket.setSentiment("Neutral");
        }

        // Default Priority
        if (ticket.getPriority() == null || ticket.getPriority().isEmpty()) {
            ticket.setPriority("Medium");
        }

        // Default Status
        if (ticket.getStatus() == null || ticket.getStatus().isEmpty()) {
            ticket.setStatus("Open");
        }

        // Default Resolution Time
        if (ticket.getResolutionTime() == null) {
            ticket.setResolutionTime(0);
        }

        return ticketRepository.save(ticket);
    }

    // Get All Tickets
    public List<Ticket> getAllTickets() {
        return ticketRepository.findAll();
    }

    // Search Tickets
    public List<Ticket> searchTickets(String keyword) {
        return ticketRepository.findBySubjectContainingIgnoreCase(keyword);
    }

    // Filter Tickets
    public List<Ticket> filterTickets(String status) {
        return ticketRepository.findByStatus(status);
    }

    // Recent Tickets
    public List<Ticket> getRecentTickets() {
        return ticketRepository.findTop5ByOrderByIdDesc();
    }

    // Category Count (Bar Chart)
    public List<Object[]> getCategoryCount() {
        return ticketRepository.getCategoryCount();
    }

    // Update Ticket
    public Ticket updateTicket(int id, Ticket ticket) {

        System.out.println("Update API Called");

        Ticket existingTicket = ticketRepository.findById(id).orElse(null);

        if (existingTicket == null) {
            return null;
        }

        existingTicket.setSubject(ticket.getSubject());
        existingTicket.setDescription(ticket.getDescription());

        // AI Category Prediction
        String subject = ticket.getSubject().toLowerCase();

        if (subject.contains("login")) {
            existingTicket.setCategory("Login");
        } else if (subject.contains("payment")) {
            existingTicket.setCategory("Payment");
        } else if (subject.contains("password")) {
            existingTicket.setCategory("Account");
        } else if (subject.contains("network")) {
            existingTicket.setCategory("Network");
        } else {
            existingTicket.setCategory("General");
        }

        // AI Sentiment Prediction
        String description = ticket.getDescription().toLowerCase();

        if (description.contains("unable")
                || description.contains("error")
                || description.contains("failed")) {

            existingTicket.setSentiment("Negative");

        } else if (description.contains("good")
                || description.contains("thanks")) {

            existingTicket.setSentiment("Positive");

        } else {

            existingTicket.setSentiment("Neutral");
        }

        if (ticket.getPriority() == null || ticket.getPriority().isEmpty()) {
            existingTicket.setPriority("Medium");
        } else {
            existingTicket.setPriority(ticket.getPriority());
        }

        if (ticket.getStatus() == null || ticket.getStatus().isEmpty()) {
            existingTicket.setStatus("Open");
        } else {
            existingTicket.setStatus(ticket.getStatus());
        }

        // Resolution Time
        if (ticket.getResolutionTime() == null) {
            existingTicket.setResolutionTime(0);
        } else {
            existingTicket.setResolutionTime(ticket.getResolutionTime());
        }

        return ticketRepository.save(existingTicket);
    }

    // Delete Ticket
    public void deleteTicket(int id) {
        ticketRepository.deleteById(id);
    }
}