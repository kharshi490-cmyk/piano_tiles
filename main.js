const sketch = require("./sketch");

const loop = () => {
    while (sketch.running()) {
        sketch.update();
        sketch.draw();
    }
}

const main = () => {
    sketch.setup();
    loop();
    sketch.teardown();
}

main();