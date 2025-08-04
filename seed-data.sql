-- Insert sample drivers
INSERT INTO drivers (name, photo_url, mobile, home_address, license_number) VALUES
('মোহাম্মদ রহিম', '/placeholder.svg?height=100&width=100', '+৮৮০১৭১২৩৪৫৬৭৮', 'মিরপুর, ঢাকা', 'DL001234'),
('আব্দুল করিম', '/placeholder.svg?height=100&width=100', '+৮৮০১৮১২৩৪৫৬৭৮', 'উত্তরা, ঢাকা', 'DL001235'),
('মোহাম্মদ আলী', '/placeholder.svg?height=100&width=100', '+৮৮০১৯১২৩৪৫৬৭৮', 'গুলশান, ঢাকা', 'DL001236'),
('আব্দুর রহমান', '/placeholder.svg?height=100&width=100', '+৮৮০১৬১২৩৪৫৬৭৮', 'ধানমন্ডি, ঢাকা', 'DL001237');

-- Insert sample vehicles
INSERT INTO vehicles (vehicle_number, vehicle_type, route_from, route_to, driver_id) VALUES
('ঢাকা-মেট্রো-গ-১২-৩৪৫৬', 'CNG', 'বান্দেরহাট', 'দত্তবাড়ি রোড', 1),
('ঢাকা-মেট্রো-খ-৯৮-৭৬৫৪', 'CNG', 'দত্তবাড়ি রোড', 'বান্দেরহাট', 2),
('ঢাকা-মেট্রো-ঘ-৫৫-৮৮৯৯', 'CNG', 'মিরপুর', 'মতিঝিল', 3),
('ঢাকা-মেট্রো-চ-৭৭-১১২২', 'CNG', 'উত্তরা', 'সদরঘাট', 4);

-- Insert sample routes
INSERT INTO routes (route_name, start_location, end_location, distance_km, estimated_duration_minutes) VALUES
('বান্দেরহাট - দত্তবাড়ি রোড', 'বান্দেরহাট', 'দত্তবাড়ি রোড', 15.5, 45),
('দত্তবাড়ি রোড - বান্দেরহাট', 'দত্তবাড়ি রোড', 'বান্দেরহাট', 15.5, 45),
('মিরপুর - মতিঝিল', 'মিরপুর', 'মতিঝিল', 18.2, 55),
('উত্তরা - সদরঘাট', 'উত্তরা', 'সদরঘাট', 22.8, 65);

-- Insert sample schedules for today
INSERT INTO schedules (vehicle_id, scheduled_time, status, schedule_date) VALUES
(1, '08:30:00', 'running', CURRENT_DATE),
(2, '09:15:00', 'scheduled', CURRENT_DATE),
(3, '07:45:00', 'completed', CURRENT_DATE),
(4, '10:00:00', 'scheduled', CURRENT_DATE),
(1, '14:30:00', 'scheduled', CURRENT_DATE),
(2, '15:15:00', 'scheduled', CURRENT_DATE),
(3, '16:45:00', 'scheduled', CURRENT_DATE),
(4, '17:30:00', 'scheduled', CURRENT_DATE);
