#include "raylib.h"
#include <vector>
#include <cmath>
#include <cstdlib>
#include <ctime>

// Game constants
const int SCREEN_WIDTH = 800;
const int SCREEN_HEIGHT = 600;
const int LANE_COUNT = 3;
const float LANE_WIDTH = 200.0f;
const float PLAYER_WIDTH = 40.0f;
const float PLAYER_HEIGHT = 60.0f;
const float OBSTACLE_WIDTH = 40.0f;
const float OBSTACLE_HEIGHT = 50.0f;

// Player class
class Player {
public:
    int lane;
    float x, y;
    float speed;
    float score;
    int lives;
    
    Player() : lane(1), speed(5.0f), score(0.0f), lives(3) {
        updatePosition();
        y = SCREEN_HEIGHT - 100;
    }
    
    void updatePosition() {
        x = (SCREEN_WIDTH / 2) + (lane - 1) * LANE_WIDTH - PLAYER_WIDTH / 2;
    }
    
    void moveLeft() {
        if (lane > 0) {
            lane--;
            updatePosition();
        }
    }
    
    void moveRight() {
        if (lane < LANE_COUNT - 1) {
            lane++;
            updatePosition();
        }
    }
    
    void draw() {
        // Draw player as a skier/snowboarder
        DrawRectangle(x, y, PLAYER_WIDTH, PLAYER_HEIGHT, BLUE);
        DrawCircle(x + PLAYER_WIDTH/2, y + 10, 15, DARKBLUE);
        // Draw poles/skis
        DrawLine(x + 10, y + PLAYER_HEIGHT, x + 10, y + PLAYER_HEIGHT + 15, DARKGRAY);
        DrawLine(x + PLAYER_WIDTH - 10, y + PLAYER_HEIGHT, x + PLAYER_WIDTH - 10, y + PLAYER_HEIGHT + 15, DARKGRAY);
    }
    
    Rectangle getRect() {
        return { x, y, PLAYER_WIDTH, PLAYER_HEIGHT };
    }
};

// Obstacle class
class Obstacle {
public:
    int lane;
    float x, y;
    float speed;
    bool active;
    
    Obstacle(int laneNum, float startY) : lane(laneNum), y(startY), speed(8.0f), active(true) {
        x = (SCREEN_WIDTH / 2) + (lane - 1) * LANE_WIDTH - OBSTACLE_WIDTH / 2;
    }
    
    void update() {
        y += speed;
        if (y > SCREEN_HEIGHT) {
            active = false;
        }
    }
    
    void draw() {
        // Draw obstacle as a tree or rock
        DrawRectangle(x, y, OBSTACLE_WIDTH, OBSTACLE_HEIGHT, GREEN);
        DrawTriangle(
            Vector2{x + OBSTACLE_WIDTH/2, y - 20},
            Vector2{x + 5, y},
            Vector2{x + OBSTACLE_WIDTH - 5, y},
            DARKGREEN
        );
    }
    
    Rectangle getRect() {
        return { x, y, OBSTACLE_WIDTH, OBSTACLE_HEIGHT };
    }
};

// Snowflake particle for atmosphere
class Snowflake {
public:
    float x, y;
    float speed;
    float size;
    
    Snowflake() {
        x = GetRandomValue(0, SCREEN_WIDTH);
        y = GetRandomValue(0, SCREEN_HEIGHT);
        speed = GetRandomValue(1, 3);
        size = GetRandomValue(1, 3);
    }
    
    void update() {
        y += speed;
        if (y > SCREEN_HEIGHT) {
            y = 0;
            x = GetRandomValue(0, SCREEN_WIDTH);
        }
    }
    
    void draw() {
        DrawCircle(x, y, size, WHITE);
    }
};

int main() {
    // Initialize window
    InitWindow(SCREEN_WIDTH, SCREEN_HEIGHT, "Downhill Racer - Ski Challenge");
    InitAudioDevice();
    SetTargetFPS(60);
    
    srand(time(nullptr));
    
    // Create game objects
    Player player;
    std::vector<Obstacle> obstacles;
    std::vector<Snowflake> snowflakes;
    
    // Create snowflakes
    for (int i = 0; i < 100; i++) {
        snowflakes.push_back(Snowflake());
    }
    
    // Game variables
    int frameCounter = 0;
    int spawnDelay = 60; // Frames between obstacle spawns
    bool gameOver = false;
    bool gameStarted = false;
    
    // Camera for smooth following
    Camera2D camera = { 0 };
    camera.offset = { SCREEN_WIDTH/2.0f, SCREEN_HEIGHT/2.0f };
    camera.rotation = 0.0f;
    camera.zoom = 1.0f;
    
    // Main game loop
    while (!WindowShouldClose()) {
        // Update
        if (!gameOver && gameStarted) {
            // Input handling
            if (IsKeyPressed(KEY_LEFT) || IsKeyPressed(KEY_A)) {
                player.moveLeft();
            }
            if (IsKeyPressed(KEY_RIGHT) || IsKeyPressed(KEY_D)) {
                player.moveRight();
            }
            
            // Increase difficulty over time
            if (player.score > 1000 && spawnDelay > 30) {
                spawnDelay = 45;
            }
            if (player.score > 3000 && spawnDelay > 25) {
                spawnDelay = 35;
            }
            if (player.score > 5000 && spawnDelay > 20) {
                spawnDelay = 25;
            }
            
            // Spawn obstacles
            frameCounter++;
            if (frameCounter >= spawnDelay) {
                frameCounter = 0;
                int laneNum = GetRandomValue(0, LANE_COUNT - 1);
                obstacles.push_back(Obstacle(laneNum, -OBSTACLE_HEIGHT));
            }
            
            // Update obstacles and check collisions
            for (int i = 0; i < obstacles.size(); i++) {
                obstacles[i].update();
                
                // Collision detection
                if (CheckCollisionRecs(player.getRect(), obstacles[i].getRect())) {
                    player.lives--;
                    obstacles.erase(obstacles.begin() + i);
                    
                    if (player.lives <= 0) {
                        gameOver = true;
                    }
                    break;
                }
            }
            
            // Remove inactive obstacles
            obstacles.erase(
                std::remove_if(obstacles.begin(), obstacles.end(),
                    [](const Obstacle& o) { return !o.active; }),
                obstacles.end()
            );
            
            // Update score
            player.score += player.speed;
            
            // Update snowflakes
            for (auto& snowflake : snowflakes) {
                snowflake.update();
            }
        }
        
        // Start game on space press
        if (!gameStarted && IsKeyPressed(KEY_SPACE)) {
            gameStarted = true;
        }
        
        // Restart game on R press
        if (gameOver && IsKeyPressed(KEY_R)) {
            player = Player();
            obstacles.clear();
            gameOver = false;
            gameStarted = true;
            frameCounter = 0;
            spawnDelay = 60;
        }
        
        // Drawing
        BeginDrawing();
        ClearBackground(SKYBLUE);
        
        // Draw snowflakes
        for (auto& snowflake : snowflakes) {
            snowflake.draw();
        }
        
        // Draw slopes/lanes
        for (int i = 0; i <= LANE_COUNT; i++) {
            float lineX = (SCREEN_WIDTH / 2) + (i - 1) * LANE_WIDTH;
            DrawLine(lineX, 0, lineX, SCREEN_HEIGHT, LIGHTGRAY);
        }
        
        // Draw lane markers (ski tracks)
        for (int i = 0; i < LANE_COUNT; i++) {
            float laneCenter = (SCREEN_WIDTH / 2) + (i - 1) * LANE_WIDTH + LANE_WIDTH/2;
            for (int y = 0; y < SCREEN_HEIGHT; y += 40) {
                DrawCircle(laneCenter, y + (GetTime() * 200), 3, WHITE);
            }
        }
        
        // Draw obstacles
        for (auto& obstacle : obstacles) {
            obstacle.draw();
        }
        
        // Draw player
        player.draw();
        
        // Draw UI
        DrawRectangle(10, 10, 200, 100, Fade(BLACK, 0.7f));
        DrawText(TextFormat("Score: %.0f", player.score), 20, 20, 20, WHITE);
        DrawText(TextFormat("Lives: %d", player.lives), 20, 45, 20, WHITE);
        DrawText(TextFormat("Speed: %.0f", player.speed * 20), 20, 70, 20, WHITE);
        
        // Draw controls hint
        DrawRectangle(SCREEN_WIDTH - 200, 10, 180, 80, Fade(BLACK, 0.7f));
        DrawText("Controls:", SCREEN_WIDTH - 190, 20, 16, WHITE);
        DrawText("← → or A D", SCREEN_WIDTH - 190, 40, 16, WHITE);
        DrawText("R - Restart", SCREEN_WIDTH - 190, 60, 16, WHITE);
        
        // Start screen
        if (!gameStarted) {
            DrawRectangle(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT, Fade(BLACK, 0.8f));
            DrawText("DOWNHILL RACER", SCREEN_WIDTH/2 - 150, SCREEN_HEIGHT/2 - 100, 40, WHITE);
            DrawText("Dodge the trees and rocks!", SCREEN_WIDTH/2 - 130, SCREEN_HEIGHT/2 - 40, 20, WHITE);
            DrawText("Press SPACE to start", SCREEN_WIDTH/2 - 100, SCREEN_HEIGHT/2 + 20, 20, YELLOW);
            DrawText("Use LEFT/RIGHT arrows to switch lanes", SCREEN_WIDTH/2 - 180, SCREEN_HEIGHT/2 + 60, 16, LIGHTGRAY);
        }
        
        // Game over screen
        if (gameOver) {
            DrawRectangle(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT, Fade(BLACK, 0.8f));
            DrawText("GAME OVER!", SCREEN_WIDTH/2 - 100, SCREEN_HEIGHT/2 - 50, 40, RED);
            DrawText(TextFormat("Final Score: %.0f", player.score), 
                    SCREEN_WIDTH/2 - 100, SCREEN_HEIGHT/2, 20, WHITE);
            DrawText("Press R to restart", SCREEN_WIDTH/2 - 80, SCREEN_HEIGHT/2 + 50, 20, YELLOW);
        }
        
        EndDrawing();
    }
    
    CloseWindow();
    return 0;
}