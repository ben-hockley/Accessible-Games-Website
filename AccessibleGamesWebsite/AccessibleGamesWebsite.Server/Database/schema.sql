CREATE DATABASE IF NOT EXISTS AccessibleGamesDB;

USE AccessibleGamesDB;

CREATE TABLE IF NOT EXISTS Users (
    UserID INT AUTO_INCREMENT PRIMARY KEY,
    FirstName VARCHAR(50) NOT NULL,
    Surname VARCHAR(50) NOT NULL,
    Username VARCHAR(50) NOT NULL UNIQUE,
    Email VARCHAR(100) NOT NULL UNIQUE,
    PasswordHash VARCHAR(255) NOT NULL,
    CONSTRAINT chk_email CHECK (Email LIKE '%@%.%')
);

CREATE TABLE IF NOT EXISTS Accessibilities (
    AccessibilityID INT AUTO_INCREMENT PRIMARY KEY,
    AccessibilityTitle VARCHAR(100) NOT NULL,
    AccessibilityDescription TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Categories (
    CategoryID INT AUTO_INCREMENT PRIMARY KEY,
    CategoryTitle VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS Games (
    GameID INT AUTO_INCREMENT PRIMARY KEY,
    GameName VARCHAR(100) NOT NULL,
    Description TEXT NOT NULL,
    Genre VARCHAR(50) NOT NULL,
    ReleaseDate DATE NOT NULL,
    AccessibilityID INT NOT NULL,
    CategoryID INT NOT NULL,
    FOREIGN KEY (AccessibilityID) REFERENCES Accessibilities(AccessibilityID) ON DELETE RESTRICT,
    FOREIGN KEY (CategoryID) REFERENCES Categories(CategoryID) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS Reviews (
    ReviewID INT AUTO_INCREMENT PRIMARY KEY,
    ReviewTitle VARCHAR(100) NOT NULL,
    ReviewDescription TEXT NOT NULL,
    Rating INT NOT NULL,
    ReviewDate DATE NOT NULL,
    UserID INT NOT NULL,
    GameID INT NOT NULL,
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE,
    FOREIGN KEY (GameID) REFERENCES Games(GameID) ON DELETE CASCADE,
    CONSTRAINT chk_rating CHECK (Rating >= 1 AND Rating <= 5)
);

CREATE TABLE IF NOT EXISTS Favourites (
    FavouriteID INT AUTO_INCREMENT PRIMARY KEY,
    UserID INT NOT NULL,
    GameID INT NOT NULL,
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE,
    FOREIGN KEY (GameID) REFERENCES Games(GameID) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_username ON Users(Username);
CREATE INDEX IF NOT EXISTS idx_users_email ON Users(Email);

CREATE INDEX IF NOT EXISTS idx_game_name ON Games(GameName);
CREATE INDEX IF NOT EXISTS idx_genre ON Games(Genre);
CREATE INDEX IF NOT EXISTS idx_release_date ON Games(ReleaseDate);
CREATE INDEX IF NOT EXISTS idx_accessibility_id ON Games(AccessibilityID);
CREATE INDEX IF NOT EXISTS idx_category_id ON Games(CategoryID);

CREATE INDEX IF NOT EXISTS idx_reviews_userID ON Reviews(UserID);
CREATE INDEX IF NOT EXISTS idx_reviews_gameID ON Reviews(GameID);
CREATE INDEX IF NOT EXISTS idx_reviews_rating ON Reviews(Rating);
CREATE INDEX IF NOT EXISTS idx_reviews_reviewDate ON Reviews(ReviewDate);

CREATE INDEX IF NOT EXISTS idx_favourites_userID ON Favourites(UserID);
CREATE INDEX IF NOT EXISTS idx_favourites_gameID ON Favourites(GameID);
CREATE UNIQUE INDEX IF NOT EXISTS idx_unique_favourite ON Favourites(UserID, GameID);

CREATE INDEX IF NOT EXISTS idx_accessibility_title ON Accessibilities(AccessibilityTitle);

CREATE INDEX IF NOT EXISTS idx_categories_title ON Categories(CategoryTitle);