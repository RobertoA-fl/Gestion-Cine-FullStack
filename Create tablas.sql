CREATE TABLE Director(
    Id SERIAL PRIMARY KEY, -- SERIAL hace que sea autoincremental
    Name VARCHAR(200) UNIQUE NOT NULL,
    Nationality VARCHAR(100),
    Age INT,
    Active BOOLEAN
);

CREATE TABLE Movies(
    Id SERIAL PRIMARY KEY, 
    Name VARCHAR(100),
    ReleaseYear DATE,
    Gender VARCHAR(50),
    Duration TIME,
    FKDirector VARCHAR(200),
    CONSTRAINT fk_director_name FOREIGN KEY (FKDirector) REFERENCES Director(Name)
);