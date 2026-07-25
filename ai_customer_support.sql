USE ai_customer_support;

SHOW TABLES;

SELECT * FROM User;
SELECT * FROM Customer;
SELECT * FROM Ticket;

INSERT INTO Customer (userId, phone)
VALUES (1, '9876543210');


SELECT * FROM Customer;

INSERT INTO Ticket (customerId, subject, message, category, priority, status)
VALUES (1, 'Login issue', 'Cannot login to system', 'Authentication', 'High', 'Open');

SELECT * FROM Ticket;

SELECT * FROM User;
SELECT * FROM Customer;
SELECT * FROM Ticket;

INSERT INTO Ticket (customerId, subject, message, category, priority, status)
VALUES (1, 'Payment issue', 'Money deducted but not credited', 'Payment', 'High', 'Open');

SELECT * FROM Ticket;

-- Open tickets
SELECT * FROM Ticket WHERE status = 'Open';

-- High priority tickets
SELECT * FROM Ticket WHERE priority = 'High';

-- Total tickets by category
SELECT category, COUNT(*) AS total
FROM Ticket
GROUP BY category;

-- Total tickets by status
SELECT status, COUNT(*) AS total
FROM Ticket
GROUP BY status;

UPDATE Ticket
SET status = 'Closed'
WHERE ticketId = 1;

SELECT
    t.ticketId,
    u.name,
    t.subject,
    t.priority,
    t.status
FROM Ticket t
JOIN Customer c ON t.customerId = c.customerId
JOIN User u ON c.userId = u.userId;
