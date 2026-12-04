const r = require("raylib");

const running = () => {
    return !r.WindowShouldClose();
}

const getTile = (width, height, row) => {

    const random = r.GetRandomValue(0, 3);
    const x = random * width;
    const y = row * height;

    return { rec: { x, y, width, height }, color: r.BLACK, col: random, isClicked: false };
}
const getTiles = ({ width, height }) => {
    const tileWidth = width / 4;
    const tileHeight = height / 4;

    const tiles = [];

    for (let row = -1; row < 3; row++) {
        tiles.push(getTile(tileWidth, tileHeight, row));
    }

    return tiles;

}

const setup = () => {
    const screen = { width: 600, height: 800, title: "Piano_tiles", FPS: 50 };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(screen.FPS);

    const tiles = getTiles(screen);
    const keys = {
        "A": 0,
        "S": 1,
        "D": 2,
        "F": 3,
    }

    return { screen, tiles, keys };
}

const updateTiles = (tiles) => {
    for (const { rec } of tiles) {
        rec.y += 4;
    }
}

const getTileToClick = (tiles) => {
    for (let i = tiles.length - 1; i >= 0; i--) {
        if (tiles[i].isClicked === false) return tiles[i];
    }
    return tiles.at(-1);
}

const changeTileState = (key, lastTileClicked) => {
    if (key === lastTileClicked.col) {
        lastTileClicked.color = r.GRAY;
        lastTileClicked.isClicked = true;
    }
}

const update = (world) => {
    const { screen, tiles, keys } = world;
    const firstTile = tiles.at(0);
    const lastTileClicked = getTileToClick(tiles);
    const lastTile = tiles.at(-1);

    updateTiles(tiles);

    if (firstTile.rec.y === 0) {
        tiles.unshift(getTile(firstTile.rec.width, firstTile.rec.height, -1))
    }

    if (r.IsKeyPressed(r.KEY_A)) {
        changeTileState(keys["A"], lastTileClicked);
    }
    if (r.IsKeyPressed(r.KEY_S)) {
        changeTileState(keys["S"], lastTileClicked);
    }
    if (r.IsKeyPressed(r.KEY_D)) {
        changeTileState(keys["D"], lastTileClicked);
    }
    if (r.IsKeyPressed(r.KEY_F)) {
        changeTileState(keys["F"], lastTileClicked);
    }

    if (lastTile.rec.y === screen.width + lastTile.rec.height) {
        tiles.pop();
    }

    // console.log(tiles);

}

const draw = (world) => {
    const { tiles } = world;

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    for (const { rec, color } of tiles) {
        r.DrawRectangleRec(rec, color);
        // r.DrawRectangleLinesEx(rec, 0.5, r.DARKGRAY);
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


