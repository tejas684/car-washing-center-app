-- Seed Data for SparkleWash

USE sparklewash;

-- Insert Services
INSERT INTO services (id, name, description, base_price, duration, features) VALUES
('svc-1', 'Basic Wash', 'Quick exterior wash with basic cleaning', 299.00, 30, '["Exterior wash", "Rinse & dry", "Tire cleaning", "Window cleaning"]'),
('svc-2', 'Standard Wash', 'Complete wash with interior vacuum', 499.00, 45, '["Everything in Basic", "Interior vacuum", "Dashboard wipe", "Air freshener"]'),
('svc-3', 'Premium Wash', 'Full detailing with wax polish', 799.00, 60, '["Everything in Standard", "Wax polish", "Leather conditioning", "Engine cleaning"]'),
('svc-4', 'Ultimate Wash', 'Complete car spa treatment', 1299.00, 90, '["Everything in Premium", "Ceramic coating", "Headlight restoration", "Full interior detailing"]');

-- Insert Admin User (password: admin123)
INSERT INTO users (id, name, email, password, phone, role) VALUES
('usr-admin-1', 'Admin', 'admin@sparklewash.com', '$2a$10$XQxBtCQzKfQzR8F1Z1Z1ZeYqYqYqYqYqYqYqYqYqYqYqYqYqYqYq', '9876543210', 'admin');

-- Insert Staff Users (password: staff123)
INSERT INTO users (id, name, email, password, phone, role) VALUES
('usr-staff-1', 'Ravi Kumar', 'ravi@sparklewash.com', '$2a$10$XQxBtCQzKfQzR8F1Z1Z1ZeYqYqYqYqYqYqYqYqYqYqYqYqYqYqYq', '9876543211', 'staff'),
('usr-staff-2', 'Amit Singh', 'amit@sparklewash.com', '$2a$10$XQxBtCQzKfQzR8F1Z1Z1ZeYqYqYqYqYqYqYqYqYqYqYqYqYqYqYq', '9876543212', 'staff'),
('usr-staff-3', 'Suresh Patil', 'suresh@sparklewash.com', '$2a$10$XQxBtCQzKfQzR8F1Z1Z1ZeYqYqYqYqYqYqYqYqYqYqYqYqYqYqYq', '9876543213', 'staff');

-- Insert Demo Customer (password: user123)
INSERT INTO users (id, name, email, password, phone, role) VALUES
('usr-cust-1', 'Rahul Sharma', 'rahul@example.com', '$2a$10$XQxBtCQzKfQzR8F1Z1Z1ZeYqYqYqYqYqYqYqYqYqYqYqYqYqYqYq', '9876543214', 'customer');

-- Insert Demo Vehicle
INSERT INTO vehicles (id, user_id, make, model, number, type) VALUES
('veh-1', 'usr-cust-1', 'Maruti', 'Swift', 'MH12AB1234', 'hatchback');
