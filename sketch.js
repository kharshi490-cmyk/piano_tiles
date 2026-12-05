const r = require("raylib");
const t = require("./tiles");
const g = require("./game");

const running = () => {
    return !r.WindowShouldClose();
}

const setup = () => {
    const screen = { width: 600, height: 800, title: "Piano_tiles", FPS: 50 };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.InitAudioDevice();
    r.SetTargetFPS(screen.FPS);

    const background = r.LoadTexture("./Neon Piano Dreams.png");
    const melody = g.getMelody();

    const tiles = t.getTiles(screen, r.BLACK);
    const keys = { "A": 0, "S": 1, "D": 2, "F": 3 };

    const gameState = {
        img: r.LoadTexture("./Neon Rhythm Game Over.png"),
        isGameOver: false,
        score: 0,
        isWrongPressed: false,
    };

    return { screen, tiles, keys, gameState, melody, background };
}

const update = (world) => {
    const { screen, tiles, keys, gameState, melody } = world;
    const lastTileClicked = t.getTileToClick(tiles);

    if (r.IsKeyDown(r.KEY_R)) {
        g.reset(world, screen, gameState);
    }

    if (gameState.isGameOver) return;

    t.update(tiles, screen.width);

    if (r.IsKeyPressed(r.KEY_A)) {
        t.changeTileState(keys["A"], lastTileClicked, gameState, melody);
    }
    if (r.IsKeyPressed(r.KEY_S)) {
        t.changeTileState(keys["S"], lastTileClicked, gameState, melody);
    }
    if (r.IsKeyPressed(r.KEY_D)) {
        t.changeTileState(keys["D"], lastTileClicked, gameState, melody);
    }
    if (r.IsKeyPressed(r.KEY_F)) {
        t.changeTileState(keys["F"], lastTileClicked, gameState, melody);
    }

    if (t.isTileMissed(lastTileClicked, screen)) {
        gameState.isGameOver = true;
    }
}

const draw = (world) => {
    const { tiles, gameState, screen, background } = world;
    const lastTileClicked = t.getTileToClick(tiles);

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);
    g.drawBackground(background, screen);

    t.draw(tiles);
    r.DrawText("Score : " + gameState.score, 450, 20, 25, r.WHITE);

    if (gameState.isWrongPressed) {
        r.DrawText("WRONG KEY PRESSED", 100, 450, 40, r.WHITE);
    }

    if (gameState.isGameOver || gameState.isWrongPressed) {
        g.drawGameOver(lastTileClicked, gameState);
    }

    r.EndDrawing();
}

const teardown = () => {
    // r.UnloadSound(sound);
    r.CloseAudioDevice();
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};

