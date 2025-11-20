-- This file represents the database structure being targeted by the login query.
-- The login query in script.js expects a table named 'users'.

-- Create the users table
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    -- In a real system, the password would be hashed (e.g., using bcrypt),
    -- but for this conceptual demo, we keep it simple for illustration.
    password VARCHAR(255) NOT NULL,
    is_admin BOOLEAN DEFAULT FALSE
);

-- Insert some example data
INSERT INTO users (username, password, is_admin) VALUES
('admin', 'adminpass123', TRUE), -- The target account for an attacker
('jane_doe', 'securepass789', FALSE),
('guest', 'guest', FALSE);

-- The vulnerable query is SELECT * FROM users WHERE username = '...' AND password = '...';
