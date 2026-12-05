const r = require("raylib");
const t = require("./tiles");

const drawGameOver = (lastTile, gameState) => {
    r.DrawRectangleRec(lastTile.rec, { r: 250, g: 81, b: 155, a: r.GetRandomValue(50, 150) });
    r.DrawText("Score :" + gameState.score, 200, 400, 40, r.WHITE);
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
        { x: 0, y: 100 },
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
    gameState.isWrongPressed = false;
    gameState.score = 0;
}

const getMelody = () => {
    const sound1 = r.LoadSound("./Piano.mf.C4.wav");
    const sound2 = r.LoadSound("./Piano.mf.D4.wav");
    const sound3 = r.LoadSound("./Piano.mf.E4.wav");
    const sound4 = r.LoadSound("./Piano.mf.G4.wav");
    const sound5 = r.LoadSound("./Piano.mf.F4.wav");
    const sound6 = r.LoadSound("./Piano.mf.A4.wav");

    const melody = [
        sound1, sound1, sound4, sound4, sound6, sound6, sound4,
        sound5, sound5, sound3, sound3, sound2, sound2, sound1,
        sound4, sound4, sound5, sound5, sound3, sound3, sound2,
        sound4, sound4, sound5, sound5, sound3, sound3, sound2,
        sound1, sound1, sound4, sound4, sound6, sound6, sound4,
        sound5, sound5, sound3, sound3, sound2, sound2, sound1
    ];
    return melody;
};

module.exports = {
    drawBackground,
    drawGameOver,
    reset,
    getMelody,
}