CREATE DATABASE platforma_ndihma;
USE platforma_ndihma;

CREATE TABLE familjet (
    id INT AUTO_INCREMENT PRIMARY KEY,
    emri VARCHAR(100) NOT NULL,
    qyteti VARCHAR(80) NOT NULL,
    pershkrimi TEXT NOT NULL,
    data_regjistrimit DATE NOT NULL
);

CREATE TABLE donatoret (
    id INT AUTO_INCREMENT PRIMARY KEY,
    emri VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    telefoni VARCHAR(30)
);

CREATE TABLE kategorite (
    id INT AUTO_INCREMENT PRIMARY KEY,
    emri VARCHAR(80) NOT NULL UNIQUE,
    pershkrimi VARCHAR(255)
);

CREATE TABLE ndihmat (
    id INT AUTO_INCREMENT PRIMARY KEY,
    familja_id INT NOT NULL,
    donatori_id INT NOT NULL,
    kategoria_id INT NOT NULL,
    shuma DECIMAL(10,2) NOT NULL,
    data_ndihmes DATE NOT NULL,
    pershkrimi VARCHAR(255),

    CONSTRAINT fk_familja
        FOREIGN KEY (familja_id)
        REFERENCES familjet(id),

    CONSTRAINT fk_donatori
        FOREIGN KEY (donatori_id)
        REFERENCES donatoret(id),

    CONSTRAINT fk_kategoria
        FOREIGN KEY (kategoria_id)
        REFERENCES kategorite(id),

    CONSTRAINT chk_shuma
        CHECK (shuma >= 0)
);