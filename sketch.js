const r = require("raylib");
const t = require("./tiles");

const running = () => {
    return !r.WindowShouldClose();
}

const setup = () => {
    const screen = { width: 600, height: 800, title: "Piano_tiles", FPS: 50 };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(screen.FPS);

    const tiles = t.getTiles(screen, r.BLACK);
    const keys = {
        "A": 0,
        "S": 1,
        "D": 2,
        "F": 3,
    };
    const gameState = {
        isGameOver: false,
    };

    return { screen, tiles, keys, gameState };
}

const update = (world) => {
    const { screen, tiles, keys, gameState } = world;
    const firstTile = tiles.at(0);
    const lastTileClicked = t.getTileToClick(tiles);
    const lastTile = tiles.at(-1);

    if (gameState.isGameOver) return;

    t.updateTiles(tiles);

    if (firstTile.rec.y === 0) {
        tiles.unshift(t.getTile(firstTile.rec.width, firstTile.rec.height, -1, r.BLACK));
    }

    if (r.IsKeyPressed(r.KEY_A)) {
        t.changeTileState(keys["A"], lastTileClicked, r.GRAY);
    }
    if (r.IsKeyPressed(r.KEY_S)) {
        t.changeTileState(keys["S"], lastTileClicked, r.GRAY);
    }
    if (r.IsKeyPressed(r.KEY_D)) {
        t.changeTileState(keys["D"], lastTileClicked, r.GRAY);
    }
    if (r.IsKeyPressed(r.KEY_F)) {
        t.changeTileState(keys["F"], lastTileClicked, r.GRAY);
    }

    if (lastTile.rec.y === screen.width + lastTile.rec.height) {
        tiles.pop();
    }

    if (t.isTileMissed(lastTileClicked, screen)) {
        gameState.isGameOver = true;
    }
}

const draw = (world) => {
    const { tiles, gameState } = world;
    const lastTile = tiles.at(-1);


    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    for (const { rec, color } of tiles) {
        r.DrawRectangleRec(rec, color);
    }

    if (gameState.isGameOver) {
        r.DrawRectangleRec(lastTile.rec, { r: 250, g: 81, b: 155, a: r.GetRandomValue(50, 150) });
    }

    r.EndDrawing();
}

const teardown = () => {
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};


