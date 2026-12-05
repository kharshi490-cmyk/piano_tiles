const r = require("raylib");

const drawGameOver = (lastTile, gameState) => {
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
        r.WHITE
    );
}

const drawBackground = (background, screen) => {
    r.DrawTexturePro(
        background,
        { x: 0, y: 0, width: background.width, height: background.height },
        { x: 0, y: 0, width: screen.width, height: screen.height },
        { x: 0, y: 0 },
        0,
        r.WHITE
    );
}

const reset = (world, screen, gameState) => {
    world.tiles = t.getTiles(screen, r.BLACK);
    gameState.isGameOver = false;
    gameState.score = 0;
}

module.exports = {
    drawBackground,
    drawGameOver,
    reset,
}