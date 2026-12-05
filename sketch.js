const r = require("raylib");
const t = require("./tiles");

const running = () => {
    return !r.WindowShouldClose();
}

const setup = () => {
    const screen = { width: 600, height: 800, title: "Piano_tiles", FPS: 50 };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.InitAudioDevice();

    const background = r.LoadTexture("./Neon Piano Dreams.png");

    const sound1 = r.LoadSound("./Piano.mf.C4.wav");
    const sound2 = r.LoadSound("./Piano.mf.D4.wav");
    const sound3 = r.LoadSound("./Piano.mf.E4.wav");
    const sound4 = r.LoadSound("./Piano.mf.G4.wav");

    const sound = [sound1, sound2, sound3, sound4];

    r.SetTargetFPS(screen.FPS);

    const tiles = t.getTiles(screen, r.BLACK);
    const keys = {
        "A": 0,
        "S": 1,
        "D": 2,
        "F": 3,
    };
    const gameState = {
        img: r.LoadTexture("./Neon Rhythm Game Over.png"),
        isGameOver: false,
        score: 0,
    };

    return { screen, tiles, keys, gameState, sound, background };
}

const reset = (world, screen, gameState) => {
    world.tiles = t.getTiles(screen, r.BLACK);
    gameState.isGameOver = false;
    gameState.score = 0;
}

const update = (world) => {
    const { screen, tiles, keys, gameState, sound } = world;
    const firstTile = tiles.at(0);
    const lastTileClicked = t.getTileToClick(tiles);
    const lastTile = tiles.at(-1);

    if (r.IsKeyPressed(r.KEY_SPACE)) {
        r.TakeScreenshot("screenshot4.png");
    }

    if (r.IsKeyDown(r.KEY_R)) {
        reset(world, screen, gameState);
    }

    if (gameState.isGameOver) return;

    t.updateTiles(tiles);

    if (r.IsKeyPressed(r.KEY_A)) {
        t.changeTileState(keys["A"], lastTileClicked, gameState);
        r.PlaySound(sound[0]);
    }
    if (r.IsKeyPressed(r.KEY_S)) {
        t.changeTileState(keys["S"], lastTileClicked, gameState);
        r.PlaySound(sound[1]);
    }
    if (r.IsKeyPressed(r.KEY_D)) {
        t.changeTileState(keys["D"], lastTileClicked, gameState);
        r.PlaySound(sound[2]);
    }
    if (r.IsKeyPressed(r.KEY_F)) {
        t.changeTileState(keys["F"], lastTileClicked, gameState);
        r.PlaySound(sound[3]);
    }

    if (firstTile.rec.y >= 0) {
        const newTile = t.getTile(firstTile.rec.width, firstTile.rec.height, -1, r.BLACK);
        newTile.rec.y = firstTile.rec.y - firstTile.rec.height;
        tiles.unshift(newTile);
    }

    if (lastTile.rec.y >= screen.width + lastTile.rec.height) {
        tiles.pop();
    }

    if (t.isTileMissed(lastTileClicked, screen)) {
        gameState.isGameOver = true;
    }

}

const draw = (world) => {
    const { tiles, gameState, screen, background } = world;
    const lastTile = tiles.at(-1);

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);
    r.DrawTexturePro(
        background,
        { x: 0, y: 0, width: background.width, height: background.height },
        { x: 0, y: 0, width: screen.width, height: screen.height },
        { x: 0, y: 0 },
        0,
        r.WHITE,
    );

    for (const { rec, color } of tiles) {
        r.DrawRectangleRec(rec, color);
    }
    r.DrawText("Score : " + gameState.score, 450, 20, 25, r.WHITE);

    if (gameState.isGameOver) {
        r.DrawRectangleRec(lastTile.rec, { r: 250, g: 81, b: 155, a: r.GetRandomValue(50, 150) });
        r.DrawTexturePro(
            gameState.img,
            {
                x: 0,
                y: 0,
                width: gameState.img.width,
                height: gameState.img.height,
            },
            {
                x: 50,
                y: 300,
                width: 500,
                height: 200,
            },
            { x: 0, y: 0 },
            0,
            r.WHITE,
        );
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


