USE platforma_ndihma;

INSERT INTO familjet
(emri, qyteti, pershkrimi, data_regjistrimit)
VALUES
('Familja A', 'Prishtinë', 'Ka nevojë për ushqim.', '2026-01-10'),
('Familja B', 'Prizren', 'Ka nevojë për veshmbathje.', '2026-01-12'),
('Familja C', 'Pejë', 'Ka nevojë për ndihmë financiare.', '2026-01-15'),
('Familja D', 'Gjakovë', 'Ka nevojë për pajisje shkollore.', '2026-01-18'),
('Familja E', 'Ferizaj', 'Ka nevojë për produkte higjienike.', '2026-01-20');

INSERT INTO donatoret
(emri, email, telefoni)
VALUES
('Donatori A', 'donatori.a@example.com', '044111111'),
('Donatori B', 'donatori.b@example.com', '044222222'),
('Donatori C', 'donatori.c@example.com', '044333333'),
('Donatori D', 'donatori.d@example.com', '044444444'),
('Donatori E', 'donatori.e@example.com', '044555555');

INSERT INTO kategorite
(emri, pershkrimi)
VALUES
('Ushqim', 'Produkte ushqimore bazë.'),
('Veshmbathje', 'Rroba dhe këpucë.'),
('Ndihmë financiare', 'Mbështetje financiare.'),
('Pajisje shkollore', 'Materiale për shkollë.'),
('Higjienë', 'Produkte higjienike.');

INSERT INTO ndihmat
(familja_id, donatori_id, kategoria_id, shuma, data_ndihmes, pershkrimi)
VALUES
(1, 1, 1, 25.00, '2026-02-01', 'Ndihmë për ushqim.'),
(2, 2, 2, 15.00, '2026-02-02', 'Ndihmë për veshmbathje.'),
(3, 3, 3, 50.00, '2026-02-03', 'Mbështetje financiare.'),
(4, 4, 4, 20.00, '2026-02-04', 'Materiale shkollore.'),
(5, 5, 5, 10.00, '2026-02-05', 'Produkte higjienike.');