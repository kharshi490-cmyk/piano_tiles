const r = require("raylib");

const getTile = (width, height, row, color) => {
    const random = r.GetRandomValue(0, 3);
    const x = random * width;
    const y = row * height;

    return {
        rec: { x, y, width, height },
        color,
        col: random,
        isClicked: false
    };
}

const getTiles = ({ width, height }, color) => {
    const tileWidth = width / 4;
    const tileHeight = height / 4;
    const tiles = [];

    for (let row = -3; row < 2; row++) {
        tiles.push(getTile(tileWidth, tileHeight, row, color));
    }

    return tiles;
}

const updateTiles = (tiles) => {
    for (const { rec } of tiles) {
        rec.y += 5;
    }
}

const getTileToClick = (tiles) => {
    for (let i = tiles.length - 1; i >= 0; i--) {
        if (tiles[i].isClicked === false) return tiles[i];
    }
    return tiles.at(0);
}

const changeTileState = (key, lastTileClicked, gameState) => {
    const color = {
        r: 0,
        g: 0,
        b: 0,
        a: 140,
    }
    if (key === lastTileClicked.col) {
        lastTileClicked.color = color;
        lastTileClicked.isClicked = true;
        gameState.score++;
    }
}

const isTileMissed = (lastTileClicked, screen) => {
    console.log(lastTileClicked);
    return lastTileClicked.rec.y + lastTileClicked.rec.height >= screen.height;

}

module.exports = {
    updateTiles,
    getTileToClick,
    changeTileState,
    getTile,
    getTiles,
    isTileMissed,
}