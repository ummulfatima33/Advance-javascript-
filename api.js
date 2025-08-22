function timedcount() {
    fetch("https://catfact.ninja/fact")
    .then(r => r.json())
    .then(data => {
        d = data.fact;
        d = d.toLowerCase();
        d = d.replace("cat", "TWINKLE");
        postMessage(d)
    });
    setTimeout(timedcount, 2000);
}
timedcount();